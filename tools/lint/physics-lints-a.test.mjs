// The Chemistry lints of chapters 12c–15 as a Physics page reads them
// (Physics 1 gate rulings, December 23, 2026): each rule's defect on a
// physics-1 page, and the sound physics it must not refuse.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { shortcodes } from '../lib/content.mjs';
import { italicQuantityInHeadings, italicSpeciesInItems, unlinkedSectionReferences } from './chemistry-ch12c.mjs';
import { appendixLinkImperative, directionOptions, namedDirections, physicsSymbolGivenNumber, symbolGivenNumberInMath, symbolGivenNumberSpans } from './chemistry-ch13.mjs';
import { danglingCheckpoint, signOutsideVariableMath } from './chemistry-ch13b.mjs';
import { addedClosingUndisclosed, clauseScope, inChapterReferenceWithoutSection, nextSectionReferenceWithoutSection } from './chemistry-ch14b.mjs';
import { headingDepthsOff, hintPrintsKeyWord } from './chemistry-ch14c.mjs';
import { subInTextinQuestion } from './chemistry-ch15.mjs';
import { lintHugo } from './lints.mjs';

const PHYS = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const CHEM = 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md';
const KINDS = ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (lint, text, filename = PHYS, options) => lint(text, itemsOf(text), filename, options);
const count = (lint, text, filename) => run(lint, text, filename).length;
const fillin = (question, hint = 'h') => `{{< fillin\n  question="${question}"\n  answer="4.0"\n  answerForm="sig-figs:2 last-digit:0"\n  hint="${hint}"\n>}}\n`;
const textin = (question, answer = 'x', hint = 'h') => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  hint="${hint}"\n>}}\n`;
const choice = (question, ...options) => `{{< multiplechoice question="${question}" answer="${options[0]}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
const selfcheck = (question, model, ...checks) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const caption = (words) => `{{< mediafigure src="x" kind="diagram" alt="a" >}}\n${words}\n{{< /mediafigure >}}\n`;

// ---- chemistry-ch12c.mjs ------------------------------------------------------

test('italic-species-in-items: an italic capital in a Physics item is a quantity or a labelled point, the mass *M* included', () => {
  const [hit] = run(italicSpeciesInItems, fillin('A force *F* acts on the block. Enter the acceleration in m/s².'));
  assert.match(hit.message, /a quantity or a labelled point in an item is math, \$F\$/);
  assert.doesNotMatch(hit.message, /species|\\ce/);
  const mass = fillin('A block of mass *M* slides. Enter its speed in m/s.');
  assert.equal(count(italicSpeciesInItems, mass), 1, 'M is a mass');
  assert.equal(count(italicSpeciesInItems, mass, CHEM), 0, 'and the molar unit in Chemistry');
  assert.equal(count(italicSpeciesInItems, `| Time (s) | *M* (kg) |\n|---|---|\n| 0.0 | 1.00 |\n\n${fillin('Read the table above. Enter the mass in kg.')}`), 1, 'the headings of the table an item names');
  assert.equal(count(italicSpeciesInItems, fillin('A force $F$ acts at point $A$, along $\\vec{\\mathbf{A}}$. Enter it in N.')), 0);
  assert.equal(count(italicSpeciesInItems, textin('What is the force *F* called?', 'tension', 'Reread the paragraph on *F*.')), 0, 'a text-in takes no math, so its symbol is italic');
});

test('italic-quantity-in-headings: the mass *M*, (*g*), and *x*-component are quantities on a Physics page', () => {
  for (const words of ['The block of mass *M*.', 'The acceleration of free fall (*g*).', 'The *x*-component of the vector.']) {
    assert.equal(count(italicQuantityInHeadings, caption(words)), 1, words);
    assert.equal(count(italicQuantityInHeadings, caption(words), CHEM), 0, `Chemistry as before: ${words}`);
  }
  assert.equal(count(italicQuantityInHeadings, '| *t* (s) | $v$ (m/s) |\n|---|---|\n| 1 | 2 |\n'), 1);
  assert.equal(count(italicQuantityInHeadings, caption('The $x$-component of $\\vec{\\mathbf{A}}$, and the mass $M$.')), 0);
});

test('unlinked-section-reference: the sections are the page\'s own book\'s', () => {
  const page = (body) => `---\ntitle: Scalars and Vectors\nsource_section: "2.1"\n---\n\n${body}\n`;
  const sections = new Map([['2.4', { title: 'Products of Vectors', url: '/physical-sciences/physics-1/02-vectors/04-products-of-vectors/' }]]);
  const [hit] = run(unlinkedSectionReferences, page('We multiply vectors in Section 2.4.'), PHYS, { sections });
  assert.ok(hit.message.includes('[Section 2.4 Products of Vectors](/physical-sciences/physics-1/02-vectors/04-products-of-vectors/)'));
  assert.deepEqual(run(unlinkedSectionReferences, page('See [Section 2.4 Products of Vectors](/physical-sciences/physics-1/02-vectors/04-products-of-vectors/); this is Section 2.1.'), PHYS, { sections }), []);
  const chemistryOnly = page('See Section 21.4 for more.');
  assert.equal(count(unlinkedSectionReferences, chemistryOnly, CHEM), 1, 'Chemistry has a Section 21.4');
  assert.equal(count(unlinkedSectionReferences, chemistryOnly), 0, 'Physics 1 has 17 chapters');
});

// ---- chemistry-ch13.mjs -------------------------------------------------------

const D = '[Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/)';
test('appendix-link-imperative: a Physics appendix link, read against the Physics source', () => {
  const [hit] = run(appendixLinkImperative, fillin(`What is the orbital speed? Look up the radius in ${D}. Enter it in m/s.`));
  assert.match(hit.message, /The mass of Earth is in \[Appendix D\]/);
  assert.equal(count(appendixLinkImperative, fillin(`What is the orbital speed? (The radius of Earth is in ${D}.) Enter it in m/s.`)), 0);
  // 16.4's clause is Chemistry's source, not this book's.
  assert.equal(count(appendixLinkImperative, fillin('Use the information in [Appendix G](/physical-sciences/physics-1/appendices/g-the-greek-alphabet/) to name it.')), 1);
});
test('appendix-link-imperative: the Physics source\'s own words before its own link pass', { skip: !existsSync(new URL('../../sources/openstax/osbooks-university-physics-bundle/modules', import.meta.url)) }, () => {
  // (A page the source map does not hold is read against the whole bundle; Section 2.1's now is held to its own module.)
  assert.equal(count(appendixLinkImperative, fillin(`Use the astronomical data from ${D} to find it. Enter it in m/s.`), 'content/physical-sciences/physics-1/13-gravitation/99-not-mapped.md'), 0);
});

test('symbol-given-number-in-math: a measured value leaves the math with its unit', () => {
  for (const [tex, fix] of [
    ['v = 4.0\\ \\text{m/s}', '$v$ = 4.0 m/s'],
    ['a = -9.8\\,\\text{m/s}^2', '$a$ = −9.8 m/s²'],
    ['g = 9.8\\ \\text{m/s}^{2}', '$g$ = 9.8 m/s²'],
    ['\\tau = 12\\ \\text{N}\\cdot\\text{m}', '$\\tau$ = 12 N·m'],
    ['\\theta = 30^\\circ', '$\\theta$ = 30°'],
    ['T = 20.0\\ {}^\\circ\\text{C}', '$T$ = 20.0 °C'],
    ['\\lambda = 5\\ \\mu\\text{m}', '$\\lambda$ = 5 µm'],
    ['\\omega = 3.0\\ \\text{s}^{-1}', '$\\omega$ = 3.0 s⁻¹'],
    ['\\Delta t = 2.0\\ \\mathrm{s}', '$\\Delta t$ = 2.0 s'],
    ['v_{0x} = 0\\ \\text{m/s}', '$v_{0x}$ = 0 m/s'],
    ['M_\\text{E} = 5.97 \\times 10^{24}\\ \\text{kg}', '$M_\\text{E}$ = $5.97 \\times 10^{24}$ kg'],
    ['|\\vec{\\mathbf{A}}| = 5.0\\ \\text{m}', '$|\\vec{\\mathbf{A}}|$ = 5.0 m'],
    ['v(0) = 4.0\\ \\text{m/s}', '$v(0)$ = 4.0 m/s'],
    ['\\mu_\\text{k} = 0.40', '$\\mu_\\text{k}$ = 0.40'],
    ['F_{\\text{net}} = 1{,}500\\ \\text{N}', '$F_{\\text{net}}$ = 1,500 N'],
  ]) assert.equal(physicsSymbolGivenNumber(tex)?.fix, fix, tex);
  assert.match(run(symbolGivenNumberInMath, 'It moves at $v = 4.0\\ \\text{m/s}$ here.\n')[0].message, /`\$v\$ = 4\.0 m\/s`/);
  assert.equal(count(symbolGivenNumberInMath, 'It moves at $v = 4.0\\ \\text{m/s}$ here.\n', CHEM), 0, 'Chemistry reads no unit, as before');
});

test('symbol-given-number-in-math: an equation and a condition stay all math on a Physics page', () => {
  for (const tex of [
    '\\sum F_x = 0', '\\sum F_x = 12\\ \\text{N}', '\\sum \\vec{\\mathbf{F}} = 0', '\\int F\\,dx = 5.0\\ \\text{J}', '\\sin\\theta = 0.5', '\\cos \\theta = 0.87', '\\tan\\theta = 1.5',
    't = 0', 'v_0 = 0', 'v > 0', '\\vec{\\mathbf{F}}_{\\text{net}} = 0', '\\Delta K \\Delta x = 4', 'mg = 98\\ \\text{N}',
    '\\vec{\\mathbf{A}} = 2.0\\hat{\\mathbf{i}}', '\\vec{\\mathbf{A}} = \\vec{\\mathbf{B}} + \\vec{\\mathbf{C}}', 'v = 4.0 \\pm 0.1\\ \\text{m/s}', 'x = 3\\ \\text{and}\\ y', 'x = 5t', 'v = v_0 + at', 'n = 1, 2, 3',
  ]) assert.equal(physicsSymbolGivenNumber(tex), null, tex);
  assert.equal(count(symbolGivenNumberInMath, 'At $t = 0$ the net force is zero, $\\sum F_x = 0$.\n\n$$v = 4.0\\ \\text{m/s}$$\n'), 0);
  assert.equal(count(symbolGivenNumberInMath, 'At $t = 0$ it starts.\n', CHEM), 1, 'Chemistry as before');
});

test('direction-options: a Physics choice offers the closed set its stem names, in the stem\'s order', () => {
  for (const [stem, ...options] of [
    ['Does the block move to the left or to the right?', 'to the left', 'to the right'],
    ['Is the friction force to the right or to the left?', 'to the right', 'to the left'],
    ['A cart moves to the right. Is its acceleration left, right, or neither?', 'left', 'right', 'neither'],
    ['Does the car accelerate forward or backward?', 'forward', 'backward'],
    ['Is the rotation clockwise or counterclockwise?', 'clockwise', 'counterclockwise', 'no change'],
    ['Does the force point upward or downward?', 'upward', 'downward'],
    ['Does it point up, down, or to the left?', 'up', 'down', 'to the left'],
  ]) assert.equal(count(directionOptions, choice(stem, ...options)), 0, stem);
  for (const [stem, ...options] of [
    ['Does the block move to the left or to the right?', 'to the right', 'to the left'],
    ['Is the rotation clockwise or counterclockwise?', 'counterclockwise', 'clockwise'],
    ['The block moves to the right. In what direction does friction act?', 'left', 'right'],
    ['Is it left, right, or neither?', 'neither', 'left', 'right'],
    ['Does it point up or down?', 'up', 'left'],
  ]) assert.equal(count(directionOptions, choice(stem, ...options)), 1, `${stem} ${options}`);
  assert.equal(count(directionOptions, choice('Where is the label?', 'left', 'right', 'top', 'bottom')), 0, 'a place in a figure');
  assert.equal(count(directionOptions, choice('Does the block move to the left or to the right?', 'to the left', 'to the right'), CHEM), 1, 'Chemistry keeps its three pairs');
  assert.deepEqual(namedDirections('The block moves to the right. It is pulled left.'), []);
});

// ---- chemistry-ch13b.mjs ------------------------------------------------------

test('sign-outside-variable-math: vectors, unit vectors, Greek letters, and the mass on a Physics page', () => {
  for (const [body, fix] of [
    ['the vector −$\\vec{\\mathbf{A}}$', '$-\\vec{\\mathbf{A}}$'],
    ['is −5.0$\\hat{\\mathbf{i}}$', '$5.0\\hat{\\mathbf{i}}$'],
    ['an angle of 2$\\theta$', '$2\\theta$'],
    ['a mass of 2*m*', '$2m$'],
    ['a mass of 3*M*', '$3M$'],
    ['the +$x$-direction', '$+x$'],
    ['the force −$\\vec{F}_{\\text{net}}$', '$-\\vec{F}_{\\text{net}}$'],
  ]) {
    const hits = run(signOutsideVariableMath, `${body}\n`);
    assert.equal(hits.length, 1, body);
    assert.ok(hits[0].message.includes(fix), hits[0].message);
  }
  assert.equal(count(signOutsideVariableMath, 'a mass of 2*m*, and −$\\vec{\\mathbf{A}}$\n', CHEM), 0, 'Chemistry as before');
  assert.equal(count(signOutsideVariableMath, 'The vector $-\\vec{\\mathbf{A}}$, $-5.0\\hat{\\mathbf{i}}$, the $+x$-direction, $2m$, the $x$-$y$ plane, a mass *m*, and 5.0 $\\hat{\\mathbf{i}}$.\n'), 0);
});

test('dangling-checkpoint: a final "a" that is the acceleration passes, the article does not', () => {
  const check = (clause, model = 'The path is a parabola.') => count(danglingCheckpoint, selfcheck('Why?', model, clause));
  for (const clause of ['v² = 2a', 'F = m·a', 'the slope of the graph is the acceleration a', 'the net force divided by m = a.']) assert.equal(check(clause), 0, clause);
  assert.equal(check('the slope is a', 'The slope is $a$, a constant.'), 0, 'the answer sets the symbol');
  assert.equal(check('the slope is a', 'The slope is *a*.'), 0);
  assert.equal(check('the path is a'), 1, 'the article: "the path is a parabola"');
  assert.equal(check('the ball follows a'), 1);
  assert.equal(check('the acceleration is equal to'), 1);
  assert.equal(count(danglingCheckpoint, selfcheck('Why?', 'x', 'v² = 2a'), CHEM), 1, 'Chemistry as before');
});

// ---- chemistry-ch14b.mjs ------------------------------------------------------

const footer = (changes) => `\n---\n\n<small>This section is adapted from University Physics Volume 1. Changes: ${changes}.</small>\n`;
const ASK = fillin('How far does the car travel? Enter the distance in m.');
const CYU = 'the Check Your Understanding exercises as fill-ins, with a sentence added after each stem naming the quantity to enter';

test('added-closing-undisclosed: body and practice are read by the Physics names', () => {
  const page = (changes) => `Body.\n\n${ASK}\n## Practice\n\n### Problems\n\n${ASK}${footer(changes)}`;
  const messages = (text) => run(addedClosingUndisclosed, text).map((hit) => hit.message);
  assert.match(messages(page('the source’s figures kept'))[0], /the Check Your Understanding items in the body/);
  const practiceOnly = messages(page(CYU));
  assert.equal(practiceOnly.length, 1, 'a Check Your Understanding clause does not cover Practice');
  assert.match(practiceOnly[0], /the Practice items/);
  assert.deepEqual(messages(page(`${CYU}; the keyed Problems as 4 fill-ins, each stem closed by a sentence naming what to enter`)), []);
  for (const [clause, scope] of [
    [CYU, 'body'],
    ['the Conceptual Questions as self-checks', 'practice'],
    ['the Additional Problems and Challenge Problems as fill-ins', 'practice'],
    ['the Problem-Solving Strategy box and its worked example', 'body'],
    ['a sentence added after each stem that leaves it open', 'both'],
  ]) assert.equal(clauseScope(clause, 'physics'), scope, clause);
});

test('added-closing-undisclosed: a page of the source\'s groups with no Practice heading is practice', () => {
  const review = (changes) => `## Key equations\n\nx\n\n## Additional Problems\n\n${ASK}\n## Challenge Problems\n\n${ASK}${footer(changes)}`;
  const hits = run(addedClosingUndisclosed, review(CYU));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /: the items close with an added sentence/);
  assert.equal(count(addedClosingUndisclosed, review('the Additional Problems and Challenge Problems as fill-ins, each stem closed by a sentence naming what to enter')), 0);
});

test('added-closing-undisclosed: a stem that ends "Draw …" is the Physics source\'s own', () => {
  const page = `## Practice\n\n${selfcheck('Two blocks are in contact on a table. Draw the reaction forces between the two blocks.', 'Each pushes the other.', 'each pushes the other')}${footer('the figures kept')}`;
  assert.equal(count(addedClosingUndisclosed, page), 0);
  assert.equal(count(addedClosingUndisclosed, page, CHEM), 1, 'Chemistry as before');
});

test('the references to another part of the book are read on a Physics page, with no Chemistry example', () => {
  for (const [lint, body, sound] of [
    [inChapterReferenceWithoutSection, 'We return to this later in this chapter.\n', 'We return to this later in this chapter (Section 2.4 Products of Vectors).\n'],
    [nextSectionReferenceWithoutSection, 'We see how in the next section.\n', 'We see how in the next section (later in this section).\n'],
  ]) {
    const hits = run(lint, body);
    assert.equal(hits.length, 1, body);
    assert.doesNotMatch(hits[0].message, /Catalysis|Hydrolysis|Formula Mass|18\.2/);
    assert.equal(count(lint, sound), 0, sound);
  }
});

// ---- chemistry-ch14c.mjs, chemistry-ch15.mjs -----------------------------------

test('hint-prints-key-word, heading-depth-off-source, and sub-in-textin-question: the rule, with no Chemistry example', () => {
  const [hint] = run(hintPrintsKeyWord, textin('What is displacement divided by elapsed time?', 'average velocity', 'It is a kind of velocity.'));
  assert.match(hint.message, /prints "velocity"/);
  assert.doesNotMatch(hint.message, /ICE table/);
  assert.equal(count(hintPrintsKeyWord, textin('What velocity is displacement divided by elapsed time?', 'average velocity', 'It is a kind of velocity.')), 0);

  const cnxml = '<section><title>Algebra of Vectors in One Dimension</title></section><section><title>Algebra of Vectors in Two Dimensions</title></section>';
  const [depth] = headingDepthsOff('### Algebra of Vectors in Two Dimensions\n', cnxml);
  assert.match(depth.message, /at depth 1/);
  assert.doesNotMatch(depth.message, /Ternary/);
  assert.deepEqual(headingDepthsOff('## Algebra of Vectors in Two Dimensions\n', cnxml), []);

  const [sub] = run(subInTextinQuestion, textin('What is v<sub>0</sub> called?', 'initial velocity'));
  assert.match(sub.message, /"v0"/);
  assert.equal(count(subInTextinQuestion, textin('What is v0 called?', 'initial velocity')), 0);
});

test('a zero alone in a table cell is a datum, held to the form of its column; in a sentence it states a condition (3.1)', () => {
  const PAGE = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity.md';
  const fixes = (text) => symbolGivenNumberSpans(text, PAGE).map(({ fix }) => fix);
  assert.deepEqual(fixes('| $t_0 = 0$ | $x_0 = 0$ | $\\Delta x_1 = x_1 - x_0 = 0.5$ |\n| $t_1 = 9$ | $x_1$ = 0.5 | $v > 0$ |\n'), ['$t_0$ = 0', '$x_0$ = 0', '$t_1$ = 9', '$v$ > 0']);
  assert.deepEqual(fixes('| $t_0$ = 0 | starts at $t = 0$ |\nThe car starts at $t = 0$, where $v > 0$.\n'), []);
});

test('a condition on a number is written as a value is; a bare zero, a range, and two symbols stay math; ± is read (8.4, December 27, 2026)', () => {
  const PAGE = 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/04-potential-energy-diagrams-and-stability.md';
  const S = String.raw;
  const fixes = (text, file = PAGE) => symbolGivenNumberSpans(text, file).map(({ fix }) => fix);
  assert.deepEqual(fixes(S`It holds for $x < 1$, for $|x| < 1$, and for $x \ge 4.88\ \text{m}$.`), ['$x$ < 1', '$|x|$ < 1', '$x$ ≥ 4.88 m']);
  assert.deepEqual(fixes(S`At $x = 0$ and $E > 0$, on $0 \le x \le 4.88$, where $x = a$ and $-x_\text{max} \le x$.`), []);
  assert.deepEqual(fixes(S`At $x = \pm 6\ \text{cm}$, $x = ±6$, and $q = \pm 3 \times 10^{5}$ it rests; $x = \pm\sqrt{2}$ and $x = \pm a$ are expressions.`), ['$x$ = ±6 cm', '$x$ = ±6', S`$q$ = $\pm 3 \times 10^{5}$`]);
  assert.deepEqual(fixes(S`Here $n = \pm 1$.`, 'content/physical-sciences/chemistry/06-electronic-structure/03-x.md'), ['$n$ = ±1']);
  // In a question or a hint the plain ≤ and ≥ are refused (UNICODE_MATH): the
  // writing the message advises is one that the other lint takes.
  const stem = (span) => `{{< fillin question="Find it for ${span}. Enter the work in joules." answer="2" answerForm="whole-number" hint="Look at ${span}." >}}`;
  assert.deepEqual(fixes(stem(S`$x \ge 4.88\ \text{m}$`)), Array(2).fill(S`$x$ $\ge$ 4.88 m`));
  assert.deepEqual(fixes(stem(S`$\theta \le 30^\circ$`)), Array(2).fill(S`$\theta$ $\le$ $30^\circ$`));
  assert.deepEqual(fixes(stem('$x < 1$')), Array(2).fill('$x$ < 1'));
  const said = (span) => lintHugo(stem(span), PAGE).errors.filter((error) => /unicode math character/.test(error)).length;
  assert.deepEqual([said(S`$x$ $\ge$ 4.88 m`), said('$x$ ≥ 4.88 m')], [0, 2]);
  assert.match(symbolGivenNumberInMath('It holds for $x < 1$.', [], PAGE)[0].message, /`\$x\$ < 1` .*a condition on a number is written so too; a bare zero/);
});
