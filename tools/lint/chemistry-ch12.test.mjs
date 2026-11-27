// The lints the readings of Chemistry 2e 12.3–12.4 asked for (chemistry-ch12.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH12_LINTS, CH12_LINTS_ON, clozeLeaksBothWays, displayUnitSpellings, handArrowInStem, minusInWord, orderClosings, percentClosing, redundantUnitClosing } from './chemistry-ch12.mjs';
import { lintLeaks, rateLawFooterHits } from './lints-leaks.mjs';

const KINDS = ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (lint, text) => lint(text, itemsOf(text));
const fillin = (question, answer = '2', form = 'whole-number', display = '') => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"${display ? `\n  answerDisplay="${display}"` : ''}\n  hint="h"\n>}}\n`;
const CHEM = 'content/physical-sciences/chemistry/12-kinetics/03-rate-laws.md';
const STEM = 'Determine the rate law and the orders from the data, shown in the table above.';

test('an order\'s closing is one of three sentences', () => {
  for (const closing of ['Enter the order with respect to NO.', 'Enter the order with respect to *A*.', 'Enter the overall order of the reaction as a number.', 'Enter the order of the reaction as a number.']) {
    assert.deepEqual(run(orderClosings, fillin(`${STEM} ${closing}`)), [], closing);
  }
  for (const closing of ['Enter the overall order of the reaction.', 'Enter the order of the reaction.', 'Enter the order of the reaction with respect to penicillin.', 'Enter the order in NO as a number.']) {
    assert.equal(run(orderClosings, fillin(`${STEM} ${closing}`)).length, 1, closing);
  }
  assert.deepEqual(run(orderClosings, fillin(`${STEM} Enter the order of the reaction.`, '2', 'sig-figs:2 last-digit:0')), [], 'a measured fill-in is not an order');
});

test('a reaction in a stem is \\ce{…}; a word equation stays', () => {
  assert.equal(run(handArrowInStem, fillin('For $\\text{A} \\longrightarrow \\text{B}$ and $2\\text{NO} \\rightarrow \\text{N}_2\\text{O}_2$, enter the order.')).length, 1);
  assert.equal(run(handArrowInStem, '{{< selfcheck question="Why does $A \\to B$ go?" hint="h" >}}\nm\n{{< /selfcheck >}}\n').length, 1);
  assert.deepEqual(run(handArrowInStem, fillin('For $\\ce{2NO -> N2O2}$, enter the order.')), []);
  assert.deepEqual(run(handArrowInStem, fillin('Yeast converts glucose: $\\text{glucose} \\longrightarrow \\text{ethanol} + \\text{carbon dioxide}$. Enter the mass.')), []);
  assert.deepEqual(run(handArrowInStem, '{{< textin question="A ⟶ B" answer="x" hint="h" >}}\n'), [], 'a textin stem is prose');
});

test('a percent closing has its two commas', () => {
  assert.equal(run(percentClosing, fillin('What fraction remains? Enter the percent that remains, as a number without the percent sign.', '20', 'sig-figs:2 last-digit:0')).length, 1);
  assert.deepEqual(run(percentClosing, fillin('What fraction remains? Enter the percent that remains, as a number, without the percent sign.', '20', 'sig-figs:2 last-digit:0')), []);
});

test('one unit is written one way in a page\'s answer displays', () => {
  const a = fillin('How many days? Enter the time in days.', '17', 'sig-figs:2 last-digit:0', '$17\\ \\text{d}$');
  const b = fillin('How long? Enter the time in days.', '250', 'sig-figs:2 last-digit:0', '$250\\ \\text{days}$');
  const c = fillin('How long? Enter the half-life in seconds.', '0.826', 'sig-figs:3 last-digit:0', '$0.826\\ \\text{s}$');
  assert.equal(run(displayUnitSpellings, `${a}\n${b}`).length, 1);
  assert.deepEqual(run(displayUnitSpellings, `${a}\n${c}`), []);
  assert.deepEqual(run(displayUnitSpellings, fillin('k?', '6.1', 'sig-figs:2 last-digit:0', '$6.1\\ \\text{L/mol/s}$') + c), [], 'a unit inside a compound unit is not the symbol alone');
});

test('a minus sign inside a word of a question is refused; a hyphen, and a minus in math, are not', () => {
  assert.equal(run(minusInWord, fillin('How long for 90% of the iodine−131 to decay?', '17', 'sig-figs:2 last-digit:0')).length, 1);
  assert.deepEqual(run(minusInWord, fillin('How long for 90% of the iodine-131 to decay?', '17', 'sig-figs:2 last-digit:0')), []);
  assert.deepEqual(run(minusInWord, fillin('Use $k = 10^{−3}$ at −20 °C.', '17', 'sig-figs:2 last-digit:0')), []);
});

test('a closing that repeats the unit the stem already asks in, unless the stem asks two quantities', () => {
  assert.equal(run(redundantUnitClosing, fillin('At what time (min) will it reach 0.0001 mol/L? Enter the time in minutes.', '35', 'sig-figs:2 last-digit:1')).length, 1);
  assert.equal(run(redundantUnitClosing, fillin('How many grams of BF₃? Enter the mass of BF₃ in grams.', '5.553', 'sig-figs:4 last-digit:1')).length, 1);
  assert.deepEqual(run(redundantUnitClosing, fillin('At what time will it reach 0.0001 mol/L? Enter the time in minutes.', '35', 'sig-figs:2 last-digit:1')), []);
  assert.deepEqual(run(redundantUnitClosing, fillin('At what time (s) will it reach 0.0001 mol/L? Enter the time in minutes.', '35', 'sig-figs:2 last-digit:1')), []);
  // A stem that asks two quantities: the closing says which one this item keys (9.2).
  assert.deepEqual(run(redundantUnitClosing, fillin('How many moles of BF₃ are in the bulb? How many grams of BF₃? Enter the mass of BF₃ in grams.', '5.553', 'sig-figs:4 last-digit:1')), []);
  assert.deepEqual(run(redundantUnitClosing, fillin('How much heat, in joules and in calories, is released? Enter the heat in joules.', '1310', 'sig-figs:3 last-digit:0')), []);
  assert.ok(CH12_LINTS_ON.includes('redundant-unit-closing'));
});

test('an added cloze printing another cloze\'s key is refused, whichever side it is on', () => {
  const cloze = (question, answer) => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  hint="Reread the Summary."\n>}}\n`;
  const first = cloze('The ________ is the rate constant raised to no power in a zero-order reaction.', 'rate law');
  const second = cloze('A rate equation relates the rate to the concentrations through the ________.', 'rate constant');
  assert.equal(run(clozeLeaksBothWays, `${first}\n${second}`).length, 1, 'the earlier cloze prints the later one\'s key');
  assert.equal(run(clozeLeaksBothWays, `${second}\n${first}`).length, 1, 'and the other way round');
  assert.deepEqual(run(clozeLeaksBothWays, `${cloze('The ________ of a reaction is its speed.', 'rate')}\n${cloze('A ________ speeds a reaction.', 'catalyst')}`), []);
});

test('the "prints the rate law" lint reads the whole body, an item\'s own text and the footer aside', () => {
  const item = '{{< textin\n  question="Determine the rate law for the decomposition of acetaldehyde."\n  answer="rate = k[CH₃CHO]²"\n  answerForm="rate-law"\n  hint="h"\n>}}\n';
  const below = '\n\nThe rate laws of some reactions:\n\n$$\\text{rate} = k[\\ce{CH3CHO}]^2$$\n\n';
  const footer = (clause) => `\n<small>This section is adapted from a source. Changes: ${clause}.</small>\n`;
  const page = `${item}${below}${footer('capitals and periods added')}`;
  assert.deepEqual(rateLawFooterHits(page, itemsOf(page), { anywhere: false }), [], 'above only: the law below is not read');
  assert.equal(rateLawFooterHits(page, itemsOf(page), { anywhere: true }).length, 1);
  const disclosed = `${item}${below}${footer('the list of rate laws below the acetaldehyde item prints the rate law it asks')}`;
  assert.deepEqual(rateLawFooterHits(disclosed, itemsOf(disclosed), { anywhere: true }), []);
  const inFooter = `${item}${footer('the law rate = k[CH₃CHO]² is the source’s')}`;
  assert.deepEqual(rateLawFooterHits(inFooter, itemsOf(inFooter), { anywhere: true }), [], 'the footer is not body');
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /prints its key's law/.test(e)).length, 1, 'the page lint reads the whole body');
});

test('every lint that is on runs on a Chemistry page and nowhere else', () => {
  const page = fillin(`${STEM} Enter the overall order of the reaction.`);
  for (const name of CH12_LINTS_ON) assert.ok(CH12_LINTS[name], name);
  if (CH12_LINTS_ON.includes('order-closing')) {
    assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /order's closing/.test(e)).length, 1);
    assert.deepEqual(lintLeaks(page, 'content/life-health-sciences/biology/01-x/01-x.md').errors.filter((e) => /order's closing/.test(e)), []);
  }
});
