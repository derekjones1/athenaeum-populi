// The lints the readings of Chemistry 2e 13.3–13.4 asked for (chemistry-ch13b.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CH13B_LINTS, CH13B_LINTS_ON, checkpointLines, danglingCheckpoint, overlappingCheckpoints, signOutsideVariableMath, sourceNoteSplitsLeadIn, unbalancedCheckpoint } from './chemistry-ch13b.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CHEM = 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md';
const selfcheck = (model, ...checks) => `{{< selfcheck question="Q?" hint="h" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;

test('a coefficient or a sign before a variable is inside its math', () => {
  assert.equal(signOutsideVariableMath('The change for SO₂ is 2$x$.\n').length, 1, '13.4 as drafted, math');
  assert.equal(signOutsideVariableMath('The change for SO₃ is −2*x*.\n').length, 1, '13.4 as drafted, italic');
  assert.equal(signOutsideVariableMath('{{< fillin\n  question="The change for O₂ is -$x$."\n  answer="2x"\n  hint="It is 4*x*."\n>}}\n').length, 2, 'a stem and a hint');
  assert.match(signOutsideVariableMath('a change of 0.5$x$\n')[0].message, /`\$0\.5x\$`/);
  assert.match(signOutsideVariableMath('a change of +*x*\n')[0].message, /`\$\+x\$`/);
  assert.equal(signOutsideVariableMath(selfcheck('The change is 2$x$.', 'the change for SO₂ is 2x', 'the change for O₂ is x')).length, 1, 'the model answer is read');
  assert.deepEqual(signOutsideVariableMath('---\ntitle: X\ndescription: "2$x$"\n---\n\nBody.\n'), [], 'the front matter');
  assert.deepEqual(signOutsideVariableMath([
    'The change for SO₂ is $2x$, for SO₃ $-2x$, and for O₂ $x$; $1.00 - x$ and $x$.',
    'A base-$e$ logarithm, the $x$-$y$ plane, a 3.20-*M* solution, 0.250 *M* and 0.454 *m*, a 0.1*M* solution, the *x* axis, **2** *x*.',
    'In code: `2$x$`. <small>Changes: 2*x*.</small>',
    selfcheck('The change is $2x$.', 'the change for SO₂ is 2*x*', 'the change for O₂ is x'),
  ].join('\n\n')), [], 'the house form, a compound word\'s hyphen, the units M and m, code, the footer, and a checkpoint');
  assert.equal(signOutsideVariableMath('---\ntitle: X\n---\n\nThe change is 2$x$.\n').length, 1, 'the body after the front matter');
});

test('a rubric checkpoint does not end before its point', () => {
  const hits = danglingCheckpoint(selfcheck('Each set makes it equal to the constant.', 'each set gives a concentration of A, of B, and of C', 'the three make [C]²/([A][B]²) equal to'));
  assert.equal(hits.length, 1, '13.4 as drafted');
  for (const end of ['to the', 'greater than', 'a', 'and', 'is.']) assert.equal(danglingCheckpoint(selfcheck('m', `the value ${end}`, 'x y')).length, 1, end);
  assert.deepEqual(danglingCheckpoint(selfcheck('m', 'the three make [C]²/([A][B]²) equal to the equilibrium constant', 'an excess of A', 'the rate law is rate = k[A]')), [], 'a point, a species named A, and a formula');
});

test('a rubric checkpoint\'s parentheses and brackets balance', () => {
  assert.equal(unbalancedCheckpoint(selfcheck('m', 'the pressure of H₂) increases', 'x y')).length, 1, '13.3 as drafted');
  assert.equal(unbalancedCheckpoint(selfcheck('m', 'the ratio [C]²/([A][B]²', 'x y')).length, 1, 'an unclosed parenthesis');
  assert.equal(unbalancedCheckpoint(selfcheck('m', 'the ratio [C)', 'x y')).length, 1, 'crossed');
  assert.deepEqual(unbalancedCheckpoint(selfcheck('m (with a stray ")" in the model', 'the three make [C]²/([A][B]²) equal to the constant', 'NO₂ (a brown gas) forms')), [], 'balanced; the model answer is not read');
});

test('two checkpoints of one self-check do not share four words unless parallel', () => {
  assert.equal(overlappingCheckpoints(selfcheck('m', 'the increase in volume lowers the partial pressures of all reactants', 'the partial pressures of all reactants fall')).length, 1);
  assert.deepEqual(overlappingCheckpoints(selfcheck('m', 'the change for SO₂ is 2x in this row', 'the change for SO₃ is −2x in this row')), [], 'parallel: two words differ');
  assert.deepEqual(overlappingCheckpoints(selfcheck('m', 'the partial pressures of all reactants fall', 'x y') + selfcheck('m', 'the partial pressures of all reactants rise', 'x z')), [], 'two self-checks are not compared');
  assert.equal(checkpointLines(selfcheck('m', 'a b', 'c d')).length, 2);
});

test('a Source note does not stand between a lead-in and what it introduces', () => {
  for (const next of ['- the first condition', '1. the first step', '| A | B |\n|---|---|', '$$K_c = 50.2$$']) {
    assert.equal(sourceNoteSplitsLeadIn(`The Haber process runs under these conditions:\n\n*Source note:* the source says otherwise.\n\n${next}\n`).length, 1, next);
  }
  assert.deepEqual(sourceNoteSplitsLeadIn([
    'The conditions are these:\n\n- the first\n\n*Source note:* after the list.\n\nA paragraph.',
    'A sentence that ends with a period.\n\n*Source note:* a note.\n\n- a list',
    'A lead-in:\n\n*Source note:* a note.\n\nA paragraph, not a list.',
  ].join('\n\n')), [], 'after the list, a lead-in with no colon, and a paragraph next');
});

test('every lint that is on runs on a Chemistry page and nowhere else', () => {
  for (const name of CH13B_LINTS_ON) assert.ok(CH13B_LINTS[name], name);
  assert.ok(!CH13B_LINTS_ON.includes('overlapping-checkpoints'), 'off: 66 hits await Derek');
  const page = 'The change for SO₂ is 2$x$.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /outside the math of its variable/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/math/precalculus/01-x/01-x.md').errors.filter((e) => /outside the math of its variable/.test(e)), []);
});
