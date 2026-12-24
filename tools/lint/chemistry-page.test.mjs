import test from 'node:test';
import assert from 'node:assert/strict';
import { PAGE_LINTS, PAGE_LINTS_ON } from './chemistry-page.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const item = (kind, params, index = 0) => ({ kind, params, index });
const PAGE = 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md';

test('a part that closes a stem takes a period; a bare number to be rounded or counted takes none', () => {
  const punct = PAGE_LINTS['stem-unpunctuated'];
  for (const question of [
    'Does the following gas diffuse more slowly than oxygen? F₂',
    'Is the following concentration one of them? [H₃O⁺]',
    'Which stage does the following statement describe? “its conjugate base”',
    'What is the charge of the following ion: $\\ce{SO4^2-}$',
    'Is the following atom isoelectronic with Br⁺? Se²⁺',
    // A closing parenthesis is no period: a state symbol's, a parenthetical's.
    'Is the following reaction a redox reaction? H₂(g) + Cl₂(g) ⟶ 2HCl(g)',
    'Round the following to the indicated number of significant figures: 0.424 (to two significant figures)',
    // A number followed by more is no bare number.
    'Is the following solution acidic? 0.10 *M* HCl',
    'Does the following compound have a higher boiling point? 2-methylpropane',
    'How many orbitals are in the following subshell? 3d',
    'Is the following an isomer? 1 butene',
    'Which is larger? $K_c$',
    'Classify the following element: Na Sort the elements into metals and nonmetals.',
    // The part takes its period before the added sentence.
    'What is the geometry of the following molecule? CH₄ Enter the geometry.',
    'Convert 50 °F to °C and K. (two significant figures) Enter the temperature in kelvin.',
  ]) assert.equal(punct('', [item('multiplechoice', { question })]).length, 1, question);
  for (const question of [
    'Does the following gas diffuse more slowly than oxygen? F₂.',
    'Which stage does the following statement describe? “its conjugate base.”',
    'Enter the volume in liters.',
    'Why? (The underlined item is “Ni powder”.)',
    'What is the geometry of the following molecule? CH₄. Enter the geometry.',
    'Convert 50 °F to °C and K. (two significant figures). Enter the temperature in kelvin.',
    'Write the formula. (Standard enthalpies of formation are in Appendix G.) Enter the formula.',
    // 1.5: the bare number, quantity, or expression the part is.
    'Express the following number in exponential notation with correct significant figures: 704',
    'How many significant figures are contained in the following measurement? 53 cm',
    'How many significant figures are contained in the following measurement? $2.05 \\times 10^{8}$ m',
    'Round off the following number to two significant figures: $1.497 \\times 10^{-3}$',
    'Perform the calculation to the correct number of significant figures. $\\frac{28.0}{13.483}$',
    'Perform the calculation to the correct number of significant figures. $(5.63 \\times 10^{2}) \\times (7.4 \\times 10^{3})$',
  ]) assert.equal(punct('', [item('fillin', { question })]).length, 0, question);
  assert.equal(punct('', [item('selfcheck', { question: 'Explain why' })]).length, 0, 'a self-check has its own lint');
  assert.equal(punct('', [item('sortbins', {})]).length, 0, 'an item with no question');
});

test('a section page\'s description names its section, and its first figure is eager', () => {
  const description = PAGE_LINTS['description-ending'];
  const front = (text) => `---\ntitle: "9.4 Effusion and Diffusion of Gases"\ndescription: >-\n  ${text}\nweight: 4\n---\n\nBody.\n`;
  assert.equal(description(front('How gases mix — adapted from OpenStax Chemistry 2e,\n  Section 9.4.'), [], PAGE).length, 0, 'folded over two lines');
  assert.equal(description('---\ndescription: "How gases mix — adapted from OpenStax Chemistry 2e, Section 9.4."\n---\n', [], PAGE).length, 0, 'on one line, quoted');
  assert.equal(description(front('How gases mix — adapted from OpenStax Chemistry 2e, Section 9.3.'), [], PAGE).length, 1, 'another section\'s number');
  assert.equal(description(front('How gases mix.'), [], PAGE).length, 1);
  assert.equal(description('---\ntitle: "9.4 Effusion and Diffusion of Gases"\n---\n\nBody.\n', [], PAGE).length, 1, 'front matter with no description');
  assert.equal(description('## Practice\n\nA fragment.\n', [], PAGE).length, 0, 'no front matter: a fragment, not a page');
  assert.equal(description(front('How gases mix.'), [], 'content/physical-sciences/chemistry/knowledge-check-09-11.md').length, 0, 'a Knowledge Check is no section page');
  assert.equal(description(front('How gases mix.'), [], 'content/physical-sciences/chemistry/09-gases/_index.md').length, 0, 'nor a chapter landing');

  const eager = PAGE_LINTS['first-figure-not-eager'];
  const figure = (extra) => `{{< mediafigure src="chemistry/fig-9-27" alt="A diagram." ${extra}>}}`;
  assert.equal(eager(`Body.\n\n${figure('')}\n\n${figure('eager="true" ')}\n`, [], PAGE).length, 2, 'the first is lazy, the second eager: both are named');
  assert.equal(eager(`Body.\n\n${figure('eager="true" ')}\n\n${figure('')}\n`, [], PAGE).length, 0);
  assert.equal(eager(`Body.\n\n${figure('eager="true" ')}\n\n${figure('eager="true" ')}\n`, [], PAGE).length, 1, 'only the first is eager');
  assert.equal(eager('Body with no figure.\n', [], PAGE).length, 0);
  // A chapter landing is read too (chapter 19's landing opened with a lazy figure and nothing said so).
  const LANDING = 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/_index.md';
  assert.equal(eager(`Intro.\n\n${figure('')}\n`, [], LANDING).length, 1, 'a landing whose first figure is lazy');
  assert.equal(eager(`Intro.\n\n${figure('eager="true" ')}\n\n${figure('')}\n`, [], LANDING).length, 0, 'a landing as written');
  assert.equal(eager(`Intro.\n\n${figure('')}\n`, [], 'content/physical-sciences/chemistry/_index.md').length, 0, 'the book landing is no chapter landing');
  assert.deepEqual(PAGE_LINTS_ON, ['stem-unpunctuated', 'description-ending', 'first-figure-not-eager',
    'underlined-item-unnamed', 'choice-opens-with-blank', 'tilde-outside-math', 'strong-reactant-arrow', 'nuclide-closing', 'key-terms-form']);
});

test('Key terms is a list of `- **term** — definition.` entries, on both physical-sciences books', () => {
  const form = PAGE_LINTS['key-terms-form'];
  const page = (block) => `Body.\n\n## Key terms\n\n${block}\n## Practice\n\nA paragraph that is no entry.\n`;
  const sound = '- **scalar** — quantity with a magnitude only.\n- **$\\pi^*$ orbital** — (also, pi star) orbital\n  over two lines.\n\n*Source note:* the source words this otherwise.\n';
  assert.deepEqual(form(page(sound)), []);
  assert.deepEqual(form('A page with no such section.\n'), []);
  assert.deepEqual(form('## Key terms\n\n- **scalar** — a quantity.\n\n---\n\n<small>This section…</small>\n'), [], 'the footer is no entry');
  for (const [name, block] of [
    ['a definition list', '**scalar**\n: quantity with a magnitude only\n'],
    ['a table', '| Term | Definition |\n|---|---|\n| scalar | a quantity |\n'],
    ['a prose paragraph', 'A **scalar** — so called — is a quantity.\n'],
    ['an entry with no bold term', '- scalar — a quantity.\n'],
    ['an entry with a colon for its dash', '- **scalar**: a quantity.\n'],
    ['an entry with no definition', '- **scalar** —\n'],
    ['one stray block after sound entries', '- **scalar** — a quantity.\n\n**vector**\n: a quantity\n'],
    ['nothing', ''],
  ]) {
    assert.equal(form(page(block)).length, 1, name);
    for (const book of ['chemistry/09-gases/04-x.md', 'physics-1/02-vectors/01-x.md']) {
      assert.equal(lintLeaks(page(block), `content/physical-sciences/${book}`).errors.filter((error) => /one `- \*\*term\*\* — definition\.` per term/.test(error)).length, 1, `${name}, ${book}`);
    }
  }
  assert.equal(lintLeaks(page('**scalar**\n: a quantity\n'), 'content/math/precalculus/01-functions/01-x.md').errors.filter((error) => /is no entry of the list/.test(error)).length, 0, 'another shelf is not read');
});

test('an equation key with ⇌ and a strong acid or hydroxide among its reactants lists its one-way writing', () => {
  const arrow = PAGE_LINTS['strong-reactant-arrow'];
  const equation = (answer, accept) => item('textin', { question: 'Write an equation.', answer, answerForm: 'equation', ...(accept ? { accept } : {}) });
  const hbr = 'H₂PO₄⁻(aq) + HBr(aq) ⇌ H₃PO₄(aq) + Br⁻(aq)';
  const oh = 'H₂PO₄⁻(aq) + OH⁻(aq) ⇌ HPO₄²⁻(aq) + H₂O(l)';
  assert.equal(arrow('', [equation(hbr)]).length, 1, 'HBr, no accept');
  assert.equal(arrow('', [equation(oh)]).length, 1, 'hydroxide, no accept');
  assert.equal(arrow('', [equation(hbr, 'H₂PO₄⁻ + HBr ⟶ H₃PO₄ + Br⁻')]).length, 1, 'another writing is not the key with its arrow changed');
  assert.equal(arrow('', [equation('2HNO₃(aq) + CO₃²⁻(aq) ⇌ H₂CO₃(aq) + 2NO₃⁻(aq)')]).length, 1, 'behind a coefficient');
  assert.equal(arrow('', [equation(hbr, hbr.replace('⇌', '⟶'))]).length, 0);
  assert.equal(arrow('', [equation(oh, `OH⁻(aq) + H₂PO₄⁻(aq) ⇌ HPO₄²⁻(aq) + H₂O(l)|${oh.replace('⇌', '⟶')}`)]).length, 0, 'among other members');
  assert.equal(arrow('', [equation('HF(aq) + H₂O(l) ⇌ H₃O⁺(aq) + F⁻(aq)')]).length, 0, 'a weak acid');
  assert.equal(arrow('', [equation('Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2OH⁻(aq)')]).length, 0, 'hydroxide as a product; a solid hydroxide dissolving is an equilibrium');
  assert.equal(arrow('', [equation('HCl(aq) ⟶ H⁺(aq) + Cl⁻(aq)')]).length, 0, 'a one-way key');
  assert.equal(arrow('', [item('textin', { question: 'Name it.', answer: 'HBr(aq) ⇌ x' })]).length, 0, 'no equation field');
});

test('an underlined item is named in words, a select-the-term choice never opens with a blank, and "about" goes inside its math', () => {
  const underlined = PAGE_LINTS['underlined-item-unnamed'];
  const lead = 'Identify the underlined item as a part of the macroscopic, the microscopic, or the symbolic domain.';
  for (const question of [
    `${lead} The bottle contains 15 grams of <u>Ni powder</u>.`,
    `${lead} The bottle contains 15 grams of <u>Ni powder</u>. (The underlined item is “Ni”.)`,
    'Assign the oxidation state to the element whose atom is underlined: K<u>N</u>O₃. Enter the oxidation state of N.',
  ]) assert.equal(underlined('', [item('multiplechoice', { question })]).length, 1, question);
  for (const question of [
    `${lead} The bottle contains 15 grams of <u>Ni powder</u>. (The underlined item is “Ni powder”.)`,
    'Assign the oxidation state to the element whose atom is underlined: K<u>N</u>O₃. (The underlined atom is N.) Enter the oxidation state of N as a signed number, the sign first, as +2 or −1.',
    'A question with nothing underlined.',
  ]) assert.equal(underlined('', [item('fillin', { question })]).length, 0, question);

  const blank = PAGE_LINTS['choice-opens-with-blank'];
  assert.equal(blank('', [item('multiplechoice', { question: '________ discovered that atoms are mostly empty space.' })]).length, 1);
  assert.equal(blank('', [item('multiplechoice', { question: ' ____ is the study of matter.' })]).length, 1, 'after a space too');
  assert.equal(blank('', [item('multiplechoice', { question: 'Which scientist does the following statement describe? He discovered that atoms are mostly empty space.' })]).length, 0);
  assert.equal(blank('', [item('textin', { question: '________ is the study of matter.' })]).length, 0, 'a cloze text-in is not a choice');

  const tilde = PAGE_LINTS['tilde-outside-math'];
  assert.equal(tilde('a dose of (~$10^{-3}$ mol) here').length, 1);
  assert.equal(tilde('a dose of (∼ $10^{-3}$ mol) here').length, 1, 'U+223C, and a space between');
  assert.equal(tilde('a dose of (${\\sim}10^{-3}$ mol) here').length, 0);
  assert.equal(tilde('struck ~~$5$~~ text, and about ~5 g').length, 0, 'struck text, and a tilde before no math');
});

test('the three are on for a Chemistry section page and off for another book\'s', () => {
  const page = '---\ndescription: "How gases mix."\n---\n\n{{< mediafigure src="chemistry/fig-9-27" alt="A diagram." >}}\n\n## Practice\n\n{{< multiplechoice question="Does the following gas diffuse more slowly than oxygen? F₂" answer="1" >}}\nyes\nno\n{{< /multiplechoice >}}\n';
  const errors = lintLeaks(page, PAGE).errors;
  assert.ok(errors.some((error) => error.includes('with no punctuation')), 'the stem');
  assert.ok(errors.some((error) => error.includes('does not end "— adapted from OpenStax Chemistry 2e, Section 9.4."')), 'the description');
  assert.ok(errors.some((error) => error.includes('first figure is not eager')), 'the figure');
  const other = lintLeaks(page, 'content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md').errors;
  assert.ok(!other.some((error) => /with no punctuation|adapted from OpenStax Chemistry|first figure is not eager/.test(error)));
});
