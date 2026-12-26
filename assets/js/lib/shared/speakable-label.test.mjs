/**
 * Run with:  node --test assets/js/lib/shared/speakable-label.test.mjs
 *
 * The accessible name of a fill-in field and of a multiple-choice option is
 * built here. The serializer is MathLive's in the browser; these tests hand
 * in a stand-in that marks what it was given, so they show exactly which
 * text reached it — and that a `\ce{…}` group never does.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { plainMathText, speakableMathText, splitChemistry } from './speakable-label.mjs';

const spoken = (latex) => `<${latex.trim()}>`;
const chemistry = (latex) => splitChemistry(latex).filter((piece) => piece.chemistry).map((piece) => piece.text);

test('a \\ce formula is spelled in the Unicode a prose formula uses', async (t) => {
  const rows = [
    ['\\ce{H2O}', 'H₂O'],
    ['\\ce{CoCl2}', 'CoCl₂'],
    ['\\ce{C6H12O6}', 'C₆H₁₂O₆'],
    ['\\ce{Ca3(PO4)2}', 'Ca₃(PO₄)₂'],
    ['\\ce{[Cu(NH3)4]^2+}', '[Cu(NH₃)₄]²⁺'],
    ['\\ce{SO4^2-}', 'SO₄²⁻'],
    ['\\ce{SO4^{2-}}', 'SO₄²⁻'],
    ['\\ce{Fe^3+}', 'Fe³⁺'],
    ['\\ce{H3O+}', 'H₃O⁺'],
    ['\\ce{Cl-}', 'Cl⁻'],
    ['\\ce{CuSO4*5H2O}', 'CuSO₄·5H₂O'],
    ['\\ce{^{14}_{6}C}', '¹⁴₆C'],
    ['\\ce{^{14}C}', '¹⁴C'],
    ['\\ce{CH3-CH3}', 'CH₃-CH₃'],     // a bond is not a charge
  ];
  for (const [latex, text] of rows) {
    await t.test(latex, () => assert.deepEqual(chemistry(latex), [text]));
  }
});

test('a \\ce reaction keeps its coefficients, states, charges, and arrow', async (t) => {
  const rows = [
    ['\\ce{2H2(g) + O2(g) -> 2H2O(l)}', '2H₂(g) + O₂(g) → 2H₂O(l)'],
    ['\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)'],
    ['\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)}', 'CaCO₃(s) → (Δ) CaO(s) + CO₂(g)'],
    ['\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}', 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)'],
    ['\\ce{MnO4-(aq) + 8H+(aq) + 5e- -> Mn^2+(aq) + 4H2O(l)}', 'MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻ → Mn²⁺(aq) + 4H₂O(l)'],
    ['\\ce{CO2(g) -> CO(g) + 1/2 O2(g)}', 'CO₂(g) → CO(g) + 1/2 O₂(g)'],
    ['\\ce{^{238}_{92}U -> ^{234}_{90}Th + ^{4}_{2}He}', '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He'],
    ['\\ce{CCl4 + 2HF -> CF2Cl2 + 2HCl}', 'CCl₄ + 2HF → CF₂Cl₂ + 2HCl'],
  ];
  for (const [latex, text] of rows) {
    await t.test(latex, () => assert.deepEqual(chemistry(latex), [text]));
  }
});

test('splitChemistry hands the serializer only what is not chemistry', () => {
  assert.deepEqual(splitChemistry('\\tfrac{1}{2}'), [{ chemistry: false, text: '\\tfrac{1}{2}' }]);
  assert.deepEqual(splitChemistry('\\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \\qquad \\Delta H = -92.2\\ \\text{kJ}'), [
    { chemistry: true, text: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)' },
    { chemistry: false, text: ' \\qquad \\Delta H = -92.2\\ \\text{kJ}' },
  ]);
  assert.deepEqual(splitChemistry('1\\ \\text{mol}\\ \\ce{H2O}'), [
    { chemistry: false, text: '1\\ \\text{mol}\\ ' },
    { chemistry: true, text: 'H₂O' },
  ]);
  // An unclosed group is left for the serializer rather than guessed at.
  assert.deepEqual(splitChemistry('\\ce{H2O'), [{ chemistry: false, text: '\\ce{H2O' }]);
});

test('speakableMathText names a compound the serializer would have dropped', () => {
  // The Chemistry 2e 3.3 molarity stem: MathLive returned '' for the formula,
  // so the field was named "…of 6.52g of ( 128.9g/mol ) dissolved…".
  assert.equal(
    speakableMathText('Calculate the molarity of $6.52\\ \\text{g}$ of $\\ce{CoCl2}$ dissolved in water.', spoken),
    'Calculate the molarity of <6.52\\ \\text{g}> of CoCl₂ dissolved in water.',
  );
  assert.equal(speakableMathText('$\\ce{SO4^2-}$', spoken), 'SO₄²⁻');
  assert.equal(
    speakableMathText('What mass of $\\ce{CF2Cl2}$ forms by $\\ce{CCl4 + 2HF -> CF2Cl2 + 2HCl}$?', spoken),
    'What mass of CF₂Cl₂ forms by CCl₄ + 2HF → CF₂Cl₂ + 2HCl ?',
  );
  // Math with no chemistry in it is untouched, money included.
  assert.equal(speakableMathText('Simplify $\\tfrac{3}{4}$ for \\$5', spoken), 'Simplify <\\tfrac{3}{4}> for $5');
  assert.equal(plainMathText('Simplify $\\tfrac{3}{4}$ for \\$5'), 'Simplify \\tfrac{3}{4} for $5');
});

test('a linked stem is spoken as its words, never as brackets and a path', () => {
  // docs/subjects/chemistry.md, page skeleton rule 9: a stem that sends the
  // learner to an appendix links it. The page renders the link; the field's
  // accessible name is built from the raw prompt.
  const stem = 'Using the [periodic table](/physical-sciences/chemistry/appendices/a-the-periodic-table/), give the number of protons in an atom of tin.';
  const heard = 'Using the periodic table, give the number of protons in an atom of tin.';
  assert.equal(plainMathText(stem), heard);
  assert.equal(speakableMathText(stem, spoken), heard);
  assert.equal(plainMathText('Visit this [density simulation](http://openstax.org/l/16phetmasvolden) and weigh the block.'), 'Visit this density simulation and weigh the block.');
  // Math is untouched: brackets before a parenthesis are not a link without a destination.
  assert.equal(plainMathText('Evaluate $[2, 5](x)$ and $f[x](3)$.'), 'Evaluate [2, 5](x) and f[x](3).');
  assert.equal(speakableMathText('Find $\\ce{[Co(NH3)6]^3+}$ in [Appendix K](/physical-sciences/chemistry/appendices/k-formation-constants-for-complex-ions/).', spoken),
    speakableMathText('Find $\\ce{[Co(NH3)6]^3+}$ in Appendix K.', spoken));
});

test('Markdown emphasis in a stem is spoken as its words, never as asterisks', async () => {
  // Chemistry 2e 3.3: the molar unit is italic in prose, "0.30 *M* glucose",
  // and the fill-in's accessible name was built from the raw prompt.
  const { unemphasized } = await import('./speakable-label.mjs');
  const stem = 'What volume of a 1.50-*M* KBr solution contains 66.0 g KBr? A **bold** word and 5.3 m*M*.';
  assert.equal(plainMathText(stem), 'What volume of a 1.50-M KBr solution contains 66.0 g KBr? A bold word and 5.3 mM.');
  assert.equal(speakableMathText(stem, (latex) => latex), plainMathText(stem));
  // A multiplication sign between spaced numbers is not emphasis, and a
  // star inside a math span is the engine's to read.
  assert.equal(unemphasized('Compute 3 * 4 * 5.'), 'Compute 3 * 4 * 5.');
  assert.equal(plainMathText('Find $a*b*c$ when *a* is 2.'), 'Find a*b*c when a is 2.');
  // A blank's underscores are untouched.
  assert.equal(unemphasized('an ________ property'), 'an ________ property');
  assert.equal(unemphasized('a 1.0-*M* solution \\[Ni(NH₃)₆](NO₃)₂'), 'a 1.0-M solution [Ni(NH₃)₆](NO₃)₂', 'a Markdown-escaped bracket is spoken without its backslash');
});

test('a \\ce inside a fraction reaches the serializer in place, so the fraction is read whole', async (t) => {
  // Chemistry 12.1's rate relations. Cutting the formula out of the \frac
  // handed MathLive `\frac{\Delta[` and `]}{\Delta t}`, and the key was
  // named "minus one fifth the fraction Delta [ over placeholder . End
  // fraction. Br⁻ ] Delta 'T' …". Now the whole construct is one piece, its
  // formula spelled as text in the Unicode a prose formula uses.
  await t.test('the bromide–bromate key', () => {
    const option = '$-\\frac{1}{5}\\frac{\\Delta[\\ce{Br-}]}{\\Delta t} = -\\frac{\\Delta[\\ce{BrO3-}]}{\\Delta t} = -\\frac{1}{6}\\frac{\\Delta[\\ce{H+}]}{\\Delta t} = \\frac{1}{3}\\frac{\\Delta[\\ce{Br2}]}{\\Delta t} = \\frac{1}{3}\\frac{\\Delta[\\ce{H2O}]}{\\Delta t}$';
    assert.equal(speakableMathText(option, spoken),
      '<-\\frac{1}{5}\\frac{\\Delta[\\text{Br⁻}]}{\\Delta t} = -\\frac{\\Delta[\\text{BrO₃⁻}]}{\\Delta t} = -\\frac{1}{6}\\frac{\\Delta[\\text{H⁺}]}{\\Delta t} = \\frac{1}{3}\\frac{\\Delta[\\text{Br₂}]}{\\Delta t} = \\frac{1}{3}\\frac{\\Delta[\\text{H₂O}]}{\\Delta t}>');
    assert.deepEqual(chemistry(option.slice(1, -1)), []);
  });
  await t.test('one concentration change', () => {
    assert.deepEqual(splitChemistry('\\frac{\\Delta[\\ce{H2O2}]}{\\Delta t}'), [
      { chemistry: false, text: '\\frac{\\Delta[\\text{H₂O₂}]}{\\Delta t}' },
    ]);
    assert.equal(speakableMathText('$\\frac{\\Delta[\\ce{H2O2}]}{\\Delta t}$', spoken), '<\\frac{\\Delta[\\text{H₂O₂}]}{\\Delta t}>');
  });
  await t.test('inside \\left … \\right and an environment too', () => {
    assert.deepEqual(splitChemistry('\\left[\\ce{H+}\\right] = 0.1'), [{ chemistry: false, text: '\\left[\\text{H⁺}\\right] = 0.1' }]);
    assert.deepEqual(splitChemistry('\\begin{aligned}\\ce{H2O}\\end{aligned}'), [{ chemistry: false, text: '\\begin{aligned}\\text{H₂O}\\end{aligned}' }]);
  });
  await t.test('a formula after a closed construct is still cut out', () => {
    assert.deepEqual(splitChemistry('\\frac{1}{2}\\ \\ce{O2}'), [
      { chemistry: false, text: '\\frac{1}{2}\\ ' },
      { chemistry: true, text: 'O₂' },
    ]);
  });
});

test('the book\'s other math options are named as before', () => {
  // Chemistry 8.1, 10.3, and 9.6: no chemistry in them, so the serializer
  // gets each span unchanged.
  assert.equal(speakableMathText('$\\sigma$ bond', spoken), '<\\sigma> bond');
  assert.equal(speakableMathText('$\\Delta H_\\text{vaporization}$', spoken), '<\\Delta H_\\text{vaporization}>');
  assert.equal(speakableMathText('$b$', spoken), '<b>');
});

test('a cell schematic is spelled with its bars, its molarity letter, and its decimal points', () => {
  const schematic = String.raw`Find the potential: $\ce{Cd(s) \mid\ Cd^2+(aq, 0.10\ \mathit{M}) \parallel\ Ni^2+(aq, 0.50\ \mathit{M}) \mid\ Ni(s)}$.`;
  const label = speakableMathText(schematic, (tex) => tex);
  assert.ok(!label.includes('\\'), label);
  assert.ok(label.includes('0.10 M'), label);
  assert.ok(label.includes('‖') && label.includes('|'), label);
  // A hydrate's dot is still raised.
  assert.ok(speakableMathText(String.raw`$\ce{CuSO4.5H2O}$`, (tex) => tex).includes('CuSO₄·5H₂O'));
});
