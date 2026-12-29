/**
 * The lists a reader clears on a Physics page (source-readings.mjs) and the
 * `accept` of a corrected key (`correctedAcceptFault`), December 28, 2026,
 * which Chemistry's pages are held to as well.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptUnprinted, gravityUnsaid, readingLines, tieUntaken, unprintedLead } from './source-readings.mjs';
import { correctedAcceptFault, gateState, judgeSectionPage, keyNumeral } from './verify-source-keys.mjs';
import { runCoverage, sourceExercises, unprintedLines } from './verify-source-coverage.mjs';

const module = (...exercises) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section class="review-problems"><title>Problems</title>${exercises.join('')}</section></content></document>`;
const exercise = (id, stem, answer) => `<exercise id="${id}"><problem><para>${stem}</para></problem><solution><para>${answer}</para></solution></exercise>`;
const section = { book: 'physics-1', localPath: 'content/physical-sciences/physics-1/03-motion/01-position.md', sourceSection: '3.1', moduleId: 'm1' };
const fillin = (question, answer, form, accept = '') => `{{< fillin question="${question}" answer="${answer}"${accept ? ` accept="${accept}"` : ''} answerForm="${form}" hint="h" >}}\n`;
const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const print = (...values) => [values.map(keyNumeral)];

test('a corrected key accepts the source\'s print one unit away, and none two or more away', () => {
  const fault = (answer, form, accept, prints, options) => correctedAcceptFault({ answer, form, accept }, prints, options);
  assert.equal(fault('15', F2, '16', print('15.6')), null);
  assert.match(fault('15', F2, '', print('15.6')), /one unit of the last figure away.*add `accept="16"` under `last-digit:0`/);
  assert.match(fault('-7810', F3, '', print('-7.80\\times10^{3}')), /accept="-7800"/);
  assert.match(fault('7.9\\times10^{-8}', F2, '', print('7.8\\times10^{-8}')), /accept="7\.8\\times10\^\{-8\}"/);
  assert.match(fault('5610', F3, '5600', print('5619')), /accept="5620"/, 'another member is not the print');
  // Two units and more: no member.
  assert.equal(fault('142', F3, '', print('144')), null);
  assert.match(fault('142', F3, '144', print('144')), /two units of the last figure away or more.*take it out/);
  // The print one unit away is the one held to, where the closing leaves several.
  assert.match(fault('244', F3, '', [...print('5.99\\times10^{3}'), ...print('245')]), /accept="245"/);
  // A vector: its farthest component, and the whole vector as the member.
  const vector = '\\langle -1.5,1.8\\rangle';
  assert.match(fault(vector, F2, '', print('-1.5', '1.7')), /accept="\\langle -1\.5,1\.7\\rangle"/);
  assert.equal(fault(vector, F2, '\\langle -1.5,1.7\\rangle', print('-1.5', '1.7')), null);
  // The other sign is compared only where the closing asks a size.
  assert.equal(fault('33.4', F3, '', print('-33.3')), null);
  assert.match(fault('33.4', F3, '', print('-33.3'), { unsigned: true }), /accept="33\.3"/);
  assert.equal(fault('-1.5', F2, '', print('1.5'), { unsigned: true }), null);
  // A logarithm's key is measured at its decimal places, and its print written to them.
  const P3 = 'decimal-places:3 last-digit:0';
  assert.match(fault('5.219', P3, '', print('5.220')), /rounded to 3 decimal place\(s\) is one unit.*accept="5\.220"/);
  assert.equal(fault('5.219', P3, '5.220', print('5.220')), null);
  assert.equal(fault('1.512', P3, '1.511', print('1.5111')), null);
  assert.match(fault('1.512', P3, '', print('1.5111')), /accept="1\.511"/);
  assert.match(fault('-0.40', 'decimal-places:2 last-digit:0', '', print('-0.39')), /accept="-0\.39"/);
  assert.equal(fault('7.63', 'decimal-places:2 last-digit:0', '', print('7.66')), null);
  assert.match(fault('7.63', 'decimal-places:2 last-digit:0', '7.66', print('7.66')), /take it out/);
  // …not a small number beside it in the source's answer, which is 0 at those places.
  assert.equal(fault('6.5155', 'decimal-places:4 last-digit:0', '6.5156', [...print('3.051\\times10^{-7}'), ...print('6.5156')]), null);
  // A print at a tie is rounded half up; a `last-digit` allowance holds the print itself.
  assert.match(fault('1.2', F2, '', print('1.25')), /accept="1\.3"/);
  assert.equal(fault('8.28', 'decimal-places:2 last-digit:1', '', print('8.29')), null);
  // Not read: no declared figures, no print.
  assert.equal(fault('15', '', '', print('16')), null);
  assert.equal(fault('15', F2, '', undefined), null);
});

test('the keys gate fails a filed correction whose `accept` lacks the print, and is quiet with it', () => {
  const stem = 'A rock is thrown from the edge of a high cliff and lands on the flat ground far below it. How long is it in the air?';
  const xml = module(exercise('e1', stem, '6.09 s'));
  const filed = [{ page: section.localPath, exercise: 'e1', erratum: 1, kind: 'key', key: '6.10', reason: 'r' }];
  const failures = (accept) => {
    const state = gateState(process.cwd(), filed);
    judgeSectionPage(state, section, fillin(`${stem} Enter the time in seconds.`, '6.10', F3, accept), xml);
    return state.failures.map(({ detail }) => detail);
  };
  assert.deepEqual(failures('6.09'), []);
  assert.equal(failures('').length, 1);
  assert.match(failures('')[0], /^e1: the key "6\.10" corrects the source.*accept="6\.09"/);
});

test('a Chemistry correction is held to the same rule, and a figure-count correction is not read', () => {
  const page = 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md';
  const stem = 'If 0.1718 L of a 0.3556-*M* C₃H₇OH solution is diluted to a concentration of 0.1222 *M*, what is the volume of the resulting solution?';
  const failures = (print, answer, form, accept) => {
    const state = gateState(process.cwd(), [{ page, exercise: 'e1', erratum: 1, kind: 'key', reason: 'r' }]);
    judgeSectionPage(state, { book: 'chemistry', localPath: page, sourceSection: '3.3', moduleId: 'm1' }, fillin(`${stem} Enter the volume in liters.`, answer, form, accept), module(exercise('e1', stem.replaceAll('*', ''), print)).replace('review-problems', 'exercises'));
    return state.failures.map(({ detail }) => detail);
  };
  const F4 = 'sig-figs:4 last-digit:0';
  assert.deepEqual(failures('0.5000 L', '0.4999', F4, '0.5000'), []);
  assert.equal(failures('0.5000 L', '0.4999', F4, '').length, 1);
  assert.match(failures('0.5000 L', '0.4999', F4, '')[0], /^e1: the key "0\.4999" corrects the source.*accept="0\.5000"/);
  assert.match(failures('0.5003 L', '0.4999', F4, '0.5003')[0], /take it out of `accept`/);
  // 350 is 349 at two figures: typed, it is `form`, so the key needs no member.
  assert.deepEqual(failures('350 L', '349', F3, ''), []);
});

test('gravityUnsaid lists an item whose solution works with g and whose stem gives none', () => {
  const solutions = [['e1(a)', '$v = ( 9.8 \\text{m/s}^{2} ) ( 2.0 \\text{s} )$'], ['e1(b)', '20 m']];
  assert.match(gravityUnsaid({ question: 'How far does it fall? Enter the distance in meters.', answer: '20' }, solutions), /solution \(e1\(a\)\) works with 9\.8 .*Use \$g\$ = 9\.80/);
  for (const question of ['How far? Use $g$ = 9.80 m/s².', 'How far, on a world where $g$ = 3.7 m/s²?', 'The acceleration due to gravity on the Moon is 1.62 m/s². How far?']) {
    assert.equal(gravityUnsaid({ question, answer: '20' }, solutions), null, question);
  }
  assert.equal(gravityUnsaid({ question: 'What is its acceleration?', answer: '-9.80' }, solutions), null, 'the item asks for g');
  for (const other of ['9.8 N', '9.8 × 10^{3} J', '19.8 m/s', '9.85 m/s^{2}', '$9.8 \\text{kg}$']) assert.equal(gravityUnsaid({ question: 'How far?', answer: '20' }, [['e1', other]]), null, other);
});

test('acceptUnprinted lists the members the module does not print, not the key with its noun', () => {
  const text = ' the slope of a line also called its gradient is the average velocity ';
  const listed = (answer, accept, form = '') => acceptUnprinted({ type: 'textin', answer, accept, form }, text);
  assert.deepEqual(listed('slope', 'gradient|steepness|slope of the line'), ['steepness']);
  assert.deepEqual(listed('average', 'mean'), ['mean']);
  assert.deepEqual(listed('average', ''), []);
  assert.deepEqual(listed('2H₂', 'H₂ + H₂', 'equation'), []);
});

test('tieUntaken works the arithmetic a solution prints, and the print itself', () => {
  const tie = (answer, form, accept, measured) => tieUntaken({ type: 'fillin', answer, form, accept, question: '' }, measured);
  // 91.35 + 12.3 = 103.65, the Chapter 3 Review's motorcycle.
  const ride = '$\\frac{7495.44}{82.05} = 91.35 \\text{s}$ so total time is $91.35 \\text{s} + 12.3 \\text{s} = 103.65 \\text{s}$ .';
  assert.match(tie('103.7', 'sig-figs:4 last-digit:0', '', ride), /91\.35.*typed as 103\.6 it is graded incorrect/);
  assert.equal(tie('103.7', 'sig-figs:4 last-digit:0', '103.6', ride), null);
  assert.match(tie('530', F2, '', '$F = ( 10.5 \\text{m} / \\text{s} ) ( 50.0 \\text{s} ) = 525 \\text{m}$'), /typed as 5\.2.*graded incorrect/);
  // A print that rounds to another number than the key.
  assert.match(tie('59', F2, '', '59.5 N'), /the source prints 59\.5 N, which rounds to another number than the key/);
  assert.equal(tie('59', F2, '60', '59.5 N'), null);
  // No tie, a letter in the working, and no figures.
  assert.equal(tie('20', F2, '', '$t = \\frac{400 \\text{m/s}}{20 \\text{m/s}^{2}} = 20 \\text{s}$'), null);
  assert.equal(tie('530', F2, '', '$F = m a = 525 \\text{N}$'), null);
  assert.equal(tie('2', 'whole-number', '', '$1 + 1 = 2$'), null);
});

test('unprintedLead lists each sentence of the lead-in and the closing that a part\'s item leaves out', () => {
  const lead = 'A child of mass 40.0 kg rides in a roller coaster car around a vertical loop. At the top the speed of the car is 10.5 m/s.';
  const xml = module(exercise('e1', `${lead} (a) What is the weight of the child in the car? (b) What force does the seat exert on the child at the top?`, '(a) 392 N (b) 238 N'));
  const items = [
    { type: 'fillin', line: 3, question: 'A child of mass 40.0 kg rides in a roller coaster car around a vertical loop. What is the weight of the child in the car? Enter the weight in newtons.', answer: '392', options: [] },
    { type: 'fillin', line: 9, question: `${lead} What force does the seat exert on the child at the top? Enter the force in newtons.`, answer: '238', options: [] },
  ];
  const rows = unprintedLead(items, sourceExercises(xml).exercises, xml, section, runCoverage);
  assert.deepEqual(rows, [{ exercise: 'e1', sentence: 'At the top the speed of the car is 10.5 m/s.', items: [{ line: 3, part: '(a)' }] }]);
  assert.match(unprintedLines([{ page: 'p.md', ...rows[0] }])[1], /p\.md:3 e1 \(a\): "At the top the speed/);
  assert.deepEqual(unprintedLines([]), []);
  // The singular of a plural lead-in is that sentence.
  const plural = module(exercise('e2', 'The following masses are given in kilograms. Rewrite each with a metric prefix of the gram. (a) 0.0038 kg (b) 23000 kg', '(a) 3.8 g (b) 23 Mg'));
  const one = [{ type: 'fillin', line: 1, question: 'The following mass is given in kilograms: 0.0038 kg. Rewrite each with a metric prefix of the gram. Enter the number.', answer: '3.8', options: [] }];
  assert.deepEqual(unprintedLead(one, sourceExercises(plural).exercises, plural, section, runCoverage), []);
});

test('readingLines counts each list, and names its rows under --verbose', () => {
  const rows = [{ page: 'p.md', line: 4, kind: 'accept', detail: 'the key "slope" accepts "steepness"' }];
  assert.deepEqual(readingLines([]), []);
  assert.equal(readingLines(rows).length, 1);
  assert.match(readingLines(rows)[0], /to read: 1 text item\(s\) with an `accept` member the module does not print \(--verbose lists them\)/);
  assert.match(readingLines(rows, { verbose: true })[1], /p\.md:4 the key "slope" accepts "steepness"/);
});
