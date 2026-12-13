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

test('a number or equation field stops at its part\'s first question: a question the choice after it answers is not printed over it (gate round 2, 17.3)', async () => {
  const { numberFieldAsksChoice } = await import('./chemistry-ch17.mjs');
  const stem = 'Determine the cell reaction and standard cell potential at 25 °C for a cell made from an anode half-cell containing a cadmium electrode. Is the reaction spontaneous at standard conditions?';
  const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="-1.259"\n  answerForm="sig-figs:4 last-digit:1"\n>}}\n`;
  const equation = (question) => `{{< textin\n  question="${question}"\n  answer="3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)"\n  answerForm="equation"\n>}}\n`;
  const choice = (question) => `{{< multiplechoice\n  question="${question}"\n  answer="nonspontaneous"\n>}}\nspontaneous\nnonspontaneous\n{{< /multiplechoice >}}\n`;
  const run = (text) => numberFieldAsksChoice(text, itemsOf(text));
  const kept = [equation(`${stem} Enter the cell reaction.`), fillin(`${stem} Enter the standard cell potential in volts.`), choice(`${stem} Is the reaction spontaneous or nonspontaneous at standard conditions?`)].join('\n');
  assert.equal(run(kept).length, 2, 'the equation field and the number field, not the choice');
  const cut = 'Determine the cell reaction and standard cell potential at 25 °C for a cell made from an anode half-cell containing a cadmium electrode.';
  assert.deepEqual(run([equation(`${cut} Enter the cell reaction.`), fillin(`${cut} Enter the standard cell potential in volts.`), choice(`${stem} Is the reaction spontaneous or nonspontaneous at standard conditions?`)].join('\n')), [], 'stopped before the question');
  // A question the number itself answers (16.3: "What can you say about the values of ΔS_univ?") is not the choice's.
  const sixteen = 'Determine if liquid water will spontaneously freeze. What can you say about the values of the entropy change?';
  assert.deepEqual(run([fillin(`${sixteen} Enter the entropy change in J/K.`), choice(`${sixteen} At −10.00 °C, is the freezing spontaneous or nonspontaneous?`)].join('\n')), []);
  assert.ok(CH17_LINTS['number-field-asks-choice']);
});

test('number-field-asks-choice is on (six stems swept December 3, 2026)', () => {
  assert.ok(CH17_LINTS_ON.includes('number-field-asks-choice'));
});

// 17.3's table printed +0.558 for MnO₄⁻ + 2H₂O + 3e⁻ ⟶ MnO₂ + 4OH⁻ where
// Appendix L had already been corrected to +0.595.
test('a section table that reprints an Appendix L half-reaction prints the appendix value, rounded to its own decimals (17.3)', async () => {
  const { sectionPotentialAgreesWithAppendix } = await import('./chemistry-ch17.mjs');
  const appendix = '| Half-Reaction | $E^\\circ$ (V) |\n|---|---|\n| $\\ce{Cu^2+ + 2e^- -> Cu}$ | +0.337 |\n| $\\ce{MnO4^- + 2H2O + 3e^- -> MnO2 + 4OH^-}$ | +0.595 |\n| $\\ce{Li^+ + e^- -> Li}$ | −3.04 |\n';
  const page = (rows) => `**Selected Standard Reduction Potentials at 25 °C**\n\n| Half-Reaction | $E^\\circ$ (V) |\n|---|---|\n${rows.join('\n')}\n`;
  const run = (rows) => sectionPotentialAgreesWithAppendix(page(rows), [], 'content/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials.md', { appendix });
  const good = ['| $\\ce{Cu^2+(aq) + 2e^- -> Cu(s)}$ | +0.34 |', '| $\\ce{MnO4^-(aq) + 2H2O(l) + 3e^- -> MnO2(s) + 4OH^-(aq)}$ | +0.595 |', '| $\\ce{Li^+(aq) + e^- -> Li(s)}$ | −3.04 |', '| $\\ce{Na^+(aq) + e^- -> Na(s)}$ | −2.71 |'];
  assert.deepEqual(run(good), [], 'rounded (+0.34 for +0.337), equal, and a row the appendix lacks');
  const hits = run(good.map((row) => row.replace('+0.595', '+0.558')));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /\+0\.558.*Appendix L prints \+0\.595/);
  assert.equal(run(['| $\\ce{Cu^2+(aq) + 2e^- -> Cu(s)}$ | +0.3370 |']).length, 1, 'more decimals than the appendix prints');
  assert.equal(run(['| $\\ce{Cu^2+(aq) + 2e^- -> Cu(s)}$ | +0.33 |']).length, 1, 'misrounded');
  assert.deepEqual(sectionPotentialAgreesWithAppendix(page(good), [], 'content/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials.md', { appendix }), [], 'the appendix itself is not read');
});

test('section-potential-agrees-with-appendix is on (0 hits on the book, December 3, 2026)', () => {
  assert.ok(CH17_LINTS_ON.includes('section-potential-agrees-with-appendix'));
  const page = '**Potentials**\n\n| Half-Reaction | $E^\\circ$ (V) |\n|---|---|\n| $\\ce{MnO4^-(aq) + 2H2O(l) + 3e^- -> MnO2(s) + 4OH^-(aq)}$ | +0.558 |\n';
  assert.equal(lintLeaks(page, 'content/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials.md').errors.filter((e) => /Appendix L prints/.test(e)).length, 1, 'read against the repository\'s Appendix L');
});

// 17.3's second example printed Cr + Fe²⁺ ⟶ Cr³⁺ + Fe, unbalanced (the
// source's print); the page now writes it balanced, with a Source note.
test('a displayed equation in a section page\'s body balances in atoms and charge (17.3)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const run = (text) => bodyEquationBalances(text, [], CHEM);
  const unbalanced = 'The reaction is\n\n$$\\ce{Cr(s) + Fe^2+(aq) -> Cr^3+(aq) + Fe(s)}$$\n\nwhich is spontaneous.\n';
  const hits = run(unbalanced);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /does not balance/);
  assert.deepEqual(run(unbalanced.replace('Cr(s) + Fe^2+(aq) -> Cr^3+(aq) + Fe(s)', '2Cr(s) + 3Fe^2+(aq) -> 2Cr^3+(aq) + 3Fe(s)')), [], 'balanced');
  assert.equal(run('Inline: $\\ce{H2 + O2 -> H2O}$ is printed in a sentence.\n').length, 1, 'inline math is read too');
  assert.deepEqual(run('$$\\begin{aligned} &\\ce{Cu(s) -> Cu^2+(aq) + 2e-} \\\\ &\\ce{2Ag+(aq) + 2e- -> 2Ag(s)} \\end{aligned}$$\n'), [], 'half-reactions balance with their electrons');
  assert.deepEqual(run('{{< textin\n  question="Balance $\\ce{H2 + O2 -> H2O}$."\n  answer="2H2 + O2 -> 2H2O"\n  answerForm="equation"\n>}}\n'), [], 'an item is not the body');
  assert.deepEqual(run('## Practice\n\nBalance: $\\ce{H2 + O2 -> H2O}$\n'), [], 'the Practice block is not the body');
});

test('body-equation-balances reads what the page says an equation is, and an equation printed across groups is not read alone; on', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const run = (text) => bodyEquationBalances(text, [], CHEM);
  assert.deepEqual(run('$$\\ce{H2O -> H2 + O2} \\qquad \\text{(unbalanced)}$$\n'), [], '4.1');
  assert.deepEqual(run('The unbalanced equation below describes it:\n\n$$\\ce{NaCl(l) -> Na(l) + Cl2(g)}$$\n'), [], '17.1');
  assert.deepEqual(run('**Example.** Write a balanced equation for the reaction in acidic solution.\n\n$$\\ce{Cr2O7^2- + Fe^2+ -> Cr^3+ + Fe^3+}$$\n'), [], '4.2');
  assert.deepEqual(run('$$HA(\\text{aq}) + \\ce{H2O(l) <=> H3O+(aq)} + A^-(\\text{aq})$$\n'), [], '14.3');
  assert.deepEqual(run('$$\\ce{C2H6} + \\frac{7}{2}\\,\\ce{O2 -> 3H2O + 2CO2}$$\n'), [], '4.1, a fraction outside');
  assert.deepEqual(run('$$\\ce{3Cu(s) -> 3Cu^2+(aq)} + 6\\,\\ce{e-}$$\n'), [], '17.1, electrons outside');
  assert.equal(run('The reaction below is spontaneous.\n\n$$\\ce{Cr(s) + Fe^2+(aq) -> Cr^3+(aq) + Fe(s)} \\qquad E^\\circ = +0.30\\ \\text{V}$$\n').length, 1, 'text after the group is not a species');
  assert.ok(CH17_LINTS_ON.includes('body-equation-balances'));
});

// 19.1's Example "Refining Redox" prints 4Ag + 8CN⁻ ⟶ 4[Ag(CN)₂]⁻ unbalanced in
// charge on purpose, under "Why does the reaction not occur as:", the display
// ending in a question mark.
test('body-equation-balances does not read a display asked as a reaction that does not occur (19.1)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const run = (text) => bodyEquationBalances(text, [], CHEM);
  const asked = 'Explain why oxygen must be present to carry out the reaction. Why does the reaction not occur as:\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)}\\text{?}$$\n';
  assert.deepEqual(run(asked), [], 'the source\'s print: the sentence before and the question mark');
  assert.deepEqual(run(asked.replace('\\text{?}', '')), [], 'the sentence before alone');
  assert.deepEqual(run(asked.replace('Why does the reaction not occur as:', 'The reaction is:')), [], 'the question mark alone');
  assert.deepEqual(run('Explain why. It cannot happen as\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)} ?$$\n'), [], 'a bare question mark');
  const plain = 'Silver dissolves in cyanide:\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)}$$\n';
  assert.equal(run(plain).length, 1, 'an ordinary unbalanced display is still refused');
  assert.equal(run('This reaction does not occur in water. Instead, silver dissolves:\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)}$$\n').length, 1, '"does not occur" in an earlier sentence does not introduce the display');
  assert.equal(run('Why is the yield low? The reaction is\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)}$$\n').length, 1, 'a question mark elsewhere in the paragraph is not the display\'s');
  assert.equal(run('Find the enthalpy change.\n\n$$\\ce{4Ag(s) + 8CN-(aq) -> 4[Ag(CN)2]-(aq)} \\qquad \\Delta H^\\circ = ?$$\n').length, 1, 'a question mark that asks for a quantity (5.3\'s "ΔH° = ?") is not the equation\'s');
});

// 17.3: "Find which species is oxidized …, then subtract the anode's … from
// the cathode's" passed — the hint lint reads a hint's opening word only.
test('a hint that names an arithmetic operation and both its operands, after its first word (17.3)', async () => {
  const { hintNamesOperation } = await import('./chemistry-ch17.mjs');
  const fillin = (hint) => `{{< fillin\n  question="Determine the standard cell potential. Enter it in volts."\n  answer="0.46"\n  answerForm="sig-figs:2"\n  hint="${hint}"\n>}}\n`;
  const run = (hint) => { const text = fillin(hint); return hintNamesOperation(text, itemsOf(text), CHEM); };
  assert.equal(run('Find which species is oxidized and which is reduced, then subtract the anode’s standard reduction potential from the cathode’s.').length, 1, '17.3');
  assert.equal(run('Use the definition of density: divide the mass by the volume.').length, 1);
  assert.equal(run('Write the cell reaction, then add the two half-cell potentials together and multiply the moles by the molar mass.').length, 1);
  for (const hint of ['Use the equation for the standard cell potential above.', 'Name the anode and the cathode first.',
    'Add the protons and the neutrons.', // the opening-word lint's (lints-leaks.mjs), not reported twice
    'Balance each half-reaction, then add electrons to the side that needs them.', // balancing, not arithmetic
    'Find the moles, then divide.', // no operands named
    'Fill the atom’s subshells in order; for the ion, add the electrons that fill its valence s and p orbitals.']) { // one operand (7.1)
    assert.deepEqual(run(hint), [], hint);
  }
  assert.match(run('Find the anode, then subtract its potential from the cathode’s.')[0].message, /subtract its potential from the cathode’s/);
});

test('hint-names-operation is on (two 9.3 hints swept December 3, 2026), and the swept hints pass', async () => {
  const { hintNamesOperation } = await import('./chemistry-ch17.mjs');
  assert.ok(CH17_LINTS['hint-names-operation']);
  assert.ok(CH17_LINTS_ON.includes('hint-names-operation'));
  const fillin = (hint) => `{{< fillin\n  question="Enter the molar mass in g/mol."\n  answer="124"\n  answerForm="sig-figs:3"\n  hint="${hint}"\n>}}\n`;
  const run = (hint) => { const text = fillin(hint); return hintNamesOperation(text, itemsOf(text), CHEM); };
  assert.equal(run('Find the moles of vapor with the ideal gas law, then divide the mass by the moles.').length, 1, '9.3 before');
  assert.deepEqual(run('Find the moles of vapor with the ideal gas law, then use the definition of molar mass.'), [], '9.3 after');
  assert.deepEqual(run('Find the molar mass from the ideal gas law, then ask how many empirical-formula units make up one molecule.'), [], '9.3 after');
});

// 17.3's footer quoted "the difference in potential between", which holds
// the key ("difference") and the accept ("difference in potential") of a
// cloze on the page; the playbook: a footer prints no key.
test('a footer quotation that prints a textin\'s plain-word key or accept (17.3)', async () => {
  const { footerQuotesTextinKey } = await import('./chemistry-ch17.mjs');
  const cloze = '{{< textin\n  question="Complete the sentence: “It is only the ________ in potential between two half-cells that may be measured.”"\n  answer="difference"\n  accept="difference in potential"\n>}}\n';
  const page = (footer, items = cloze) => `Body.\n\n## Practice\n\n${items}\n---\n\n<small>This section is adapted from … Changes: ${footer}</small>\n`;
  const run = (text) => footerQuotesTextinKey(text, itemsOf(text), CHEM);
  const hits = run(page('a cloze text-recall item on the sentence “the difference in potential between two half-cells”.'));
  assert.equal(hits.length, 1, 'one item, its key and accept both inside');
  assert.match(hits[0].message, /difference/);
  assert.deepEqual(run(page('a cloze text-recall item on the second body paragraph’s sentence about what may be measured between two half-cells.')), [], 'named by where it is');
  assert.deepEqual(run(page('the word difference appears outside any quotation.')), [], 'outside a quotation: not read here');
  const short = '{{< textin\n  question="Name the element."\n  answer="iron"\n>}}\n';
  assert.deepEqual(run(page('“iron and steel” as the source prints it', short)), [], 'one word of fewer than six letters');
  const hyphen = '{{< textin\n  question="this is the ________ process discussed previously."\n  answer="chlor-alkali"\n>}}\n';
  assert.equal(run(page('the cloze on “the chlor-alkali process discussed previously”', hyphen)).length, 1, 'a hyphenated one-word key (18.11: the checker found it, the lint had not)');
  const two = '{{< textin\n  question="Name the electrode."\n  answer="salt bridge"\n>}}\n';
  assert.equal(run(page('the phrase “a salt bridge connects them”', two)).length, 1, 'two words');
  const formula = '{{< textin\n  question="Enter the formula."\n  answer="Cu(NO₃)₂"\n  answerForm="formula"\n>}}\n';
  assert.deepEqual(run(page('“Cu(NO₃)₂” is printed', formula)), [], 'a formula key is the footer-key lint\'s (lints-leaks.mjs)');
});

// Re-review of 6.3, 9.4, 10.4, 12.5, 12.7, 14.1 (December 3, 2026): a
// footer clause that names a recall or cloze item by its key-term ("a recall
// of the key terms definition of a reaction diagram") prints the key with no
// quotation marks. Read: a clause (between semicolons) that names a single
// recall or cloze item; the key printed anywhere in it outside a quotation.
test('a footer clause naming a single recall or cloze item prints no textin key, quoted or not', async () => {
  const { footerQuotesTextinKey } = await import('./chemistry-ch17.mjs');
  const recall = '{{< textin\n  question="Complete the sentence: a ________ is a plot of energy against reaction progress."\n  answer="reaction diagram"\n>}}\n';
  const page = (footer, items = recall) => `Body.\n\n## Practice\n\n${items}\n---\n\n<small>This section is adapted from … Changes: ${footer}</small>\n`;
  const run = (text) => footerQuotesTextinKey(text, itemsOf(text), CHEM);
  const hits = run(page('the figures re-encoded as WebP; a recall of the key terms definition of a reaction diagram, written as a sentence; and the 8 exercises omitted.'));
  assert.equal(hits.length, 1, '12.5 before');
  assert.match(hits[0].message, /reaction diagram/);
  assert.equal(run(page('one filler text-recall item added to the group on supercritical fluids, built on the key-terms definition of the reaction diagram.')).length, 1, '10.4\'s shape: the key in a later phrase of the clause');
  const nickel = '{{< textin\n  question="Their target was a crystal of ________."\n  answer="nickel"\n>}}\n';
  assert.equal(run(page('their nickel target described without the source\'s reason for choosing it (the added cloze on that sentence reworded to match)', nickel)).length, 1, '6.3 before');
  assert.deepEqual(run(page('a recall of the Key terms definition of the plot of energy against reaction progress, written as a sentence.')), [], '12.5 after: named by where it is');
  assert.deepEqual(run(page('the source alt of the reaction diagram calls the curve dashed before its peak; a recall added on the energy plot\'s definition.')), [], 'a clause that names no recall item (a figure) is not read');
  const auto = '{{< textin\n  question="Name the process."\n  answer="autoionization"\n>}}\n';
  assert.deepEqual(run(page('the summary\'s autoionization equation prints equations that formula text-recall items accept', auto)), [], '14.1\'s disclosure clause: plural formula items, not a single recall');
  const bip = '{{< textin\n  question="Enter the electron-pair geometry."\n  answer="trigonal bipyramidal"\n>}}\n';
  assert.deepEqual(run(page('the trigonal bipyramidal check given an added opening sentence', bip)), [], 'a self-check named by its own stem\'s words (7.6) is not a recall');
});

test('footer-quotes-textin-key is on (six quotations on four pages swept December 3, 2026)', () => {
  assert.ok(CH17_LINTS['footer-quotes-textin-key']);
  assert.ok(CH17_LINTS_ON.includes('footer-quotes-textin-key'));
});

// Coordinator's correction (December 3, 2026): 1.6's two stems hold ONE
// source question, the yes-or-no one the choice answers, and the number is
// the working behind it — a stem cannot stop before its only question. The
// lint fires only when the stem also holds an ask the field answers.
test('number-field-asks-choice: a stem whose only ask is the choice\'s question is left; one with an ask of its own is a hit', async () => {
  const { numberFieldAsksChoice } = await import('./chemistry-ch17.mjs');
  const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="1"\n  answerForm="sig-figs:3"\n>}}\n`;
  const choice = (question, answer = 'yes') => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n>}}\nyes\nno\n{{< /multiplechoice >}}\n`;
  const run = (field, mc) => { const text = [fillin(field), choice(mc)].join('\n'); return numberFieldAsksChoice(text, itemsOf(text)).length; };
  // 1.6, as restored: one question, then the closing.
  const lifter = 'Is a 197-lb weight lifter light enough to compete in a class limited to those weighing 90 kg or less?';
  assert.equal(run(`${lifter} Enter the weight lifter’s weight in kilograms.`, lifter), 0, '1.6 weight lifter');
  const flask = 'As an instructor is preparing for an experiment, he requires 225 g phosphoric acid. The only container readily available is a 150-mL Erlenmeyer flask. Is it large enough to contain the acid, whose density is 1.83 g/mL?';
  assert.equal(run(`${flask} Enter the acid’s volume in milliliters.`, flask), 0, '1.6 Erlenmeyer');
  // The four swept stems as they were: an ask of the field's own, and the choice's question.
  const calcium = 'Dissolving 3.0 g of CaCl₂(*s*) in 150.0 g of water at 22.4 °C causes the temperature to rise to 25.8 °C. What is the approximate amount of heat involved in the dissolution, assuming the specific heat of the resulting solution is 4.18 J/g °C? Is the reaction exothermic or endothermic?';
  assert.equal(run(`${calcium} Enter the heat, $q$, in kilojoules.`, calcium), 1, '5.2');
  const sodium = 'What is the threshold frequency for sodium metal if a photon with frequency $6.66 \\times 10^{14}$ $\\text{s}^{-1}$ ejects an electron with $7.74 \\times 10^{-20}$ J kinetic energy? Will the photoelectric effect be observed if sodium is exposed to orange light?';
  assert.equal(run(`${sodium} Enter the threshold frequency in $\\text{s}^{-1}$.`, sodium), 1, '6.1');
  const beryllium = 'How many unpaired electrons would be present on a Be₂²⁻ ion? Would it be paramagnetic or diamagnetic?';
  assert.equal(run(`${beryllium} Enter the number of unpaired electrons.`, beryllium), 1, '8.4');
  const reaction = 'A reaction has $\\Delta H^\\circ$ = 100 kJ/mol and $\\Delta S^\\circ$ = 250 J/(mol K). Is the reaction spontaneous at room temperature? If not, under what temperature conditions will it become spontaneous?';
  assert.equal(run(`${reaction} Enter the temperature, in kelvin, at which the free energy change is zero.`, `${reaction} At room temperature, is the reaction spontaneous or nonspontaneous?`), 1, '16.4: its own ask follows the choice\'s question');
  // An imperative is an ask too.
  assert.equal(run('Calculate the heat released. Is the reaction exothermic or endothermic? Enter the heat in kilojoules.', 'Calculate the heat released. Is the reaction exothermic or endothermic?'), 1, 'an imperative ask');
});

// Re-review of 8.4 (December 3, 2026): two choices of one Check Your Learning
// printed one stem word for word, the σ-or-π choice and the bonding-or-
// antibonding one, so neither said which it asked; and 14.4 asked K₂CO₃ twice.
test('repeated-stem: two items of one kind with one stem and one bound figure', async () => {
  const { repeatedStem } = await import('./chemistry-ch17.mjs');
  assert.ok(CH17_LINTS['repeated-stem']);
  assert.ok(CH17_LINTS_ON.includes('repeated-stem'));
  const choice = (question, options) => `{{< multiplechoice question="${question}" answer="${options[0]}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  const figure = (name) => `{{< mediafigure src="chemistry/${name}" kind="diagram" alt="A drawing." >}}\n{{< /mediafigure >}}\n`;
  const run = (text) => repeatedStem(text, itemsOf(text), CHEM);
  const stem = 'Label the molecular orbital shown in the figure above as σ or π, bonding or antibonding.';
  const before = [figure('a'), choice(stem, ['σ', 'π']), choice(stem, ['bonding', 'antibonding'])].join('\n');
  const hits = run(before);
  assert.equal(hits.length, 1, '8.4 before: the second is the hit');
  assert.match(hits[0].message, /multiplechoice/);
  assert.deepEqual(run([figure('a'), choice(`${stem} Is the orbital σ or π?`, ['σ', 'π']), choice(`${stem} Is the orbital bonding or antibonding?`, ['bonding', 'antibonding'])].join('\n')), [], '8.4 after: each closes with its own question');
  assert.deepEqual(run([figure('a'), choice('Which of the pair of reaction diagrams in the figure above is catalyzed?', ['(a)', '(b)']), figure('b'), choice('Which of the pair of reaction diagrams in the figure above is catalyzed?', ['(a)', '(b)'])].join('\n')), [], 'a figure between: each binds its own (12.7)');
  assert.deepEqual(run([choice(stem, ['σ', 'π']), `{{< selfcheck question="${stem}" >}}\nModel.\n{{< /selfcheck >}}\n`].join('\n')), [], 'a choice and its self-check share a stem by rule');
  assert.equal(run([choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral']), 'Body.\n', choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral'])].join('\n')).length, 1, 'no figure on the page: one ask twice');
  assert.equal(run([choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral']), figure('hydronium'), choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral'])].join('\n')).length, 1, '14.4: a figure between that neither stem names binds neither');
  const footer = '<small>Changes: the exercise adapted as 4 multiple-choice items, its potassium carbonate part repeating the first part of the salts Check Your Learning, as the source does.</small>\n';
  assert.deepEqual(run([choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral']), 'Body.\n', choice('Is K₂CO₃(aq) acidic, basic, or neutral?', ['acidic', 'basic', 'neutral']), footer].join('\n')), [], '14.4: a keyed exercise that repeats a Check Your Learning as the source does, which the footer says, stands');
});

// Re-review of 17.3 (December 3, 2026): its last choice asked spontaneity
// twice, the source's yes-or-no question and then the closing; three choices
// of 16.4 did the same.
test('question-asked-twice: a closing that repeats the question before it, with nothing asked between', async () => {
  const { questionAskedTwice } = await import('./chemistry-ch17.mjs');
  assert.ok(CH17_LINTS['question-asked-twice']);
  assert.ok(CH17_LINTS_ON.includes('question-asked-twice'));
  const choice = (question, options) => `{{< multiplechoice question="${question}" answer="${options[0]}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  const run = (question) => { const text = choice(question, ['spontaneous', 'nonspontaneous']); return questionAskedTwice(text, itemsOf(text), CHEM); };
  const table = '(Standard reduction potentials are in the table of selected standard reduction potentials above.)';
  const cadmium = 'Determine the cell reaction and standard cell potential at 25 °C for a cell made from a cadmium electrode and an aluminum electrode.';
  // 17.3 before: a parenthesis between.
  const hits = run(`${cadmium} Is the reaction spontaneous at standard conditions? ${table} Is the reaction spontaneous or nonspontaneous at standard conditions?`);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /asks one question twice/);
  // 16.4 before: an equation between, word for word; and a parenthesis after a second question.
  assert.equal(run('Calculate the free energy change at 875 °C. Is the reaction spontaneous under these conditions? $\\ce{2NH3(g) -> 3H2(g) + N2(g)}$. Is the reaction spontaneous under these conditions?').length, 1);
  assert.equal(run('What is the equilibrium constant for this reaction? Is the reaction endothermic or exothermic? (Standard enthalpies of formation are in [Appendix G](/a/b/).) Is the reaction endothermic or exothermic?').length, 1);
  // After: the source's sentence left out.
  assert.deepEqual(run(`${cadmium} ${table} Is the reaction spontaneous or nonspontaneous at standard conditions?`), []);
  // 17.4's first Check Your Learning (gate run): a parenthesis of two sentences between is still only a parenthesis.
  const tin = 'What is the standard free energy change and the equilibrium constant for the following reaction at room temperature?';
  const tinTail = '$\\ce{Sn(s) + 2Cu^2+(aq) <=> Sn^2+(aq) + 2Cu+(aq)}$. (Take room temperature as 25 °C. Standard reduction potentials are in [Appendix L](/a/b/).) Is the reaction spontaneous or nonspontaneous under standard conditions?';
  assert.equal(run(`${tin} Is the reaction spontaneous? ${tinTail}`).length, 1, '17.4: two-sentence parenthesis');
  assert.deepEqual(run(`${tin} ${tinTail}`), [], '17.4 after');
  // The siblings: one question after "note whether".
  assert.deepEqual(run(`Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\\ce{Mg(s) + Ni^2+(aq) -> Mg^2+(aq) + Ni(s)}$. ${table} Is the reaction spontaneous or nonspontaneous under standard state conditions?`), []);
  // A closing that says which of several asks the item keys repeats nothing.
  assert.deepEqual(run('A reaction has $\\Delta H^\\circ$ = 100 kJ/mol. Is the reaction spontaneous at room temperature? If not, under what temperature conditions will it become spontaneous? At room temperature, is the reaction spontaneous or nonspontaneous?'), [], '16.4: another question between');
  assert.deepEqual(run('Write the expression for the equilibrium constant. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer. Is $K_c$ > 1, < 1, or ≈ 1?'), [], '13.2: the self-check’s ask between');
  assert.deepEqual(run('What is the effect on the amount of CaHPO₄ that dissolves and the concentrations of Ca²⁺ and HPO₄²⁻ when the following is added to a mixture of solid CaHPO₄ and water at equilibrium? CaCl₂. What is the effect on the amount of CaHPO₄ that dissolves?'), [], '15.3: the closing is narrower than the question it picks from');
  assert.deepEqual(run('Which base, CH₃NH₂ or (CH₃)₂NH, is the stronger base? Which conjugate acid, (CH₃)₂NH₂⁺ or CH₃NH₃⁺, is the stronger acid? (The ionization constants of weak bases are in Appendix I.) Which conjugate acid is the stronger acid?'), [], '14.3: narrower');
  assert.deepEqual(run('How many orbitals of type (x) are found in a shell with $n$ = 2? How many of type (y)? How many of type (z)?'), [], '6.3: three questions');
  // The lint runs from lintLeaks on a Chemistry page.
  const page = `---\ntitle: T\n---\n\n## Practice\n\n${choice(`${cadmium} Is the reaction spontaneous at standard conditions? ${table} Is the reaction spontaneous or nonspontaneous at standard conditions?`, ['spontaneous', 'nonspontaneous'])}`;
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /asks one question twice/.test(e)).length, 1, 'lintLeaks runs it');
});

test('figure-below-resolves: a body sentence that points at a figure below has one after it (17.6\'s rust passage); on', () => {
  const run = CH17_LINTS['figure-below-resolves'];
  assert.ok(run, 'the lint exists');
  const sentence = 'Rust formation involves the creation of a galvanic cell at an iron surface, as illustrated in the figure below. The relevant redox reactions are described by the following equations:\n\n';
  const figure = '{{< mediafigure src="chemistry/CNX_Chem_17_06_Rust" kind="diagram" alt="A painted iron bar." >}}\nCorrosion can occur.\n{{< /mediafigure >}}\n';
  assert.equal(run(`${sentence}${figure}`, []).length, 0, 'the figure follows');
  assert.equal(run(sentence, []).length, 1, 'no figure after the sentence');
  assert.equal(run(`${figure}\n${sentence}`, []).length, 1, 'the only figure is above it');
  assert.equal(run(`Some text.\n\n## Practice\n\n{{< fillin question="Shown in the figure below." answer="1" >}}\n`, []).length, 0, 'an item\'s stem is the ledger\'s, not this lint\'s');
  assert.ok(CH17_LINTS_ON.includes('figure-below-resolves'));
});

// Readings of 17.5–17.7 (December 4, 2026): 17.6's rust display printed
// E°(Fe²⁺/Fe) = −0.44 V, Appendix L's −0.447 cut short, and the table lint
// read only tables.
test('section-potential-agrees-with-appendix reads a body display whose subscript names a couple (17.6)', async () => {
  const { sectionPotentialAgreesWithAppendix } = await import('./chemistry-ch17.mjs');
  const appendix = '| Half-Reaction | $E^\\circ$ (V) |\n|---|---|\n| $\\ce{Fe^2+ + 2e^- -> Fe}$ | −0.447 |\n| $\\ce{Fe(OH)2 + 2e^- -> Fe + 2OH^-}$ | −0.88 |\n| $\\ce{O2 + 2H2O + 4e^- -> 4OH^-}$ | +0.401 |\n| $\\ce{O2 + 4H^+ + 4e^- -> 2H2O}$ | +1.229 |\n| $\\ce{Co^2+ + 2e^- -> Co}$ | −0.28 |\n';
  const run = (tex) => sectionPotentialAgreesWithAppendix(`Body.\n\n$$\\begin{aligned} &\\ce{Fe(s) -> Fe^2+(aq) + 2e-} \\\\ &${tex} \\end{aligned}$$\n`, [], 'content/physical-sciences/chemistry/17-electrochemistry/06-corrosion.md', { appendix });
  const hits = run('E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.44\\ \\text{V}');
  assert.equal(hits.length, 1, '17.6 before: −0.44 for −0.447');
  assert.match(hits[0].message, /0\.44 V.*Appendix L prints [−-]0\.447/);
  assert.deepEqual(run('E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.447\\ \\text{V}'), [], 'the appendix value');
  assert.deepEqual(run('E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.4470\\ \\text{V}'), [], 'more figures, the same value');
  assert.equal(run('E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.448\\ \\text{V}').length, 1, 'another value');
  assert.deepEqual(run('E^\\circ_{\\ce{O2}/\\ce{H2O}} = +1.229\\ \\text{V}'), [], 'O₂/H₂O: the acid row, H⁺ a spectator; the OH⁻ row is not this couple');
  assert.equal(run('E^\\circ_{\\ce{O2}/\\ce{H2O}} = +1.23\\ \\text{V}').length, 1, 'O₂/H₂O cut short');
  assert.deepEqual(run('E^\\circ_{\\ce{Co^2+}/\\ce{Co}} = -0.28\\ \\text{V}'), [], '17.4\'s cobalt: the appendix prints two decimals');
  assert.deepEqual(run('E^\\circ_{\\ce{Zn^2+}/\\ce{Zn}} = -0.76\\ \\text{V}'), [], 'no row for the couple: no hit');
  assert.deepEqual(run('E^\\circ_\\text{cell} = +1.676\\ \\text{V}'), [], 'a cell potential names no couple');
  assert.deepEqual(sectionPotentialAgreesWithAppendix('## Practice\n\n{{< fillin question="Given $E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.44\\ \\text{V}$, find it." answer="1" >}}\n', [], 'x.md', { appendix }), [], 'an item\'s stem is not the body');
});

test('body-equation-balances reads an equation set across the cells of an array (18.4)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const bad = 'Text:\n\n$$\\begin{array}{llll} \\ce{S(s)} + & \\ce{O2(g)} & \\ce{->} & \\ce{2SO2(s)} \\\\ 0 & 0 & & +4\\quad -2 \\end{array}$$\n';
  const good = bad.replace('2SO2(s)', 'SO2(g)');
  const ions = 'Text:\n\n$$\\begin{array}{llll} \\ce{Cl2(g)} + & \\ce{2I-(aq)} & \\ce{->} & \\ce{I2(s) + 2Cl-(aq)} \\\\ 0 & & & 0 \\end{array}$$\n';
  assert.equal(bodyEquationBalances(bad).length, 1);
  assert.match(bodyEquationBalances(bad)[0].message, /array/);
  assert.equal(bodyEquationBalances(good).length, 0);
  assert.equal(bodyEquationBalances(ions).length, 0);
});

// 19.1's example "Activity of the Transition Metals" prints each half-reaction
// with its value beside it — "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⟶ 2Cr³⁺ + 7H₂O +1.33 V",
// where Appendix L prints the couple with H₃O⁺ and 21H₂O at +1.232 V
// (December 10, 2026): the display is read against the appendix row, H⁺
// read as H₃O⁺ with the water re-counted.
test('half-reaction-display-agrees-with-appendix reads a half-reaction with its value beside it (19.1)', async () => {
  const { halfReactionDisplayAgreesWithAppendix, CH17_LINTS } = await import('./chemistry-ch17.mjs');
  assert.ok(CH17_LINTS['half-reaction-display-agrees-with-appendix']);
  assert.ok(CH17_LINTS_ON.includes('half-reaction-display-agrees-with-appendix'), 'on: 0 hits on the book, December 10, 2026');
  const file = 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md';
  const run = (tex) => halfReactionDisplayAgreesWithAppendix(`Body.\n\n$$\\begin{aligned} ${tex} \\end{aligned}$$\n`, [], file);
  const CR = '\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}';
  const MN = '\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}';
  const hits = run(`&${CR} &&+1.33\\ \\text{V}`);
  assert.equal(hits.length, 1, 'the source\'s +1.33 for dichromate');
  assert.match(hits[0].message, /\+1\.33 V.*Appendix L prints \+1\.232/);
  assert.deepEqual(run(`&${CR} &&+1.232\\ \\text{V}`), [], 'the appendix value');
  assert.deepEqual(run(`${CR} \\qquad E^\\circ = +1.232\\ \\text{V}`), [], 'written with E° =');
  assert.equal(run(`${CR} \\qquad E^\\circ = +1.33\\ \\text{V}`).length, 1, 'written with E° =, the source value');
  assert.deepEqual(run(`&${MN} &&+1.51\\ \\text{V}`), [], 'permanganate +1.51: the appendix +1.507 at two decimals');
  assert.equal(run(`&${MN} &&+1.50\\ \\text{V}`).length, 1, 'permanganate at another value');
  assert.deepEqual(run('&\\ce{TiO2 + 4H+ + 2e- -> Ti^2+ + 2H2O} &&-0.50\\ \\text{V}'), [], 'a couple the appendix prints no row for is not read');
  assert.deepEqual(run(`&${CR} \\\\ &E^\\circ_\\text{cell} = +1.33\\ \\text{V}`), [], 'a value on the next row is not the display\'s');
  assert.deepEqual(halfReactionDisplayAgreesWithAppendix(`## Practice\n\n{{< fillin question="Given $${CR}\\ +1.33\\ \\text{V}$, find it." answer="1" >}}\n`, [], file), [], 'an item\'s stem is not the body');
});

test('body-equation-balances balances a nuclear display by mass numbers and atomic numbers (21.2)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const page = (ce) => `Text:\n\n- It decays, emitting α particles:\n  $$\\ce{${ce}}$$\n`;
  for (const good of ['^{212}_{84}Po -> ^{208}_{82}Pb + ^{4}_{2}He', '^{14}_{7}N + ^{4}_{2}He -> ^{17}_{8}O + ^{1}_{1}H', '^{9}_{4}Be + ^{4}_{2}He -> ^{12}_{6}C + ^{1}_{0}n', '^{239}_{94}Pu + 15^{1}_{0}n -> ^{254}_{100}Fm + 6^{0}_{-1}e']) {
    assert.deepEqual(bodyEquationBalances(page(good)), [], good);
  }
  for (const bad of ['^{212}_{84}Po -> ^{208}_{82}Pb + ^{4}_{2}He + ^{1}_{0}n', '^{14}_{7}N + ^{4}_{2}He -> ^{17}_{8}O + ^{1}_{0}n', '^{14}_{7}C + ^{1}_{0}n -> ^{14}_{6}C + ^{1}_{1}H']) {
    const hits = bodyEquationBalances(page(bad));
    assert.equal(hits.length, 1, bad);
    assert.match(hits[0].message, /mass numbers and atomic numbers/);
  }
  // A chemical display keeps its atom balance.
  assert.equal(bodyEquationBalances(page('2H2 + O2 -> H2O')).length, 1);
  // An excited nucleus's asterisk (21.3's cobalt-60 display) is read: it balances as its ground state.
  assert.deepEqual(bodyEquationBalances(page('^{60}_{27}Co^* -> ^{0}_{0}\\gamma + ^{60}_{27}Co')), []);
  assert.equal(bodyEquationBalances(page('^{60}_{27}Co^* -> ^{0}_{0}\\gamma + ^{60}_{28}Ni')).length, 1);
});

test('body-equation-balances reads a nuclear chain step by step, a labeled arrow\'s particle among its products (21.4)', async () => {
  const { bodyEquationBalances, nuclearBalance } = await import('./chemistry-ch17.mjs');
  const page = (ce) => `Text:\n\nThese processes are summarized in the equation:\n\n$$\\ce{${ce}}$$\n`;
  // The source's summary of plutonium's making: three steps, two labeled β⁻.
  assert.deepEqual(bodyEquationBalances(page('^{238}_{92}U + ^{1}_{0}n -> ^{239}_{92}U ->[\\beta^{-}] ^{239}_{93}Np ->[\\beta^{-}] ^{239}_{94}Pu')), []);
  assert.deepEqual(nuclearBalance('^{238}_{92}U + ^{1}_{0}n -> ^{239}_{92}U ->[\\beta^{-}] ^{239}_{93}Np ->[\\beta^{-}] ^{239}_{94}Pu'), { read: true, balanced: true });
  // Unlabeled steps balance as they stand; an α label counts as ⁴₂He.
  assert.deepEqual(bodyEquationBalances(page('^{238}_{92}U ->[\\alpha] ^{234}_{90}Th')), []);
  assert.deepEqual(bodyEquationBalances(page('^{238}_{92}U -> ^{234}_{90}Th + ^{4}_{2}He -> ^{234}_{90}Th + ^{4}_{2}He')), []);
  // An unbalanced step: the first step's product carries the wrong mass number.
  const unbalanced = bodyEquationBalances(page('^{238}_{92}U + ^{1}_{0}n -> ^{240}_{92}U ->[\\beta^{-}] ^{239}_{93}Np ->[\\beta^{-}] ^{239}_{94}Pu'));
  assert.equal(unbalanced.length, 1);
  assert.match(unbalanced[0].message, /mass numbers and atomic numbers/);
  // A labeled step whose label does not balance it: β⁺ over a step that emits β⁻.
  assert.equal(bodyEquationBalances(page('^{238}_{92}U + ^{1}_{0}n -> ^{239}_{92}U ->[\\beta^{+}] ^{239}_{93}Np ->[\\beta^{-}] ^{239}_{94}Pu')).length, 1);
  // A label that is no particle leaves the step to balance as it stands.
  assert.equal(bodyEquationBalances(page('^{239}_{92}U ->[\\text{23.5 min}] ^{239}_{93}Np')).length, 1);
  // A labeled step with the particle also printed as a product counts it twice: unbalanced.
  assert.equal(bodyEquationBalances(page('^{239}_{92}U ->[\\beta^{-}] ^{239}_{93}Np + ^{0}_{-1}e')).length, 1);
});

test('body-equation-balances joins a nuclear reaction split after its arrow into two inline spans (21.3\'s PET reaction)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const page = (spans) => `Text:\n\nIt is made in a cyclotron by ${spans} and used at once.\n`;
  assert.deepEqual(bodyEquationBalances(page('$\\ce{^{18}_{8}O + ^{1}_{1}p ->}$ $\\ce{^{18}_{9}F + ^{1}_{0}n}$')), []);
  const bad = bodyEquationBalances(page('$\\ce{^{18}_{8}O + ^{1}_{1}p ->}$ $\\ce{^{18}_{9}F + ^{1}_{1}p}$'));
  assert.equal(bad.length, 1);
  assert.match(bad[0].message, /split after its arrow/);
  // Words between the spans: not one equation, the first read alone (unbalanced).
  assert.equal(bodyEquationBalances(page('$\\ce{^{18}_{8}O + ^{1}_{1}p ->}$ then $\\ce{^{18}_{9}F + ^{1}_{0}n}$')).length, 1);
  // A chemical split stays unread, as before.
  assert.deepEqual(bodyEquationBalances(page('$\\ce{CH4 + 2O2 ->}$ $\\ce{CO2 + 3H2O}$')), []);
});

test('body-equation-balances reads a nuclear row aligned at its arrow (`&->`, the Notation table) (21.4)', async () => {
  const { bodyEquationBalances } = await import('./chemistry-ch17.mjs');
  const page = (rows) => `Text:\n\nThe nuclear reactions are:\n\n$$\n\\begin{aligned}\n${rows}\n\\end{aligned}\n$$\n`;
  assert.deepEqual(bodyEquationBalances(page('\\ce{^{238}_{92}U + ^{1}_{0}n &-> ^{239}_{92}U} \\\\\n\\ce{^{239}_{92}U &-> ^{239}_{93}Np + ^{0}_{-1}e} &&\\text{half-life} = 23.5\\ \\text{min} \\\\\n\\ce{^{239}_{93}Np &-> ^{239}_{94}Pu + ^{0}_{-1}e} &&\\text{half-life} = 2.36\\ \\text{days}')), []);
  assert.equal(bodyEquationBalances(page('\\ce{^{239}_{92}U &-> ^{239}_{93}Np + ^{0}_{+1}e}')).length, 1);
});

test('body-equation-balances reads a chemical row aligned at its arrow, a half-reaction step for what its step balances (4.2, 17.1, 13.2)', async () => {
  const { bodyEquationBalances, alignedChemicalRows, balancingStage, stageHolds } = await import('./chemistry-ch17.mjs');
  const display = (fe, cr) => `   $$\\begin{aligned} \\ce{${fe}} \\\\ \\ce{${cr}} \\end{aligned}$$`;
  // 4.2's acidic example as the page prints it: five steps, then the sum.
  const steps = [
    ['Write the two half-reactions.', 'Fe^2+ &-> Fe^3+', 'Cr2O7^2- &-> Cr^3+'],
    ['Balance all elements except oxygen and hydrogen.', 'Fe^2+ &-> Fe^3+', 'Cr2O7^2- &-> 2Cr^3+'],
    ['Balance oxygen atoms by adding H₂O molecules.', 'Fe^2+ &-> Fe^3+', 'Cr2O7^2- &-> 2Cr^3+ + 7H2O'],
    ['Balance hydrogen atoms by adding H⁺ ions.', 'Fe^2+ &-> Fe^3+', 'Cr2O7^2- + 14H+ &-> 2Cr^3+ + 7H2O'],
    ['Balance charge by adding electrons.', 'Fe^2+ &-> Fe^3+ + e-', 'Cr2O7^2- + 14H+ + 6e- &-> 2Cr^3+ + 7H2O'],
  ];
  const sum = '7. *Add the balanced half-reactions.*\n\n   $$\\begin{aligned} \\ce{6Fe^2+ + Cr2O7^2- + 6e- + 14H+ &-> 6Fe^3+ + 6e-} \\\\ &\\quad \\ce{{} + 2Cr^3+ + 7H2O} \\end{aligned}$$\n';
  const page = (list, tail = sum) => `**Example.** *Balancing.* Text.\n\n**Solution.**\n\n${list.map(([step, fe, cr], i) => `${i + 1}. *${step}* More words.\n\n${display(fe, cr)}\n`).join('\n')}\n${tail}\n## Key Concepts\n`;
  assert.deepEqual(bodyEquationBalances(page(steps)), [], 'every step holds its stage; the charge step and the sum balance whole');
  // The last row of the sequence, the charge step's, is read whole: one electron short.
  const shortE = steps.map((s, i) => (i === 4 ? [s[0], s[1], 'Cr2O7^2- + 14H+ + 5e- &-> 2Cr^3+ + 7H2O'] : s));
  const hits = bodyEquationBalances(page(shortE));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /aligned display, does not balance in atoms and charge/);
  // A step that contradicts its stage: oxygen unbalanced under the oxygen step.
  const badO = steps.map((s, i) => (i === 2 ? [s[0], s[1], 'Cr2O7^2- &-> 2Cr^3+ + 6H2O'] : s));
  assert.match(bodyEquationBalances(page(badO))[0].message, /under a step that balances every element but H/);
  // A step whose element other than H and O is off: Cr under step 2.
  const badCr = steps.map((s, i) => (i === 1 ? [s[0], s[1], 'Cr2O7^2- &-> Cr^3+'] : s));
  assert.equal(bodyEquationBalances(page(badCr)).length, 1);
  // A sequence that ends before its charge step: its last display is read whole.
  assert.equal(bodyEquationBalances(page(steps.slice(0, 4), '')).length, 2, 'Fe and Cr rows of step 4, charge unbalanced, and nothing after');
  // The summed equation is read whole, its continuation row joined: drop the water and it fires.
  assert.equal(bodyEquationBalances(page(steps, sum.replace(' + 7H2O}', '}'))).length, 1);
  // The stage is read from the step's instruction, not later words.
  assert.equal(balancingStage('5. *Balance charge by adding electrons.* The H atoms by adding H⁺ were balanced before.'), null);
  assert.equal(balancingStage('1. *Write skeletal equations for the oxidation and reduction half-reactions.*').stage, 'the skeleton');
  assert.equal(balancingStage('3. *Balance each half-reaction for O by adding H₂O.*').stage, 'every element but H');
  assert.equal(balancingStage('4. *Balance each half-reaction for H by adding H⁺.*').stage, 'every atom');
  assert.equal(stageHolds('HNO3(aq) -> NO(g) + 2H2O(l)', ['H', 'charge']), true);
  assert.equal(stageHolds('3H+(aq) + HNO3(aq) -> NO(g) + 2H2O(l)', ['charge']), true);
  // 17.1's labeled rows and continuation: `& & &\quad \ce{{} + 3e-}` joins the oxidation row.
  assert.deepEqual(alignedChemicalRows('\\begin{aligned} &\\text{oxidation:} & \\ce{H2O(l) + Cr(OH)3(s) &-> CrO4^2-(aq) + 5H+(aq)} \\\\ & & &\\quad \\ce{{} + 3e-} \\\\[6pt] &\\text{reduction:} & \\ce{3e- + 4H+(aq) + MnO4-(aq) &-> MnO2(s) + 2H2O(l)} \\end{aligned}'),
    ['H2O(l) + Cr(OH)3(s) -> CrO4^2-(aq) + 5H+(aq) + 3e-', '3e- + 4H+(aq) + MnO4-(aq) -> MnO2(s) + 2H2O(l)']);
  // Rows with no step above are read whole (13.2's equilibria beside their Kc; 4.1's dissociations).
  const plain = (rows) => `Text:\n\n$$\n\\begin{aligned}\n${rows}\n\\end{aligned}\n$$\n`;
  assert.deepEqual(bodyEquationBalances(plain('\\ce{N2(g) + 3H2(g) &<=> 2NH3(g)} && K_c = \\frac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3} \\\\[6pt]\n\\ce{CaCl2(aq) &-> Ca^2+(aq) + 2Cl-(aq)}')), []);
  assert.equal(bodyEquationBalances(plain('\\ce{N2(g) + 3H2(g) &<=> NH3(g)} && K_c = 1')).length, 1);
  // A row of `\ce` groups aligned at `&\ce{<=>}` is the one equation it prints; a row with \cancel is not read.
  assert.deepEqual(bodyEquationBalances(plain('\\ce{2NH3(g) + 3I2(g)} &\\ce{<=>} \\ce{N2(g) + 6HI(g)}')), []);
  assert.equal(bodyEquationBalances(plain('\\ce{2NH3(g) + 3I2(g)} &\\ce{<=>} \\ce{N2(g) + 3HI(g)}')).length, 1);
  assert.deepEqual(bodyEquationBalances(plain('\\ce{2NH3(g)} + \\cancel{\\ce{3H2(g)}} &\\ce{<=>} \\ce{N2(g)}')), []);
});
