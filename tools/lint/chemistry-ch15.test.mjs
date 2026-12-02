import test from 'node:test';
import assert from 'node:assert/strict';
import { CH15_LINTS, CH15_LINTS_ON } from './chemistry-ch15.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const item = (kind, params, index = 0) => ({ kind, params, index });

test('the 15.1–15.2 lints: each reads its own fault and nothing beside it', () => {
  const sub = CH15_LINTS['sub-in-textin-question'];
  assert.equal(sub('', [item('textin', { question: 'The *K*<sub>sp</sub> is 2. Enter it.' })]).length, 1);
  assert.equal(sub('', [item('textin', { question: 'The Ksp is 2. Enter it.' }), item('fillin', { question: '*K*<sub>sp</sub>' })]).length, 0);
  const punct = CH15_LINTS['selfcheck-question-unpunctuated'];
  assert.equal(punct('', [item('selfcheck', { question: 'Explain why' })]).length, 1);
  for (const question of ['Explain.', 'Why?', 'Write it: $\\ce{CO2 + OH- -> HCO3-}$.', 'See (a).', 'Is it “so?”']) assert.equal(punct('', [item('selfcheck', { question })]).length, 0, question);
  const brace = CH15_LINTS['unbraced-exponent'];
  assert.equal(brace('It is $1 \\times 10^-6$ and $$x^23$$.').length, 2);
  assert.equal(brace('It is $1 \\times 10^{-6}$, $x^2$, and 10^-6 outside math.').length, 0);
  const log = CH15_LINTS['concentration-from-logarithm-exact'];
  const stem = 'Zn(OH)₂(*s*) in a solution buffered at a pH of 11.45. Enter the equilibrium concentration of OH⁻ in mol/L.';
  assert.equal(log('', [item('fillin', { question: stem, answerForm: 'sig-figs:2 last-digit:0' })]).length, 1, 'a pH to [OH⁻]: through K_w');
  assert.equal(log('', [item('fillin', { question: stem, answerForm: 'sig-figs:2 last-digit:1' })]).length, 0);
  assert.equal(log('', [item('fillin', { question: 'A solution has a pOH of 3.20. Enter the hydronium ion concentration in mol/L.', answerForm: 'sig-figs:2 last-digit:0' })]).length, 1, 'a pOH to [H₃O⁺]: through K_w');
  assert.equal(log('', [item('fillin', { question: 'What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52? Enter the hydronium ion concentration in mol/L.', answerForm: 'sig-figs:2 last-digit:0' })]).length, 0, 'a pH to [H₃O⁺]: read straight, no K_w');
  assert.equal(log('', [item('fillin', { question: 'Calculate [H₃O⁺], [OH⁻], pH, and pOH. Enter the hydroxide ion concentration in mol/L.', answerForm: 'sig-figs:4 last-digit:0' })]).length, 0, 'a pH asked, not given');
  const pass = CH15_LINTS['passthrough-delimiter-in-item'];
  assert.equal(pass('', [item('fillin', { question: 'A 1.0-*M* solution \\[Ni(NH₃)₆\\](NO₃)₂. Enter it.' })]).length, 1, '15.3 as first written: a display block');
  assert.equal(pass('', [item('fillin', { question: 'A 1.0-*M* solution \\[Ni(NH₃)₆](NO₃)₂, where $\\left[\\ce{Ni^2+}\\right]$ and $[A]$ are math. Enter it.' })]).length, 0, 'one bracket escaped renders inline; brackets inside math are math');
  assert.equal(pass('', [item('multiplechoice', { question: 'Which?', hint: 'See \\(a\\) above.' })]).length, 1, 'the inline pair in a hint');
  assert.equal(pass('', [{ kind: 'multiplechoice', params: { question: 'Which?' }, inner: '\\[Co(NH₃)₆\\]Cl₃\nCoCl₃', index: 0 }]).length, 1, 'an option');
  assert.deepEqual(CH15_LINTS_ON, ['sub-in-textin-question', 'selfcheck-question-unpunctuated', 'unbraced-exponent', 'concentration-from-logarithm-exact', 'passthrough-delimiter-in-item']);
});

test('unbraced-exponent is on for a Chemistry page', () => {
  const page = 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md';
  assert.ok(lintLeaks('## Practice\n\nIt is $1 \\times 10^-6$ M.\n', page).errors.some((error) => error.includes('is not braced')));
});
