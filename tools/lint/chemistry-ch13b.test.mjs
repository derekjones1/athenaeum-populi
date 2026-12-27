// The lints the readings of Chemistry 2e 13.3–13.4 asked for (chemistry-ch13b.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CH13B_LINTS, CH13B_LINTS_LIFE_SCIENCES, CH13B_LINTS_ON, checkpointLines, danglingCheckpoint, overlappingCheckpoints, placesIn, signOutsideVariableMath, sourceNoteSplitsLeadIn, stemPremiseCheckpoint, unbalancedCheckpoint, writtenAskOverNumberField } from './chemistry-ch13b.mjs';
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

test('a rubric clause does not only restate a premise the stem asserts (December 9, 2026, 18.7)', () => {
  const sc = (question, ...checks) => `{{< selfcheck question="${question}" hint="h" >}}\nModel.\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
  const hits = (question, ...checks) => stemPremiseCheckpoint(sc(question, ...checks)).map((h) => /checkpoint "([^"]*)"/.exec(h.message)[1]);
  // The defect: the stem's own premise, in a sentence that states it or in what a how/why question takes as given.
  const nf5 = 'Although PF₅ and AsF₅ are stable, nitrogen does not form NF₅ molecules. Explain this difference among members of the same group.';
  assert.deepEqual(hits(nf5, 'nitrogen cannot form a NF₅ molecule', 'it does not have d orbitals', 'to bond with the additional two fluorine atoms'), ['nitrogen cannot form a NF₅ molecule'], '18.7 as drafted');
  assert.deepEqual(hits(nf5, 'it does not have d orbitals', 'to bond with the additional two fluorine atoms'), [], '18.7 as it stands');
  assert.deepEqual(hits('When elemental iron corrodes it combines with oxygen in the air to ultimately form red brown iron(III) oxide called rust. If a shiny iron nail is weighed after being coated in a layer of rust, would you expect the mass to have increased, decreased, or remained the same? Explain.', 'increased', 'combined with oxygen in the air', 'increasing the amount of matter and therefore the mass'), ['combined with oxygen in the air'], '1.2: a premise sentence');
  assert.deepEqual(hits('Suppose you discovered a diamond completely encased in a silicate rock. How would you chemically free the diamond without harming it?', 'a mild solution of hydrofluoric acid', 'would dissolve the silicate', 'would not harm the diamond'), ['would not harm the diamond'], '18.3: what a how-question takes as given');
  assert.deepEqual(hits('Explain how a molecule that contains polar bonds can be nonpolar.', 'as long as the polar bonds are compensated', 'the molecule can be nonpolar'), ['the molecule can be nonpolar'], '7.6: "Explain how"');
  // Not the defect: a choice the stem offers, a yes or no, a term or value asked for, a sample-answer criterion.
  assert.deepEqual(hits('Which is the stronger acid, HClO₄ or HBrO₄? Why?', 'HClO₄ is the stronger acid', 'chlorine is more electronegative than bromine'), [], 'a choice the stem offers');
  assert.deepEqual(hits('Which compound in the following pair has the larger lattice energy? Explain your choice. K₂O or Na₂O.', 'Na₂O'), [], 'a pair as its own sentence');
  assert.deepEqual(hits('Nitric oxide is also involved in the decomposition of ozone. Is NO a catalyst for the decomposition? Explain your answer.', 'NO is a catalyst'), [], 'a yes-or-no question');
  assert.deepEqual(hits('Following the water displacement approach, use the simulator to measure the density of the foam sample.', 'the density of the foam sample', '0.230 g/mL'), [], 'the quantity named');
  assert.deepEqual(hits('Pick any one of the first 10 elements that you would like to build and state its symbol.', 'picks one of the first 10 elements', 'states its symbol'), [], 'a sample-answer criterion');
  assert.deepEqual(hits('What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: NaCl.', 'adding NaCl', 'has no effect'), [], 'a wh-question set with a period');
  assert.deepEqual(hits('How many electrons do elements in group 1 need to lose in order to achieve a stable electron configuration?', 'elements in group 1 need to lose one electron'), [], '"how many" asks a value');
  assert.deepEqual(hits('Remove and weigh the foam block. How does the block’s mass compare to the mass of displaced water you calculated in the previous item?', 'the block mass', '2.76 g', 'essentially equal to the mass of displaced water'), [], '1.4: "how … compare" asks the comparison');
  assert.deepEqual(hits('How does a phylogenetic tree relate to the passing of time?', 'it does not relate to time'), [], 'a negation the stem does not print');
  assert.deepEqual(hits('The melting point of H₂O(*s*) is 0 °C. Would you expect the melting point of H₂S(*s*) to be −85 °C, 0 °C, or 185 °C?', '−85 °C', 'the melting point of H₂S'), [], 'a value, and the quantity named');
  // "never" answers a "Could they ever be?" the stem asks beside its "not" premise (Biology 15.2): it is not folded into "not".
  const mrna = 'If mRNA is complementary to the DNA template strand and the DNA template strand is complementary to the DNA nontemplate strand, then why are base sequences of mRNA and the DNA nontemplate strand not identical? Could they ever be?';
  assert.deepEqual(hits(mrna, 'T nucleotides in DNA are replaced with U nucleotides in RNA', 'they could never be identical in base sequence'), [], 'Biology 15.2: "never" answers "Could they ever be?"');
  assert.deepEqual(hits(mrna, 'T nucleotides in DNA are replaced with U nucleotides in RNA', 'they are not identical in base sequence'), ['they are not identical in base sequence'], 'a clause that only repeats "not identical"');
  assert.equal(CH13B_LINTS['stem-premise-checkpoint'], stemPremiseCheckpoint);
  assert.ok(CH13B_LINTS_ON.includes('stem-premise-checkpoint'), 'on for Chemistry since December 9, 2026');
});

test('a rubric clause is a premise only with the stem\'s own equation, not with its letters (Physics 1\'s Knowledge Check, December 26, 2026)', () => {
  const hits = (question, clause) => stemPremiseCheckpoint(`{{< selfcheck question="${question}" >}}\nModel.\n===CHECKS===\n${clause}\n{{< /selfcheck >}}\n`).length;
  const V = String.raw`The velocity is given by $v(t) = \int a(t)\,dt + C_1$. Derive the kinematic equation for a constant acceleration.`;
  // Another equation in the same letters, and an operator the stem does not print.
  for (const clause of ['v(t) = at + C₁', String.raw`$v(t) = at + C_1$`, 'the velocity is v(t) = at + C₁']) assert.equal(hits(V, clause), 0, clause);
  assert.equal(hits('The product v dt is a small displacement. Explain.', '∫v dt'), 0, 'an integral sign');
  assert.equal(hits('The product v dt is a small displacement. Explain.', 'v dt'), 1);
  assert.equal(hits('A force F acts on the mass m and gives it the acceleration a. Explain.', 'F = m/a'), 0);
  // The stem's own equation: in TeX or in print, either way round, inside a sentence, one of a list, and without its unit.
  for (const clause of ['v(t) = ∫a(t) dt + C₁', String.raw`$v(t) = \int a(t)\,dt + C_1$`, '∫a(t) dt + C₁ = v(t)', 'the velocity is given by v(t) = ∫a(t) dt + C₁']) assert.equal(hits(V, clause), 1, clause);
  assert.equal(hits(String.raw`Two are given: (a) $C = A + \vec{\mathbf{B}}$, and (b) $C = \vec{\mathbf{A}}/B$. Discuss them.`, 'C = A/B'), 1);
  assert.equal(hits(String.raw`The frame moves at $\vec{\mathbf{v}} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s. Discuss the motion.`, 'v = (4.0î + 3.0ĵ)'), 1);
  assert.equal(hits('The energy is $U = mgh$ here. Discuss it.', 'U = mgh'), 1);
  // A datum under its symbol, and a symbol named in words, are read by their words as before.
  assert.equal(hits('A car accelerates at a rate of 2.40 m/s². Discuss the motion.', 'a = 2.40 m/s²'), 1);
  assert.equal(hits('The pressure is P. Discuss it.', 'P = pressure'), 1);
});

test('stem-premise-checkpoint is on for the life-sciences books (December 9, 2026, 21 clauses fixed)', () => {
  const page = '{{< selfcheck question="Why are alkylating agents not used as antiseptics?" hint="h" >}}\nFormaldehyde is very irritating to living tissues and is also carcinogenic, so it is not used as an antiseptic.\n===CHECKS===\nformaldehyde is very irritating to living tissues\nnot used as an antiseptic\n{{< /selfcheck >}}\n';
  for (const book of ['biology/knowledge-check-21-29.md', 'anatomy-physiology/knowledge-check-05-11.md', 'microbiology/13-control-of-microbial-growth/03-using-chemicals-to-control-microorganisms.md']) {
    const { errors } = lintLeaks(page, `content/life-health-sciences/${book}`);
    assert.equal(errors.filter((e) => /checkpoint "not used as an antiseptic" only restates/.test(e)).length, 1, book);
    assert.equal(errors.filter((e) => /only restates/.test(e)).length, 1, `${book}: the reason clause stands`);
  }
  assert.deepEqual(CH13B_LINTS_LIFE_SCIENCES, ['stem-premise-checkpoint']);
});
