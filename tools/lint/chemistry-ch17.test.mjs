// The lints the readings of Chemistry 2e chapter 17 asked for (chemistry-ch17.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH17_LINTS, CH17_LINTS_ON, uprightStateInTextinStem, textinStateFix } from './chemistry-ch17.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CHEM = 'content/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells.md';
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc })));
const textin = (question, answer = 'Al') => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  answerForm="formula"\n>}}\n`;

test('a textin stem sets a state symbol italic, as every stem does (mathtext renders its Markdown)', () => {
  const run = (text) => uprightStateInTextinStem(text, itemsOf(text));
  const page = textin('In the cell Al(s) │ Al³⁺(aq) ║ Ag⁺(aq) │ Ag(s), which species is oxidized?');
  const hits = run(page);
  assert.equal(hits.length, 1, 'one item');
  assert.match(hits[0].message, /Al\(\*s\*\)/);
  assert.equal(textinStateFix('Al(s) │ Al³⁺(aq) and $\\ce{Ag(s)}$'), 'Al(*s*) │ Al³⁺(*aq*) and $\\ce{Ag(s)}$', 'every upright state, math untouched');
  assert.equal(textinStateFix('A(aq) + 2B(aq) ⇌ 2C(aq) and 3 Ag⁺(aq)'), 'A(*aq*) + 2B(*aq*) ⇌ 2C(*aq*) and 3 Ag⁺(*aq*)', 'a formula after its coefficient');
  assert.equal(run(textin('Balance: 2Na(s) + Cl₂ ⟶ 2NaCl')).length, 1, 'a coefficient formula alone');
  assert.equal(textinStateFix('H2O(l), 0.5B(aq)'), 'H2O(l), 0.5B(aq)', 'a digit inside a formula, a decimal: not a coefficient');
  assert.deepEqual(run([
    textin('In the cell Al(*s*) │ Al³⁺(*aq*), which species is oxidized?'),
    textin('Which species, $\\ce{Al(s)}$ or $\\ce{Ag(s)}$, is oxidized?'),
    `{{< fillin\n  question="Cl₂(g) is formed. Enter the mass in grams."\n  answer="2.0"\n  answerForm="sig-figs:2"\n>}}\n`,
  ].join('\n')), [], 'italic, inside \\ce, and a fill-in (chemistry-ch13.mjs reads that)');
});

test('upright-state-in-textin-stem is measured, not on', () => {
  assert.ok(CH17_LINTS['upright-state-in-textin-stem']);
  assert.ok(CH17_LINTS_ON.includes('upright-state-in-textin-stem'), 'on since the December 3, 2026 sweep (77 stems on 11 pages)');
  for (const name of CH17_LINTS_ON) assert.ok(CH17_LINTS[name], name);
  const page = textin('In the cell Al(s) │ Al³⁺(aq), which species is oxidized?');
  assert.deepEqual(lintLeaks(page, CHEM).errors.filter((e) => /textin stem sets/.test(e)), []);
});
