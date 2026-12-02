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
  assert.deepEqual(PAGE_LINTS_ON, ['stem-unpunctuated', 'description-ending', 'first-figure-not-eager']);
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
