/**
 * The titled box, the box counts of a Physics footer, and the sentence that
 * gives the value of g (physics-boxes.mjs). The defects are also planted in a
 * whole page in physics-specimen.test.mjs.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { shortcodes, walkMarkdown, maskCode, maskKeys } from '../lib/content.mjs';
import { lintHugo } from './lints.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { choiceSelfcheckStems, REASON_CLOSING } from './chemistry-readings.mjs';
import { GRAVITY_CLAUSE, GRAVITY_SENTENCE, physicsBoxHits } from './physics-boxes.mjs';

const SECTION = 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/03-newtons-second-law.md';
const KC = 'content/physical-sciences/physics-1/knowledge-check-01-04.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';
const MATH = 'content/math/calculus-volume-1/01-functions-and-graphs/01-review-of-functions.md';

const KINDS = ['fillin', 'multiplechoice', 'textin', 'selfcheck'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc })));
const hits = (text, filename = SECTION) => physicsBoxHits(text, itemsOf(text), filename).map((hit) => hit.message);
const one = (messages, pattern, what) => {
  assert.equal(messages.length, 1, `${what}: ${JSON.stringify(messages)}`);
  assert.match(messages[0], pattern, what);
};

const LAW = '$$\\vec{\\mathbf{a}} = \\frac{\\vec{\\mathbf{F}}_{\\text{net}}}{m}$$';
const box = (title, body = `The acceleration of a system is proportional to the net external force.\n\n${LAW}`) => `{{< titledbox${title === null ? '' : ` title="${title}"`} >}}\n${body}\n{{< /titledbox >}}\n`;
const callout = (body) => `{{< callout type="info" >}}\n${body}\n{{< /callout >}}\n`;
const footer = (changes) => `\n---\n\n<small>This section is adapted from [University Physics Volume 1](https://openstax.org). Changes: ${changes}.</small>\n`;

test('a titled box holds what the source boxes: a title, and prose, displays, or both', () => {
  assert.deepEqual(hits(box('Newton’s Second Law of Motion')), []);
  assert.deepEqual(hits(box('Summary of Kinematic Equations (constant $a$)', LAW)), [], 'a title with math, and displays only');
  assert.deepEqual(hits(box('Independence of Motion', 'Motion along one axis is independent of motion along another.')), [], 'prose only');
  assert.deepEqual(hits(box('Weight', '**Weight** is the gravitational force on a mass.')), [], 'a body may open with its term in bold');
});

test('a titled box with no title, no body, or a callout\'s title is refused on every book', () => {
  for (const page of [SECTION, CHEMISTRY, MATH]) {
    one(hits(box(null), page), /missing non-empty `title`/, 'no title');
    one(hits(box(' '), page), /missing non-empty `title`/, 'a blank title');
    one(hits(box(null, LAW), page), /with no title is an `equationbox`/, 'displays with no title');
    one(hits(box('Weight', ''), page), /the box is empty/, 'no body');
  }
  one(hits(box('Interactive')), /is no law or definition/, 'Interactive');
  one(hits(box('Problem-Solving Strategy: Newton’s Laws')), /is no law or definition/, 'Problem-Solving Strategy');
  one(hits(box('By the end of this section, you will be able to:')), /is no law or definition/, 'the objectives');
  one(hits(box('Weight in $N')), /nothing closes/, 'a stray dollar');
  one(hits(box('Weight', `**Weight**\n\n${LAW}`)), /opens with the title "Weight" again/, 'the title twice');
});

test('the shared shortcode rules read a titled box, and an item set in one is masked', () => {
  assert.ok(lintHugo(`# T\n\n${box('Weight').replace('title=', 'kind="law" title=')}`, SECTION).errors.some((e) => /titledbox does not take "kind"/.test(e)));
  assert.ok(lintHugo('# T\n\n{{< titledbox title="Weight" >}}\nWeight.\n', SECTION).errors.some((e) => /titledbox … >\}\} is never closed/.test(e)));
  const masked = maskKeys(box('Weight', 'Weight.\n\n{{< fillin question="What is the weight?" answer="31.4159" hint="Multiply." >}}'));
  assert.doesNotMatch(masked, /31\.4159/);
  assert.match(masked, /title="Weight"/, 'a title is no key');
});

test('on a Physics section a boxed law is not a callout; the boxes that stay callouts pass', () => {
  one(hits(callout(`**Newton’s Second Law of Motion**\n\n${LAW}`)), /write `\{\{< titledbox title="Newton’s Second Law of Motion" >\}\}`/, 'a bold line');
  one(hits(callout('**Weight.** The gravitational force on a mass is its weight.')), /titled "Weight\."/, 'a bold run-in title');
  for (const sound of [
    '**Interactive**\n\nVisit [this simulation](https://openstax.org/l/x) to explore forces.',
    '**Problem-Solving Strategy**\n\n*Applying Newton’s Laws*\n\n1. Draw a sketch.',
    '**Problem-Solving Strategy.** *Applying Newton’s Laws*\n\n1. Draw a sketch.',
    '**Problem-Solving Strategy: Newton’s Laws**\n\n1. Draw a sketch.',
    '**By the end of this section, you will be able to:**\n\n- Define weight.',
    '**Weight** and mass are different quantities.',
  ]) assert.deepEqual(hits(callout(sound)), [], sound.slice(0, 50));
  assert.deepEqual(hits(callout('**Test yourself on Chapters 1–4.** There are no hints.'), KC), [], 'a Knowledge Check opens with its own');
  assert.deepEqual(hits(callout('**Link to Learning**\n\nA [video](https://openstax.org/l/x).'), CHEMISTRY), [], 'Chemistry is not read');
});

test('a Physics footer counts the page\'s boxes, and speaks of none the page lacks', () => {
  const equation = `{{< equationbox >}}\n${LAW}\n{{< /equationbox >}}\n`;
  assert.deepEqual(hits(box('A') + footer('its titled box kept as a box with its title')), []);
  assert.deepEqual(hits(box('A') + box('B') + footer('its two titled boxes kept as boxes with their titles; the figures re-encoded')), []);
  assert.deepEqual(hits(equation.repeat(6) + footer('the source’s six boxed equations kept in boxes')), []);
  assert.deepEqual(hits(equation.repeat(12) + footer('its 12 boxed equations\nkept in boxes')), [], 'digits from 10, over a line break');
  one(hits(box('A') + box('B') + footer('the figures re-encoded')), /"its two titled boxes kept as boxes with their titles"/, 'no clause');
  one(hits(box('A') + box('B') + footer('its three titled boxes kept as boxes with their titles')), /the page has 2 `titledbox`/, 'a wrong count');
  one(hits(equation.repeat(3) + footer('its 3 boxed equations kept in boxes')), /"its three boxed equations kept in boxes"/, 'a digit below ten');
  one(hits(footer('its two titled boxes kept as boxes with their titles')), /the page has no `titledbox`/, 'boxes the page lacks');
  one(hits(footer('its boxed equation kept in a box')), /the page has no `equationbox`/, 'an equation box the page lacks');
  assert.deepEqual(hits(box('A') + footer('none'), CHEMISTRY), [], 'a Physics rule');
});

const NAMED = footer(GRAVITY_CLAUSE);
const fillin = (question, answer = '49.0', rest = 'answerForm="sig-figs:3 last-digit:0"') => `{{< fillin question="${question}" answer="${answer}" ${rest} hint="Weight is mass times $g$." >}}\n`;
const WEIGH = 'What is the weight of a 5.00-kg block?';
const ENTER = 'Enter the weight in newtons.';

test('the sentence that gives g passes in its one form, before the closing', () => {
  assert.equal(GRAVITY_SENTENCE, 'Use $g$ = 9.80 m/s².');
  assert.deepEqual(hits(fillin(`${WEIGH} ${GRAVITY_SENTENCE} ${ENTER}`) + NAMED), []);
  assert.deepEqual(hits(`{{< multiplechoice question="Which block weighs more than 50 N? ${GRAVITY_SENTENCE}" answer="the 6-kg block" >}}\nthe 5-kg block\nthe 6-kg block\n{{< /multiplechoice >}}\n${NAMED}`), []);
  assert.deepEqual(hits(`{{< selfcheck question="Sketch the weight of a 5.00-kg block. ${GRAVITY_SENTENCE}" >}}\nAn arrow.\n===CHECKS===\nan arrow\n{{< /selfcheck >}}\n${NAMED}`), []);
  // A text-in refuses `$` math (lints.mjs), so its letter is italic.
  assert.deepEqual(hits(`{{< textin question="Which unit has the weight of the block? Use *g* = 9.80 m/s²." answer="newton" >}}\n${NAMED}`), []);
  // 15.6's pendulum: the Moon's value is in the stem and the key needs Earth's too.
  assert.deepEqual(hits(fillin(`Find the ratio of the new/old periods of a pendulum if the pendulum were transported from Earth to the Moon, where the acceleration due to gravity is 1.63 m/s². ${GRAVITY_SENTENCE} Enter the ratio.`, '2.45') + NAMED), []);
});

test('a stem that prints its own value, or speaks of g without giving it, is left alone', () => {
  for (const stem of [
    'What is its average acceleration in multiples of $g$ (9.80 m/s²)?',
    'Find the acceleration in multiples of $g$, where $g$ = 9.80 m/s².',
    'What is the scale reading at the pole? Assume that $g$ = 9.83 m/s² at the pole.',
    'If the acceleration of gravity on Mars is 3.7 m/s², what is the range of the ball?',
    'Let $g$ be the acceleration due to gravity, and take $g$ as constant. What is the speed?',
    'Use a mass of 9.80 g of water. What is its volume?',
    'A ball leaves at 9.80 m/s. What is its height?',
  ]) assert.deepEqual(hits(fillin(`${stem} Enter the number.`)), [], stem);
});

test('any other form of the added sentence is refused', () => {
  for (const wrong of [
    'Use $g$ = 9.8 m/s².',
    'Use $g$ = 9.81 m/s².',
    'Use $g = 9.80\\ \\text{m/s}^2$.',
    'Use $g = 9.80$ m/s².',
    'Use $g$ = 9.80 m/s^2.',
    'Use $g$ = 9.80 m/s$^2$.',
    'Use *g* = 9.80 m/s².',
    'Use g = 9.80 m/s².',
    'Use $g$ = 9.80 m/s²',
    'Use $g$ = 9.80 m/s² for the acceleration due to gravity.',
    'Use 9.80 m/s² for $g$.',
    'Use an acceleration due to gravity of 9.8 m/s².',
    '(Use $g$ = 9.80 m/s².)',
    'Take $g$ = 9.80 m/s².',
    'Take $g$ to be 9.80 m/s².',
    'Let $g$ = 9.80 m/s².',
    'Assume $g$ = 9.80 m/s².',
    'Assume that $g = 9.80\\ \\text{m/s}^{2}$.',
    '$g$ = 9.80 m/s².',
  ]) one(hits(fillin(`${WEIGH} ${wrong} ${ENTER}`)), /gives the value of g in another form/, wrong);
  one(hits(`{{< textin question="Which unit? Use $g$ = 9.80 m/s²." answer="newton" >}}\n`), /another form/, 'math in a text-in');
});

test('the sentence is refused beside another value of g', () => {
  one(hits(fillin(`${WEIGH} Take $g$ = 9.81 m/s². ${GRAVITY_SENTENCE} ${ENTER}`) + NAMED), /gives the value of g twice/, 'two sentences');
  for (const own of [
    'A 5.00-kg block sits where $g$ = 9.83 m/s². What is its weight?',
    'A 5.00-kg block falls at 9.8 m/s². What is its weight?',
    'A block hangs where $g = 9.80\\ \\text{m/s}^2$. What is its weight?',
    'On Mars, the acceleration of gravity is 3.7 m/s². What is the weight of the block?',
  ]) one(hits(fillin(`${own} ${GRAVITY_SENTENCE} ${ENTER}`) + NAMED), /prints its own value of g/, own);
});

test('an item whose answer is g takes no sentence: retyping it would pass', () => {
  const asks = (question, answer, rest) => hits(fillin(`${question.replace('@', GRAVITY_SENTENCE)}`, answer, rest) + NAMED);
  one(asks('What does the pendulum give? @ Enter the acceleration due to gravity in m/s².', '9.79'), /the item's answer is g itself/, 'it asks for g');
  one(asks('What is the acceleration at the top of the path? @ Enter the acceleration in m/s².', '9.80'), /prints this item's key/, 'its key is 9.80');
  one(asks('What is the acceleration at the top of the path? @ Enter the acceleration in m/s².', '-9.8', 'answerForm="sig-figs:2 last-digit:0"'), /prints this item's key/, 'its key is −9.8');
  one(asks('What is the friction force on the 1.0-kg block? @ Enter the force in newtons.', '9.8', 'answerForm="sig-figs:2 last-digit:0"'), /prints this item's key/, 'a force of 9.8 N, as 5.6 keys');
  one(asks('What is the acceleration of the ball? @ Enter the acceleration as a vector.', '\\langle 0,-9.80\\rangle'.replaceAll('\\', '\\')), /prints this item's key/, 'a component of its key');
  assert.deepEqual(asks('A rocket gains 49.0 m/s in one second. @ Enter the acceleration in multiples of $g$.', '5.00'), [], 'multiples of g');
});

test('a self-check whose model answer finds 9.8 m/s² takes no sentence (6.2, Problem 49(c))', () => {
  const said = (model, ask = 'What is the maximum acceleration of the truck?', clause = 'one') => hits(`{{< selfcheck question="${ask} ${GRAVITY_SENTENCE}" hint="h" >}}\n${model}\n===CHECKS===\n${clause}\n{{< /selfcheck >}}\n${NAMED}`);
  for (const found of [
    'Its maximum acceleration is $\\mu_\\text{s} g = (1.0)(9.80\\ \\text{m/s}^2) = 9.8\\ \\text{m/s}^2$.',
    'The acceleration is 9.80 m/s², downward.',
    'It is −9.8 m/s² at every point.',
    'The ball’s acceleration is $g$ = 9.80 m/s², downward.',
    'The acceleration of the ball is still $g$ (9.80 m/s²).',
    'With no drag, $a = g = 9.80\\ \\text{m/s}^2$.',
    'The truck gains speed (9.8 m/s² at most).',
  ]) one(said(found), /this self-check's model answer finds/, found);
  one(said('Knowns: $a$ = −9.8 m/s², $v_0$ = −1.4 m/s.', 'A life preserver is thrown down. List the knowns in this problem.'), /model answer finds/, '3.69(a)');
  for (const worked of [
    'The friction is $(0.5)(9.80\\ \\text{m/s}^2) = 4.9\\ \\text{m/s}^2$ for each kilogram.',
    'With $g$ = 9.80 m/s², the acceleration is 4.9 m/s².',
    'The acceleration due to gravity is 9.80 m/s², and half of it is 4.9 m/s².',
    'The acceleration is $9.80\\ \\text{m/s}^2 \\times \\sin 30^\\circ$, or 4.9 m/s².',
    'The acceleration is $\\frac{19.6\\ \\text{N}}{9.80\\ \\text{m/s}^2}$.',
    'The acceleration is $12.0 - 9.80\\ \\text{m/s}^2$, or 2.2 m/s².',
    'The acceleration is less than 9.80 m/s².',
    'The acceleration is 4.9 m/s².\n\n*Source note:* the source prints 9.8 m/s².',
  ]) assert.deepEqual(said(worked), [], worked);
  assert.deepEqual(said('The acceleration is 9.80 m/s², so the speed is 19.6 m/s.', 'Show that the speed after 2.00 s is 19.6 m/s.'), [], 'a step of an item that asks for something else');
});

test('the sentence stands before the closing, and last where there is none', () => {
  one(hits(fillin(`${WEIGH} ${ENTER} ${GRAVITY_SENTENCE}`) + NAMED), /before the closing "Enter …"/, 'after the closing');
  one(hits(`{{< selfcheck question="${GRAVITY_SENTENCE} Sketch the weight of the block." >}}\nAn arrow.\n===CHECKS===\nan arrow\n{{< /selfcheck >}}\n${NAMED}`), /stands last in the stem of a selfcheck/, 'not last');
});

test('one closing may follow the sentence: the demand for the reason on a self-check, one question on a choice (December 29, 2026)', () => {
  const TENSION = 'A 5.00-kg block hangs at rest from a rope. What is the tension in the rope?';
  const OR = 'Is the tension 49 N or 98 N?';
  const choice = (question) => `{{< multiplechoice question="${question}" answer="49 N" hint="Draw the forces." >}}\n49 N\n98 N\n{{< /multiplechoice >}}\n`;
  const selfcheck = (question) => `{{< selfcheck question="${question}" hint="Draw the forces." >}}\nThe net force is zero.\n===CHECKS===\nthe net force is zero\n{{< /selfcheck >}}\n`;
  const said = (item) => hits(item + NAMED);
  // The datum, then the ask.
  assert.deepEqual(said(choice(`${TENSION} ${GRAVITY_SENTENCE} ${OR}`)), []);
  assert.deepEqual(said(selfcheck(`${TENSION} ${GRAVITY_SENTENCE} ${REASON_CLOSING}`)), []);
  // The two as a pair, through the lint that reads pairs and through the whole of it.
  const pair = `${choice(`${TENSION} ${GRAVITY_SENTENCE} ${OR}`)}\n${selfcheck(`${TENSION} ${GRAVITY_SENTENCE} ${REASON_CLOSING}`)}`;
  assert.deepEqual(choiceSelfcheckStems(pair, { ownDemand: true }), []);
  assert.deepEqual(lintLeaks(pair + NAMED, SECTION).errors.filter((error) => /asks the same stem|value of g|\$g\$ = 9\.80/.test(error)), []);
  // The ask, then the datum: this lint refuses both; the pair's lint sees the self-check's, and only beside its choice.
  one(said(choice(`${TENSION} ${OR} ${GRAVITY_SENTENCE}`)), /stands after "Is the tension 49 N or 98 N\?", which closes the item: a datum comes before the ask/, 'a choice, reversed');
  one(said(selfcheck(`${TENSION} ${REASON_CLOSING} ${GRAVITY_SENTENCE}`)), /stands after "Give the reason for your answer\.", which closes the item/, 'a self-check, reversed');
  assert.deepEqual(choiceSelfcheckStems(`${choice(`${TENSION} ${GRAVITY_SENTENCE} ${OR}`)}\n${selfcheck(`${TENSION} ${REASON_CLOSING} ${GRAVITY_SENTENCE}`)}`, { ownDemand: true }).flatMap((hit) => hit.dropped), [REASON_CLOSING]);
  // One question alone is the stem's own, and the sentence is its last.
  assert.deepEqual(said(choice(`A 5.00-kg block hangs at rest from a rope. ${OR} ${GRAVITY_SENTENCE}`)), []);
  // Nothing else follows it, on any kind.
  for (const after of ['Explain your answer.', 'Give the reason for your choice.', OR, `${REASON_CLOSING} The rope is light.`, `The rope is light. ${REASON_CLOSING}`]) {
    one(said(selfcheck(`${TENSION} ${GRAVITY_SENTENCE} ${after}`)), /stands last in the stem of a selfcheck, but for the one sentence "Give the reason for your answer\.", and "/, after);
  }
  for (const after of ['The rope is light.', REASON_CLOSING, `${OR} The rope is light.`, `The rope is light. ${OR}`, `Is the rope light? ${OR}`]) {
    one(said(choice(`${TENSION} ${GRAVITY_SENTENCE} ${after}`)), /stands last in the stem of a multiplechoice, but for the one question the choice closes with, and "/, after);
  }
  for (const after of [REASON_CLOSING, OR]) one(said(fillin(`${TENSION} ${GRAVITY_SENTENCE} ${after}`)), /before the closing "Enter …"/, `a fill-in: ${after}`);
  one(said(`{{< textin question="Which unit has the tension? Use *g* = 9.80 m/s². ${OR}" answer="newton" >}}\n`), /stands last in the stem of a textin, and "Is the tension/, 'a text-in');
});

test('the footer names the added sentence where an item carries it, and only there', () => {
  one(hits(fillin(`${WEIGH} ${GRAVITY_SENTENCE} ${ENTER}`) + footer('none')), /the footer does not say so/, 'no clause');
  one(hits(fillin(`${WEIGH} ${ENTER}`) + NAMED), /no item carries/, 'a clause with no item');
  assert.deepEqual(hits(fillin(`${WEIGH} Use $g$ = 9.8 m/s². ${ENTER}`), CHEMISTRY), [], 'a Physics rule');
});

test('a Knowledge Check is held to the sentence and to its footer clause, both ways, through the whole lint', () => {
  const check = (stem, foot) => `---\ntitle: "Knowledge Check: Chapters 1–4"\n---\n\n## Chapter 3: Motion Along a Straight Line\n\n### 3.5 Free Fall\n\n${fillin(stem).replace(/ hint="[^"]*"/, '')}${foot}`;
  const said = (stem, foot, file = KC) => lintLeaks(check(stem, foot), file).errors.filter((error) => /value of g/.test(error));
  const given = `${WEIGH} ${GRAVITY_SENTENCE} ${ENTER}`;
  assert.deepEqual(said(given, NAMED), []);
  assert.deepEqual(said(`${WEIGH} ${ENTER}`, footer('none')), []);
  one(said(`A 5.00-kg block falls at 9.8 m/s². What is its weight? ${GRAVITY_SENTENCE} ${ENTER}`, NAMED), /prints its own value of g/, 'beside the stem\'s own');
  one(said(`${WEIGH} Use $g$ = 9.8 m/s². ${ENTER}`, footer('none')), /in another form/, 'another form');
  one(said(given, footer('none')), /the footer does not say so/, 'the sentence with no clause');
  one(said(`${WEIGH} ${ENTER}`, NAMED), /no item carries/, 'the clause with no sentence');
});

test('a sound Physics page that gives g reports nothing through the whole lint', () => {
  const specimen = readFileSync(fileURLToPath(new URL('../fixtures/physics-specimen.md', import.meta.url)), 'utf8');
  const page = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
  const all = (src) => [...lintHugo(src, page).errors, ...lintLeaks(src, page).errors].map((e) => e.replace(/^L\d+: /, ''))
    .filter((e) => !/at least \d+ are required/.test(e)); // the specimen is a cut, not a section
  const item = `{{< fillin\n  question="What is the weight of a 5.00-kg block at rest? ${GRAVITY_SENTENCE} ${ENTER}"\n  answer="49.0"\n  answerForm="sig-figs:3 last-digit:0"\n  answerDisplay="$49.0\\ \\text{N}$"\n  hint="An object’s weight is its mass times the acceleration due to gravity."\n>}}\n\n`;
  const given = specimen
    .replace('\n---\n\n<small>', () => `\n${item}---\n\n<small>`)
    .replace('five fill-ins', () => 'six fill-ins')
    .replace('asks for one.</small>', () => `asks for one; ${GRAVITY_CLAUSE}.</small>`);
  assert.ok(given.includes(GRAVITY_CLAUSE) && given.includes(item));
  const before = new Set(all(specimen));
  assert.deepEqual(all(given).filter((e) => !before.has(e)), []);
});

test('the corpus is clean', () => {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const found = [];
  for (const file of walkMarkdown(`${root}content`)) {
    const text = maskCode(readFileSync(file, 'utf8'));
    for (const message of hits(text, file.slice(root.length))) found.push(`${file.slice(root.length)}: ${message}`);
  }
  assert.deepEqual(found, []);
});

test('Chapter 3: the lint asks no sentence of an item that names g and needs none, and refuses one beside a printed 9.80', () => {
  const missile = 'Assume an intercontinental ballistic missile goes from rest to a suborbital speed of 6.50 km/s in 60.0 s (the actual speed and time are classified). What is its average acceleration in meters per second squared and in multiples of $g$ (9.80 m/s²)?';
  const pecking = 'While pecking on a tree, the woodpecker’s head comes to a stop from an initial velocity of 0.600 m/s in a distance of only 2.00 mm.';
  const printed = [
    [missile, '11.1'],
    [`${pecking} Find the acceleration in meters per second squared and in multiples of $g$, where $g$ = 9.80 m/s².`, '9.18'],
    [`${pecking} What is the brain’s acceleration, expressed in multiples of $g$, where $g$ = 9.80 m/s²?`, '4.08'],
  ];
  const closing = 'Enter the magnitude of the acceleration in multiples of $g$.';
  for (const [stem, answer] of printed) {
    assert.deepEqual(hits(fillin(`${stem} ${closing}`, answer)), [], answer);
    one(hits(fillin(`${stem} ${GRAVITY_SENTENCE} ${closing}`, answer) + NAMED), /the stem prints its own value of g/, answer);
  }
  // 3.69(a) lists a = −9.8 m/s² among the knowns; Conceptual Question 3.21 compares two values of g and needs neither.
  assert.deepEqual(hits('{{< selfcheck question="A rescuer throws a life preserver straight down with an initial velocity of 1.40 m/s. List the knowns in this problem." >}}\nKnowns: $a$ = −9.8 m/s², $v_0$ = −1.4 m/s.\n===CHECKS===\na = −9.8 m/s²\n{{< /selfcheck >}}\n'), []);
  assert.deepEqual(hits(fillin('How many times higher could a safe fall occur on the Moon than on Earth (gravitational acceleration on the Moon is about one-sixth that of the Earth)? Enter how many times higher, as a whole number.', '6', 'answerForm="whole-number"')), []);
  // Review 3.109(a): half of 9.80 is not 9.80.
  assert.deepEqual(hits(fillin(`An object is dropped from a height of 75.0 m above ground level. Determine the distance traveled during the first second. ${GRAVITY_SENTENCE} Enter the distance in meters.`, '4.90') + NAMED), []);
});
