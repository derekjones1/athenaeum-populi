/** The five forms of a Physics page (physics-page-form.mjs), and three rules the Chapter 3 readings narrowed (December 24, 2026). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { averageBarHits, answerNoteHits, followupValueHits, footerCountHits, positiveDirection } from './physics-page-form.mjs';
import { choiceSelfcheckStems } from './chemistry-readings.mjs';
import { stemPremiseCheckpoint } from './chemistry-ch13b.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { lintHugo } from './lints.mjs';

const PAGE = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';
const selfcheck = (question, model, checks = ['one'], hint = 'h') => `{{< selfcheck question="${question}" hint="${hint}" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}`;
const choice = (question, hint = 'h') => `{{< multiplechoice\n  question="${question}"\n  answer="no"\n  hint="${hint}"\n>}}\nyes\nno\n{{< /multiplechoice >}}`;
const fillin = (question, answer, form, display) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="${display}"\n  hint="h"\n>}}`;
const itemsOf = (question, kind = 'fillin') => [{ kind, index: 0, params: { question } }];

test('the average bar is \\overline', () => {
  assert.equal(averageBarHits('The average is $\\bar{v}$, or $\\bar v$.').length, 2);
  assert.equal(averageBarHits('The average is $\\overline{v}$; $\\barwedge$ is a relation.').length, 0);
});

test('a closing names its positive direction one way', () => {
  for (const wrong of ['Enter the displacement in meters, taking east as positive.', 'Enter the velocity in m/s, with upward as positive.', 'Enter the velocity in m/s, with upward as the positive one.']) assert.equal(positiveDirection(itemsOf(`Where is it? ${wrong}`)).length, 1, wrong);
  for (const right of ['Enter the velocity in m/s, with upward as the positive direction.', 'Enter the acceleration in m/s², with each train’s direction of motion as the positive direction.', 'Enter the speed in m/s.']) assert.equal(positiveDirection(itemsOf(`Where is it? ${right}`)).length, 0, right);
  // The source's own instruction in the stem keeps its words.
  assert.equal(positiveDirection(itemsOf('A ball is thrown. (Take upward as positive.) Enter the time in seconds.')).length, 0);
});

test('a count in the footer from ten up is in figures', () => {
  const footer = (words) => footerCountHits(`Ten items in the body.\n\n<small>${words}</small>\n`).length;
  for (const wrong of ['the ten end-of-section exercises left out', 'Eleven values corrected', 'twenty-two items added', 'thirteen “problems” kept']) assert.equal(footer(wrong), 1, wrong);
  for (const right of ['the 10 end-of-section exercises', 'nine items', 'powers of ten typeset as math', 'a power of ten is typed', 'the words “ten items” kept', 'ten times that value', 'often kept']) assert.equal(footer(right), 0, right);
});

test('a Source note about a model answer stands inside it', () => {
  const after = (note, wrap = (x) => x) => answerNoteHits(`${wrap(selfcheck('Why?', 'Because.'))}\n\n${note}\n\nNext.\n`).length;
  for (const wrong of ['*Source note:* the model answer corrects a sign.', '*Source note:* this answer is not the source’s.', '*Source note:* the source’s figure differs from the answer above.']) {
    assert.equal(after(wrong), 1, wrong);
    assert.equal(after(wrong, (x) => `{{< followup >}}\n${x}\n{{< /followup >}}`), 1, `${wrong} after a followup`);
  }
  assert.equal(after('*Source note:* the stem leaves out a word.'), 0);
  assert.equal(after('*Source note:* the stem leaves out a word.\n\n*Source note:* the model answer corrects a sign.'), 1, 'the second note of a run');
  assert.equal(after('The body goes on.\n\n*Source note:* the model answer corrects a sign.'), 0, 'not directly after');
  assert.equal(answerNoteHits(`${selfcheck('Why?', 'Because.\n\n*Source note:* this answer is not the source’s.')}\n`).length, 0, 'inside');
});

test('a follow-up prints its exercise’s result as the exercise’s field takes it (3.4, Problem 55)', () => {
  const STEM = 'Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the heart.';
  const page = (model, key = '0.120', display = '$0.120\\ \\text{s}$', form = 'sig-figs:3 last-digit:0') => {
    const text = `${fillin(`${STEM} How long does it take? Enter the time in seconds.`, key, form, display)}\n\n{{< followup >}}\n${selfcheck(`${STEM} How long does it take? Show your steps.`, model)}\n{{< /followup >}}\n`;
    return lintLeaks(text, PAGE).errors.filter((error) => /own fill-in/.test(error)).length;
  };
  assert.equal(page('The time is $t$ = 0.12 s.'), 1);
  assert.equal(page('$$t = \\frac{v}{a} = 0.12\\ \\text{s}$$'), 1, 'in math');
  assert.equal(page('The time is $t$ = 0.121 s.'), 1, 'incorrect');
  assert.equal(page('The time is $t$ = 0.120 s.'), 0);
  assert.equal(page('With $a$ = 250 cm/s² and $v$ = 30.0 cm/s it stops.'), 0, 'other quantities');
  assert.equal(page('The speed is 0.12 m/s.'), 0, 'another unit');
  // 3.53 (c): the unrounded value, then the rounded one.
  assert.equal(page('It goes 172.80 m (173 m to three significant figures).', '173', '$173\\ \\text{m}$'), 0);
  assert.equal(page('It goes 172.80 m.', '173', '$173\\ \\text{m}$'), 1);
  assert.equal(page('It takes $1.2 \\times 10^{-3}\\ \\text{s}$.', '1.20\\times10^{-3}', '$1.20 \\times 10^{-3}\\ \\text{s}$'), 1, 'a power of ten');
  // Another exercise's field is not its own.
  const other = [{ kind: 'fillin', index: 0, params: { question: 'A powerful motorcycle can go from rest to speed. Enter the time in seconds.', answer: '0.120', answerForm: 'sig-figs:3 last-digit:0', answerDisplay: '$0.120\\ \\text{s}$' } }];
  assert.deepEqual(followupValueHits(`{{< followup >}}\n${selfcheck(`${STEM} Show your steps.`, 'It takes 0.12 s.')}\n{{< /followup >}}`, other, PAGE), []);
});

test('the five run on a Physics page and on no other book', () => {
  const text = `The average is $\\bar{v}$.\n\n${fillin('How fast is it? Enter the velocity in m/s, taking east as positive.', '7.0', 'sig-figs:2 last-digit:0', '$7.0\\ \\text{m/s}$')}\n\n${selfcheck('Why is it so?', 'Because.')}\n\n*Source note:* the model answer corrects a sign.\n\n<small>This section: ten items added.</small>\n`;
  const said = (file) => lintLeaks(text, file).errors.filter((error) => /average bar|in its own words — write|a count from ten up|has not revealed/.test(error)).length;
  assert.equal(said(PAGE), 4);
  assert.equal(said(CHEMISTRY), 0);
});

/* ---- the rules narrowed ----------------------------------------------------- */

const VELOCITY = 'The position of an object as a function of time is $x(t) = (-3\\ \\text{m/s}^2)t^2$. Is the velocity ever positive?';

test('a self-check after its choice may close "Give the reason for your answer.", and nothing else (3.2)', () => {
  const dropped = (theirs, ours = VELOCITY) => choiceSelfcheckStems(`${choice(ours)}\n\n${selfcheck(theirs, 'No.')}\n`).flatMap((hit) => hit.dropped);
  assert.deepEqual(dropped(`${VELOCITY} Give the reason for your answer.`), []);
  assert.deepEqual(dropped(`${VELOCITY} Give the reason for your choice.`), ['Give the reason for your choice.']);
  assert.deepEqual(dropped(`${VELOCITY} Explain your answer.`), ['Explain your answer.']);
  assert.deepEqual(dropped(`${VELOCITY} Explain your answer. Give the reason for your answer.`), ['Explain your answer.'], 'a second demand is still dropped');
  assert.deepEqual(dropped(`Is it moving? Give the reason for your answer. The track is straight.`, 'Is it moving? The track is straight.'), ['Give the reason for your answer.'], 'only as the last sentence');
  const hints = choiceSelfcheckStems(`${choice(VELOCITY, 'One hint.')}\n\n${selfcheck(`${VELOCITY} Give the reason for your answer.`, 'No.', ['one'], 'Another.')}\n`);
  assert.equal(hints.length, 1, 'the hints are still one');
});

test('a choice and the self-check that asks its reason are one question of a run (3.2, 3.3)', () => {
  const run = (closing) => {
    const one = (n) => fillin(`How long is rope number ${n}? Enter the length in meters.`, '7.0', 'sig-figs:2 last-digit:0', '$7.0\\ \\text{m}$');
    const stem = 'Is it moving at all now?';
    const text = `---\ntitle: "T"\n---\n\nBody.\n\n${one('one')}\n\n${choice(stem)}\n\n${selfcheck(`${stem} ${closing}`, 'No.')}\n\n${one('two')}\n`;
    return lintHugo(text, PAGE).errors.filter((error) => /more than three consecutive/.test(error)).length;
  };
  assert.equal(run('Give the reason for your answer.'), 0);
  assert.equal(run('What moves it?'), 1);
});

test('a Source note inside a model answer is part of the reveal (3.2)', () => {
  const RUBRIC = 'negative at every later time';
  const NOTE = `*Source note:* the velocity is ${RUBRIC}.`;
  const leaks = (text) => lintLeaks(text, PAGE).errors.filter((error) => /a point of the rubric/.test(error)).length;
  assert.equal(leaks(`${selfcheck('Is it ever positive?', `No, it is ${RUBRIC}.\n\n${NOTE}`, [RUBRIC])}\n`), 0);
  assert.equal(leaks(`${selfcheck('Is it ever positive?', `No, it is ${RUBRIC}.`, [RUBRIC])}\n\n${NOTE}\n`), 1, 'after it');
  assert.equal(leaks(`${NOTE}\n\n${selfcheck('Is it ever positive?', `No, it is ${RUBRIC}.`, [RUBRIC])}\n`), 1, 'before it');
  assert.equal(leaks(`${selfcheck('What is its sign?', `Minus.\n\n${NOTE}`)}\n\n${selfcheck('Is it ever positive?', `No, it is ${RUBRIC}.`, [RUBRIC])}\n`), 1, 'in another item’s answer');
});

test('"List the knowns" takes the stem’s data under their symbols (3.4, Problem 53 (b))', () => {
  const STEM = 'While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s.';
  const hits = (ask, ...checks) => stemPremiseCheckpoint(`${selfcheck(`${STEM} ${ask}`, 'Knowns.', checks)}\n`).length;
  assert.equal(hits('List the knowns in this problem.', 'a = 2.40 m/s²', 't = 12.0 s', 'v₀ = 0 m/s', 'x₀ = 0 m'), 0);
  assert.equal(hits('List the knowns in this problem.', 'a = 2.40 m/s², t = 12.0 s'), 0);
  assert.equal(hits('Discuss the motion.', 'a = 2.40 m/s²'), 1, 'another ask');
  assert.equal(hits('List the knowns in this problem.', 'the car accelerates from rest'), 1, 'a clause in words');
  assert.equal(hits('List the knowns in this problem.', 'accelerates at a rate of 2.40 m/s²'), 1);
});
