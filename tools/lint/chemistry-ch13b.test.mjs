// The lints the readings of Chemistry 2e 13.3–13.4 asked for (chemistry-ch13b.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CH13B_LINTS, CH13B_LINTS_ON, checkpointLines, danglingCheckpoint, overlappingCheckpoints, placesIn, signOutsideVariableMath, sourceNoteSplitsLeadIn, unbalancedCheckpoint, writtenAskOverNumberField } from './chemistry-ch13b.mjs';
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

test('two checkpoints of one self-check do not take the same words of the model answer; parallel clauses are two runs', () => {
  const beef = 'The ions and compounds present in the water in the beef lower the freezing point of the beef below −1 °C.';
  const hit = overlappingCheckpoints(selfcheck(beef, 'the ions and compounds present in the water in the beef lower the freezing point', 'lower the freezing point of the beef below −1 °C'));
  assert.equal(hit.length, 1, '11.4 as it stood');
  assert.match(hit[0].message, /both take the model answer's words "lower the freezing point"/);
  assert.deepEqual(overlappingCheckpoints(selfcheck(beef, 'the ions and compounds present in the water in the beef', 'lower the freezing point of the beef below −1 °C')), [], 'cut at a seam');
  assert.equal(overlappingCheckpoints(selfcheck('The crystal structure of Si shows that it is less tightly packed (coordination number 4) in the solid than Al (coordination number 12).', 'the crystal structure of Si shows that it is less tightly packed', 'less tightly packed (coordination number 4) in the solid than Al (coordination number 12)')).length, 1, '10.6 as it stood: three words');
  // Parallel clauses: the words they share are printed twice, so each clause has its own.
  assert.deepEqual(overlappingCheckpoints(selfcheck(
    'The value of an extensive property depends upon the amount of matter being considered, whereas the value of an intensive property is the same regardless of the amount of matter being considered.',
    'the value of an extensive property depends upon the amount of matter being considered',
    'the value of an intensive property is the same regardless of the amount of matter being considered',
  )), [], 'the playbook\'s pair: 14 words and 17');
  assert.deepEqual(overlappingCheckpoints(selfcheck(
    'The starting materials consist of four green spheres and two blue spheres. The products consist of four green spheres and two blue spheres.',
    'the starting materials consist of four green spheres and two blue spheres',
    'the products consist of four green spheres and two blue spheres',
  )), [], '2.1: nine words shared, each clause its own sentence');
  assert.deepEqual(overlappingCheckpoints(selfcheck('The change for SO₂ is $2x$ and the change for SO₃ is $-2x$.', 'the change for SO₂ is 2x', 'the change for SO₃ is −2x')), [], 'the same length, one word apart');
  // One or two words shared: a step that starts where the last ended, a choice its reason repeats.
  assert.deepEqual(overlappingCheckpoints(selfcheck('volume HCl solution ⟶ mol HCl ⟶ mol GaCl₃ ⟶ mass GaCl₃', 'volume HCl solution ⟶ mol HCl', 'mol HCl ⟶ mol GaCl₃', 'mol GaCl₃ ⟶ mass GaCl₃')), []);
  // A clause printed twice in the answer overlaps another only if it does so wherever it is placed.
  assert.deepEqual(overlappingCheckpoints(selfcheck('The pressure of the gas rises, and so the pressure of the gas rises above one atmosphere here.', 'the pressure of the gas', 'the pressure of the gas rises above one atmosphere')), [], 'the first can take the first place');
  assert.equal(overlappingCheckpoints(selfcheck('And so the pressure of the gas rises above one atmosphere here.', 'the pressure of the gas', 'the pressure of the gas rises above one atmosphere')).length, 1, 'printed once: the same words');
  // A clause that is no run of the answer has no place: the rubric-run lint's, not this one's.
  assert.deepEqual(overlappingCheckpoints(selfcheck('m', 'the partial pressures of all reactants fall', 'the partial pressures of all reactants')), []);
  assert.deepEqual(overlappingCheckpoints(selfcheck('The partial pressures of all reactants fall.', 'the partial pressures of all reactants fall', 'x y') + selfcheck('The partial pressures of all reactants rise.', 'the partial pressures of all reactants', 'x z')), [], 'two self-checks are not compared');
  assert.deepEqual(placesIn('ΔT is large', 'Here Δ T is large, and ΔT is large.'), [[1, 5], [6, 9]], 'spacing inside the run is not compared');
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
  assert.ok(CH13B_LINTS_ON.includes('overlapping-checkpoints'), 'on since Derek\'s ruling on parallel clauses (November 29, 2026)');
  const beef = selfcheck('The ions in the beef lower the freezing point of the beef below −1 °C.', 'the ions in the beef lower the freezing point', 'lower the freezing point of the beef below −1 °C');
  assert.equal(lintLeaks(beef, CHEM).errors.filter((e) => /both take the model answer's words/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(beef, 'content/life-health-sciences/biology/01-x/01-x.md').errors.filter((e) => /both take the model answer's words/.test(e)), []);
  const page = 'The change for SO₂ is 2$x$.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /outside the math of its variable/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/math/precalculus/01-x/01-x.md').errors.filter((e) => /outside the math of its variable/.test(e)), []);
});

test('a written ask over a number field is an error; a self-check and a "Compare" answered by numbers are not', () => {
  const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="2.227"\n>}}\n`;
  assert.equal(writtenAskOverNumberField(fillin('Does nickel crystallize in a simple cubic structure? Explain. Enter the density.')).length, 1);
  assert.equal(writtenAskOverNumberField(fillin('Determine the specific heat. (Note: Explain how you can determine the identity of the metal). Enter the specific heat.')).length, 1);
  assert.equal(writtenAskOverNumberField(fillin('How many moles were there? Compare this with part (a), and discuss it. Justify your answer.')).length, 1);
  assert.equal(writtenAskOverNumberField(fillin('Does nickel crystallize in a simple cubic structure? Enter the density.')).length, 0);
  assert.equal(writtenAskOverNumberField(fillin('Compare that pressure in psi to the normal pressure on earth at sea level in psi. Enter the pressure on Venus in psi.')).length, 0, '9.1: the comparison is the two numbers');
  assert.equal(writtenAskOverNumberField('{{< selfcheck question="Does nickel crystallize in a simple cubic structure? Explain." >}}\nNo.\n{{< /selfcheck >}}\n').length, 0);
  assert.ok(CH13B_LINTS_ON.includes('written-ask-over-number-field'));
});

test('a written ask is read in any case, "describe" too, as an imperative only (December 2, 2026)', () => {
  const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="2.227"\n>}}\n`;
  for (const q of [
    'Describe what happens to the entropy. Enter ΔS in J/K.',
    'Calculate ΔG° and discuss the sign. Enter ΔG° in kJ.',
    'Calculate ΔG°, then justify the choice. Enter ΔG° in kJ.',
    'Calculate ΔG°; explain. Enter ΔG° in kJ.',
    'Calculate ΔG° (describe the trend). Enter ΔG° in kJ.',
    'Calculate ΔG°, and describe the trend. Enter ΔG° in kJ.',
  ]) assert.equal(writtenAskOverNumberField(fillin(q)).length, 1, q);
  for (const q of [
    'How many significant figures can you justify in your conversion factor? Enter the count.',
    'To describe to a European how houses are constructed, convert the lumber dimensions. Enter the width in cm.',
    'The process described above releases heat. Enter q in kJ.',
    'Use the description of the cell. Enter E° in V.',
    'The models explain the trend. Enter the value.',
  ]) assert.equal(writtenAskOverNumberField(fillin(q)).length, 0, q);
});
