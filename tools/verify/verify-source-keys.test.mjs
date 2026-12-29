import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  DISCLOSED_DEVIATIONS, MODEL_COVERAGE_FLOOR,
  answerValues, checkCorpus, compact, isLifeSciencesPage, judgeFillin, judgeMultipleChoice, judgeSelfcheck, judgeTextin,
  keyedOptionIndex, keyedOptionIndices, keyPrintedInBody, latexNumbers, latexShape, mathmlValues, numberWords,
  mathLettersApart, pageItems, printedMath, readModule, skipLines, summaryLine, termAlternates, textNumbers, unitSpans, unitTotals, unprintableFillInTheBlank,
  valuesAgree,
} from './verify-source-keys.mjs';
import { parseXml } from '../lib/openstax-source.mjs';
import { BASELINE_SOURCES } from './baselines.mjs';
import { bundleSourceDirectory, loadSourceLock } from '../lib/openstax-source.mjs';

const TOOL = new URL('./verify-source-keys.mjs', import.meta.url).pathname;
const repositoryRoot = new URL('../../', import.meta.url).pathname;
const lock = loadSourceLock(repositoryRoot);
const mappedSections = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8')).sections;
const mappedReviews = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8')).reviews ?? [];
const absentBundles = lock.bundleKeys.filter(
  (bundle) => !existsSync(bundleSourceDirectory(repositoryRoot, lock, bundle)),
);

/* ---- an all-mathematics model answer --------------------------------------- */

test('an integral sign and a fraction read as the source MathML prints them', () => {
  // Calculus Volume 1, Exercise 5.6 (fs-id1170572448465, December 20, 2026):
  // the page's model answer is the source's chain verbatim, and "int" and
  // "tfrac" left in the printed characters called it a 29% departure.
  const question = 'Show that the integral from a to b of dt over t equals the integral from 1/b to 1/a of dt over t when 0 < a ≤ b.';
  const solution = '∫ a b d x x = ln ( b ) \u2212 ln ( a ) = ln ( 1 a ) \u2212 ln ( 1 b ) = ∫ 1 / b 1 / a d x x';
  const source = { checkQuestions: null, exercises: [{ id: 'fs-id1', problem: question, solution, options: [] }] };
  const model = String.raw`$$\int_a^b\tfrac{dx}{x}=\ln(b)-\ln(a)=\ln\left(\tfrac{1}{a}\right)-\ln\left(\tfrac{1}{b}\right)=\int_{1/b}^{1/a}\tfrac{dx}{x}$$`;
  assert.equal(printedMath(model), '∫abdxx=ln(b)-ln(a)=ln(1a)-ln(1b)=∫1/b1/adxx');
  assert.equal(judgeSelfcheck({ question, model }, source).status, 'verbatim');
  // \frac and \dfrac print no word either; a command that only begins with "frac" is not dropped.
  assert.equal(printedMath(String.raw`$\dfrac{1}{a}=\frac{1}{a}$`), '1a=1a');
  // A genuinely different all-mathematics answer — the limits left unswapped — is still reported.
  const wrong = String.raw`$$\int_a^b\tfrac{dx}{x}=\ln(b)-\ln(a)=\ln\left(\tfrac{1}{a}\right)-\ln\left(\tfrac{1}{b}\right)=\int_{1/a}^{1/b}\tfrac{dx}{x}$$`;
  assert.equal(judgeSelfcheck({ question, model: wrong }, source).status, 'diverges');
});

test('math in a prose model answer is read letter by letter, as MathML prints it', () => {
  // Calculus Volume 1, Exercise 5.5 (fs-id1170571276371, December 20, 2026):
  // TeX's "cx", "du", "dx" are one token each, the source's <mi>s one letter
  // each, so a verbatim answer read 45%.
  const question = 'Show that the average value of f(x) over an interval [a,b] is the same as the average value of f(cx) over the interval [a/c, b/c] for c > 0.';
  const solution = 'Setting u = c x and d u = c d x gets you 1 b c \u2212 a c ∫ a / c b / c f ( c x ) d x = c b \u2212 a ∫ u = a u = b f ( u ) d u c = 1 b \u2212 a ∫ a b f ( u ) d u .';
  const source = { checkQuestions: null, exercises: [{ id: 'fs-id1', problem: question, solution, options: [] }] };
  const model = String.raw`Setting $u=cx$ and $du=c\,dx$ gets you $\tfrac{1}{\tfrac{b}{c}-\tfrac{a}{c}}\int_{a/c}^{b/c}f(cx)\,dx=\tfrac{c}{b-a}\int_{u=a}^{u=b}f(u)\tfrac{du}{c}=\tfrac{1}{b-a}\int_a^bf(u)\,du.$`;
  assert.equal(judgeSelfcheck({ question, model }, source).status, 'verbatim');
  // Prose outside the math and the words of \text{…} stay whole.
  assert.match(mathLettersApart(String.raw`Setting $cx\text{ mol}$`), /Setting\s+c x\s+mol/);
  // An answer whose words are not the source's is still reported.
  const other = String.raw`Substituting $u=cx$ shows both averages equal $\tfrac{1}{b-a}\int_a^bf(u)\,du$ by linearity of integration over rescaled intervals.`;
  assert.equal(judgeSelfcheck({ question, model: other }, source).status, 'diverges');
});

/* ---- the source's ways of naming an option -------------------------------- */

const OPTIONS = ['photosystem I', 'ATP synthase', 'photosystem II', 'cytochrome complex'];

test('a bare letter, a lettered restatement, and the option text all name an option', () => {
  assert.equal(keyedOptionIndex('C', OPTIONS), 2);
  assert.equal(keyedOptionIndex('c.', OPTIONS), 2);
  assert.equal(keyedOptionIndex('D. The cytochrome complex is not involved.', OPTIONS), 3);
  assert.equal(keyedOptionIndex('ATP synthase', OPTIONS), 1);
});

test('a letter list keys several options; a page must then disclose its single key', () => {
  assert.deepEqual(keyedOptionIndices('A and B. The cortex, pith, and epidermis are made of parenchyma cells.'), [0, 1]);
  assert.deepEqual(keyedOptionIndices('B, D'), [1, 3]);
  assert.deepEqual(keyedOptionIndices('a & c: both are inhibited.'), [0, 2]);
  assert.equal(keyedOptionIndices('A typical body cell contains two matched sets of chromosomes.'), null);
  assert.equal(keyedOptionIndices('A and its neighbours divide.'), null);
  assert.equal(keyedOptionIndex('A and B. The cortex, pith, and epidermis are made of parenchyma cells.', OPTIONS), 0);
});

test('a prose solution that starts with the word "A" is prose, not a key', () => {
  // 10.1's neighbouring solution: "A typical body cell contains two…"
  assert.equal(keyedOptionIndex('A typical body cell contains two matched sets of chromosomes.', OPTIONS), null);
  assert.equal(keyedOptionIndex('Substances can diffuse more quickly through small cells.', OPTIONS), null);
});

/* ---- spellings that differ only in markup --------------------------------- */

test('compact folds the sub/superscript, delta, and hyphen spellings the page and source disagree on', () => {
  assert.equal(compact('G₁ checkpoint'), compact('G 1 checkpoint'));
  assert.equal(compact('They increase ΔG of reactions.'), compact('They increase ∆G of reactions.'));
  assert.equal(compact('the conversion of CO₂ into an organic compound'), compact('the conversion of CO 2 into an organic compound'));
  assert.equal(compact('P<sub>O₂</sub> is higher in air than in the lungs.'), compact('P O 2 is higher in air than in the lungs.'));
  assert.equal(compact('cis-trans isomers'), compact('cis - trans isomers'));
  assert.notEqual(compact('photosystem I'), compact('photosystem II'));
});

test('a glossary term licenses its parenthetical spellings', () => {
  assert.deepEqual(termAlternates('triacylglycerol (also, triglyceride)'), ['triacylglycerol', 'triglyceride']);
  assert.deepEqual(termAlternates('deoxyribonucleic acid (DNA)'), ['deoxyribonucleic acid', 'DNA']);
  assert.deepEqual(termAlternates('entropy (S)'), ['entropy', 'S']);
  assert.deepEqual(termAlternates('photon'), ['photon']);
});

/* ---- judgments on a small module ------------------------------------------ */

const MODULE = `<document xmlns="http://cnx.rice.edu/cnxml">
<metadata><md:content-id xmlns:md="x">m1</md:content-id></metadata>
<content>
<para>A <term>photon</term> is a distinct quantity of light energy. Deductive reasoning starts from a principle.</para>
<exercise id="ex-key"><problem><para>Which complex is not involved in the establishment of conditions for ATP synthesis?</para>
<list list-type="enumerated" number-style="lower-alpha"><item>photosystem I</item><item>ATP synthase</item><item>photosystem II</item><item>cytochrome complex</item></list></problem>
<solution><para>C</para></solution></exercise>
<exercise id="ex-short"><problem><para>Which hormone produced by the adrenal glands is responsible for mobilization of energy stores?</para></problem>
<solution><para>Cortisol.</para></solution></exercise>
<exercise id="ex-prose"><problem><para>Describe the pathway of electron transfer from photosystem II to photosystem I.</para></problem>
<solution><para>Electrons leave photosystem II, pass through plastoquinone to the cytochrome complex, then plastocyanin, and arrive at photosystem I.</para></solution></exercise>
</content>
<glossary>
<definition><term>deductive reasoning</term><meaning>a form of logical thinking that uses a general principle to predict specific results</meaning></definition>
<definition><term>wavelength</term><meaning>distance between consecutive points of a wave</meaning></definition>
</glossary>
</document>`;

const source = readModule(MODULE);

test('readModule reads exercises, option keys, glossary alternates, and bolded terms', () => {
  assert.equal(source.exercises.length, 3);
  assert.equal(source.exercises[0].keyed, 2);
  assert.equal(source.exercises[1].keyed, null); // "Cortisol." is a phrase, not a lettered key
  assert.equal(source.exercises[2].keyed, null);
  assert.ok(source.glossary.has(compact('deductive reasoning')));
  assert.ok(source.terms.has(compact('photon')));
});

const mc = (answer, options = OPTIONS) => ({
  type: 'multiplechoice',
  question: 'Which complex is not involved in the establishment of conditions for ATP synthesis?',
  answer,
  options,
});

test('a math exercise\'s lettered parts are not a multiple choice\'s options', () => {
  // Calculus Volume 1 Checkpoint 2.8: the page asks one part as its own
  // multiple choice, none of whose options is a source "option".
  const part = mc('photosystem II', ['$-\\infty$', '$\\infty$', 'does not exist']);
  assert.notEqual(judgeMultipleChoice(part, source).status, 'prose-key');
  assert.equal(judgeMultipleChoice(part, source, { partsNotOptions: true }).status, 'prose-key');
  // one shared option is a transcribed multiple choice again
  const shared = mc('photosystem I', ['photosystem I', '$\\infty$']);
  assert.notEqual(judgeMultipleChoice(shared, source, { partsNotOptions: true }).status, 'prose-key');
});

test('a multiplechoice is confirmed only when it keys the source option over the source list', () => {
  assert.equal(judgeMultipleChoice(mc('photosystem II'), source).status, 'confirmed');
  // distractor order is free…
  assert.equal(judgeMultipleChoice(mc('photosystem II', [...OPTIONS].reverse()), source).status, 'confirmed');
  // …a different key is not
  const differs = judgeMultipleChoice(mc('photosystem I'), source);
  assert.equal(differs.status, 'key-differs');
  assert.match(differs.detail, /source ex-key keys C "photosystem II"; page keys "photosystem I"/);
  // …and neither is an edited distractor
  const edited = judgeMultipleChoice(mc('photosystem II', ['photosystem I', 'ATP synthase', 'photosystem II', 'plastocyanin']), source);
  assert.equal(edited.status, 'options-differ');
});

test('two source exercises sharing a stem verbatim are told apart by the page item\'s options', () => {
  // m66559 (§24.2) keys both of its Visual Connections to the stem "Which of
  // the following statements is true?"; matching on the stem alone paired the
  // page's basidiomycete item with the ascomycete exercise and reported a
  // false key-differs.
  const twin = readModule(`<document xmlns="http://cnx.rice.edu/cnxml">
<metadata><md:content-id xmlns:md="x">m2</md:content-id></metadata>
<content>
<exercise id="ex-ascus"><problem><para>Which of the following statements is true?</para>
<list list-type="enumerated" number-style="lower-alpha"><item>A dikaryotic ascus forms eight ascospores.</item><item>A diploid ascus forms eight ascospores.</item><item>A haploid zygote forms eight ascospores.</item></list></problem>
<solution><para>A</para></solution></exercise>
<exercise id="ex-basidium"><problem><para>Which of the following statements is true?</para>
<list list-type="enumerated" number-style="lower-alpha"><item>A basidium is the fruiting body of a mushroom.</item><item>Plasmogamy yields four basidiospores.</item><item>A basidiocarp is the fruiting body of a mushroom.</item></list></problem>
<solution><para>C</para></solution></exercise>
</content>
</document>`);
  const basidium = {
    type: 'multiplechoice',
    question: 'Which of the following statements is true?',
    answer: 'A basidiocarp is the fruiting body of a mushroom.',
    options: ['A basidium is the fruiting body of a mushroom.', 'Plasmogamy yields four basidiospores.', 'A basidiocarp is the fruiting body of a mushroom.'],
  };
  assert.equal(judgeMultipleChoice(basidium, twin).status, 'confirmed');
  const ascus = {
    type: 'multiplechoice',
    question: 'Which of the following statements is true?',
    answer: 'A dikaryotic ascus forms eight ascospores.',
    options: ['A dikaryotic ascus forms eight ascospores.', 'A diploid ascus forms eight ascospores.', 'A haploid zygote forms eight ascospores.'],
  };
  assert.equal(judgeMultipleChoice(ascus, twin).status, 'confirmed');
  // The wrong key on the second twin is still caught against ITS exercise.
  const wrong = judgeMultipleChoice({ ...basidium, answer: 'A basidium is the fruiting body of a mushroom.' }, twin);
  assert.equal(wrong.status, 'key-differs');
  assert.match(wrong.detail, /source ex-basidium keys C/);
});

test('an author-written multiplechoice and a prose-keyed source are counted, not judged', () => {
  assert.equal(judgeMultipleChoice({ ...mc('oxygen'), question: 'Which gas does aerobic respiration consume?' }, source).status, 'unmatched');
  assert.equal(judgeMultipleChoice({
    ...mc('plastocyanin'),
    question: 'Describe the pathway of electron transfer from photosystem II to photosystem I.',
  }, source).status, 'prose-key');
});

test('a multiplechoice matched to a source exercise that prints no solution is unkeyed, not prose-keyed', () => {
  // Microbiology's Short Answer / Critical Thinking questions: the page may
  // grade one from the module's own sentence (the life-sciences rule), and
  // this tool has no key to confirm it against — it counts it, never fails it.
  const unkeyed = readModule(`<document xmlns="http://cnx.rice.edu/cnxml"><content>
    <exercise id="sa1"><problem><para>Which has a higher frequency: red light or green light?</para></problem></exercise>
  </content></document>`);
  const verdict = judgeMultipleChoice({
    type: 'multiplechoice',
    question: 'Which has a higher frequency: red light or green light?',
    answer: 'green light',
    options: ['red light', 'green light'],
  }, unkeyed);
  assert.equal(verdict.status, 'unkeyed');
  assert.equal(verdict.exercise.id, 'sa1');
});

test('a page item whose stem is a Check Your Understanding question is a converted body question, not the look-alike exercise', () => {
  // m58848 (§12.1) asks "what does a blue colony mean and why is it blue?" in
  // a body box and "what do blue colonies represent?" in its Multiple Choice;
  // the stems share enough vocabulary to match, and the body item — keyed
  // from the module's sentence, as the life-sciences rule allows — was
  // reported as a key-differs against the exercise.
  const twin = readModule(`<document xmlns="http://cnx.rice.edu/cnxml"><content>
    <note id="cyu" class="microbiology check-your-understanding"><list list-type="bulleted">
      <item>In blue-white screening, what does a blue colony mean and why is it blue?</item>
    </list></note>
    <exercise id="mc-blue"><problem><para>In blue-white screening, what do blue colonies represent?</para>
      <list list-type="enumerated" number-style="lower-alpha"><item>cells that have not taken up the plasmid vector</item><item>cells with recombinant plasmids containing a new insert</item><item>cells containing empty plasmid vectors</item><item>cells with a non-functional lacZ gene</item></list></problem>
      <solution><para>C</para></solution></exercise>
  </content></document>`);
  assert.ok(twin.checkQuestions.has(compact('In blue-white screening, what does a blue colony mean and why is it blue?')));
  const body = {
    type: 'multiplechoice',
    question: 'In blue-white screening, what does a blue colony mean and why is it blue?',
    answer: 'It contains a nonrecombinant plasmid, because the intact lacZ gene still produces functional beta-galactosidase',
    options: ['It contains a nonrecombinant plasmid, because the intact lacZ gene still produces functional beta-galactosidase', 'It contains a recombinant plasmid, because the foreign DNA insert produces a blue pigment'],
  };
  assert.equal(judgeMultipleChoice(body, twin).status, 'unmatched');
  assert.equal(judgeSelfcheck({ type: 'selfcheck', question: body.question, model: 'A nonrecombinant plasmid.' }, twin).status, 'unmatched');
  // The exercise itself is still judged against its key.
  const practice = { ...body, question: 'In blue-white screening, what do blue colonies represent?', answer: 'cells containing empty plasmid vectors', options: ['cells that have not taken up the plasmid vector', 'cells with recombinant plasmids containing a new insert', 'cells containing empty plasmid vectors', 'cells with a non-functional lacZ gene'] };
  assert.equal(judgeMultipleChoice(practice, twin).status, 'confirmed');
  assert.equal(judgeMultipleChoice({ ...practice, answer: 'cells with a non-functional lacZ gene' }, twin).status, 'key-differs');
});

test('a textin answer must come from the module', () => {
  const textin = (question, answer) => judgeTextin({ type: 'textin', question, answer }, source).status;
  assert.equal(textin('The distance between consecutive points of a wave is its ________.', 'wavelength'), 'glossary');
  // the prompt's words around the blank complete the glossary term
  assert.equal(textin('Reasoning from a general principle to a specific result is called ________ reasoning.', 'deductive'), 'glossary-completed');
  // a bolded term, then a phrase the body prints, then nothing at all
  assert.equal(textin('A packet of light energy is called a ________.', 'photon'), 'term');
  assert.equal(textin('A ________ quantity of light energy.', 'distinct'), 'body');
  assert.equal(textin('A packet of light energy is called a ________.', 'quantum'), 'unsourced');
});

/* ---- a Fill in the Blank keyed to a word the body never prints ------------ */

const FIB_MODULE = readModule(`<document xmlns="http://cnx.rice.edu/cnxml">
<content>
<para>A rod-shaped bacterium is called a bacillus. Pigments include carotenoids of many colors, and chlorophylls absorb light for photosynthesis. Many cells share this trait.</para>
<section class="multiple-choice">
<exercise id="mc-1"><problem><para>Which shape is round?</para>
<list list-type="enumerated" number-style="upper-alpha"><item>coccus</item><item>bacillus</item></list></problem>
<solution><para>A</para></solution></exercise>
</section>
<section class="fill-in-the-blank">
<title>Fill in the Blank</title>
<exercise id="fib-distance"><problem><para>The length of the branches of the evolutionary tree characterizes the ________.</para></problem>
<solution><para>distance</para></solution></exercise>
<exercise id="fib-bacilli"><problem><para>A rod-shaped cell is called a ________.</para></problem>
<solution><para>bacilli</para></solution></exercise>
<exercise id="fib-pigments"><problem><para>Photosynthetic pigments include ________.</para></problem>
<solution><para>chlorophylls and carotenoids</para></solution></exercise>
</section>
</content>
</document>`);

test('isFillInTheBlank tags exercises by their enclosing source section, not their shape', () => {
  const [mc, distance, bacilli, pigments] = FIB_MODULE.exercises;
  assert.equal(mc.isFillInTheBlank, false);
  assert.equal(distance.isFillInTheBlank, true);
  assert.equal(bacilli.isFillInTheBlank, true);
  assert.equal(pigments.isFillInTheBlank, true);
});

test('keyPrintedInBody: plural fold, every word of a multi-word key, and a same-root inflection', () => {
  // never printed anywhere but the exercise's own <solution>
  assert.equal(keyPrintedInBody('distance', '', FIB_MODULE), false);
  // an accept alternate not in the body, and the key not either
  assert.equal(keyPrintedInBody('susceptibility', 'sensitivity', FIB_MODULE), false);
  // the runtime grader's plural fold: body says "cell", key is "cells"
  assert.equal(keyPrintedInBody('cells', '', FIB_MODULE), true);
  // "bacilli" recovered from the body's singular "bacillus" (prefix rule)
  assert.equal(keyPrintedInBody('bacilli', '', FIB_MODULE), true);
  // "chlorophylls and carotenoids" recovered because the body prints both
  // words separately (reversed order, unrelated text between them)
  assert.equal(keyPrintedInBody('chlorophylls and carotenoids', '', FIB_MODULE), true);
});

test('unprintableFillInTheBlank flags only a matched Fill in the Blank whose key the body never prints', () => {
  const distanceItem = {
    type: 'textin',
    question: 'The length of the branches of the evolutionary tree characterizes the ________.',
    answer: 'distance',
  };
  const flagged = unprintableFillInTheBlank(distanceItem, FIB_MODULE);
  assert.equal(flagged.id, 'fib-distance');

  // recoverable from the body (bacillus) — not flagged
  const bacilliItem = { type: 'textin', question: 'A rod-shaped cell is called a ________.', answer: 'bacilli' };
  assert.equal(unprintableFillInTheBlank(bacilliItem, FIB_MODULE), null);

  // no source exercise reads like it at all — an author-written item, not judged
  const unmatchedItem = { type: 'textin', question: 'Totally unrelated stem shared with nothing here.', answer: 'xyz' };
  assert.equal(unprintableFillInTheBlank(unmatchedItem, FIB_MODULE), null);
});

test('a source solution that only says the answer is open keys nothing', () => {
  const open = readModule(`<document xmlns="http://cnx.rice.edu/cnxml"><content>
    <exercise id="ct-open"><problem><para>Briefly discuss the most interesting or surprising thing you learned about viruses.</para></problem>
      <solution><para>Answer is open and will vary.</para></solution></exercise>
    <exercise id="ct-sample"><problem><para>Describe how a prokaryote in a deep-sea vent obtains its energy and carbon.</para></problem>
      <solution><para>Responses will vary. A possible answer is that it is a chemolithoautotroph using dissolved carbon dioxide.</para></solution></exercise>
  </content></document>`);
  const judge = (question, model) => judgeSelfcheck({ type: 'selfcheck', question, model }, open).status;
  assert.equal(judge('Briefly discuss the most interesting or surprising thing you learned about viruses.', 'A good answer names a specific virus and explains why it surprised the learner.'), 'unkeyed');
  // a solution that goes on to give a sample answer is still compared
  assert.equal(judge('Describe how a prokaryote in a deep-sea vent obtains its energy and carbon.', 'Lytic phages burst their host cells after assembling new virions.'), 'diverges');
  // ...and a model answer that opens with what a good answer contains and then
  // carries the source's sample whole is the Chemistry "Answers will vary" form
  assert.equal(judge('Describe how a prokaryote in a deep-sea vent obtains its energy and carbon.',
    'A good answer names the energy source and the carbon source of one deep-sea vent prokaryote and says how each is obtained. Responses will vary. A possible answer is that it is a chemolithoautotroph using dissolved carbon dioxide.'), 'reworded');
  // the criteria sentence without the sample is not that form
  assert.equal(judge('Describe how a prokaryote in a deep-sea vent obtains its energy and carbon.',
    'A good answer names the energy source and the carbon source of one deep-sea vent prokaryote and says how each is obtained.'), 'diverges');
});

test('a bare-value source solution framed in the question\'s own words is reworded; framed in other words it diverges', () => {
  // Chemistry 1.4: the simulation exercise's key is symbols and values only.
  const bare = readModule(`<document xmlns="http://cnx.rice.edu/cnxml"><content>
    <exercise id="sim"><problem><para>Use the water displacement approach to measure the mass and volume of the unknown material (select the green block with question marks).</para></problem>
      <solution><para>m = 18.58 g, V = 5.7 mL</para></solution></exercise>
  </content></document>`);
  const question = 'Use the water displacement approach to measure the mass and volume of the unknown material (select the green block with question marks).';
  const judge = (model) => judgeSelfcheck({ type: 'selfcheck', question, model }, bare).status;
  assert.equal(judge('m = 18.58 g, V = 5.7 mL'), 'verbatim');
  assert.equal(judge('The mass of the unknown material is m = 18.58 g, and the volume is V = 5.7 mL.'), 'reworded');
  // the framing must be the question's: an explanation the source does not give is a divergence
  assert.equal(judge('Because the block sinks, its density exceeds that of water, which follows from m = 18.58 g, V = 5.7 mL and from buoyancy.'), 'diverges');
  // and the values must all be there
  assert.equal(judge('The mass of the unknown material is m = 18.58 g.'), 'diverges');
});

test('a one-phrase source solution carried whole in a sentence-long model answer is reworded, not diverging', () => {
  // Anatomy and Physiology 17.6: the Interactive Link key "Cortisol." has to be
  // wrapped in a sentence so the selfcheck rubric can hold two checkpoints.
  const selfcheck = (model) => judgeSelfcheck({
    type: 'selfcheck',
    question: 'Which hormone produced by the adrenal glands is responsible for mobilization of energy stores?',
    model,
  }, source);
  const wrapped = selfcheck('Cortisol is the hormone produced by the adrenal glands that is responsible for mobilization of energy stores.');
  assert.equal(wrapped.status, 'reworded');
  assert.equal(wrapped.exercise.id, 'ex-short');
  assert.equal(selfcheck('Cortisol.').status, 'verbatim');
  // a wrong hormone in the same sentence still diverges
  assert.equal(selfcheck('Aldosterone is the hormone produced by the adrenal glands that is responsible for mobilization of energy stores.').status, 'diverges');
});

test('isLifeSciencesPage scopes the body-print gate to biology and microbiology, not math', () => {
  assert.equal(isLifeSciencesPage('content/life-health-sciences/microbiology/04-prokaryotic-diversity/05-deeply-branching-bacteria.md'), true);
  assert.equal(isLifeSciencesPage('content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md'), true);
  assert.equal(isLifeSciencesPage('content/math/precalculus/01-intro/01-intro.md'), false);
});

test('a self-check model answer is measured by how much of it comes from the source solution', () => {
  const selfcheck = (model) => judgeSelfcheck({
    type: 'selfcheck',
    question: 'Describe the pathway of electron transfer from photosystem II to photosystem I.',
    model,
  }, source);
  assert.equal(selfcheck('Electrons leave photosystem II, pass through plastoquinone to the cytochrome complex, then plastocyanin, and arrive at photosystem I.').status, 'verbatim');
  // half of a solution is still the solution's own words
  assert.equal(selfcheck('Electrons leave photosystem II and pass through plastoquinone to the cytochrome complex.').status, 'verbatim');
  const invented = selfcheck('Electrons are carried by ferredoxin and NADP reductase directly into the Calvin cycle, bypassing every complex.');
  assert.equal(invented.status, 'diverges');
  assert.ok(invented.coverage < MODEL_COVERAGE_FLOOR);
  assert.equal(selfcheck('Why might an organism benefit from more than one pigment?').status, 'diverges');
});

test('a self-check whose matched source question is UNKEYED is counted, not judged', () => {
  // Microbiology prints no answer for its Short Answer, Critical Thinking, and
  // Check Your Understanding questions; the model answer is author-written from
  // the module. The question still matches its source exercise, so the item is
  // not `unmatched` — measuring it against an empty solution scores 0 and used
  // to read as `diverges`, which fails the run.
  const unkeyedSource = readModule(`<document xmlns="http://cnx.rice.edu/cnxml">
    <content>
      <section class="short-answer"><title>Short Answer</title>
        <exercise id="sa-1"><problem><para>Why was the invention of the microscope important for microbiology?</para></problem></exercise>
      </section>
    </content>
  </document>`);
  const verdict = judgeSelfcheck({
    type: 'selfcheck',
    question: 'Why was the invention of the microscope important for microbiology?',
    model: 'Microbes could not be seen before the microscope, so their existence could only be theorized.',
  }, unkeyedSource);
  assert.equal(verdict.status, 'unkeyed');
  assert.equal(verdict.exercise.id, 'sa-1');
  // and the keyed case still works the same way it always did
  assert.equal(judgeSelfcheck({
    type: 'selfcheck',
    question: 'Describe the pathway of electron transfer from photosystem II to photosystem I.',
    model: 'Electrons leave photosystem II, pass through plastoquinone to the cytochrome complex, then plastocyanin, and arrive at photosystem I.',
  }, source).status, 'verbatim');
});

test('pageItems reads the four graded shortcode kinds with their line numbers', () => {
  const items = pageItems([
    '# Page',
    '{{< multiplechoice question="Q1?" answer="b" >}}',
    'a',
    'b',
    '{{< /multiplechoice >}}',
    '{{< textin question="T ________." answer="t" accept="ts" >}}',
    '{{< selfcheck question="S?" >}}',
    'Model answer.',
    '{{< /selfcheck >}}',
    '{{< fillin question="Solve: $x+1=3$." answer="2" >}}',
  ].join('\n'));
  assert.deepEqual(items.map((item) => [item.type, item.line]), [['multiplechoice', 2], ['fillin', 10], ['textin', 6], ['selfcheck', 7]]);
  assert.deepEqual(items[0].options, ['a', 'b']);
  assert.equal(items[3].model, 'Model answer.');
  assert.equal(items[1].answer, '2');
});

/* ---- math fill-ins -------------------------------------------------------- */

test('numbers are read from prose, number words, grouped figures, and dashes alike', () => {
  assert.deepEqual(textNumbers('207,500 to 2,225,000; 8,22; −3.2; .6 seconds; –68 ft/sec; $40'), [207500, 2225000, 8, 22, -3.2, 0.6, -68, 40]);
  assert.deepEqual(numberWords('thirty-two 49-cent stamps and twelve, one-fourth, ten-thousands, twice, negative twenty-three'), [32, 12, 2, 23]);
  assert.deepEqual(unitTotals('4 lbs. 8 oz.; 9 ft 2 in; 2 hours 15 minutes'), [72, 110, 135]);
  // The CNXML can set an abbreviation's period apart, and gallons carry quarts.
  assert.deepEqual(unitTotals('8 lbs . 15 oz; 11 gal. 2 qt.'), [143, 46]);
});

test('MathML values: fractions are quotients, a minus sign is a sign, a mixed number is a sum, and "3,333.33" is one number', () => {
  const math = (inner) => parseXml(`<p xmlns:m="http://www.w3.org/1998/Math/MathML"><m:math>${inner}</m:math></p>`);
  assert.deepEqual(mathmlValues(math('<m:mo>−</m:mo><m:mfrac><m:mn>3</m:mn><m:mn>8</m:mn></m:mfrac>')), [-0.375, 3, 8]);
  assert.deepEqual(mathmlValues(math('<m:mn>2</m:mn><m:mfrac><m:mn>1</m:mn><m:mn>2</m:mn></m:mfrac>')), [2, 0.5, 2.5, 1, 2]);
  assert.deepEqual(mathmlValues(math('<m:mi>x</m:mi><m:mo>=</m:mo><m:mo>−</m:mo><m:mn>11</m:mn>')), [-11]);
  // Grouped digits keep both readings unless the group starts with 0.
  assert.deepEqual(mathmlValues(math('<m:mn>3</m:mn><m:mo>,</m:mo><m:mn>333.33</m:mn>')), [3333.33, 3, 333.33]);
  assert.deepEqual(mathmlValues(math('<m:mn>84</m:mn><m:mo>,</m:mo><m:mn>000</m:mn>')), [84000]);
  assert.deepEqual(mathmlValues(math('<m:mn>7</m:mn><m:mo>,</m:mo><m:mo>−</m:mo><m:mn>21</m:mn>')), [7, -21]);
});

test('a page key is its values; a symbolic key is not judged', () => {
  assert.deepEqual(answerValues('-\\frac{3}{8}'), [-0.375]);
  assert.deepEqual(answerValues('2\\frac{1}{2}'), [2.5]);
  assert.deepEqual(answerValues('-2,-8'), [-2, -8]);
  assert.deepEqual(answerValues('(12,8)'), [12, 8]);
  assert.deepEqual(answerValues('207500,222500'), [207500, 222500]);
  assert.equal(answerValues('-x-3'), null);
  assert.equal(answerValues('(10,\\infty)'), null);
  assert.equal(answerValues('\\sqrt{2}'), null);
  assert.deepEqual(latexNumbers('Solve $3(w + 5)^2 = 27$ and $\\frac{1}{2}$, two decimal places, \\$25,000'), [3, 5, 2, 27, 1, 2, 0.5, 2, 25000]);
  assert.deepEqual(latexNumbers('Solve $2^x=1{,}000$ and $37{,}519{,}248$'), [2, 1000, 37519248], 'a KaTeX digit group is one number');
  assert.deepEqual(latexShape('$a_n = 3^n + 4$ and $\\tfrac{n!}{(n+1)!}$ at $30^\\circ$'), [1, 1, 0, 2]);
});

test('values agree when one is the other rounded to its printed places, and not otherwise', () => {
  assert.ok(valuesAgree(165 / 74, 2.2));
  assert.ok(valuesAgree(18.1, 18));
  assert.ok(valuesAgree(0.375, 3 / 8));
  assert.ok(!valuesAgree(5.4, 5.5));
  assert.ok(!valuesAgree(7.2, 3.2));
  assert.ok(!valuesAgree(155, 156));
});

const MATH_MODULE = `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML">
<content>
<exercise id="ex-example"><problem><para>Write the first five terms of the sequence whose general term is <m:math><m:msub><m:mi>a</m:mi><m:mi>n</m:mi></m:msub><m:mo>=</m:mo><m:mn>4</m:mn><m:mi>n</m:mi><m:mo>−</m:mo><m:mn>3</m:mn></m:math>.</para></problem>
<solution><para>The first five terms are <m:math><m:mn>1</m:mn><m:mo>,</m:mo><m:mn>5</m:mn><m:mo>,</m:mo><m:mn>9</m:mn><m:mo>,</m:mo><m:mn>13</m:mn><m:mo>,</m:mo><m:mn>17</m:mn></m:math>.</para></solution></exercise>
<exercise id="ex-field"><problem><para>The distance between opposite corners of a rectangular field is four more than the width of the field. The length of the field is twice its width. Find the distance between the opposite corners. Round to the nearest tenth.</para></problem>
<solution><para>The distance to the opposite corner is 3.2.</para></solution></exercise>
<exercise id="ex-stamps"><problem><para>Eric paid $19.88 for stamps. The number of 49-cent stamps was eight more than twice the number of 35-cent stamps. How many of each did he buy?</para></problem>
<solution><para>Eric bought thirty-two 49-cent stamps and twelve 35-cent stamps.</para></solution></exercise>
<exercise id="ex-system"><problem><para>Translate to a system of equations: the sum of two numbers is negative twenty-three. One number is 7 less than the other.</para></problem>
<solution><para><m:math><m:mi>m</m:mi><m:mo>+</m:mo><m:mi>n</m:mi><m:mo>=</m:mo><m:mo>−</m:mo><m:mn>23</m:mn></m:math>, <m:math><m:mi>m</m:mi><m:mo>=</m:mo><m:mi>n</m:mi><m:mo>−</m:mo><m:mn>7</m:mn></m:math></para></solution></exercise>
<exercise id="ex-graph"><problem><para>Find the slope of the line shown.</para><media alt="a line"><image src="line.png"/></media></problem>
<solution><para>The slope is 2.</para></solution></exercise>
</content></document>`;

test('a fillin is confirmed by the source solution, matched by prose, numbers in order, and math shape', () => {
  const source = readModule(MATH_MODULE);
  const sequence = (formula, answer) => judgeFillin({ question: `Write the first five terms of the sequence whose general term is $a_n=${formula}$. Enter the terms separated by commas.`, answer }, source);
  assert.equal(sequence('4n-3', '1,5,9,13,17').status, 'confirmed');
  assert.equal(sequence('4n-3', '1,5,9,13,18').status, 'key-differs');
  // Same words, same numbers, different order or shape: a page variant, not this exercise.
  assert.equal(sequence('3n-4', '-1,2,5,8,11').status, 'unmatched');
  assert.equal(sequence('3^n+4', '7,13,31,85,247').status, 'unmatched');
});

test('a quotient the source writes with a slash is a printed value', () => {
  const m = (inner) => parseXml(`<m:math xmlns:m="http://www.w3.org/1998/Math/MathML"><m:mrow>${inner}</m:mrow></m:math>`);
  const near = (values, want) => values.some((value) => Math.abs(value - want) < 1e-9);
  assert.ok(near(mathmlValues(m('<m:mrow><m:mn>70</m:mn></m:mrow><m:mtext>/</m:mtext><m:mn>3</m:mn>')), 70 / 3));
  assert.ok(near(mathmlValues(m('<m:mn>1</m:mn><m:mo>/</m:mo><m:mn>4</m:mn>')), 0.25));
  // A letter on either side is no number: nothing is added.
  assert.ok(!near(mathmlValues(m('<m:mi>x</m:mi><m:mtext>/</m:mtext><m:mn>3</m:mn>')), 1 / 3));
});

test('a fillin rounds against the source, reads number words, and is not judged from a figure or a restated problem', () => {
  const source = readModule(MATH_MODULE);
  const field = (answer) => judgeFillin({ question: 'The distance between opposite corners of a rectangular field is four more than the width of the field. The length of the field is twice its width. Find the distance between the opposite corners. Round to the nearest tenth.', answer }, source);
  assert.equal(field('3.2').status, 'confirmed');
  assert.equal(field('7.2').status, 'key-differs');
  assert.match(field('7.2').detail, /ex-field/);
  // A signed-rate pin holds a negative key to the size the source prints,
  // and nothing else: without the pin, or with a wrong size, the key differs.
  const fieldStem = 'The distance between opposite corners of a rectangular field is four more than the width of the field. The length of the field is twice its width. Find the distance between the opposite corners. Round to the nearest tenth.';
  assert.equal(judgeFillin({ question: `${fieldStem} Enter the rate of change in miles per hour, negative if the quantity is decreasing.`, answer: '-3.2' }, source).status, 'confirmed');
  assert.equal(judgeFillin({ question: `${fieldStem} Enter the rate of change in miles per hour, negative if the quantity is decreasing.`, answer: '-7.2' }, source).status, 'key-differs');
  assert.equal(field('-3.2').status, 'key-differs');
  // The source's print kept as an `accept` member confirms the item; an
  // accept member the source does not print does not.
  assert.equal(judgeFillin({ question: fieldStem, answer: '5.5', accept: '3.2' }, source).status, 'confirmed');
  assert.equal(judgeFillin({ question: fieldStem, answer: '5.5', accept: '7.2;;3.2' }, source).through, 'accept');
  assert.equal(judgeFillin({ question: fieldStem, answer: '5.5', accept: '7.2' }, source).status, 'key-differs');
  const stamps = judgeFillin({ question: 'Eric paid \\$19.88 for stamps. The number of 49-cent stamps was eight more than twice the number of 35-cent stamps. How many of each did he buy? Enter the 49-cent count, then the 35-cent count.', answer: '32, 12' }, source);
  assert.equal(stamps.status, 'confirmed');
  const system = judgeFillin({ question: 'Translate to a system of equations and solve: the sum of two numbers is negative twenty-three. One number is 7 less than the other. Find the smaller.', answer: '-15' }, source);
  assert.equal(system.status, 'unkeyed');
  assert.equal(judgeFillin({ question: 'Find the slope of the line shown.', answer: '\\frac{2}{5}' }, source).status, 'figure');
  assert.equal(judgeFillin({ question: 'Using the map above, find the distance.', answer: '350' }, source).status, 'figure');
  assert.equal(judgeFillin({ question: 'Find the slope of the line through $(1,2)$ and $(3,4)$.', answer: '1' }, source).status, 'unmatched');
  assert.equal(judgeFillin({ question: 'Translate to a system of equations: the sum of two numbers is negative twenty-three. One number is 7 less than the other.', answer: 'm+n=-23' }, source).status, 'symbolic');
});

/* ---- the corpus ----------------------------------------------------------- */

test('every disclosed deviation names a mapped page and an erratum number', () => {
  for (const deviation of DISCLOSED_DEVIATIONS) {
    assert.ok(existsSync(new URL(deviation.page, `file://${repositoryRoot}`)), `${deviation.page} exists`);
    assert.ok(Number.isInteger(deviation.erratum) && deviation.erratum > 0, `${deviation.exercise} cites an erratum`);
    assert.ok(['key', 'options', 'solution'].includes(deviation.kind));
    assert.ok(deviation.reason.length > 20, 'the reason says what the module settles');
  }
});

// Core playbook §0 rule 4: a corrected answer carries a visible Source note
// after its item. Chemistry's note has one form (docs/subjects/chemistry.md,
// "Source defects and Source notes"), so it can be counted: Section 2.7's
// corrected formula key reached its checker with the erratum, the decisions
// entry, and the deviation line ordered, and no note on the page.
test('every corrected key of a Chemistry page has its Source note on the page', () => {
  const chemistry = DISCLOSED_DEVIATIONS.filter((deviation) => deviation.kind === 'key'
    && deviation.page.startsWith('content/physical-sciences/chemistry/'));
  assert.ok(chemistry.length >= 3, 'the Chemistry key deviations are read');
  for (const page of new Set(chemistry.map((deviation) => deviation.page))) {
    // One note per corrected key, or one plural note ("the answers graded
    // for …") after the last corrected part of a multi-part exercise, which
    // then stands for every corrected part of that exercise: 9.5's balloon
    // exercise carried the same sentence five times. A plural note
    // discharges one exercise and no more, the largest first, and a page
    // with more plural notes than multi-part exercises is refused.
    const onPage = chemistry.filter((deviation) => deviation.page === page);
    const parts = new Map();
    for (const deviation of onPage) {
      const exercise = deviation.exercise.replace(/\([a-z]+\)$/, '');
      parts.set(exercise, (parts.get(exercise) ?? 0) + 1);
    }
    const multiPart = [...parts.values()].filter((count) => count > 1).sort((a, b) => b - a);
    const text = readFileSync(path.join(repositoryRoot, page), 'utf8');
    const plural = (text.match(/^\*Source note:\* the answers graded /gm) ?? []).length;
    const singular = (text.match(/^\*Source note:\* the answer graded /gm) ?? []).length;
    // Section 3.1's plural note predates the rule: it stands for one entry
    // whose exercise is keyed as three items.
    const discharging = Math.min(plural, multiPart.length);
    const discharged = multiPart.slice(0, discharging).reduce((sum, count) => sum + count, 0);
    const wanted = onPage.length - discharged;
    const standing = singular + (plural - discharging);
    assert.ok(standing >= wanted, `${page}: ${onPage.length} corrected key(s), ${discharged} covered by ${discharging} plural note(s), ${wanted} left for ${standing} "*Source note:* the answer graded …" paragraph(s)`);
  }
});

// Physics 1 takes the rule (docs/subjects/physics-inherited.md, "Source
// defects and Source notes"), and its pages differ in two ways. One note
// stands for the components of one vector (the Chapter 4 Review's Problem 87),
// which are entries of one exercise under one label. And a corrected key whose
// fault is the source's unit, its letter for a vector, or its two answers
// printed in the other order has a note that says that. An exercise with a plural note is discharged as
// above. `shortOfNotes` is the entries a page has beyond its notes.
const PHYSICS_KEY_NOTE = /^\*Source note:\* (?:the answers? graded |the source prints [^.\n]*?; the answer graded |the source prints the answers to |the source’s answer prints another unit |the source’s answer letters this vector )/gm;
function shortOfNotes(text, entries) {
  const labels = new Map();
  // (Two components of one vector are one.)
  for (const { exercise, reason = '' } of entries) labels.set(`${exercise} ${/\b[xyz]-component\b/.test(reason) ? 'vector' : reason}`, exercise.replace(/\([a-z]+\)$/, ''));
  const parts = new Map();
  for (const exercise of labels.values()) parts.set(exercise, (parts.get(exercise) ?? 0) + 1);
  const notes = [...text.matchAll(PHYSICS_KEY_NOTE)].map((match) => text.slice(match.index).split('\n', 1)[0]);
  const plural = notes.filter((note) => /\bthe answers graded |^\*Source note:\* the source prints the answers to /.test(note)).length;
  const multiPart = [...parts.values()].filter((count) => count > 1).sort((a, b) => b - a).slice(0, plural);
  return labels.size - multiPart.reduce((sum, count) => sum + count, 0) - (notes.length - multiPart.length);
}
test('every corrected key of a Physics page has its Source note on the page', () => {
  const physics = DISCLOSED_DEVIATIONS.filter((deviation) => deviation.kind === 'key' && deviation.page.startsWith('content/physical-sciences/physics-1/'));
  assert.ok(physics.length >= 40, `the Physics key deviations are read (${physics.length})`);
  for (const page of new Set(physics.map((deviation) => deviation.page))) {
    const text = readFileSync(path.join(repositoryRoot, page), 'utf8');
    const owed = physics.filter((deviation) => deviation.page === page);
    assert.ok(shortOfNotes(text, owed) <= 0, `${page}: ${shortOfNotes(text, owed)} corrected key(s) with no "*Source note:* the answer graded …" paragraph`);
  }
  const one = '*Source note:* the answer graded here is not the one the source prints for the velocity.';
  assert.equal(shortOfNotes(one, [{ exercise: 'a', reason: 'prints 2 for the x-component' }, { exercise: 'a', reason: 'prints 3 for the y-component' }]), 0, 'two components, one note');
  assert.equal(shortOfNotes(one, [{ exercise: 'a(e)', reason: 'at 4.0 s' }, { exercise: 'a(e)', reason: 'at 6.0 s' }]), 1, 'two values of one part owe two');
  assert.equal(shortOfNotes(one, [{ exercise: 'a(a)' }, { exercise: 'a(b)' }]), 1, 'two parts owe two notes');
  assert.equal(shortOfNotes('*Source note:* the answers graded for the two items above are not the ones the source prints.', [{ exercise: 'a(a)' }, { exercise: 'a(b)' }]), 0, 'or one plural note');
  assert.equal(shortOfNotes('*Source note:* the source works the tension from a rounded sine.', [{ exercise: 'a' }]), 1, 'a note on something else is not it');
});

// The erratum file is a gitignored local scratchpad, so this only has
// something to resolve against on an authoring machine; in CI it is skipped
// by name, the same shape as the bundle-absent skip below. Without it, a
// deviation could cite an erratum number that names nothing — the tool's
// header promises each is "backed by a confirmed erratum", and until now
// nothing read the file to see.
const errataPath = path.join(repositoryRoot, 'docs/openstax-errata.md');
test('every disclosed deviation cites an erratum that exists in the local errata file', {
  skip: !existsSync(errataPath) && 'docs/openstax-errata.md is gitignored and absent here — run on the authoring machine',
}, () => {
  const numbered = new Set(
    [...readFileSync(errataPath, 'utf8').matchAll(/^### (\d+)\. /gm)].map((m) => Number(m[1])),
  );
  assert.ok(numbered.size > 0, 'the errata file numbers its entries as `### N. …`');
  for (const deviation of DISCLOSED_DEVIATIONS) {
    assert.ok(numbered.has(deviation.erratum), `${deviation.exercise} cites erratum ${deviation.erratum}, which docs/openstax-errata.md does not carry`);
  }
});

// `/sources/` is gitignored, so this only has a corpus to read on a machine
// that has run `npm run source:fetch`; in CI it is skipped by name, exactly as
// the real-checkout test in tools/source/openstax-source.test.mjs is. The
// fixture tests below prove the skip path itself.
// Under strict mode an absent checkout fails the test instead of skipping it.
test('the corpus carries no undisclosed departure from a source key', {
  skip: absentBundles.length > 0 && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && `run npm run source:fetch first (not checked out: ${absentBundles.join(', ')})`,
}, () => {
  const { failures, counts, confirmed, skipped, sectionsSkipped, deviationsExercised } = checkCorpus(repositoryRoot);
  assert.deepEqual(failures, []);
  assert.deepEqual(skipped, {});
  assert.equal(sectionsSkipped, 0);
  // A deviation may be exercised by any kind that judges against a source
  // exercise or table.
  assert.equal(deviationsExercised, DISCLOSED_DEVIATIONS.length, 'every listed deviation is exercised');
  // An item per deviation at least; more where one unlettered exercise is
  // carried as several items under one erratum (Chemistry 3.25: three
  // aluminum masses, one deviation).
  assert.ok(
    counts.multiplechoice.disclosed + (counts.textinDisclosed ?? 0)
      + counts.selfcheck.disclosed + counts.sortbins.disclosed + counts.fillin.disclosed
      >= DISCLOSED_DEVIATIONS.length,
    'every listed deviation discloses at least one item',
  );
  assert.ok(confirmed > 0);
});

/* ---- a repository with no source checkout (CI, a fresh clone) ------------- */

/** A repository root that carries the real lock and map but none of the
 * pinned checkouts, plus whatever `extra` sets up inside it. */
function withBareRepository(extra, body) {
  const root = mkdtempSync(path.join(tmpdir(), 'verify-source-keys-'));
  try {
    mkdirSync(path.join(root, 'data/openstax'), { recursive: true });
    for (const file of ['source-lock.json', 'source-map.json']) {
      cpSync(path.join(repositoryRoot, 'data/openstax', file), path.join(root, 'data/openstax', file));
    }
    extra(root);
    return body(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('a bundle with no checkout is skipped by name, not failed, and the floor is not a baseline', () => {
  withBareRepository(() => {}, (root) => {
    const result = checkCorpus(root);
    assert.deepEqual(result.failures, [], 'an absent checkout is not a corpus defect');
    assert.equal(result.sections, 0);
    assert.equal(result.confirmed, 0);
    assert.deepEqual(Object.keys(result.skipped).sort(), [...lock.bundleKeys].sort(), 'every bundle is named');
    // A Chapter Review page is read as a section is, so it is in the tally.
    assert.equal(result.sectionsSkipped, mappedSections.length + mappedReviews.length, 'every mapped section and review page is in the skip tally');

    const lines = skipLines(root, loadSourceLock(root), result.skipped);
    assert.equal(lines.length, lock.bundleKeys.length);
    for (const line of lines) assert.match(line, /^⊘ \d+ mapped section\(s\) skipped: bundle [\w-]+ is not checked out at sources\/openstax\/[\w-]+\/ \(run npm run source:fetch -- --bundle [\w-]+\)$/);

    // The summary must not be readable as a baseline: update-baselines parses
    // the count with this exact pattern, and a partial run has no count to
    // record. A complete run keeps the shape.
    const { pattern } = BASELINE_SOURCES.find((source) => source.label === 'verify-source-keys');
    const partial = summaryLine(result);
    assert.match(partial, /^⊘ source-key cross-check \(partial: \d+ of \d+ mapped sections skipped, no checkout\): 0 keyed answers/);
    assert.equal(partial.match(pattern), null, 'a partial count cannot be recorded as the baseline');
    assert.match(summaryLine({ ...result, sectionsSkipped: 0 }), pattern);
    // A corrected text-in key (Chemistry 2.7's "AIF₃") is a disclosed
    // correction, never a member of the text-in tally: that tally is summed
    // whole into the confirmed count, and `disclosed` inside it once made
    // the count NaN.
    const corrected = summaryLine({ ...result, sectionsSkipped: 0, counts: { ...result.counts, textinDisclosed: 1 } });
    assert.match(corrected, pattern);
    assert.match(corrected, / 1 disclosed correction\(s\);/);
  });
});

test('a checkout that is present is read in full: a module missing from it is still a failure', () => {
  const section = mappedSections.find((entry) => entry.bundle === 'biology-bundle');
  withBareRepository((root) => {
    // The biology checkout directory exists but holds no modules; the page it
    // maps is present so the module check is what fires.
    mkdirSync(bundleSourceDirectory(root, loadSourceLock(root), 'biology-bundle'), { recursive: true });
    mkdirSync(path.dirname(path.join(root, section.localPath)), { recursive: true });
    cpSync(path.join(repositoryRoot, section.localPath), path.join(root, section.localPath));
  }, (root) => {
    const result = checkCorpus(root, { contentRoot: path.dirname(section.localPath) });
    assert.equal(result.sectionsSkipped, 0, 'a present checkout skips nothing');
    assert.ok(result.failures.some((failure) => failure.page === section.localPath
      && failure.detail.includes(`pinned module ${section.moduleId} is not checked out`)));
  });
});

test('the CLI given a path that matches nothing prints no tick and exits 2', () => {
  for (const nowhere of ['content/nowhere', 'README.md']) {
    const { status, stdout, stderr } = spawnSync(process.execPath, [TOOL, nowhere], { cwd: repositoryRoot, encoding: 'utf8' });
    assert.equal(status, 2, nowhere);
    assert.match(stderr, /holds no mapped page this gate reads, so nothing was checked/);
    assert.doesNotMatch(stdout, /✓/);
  }
});

test('ATHENAEUM_REQUIRE_SOURCES turns an absent-bundle skip into a CLI failure that names the variable', () => {
  withBareRepository(() => {}, (root) => {
    const strict = spawnSync(process.execPath, [TOOL, 'content'], {
      cwd: root,
      env: { ...process.env, ATHENAEUM_REQUIRE_SOURCES: '1' },
      encoding: 'utf8',
    });
    assert.equal(strict.status, 1, 'strict mode fails instead of exiting 0 on a partial read');
    assert.match(strict.stderr, /ATHENAEUM_REQUIRE_SOURCES/);
    assert.match(strict.stderr, /source-key cross-check/);

    const lenientEnv = { ...process.env };
    delete lenientEnv.ATHENAEUM_REQUIRE_SOURCES;
    const lenient = spawnSync(process.execPath, [TOOL, 'content'], {
      cwd: root,
      env: lenientEnv,
      encoding: 'utf8',
    });
    assert.equal(lenient.status, 0, 'without the variable the same fixture still exits 0 partial');
  });
});


/* ---- sortbins against a source comparison table --------------------------- */

import { judgeSortbins } from './verify-source-keys.mjs';

const TABLE_MODULE = `<document xmlns="http://cnx.rice.edu/cnxml">
<content>
<table id="tab-1" class="top-titled" summary=""><tgroup cols="3">
<thead>
<row><entry namest="col1" nameend="col3" align="left">Difference between Prokaryotic and Eukaryotic Replication</entry></row>
<row><entry>Property</entry><entry>Prokaryotes</entry><entry>Eukaryotes</entry></row>
</thead>
<tbody>
<row><entry>Origin of replication</entry><entry>Single</entry><entry>Multiple</entry></row>
<row><entry>Telomerase</entry><entry>Not present</entry><entry>Present</entry></row>
<row><entry>Sliding clamp</entry><entry>Sliding clamp</entry><entry>PCNA</entry></row>
</tbody>
</tgroup></table>
</content>
</document>`;

const tableSource = readModule(TABLE_MODULE);

test('readModule reads a CALS table: title from the spanning thead row, headers from the last', () => {
  assert.equal(tableSource.tables.length, 1);
  const [table] = tableSource.tables;
  assert.equal(table.id, 'tab-1');
  assert.equal(table.title, 'Difference between Prokaryotic and Eukaryotic Replication');
  assert.deepEqual(table.header, ['Property', 'Prokaryotes', 'Eukaryotes']);
  assert.equal(table.rows.length, 3);
  assert.deepEqual(table.rows[0], ['Origin of replication', 'Single', 'Multiple']);
});

const sortbinsItem = (items, bins = ['Prokaryotes', 'Eukaryotes']) => ({
  type: 'sortbins', question: 'Assign each replication property.', bins, items,
});

test('a sortbins whose items each read as their keyed column is confirmed', () => {
  const verdict = judgeSortbins(sortbinsItem([
    { label: 'Single origin of replication', bin: 0 },
    { label: 'Multiple origins of replication', bin: 1 },
    { label: 'Telomerase not present', bin: 0 },
    { label: 'PCNA sliding clamp', bin: 1 },
  ]), tableSource);
  assert.equal(verdict.status, 'confirmed');
  assert.equal(verdict.table.id, 'tab-1');
});

test('an item that reads strictly better under the other column is a mis-binned item', () => {
  const verdict = judgeSortbins(sortbinsItem([
    { label: 'Single origin of replication', bin: 1 },
    { label: 'Multiple origins of replication', bin: 0 },
    { label: 'Telomerase not present', bin: 0 },
    { label: 'PCNA sliding clamp', bin: 1 },
  ]), tableSource);
  assert.equal(verdict.status, 'assignment-differs');
  assert.match(verdict.detail, /Single origin of replication.*"Prokaryotes" in table tab-1/);
});

test('bins that name no table columns, or items no table row covers, are unmatched', () => {
  assert.equal(judgeSortbins(sortbinsItem([
    { label: 'Single origin of replication', bin: 0 },
    { label: 'Multiple origins of replication', bin: 1 },
  ], ['Plants', 'Animals']), tableSource).status, 'unmatched');
  assert.equal(judgeSortbins(sortbinsItem([
    { label: 'High ribosome density', bin: 0 },
    { label: 'Membrane-bound organelles', bin: 1 },
  ]), tableSource).status, 'unmatched');
});



test('pageItems strips a selfcheck rubric tail — checkpoints never distort source coverage', () => {
  const markdown = `{{< selfcheck question="Describe the pathway of electron transfer from photosystem II to photosystem I." hint="h" >}}
Electrons leave photosystem II, pass through plastoquinone to the cytochrome complex, then plastocyanin, and arrive at photosystem I.
===CHECKS===
electrons leave photosystem II
pass through plastoquinone to the cytochrome complex
arrive at photosystem I
{{< /selfcheck >}}
`;
  const [item] = pageItems(markdown);
  assert.equal(item.type, 'selfcheck');
  assert.doesNotMatch(item.model, /===CHECKS===/);
  assert.doesNotMatch(item.model, /electrons leave photosystem II\s*$/i);
  assert.equal(judgeSelfcheck(item, source).status, 'verbatim', 'a checkpointed selfcheck still judges verbatim on its model part');
});


/* ---- summary provenance ---------------------------------------------------- */

const SUMMARY_MODULE = `<document xmlns="http://cnx.rice.edu/cnxml">
<content>
<para>Body prose about replication machinery.</para>
<section id="s1" class="summary"><title>Section Summary</title>
<para>Replication in prokaryotes starts from a single origin of replication.</para></section>
</content>
</document>`;

test('a textin answer drawn from the module summary reports the summary provenance', () => {
  const summarySource = readModule(SUMMARY_MODULE);
  const textin = (question, answer) => judgeTextin({ type: 'textin', question, answer }, summarySource).status;
  assert.equal(textin('Prokaryotic replication starts from a ________ origin of replication.', 'single'), 'summary');
  assert.equal(textin('Body prose describes replication ________.', 'machinery'), 'body');
  assert.equal(textin('A packet of light energy is a ________.', 'photon'), 'unsourced');
});


/* ---- sortbins against a TRANSPOSED comparison table ----------------------- */

const TRANSPOSED_MODULE = `<document xmlns="http://cnx.rice.edu/cnxml">
<content>
<table id="tab-t" class="top-titled" summary=""><tgroup cols="3">
<thead>
<row><entry namest="col1" nameend="col3">Cell Division Apparatus among Various Organisms</entry></row>
<row><entry></entry><entry>Division of nuclear material</entry><entry>Separation of daughter cells</entry></row>
</thead>
<tbody>
<row><entry>Prokaryotes</entry><entry>Occurs through binary fission.</entry><entry>FtsZ proteins assemble into a ring that pinches the cell in two.</entry></row>
<row><entry>Animal cells</entry><entry>A mitotic spindle forms from the centrosomes. The nuclear envelope dissolves.</entry><entry>Microfilaments form a cleavage furrow that pinches the cell in two.</entry></row>
</tbody>
</tgroup></table>
</content>
</document>`;

test('a sortbins keyed by a transposed table (categories as rows) is confirmed', () => {
  const transposed = readModule(TRANSPOSED_MODULE);
  const verdict = judgeSortbins(sortbinsItem([
    { label: 'Division occurs through binary fission', bin: 0 },
    { label: 'The nuclear envelope dissolves', bin: 1 },
    { label: 'FtsZ proteins assemble into a ring', bin: 0 },
    { label: 'Microfilaments form a cleavage furrow', bin: 1 },
  ], ['Prokaryotes', 'Animal cells']), transposed);
  assert.equal(verdict.status, 'confirmed');
  assert.equal(verdict.table.id, 'tab-t');
  const wrong = judgeSortbins(sortbinsItem([
    { label: 'Division occurs through binary fission', bin: 1 },
    { label: 'The nuclear envelope dissolves', bin: 0 },
    { label: 'FtsZ proteins assemble into a ring', bin: 0 },
    { label: 'Microfilaments form a cleavage furrow', bin: 1 },
  ], ['Prokaryotes', 'Animal cells']), transposed);
  assert.equal(wrong.status, 'assignment-differs');
  assert.match(wrong.detail, /binary fission.*"Prokaryotes" in table tab-t/);
});

test('further items under only some parts of one multiple choice must be held in a followup', async () => {
  const { conditionalUnwrapped, pageItems: items } = await import('./verify-source-keys.mjs');
  const choice = (part, line) => ({ group: 'ex-47', unit: `ex-47(${part})`, type: 'multiplechoice', line, options: ['ionic', 'covalent'], followup: false });
  const ion = (part, line, followup) => ({ group: 'ex-47', unit: `ex-47(${part})`, type: 'textin', line, followup });

  // (a) covalent, (b) ionic with two ion items in the open: both are named.
  const open = conditionalUnwrapped([choice('a', 1), choice('b', 10), ion('b', 20, false), ion('b', 27, false)]);
  assert.deepEqual(open.map((offender) => offender.line), [20, 27]);
  assert.match(open[0].detail, /under only 1 of the 2 parts of source ex-47/);
  assert.match(open[0].detail, /\{\{< followup >\}\}/);
  // Held in a followup: nothing to say. One of the two left out: that one.
  assert.deepEqual(conditionalUnwrapped([choice('a', 1), choice('b', 10), ion('b', 20, true), ion('b', 27, true)]), []);
  assert.deepEqual(conditionalUnwrapped([choice('a', 1), choice('b', 10), ion('b', 20, true), ion('b', 27, false)]).map((offender) => offender.line), [27]);
  // Every part has further items: their presence tells nothing.
  assert.deepEqual(conditionalUnwrapped([choice('a', 1), ion('a', 5, false), choice('b', 10), ion('b', 20, false)]), []);
  // Parts that ask different multiple choices are different questions, not one classification.
  const other = { ...choice('a', 1), options: ['metal', 'nonmetal'] };
  assert.deepEqual(conditionalUnwrapped([other, choice('b', 10), ion('b', 20, false)]), []);
  // A part with no multiple choice, or an exercise of one part, is not this shape.
  assert.deepEqual(conditionalUnwrapped([ion('a', 1, false), choice('b', 10), ion('b', 20, false)]), []);
  assert.deepEqual(conditionalUnwrapped([choice('b', 10), ion('b', 20, false)]), []);
  // Another exercise on the page does not count toward this one's parts.
  assert.deepEqual(conditionalUnwrapped([choice('a', 1), { ...choice('a', 40), group: 'ex-45', unit: 'ex-45(a)' }, { ...ion('a', 50, false), group: 'ex-45', unit: 'ex-45(a)' }]), []);

  // pageItems marks what a followup holds, and nothing else.
  const page = [
    '{{< multiplechoice question="Is BaO ionic or covalent?" answer="ionic" >}}', 'ionic', 'covalent', '{{< /multiplechoice >}}', '',
    '{{< followup >}}',
    '{{< textin question="Is BaO ionic or covalent? Enter the symbol of the cation." answer="Ba²⁺" answerForm="formula" >}}',
    '{{< /followup >}}', '',
    '{{< textin question="What is the formula of water?" answer="H₂O" answerForm="formula" >}}',
  ].join('\n');
  assert.deepEqual(items(page).map((item) => [item.type, Boolean(item.followup)]), [['multiplechoice', false], ['textin', true], ['textin', false]]);
});


test('a mixed-unit time spans half a smaller unit either way in the larger unit', () => {
  const [[low, high]] = unitSpans('8 years 11 months');
  assert.ok(Math.abs(low - (8 + 10.5 / 12)) < 1e-12 && Math.abs(high - (8 + 11.5 / 12)) < 1e-12);
  assert.ok(8.94 >= low && 8.94 <= high, 'the larger-unit key of the logistic exercise lies in the span');
  assert.ok(!(8.99 <= high), 'a key half a month past the print does not');
  const [[from, to]] = unitSpans('24 hours 57 minutes');
  assert.ok(24.95 >= from && 24.95 <= to && !(24.91 >= from));
  assert.deepEqual(unitSpans('8 years; 11 months later; 3 hours 75 minutes'), []);
});
