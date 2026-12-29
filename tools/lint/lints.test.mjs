import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lintLeaks } from './lints-leaks.mjs';
import { BOOK_RULES, bookRulesFor, lintHugo, NAMED_FORM_ASKS, rubricCoverageText, unworkedKey } from './lints.mjs';
import { normalizeText } from '../lib/openstax-source.mjs';
import { buildPracticeIndex, practiceItems } from '../lib/practice-index.mjs';
import { checkAnswer, parseAnswerForm } from '../../assets/js/lib/math/check-answer.mjs';
import { buildFigure, buildGraph, buildNumberLine, buildSpace, toSvgString } from '../../assets/js/lib/math/graph-core.mjs';

// A whole-page fixture (one with leading frontmatter) on a section, Knowledge
// Check, or chapter-landing path must close on a real attribution footer.
const ATTRIBUTION = '<small>This section is adapted from [Book 2e, Section 1.1: A Section](https://openstax.org/books/book-2e/pages/1-1-a-section) by A. Author and B. Author, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Changes: none.</small>';

const imageCases = [
  '![plot](/images/plot.webp)',
  '![plot](/images/plot.png "A plotted curve")',
  '![plot](</images/plot.jpg>)',
  '![plot][curve]\n\n[curve]: /images/plot.gif',
  '![plot][]\n\n[plot]: /images/plot.svg',
  '![plot]\n\n[plot]: /images/plot.avif',
  '<img src="/images/plot.svg" alt="A plotted curve">',
  '<picture><source srcset="/images/plot.webp"><img src="/images/plot.png" alt="A plotted curve"></picture>',
  '<svg role="img" aria-label="A plot"><image href="/images/plot.png"/></svg>',
  '{{< figure src="/images/plot.png" alt="A plotted curve" >}}',
  '![plot](data:image/png;base64,AAAA)',
  '<div style="background-image: url(/images/plot.webp)">plot</div>',
  '![outer [inner]](/images/plot.png)',
  '<div style="background: url(https://example.test/textbook-art)">plot</div>',
  '<svg role="img" aria-label="A plot"><use href="/images/plot.svg#curve"/></svg>',
  '<object type="image/png" data="https://example.test/textbook-art"></object>',
  '<embed type="image/svg+xml" src="https://example.test/textbook-art">',
  '<input type="image" src="https://example.test/textbook-art">',
  '<div style="background: image-set(\'https://example.test/textbook-art\' 1x)">plot</div>',
  '<pre>\n    <img src="https://example.test/textbook-art" alt="A plot">\n</pre>',
  '<pre>\n    <span style="background:url(https://example.test/textbook-art)">plot</span>\n</pre>',
  '- item\n    ![plot](/images/plot.png)',
];

test('a file-backed image is rejected in every embedding form', () => {
  for (const source of imageCases) {
    const { errors } = lintHugo(source, 'content/test.md');
    assert(
      errors.some((error) => error.includes('file-backed image')),
      `expected image lint for ${JSON.stringify(source)}, got ${JSON.stringify(errors)}`,
    );
  }
});

const allowedCases = [
  '`![documentation example](/images/example.png)`',
  '```\n<img src="/images/example.png" alt="documentation example">\n```',
  '<!-- ![disabled](/images/disabled.webp) -->',
  String.raw`\![literal](/images/not-an-image.png)`,
  '![unresolved][missing]',
  '``![documentation example](/images/example.png)``',
  '    ![indented documentation example](/images/example.png)',
  '```\n![unclosed documentation example](/images/example.png)',
  '<pre>\n    ![literal Markdown](/images/example.png)\n</pre>',
  '[Download the source artwork](/images/source.png)',
  '<svg role="img" aria-label="An increasing curve"><path d="M0 10 L10 0" fill="none"/></svg>',
  "<svg role='img' aria-labelledby='plot-title'><title id='plot-title'>An increasing curve</title><path d='M0 10 L10 0'/></svg>",
  '<svg role="img" aria-label="A gradient"><path fill="url(#gradient)" d="M0 0h10v10z"/></svg>',
  '<svg role="img" aria-label="A reusable curve"><use href="#curve"/></svg>',
];

test('documentation examples and accessible inline SVG are not embeddings', () => {
  for (const source of allowedCases) {
    const { errors } = lintHugo(source, 'content/test.md');
    assert.equal(errors.length, 0, `unexpected lint for ${JSON.stringify(source)}: ${errors.join('; ')}`);
  }
});

test('inline SVG needs a non-empty accessible name', () => {
  for (const source of [
    '<svg></svg>',
    '<svg role="img"></svg>',
    '<svg aria-label="A curve"></svg>',
    '<svg data-role="img" data-aria-label="A curve"></svg>',
    '<svg role="img" aria-label="   "></svg>',
    '<svg role="img" aria-labelledby="missing"><title id="title">A curve</title></svg>',
    '<svg role="img" aria-labelledby="title"><title id="title"></title><path d="M0 0h1"/></svg>',
    '<svg role="img" aria-labelledby="curve"><path id="curve" d="M0 0h1"/></svg>',
  ]) {
    const { errors } = lintHugo(source, 'content/test.md');
    assert(
      errors.some((error) => error.includes('inline SVG needs')),
      `expected SVG accessibility lint for ${JSON.stringify(source)}`,
    );
  }
});

const fillin = (question) => `{{< fillin question="${question}" answer="1" answerForm="decimal" hint="Use the definition." >}}`;
const multiplechoice = (question) => `{{< multiplechoice question="${question}" answer="yes" hint="Test each choice." >}}\nyes\nno\n{{< /multiplechoice >}}`;
const objectivesCallout = (objectives) => [
  '{{< callout type="info" >}}',
  '**By the end of this section, you will be able to:**',
  '',
  ...objectives.map((o) => `- ${o}`),
  '{{< /callout >}}',
].join('\n');
test('an interactive practice set caps at three consecutive questions', () => {
  const fourQuestions = [
    fillin('one'),
    multiplechoice('two'),
    fillin('three'),
    multiplechoice('four'),
  ].join('\n\n');
  assert(
    lintHugo(fourQuestions, 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('more than three consecutive interactive questions')),
    'expected a mixed four-question practice-set lint',
  );
  assert.equal(
    lintHugo(fourQuestions.replace(/ hint="[^"]*"/g, ''), 'content/math/book/knowledge-check-01-06.md').errors.length,
    0,
    'knowledge checks may contain more than three consecutive interactive questions',
  );
  assert.equal(
    lintHugo(`${[fillin('one'), multiplechoice('two'), fillin('three')].join('\n\n')}\n\nPractice another skill.\n\n${multiplechoice('four')}`, 'content/math/book/01-chapter/01-section.md').errors.length,
    0,
    'prose starts a new interactive practice set',
  );
});

test('a path with a doubled slash or a dot segment is read as the clean path', () => {
  const clean = 'content/life-health-sciences/anatomy-physiology/09-joints/02-fibrous-joints.md';
  const src = readFileSync(clean, 'utf8');
  for (const spelled of [clean.replace('09-joints/', '09-joints//'), `./${clean.replace('09-joints/', '09-joints/../09-joints/')}`]) {
    assert.deepEqual(lintHugo(src, spelled).errors, lintHugo(src, clean).errors, spelled);
    assert.deepEqual(lintLeaks(src, spelled).errors, lintLeaks(src, clean).errors, spelled);
  }
  assert.deepEqual(lintHugo(src, clean).errors, []);
});

test("an answerDisplay does not print the key of a later fill-in in its run", () => {
  const page = 'content/math/calculus-volume-3/04-chapter/07-section.md';
  const stem = String.raw`Find the absolute extrema of $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\le x\le2$ and $-1\le y\le3.$`;
  const item = (closing, answer, display, accept = '') => `{{< fillin question="${stem} ${closing}" answer="${answer}"${accept && ` accept="${accept}"`} answerForm="decimal" answerDisplay="${display}" hint="Compare the values." >}}`;
  const value = (display) => item('Enter the absolute minimum value.', '-1', display);
  const where = item('Enter the point where it occurs.', '(1,0)', '$(1,0)$');
  const hits = (parts, file = page, gap = '\n\n') => lintHugo(parts.join(gap), file).errors
    .filter((error) => error.includes('the key of the later fillin'));

  const leak = hits([value('$f(1,0)=-1$'), where]);
  assert.equal(leak.length, 1, 'Checkpoint 4.36: the value shown with its point');
  assert.match(leak[0], /^L1: .*"\(1,0\)".*at L3 /);
  assert.equal(hits([value(String.raw`$f\left(1,\,0\right)=-1$`), where]).length, 1, 'spacing and \\left/\\right are set aside');
  assert.equal(hits([value(String.raw`$f(\tfrac{1}{2})=-1$`), item('Enter where.', String.raw`\frac{1}{2}`, 'x')]).length, 1, '\\tfrac reads as \\frac');
  assert.equal(hits([value('$f(1,0)=-1$'), item('Enter the point.', 'P=(1,0)', 'x', '(1,0)')]).length, 1, 'an accept member is a key');
  assert.equal(hits([value('$f(1,0)=-1$'), multiplechoice('Is it unique?'), where]).length, 1, 'another kind of item does not end the run');

  assert.deepEqual(hits([value('$-1$'), where]), [], 'the fix');
  assert.deepEqual(hits([where, value('$f(1,0)=-1$')]), [], 'an earlier key is already answered');
  assert.deepEqual(hits([value('$f(1,0)=-1$'), item('Enter the point nearest $(1,0).$', '(1,0)', 'x')]), [], 'the later stem prints it');
  assert.deepEqual(hits([value('$f(1,0)=-1$'), where], page, '\n\nNow the point.\n\n'), [], 'prose ends the run');
  assert.deepEqual(hits([item('Enter the $x$-value.', '3', '$x=2+1=3$'), item('Enter the $y$-value.', '2', '$2$')]), [], 'a one-digit coincidence');
  assert.deepEqual(hits([item('Enter the interval.', '(4.25,7)', '$(4.25,7)$'), item('Enter its left end.', '4.25', '$4.25$')]), [], 'the display must print its own key');
  assert.equal(hits([value('$f(1,0)=-1$'), where], 'content/physical-sciences/chemistry/12-kinetics/03-rate-laws.md').length, 1, 'every shelf');
});

test('two items of a page do not share one identity in the answer ledger', () => {
  const page = 'content/math/calculus-volume-3/05-chapter/03-section.md';
  const figure = (name) => `{{< mediafigure src="calculus-volume-3/${name}" alt="A region ${name}." >}}{{< /mediafigure >}}`;
  const item = (stem, answer = '2') => `{{< fillin question="${stem}" answer="${answer}" answerForm="decimal" hint="Read the smaller radius." >}}`;
  const hits = (parts, file = page) => lintHugo(parts.join('\n\n'), file).errors
    .filter((error) => error.includes('to the answer ledger'));
  const unread = 'The graph of the polar rectangular region $D$ is given above. Enter the lower limit of $r.$';
  const read = 'The polar rectangular region $D$ is shown in the graph above. Enter the lower limit of $r.$';

  const caught = hits([figure('one'), item(unread), figure('two'), item(unread)]);
  assert.equal(caught.length, 1, "5.3's pair: two figures, and words that bind neither");
  assert.match(caught[0], /^L7: fillin .*the same exercise as L3 .*"the graph above"/);
  assert.deepEqual(hits([figure('one'), item(read), figure('two'), item(read)]), [], 'the fix: each stem binds its own figure');
  assert.equal(hits([figure('one'), item(read), item(read)]).length, 1, 'one figure does not tell two items apart');

  assert.equal(hits([item('Evaluate $1+1.$'), item('Evaluate  $1+1.$')]).length, 1, 'whitespace is not identity');
  assert.equal(hits([item(unread), item(unread), item(unread)]).length, 2, 'each repeat is named');
  assert.equal(hits([multiplechoice('Is it unique?'), 'Prose.', multiplechoice('Is it unique?')]).length, 1, 'every answer-carrying kind');
  assert.deepEqual(hits([item(unread), item(unread, '3')]), [], 'another key is another item');
  assert.deepEqual(hits([item('Evaluate $1+1.$'), item('Evaluate $1\\cdot2.$')]), [], 'another stem is another item');
  const selfcheck = '{{< selfcheck question="Why?" >}}Because.{{< /selfcheck >}}';
  assert.deepEqual(hits([selfcheck, selfcheck]), [], 'an ungraded item is not solved');
  assert.deepEqual(hits([item(unread), `\`\`\`\n${item(unread)}\n\`\`\``]), [], 'a fenced example is documentation');
  assert.equal(hits([item(unread), item(unread)], 'content/physical-sciences/chemistry/12-kinetics/03-rate-laws.md').length, 1, 'every shelf');
});

test('one source question asked in several units is one question, however many fill-ins it takes', () => {
  const stem = 'A typical barometric pressure in Kansas City is 740 torr. What is this pressure in atmospheres, in millimeters of mercury, in kilopascals, and in bar?';
  const asked = ['Enter the pressure in atmospheres.', 'Enter the pressure in millimeters of mercury.', 'Enter the pressure in kilopascals.', 'Enter the pressure in bar.'];
  const page = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';
  const consecutive = (source) => lintHugo(source, page).errors
    .filter((error) => error.includes('more than three consecutive interactive questions'));
  assert.deepEqual(consecutive(asked.map((closing) => fillin(`${stem} ${closing}`)).join('\n\n')), [],
    'four fill-ins that repeat one stem up to their closing sentence are parts of one question');
  assert.equal(consecutive(asked.map((closing, n) => fillin(`A pressure is ${n + 700} torr and is typical of a city at some height. ${closing}`)).join('\n\n')).length, 1,
    'four questions that merely close alike are still four');
  assert.equal(consecutive(asked.map((closing) => fillin(`Convert it. ${closing}`)).join('\n\n')).length, 1,
    'a shared stem of a few words is no stem');
});

test('parts that open with one given clause up to the verb are one question (Physics 1, 2.4)', () => {
  const page = 'content/physical-sciences/physics-1/02-vectors/04-products-of-vectors.md';
  const consecutive = (openings) => lintHugo(openings.map((stem) => fillin(stem)).join('\n\n'), page).errors
    .filter((error) => error.includes('more than three consecutive interactive questions')).length;
  const A = '$\\vec{\\mathbf{A}}$';
  const B = '$\\vec{\\mathbf{B}}$';
  const given = (n) => `Given two vectors $\\vec{\\mathbf{A}} = -\\hat{\\mathbf{i}} + ${n}\\hat{\\mathbf{j}}$ and $\\vec{\\mathbf{B}} = 3\\hat{\\mathbf{i}} - \\hat{\\mathbf{j}}$, find`;
  const asks = [`${A} times ${B}. Enter the vector product as a vector.`, `the magnitude of ${A} times ${B}. Enter the magnitude.`, `the angle between ${A} and ${B}. Enter the angle in degrees.`, `the sum of ${A} and ${B}. Enter the sum as a vector.`];
  assert.equal(consecutive(asks.map((ask) => `${given(2)} ${ask}`)), 0, 'four parts of one exercise');
  // Two more questions of their own are still within the limit; a third is not.
  const other = (n) => `What is the mass of block ${n}? Enter the mass in kilograms.`;
  assert.equal(consecutive([...asks.map((ask) => `${given(2)} ${ask}`), other(1), other(2)]), 0);
  assert.equal(consecutive([...asks.map((ask) => `${given(2)} ${ask}`), other(1), other(2), other(3)]), 1);
  // Other data is another question, however alike the words.
  assert.equal(consecutive(asks.map((ask, n) => `${given(n + 2)} ${ask}`)), 1, 'four exercises on four pairs of vectors');
  // A short opening, and a long one that gives no datum, are no lead-in.
  assert.equal(consecutive(asks.map((ask) => `For the vector $\\vec{\\mathbf{A}}=2\\hat{\\mathbf{i}}$, find ${ask}`)), 1, 'five words');
  assert.equal(consecutive(asks.map((ask) => `For the two vectors that the previous figure of the plane shows, find ${ask}`)), 1, 'no datum');
  // The same words with no verb after a comma are only alike.
  assert.equal(consecutive(asks.map((ask) => `Two carts of mass 2 kg stand on one level track and ${ask}`)), 1, 'no verb');
});

test('a shared stem that ends inside math is still one question (Calculus Volume 3, 4.7)', () => {
  const stem = 'Use the problem-solving strategy to find the absolute extrema of $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\\le x\\le 2$ and $-1\\le y\\le 3.$';
  const asked = ['Enter the absolute minimum value.', 'Enter the point where it occurs.', 'Enter the absolute maximum value.', 'Enter the point where the maximum occurs.'];
  const page = 'content/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/07-maxima-minima-problems.md';
  const consecutive = (source) => lintHugo(source, page).errors
    .filter((error) => error.includes('more than three consecutive interactive questions'));
  assert.deepEqual(consecutive(asked.map((closing) => fillin(`${stem} ${closing}`)).join('\n\n')), [],
    'four fill-ins under one stem whose last sentence closes inside math are parts of one question');
  assert.equal(consecutive(asked.map((closing, n) => fillin(`Find the extrema of a function numbered ${n} on the domain $0\\le x\\le ${n + 2}.$ ${closing}`)).join('\n\n')).length, 1,
    'four different stems that each end inside math are still four');
});

test('a form\'s required closing is set aside before the shared stem is read (20.1, December 10, 2026)', () => {
  const stem = 'Identify the hybridization and bond angles at the carbon atoms in the molecule shown in the figure above.';
  const page = 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md';
  const consecutive = (source) => lintHugo(source, page).errors
    .filter((error) => error.includes('more than three consecutive interactive questions'));
  const parts = [1, 2, 3, 4, 5].map((n) => fillin(`${stem} Enter the hybridization of carbon ${n}. Type any superscript as an ordinary number.`));
  assert.deepEqual(consecutive(parts.join('\n\n')), [], 'five parts of one question, each closed by the hybridization typing guide');
  const unrelated = [1, 2, 3, 4].map((n) => fillin(`A molecule number ${n} has a carbon atom in it. Enter its hybridization. Type any superscript as an ordinary number.`));
  assert.equal(consecutive(unrelated.join('\n\n')).length, 1, 'four questions that share only the typing guide are still four');
});

test('a choice asked of each lettered molecule, with its one reason self-check, is one question (20.3, December 11, 2026)', () => {
  const page = 'content/physical-sciences/chemistry/20-organic-chemistry/03-aldehydes-ketones-carboxylic-acids-and-esters.md';
  const consecutive = (source) => lintHugo(source, page).errors
    .filter((error) => error.includes('more than three consecutive interactive questions'));
  const part = (letter) => `Indicate whether the marked carbon atom in molecule (${letter}) of the figure of three molecules above is oxidized or reduced relative to the marked carbon atom in ethanol. There is no need to calculate oxidation states in this case; instead, just compare the types of atoms bonded to the marked carbon atoms.`;
  const choice = (question) => `{{< multiplechoice question="${question}" answer="oxidized" hint="Compare the bonds to oxygen." >}}\noxidized\nreduced\n{{< /multiplechoice >}}`;
  const reasonQuestion = 'Indicate whether the marked carbon atoms in the three molecules of the figure of three molecules above are oxidized or reduced relative to the marked carbon atom in ethanol. There is no need to calculate oxidation states in this case; instead, just compare the types of atoms bonded to the marked carbon atoms. Explain each answer.';
  const reason = (answer, question = reasonQuestion) => `{{< selfcheck question="${question}" hint="Compare the bonds to oxygen." >}}\n${answer}\n===CHECKS===\nbond to oxygen\n{{< /selfcheck >}}`;
  const model = '(a) Reduced (bond to oxygen replaced by bond to hydrogen); (b) oxidized (one bond to hydrogen replaced); (c) oxidized (two bonds to hydrogen replaced).';
  const choices = ['a', 'b', 'c'].map((x) => choice(part(x)));
  assert.deepEqual(consecutive([...choices, reason(model)].join('\n\n')), [], 'three lettered choices and their reason self-check are one question');
  // Sabotage: each condition, broken alone, counts the items one by one again.
  assert.equal(consecutive([choice(part('a')), choice(part('b').replace('ethanol', 'methanol')), choice(part('c')), reason(model)].join('\n\n')).length, 1,
    'a choice whose stem differs by a word as well as its letter is a question of its own');
  assert.equal(consecutive([choice(part('a')), choice(part('b').replace('(b)', 'B')), choice(part('c')), reason(model)].join('\n\n')).length, 1,
    'a difference that is no "(x)" letter is no part');
  // The lettered choices alone already count once; the self-check is held to
  // them only where two more questions follow (three in all, or four).
  const two = [fillin('An unrelated question that asks something else entirely, about a gas.'), fillin('A second unrelated question that asks about a solution instead.')];
  assert.deepEqual(consecutive([...choices, reason(model), ...two].join('\n\n')), [], 'the parts and their reason, then two questions, are three');
  assert.equal(consecutive([...choices, reason('(a) Reduced; (b) oxidized.'), ...two].join('\n\n')).length, 1,
    'a self-check whose model answer leaves out a part\'s letter is not their reason');
  assert.equal(consecutive([...choices, reason(model, 'Explain why a carbon atom bonded to more oxygen atoms is said to be more oxidized than one bonded to fewer.'), ...two].join('\n\n')).length, 1,
    'a self-check that keeps no sentence of the parts\' stem is not their reason');
  assert.equal(consecutive([choice(part('a')), reason(model), ...two].join('\n\n')).length, 1,
    'one choice is no run of parts, so the self-check after it is a question of its own');
  assert.equal(consecutive([...choices, reason(model), fillin('An unrelated question that asks something else entirely, about a gas.'), fillin('A second unrelated question that asks about a solution instead.'), fillin('A third unrelated question that asks about a solid instead of a gas.')].join('\n\n')).length, 1,
    'the four items count once, and three more questions after them make four');
});

test('a print-source “Try It” label is rejected in a learner-facing field', () => {
  for (const source of [
    fillin('Try It 10.17. Find the inverse.'),
    multiplechoice('Try It 11.3. Which graph is correct?'),
    '{{< graphplot question="Try It 4.2. Graph the line." ariaLabel="A blank grid." >}}\n{"answer":{"slope":1,"intercept":0}}\n{{< /graphplot >}}',
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('print-source “Try It” label')),
      `expected print-source label lint for ${JSON.stringify(source)}`,
    );
  }
});

test('an empty worked Solution block is reported', () => {
  assert(
    lintHugo('**Solution.**\n\n{{< fillin question="Practice" answer="1" hint="Think." >}}', 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('empty Solution')),
    'expected empty worked-solution lint',
  );
  assert.equal(
    lintHugo('**Solution.**\n\nWorked steps follow here.', 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('empty Solution')),
    false,
    'worked solution prose after a blank line must not be mistaken for an empty block',
  );
  assert(
    lintHugo('**Solution.**\n\n## Next topic', 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('empty Solution')),
    'a Solution block that ends at the next heading is empty',
  );
});
test('regular-section exercises require hints and knowledge checks do not', () => {
  assert(
    lintHugo('{{< fillin question="Practice" answer="1" >}}', 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('missing a hint')),
    'regular-section exercises require hints',
  );
  assert.equal(
    lintHugo('{{< fillin question="Practice" answer="1" answerForm="decimal" >}}', 'content/math/book/knowledge-check-01-06.md').errors.length,
    0,
    'knowledge-check exercises intentionally omit hints',
  );
});

test('interactive component schemas are validated', () => {
  for (const [source, expected] of [
    ['{{< multiplechoice question="Choose." answer="yes" hint="Think." >}}\nyes\n{{< /multiplechoice >}}', 'at least two'],
    ['{{< multiplechoice question="Choose." answer="yes" hint="Think." >}}\nyes\nyes\n{{< /multiplechoice >}}', 'duplicate'],
    ['{{< graphplot question="Graph." ariaLabel="A grid." hint="Plot points." snap="0" >}}\n{"answer":{"slope":1},"grid":{}}\n{{< /graphplot >}}', 'snap must be'],
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes(expected)),
      `expected interactive schema lint containing ${JSON.stringify(expected)}`,
    );
  }
  assert.equal(
    lintHugo('This section converts selected Try It exercises to interactive practice.', 'content/math/book/01-chapter/01-section.md').errors.length,
    0,
    'source labels outside learner-facing component fields remain valid attribution prose',
  );
});

// ---- comma-list answers must make the ordered/unordered choice deliberate --
const listFillin = (question, answer, mode = '') =>
  `{{< fillin question="${question}" answer="${answer}"${mode ? ` answerMode="${mode}"` : ''} hint="Think." >}}`;
test('a comma-list answer with no order cue is an error', () => {
  for (const [source, expected, reason] of [
    [listFillin('Solve $x^2=1$.', '-1, 1'), 'never tells the learner the order',
      'a bare list with no order cue in the question is ambiguous for the learner'],
    [listFillin('Solve $\\sqrt{x-2}+2=x$.', 'x = 2 , x = 3'), 'solution set has no order',
      'a list of variable equations is a solution set and must be unordered'],
    [listFillin('How many acres?', '40,100'), 'ONE digit-grouped number',
      'an answer that reads as one grouped scalar must not carry list commas'],
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes(expected)),
      reason,
    );
  }
});
test('a vector key is one answer, not a list that needs an order', () => {
  // Calculus Volume 3, December 22, 2026: the commas of `\langle 3,-4\rangle`
  // part components, which the grader reads in the order a vector has.
  for (const [answer, form] of [['\\langle 3,-4\\rangle', ''], ['\\langle 3,-4,2\\rangle', 'component-form']]) {
    const source = listFillin('Find the vector from $P$ to $Q$.', answer).replace(' hint=', `${form ? ` answerForm="${form}"` : ''} hint=`);
    assert(!lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('never tells the learner the order')), `${answer} needs no order cue`);
  }
  // … and a bare pair with no brackets still does.
  assert(lintHugo(listFillin('Find the vector from $P$ to $Q$.', '3,-4'), 'content/math/book/01-chapter/01-section.md').errors
    .some((error) => error.includes('never tells the learner the order')));
});
test('a line in space keyed as equations needs no order, no mode, and no value form', () => {
  // Calculus Volume 3, 2.5 (December 22, 2026): the grader compares the line,
  // and only when the key carries neither a mode nor a form.
  const path = 'content/math/calculus-volume-3/02-vectors-in-space/05-equations-of-lines-and-planes-in-space.md';
  for (const answer of ['y=1,z=5', '\\frac{x+1}{5}=\\frac{z-5}{-2},y=0']) {
    const errors = lintHugo(listFillin('Find symmetric equations of the line. Enter symmetric equations of the line.', answer), path).errors;
    assert(!errors.some((error) => /answerMode="unordered"|never tells the learner the order|accepted unworked/.test(error)), `${answer}: ${errors.join(' | ')}`);
  }
  // Two equations in x and y alone are a solution set, as before.
  assert(lintHugo(listFillin('Solve the system.', 'x=1,y=5'), path).errors.some((error) => error.includes('answerMode="unordered"')));
});
test('a prescribed order or an explicit unordered mode resolves the ambiguity', () => {
  for (const [source, reason] of [
    [listFillin('Solve $x^2=1$. Enter both solutions from least to greatest, separated by a comma.', '-1, 1'),
      'a prescribed order makes positional grading fair'],
    [listFillin('Find the length and width, separated by commas.', '39,16'),
      'naming the quantities ("the length and width") prescribes the order'],
    [listFillin('Solve $x^2=1$.', '-1, 1', 'unordered'),
      'answerMode="unordered" resolves the ambiguity explicitly'],
    [listFillin('How many acres?', '40100'),
      'a grouped scalar written without commas is a scalar, not a list'],
  ]) {
    // The keys are numbers, so each declares the value form the corpus requires.
    assert.equal(
      lintHugo(source.replace(' hint=', ' answerForm="decimal" hint='), 'content/math/book/01-chapter/01-section.md').errors.length,
      0,
      reason,
    );
  }
});

// ---- trivially satisfiable prompts: the answer is printed in the question --
// Value-based grading accepts any input that evaluates to the answer, so a
// RE-EXPRESSION prompt — one asking the learner to restate a printed value in
// another form — is passable by retyping the prompt, and no choice of numbers
// can prevent it. Standalone printed values (numbers, fractions, mixed
// numbers, percentages — in a $…$ span or bare in prose) are graded as
// submissions. Compound expressions get the same treatment through their own
// verb-gated paths — the arithmetic and algebraic blocks below.
test('a re-expression prompt whose answer is printed in the question is an error', () => {
  for (const [source, reason] of [
    [listFillin('Find the prime factorization of $86$.', '2 \\cdot 43'),
      'the printed target of a factorization prompt grades equal to the answer'],
    [listFillin('Simplify $\\tfrac{40}{88}$ to lowest terms.', '\\tfrac{40}{88}'),
      'a numeral answer identical to its prompt was never re-expressed — the author error itself'],
    [listFillin('Find the prime factorization of 80 using the factor tree method. Enter the answer in exponential form, e.g. $2^3 \\cdot 5$.', '2^4 \\cdot 5'),
      'a bare prose number is a printed value too'],
    [listFillin('Simplify: $-\\tfrac{40}{88}$.', '-\\tfrac{5}{11}'),
      'a signed printed fraction grades equal to its simplified form'],
    [listFillin('Write $0.5$ as a fraction.', '\\frac{1}{2}'),
      'conversion prompts are value-equal across representations'],
    [listFillin('Convert $62.5\\%$ to a fraction and simplify.', '\\frac{5}{8}'),
      'a printed percentage grades equal to its fraction form'],
    [listFillin('Convert $2\\frac{6}{9}$ to an improper fraction in lowest terms.', '\\frac{8}{3}'),
      'a printed mixed number grades equal to its improper form'],
    [listFillin('Write $400{,}000$ in scientific notation.', '4 \\times 10^5'),
      'a digit-grouped printed scalar grades equal to its scientific-notation form'],
    [listFillin('A stadium holds 42,000 fans. Write the capacity in scientific notation.', '4.2 \\times 10^4'),
      'a digit-grouped prose number is a printed value too'],
    [listFillin('Convert the value $0.50$ to a percent.', '50\\%'),
      'a value converted to another writing is still a re-expression (only "to a value of" another quantity is not)'],
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('printed in the question')),
      reason,
    );
  }
});
test('an incidental collision with a printed value is sound content', () => {
  for (const [source, reason] of [
    [listFillin('Solve $2x+3=7$ for $x$.', '2'),
      'coefficients inside a compound span are not standalone printed values'],
    [listFillin('Round $2.841$ to the nearest tenth.', '2.8'),
      'a printed value that does not grade equal to the answer is fine'],
    [listFillin('List the first three multiples of 4, least to greatest, separated by commas.', '4, 8, 12', 'unordered'),
      'a single printed value never satisfies a multi-member unordered answer'],
    [listFillin('See list item 10.17 of the workbook.', '17'),
      'the tail of a prose decimal is not a standalone printed value'],
    // Outside a re-expression prompt the collision is incidental and the
    // exercise is sound: the learner cannot know which printed number to copy.
    [listFillin('Identify the mode of the data set: 2, 5, 1, 5, 2, 1, 2, 3, 2, 3, 1', '2'),
      'the mode of a data set is necessarily one of the numbers printed in it'],
    [listFillin('Find the median of the data set: 43, 38, 51, 40, 46', '43'),
      'the median of an odd-sized data set is necessarily a printed member'],
    [listFillin('One angle of a right triangle measures 45 degrees. What is the measure of the other small angle?', '45'),
      'an isosceles right triangle legitimately answers with the printed angle'],
    [listFillin('Jazmine ran $8$ miles and biked $24$ miles in $3$ hours, biking $4$ mph faster than she ran. Find her running speed in mph.', '8'),
      'an application answer that happens to equal a printed quantity is an incidental collision'],
    // The one deliberate exemption on the algebraic paths — scoped to spans
    // with a variable, so it cannot hide a numeral defect like the
    // never-re-expressed answer above.
    [listFillin('Add: $5a+7b$.', '5a+7b'),
      'unlike terms legitimately answer with the prompt — the exercise asks the learner to recognize they do not combine'],
    // One quantity's value converted into ANOTHER's (Chemistry 2e 13.2): where
    // Δn = 0 the printed K_c is K_P, which the learner must know to answer.
    [listFillin('Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ $K_c$ = 50.2 at 448 °C. Enter the value of $K_P$.', '50.2'),
      'a conversion into another quantity is no re-expression of the printed value'],
  ]) {
    assert.equal(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .filter((error) => error.includes('printed in the question')).length,
      0,
      reason,
    );
  }
});

// An answerForm is exercised, not trusted: it silences the re-expression rule
// only when it actually rules the printed value out.
test('an answerForm silences the rule only when it rules the printed value out', () => {
  {
    const formFillin = (form) => `{{< fillin question="Simplify: $-\\tfrac{40}{88}$." answer="-\\tfrac{5}{11}" answerForm="${form}" hint="Reduce." >}}`;
    assert.equal(
      lintHugo(formFillin('lowest-terms'), 'content/math/book/01-chapter/01-section.md').errors
        .filter((error) => error.includes('printed in the question')).length,
      0,
      'an answerForm that blocks the printed value satisfies the rule',
    );
    assert(
      lintHugo(formFillin('fraction'), 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('does not rule that value out')),
      'an answerForm too weak to block the printed value is still an error',
    );
    assert(
      lintHugo(formFillin('lowset-terms'), 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('name no form')),
      'a misspelled answerForm token is an authoring error',
    );
  }
});

// ---- a prompt that names a form must grade that form -----------------------
// "Write the point-slope form…" prints nothing to retype — the hazard is the
// learner's own correct value in the wrong shape (distributed, scaled, or a
// different named form), which value grading accepts.

// Every token the table demands must name a grader predicate — a typo here
// would make its ask unsatisfiable, erroring on every exercise that declares
// the intended token. (The table is deliberately NOT one entry per grader
// token: most tokens guard print-and-retype hazards the
// passable-by-retyping rule already covers, and belong here only once a
// prompt phrasing NAMES their form while printing nothing to retype.)
test('NAMED_FORM_ASKS demands only tokens the grader defines', () => {
  for (const { name, tokens } of NAMED_FORM_ASKS) {
    assert.ok(tokens.length > 0, `${name}: an ask must demand at least one token`);
    for (const token of tokens) {
      assert.ok(parseAnswerForm(token).valid, `${name}: "${token}" names no grader predicate`);
    }
  }
});

test('a prompt asking for a named form requires its answerForm token', () => {
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const named = (error) => error.includes('the question asks for');
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Use the formula." >}}`;

  // Fires: the ask names a form no declared token grades.
  for (const [question, answer, reason] of [
    ['Write the point-slope form of an equation of a line with a slope of $-2$ through $(-2,2)$.', 'y-2=-2(x+2)', 'point-slope ask'],
    ['Now rewrite that same line in slope-intercept form.', 'y=-2x-2', 'slope-intercept rewrite ask'],
    ['Find the equation of the line containing $(3,1)$ and $(5,6)$. Write the equation in slope-intercept form.', '\\frac{5}{2}x-\\frac{13}{2}', 'slope-intercept ask with a bare-expression answer'],
    ['Convert to decimal form: $1.3 \\times 10^3$.', '1300', 'decimal-form ask'],
    ['Find the LCD for $\\tfrac{2}{x^2-x-12}$ and $\\tfrac{1}{x^2-16}$. Leave your answer in factored form.', '(x-4)(x+4)(x+3)', 'factored-form ask'],
    ['Add and give the sum as a mixed number: $2\\tfrac{5}{6}+1\\tfrac{5}{6}$', '4\\frac{2}{3}', 'mixed-number ask'],
    ['Write $x \\cdot x \\cdot x$ in exponential form.', 'x^3', 'exponential-form ask'],
    ['Convert to logarithmic form: $3^2=9$.', '\\log_3 9=2', 'logarithmic-form ask'],
    ['Convert $y-2=-2(x+2)$ to slope-intercept form.', 'y=-2x-2', 'convert…to slope-intercept ask'],
    ['Take the equation $y=-2x-2$ to point-slope form using the point $(-2,2)$.', 'y-2=-2(x+2)', 'equation…to point-slope ask'],
    ['Solve $7^x=43$. Enter the exact answer; the feedback also gives its three-decimal approximation.', '\\frac{\\log 43}{\\log 7}', 'exact-answer ask'],
    ['Use the Distance Formula to find the distance between the points $(-4,-5)$ and $(3,4)$. Enter the exact form.', '\\sqrt{130}', 'exact-form ask'],
    ['Write the sum using summation notation: $1+\\tfrac14+\\tfrac19+\\tfrac1{16}+\\tfrac1{25}$.', '\\sum_{n=1}^{5}\\frac{1}{n^2}', 'summation-notation ask'],
    ['Condense $\\log_2 5+\\log_2x-\\log_2y$ to one logarithm.', '\\log_2\\frac{5x}{y}', 'condense-to-one-logarithm ask'],
    ['Write the percent as a ratio: 89% of college students have a smartphone.', '\\frac{89}{100}', 'percent-as-ratio ask'],
    ['In response to a survey, 41 out of 100 students expressed a goal of transferring. Enter the ratio.', '\\frac{41}{100}', 'enter-the-ratio ask'],
    ['Translate into an algebraic equation: The sum of $7$ and $6$ gives $13$.', '7+6=13', 'translate-to-an-equation ask'],
    ['Translate to a proportion: What number is 60% of 105?', '\\frac{n}{105}=\\frac{60}{100}', 'translate-to-a-proportion ask'],
  ]) {
    assert(lint(fillin(question, answer)).some(named), reason);
  }

  // Satisfied by the matching token — including any-of alternatives.
  for (const [question, answer, form, reason] of [
    ['Write the point-slope form of an equation of a line with a slope of $-2$ through $(-2,2)$.', 'y-2=-2(x+2)', 'point-slope-form', 'point-slope token satisfies'],
    ['Now rewrite that same line in slope-intercept form.', 'y=-2x-2', 'slope-intercept-form', 'slope-intercept token satisfies'],
    ['Find the prime factorization of 80. Enter the answer in exponential form, e.g. $2^3 \\cdot 5$.', '2^4 \\cdot 5', 'prime-product', 'prime-product answers an exponential-form ask'],
    ['Write $x \\cdot x \\cdot x$ in exponential form.', 'x^3', 'single-power', 'single-power answers an exponential-form ask'],
    ['Convert to logarithmic form: $3^2=9$.', '\\log_3 9=2', 'logarithmic-form', 'logarithmic-form token satisfies'],
    ['Solve $7^x=43$. Enter the exact answer; the feedback also gives its three-decimal approximation.', '\\frac{\\log 43}{\\log 7}', 'exact-log', 'exact-log token satisfies the exact ask'],
    ['Use the Distance Formula to find the distance between $(-4,-5)$ and $(3,4)$. Enter the exact form, as a simplified radical.', '\\sqrt{130}', 'exact-radical', 'exact-radical token satisfies the exact ask'],
    ['Find the sum of the infinite geometric series $1+\\tfrac13+\\tfrac19+\\cdots$. Give the exact answer as a fraction.', '\\frac{3}{2}', 'fraction', 'a fraction token satisfies an exact-answer-as-a-fraction ask'],
    ['Use geometry to find the exact answer for the area under $f(x)=\\lvert x\\rvert$ over $[-1,2]$.', '2.5', 'decimal-or-fraction', 'decimal-or-fraction satisfies an exact ask keyed a terminating decimal'],
    ['Write the sum using summation notation: $1+\\tfrac14+\\tfrac19+\\tfrac1{16}+\\tfrac1{25}$.', '\\sum_{n=1}^{5}\\frac{1}{n^2}', 'summation', 'summation token satisfies'],
    ['Condense $\\log_2 5+\\log_2x-\\log_2y$ to one logarithm.', '\\log_2\\frac{5x}{y}', 'single-logarithm', 'single-logarithm token satisfies'],
    ['Write the percent as a ratio: 89% of college students have a smartphone.', '\\frac{89}{100}', 'fraction', 'fraction token satisfies the ratio ask'],
  ]) {
    assert.equal(lint(fillin(question, answer, form)).filter(named).length, 0, reason);
  }

  // Not conscripted: the prompt only mentions the form, or the answer is a
  // list the form check never runs on.
  for (const [source, reason] of [
    [fillin('What is the slope of the line given in slope-intercept form $y=3x+4$?', '3'),
      'mentioning the form without asking to produce it is not an ask'],
    [fillin('Find the exact value of $\\log_6 36$.', '2'),
      'an exact-VALUE evaluation ask is not a shape requirement'],
    [fillin('Write as a ratio and then as a percent: 62 out of 100 students work. Enter the percent, including the $\\%$ sign.', '62\\%', 'percent'),
      'naming the ratio as a worked step is not a ratio ask'],
    [fillin('For the hyperbola $4y^2-9x^2=36$, enter both asymptote equations in the form $y=mx$, separated by a comma. Enter the positive slope first.', 'y=\\frac{3}{2}x, y=-\\frac{3}{2}x'),
      'a comma-list answer is out of scope — the form check never runs on it'],
  ]) {
    assert.equal(lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors.filter(named).length, 0, reason);
  }
});

// ---- "in simplest form" on a numeral-fraction answer -----------------------
test('a simplest-form ask on a numeral fraction requires lowest-terms', () => {
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const simplest = (error) => error.includes('asks for simplest form');
  const fillin = (answer, form = '') =>
    `{{< fillin question="What fraction of the circle is shaded? Write your answer in simplified form." answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Reduce." >}}`;
  assert(lint(fillin('\\frac{3}{4}')).some(simplest), 'a numeral fraction with no lowest-terms fires');
  assert(lint(fillin('\\frac34')).some(simplest), 'the unbraced single-digit \\frac34 is the same fraction');
  assert(lint(fillin('4\\frac{2}{3}')).some(simplest), 'a mixed number with no lowest-terms fires');
  assert.equal(lint(fillin('\\frac{3}{4}', 'lowest-terms')).filter(simplest).length, 0, 'lowest-terms satisfies');
  assert.equal(lint(fillin('\\frac{x}{4}')).filter(simplest).length, 0, 'a variable fraction is reduced-fraction territory, not this rule');
});

// ---- a computed number graded by value alone -------------------------------
// Value grading accepts any expression equal to the key, so a word problem
// keyed 105 with no form accepts the unworked `29+76`. The rule restates the
// key unworked and grades it under the declared form.
test('a numeric, bound, or coordinate key needs a value form that refuses it unworked', () => {
  const lint = (source, file = 'content/math/book/01-chapter/01-section.md') => lintHugo(source, file).errors;
  const unworked = (error) => error.includes('accepted unworked');
  const fillin = (answer, form = '') =>
    `{{< fillin question="Elena read 29 pages yesterday and 76 pages today. How many pages did she read?" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Add." >}}`;
  assert(lint(fillin('105')).some(unworked), 'a bare number with no form fires');
  assert.equal(lint(fillin('105', 'decimal')).filter(unworked).length, 0, 'decimal refuses 29+76');
  assert(lint(fillin('\\frac{3}{4}')).some(unworked), 'a fraction with no form fires');
  assert.equal(lint(fillin('\\frac{3}{4}', 'lowest-terms')).filter(unworked).length, 0, 'lowest-terms satisfies');
  assert(lint(fillin('-1', 'polynomial')).some(unworked), 'a form that does not reach the number fires');
  assert(lint(fillin('p\\ge\\frac{11}{12}')).some(unworked), 'an inequality bound fires');
  assert(lint(fillin('(-\\infty,107]')).some(unworked), 'an interval endpoint fires');
  assert(lint(fillin('(2,\\frac{3}{2})')).some(unworked), 'a pair coordinate fires');
  assert.equal(lint(fillin('(2,\\frac{3}{2})', 'lowest-terms')).filter(unworked).length, 0, 'lowest-terms reaches each coordinate');
  assert(lint(fillin('105'), 'content/math/precalculus/knowledge-check-01-06.md').some(unworked),
    'the last open rows closed with the Precalculus knowledge checks (October 12, 2026): every page is held to it');
  assert(lint(fillin('105'), 'content/math/precalculus/11-sequences-probability-and-counting-theory/01-sequences-and-their-notations.md').some(unworked),
    'a Precalculus chapter whose row has closed is held to it (chapters 11-12, October 12, 2026)');
});

test('unworkedKey restates only the numbers a value form can reach', () => {
  assert.equal(unworkedKey('105'), '\\left(105+1-1\\right)');
  assert.equal(unworkedKey('x=5'), 'x=\\left(5+1-1\\right)');
  assert.equal(unworkedKey('(-\\infty,3)\\cup(5,\\infty)'), '(-\\infty,\\left(3+1-1\\right))\\cup(\\left(5+1-1\\right),\\infty)');
  assert.equal(unworkedKey('x-4y\\leq8'), 'x-4y\\leq\\left(8+1-1\\right)', 'the variable-free side of a two-variable inequality');
  assert.equal(unworkedKey('6<\\sqrt{38}<7'), '\\left(6+1-1\\right)<\\sqrt{38}<\\left(7+1-1\\right)', 'an estimate chain is not a comparison');
  // Left alone: a comparison of printed numbers (the relation is the answer),
  // and every key where no value form could be declared without failing it.
  for (const key of ['0.42>0.4', '-8<|-8|', 'y\\geq-2x+3', 'x+3', '(x+3)^2-1', '(-\\infty,\\infty)',
    '15x^2, 6x, 2', '(z-3,3,z)', '\\{-2,3,7,12\\}', '\\{(4,0),(7,1)\\}']) {
    assert.equal(unworkedKey(key), null, key);
  }
});

// ---- an interval-notation ask must author an interval ----------------------
// The grader reads the right set in the other notation as 'form' and names
// the KEY's notation, so `u>10` behind "write the solution in interval
// notation" tells the learner who follows the instruction to rewrite it as an
// inequality — and self-grading cannot see it, because the authored
// inequality is only compared against itself.
test('an interval-notation ask rejects a non-interval authored answer', () => {
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const interval = (error) => error.includes('interval notation');
  const fillin = (answer) =>
    `{{< fillin question="Solve the inequality $6u+8(u-1)>10u+32$ and write the solution in interval notation." answer="${answer}" hint="Collect the u-terms." >}}`;
  assert(lint(fillin('u>10')).some(interval), 'an inequality behind an interval-notation ask fires');
  assert.equal(lint(fillin('(10,\\infty)')).filter(interval).length, 0, 'an interval satisfies the ask');
  assert.equal(lint(fillin('[0.5,\\infty)')).filter(interval).length, 0, 'a closed interval satisfies the ask');
  assert.equal(lint(fillin('(-\\infty,3)\\cup(5,\\infty)')).filter(interval).length, 0, 'a union of intervals satisfies the ask');
  // A truncated union splits into an empty half — dropping empty parts would
  // leave the surviving interval to satisfy `.every()` and pass the typo.
  assert(lint(fillin('(-\\infty,3)\\cup')).some(interval), 'a trailing \\cup with no second interval fires');
  assert(lint(fillin('\\cup(5,\\infty)')).some(interval), 'a leading \\cup with no first interval fires');
  assert(lint(fillin('\\cup')).some(interval), 'a bare \\cup fires');
});

// ---- a factoring prompt is trivially satisfiable without answerForm --------
// "Factor: $x^2+6x+8$" prints a polynomial that IS its own factorization by
// value, so the CAS cannot separate the answer from the prompt retyped. Only
// the shape can — see the `factored` token.
test('a factoring prompt is trivially satisfiable without answerForm', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const factorFillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Find the pattern." >}}`;

  // Fires: the prompt is passable by retyping it.
  for (const [question, answer, reason] of [
    ['Factor: $x^2+6x+8$.', '(x+2)(x+4)', 'a bare factoring prompt is trivially satisfiable'],
    ['Factor completely: $4m^2-4m-8$.', '4(m+1)(m-2)', 'so is one with a GCF in the answer'],
    ['Factor $6a+24$ by taking out the greatest common factor.', '6(a+4)',
      'the verb opening the question is what matters, not the whole phrasing'],
    ['The height is $-6x^2-30x$. Factor the greatest common factor from this polynomial.', '-6x(x+5)',
      'a mid-question sentence that opens with the verb still asks the learner to factor'],
  ]) {
    assert(lint(factorFillin(question, answer)).some(trivial), reason);
  }

  // Silenced by the token, and exercised rather than trusted.
  assert.equal(
    lint(factorFillin('Factor: $x^2+6x+8$.', '(x+2)(x+4)', 'factored')).filter(trivial).length,
    0,
    'answerForm="factored" rules the printed polynomial out',
  );
  assert.equal(
    lint(factorFillin('Factor completely: $4m^2-4m-8$.', '4(m+1)(m-2)', 'factored-completely')).filter(trivial).length,
    0,
    'answerForm="factored-completely" rules it out too',
  );
  // The "declared form too weak to rule the printed value out" failure mode has
  // no instance here, unlike the numeral prompts: every numeral token rejects a
  // polynomial outright, so any mistagged form silences this rule. What catches
  // a mistag instead is verify-section — the same token also rejects the
  // exercise's own answer, which it reports as "would reject its own answer".
  // Asserted here so the division of labour is not mistaken for a gap.
  assert.equal(
    lint(factorFillin('Factor: $x^2+6x+8$.', '(x+2)(x+4)', 'lowest-terms')).filter(trivial).length,
    0,
    'a numeral token rejects the printed polynomial, so this rule falls silent',
  );
  assert.equal(
    checkAnswer('(x+2)(x+4)', '(x+2)(x+4)', { form: 'lowest-terms' }),
    'form',
    'and the mistag surfaces as the exercise rejecting its own answer',
  );

  // Does NOT fire: "factor" as a noun, which is most of its uses in the corpus.
  for (const [question, answer, reason] of [
    ['Find the greatest common factor of $12$ and $18$.', '6', 'naming a GCF is not factoring'],
    ['Find the Greatest Common Factor in the expression: $8m^2+16m$.', '8m', 'nor is naming it in an expression'],
    ['List all the factors of 96, separated by commas, least to greatest.', '1,2,3,4,6,8,12,16,24,32,48,96',
      'listing factors is not factoring'],
    ['Find the LCM of $9$ and $12$ using the prime factors method.', '36', 'a named method is not an instruction to factor'],
  ]) {
    assert.equal(lint(factorFillin(question, answer)).filter(trivial).length, 0, reason);
  }

  // The algebraic Simplify/Multiply/Divide family is in candidate scope on
  // purpose: a printed algebraic subject worth exactly its own answer is the
  // same hazard as the numeral prompts, and linting it is what lets a future
  // authoring session ship these exercises with the right answerForm from the
  // start instead of rediscovering the hole in review. Each case fires bare
  // and is silenced by the token that names its ask.
  for (const [question, answer, form, reason] of [
    ['Simplify: $\\tfrac{x^2-4}{x-2}$.', 'x+2', 'polynomial',
      'a reducible rational expression grades equal to its simplified polynomial'],
    ['Multiply: $(w+5)(w+7)$.', 'w^2+12w+35', 'expanded',
      'a printed binomial product grades equal to its own expansion'],
    ['Divide: $\\tfrac{c+3}{5-c} \\div \\tfrac{c^2-9}{c-5}$. (A factor of $-1$ appears from opposite binomials.)',
      '-\\tfrac{1}{c-3}', 'single-fraction',
      'the Divide verb is an ask even when "factor" appears as a noun in an aside'],
    ['Simplify: $b^9 \\cdot b^8$.', 'b^{17}', 'single-term',
      'a printed product of like bases grades equal to its single power'],
    // The §6 rational-expression class, formerly the one deliberate exemption:
    // both sides are a single fraction and only the cancelled polynomial
    // factor separates them, which the reduced-fraction gcd now sees.
    ['Simplify: $\\frac{x^2-x-2}{x^2-3x+2}$.', '\\frac{x+1}{x-1}', 'reduced-fraction',
      'a reducible rational expression grades equal to its reduced form'],
    ['Simplify: $\\frac{2n^2-10n}{4n^2-16n-20}$.', '\\frac{n}{2(n+1)}', 'reduced-fraction',
      'a common integer factor across polynomial halves is unreduced too'],
    ['Simplify: $\\tfrac{2x^2-12xy+18y^2}{3x^2-27y^2}$.', '\\frac{2(x-3y)}{3(x+3y)}', 'reduced-fraction',
      'a bivariate common factor is still a common factor — the gcd is multivariate'],
  ]) {
    assert(lint(factorFillin(question, answer)).some(trivial), reason);
    assert.equal(
      lint(factorFillin(question, answer, form)).filter(trivial).length,
      0,
      `answerForm=${JSON.stringify(form)} rules the printed subject out: ${reason}`,
    );
  }

  // `single-fraction` cannot see a cancelled polynomial factor — the prompt IS
  // one fraction — so declaring it on a reduction exercise is a form too weak
  // to block the printed value, and the rule says so rather than trusting it.
  assert(
    lint(factorFillin('Simplify: $\\frac{x^2-x-2}{x^2-3x+2}$.', '\\frac{x+1}{x-1}', 'single-fraction'))
      .some((error) => error.includes('does not rule that value out')),
    'a declared single-fraction on a rational reduction is exercised and found too weak',
  );

  // A form beside a list answer used to grade nothing, because the grader
  // returned from its list paths first, and the rule here rejected it as a
  // silent no-op. checkAnswer now applies the declared form to every member,
  // so the declaration is meaningful and must be ACCEPTED — this is the
  // inverted assertion, kept so the rule cannot quietly come back.
  assert(
    !lintHugo(
      '{{< fillin question="Solve $x^2=9$." answer="-3,3" answerMode="unordered" answerForm="factored" hint="Both signs." >}}',
      'content/math/book/01-chapter/01-section.md',
    ).errors.some((error) => error.includes('comma-separated answer')),
    'answerForm on a list answer is applied per member and must not be rejected',
  );
});

// A plain YAML scalar ends at its first `: `, so an unquoted title with a
// colon is a nested mapping and Hugo refuses to build the site. §5.2 shipped
// one that passed all of `npm test`.
test('frontmatter with an unquoted colon is rejected', () => {
  const at = 'content/math/book/01-chapter/01-section.md';
  const errs = (src) => lintHugo(src, at).errors;
  const bad = '---\ntitle: Unit Circle: Sine and Cosine Functions\nweight: 2\n---\n\ntext\n';
  assert(
    errs(bad).some((e) => e.includes('holds an unquoted')),
    'an unquoted `: ` in a frontmatter value is rejected',
  );
  // Quoting it is the fix, and a value with a colon but no space after it
  // (a URL, a time) is valid YAML and must not be flagged.
  for (const good of [
    '---\ntitle: "Unit Circle: Sine and Cosine Functions"\nweight: 2\n---\n\ntext\n',
    '---\ntitle: Angles\nsource_url: https://openstax.org/books\nweight: 2\n---\n\ntext\n',
    '---\ntitle: Angles\ndescription: >-\n  A folded block: it may hold a colon.\nweight: 2\n---\n\ntext\n',
  ]) {
    assert.deepEqual(errs(good).filter((e) => e.includes('holds an unquoted')), []);
  }
});

// A word cannot be typed into a math input. §5.3 keyed `\text{undefined}` and
// told the learner to "enter undefined" — which MathLive reads as `def\in ed`,
// marking the correct learner wrong.
test('a word keyed as a fillin answer is rejected', () => {
  const at = 'content/math/book/01-chapter/01-section.md';
  const errs = (src) => lintHugo(src, at).errors;

  assert(
    errs('{{< fillin question="Find $\\tan\\tfrac{\\pi}{2}$." answer="\\text{undefined}" answerDisplay="undefined" hint="Cosine is zero there." >}}')
      .some((e) => e.includes('the answer is a WORD')),
    'a \\text{…} fillin answer is rejected — the math input cannot produce a word',
  );
  // The same categorical answer as a multiplechoice is exactly the fix, and
  // must not trip the rule.
  assert.deepEqual(
    errs('{{< multiplechoice question="Find $\\tan\\tfrac{\\pi}{2}$." answer="Undefined" hint="Cosine is zero there." >}}\n$0$\n$1$\n$-1$\nUndefined\n{{< /multiplechoice >}}')
      .filter((e) => e.includes('the answer is a WORD')),
    [],
  );
  // \text{} inside a larger MATHEMATICAL answer is a unit label, not a word
  // answer, and the rule must not reach it.
  assert.deepEqual(
    errs('{{< fillin question="How fast is it going?" answer="12" answerDisplay="$12$ m/s" hint="Divide." >}}')
      .filter((e) => e.includes('the answer is a WORD')),
    [],
  );
});

// An upright letter in a subscript is part of a name, `v_{1,\\text{i}}`, which
// the field types as `v_{1,i}` (Physics 1, the Chapter 9 review's Problem 98).
test('an upright letter inside a subscript is no word', () => {
  const at = 'content/math/book/01-chapter/01-section.md';
  const words = (answer) => lintHugo(`{{< fillin question="Find it." answer="${answer}" hint="Solve." >}}`, at).errors.filter((e) => e.includes('the answer is a WORD')).length;
  for (const answer of ['\\frac{2m_1}{m_1+m_2}v_{1,\\text{i}}', 'v_{\\text{f}}', 'K_{\\mathrm{i}}+U_{\\text{i}}']) assert.equal(words(answer), 0, answer);
  for (const answer of ['\\text{undefined}', 'v_{1,\\text{i}}\\text{ or none}', '5\\text{ m}', '\\frac{\\text{none}}{2}']) assert.equal(words(answer), 1, answer);
});

// Mathematics in an exercise string is typeset, never spelled with lookalike
// characters — the drift the first trigonometry pass introduced in 95 places.
test('unicode mathematics in an exercise string is rejected', () => {
  const at = 'content/math/book/01-chapter/01-section.md';
  const errs = (src) => lintHugo(src, at).errors;

  assert(
    errs('{{< fillin question="Convert 126° to radians." answer="\\frac{7\\pi}{10}" answerForm="radians" hint="Multiply." >}}')
      .some((e) => e.includes('unicode math character "°" in question')),
    'a raw degree sign in a question is rejected',
  );
  assert(
    errs('{{< fillin question="Find $x$." answer="1" hint="Recall −17π/6 is coterminal." >}}')
      .some((e) => e.includes('unicode math character "π" in hint')),
    'a raw pi in a hint is rejected',
  );
  // A Greek letter that PREFIXES a name with a hyphen is nomenclature, not a
  // variable — Biology 3.4 asks about the α-helix and the β-pleated sheet in
  // a multiple choice, and the glossary prints both that way.
  assert.deepEqual(
    errs('{{< multiplechoice question="The α-helix and the β-pleated sheet are part of which protein structure?" answer="secondary" hint="Think about ω-3 naming too." >}}\nprimary\nsecondary\ntertiary\nquaternary\n{{< /multiplechoice >}}')
      .filter((e) => e.includes('unicode math character')),
    [],
    'a hyphenated Greek prefix in an exercise string is prose',
  );
  assert(
    errs('{{< fillin question="Find α if the angle is 30 degrees." answer="30" hint="Look." >}}')
      .some((e) => e.includes('unicode math character "α" in question')),
    'a bare Greek variable is still math',
  );
  assert(
    errs('{{< fillin question="Find $\\cos(315°)$." answer="1" hint="Reference angle." >}}')
      .some((e) => e.includes('degree glyph inside math')),
    'a degree glyph inside math is rejected — ^\\circ is the spelling KaTeX sets',
  );
  // The same rule reads BODY PROSE, not only exercise params. The raw-prose
  // rule above is deliberately param-scoped (legacy pages write "the symbol °
  // represents degrees"), but no such exemption survives inside `$…$`.
  assert(
    errs('An angle of $315°$ in standard position.\n')
      .some((e) => e.includes('degree glyph inside math')),
    'a degree glyph inside math in body prose is rejected',
  );
  assert(
    errs('Water boils at $100°\\text{C}$.\n')
      .some((e) => e.includes('degree glyph inside math')),
    'temperature is not exempt INSIDE math — $100^\\circ\\text{C}$ is the spelling',
  );
  // A figure spec keeps the glyph: plain SVG text has no typesetter behind it.
  assert.deepEqual(
    errs('{{< apfigure kind="graph" >}}\n{"ariaLabel":"a","texts":[{"at":[0,0],"text":"$30°$"}]}\n{{< /apfigure >}}\n')
      .filter((e) => /degree glyph/.test(e)),
    [],
  );
  // A param whose source writes `\"` is read like any other. The rule used to
  // locate the value with `src.indexOf(params[key])`, which cannot find a
  // value the param grammar has UNESCAPED, and then skipped what it could not
  // locate — three corpus params exempted from these rules with no error and
  // no counter. Offsets come from the raw span now, so nothing is skippable.
  assert(
    errs('{{< fillin question="\\"Convert\\" 126° to radians." answer="1" hint="Multiply." >}}')
      .some((e) => e.includes('unicode math character "°" in question')),
    'an escaped-quote param is linted, not silently skipped',
  );
  assert(
    errs('{{< fillin question="\\"Find\\" $\\cos(315°)$." answer="1" hint="Reference angle." >}}')
      .some((e) => e.includes('degree glyph inside math')),
    'an escaped-quote param is linted for in-math glyphs too',
  );
  // The typeset spelling is what the rule is asking for, and passes.
  assert.deepEqual(
    errs('{{< fillin question="Convert $126^\\circ$ to radians." answer="\\frac{7\\pi}{10}" answerForm="radians" hint="Multiply by $\\tfrac{\\pi}{180}$." >}}')
      .filter((e) => /unicode math character|degree glyph/.test(e)),
    [],
  );
  // Temperature is prose, not mathematics, and keeps its degree sign.
  assert.deepEqual(
    errs('{{< fillin question="A turkey leaves the oven at 165°F and cools in a 75°F room. Find $T$." answer="1" hint="Use the model." >}}')
      .filter((e) => /unicode math character|degree glyph/.test(e)),
    [],
  );
  // A FIGURE label has no typesetter behind it, so `30°` is correct there —
  // and the rule is scoped to exercise strings, so it never sees a spec.
  assert.deepEqual(
    errs('{{< apfigure kind="graph" >}}\n{"ariaLabel":"An angle.","texts":[{"at":[1,1],"text":"135°"}]}\n{{< /apfigure >}}')
      .filter((e) => /unicode math character|degree glyph/.test(e)),
    [],
  );
});

// ---- an arithmetic prompt is trivially satisfiable without answerForm ------
// "Add: $3+5$" prints an expression worth exactly its own answer. The playbook
// used to call this inherent to CAS grading; it is not — `decimal` rejects it.
test('an arithmetic prompt is trivially satisfiable without answerForm', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const arith = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Compute it." >}}`;

  for (const [question, answer, reason] of [
    ['Add: $3+5$.', '8', 'a bare arithmetic prompt is passable by retyping'],
    ['Multiply: $-6 \\cdot 8$.', '-48', 'so is a product'],
    // Both of these used to sit in the "must not fire" table below, on the
    // premise that CAS grading made them unavoidable. It does not: `decimal`
    // rejects the printed expression while accepting the answer, so they are
    // ordinary fixable defects and the exemption was wrong.
    ['Divide, then check by multiplying: $\\tfrac{91{,}881}{9}$', '10209',
      'a printed fraction stating a division is still passable by retyping'],
    ['Simplify: $9 + 5^3 - [4(9+3)]$.', '86', 'nor is a longer order-of-operations expression'],
  ]) {
    assert(lint(arith(question, answer)).some(trivial), reason);
  }

  assert.equal(
    lint(arith('Add: $3+5$.', '8', 'decimal')).filter(trivial).length,
    0,
    'answerForm="decimal" rules the printed arithmetic out',
  );
  assert.equal(
    lint(arith('Simplify: $(3^8)^2$. Write the answer as a power of 3.', '3^{16}', 'single-power')).filter(trivial).length,
    0,
    'answerForm="single-power" rules a printed nested power out',
  );

  // A numeral radical span IS an algebraic subject — the widening the
  // simplified-radical retrofit promised. Each fires bare and is silenced by
  // the token that names its target shape, including the tightened
  // simplified-radical (arithmetic under the root, a signed perfect power,
  // and a same-index numeral-radical product all reject now).
  for (const [question, answer, form, reason] of [
    ['Simplify: $\\sqrt{32} - \\sqrt{18}$.', '\\sqrt{2}', 'simplified-radical',
      'a numeral radical difference grades equal to its combined form'],
    ['Simplify: $\\sqrt{64 + 225}$.', '17', 'decimal',
      'unevaluated arithmetic under the root grades equal to its value'],
    ['Simplify: $\\sqrt{\\tfrac{25}{16}}$.', '\\tfrac{5}{4}', 'fraction lowest-terms',
      'a numeral fraction under the root grades equal to its root'],
    ['Simplify: $\\sqrt{3} \\cdot \\sqrt{6}$.', '3\\sqrt{2}', 'simplified-radical',
      'a product of same-index numeral radicals grades equal to its product'],
    ['Simplify: $\\sqrt[3]{-125}$.', '-5', 'decimal',
      'the perfect-power scan reads through the sign'],
    ['Find the sum $\\sum_{i=1}^{30}(6i-4)$.', '2670', 'decimal',
      'a sigma span is a subject — its bounds are structure, not a relation'],
  ]) {
    assert(lint(arith(question, answer)).some(trivial), reason);
    assert.equal(
      lint(arith(question, answer, form)).filter(trivial).length,
      0,
      `answerForm=${JSON.stringify(form)} rules the printed span out: ${reason}`,
    );
    assert.equal(checkAnswer(answer, answer, { form }), 'correct',
      `answerForm=${JSON.stringify(form)} still accepts the exercise's own answer`);
  }

  // Must NOT fire: a variable prompt prints no bare arithmetic, and a word
  // problem whose answer happens to equal a printed quantity is an incidental
  // collision the learner cannot exploit — they cannot know which to copy.
  for (const [question, answer, reason] of [
    ['Evaluate $3ab^2$ when $a = -2$ and $b = 3$.', '-54', 'a variable prompt contributes no arithmetic span'],
    ['Jazmine ran $8$ miles and biked $24$ miles in $3$ hours, biking $4$ mph faster than she ran. Find her running speed in mph.', '8',
      'an application answer colliding with a printed quantity is incidental'],
  ]) {
    assert.equal(lint(arith(question, answer)).filter(trivial).length, 0, reason);
  }
});

// ---- a prompt restated with the operation not carried out -------------------
// The span extractors above all ask "is something printed here also the
// answer?". That misses the family where the hazard is a COMBINATION of two
// printed spans: "For $f(x)=A$ and $g(x)=B$, find $(f+g)(x)$" prints nothing
// equal to the answer, yet `(A)+(B)` — the operation written but not performed
// — grades correct, so the learner never combines a like term. Measured
// against the real grader before these extractors existed, three such prompts
// in intermediate-algebra ch. 5 accepted their own restatement.
test('a prompt restated with the operation not carried out is trivially satisfiable', () => {
  const restated = (error) => error.includes('operation written but not carried out');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Combine like terms." >}}`;

  const FG = 'For functions $f(x)=2x^2-4x+1$ and $g(x)=5x^2+8x+3$';

  // Fires: each prompt is passable by writing the operation out unperformed.
  for (const [question, answer, reason] of [
    [`${FG}, find $(f+g)(x)$.`, '7x^2 + 4x + 4', 'a function sum is passable as the uncombined sum'],
    [`${FG}, find $(f-g)(x)$.`, '-3x^2 - 12x - 2', 'and a function difference as the uncombined difference'],
    ['For $f(x)=x-1$ and $g(x)=4x^2+3x-5$, find $(f\\cdot g)(x)$.', '4x^3-x^2-8x+5',
      'a function product is passable as the unmultiplied product'],
    ['For $f(x)=x^2-15x+54$ and $g(x)=x-9$, find $\\left(\\tfrac{f}{g}\\right)(x)$.', 'x-6',
      'an exactly-dividing function quotient is passable as the undivided fraction'],
    ['Subtract $(9x^2+2)$ from $(12x^2-x+6)$.', '3x^2 - x + 4',
      'subtract-from is passable as the uncombined difference, in the stated order'],
    ['Use synthetic division to find the quotient when $x^3-3x^2-4x+12$ is divided by $x+2$.', 'x^2-5x+6',
      'an exact division is passable as the undivided fraction'],
  ]) {
    assert(lint(fillin(question, answer)).some(restated), reason);
  }

  // Silenced by the token, and exercised rather than trusted: the same token
  // must still accept the real answer, or it would be rejecting sound content.
  for (const [question, answer, form] of [
    [`${FG}, find $(f+g)(x)$.`, '7x^2 + 4x + 4', 'no-like-terms'],
    ['Subtract $(9x^2+2)$ from $(12x^2-x+6)$.', '3x^2 - x + 4', 'no-like-terms'],
    ['Use synthetic division to find the quotient when $x^3-3x^2-4x+12$ is divided by $x+2$.', 'x^2-5x+6', 'expanded'],
  ]) {
    assert.equal(lint(fillin(question, answer, form)).filter(restated).length, 0,
      `answerForm=${JSON.stringify(form)} rules the restatement out`);
    assert.equal(checkAnswer(answer, answer, { form }), 'correct',
      `answerForm=${JSON.stringify(form)} still accepts the exercise's own answer`);
  }

  // Must NOT fire.
  for (const [question, answer, reason] of [
    [`${FG}, find $(f+g)(2)$.`, '40',
      'an ask evaluated at a number is answered by a number no restatement equals'],
    ['Use the Remainder Theorem to find the remainder when $f(x)=x^3-4x-9$ is divided by $x+2$.', '-9',
      'a remainder ask names no quotient, so no fraction candidate is built'],
    ['For functions $f(x)=2x^2-4x+1$ and $g(x)=5x^2+8x+3$, find $g(x)$.', '5x^2+8x+3',
      'naming one function back is not a combination ask'],
    ['Divide: $\\tfrac{54a^2b^3}{-6ab^5}$.', '-\\frac{9a}{b^2}',
      'a single printed quotient span composes nothing — one operand, not two'],
  ]) {
    assert.equal(lint(fillin(question, answer)).filter(restated).length, 0, reason);
  }

  // A division leaving a nonzero remainder is safe on its own arithmetic: the
  // fraction is not equal to the quotient, so the grader rejects it and the
  // rule stays silent without needing a phrasing exception.
  assert.equal(
    lint(fillin('Use synthetic division to find the quotient when $2x^3-11x^2+16x-12$ is divided by $x-4$.', '2x^2-3x+4'))
      .filter(restated).length,
    0,
    'a nonzero remainder makes the restatement genuinely incorrect, not merely mis-shaped',
  );
});

// ---- the "write it in standard form" class (§6, eighth shape) --------------
// Completing the square (or dividing to reach `…=1`) changes the shape, not
// the value, so the printed equation grades equal to its own standard form.
// The verb feeds printed EQUATION spans — the span shape every other extractor
// excludes — and a definition span `f(x)=RHS` contributes its bare RHS too,
// because the learner answers without the label.
test('a standard-form prompt is trivially satisfiable without answerForm', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Complete the square." >}}`;

  for (const [question, answer, form, reason] of [
    ['Write $y=2x^2+4x+5$ in standard form.', '2(x+1)^2+3', 'vertex-form',
      'a vertical parabola grades equal to its own vertex form'],
    ['ⓐ Write $x=-4y^2-16y-12$ in standard form and ⓑ graph it.', '-4(y+2)^2+4', 'vertex-form',
      'the horizontal orientation is the same shape in the other variable'],
    ['Rewrite $f(x)=2x^2-8x+3$ in the $f(x)=a(x-h)^2+k$ form by completing the square.', '2(x-2)^2-5', 'vertex-form',
      'the spelled-out template is the same ask, and the hazard is the definition\'s bare RHS'],
    ['Write $9x^2+16y^2=144$ in standard form.', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form',
      'an ellipse grades equal to its divided-through form'],
    ['Write $9x^2-16y^2+18x+64y-199=0$ in standard form.', '\\frac{(x+1)^2}{16}-\\frac{(y-2)^2}{9}=1', 'conic-standard-form',
      'a general-form hyperbola grades equal to its standard form'],
    ['Write $x^2+y^2+10x+6y+30=0$ in standard form.', '(x+5)^2+(y+3)^2=4', 'circle-standard-form',
      'a general-form circle grades equal to its standard form'],
    ['Use properties of logarithms to write $\\log_5 25ab$ as a sum of logarithms, simplifying if possible.',
      '2+\\log_5 a+\\log_5 b', 'expanded-logarithms',
      'a compound-argument logarithm grades equal to its expansion'],
  ]) {
    assert(lint(fillin(question, answer)).some(trivial), reason);
    assert.equal(
      lint(fillin(question, answer, form)).filter(trivial).length,
      0,
      `answerForm=${JSON.stringify(form)} rules the printed equation out: ${reason}`,
    );
    assert.equal(checkAnswer(answer, answer, { form }), 'correct',
      `answerForm=${JSON.stringify(form)} still accepts the exercise's own answer`);
  }

  // Must NOT fire: "standard form" prompts that print no bare two-sided
  // equation contribute no candidate — the extractor, not the verb, is the
  // gate that keeps them out.
  for (const [question, answer, reason] of [
    ['Write in standard form: fifty-three million, eight hundred nine thousand, fifty-one.', '53809051',
      'the prealgebra number-words ask prints no equation span'],
    ['Write the standard form of the equation of the circle with radius $6$ and center $(0,0)$.', 'x^2+y^2=36',
      'a construction ask prints values, not an equation to restate'],
  ]) {
    assert.equal(lint(fillin(question, answer)).filter(trivial).length, 0, reason);
  }
});

// ---- the logarithmic→exponential conversion closed at the GRADER ----------
// This class used to sit in the table above, justified as "two true statements
// grade equal, so only the notation separates them" — the closed-equation path
// compared truth values, so `3=\log_7 343` graded `correct` against `343=7^3`
// and `answerForm` was the only thing refusing it. That comparison also made
// `1+1=2` grade correct against the same key, which no token could ever catch,
// so the path now compares the two equations SIDE BY SIDE. The printed prompt
// is refused on value alone, and the lint no longer has a hazard to report.
test('a logarithmic-to-exponential prompt is no longer trivially satisfiable', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const question = 'Convert the equation from logarithmic to exponential form: $3=\\log_7 343$.';
  const answer = '343=7^3';

  // The sides carry it: `3=\log_7 343` is 3 and 3, `343=7^3` is 343 and 343.
  assert.equal(checkAnswer('3=\\log_7 343', answer, {}), 'incorrect');
  assert.equal(checkAnswer('1+1=2', answer, {}), 'incorrect');
  assert.equal(checkAnswer(answer, answer, {}), 'correct');
  assert.equal(checkAnswer('7^3=343', answer, {}), 'correct'); // either orientation

  // …so the prompt no longer needs `answerForm` to be safe. The token stays
  // valid and keeps accepting the answer; it is simply no longer load-bearing.
  const fillin = (form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Rewrite it." >}}`;
  assert.equal(lint(fillin()).filter(trivial).length, 0);
  assert.equal(lint(fillin('exponential-form')).filter(trivial).length, 0);
  assert.equal(checkAnswer(answer, answer, { form: 'exponential-form' }), 'correct');
});

// ---- the "find the exact value" class, over trigonometry and angles --------
// $\cos\left(\tfrac{\pi}{4}\right)$ IS $\tfrac{\sqrt2}{2}$ to the engine, and
// $225^\circ$ IS $\tfrac{5\pi}{4}$ — `^\circ` is an exact operator, not
// decoration. So both asks print their own answers. Neither span reaches the
// numeric extractor: it skips `\pi` by design, and an angle in degrees is not
// a bare numeral either, so each class needs its own verb and extractor.
test('an exact-value trig or angle-conversion prompt is passable by retyping', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Use the unit circle." >}}`;

  // An identity in a letter keyed a number is closed by the grader itself:
  // the printed `\\sin^2 x+\\cos^2 x` retyped against `1` is `form` ("the
  // answer is a number"), token or no token (December 14, 2026).
  assert.equal(lint(fillin('Simplify $\\sin^2 x+\\cos^2 x$.', '1')).filter(trivial).length, 0);
  assert.equal(lint(fillin('Simplify $\\sin^2 x+\\cos^2 x$.', '1', 'evaluated-trig')).filter(trivial).length, 0);

  for (const [question, answer, form, reason] of [
    ['Find the exact value of $\\cos\\left(\\frac{\\pi}{4}\\right)$.', '\\frac{\\sqrt{2}}{2}', 'evaluated-trig',
      'the printed cosine evaluates to its own key'],
    ['Find the exact value of $\\sec\\left(\\frac{\\pi}{3}\\right)$.', '2', 'evaluated-trig',
      'the reciprocal functions are the same hazard'],
    ['Evaluate $\\sin^{-1}\\left(\\frac{1}{2}\\right)$.', '\\frac{\\pi}{6}', 'evaluated-trig',
      'an inverse application is unevaluated ink too'],
    ['Convert $\\frac{5\\pi}{4}$ radians to degrees.', '225^\\circ', 'degrees',
      'the engine grades the two spellings of one angle equal'],
    ['Convert $225^\\circ$ to radians.', '\\frac{5\\pi}{4}', 'radians',
      'and equal in the other direction, so the mirror ask needs the mirror token'],
  ]) {
    assert(lint(fillin(question, answer)).some(trivial), reason);
    assert.equal(
      lint(fillin(question, answer, form)).filter(trivial).length,
      0,
      `answerForm=${JSON.stringify(form)} rules the printed span out: ${reason}`,
    );
    assert.equal(checkAnswer(answer, answer, { form }), 'correct',
      `answerForm=${JSON.stringify(form)} still accepts the exercise's own answer`);
  }

  // Must NOT fire. The extractors take constant arguments only, so every ask
  // whose printed trigonometry carries a variable stays sound and untagged —
  // amplitude, period and identity prompts are the bulk of a periodic-functions
  // section, and a rule that conscripted them would fire on sound content.
  for (const [question, answer, reason] of [
    ['Find the amplitude of $y=3\\sin(2x)$.', '3', 'the printed span is a definition in a variable'],
    ['Find the period of $y=\\sin(2x)$.', '\\pi', 'the key is a constant the printed span never equals'],
    ['A wheel turns through $\\frac{5\\pi}{4}$ radians. How many radians is that?', '\\frac{5\\pi}{4}',
      'no conversion is asked, so the angle extractor is never reached'],
  ]) {
    assert.equal(lint(fillin(question, answer)).filter(trivial).length, 0, reason);
  }
});

// ---- an equation answer makes printed equations retype hazards -------------
// Equation-equivalence grading accepts every restatement whose
// moved-to-one-side form is proportional, so "Solve $7x+y=11$ for $y$"
// authored `y=11-7x` is passable by retyping the printed formula until
// `solved:y` rules the unrearranged shape out.
test('a solve-for-a-variable prompt is passable by retyping without answerForm', () => {
  const trivial = (error) => error.includes('printed in the question');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Isolate the variable." >}}`;
  assert(
    lint(fillin('Solve the formula $7x + y = 11$ for $y$.', 'y=11-7x')).some(trivial),
    'the printed formula grades equal to the equation-shaped key',
  );
  assert.equal(
    lint(fillin('Solve the formula $7x + y = 11$ for $y$.', 'y=11-7x', 'solved:y')).filter(trivial).length,
    0,
    'solved:y rules the unrearranged formula out',
  );
  assert.equal(checkAnswer('y=11-7x', 'y=11-7x', { form: 'solved:y' }), 'correct',
    'solved:y still accepts the exercise\'s own answer');
  assert.equal(
    lint(fillin('Find an equation of a line parallel to $y=4x+2$ that contains the point $(1,2)$.', 'y = 4x - 2'))
      .filter(trivial).length,
    0,
    'a printed line that is a DIFFERENT line from the key is no hazard',
  );
});

// ---- composition and page-context combinations ------------------------------
// `(f\circ g)(x)` is passable as the outer definition with the inner one
// substituted but not simplified, and the definitions may be printed in page
// prose outside any one question ("For the next three questions, use …").
test('a composition ask with page-context definitions is trivially satisfiable', () => {
  const restated = (error) => error.includes('operation written but not carried out');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const PREFACE = 'For the next three questions, use $f(x)=6x+1$ and $g(x)=8x-3$.\n\n';
  const fillin = (question, answer, form = '') =>
    `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Substitute, then simplify." >}}`;

  for (const [question, answer, form, reason] of [
    ['Find $(f\\circ g)(x)$.', '48x-17', 'distributed no-like-terms',
      'a composition is passable as the substituted-but-unsimplified form'],
    ['Find $(g\\circ f)(x)$.', '48x+5', 'distributed no-like-terms',
      'the composition order follows the ask'],
    ['Find $(f\\cdot g)(x)$.', '48x^2-10x-3', 'distributed no-like-terms',
      'prose definitions reach the product ask too'],
  ]) {
    assert(lint(PREFACE + fillin(question, answer)).some(restated), reason);
    assert.equal(
      lint(PREFACE + fillin(question, answer, form)).filter(restated).length,
      0,
      `answerForm=${JSON.stringify(form)} rules the restatement out`,
    );
    assert.equal(checkAnswer(answer, answer, { form }), 'correct',
      `answerForm=${JSON.stringify(form)} still accepts the exercise's own answer`);
  }

  // Names and variables other than f/g of x reach the rule too, exactly as
  // verify-answers.mjs reads any single-letter definition.
  assert(
    lint(fillin('Given $p(t)=6t+1$ and $q(t)=8t-3$, find $(p\\circ q)(t)$.', '48t-17')).some(restated),
    'a p/q composition in t builds the substituted-but-unsimplified candidate',
  );

  // `(fg)(x)` juxtaposition is the product ask, with in-question definitions.
  assert(
    lint(fillin('Given $f(x)=x-1$ and $g(x)=x^2-1$, find and simplify $(fg)(x)$.', 'x^3-x^2-x+1')).some(restated),
    'the juxtaposed product ask builds the unmultiplied product',
  );
  assert.equal(
    lint(fillin('Given $f(x)=x-1$ and $g(x)=x^2-1$, find and simplify $(fg)(x)$.', 'x^3-x^2-x+1', 'expanded'))
      .filter(restated).length,
    0,
    'answerForm="expanded" rules the unmultiplied product out',
  );

  // A definition wrapped across a source line is still a definition — the
  // math spans deliberately allow newlines, and FUNCTION_DEF_RE must read
  // them exactly as verify-answers.mjs's DEFINITION_RE does, or the hazard
  // check silently skips the exercise.
  assert(
    lint(fillin('Given $f(x)=x^2\n-1$ and $g(x)=x-1$, find and simplify $(fg)(x)$.', 'x^3-x^2-x+1')).some(restated),
    'a newline inside a printed definition does not hide the combination hazard',
  );

  // A composition evaluated at a number is answered by a number no
  // substitution of the definitions equals.
  assert.equal(
    lint(PREFACE + fillin('Find $(f\\circ g)(2)$.', '79')).filter(restated).length,
    0,
    'an ask evaluated at a number builds no candidate',
  );

  // The nested-application phrasing `f(g(x))` — how the precalculus sections
  // write a composition at least as often as `(f\circ g)(x)`. It was outside
  // the rule until August 9, 2026, and three authored exercises passed by
  // retyping the substitution because of it.
  const NESTED = 'Given $f(x)=2x^2+1$ and $g(x)=3x+5$, find and simplify $f(g(x))$.';
  assert(
    lint(fillin(NESTED, '18x^2+60x+51')).some(restated),
    'the nested-application phrasing builds the substituted-but-unexpanded candidate',
  );
  // Since the Elementary Algebra chapter 2–6 re-review (September 27, 2026)
  // `expanded` refuses a power of a parenthesised group, so the
  // substituted-but-unexpanded 2(3x+5)^2+1 no longer passes it.
  assert.equal(
    lint(fillin(NESTED, '18x^2+60x+51', 'expanded')).filter(restated).length,
    0,
    '"expanded" alone now rules it out — 2(3x+5)^2+1 keeps a power of a group',
  );
  assert.equal(
    lint(fillin(NESTED, '18x^2+60x+51', 'expanded distributed')).filter(restated).length,
    0,
    'adding "distributed" rules the unexpanded square out',
  );
  assert.equal(checkAnswer('18x^2+60x+51', '18x^2+60x+51', { form: 'expanded distributed' }), 'correct',
    'the tightened form still accepts the exercise\'s own answer');
  assert.equal(
    lint(fillin('Given $f(x)=2x^2+1$ and $g(x)=3x+5$, find $f(g(2))$.', '243')).filter(restated).length,
    0,
    'a nested application evaluated at a number builds no candidate',
  );

  // A built candidate that IS the answer means the ask left no operation to
  // carry out: substituting $x^2+3$ into $\sqrt{x}+2$ produces the answer
  // itself, so writing it is the correct response and no form should reject
  // it. The comparison must be structural — `2(3x+5)^2+1` equals
  // `18x^2+60x+51` in value, and silencing on value would close the class.
  assert.equal(
    lint(fillin(
      'Given $f(x)=\\sqrt{x}+2$ and $g(x)=x^2+3$, find and simplify $f(g(x))$.',
      '\\sqrt{x^2+3}+2',
      'no-like-terms',
    )).filter(restated).length,
    0,
    'a pure-substitution ask is sound content, not a restatement hazard',
  );
});

// ---- a slash quotient followed by juxtaposition mis-parses ------------------
// `-1/20(x-20)^2+20` is read as `-1/(20(x-20)^2)+20`, so the authored value is
// not the intended one and the learner who types the intended `\frac` form is
// marked wrong. Both sides of every self-check mis-parse identically, which is
// why only a lint on the written answer can catch it.
test('a slash quotient followed by a juxtaposed factor is rejected', () => {
  const slash = (error) => error.includes('slash quotient');
  const lint = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors;
  const fillin = (answer) =>
    `{{< fillin question="Find the equation of the arch." answer="${answer}" hint="Vertex first." >}}`;

  for (const [answer, reason] of [
    ['-1/20(x-20)^2+20', 'a parenthesized factor after the denominator'],
    ['y=1/2x-5/2', 'a variable directly after the denominator'],
    ['1/2\\pi', 'a macro directly after the denominator'],
  ]) {
    assert(lint(fillin(answer)).some(slash), reason);
  }
  for (const [answer, reason] of [
    ['-\\frac{1}{20}(x-20)^2+20', 'an explicit \\frac coefficient is unambiguous'],
    ['-5/2', 'a bare slash fraction has nothing juxtaposed'],
    ['(x+3)/(x-2)', 'a parenthesized denominator is grouped, not juxtaposed'],
  ]) {
    assert.equal(lint(fillin(answer)).filter(slash).length, 0, reason);
  }
});

// ---- an unbraced multi-digit exponent grades as a different value ----------
// TeX reads `y^10` as `y^1` followed by a literal `0`. Self-grading cannot see
// this (the answer is compared against itself) and a correct `answerDisplay`
// hides it from visual review, so only the lint stands between the defect and
// a learner who types the right thing and is told they are wrong.
test('an unbraced multi-digit exponent grades as a different value', () => {
  const expFillin = (answer) => `{{< fillin question="Simplify: $y^{20} / y^{10}$." answer="${answer}" hint="Subtract the exponents." >}}`;
  const errorsFor = (answer) => lintHugo(expFillin(answer), 'content/math/book/01-chapter/01-section.md')
    .errors.filter((error) => error.includes('unbraced multi-digit exponent'));
  for (const [answer, reason] of [
    ['y^10', 'a bare two-digit exponent is an error'],
    ['7^14', 'the same defect on a numeric base is an error'],
    ['3x^{2}y^100', 'the rule finds the defect inside a longer expression'],
  ]) {
    assert.equal(errorsFor(answer).length, 1, reason);
  }
  for (const [answer, reason] of [
    ['y^{10}', 'a braced multi-digit exponent is correct and must not fire'],
    ['y^2', 'a single-digit exponent needs no braces'],
    ['x^{20}y^{11}', 'several braced multi-digit exponents stay clean'],
    ['10^{-3}', 'a braced negative exponent is unaffected by this rule'],
  ]) {
    assert.equal(errorsFor(answer).length, 0, reason);
  }
});

// ---- an unbraced multi-digit radicand renders and grades as a different value
// TeX's `\sqrt` takes one token, so `\sqrt17` is `\sqrt1` followed by `7`: a
// Precalculus knowledge-check key rendered √1·7 and graded as 7 (October 12,
// 2026). The key is read in the fill-in rules, every other spelling in page
// math; a digit then a letter (`\sqrt3x`, √3·x) is the meaning intended.
test('an unbraced multi-digit radicand renders and grades as a different value', () => {
  const radicand = (source) => lintHugo(source, 'content/math/book/01-chapter/01-section.md')
    .errors.filter((error) => error.includes('unbraced multi-digit radicand'));
  const keyed = (answer, display = '$\\sqrt{17}$') => `{{< fillin question="Simplify: $\\sqrt{68}/2$." answer="${answer}" answerDisplay="${display}" hint="Factor out 4." >}}`;
  for (const [source, reason] of [
    [keyed('\\sqrt17'), 'a bare two-digit radicand in the key is an error'],
    [keyed('2\\sqrt[3]{2}+\\sqrt[3]25'), 'an indexed radical takes one token too'],
    [keyed('\\sqrt{17}', '$\\sqrt17$'), 'the answerDisplay is page math'],
    ['The length is $\\sqrt 17$ units.\n', 'prose math, with a space before the digits'],
    ['{{< multiplechoice question="Which is exact?" options="$\\sqrt{17}$|$\\sqrt17$" answer="$\\sqrt{17}$" hint="Braces." >}}\n', 'a multiple-choice option'],
  ]) {
    assert.equal(radicand(source).length, 1, reason);
  }
  for (const [source, reason] of [
    [keyed('\\sqrt{17}'), 'a braced radicand is correct'],
    [keyed('\\sqrt2'), 'a single-digit radicand needs no braces'],
    ['The sides are $s,\\sqrt3s,2s$ and $2\\sqrt3x$.\n', 'a digit then a letter is the intended √3·s'],
    [keyed('\\sqrt[3]{25}', '$\\sqrt[3]{25}$'), 'a braced indexed radicand is correct'],
  ]) {
    assert.equal(radicand(source).length, 0, reason);
  }
});

// ---- a categorical answer encoded as a number belongs in multiplechoice ----
// The learner is choosing among named alternatives; a numeric fill-in grades a
// legend rather than the choice and accepts a coin-flip guess.
test('a categorical answer encoded as a number belongs in multiplechoice', () => {
  for (const [source, reason] of [
    [listFillin('Is 7248 divisible by $5$? Answer $1$ for yes or $0$ for no.', '0'),
      'a yes/no answer encoded as 1/0 is a multiple-choice question'],
    [listFillin('Is $\\sqrt{17}$ rational or irrational? Enter $1$ if rational, $0$ if irrational.', '0'),
      'two code clauses map digits to named alternatives'],
    [listFillin('In which quadrant does the point $(-4, 6)$ lie? Enter the quadrant number as a digit (1, 2, 3, or 4).', '2'),
      'a quadrant number is a coded category, not a computed value'],
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('encodes a categorical answer')),
      reason,
    );
  }
});
test('a units convention naming a number is not an answer legend', () => {
  for (const [source, reason] of [
    [listFillin('Translate and solve: 110 is what percent of 88? Give the percent as a number (e.g. enter 40 for 40%).', '125'),
      'one clause naming a number is a units convention, not an answer legend'],
    [listFillin('Malik has \\$840 saved. The trip costs \\$525 for airfare and \\$780 for food. How many hours must he tutor at \\$45 per hour?', '11'),
      'a price list in a word problem is not a pair of answer codes'],
  ]) {
    assert.equal(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .filter((error) => error.includes('encodes a categorical answer')).length,
      0,
      reason,
    );
  }
});

// ---- digit grouping ignores invisible \phantom spacing ---------------------
// Long-division layouts align columns with runs like \phantom{0000}; grouping
// those digits would misreport a number the reader never sees and shift the
// alignment they exist to produce.
test('digit grouping ignores invisible \\phantom spacing', () => {
  assert.equal(
    lintHugo('$$\\begin{array}{r} 22\\,\\overline{\\smash{)}\\,43.00000} \\\\ \\phantom{22\\,\\overline{\\smash{)}\\,}}\\phantom{0000}120 \\end{array}$$', 'content/math/book/01-chapter/01-section.md')
      .errors.filter((error) => error.includes('ungrouped')).length,
    0,
    'digits inside \\phantom{…} are invisible spacing, not numbers to group',
  );
  assert(
    lintHugo('$12345$', 'content/math/book/01-chapter/01-section.md')
      .errors.some((error) => error.includes('ungrouped 5-digit number 12345')),
    'a real ungrouped number is still reported once \\phantom is masked',
  );
});

test('a redundant print part label in a Simplify prompt is rejected', () => {
  for (const label of ['(a)', 'b)', 'ⓒ']) {
    const source = fillin(`Simplify: ${label} $x+x$.`);
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('print part label')),
      `expected redundant Simplify label lint for ${JSON.stringify(label)}`,
    );
  }
  assert.equal(
    lintHugo(fillin('Simplify $x+x$.'), 'content/math/book/01-chapter/01-section.md').errors.length,
    0,
    'a standalone Simplify prompt without a print part label is valid',
  );
});

test('a legacy static answer reveal is rejected', () => {
  assert(
    lintHugo('<details><summary>Check answer</summary>$4$</details>', 'content/math/book/01-chapter/01-section.md').errors
      .some((error) => error.includes('legacy “Check answer”')),
    'expected legacy static answer-reveal lint',
  );
  assert.equal(
    lintHugo('<details><summary>Read a definition</summary>Supporting prose.</details>', 'content/math/book/01-chapter/01-section.md').errors.length,
    0,
    'ordinary disclosure content is not an answer control',
  );
  assert.equal(
    lintHugo('```\n<details><summary>Check answer</summary></details>\n```', 'content/math/book/01-chapter/01-section.md').errors.length,
    0,
    'documentation examples of legacy markup are masked',
  );
});
test('an active shortcode in a Markdown code span is rejected', () => {
  assert(
    lintHugo('Use `{{< fillin question="Example" answer="1" >}}`.', 'content/docs/example.md').errors
      .some((error) => error.includes('active Hugo shortcode syntax')),
    'active shortcodes in Markdown code spans must fail before Hugo expands them',
  );
  assert.equal(
    lintHugo('Use `{{</* fillin question="Example" answer="1" */>}}`.', 'content/docs/example.md').errors.length,
    0,
    'comment-escaped shortcode examples are safe to publish',
  );
});

test('a chapter landing needs descriptive section bullets', () => {
  const chapterFrontmatter = `---
title: Functions
description: A chapter about functions.
source_chapter: "3"
weight: 3
---
`;
  const validChapterSections = `${chapterFrontmatter}
## Sections

- **Understand Functions** — identify inputs, outputs, domains, and ranges.
- **Graph Functions and
  Relations** — interpret graphs and apply the vertical line test.

---

${ATTRIBUTION}
`;
  assert.equal(
    lintHugo(validChapterSections, 'content/math/book/03-functions/_index.md').errors.length,
    0,
    'chapter landing accepts descriptive multiline section bullets',
  );
  const scaffoldedChapterFrontmatter = `---
title: Functions
description: A chapter about functions.
source_chapter: "3"
authoring_status: scaffolded
weight: 3
---
`;
  assert.equal(
    lintHugo(
      `${scaffoldedChapterFrontmatter}\n## Sections\n\nNo section pages are published yet.\n\n${ATTRIBUTION}\n`,
      'content/math/book/03-functions/_index.md',
    ).errors.length,
    0,
    'a scaffolded chapter landing may carry an empty Sections overview',
  );
  assert(
    lintHugo(
      `${chapterFrontmatter}\n## Sections\n\nNo section pages are published yet.\n`,
      'content/math/book/03-functions/_index.md',
    ).errors.some((error) => error.includes('has no section bullets')),
    'an undeclared chapter landing still needs section bullets',
  );
  assert(
    lintHugo(
      `${scaffoldedChapterFrontmatter}\n## Sections\n\n- **Understand Functions**\n`,
      'content/math/book/03-functions/_index.md',
    ).errors.some((error) => error.includes('must be `- **Title** — concise description`')),
    'a scaffolded chapter landing still validates any bullets it does have',
  );

  for (const [source, expected] of [
    [chapterFrontmatter, 'missing a `## Sections`'],
    [`${chapterFrontmatter}\n## Sections\n\n- **Understand Functions**\n`, 'must be `- **Title** — concise description`'],
    [`${chapterFrontmatter}\n## Sections\n\n- **3.1 Understand Functions** — identify inputs and outputs.\n`, 'print section number'],
  ]) {
    assert(
      lintHugo(source, 'content/math/book/03-functions/_index.md').errors
        .some((error) => error.includes(expected)),
      `expected chapter overview lint containing ${JSON.stringify(expected)}`,
    );
  }
});

test('TeX prose without explicit spacing is rejected', () => {
  for (const source of [
    String.raw`$$\text{If} n^2=m.$$`,
    String.raw`$$\text{square}\text{root}$$`,
  ]) {
    assert(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors
        .some((error) => error.includes('TeX prose')),
      `expected TeX prose-spacing lint for ${JSON.stringify(source)}`,
    );
  }
});
test('explicitly spaced TeX prose is accepted', () => {
  for (const source of [
    String.raw`$$\text{If }n^2=m.$$`,
    String.raw`$$\text{If}\ n^2=m.$$`,
    String.raw`$$\text{square}\ \text{root}$$`,
    String.raw`$$\textbf{P}\text{arentheses}$$`,
    String.raw`$$x\text{-axis}$$`,
  ]) {
    assert.equal(
      lintHugo(source, 'content/math/book/01-chapter/01-section.md').errors.length,
      0,
      `unexpected TeX prose-spacing lint for ${JSON.stringify(source)}`,
    );
  }
});

// ---- objectives callout ------------------------------------------------------
test('the objectives callout shape is enforced', () => {
  const sectionPath = 'content/math/book/01-chapter/01-section.md';
  const listed = objectivesCallout(['Add whole numbers', 'Round whole numbers']);

  const practiceBody = `## Practice\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}\n\n### Round whole numbers\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`;

  assert.equal(
    lintHugo(`${listed}\n\n## Teach\n\nProse.\n\n${practiceBody}`, sectionPath)
      .errors.filter((e) => e.includes('objective')).length,
    0,
    'a list-formatted objectives callout is valid',
  );
  // `validate-content` owns "every section has one"; this lint also runs over
  // authoring fragments, so it only objects when a Practice block needs the list.
  assert(
    lintHugo(
      `{{< callout type="info" >}}\n**By the end of this section, you will be able to:** add whole numbers, and round whole numbers.\n{{< /callout >}}\n\n${practiceBody}`,
      sectionPath,
    ).errors.some((e) => e.includes('one objective per Markdown list item')),
    'a Practice block above a prose objectives callout is an error — the groups cannot be checked',
  );
  assert.equal(
    lintHugo('## Teach\n\nProse.', sectionPath)
      .errors.filter((e) => e.includes('objectives callout')).length,
    0,
    'a fragment with no Practice block does not need the objectives list',
  );
  assert.equal(
    lintHugo(`${listed}\n\n${practiceBody}`, 'content/test.md')
      .errors.filter((e) => e.includes('objective')).length,
    0,
    'non-section pages are outside the objectives rule',
  );
});

// ---- section-final Practice block -------------------------------------------
test('the section-final Practice block is enforced', () => {
  const sectionPath = 'content/math/book/01-chapter/01-section.md';
  const keyTerms = '## Key terms\n\n**term** — definition.';
  const OBJECTIVES = ['Add whole numbers', 'Round whole numbers'];
  const head = objectivesCallout(OBJECTIVES);
  // Two objectives × 2 = 4, below the five-per-section floor, so the first
  // group carries the extra exercise that clears it.
  const practice = [
    '## Practice',
    '### Add whole numbers',
    [fillin('a1'), fillin('a2'), multiplechoice('a3')].join('\n\n'),
    '### Round whole numbers',
    [fillin('r1'), fillin('r2')].join('\n\n'),
  ].join('\n\n');

  const good = lintHugo(`${head}\n\n## Teach\n\nProse.\n\n${keyTerms}\n\n${practice}`, sectionPath);
  assert.equal(
    good.errors.length,
    0,
    `a grouped Practice block after Key terms is valid (cap exemption included): ${good.errors.join('; ')}`,
  );
  // Frontmatter is what makes a fixture a whole PAGE rather than an authoring
  // fragment, and only a whole page can be missing its Practice block.
  const FRONTMATTER = '---\ntitle: A Section\nweight: 1\n---\n';
  const missing = lintHugo(`${FRONTMATTER}\n${head}\n\n## Teach\n\nProse.\n\n${keyTerms}`, sectionPath);
  assert(
    missing.errors.some((e) => e.includes('no `## Practice` block')),
    'a section without a Practice block is an error — the retrofit finished August 9, 2026',
  );
  assert(
    missing.errors.some((e) => e.includes('at least 5 in total')),
    'the missing-block error states the section-specific minimum',
  );
  // The rule must not fire on an authoring fragment — a snippet under review,
  // or a fixture for another rule in this file — which has no frontmatter and
  // is not claiming to be a whole page. A real section cannot escape this way:
  // validate-content errors on missing frontmatter first.
  assert.equal(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n${keyTerms}`, sectionPath)
      .errors.filter((e) => e.includes('no `## Practice` block')).length,
    0,
    'a frontmatter-less fragment is not a page missing its Practice block',
  );
  assert(
    lintHugo(`${FRONTMATTER}\n${objectivesCallout(['O1', 'O2', 'O3', 'O4'])}\n\n## Teach\n\nProse.\n\n${keyTerms}`, sectionPath)
      .errors.some((e) => e.includes('at least 8 in total')),
    'the minimum scales with the objective count once 2 per objective exceeds the floor',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}\n\n### Round whole numbers\n\n${fillin('r1')}`,
      sectionPath,
    ).errors.some((e) => e.includes('`### Round whole numbers` has 1 interactive exercise(s)')),
    'a group with fewer than two exercises is an error',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n${fillin('loose')}\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2')].join('\n\n')}\n\n### Round whole numbers\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`,
      sectionPath,
    ).errors.some((e) => e.includes('sits above the first `### ` group')),
    'an exercise outside any objective group is an error',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}`,
      sectionPath,
    ).errors.some((e) => e.includes('no `### ` objective groups')),
    'an ungrouped Practice block is an error',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}\n\n### Estimate sums\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`,
      sectionPath,
    ).errors.some((e) => e.includes('it must be `### Round whole numbers`')),
    'a group title that is not the matching objective is an error',
  );

  // An objective ending in math keeps its period inside the math; the group
  // heading drops it there (Calculus Volume 2, 3.2: `$\\cos x.$`).
  const mathHead = head.replace('Round whole numbers', 'Add $\\sin x$ and $\\cos x.$');
  assert.notEqual(mathHead, head);
  const mathPage = (title) => `${mathHead}\n\n${keyTerms}\n\n## Practice\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}\n\n### ${title}\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`;
  assert(
    !lintHugo(mathPage('Add $\\sin x$ and $\\cos x$'), sectionPath).errors.some((e) => e.includes('it must be') || e.includes('ends with a period')),
    'a heading that drops the period inside its closing math matches its objective',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n### Round whole numbers\n\n${[fillin('r1'), fillin('r2'), fillin('r3')].join('\n\n')}\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2')].join('\n\n')}`,
      sectionPath,
    ).errors.some((e) => e.includes('matching the objectives callout in order')),
    'objective groups out of order are an error',
  );

  assert(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n### Add whole numbers\n\n${[fillin('a1'), fillin('a2')].join('\n\n')}\n\n### Round whole numbers\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`,
      sectionPath,
    ).errors.some((e) => e.includes('at least 5 are required')),
    'a two-objective section still needs five exercises overall',
  );

  // A long group may be divided by `#### ` sub-headings (Chemistry 1.6's
  // 49-item group, November 14, 2026). A sub-heading is a label: it is not
  // an objective group, it ends without punctuation, it labels at least two
  // exercises, and it is not repeated.
  const divided = (first, second = '#### Sums of three numbers') => `${head}\n\n${keyTerms}\n\n## Practice\n\n### Add whole numbers\n\n${first}\n\n${[fillin('a1'), fillin('a2')].join('\n\n')}\n\n${second}\n\n${[fillin('a3'), fillin('a4')].join('\n\n')}\n\n### Round whole numbers\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`;
  const subErrors = (page) => lintHugo(page, sectionPath).errors.filter((e) => /sub-heading|deeper than/.test(e));
  assert.deepEqual(subErrors(divided('#### Sums of two numbers')), [], 'sub-headings inside a group are not groups and pass');
  assert(
    !lintHugo(divided('#### Sums of two numbers'), sectionPath).errors.some((e) => e.includes('is not a section objective') || e.includes('it must be')),
    'a sub-heading is never read as an objective group',
  );
  assert(subErrors(divided('#### Sums of two numbers.')).some((e) => e.includes('ends with punctuation')), 'a sub-heading with a period is an error');
  assert(subErrors(divided('#### Sums of three numbers')).some((e) => e.includes('repeats another on this page')), 'a repeated sub-heading is an error');
  assert(subErrors(divided('##### Sums of two numbers')).some((e) => e.includes('deeper than `#### `')), 'a fifth-level heading in Practice is an error');
  assert(
    subErrors(divided('#### Sums of two numbers', `#### One more\n\n${fillin('a5')}\n\n#### Sums of three numbers`)).some((e) => e.includes('`#### One more` labels 1 exercise(s)')),
    'a sub-heading over a single exercise is an error',
  );

  assert.equal(
    lintHugo(
      `${head}\n\n${keyTerms}\n\n## Practice\n\n### add whole numbers.\n\n${[fillin('a1'), fillin('a2'), fillin('a3')].join('\n\n')}\n\n### Round  whole numbers\n\n${[fillin('r1'), fillin('r2')].join('\n\n')}`,
      sectionPath,
    ).errors.length,
    0,
    'group titles match objectives ignoring case, spacing, and trailing punctuation',
  );

  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n${practice}\n\n${keyTerms}`, sectionPath)
      .errors.some((e) => e.includes('before the end matter')),
    'Practice before Key terms is an error',
  );

  assert(
    lintHugo(`${head}\n\n${keyTerms}\n\n${practice}\n\n## More teaching\n\nProse.`, sectionPath)
      .errors.some((e) => e.includes('no heading may follow it')),
    'a heading after Practice is an error',
  );

  assert(
    lintHugo(`${head}\n\n${keyTerms}\n\n${practice}\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('more than one `## Practice`')),
    'duplicate Practice headings are an error',
  );

  assert.equal(
    lintHugo(`${head}\n\n## Key concepts\n\nSummary.\n\n${keyTerms}\n\n${practice}`, sectionPath).errors.length,
    0,
    'Key concepts counts as end matter where present',
  );

  assert.equal(
    lintHugo(`${head}\n\n## Key equations\n\n$E=mc^2$\n\n${keyTerms}\n\n${practice}`, sectionPath).errors.length,
    0,
    'Key equations counts as end matter where present',
  );
  assert(
    lintHugo(`${head}\n\n## Key equation\n\n$E=mc^2$\n\n${keyTerms}\n\n${practice}`, sectionPath).errors.length === 0,
    'the singular Key equation heading also counts as end matter',
  );
  assert(
    lintHugo(`${head}\n\n## Key equations\n\n$E=mc^2$\n\n${practice}\n\n${keyTerms}`, sectionPath)
      .errors.some((e) => e.includes('before the end matter')),
    'Practice between Key equations and Key terms is still before the end matter',
  );

  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n**Key terms.** A **widget** is a thing.\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('bold prose paragraph')),
    'a bold **Key terms.** prose paragraph is an error — end matter must be a heading',
  );
  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n${practice}\n\n## Key Concepts\n\nSummary.`, sectionPath)
      .errors.some((e) => e.includes('before the end matter')),
    'a title-case Key Concepts heading still counts as end matter for the ordering rule',
  );
  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n**Key Terms:** widget.\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('bold prose paragraph')),
    'a title-case bold Key Terms paragraph is also an error',
  );
  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n**Key terms:** widget, gadget.\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('bold prose paragraph')),
    'the colon form of the bold Key terms paragraph is also an error',
  );
  assert(
    !lintHugo(`${head}\n\n## Teach\n\nProse.\n\n**Key Forms for the Method of Undetermined Coefficients**\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('bold prose paragraph')),
    'a bold line that is a table\'s own title is not end matter (Calculus Volume 3, 7.2)',
  );
  assert(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n**Key Forms**\n\nProse, and no table.\n\n${practice}`, sectionPath)
      .errors.some((e) => e.includes('bold prose paragraph')),
    'the same bold line with no table under it is still an error',
  );

  assert.equal(
    lintHugo(`${head}\n\n## Teach\n\nProse.\n\n${practice}\n`, sectionPath).errors.length,
    0,
    'in a section without end matter, Practice may be the final heading',
  );
  assert(
    lintHugo(`${head}\n\n${practice}\n\n## Teach\n\nProse.\n`, sectionPath)
      .errors.some((e) => e.includes('last heading before the attribution footer')),
    'in a section without end matter, Practice must still be the last heading',
  );

  assert.equal(
    lintHugo('## Whatever\n\nProse.', 'content/test.md').errors
      .filter((e) => e.includes('Practice')).length,
    0,
    'non-section pages are outside the Practice-block rule',
  );
  assert.equal(
    lintHugo('## Whatever\n\nProse.', 'content/math/book/knowledge-check-01-06.md').errors
      .filter((e) => e.includes('Practice')).length,
    0,
    'knowledge checks are outside the Practice-block rule',
  );
});

test('isRegularSection generalizes to any shelf, not just content/math', () => {
  const biologyPath = 'content/life-health-sciences/biology/01-x/01-y.md';
  assert(
    lintHugo('{{< fillin question="Practice" answer="1" >}}', biologyPath).errors
      .some((e) => e.includes('missing a hint')),
    'the Practice hint rule fires on a biology section, not only content/math',
  );
});

test('the Practice-block consecutive-question cap exemption applies on every shelf now that isRegularSection generalizes', () => {
  // Before isRegularSection generalized, a shelf other than content/math never
  // set practiceRange, so its Practice block's own exercises were counted
  // against the 2-3 consecutive-question cap meant for in-page practice sets
  // — a latent false positive this generalization fixes.
  const path = 'content/life-health-sciences/biology/01-x/01-y.md';
  const objectives = objectivesCallout(['Describe cell structure']);
  const keyTerms = '## Key terms\n\n**cell** — definition.';
  const practice = [
    '## Practice',
    '### Describe cell structure',
    [fillin('a1'), fillin('a2'), fillin('a3'), fillin('a4'), fillin('a5')].join('\n\n'),
  ].join('\n\n');
  const page = `---\ntitle: A Section\nweight: 1\n---\n\n${objectives}\n\n## Teach\n\nProse.\n\n${keyTerms}\n\n${practice}`;
  const { errors } = lintHugo(page, path);
  assert.equal(
    errors.filter((e) => e.includes('more than three consecutive')).length,
    0,
    `Practice-block questions are exempt from the 2-3 consecutive cap on every shelf: ${errors.join('; ')}`,
  );
});

test('a Practice group of only selfchecks does not cover its objective', () => {
  const sectionPath = 'content/life-health-sciences/biology/01-x/01-y.md';
  const objectives = objectivesCallout(['Describe cell structure', 'Explain organelle function']);
  const keyTerms = '## Key terms\n\n**cell** — definition.';
  const selfcheckQ = (q) => `{{< selfcheck question="${q}" hint="Think." >}}\nModel answer.\n{{< /selfcheck >}}`;
  const practice = [
    '## Practice',
    '### Describe cell structure',
    [selfcheckQ('s1'), selfcheckQ('s2')].join('\n\n'),
    '### Explain organelle function',
    [fillin('f1'), fillin('f2'), fillin('f3')].join('\n\n'),
  ].join('\n\n');
  const page = `---\ntitle: A Section\nweight: 1\n---\n\n${objectives}\n\n## Teach\n\nProse.\n\n${keyTerms}\n\n${practice}`;
  assert(
    lintHugo(page, sectionPath).errors.some((e) => e.includes('has no auto-graded exercise')),
    'a group of only selfchecks does not prove the objective was mastered — it needs a graded item too',
  );
});

test('textin shortcode rules', () => {
  const good = '{{< textin question="Name the powerhouse of the cell." answer="mitochondria" hint="Think ATP." >}}';
  assert.equal(
    lintHugo(good, 'content/life-health-sciences/biology/01-x/01-y.md').errors.length,
    0,
    `a well-formed textin lints clean: ${lintHugo(good, 'content/life-health-sciences/biology/01-x/01-y.md').errors.join('; ')}`,
  );

  assert(
    lintHugo('{{< textin question="" answer="mitochondria" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('missing non-empty question')),
    'an empty question is rejected',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('missing non-empty answer')),
    'an empty answer is rejected',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="a" answerMode="unordered" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('does not take "answerMode"')),
    'answerMode is rejected — textin grades words, not values',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="greenhouse gases" accept="greenhouse gasses" accept="greenhouse gas" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('parameter "accept" is written more than once')),
    'a repeated named parameter is rejected — Hugo keeps only the last value',
  );
  assert(
    !lintHugo('{{< textin question="Name it." answer="greenhouse gases" accept="greenhouse gasses|greenhouse gas" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('written more than once')),
    'one accept with joined alternatives is not a repeat',
  );
  assert(
    !lintHugo('{{< fillin question="Solve $x=2$ for $y$ when $y=x$." answer="2" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('written more than once')),
    'math like x= inside a quoted value is not a parameter name',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="a" answerForm="exact" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('answerForm "exact" is not a text form')),
    'a fill-in form on a textin is rejected — textin takes "formula" or "equation" only',
  );
  // A chemical formula or equation is validated by the grader that reads it:
  // the four-word cap and the plural folds are word rules.
  const chem = (answer, form, extra = '') => lintHugo(
    `{{< textin question="Write it." answer="${answer}" answerForm="${form}"${extra} hint="h" >}}`, 'content/test.md').errors;
  assert.deepEqual(chem('Mn₃(PO₄)₂', 'formula'), []);
  assert.deepEqual(chem('CH₃CO₂H', 'formula', ' accept="CH3COOH|HC2H3O2"'), []);
  assert.deepEqual(chem('8H⁺(aq) + MnO₄⁻(aq) + 5e⁻ ⟶ Mn²⁺(aq) + 4H₂O(l)', 'equation'), [], 'eleven "words", and no word rule fires');
  assert(chem('SO42-', 'formula').some((e) => e.includes('reads two ways')));
  assert(chem('barium oxide', 'formula').some((e) => e.includes('does not read as a formula')));
  assert(chem('Na(s) + H₂O(l) ⟶ NaOH(aq) + H₂(g)', 'equation').some((e) => e.includes('not balanced')),
    'an unbalanced key is an error — and a source key that does not balance is found here');
  assert(chem('4Na + 4H₂O ⟶ 4NaOH + 2H₂', 'equation').some((e) => e.includes('lowest terms')));
  assert(
    lintHugo('{{< textin question="Name $x$." answer="a" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('must not contain `$` math')),
    'unescaped math in a text field is rejected',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="the cell membrane surrounding organelles today" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('is 5 words')),
    'a text answer over four words (after normalization drops the leading article) is rejected',
  );
  assert.equal(
    lintHugo('{{< textin question="Name it." answer="central dogma" accept="central dogma of molecular biology" hint="h" >}}', 'content/test.md').errors.length,
    0,
    'an accept member may run to seven words, to credit the full form of a short answer',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="cell" accept="one thin cell membrane that surrounds all organelles" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('is 8 words') && e.includes('accept member')),
    'an accept member over seven words is rejected',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="cell" accept="cell" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('normalizes the same as')),
    'an accept member identical to the answer after normalization is rejected',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="cohesin" accept="cohesins, cohesin proteins" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('accept is |-separated')),
    'a comma-joined accept list is rejected — check-text splits on | only, so it is one dead member',
  );
  assert.equal(
    lintHugo('{{< textin question="Name the count." answer="10,000" accept="ten thousand" hint="h" >}}', 'content/test.md').errors.length,
    0,
    'a digit-group comma (digits on both sides) is not a list separator',
  );
  assert(
    lintHugo('{{< textin question="What surrounds the mitochondria?" answer="mitochondria" hint="h" >}}', 'content/test.md')
      .errors.some((e) => e.includes('appears as a whole-word run in the question')),
    'an answer printed whole inside its own question is a retype hazard',
  );
  assert(
    lintHugo('{{< textin question="Name the organelle." answer="mitochondria" hint="The mitochondria make ATP." >}}', 'content/test.md')
      .errors.some((e) => e.includes('appears as a whole-word run in the hint')),
    'an answer printed whole inside its own hint is a retype hazard too (the hint is read by exactly the learner who does not know it)',
  );
  assert(
    lintHugo('{{< textin question="Name the process." answer="biological nitrogen fixation" accept="BNF" hint="The section abbreviates this process BNF." >}}', 'content/test.md')
      .errors.some((e) => e.includes('accept member "BNF" appears as a whole-word run in the hint')),
    'an accept member printed in the hint is a retype hazard (22.5, August 2026)',
  );
  assert.equal(
    lintHugo('{{< textin question="Name the organelle." answer="mitochondria" hint="It is the powerhouse of the cell." >}}', 'content/test.md')
      .errors.filter((e) => e.includes('in the hint')).length,
    0,
    'a hint that does not print the answer passes',
  );
  assert(
    lintHugo('{{< textin question="Name it." answer="mitochondria" >}}', 'content/math/book/01-chapter/01-section.md')
      .errors.some((e) => e.includes('missing a hint')),
    'regular-section textin exercises require a hint',
  );
  assert.equal(
    lintHugo('{{< textin question="Name it." answer="mitochondria" >}}', 'content/math/book/knowledge-check-01-06.md').errors.length,
    0,
    'knowledge-check textin exercises intentionally omit hints',
  );
});

test('selfcheck shortcode rules', () => {
  // Biology requires rubric checkpoints by default (the landed retrofit),
  // so the well-formed example carries them.
  const good = '{{< selfcheck question="Why do cells divide?" hint="Think mitosis." >}}\nCells divide to grow and repair tissue.\n===CHECKS===\ncells divide to grow\nrepair tissue\n{{< /selfcheck >}}';
  assert.equal(
    lintHugo(good, 'content/life-health-sciences/biology/01-x/01-y.md').errors.length,
    0,
    `a well-formed selfcheck lints clean: ${lintHugo(good, 'content/life-health-sciences/biology/01-x/01-y.md').errors.join('; ')}`,
  );

  assert(
    lintHugo('{{< selfcheck question="" hint="h" >}}\nModel.\n{{< /selfcheck >}}', 'content/test.md')
      .errors.some((e) => e.includes('missing non-empty question')),
    'an empty question is rejected',
  );
  assert(
    lintHugo('{{< selfcheck question="Why?" hint="h" >}}\n\n{{< /selfcheck >}}', 'content/test.md')
      .errors.some((e) => e.includes('needs a non-empty model answer')),
    'an empty paired inner body is rejected',
  );
  assert(
    lintHugo('{{< selfcheck question="Why?" answer="x" hint="h" >}}\nModel.\n{{< /selfcheck >}}', 'content/test.md')
      .errors.some((e) => e.includes('does not take "answer"')),
    'a self-check has no key — answer is rejected',
  );
  assert(
    lintHugo('{{< selfcheck question="Why?" >}}\nModel.\n{{< /selfcheck >}}', 'content/math/book/01-chapter/01-section.md')
      .errors.some((e) => e.includes('missing a hint')),
    'regular-section selfcheck exercises require a hint',
  );
  assert.equal(
    lintHugo('{{< selfcheck question="Why?" >}}\nModel words here.\n===CHECKS===\nmodel words\nwords here\n{{< /selfcheck >}}', 'content/math/book/knowledge-check-01-06.md').errors.length,
    0,
    'knowledge-check selfcheck exercises intentionally omit hints',
  );
});

test('mediafigure is not caught by the generic file-backed-image ban, and lints clean with a manifest', () => {
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  const source = '{{< mediafigure src="biology/fig-1" alt="A labeled diagram of a cell." >}}\nA cell diagram. (credit: OpenStax)\n{{< /mediafigure >}}';
  const { errors } = lintHugo(source, 'content/test.md', { mediaManifests: manifests });
  assert.equal(
    errors.filter((e) => e.includes('file-backed image')).length,
    0,
    'the generic figure/img/picture ban must not fire on mediafigure — it is the one sanctioned file-backed-image path',
  );
  assert.equal(errors.length, 0, `mediafigure with a valid manifest and distinct alt/caption lints clean: ${errors.join('; ')}`);
});

test('a mediafigure id is hyphenated lower case and one of a kind, and a stem\'s same-page link names one above it', () => {
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  const figure = (id) => `{{< mediafigure src="biology/fig-1" ${id === null ? '' : `id="${id}" `}alt="A table of three columns." >}}\nCaption.\n{{< /mediafigure >}}\n\n`;
  const item = (stem) => `{{< fillin question="${stem}" answer="3" hint="Read the row." >}}\n`;
  const errors = (source) => lintHugo(source, 'content/test.md', { mediaManifests: manifests }).errors.filter((e) => /\bid\b|names no mediafigure id/.test(e));
  const linked = 'Read the mass from [the table of masses above](#table-of-masses), in kilograms.';

  assert.deepEqual(errors(figure('table-of-masses') + item(linked)), []);
  assert.deepEqual(errors(figure(null) + item('Read the mass from the table of masses above, in kilograms.')), [], 'a figure no item links has no id');
  for (const id of ['Table', 'table_of_masses', '1-table', 'table--of', 'table-']) {
    assert(errors(figure(id)).some((e) => e.includes('lower-case words joined by hyphens')), id);
  }
  assert(errors(figure('table-of-masses') + figure('table-of-masses')).some((e) => e.includes('one of a kind')));
  assert(errors(figure(null) + item(linked)).some((e) => e.includes('names no mediafigure id above')), 'the figure has no id');
  assert(errors(item(linked) + figure('table-of-masses')).some((e) => e.includes('names no mediafigure id above')), 'the figure stands below the item');
  assert(errors(figure('table-of-lengths') + item(linked)).some((e) => e.includes('names no mediafigure id above')), 'another id');
});

test('mediafigure shortcode rules', () => {
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  const wrap = (attrs, inner = 'Caption.') => `{{< mediafigure ${attrs} >}}\n${inner}\n{{< /mediafigure >}}`;
  const lint = (attrs, inner) => lintHugo(wrap(attrs, inner), 'content/test.md', { mediaManifests: manifests }).errors;

  assert(
    lintHugo('{{< mediafigure src="biology/fig-1" alt="A diagram." >}}', 'content/test.md', { mediaManifests: manifests })
      .errors.some((e) => e.includes('is never closed')),
    'an unclosed mediafigure is rejected',
  );
  assert(
    lint('src="biology/fig-1"').some((e) => e.includes('missing non-empty alt')),
    'alt is required',
  );
  assert(
    lint('src="biology/fig-1" alt="Caption."', 'Caption.').some((e) => e.includes('identical to the caption')),
    'alt identical to the caption after normalization is rejected',
  );
  assert(
    lint('src="biology/missing-stem" alt="A diagram."').some((e) => e.includes('is not in data/media/biology.json')),
    'a stem not vendored into the manifest is rejected',
  );
  assert(
    lint('src="chemistry/fig-1" alt="A diagram."').some((e) => e.includes('no media manifest data/media/chemistry.json')),
    'a book with no manifest at all is rejected',
  );
  assert(
    lint('src="biology_fig-1" alt="A diagram."').some((e) => e.includes('must be "<book>/<stem>"')),
    'src must be shaped <book>/<stem>',
  );
  assert(
    lint(`src="biology/fig-1" alt="${'A'.repeat(601)}"`).some((e) => e.includes('characters — keep it to 600')),
    'an alt over 600 characters is rejected',
  );
  assert(
    lint('src="biology/fig-1" alt="A graph against P<sub>O₂</sub> in mm Hg."').some((e) => e.includes('alt contains an HTML tag')),
    'an HTML tag inside an alt is rejected',
  );
  assert(
    lint('src="biology/fig-1" alt="A graph." longdesc="The x-axis is P<sub>O₂</sub>."').some((e) => e.includes('longdesc contains an HTML tag')),
    'an HTML tag inside a longdesc is rejected',
  );
  assert(
    !lint('src="biology/fig-1" alt="A graph against oxygen partial pressure (PO₂), 0 < x."').some((e) => e.includes('contains an HTML tag')),
    'a bare less-than sign in an alt is not a tag',
  );
  assert(
    lint('src="biology/fig-1" alt="A diagram." eager="yes"').some((e) => e.includes('eager must be')),
    'a non-"true" eager value is rejected',
  );
  assert.equal(
    lint('src="biology/fig-1" alt="A diagram." eager="true"').length,
    0,
    'eager="true" is valid',
  );
  assert(
    lint('src="biology/fig-1" alt="A diagram." kind="sketch"').some((e) => e.includes('kind must be "photo" or "diagram"')),
    'an unknown kind is rejected',
  );
  assert.equal(
    lint('src="biology/fig-1" alt="A diagram." kind="photo"').length,
    0,
    'kind="photo" is valid',
  );
});

// ---- figure curve precision ------------------------------------------------

// smoothCurves spline output (a cubic-bezier path) is an error; analytic
// output is not — and neither is a spline the author has declared as source
// art with no formula, which is the whole point of the freeform escape hatch.
test('figure curve precision: spline output needs a freeform declaration', () => {
  const spline = '<svg role="img" aria-label="A curve"><path d="M 26 100 C 30 90 40 80 50 80" fill="none"/></svg>';
  const { errors } = lintHugo(spline, 'content/test.md');
  assert(
    errors.some((w) => w.includes('spline-interpolated')),
    `expected spline error, got ${JSON.stringify(errors)}`,
  );
  const analytic = '<svg role="img" aria-label="A curve"><polyline points="26,100 27,99 28,97" fill="none"/><path d="M 10 10 L 20 20 L 30 10" fill="none"/></svg>';
  assert.equal(
    lintHugo(analytic, 'content/test.md').errors.filter((w) => w.includes('spline')).length,
    0,
    'analytic polylines and straight-segment paths must not be reported',
  );
  const acknowledged = `<div class="ap-figure" data-spec='{"type":"graph","smoothCurves":[{"through":[[0,0],[1,1]],"freeform":true}]}'>${spline}</div>`;
  assert.equal(
    lintHugo(acknowledged, 'content/test.md').errors.filter((w) => w.includes('spline')).length,
    0,
    'a spline declared freeform in its data-spec is the acknowledged output, not a defect',
  );
});

// data-spec provenance must parse and must acknowledge freeform spline use.
test('a data-spec provenance record must parse and acknowledge spline use', () => {
  const svg = '<svg role="img" aria-label="A curve"><polyline points="0,0 1,1"/></svg>';
  const good = `<div class="ap-figure" data-spec='{"type":"graph","cubics":[{"a":1}]}'>${svg}</div>`;
  assert.equal(lintHugo(good, 'content/test.md').errors.length, 0);
  const acknowledged = `<div class="ap-figure" data-spec='{"type":"graph","smoothCurves":[{"through":[[0,0],[1,1]],"freeform":true}]}'>${svg}</div>`;
  assert.equal(lintHugo(acknowledged, 'content/test.md').errors.length, 0);
  const unacknowledged = `<div class="ap-figure" data-spec='{"type":"graph","smoothCurves":[{"through":[[0,0],[1,1]]}]}'>${svg}</div>`;
  assert(
    lintHugo(unacknowledged, 'content/test.md').errors.some((e) => e.includes('freeform')),
    'smoothCurves without freeform: true must be rejected when the spec is present',
  );
  const broken = `<div class="ap-figure" data-spec='{"type":'>${svg}</div>`;
  assert(
    lintHugo(broken, 'content/test.md').errors.some((e) => e.includes('not valid JSON')),
    'unparseable data-spec must be rejected',
  );
  // entity-escaped specs (as emitted for aria labels with apostrophes) decode
  const escaped = `<div class="ap-figure" data-spec='{"type":"graph","ariaLabel":"The line&#39;s graph &amp; grid","lines":[{"slope":1}]}'>${svg}</div>`;
  assert.equal(lintHugo(escaped, 'content/test.md').errors.length, 0);

  // A `>` inside the quoted spec does NOT end the tag. render-figure.mjs emits
  // a raw one whenever a label names an inequality, and the old `[^>]*>` tail
  // cut the tag mid-JSON — the lint rejecting its own generator's verbatim
  // output, on a figure that is entirely sound.
  const inequality = `<div class="ap-figure" data-spec='{"type":"graph","ariaLabel":"A parabola with k > 0 above the axis and k < 0 below it.","quadratics":[{"a":1}]}'>${svg}</div>`;
  assert.deepEqual(lintHugo(inequality, 'content/test.md').errors, [],
    'a > inside a quoted attribute value must not truncate the tag');
  // …and the rule still fires through such a tag, rather than going quiet on it
  const inequalitySpline = `<div class="ap-figure" data-spec='{"type":"graph","ariaLabel":"k > 0","smoothCurves":[{"through":[[0,0],[1,1]]}]}'>${svg}</div>`;
  assert(
    lintHugo(inequalitySpline, 'content/test.md').errors.some((e) => e.includes('freeform')),
    'the quote-aware scanner still reads the spec it now reaches',
  );
});

// An array row may not out-run its column spec. Hugo's KaTeX runs in strict
// mode and fails the BUILD on this, while the section verifier renders with
// `strict: 'ignore'` and does not — so eight of these passed a green
// `npm test` and only surfaced at `npm run build`.
test('an array row with more cells than its spec declares is an error', () => {
  const lint = (src) => lintHugo(src, 'content/math/book/01-chapter/01-section.md').errors
    .filter((e) => e.includes('declares'));

  // The shape that shipped: three parallel "or" solution chains under {lrcl}.
  const parallel = '$$\\begin{array}{lrcl}\nx^{2} &=& 0 & \\text{or} & x^{2}-1 &=& 0 & \\text{or} & x^{2}-2 &=& 0\n\\end{array}$$';
  assert.equal(lint(parallel).length, 1, 'eleven cells under a four-column spec is an error');
  assert.match(lint(parallel)[0], /11 cells/);
  // Widening the spec to match is the fix, and clears it.
  assert.deepEqual(
    lint('$$\\begin{array}{rclcrclcrcl}\nx^{2} &=& 0 & \\text{or} & x^{2}-1 &=& 0 & \\text{or} & x^{2}-2 &=& 0\n\\end{array}$$'),
    [],
  );
  // A chained equation and an explanation column written last are the other
  // two shapes that shipped.
  assert.equal(lint('$$\\begin{array}{lrcl}\nA &=& LW &=& L(80-2L)\n\\end{array}$$').length, 1);
  assert.equal(lint('$$\\begin{array}{lrcl}\n& y &=& (x-4)^2 & \\text{Interchange.}\n\\end{array}$$').length, 1);

  // Must NOT fire on sound content:
  // the house-standard four-column step array,
  assert.deepEqual(
    lint('$$\\begin{array}{lrcl}\n\\text{Subtract.} & x &=& 5 \\\\[4pt]\n\\text{Check.} & y &=& 2\n\\end{array}$$'),
    [],
  );
  // an `&` nested inside a group, which is not a cell break,
  assert.deepEqual(lint('$$\\begin{array}{rl}\na & \\text{x {and} y}\n\\end{array}$$'), []);
  // a ragged row with FEWER cells than columns, which KaTeX allows,
  assert.deepEqual(
    lint('$$\\begin{array}{lrcl}\n\\text{a} & x &=& 5 \\\\[4pt]\n\\text{b} & y\n\\end{array}$$'),
    [],
  );
  // and a spec carrying rules and padding, whose non-column characters must
  // not be counted as columns.
  assert.deepEqual(lint('$$\\begin{array}{|r|l|}\na & b\n\\end{array}$$'), []);
});

// Digit grouping: four or more digits are grouped; four-digit years are not.
// An error rather than a warning — the corpus carries none, so the next one is
// new work. Only \phantom spacing ever produced a false positive, and that is
// masked (above).
test('four or more digits are grouped, and four-digit years are not', () => {
  const warnsOf = (src) => lintHugo(src, 'content/test.md').errors
    .filter((w) => w.includes('ungrouped'));

  // Ungrouped four- and five-digit quantities are reported, with the fix.
  assert(
    warnsOf('The cost is $C=5600$ dollars.').some((w) => w.includes('5{,}600')),
    'an ungrouped four-digit quantity is an error',
  );
  assert(
    warnsOf('$$P=36675$$').some((w) => w.includes('36{,}675')),
    'an ungrouped five-digit quantity is an error in a display block',
  );
  assert(
    warnsOf('$n=1234567$').some((w) => w.includes('1{,}234{,}567')),
    'grouping is applied from the right in threes',
  );

  // Already-grouped numbers are correct as written.
  assert.equal(warnsOf('$C=5{,}600$ and $P=36{,}675$').length, 0);

  // Four-digit years stay bare, in the 1000-2099 band the lint must stay quiet.
  assert.equal(warnsOf('$2012-2009=3$').length, 0);
  assert.equal(warnsOf('$y=1975$').length, 0);

  // Decimals are not digit runs, and \text{...} is prose, not math.
  assert.equal(warnsOf('$x=0.00001$').length, 0);
  assert.equal(warnsOf('$12.5000$').length, 0);
  assert.equal(warnsOf('$\\text{serial 45912}$').length, 0);

  // Outside math the rule is the author's, not the lint's.
  assert.equal(warnsOf('The table lists 5600 hours.').length, 0);

  // A number in the year band with a decimal part is no year (Chemistry
  // 13.2's `1173.15`): read (`decimalBand`, on by default), grouped as written.
  const bandOf = (src) => lintHugo(src, 'content/test.md', { decimalBand: true }).errors.filter((w) => w.includes('ungrouped'));
  assert(bandOf('$[(0.0821)(1173.15)]^{-2}$').some((w) => w.includes('1{,}173')), '13.2');
  assert.equal(bandOf('$$\\Delta H^\\circ = -1366.8\\ \\text{kJ}$$').length, 1, '5.3: a negative value before a unit');
  assert.equal(bandOf('$1{,}173.15$, $y=1975$, $2012-2009=3$, $0.1173$, $12.1173$').length, 0, 'grouped, two years, and decimal fractions');
  assert.equal(warnsOf('$1173.15$').length, 1, 'on by default');
  assert.equal(lintHugo('$1173.15$', 'content/test.md', { decimalBand: false }).errors.filter((w) => w.includes('ungrouped')).length, 0, 'and can be turned off');
});

// The year exemption does not reach an answerDisplay unless the item reads a
// year: a checker found `answerDisplay="$1400$"` (an electrolysis time in
// seconds) by eye on Chemistry 17.4, December 3, 2026, and the math books held
// seven such displays (swept that day). A band value in a display is a year
// when the closing asks one ("In what year …"), when the stem prints it in
// prose as a year ("between 2009 and 2012"), or when the item reads a graph
// whose axis is years (`xTickGrouping: false`) and the value lies on that axis.
test('an answerDisplay groups a four-digit number unless the item reads it as a year', () => {
  const CHEM = 'content/physical-sciences/chemistry/17-electrochemistry/04-section.md';
  const MATH = 'content/math/precalculus/01-functions/02-domain-and-range.md';
  const item = (question, display, hint = 'Use $t = q/I$.') => `{{< fillin question="${question}" answer="1" answerForm="decimal" answerDisplay="${display}" hint="${hint}" >}}\n`;
  const ungrouped = (src, file = CHEM) => lintHugo(src, file).errors.filter((e) => e.includes('ungrouped'));
  const seconds = item('A current runs through a cell. How many seconds does it run?', '$1400$');
  assert(ungrouped(seconds).some((e) => e.includes('1{,}400')), 'a measured value in the year band is grouped in a Chemistry answerDisplay');
  assert.equal(ungrouped(item('The element was isolated by electrolysis. In what year was it first isolated?', '$1807$')).length, 0, 'a closing that asks a year keeps the year bare');
  assert.equal(ungrouped(item('Enter the year the cell was first built.', '$1836$')).length, 0, 'an "Enter the year" closing too');
  assert(ungrouped(item('A sample decays by 1.2% per year. How many years until half remains?', '$1400$')).length === 1, '"per year" and "how many years" ask a duration, not a year');
  assert.equal(ungrouped(item('How many seconds does it run?', '$1{,}400$')).length, 0, 'grouped as written');
  assert.equal(ungrouped(`The year is $1400$.\n\n${item('How many seconds does it run?', '$1{,}400$')}`).length, 0, 'prose math outside a display keeps the exemption');

  // On for the math books (Intermediate Algebra 11.3's display, Precalculus 4.1's).
  const ellipse = item('Write an equation for the elliptical orbit of the planet.', '$\\tfrac{x^2}{1225}+\\tfrac{y^2}{1000}=1$', 'Use $b^2=a^2-c^2$.');
  assert.equal(ungrouped(ellipse, MATH).length, 2, 'a math display $\\tfrac{x^2}{1225}+\\tfrac{y^2}{1000}$ is hit twice');
  assert(ungrouped(item('Find the formula for an exponential function that passes through the two points $(0,2000)$ and $(2,20)$.', '$f(x)=2000(0.1)^x$'), MATH).some((e) => e.includes('2{,}000')), 'a value the stem prints only inside math is no year');
  assert.equal(ungrouped(item('Find the formula.', '$f(x)=2{,}000(0.1)^x$'), MATH).length, 0, 'grouped as written, in a math book');
  assert.equal(ungrouped(item('In which year did the population peak?', '$1988$'), MATH).length, 0, '"which year" asks a year');

  // Precalculus 2.1: the stem prints the two years in prose.
  const town = item('The population of a small town increased from 1,442 to 1,868 between 2009 and 2012. Find the change of population per year, in people per year, if we assume the change was constant from 2009 to 2012.', '$m=\\tfrac{1{,}868-1{,}442}{2012-2009}=\\tfrac{426}{3}=142$ people per year', 'Divide the change in population by the number of years between the two counts.');
  assert.equal(ungrouped(town, 'content/math/precalculus/02-linear-functions/01-linear-functions.md').length, 0, 'Precalculus 2.1: the years the stem prints');
  assert.equal(ungrouped(item('The town grew by 1400 people between 2009 and 2012. How many people per year?', '$\\tfrac{1400}{3}$'), MATH).length, 1, 'a stem year does not exempt another band value');

  // Precalculus 1.2: the item reads a graph whose x-axis is years.
  const yearGraph = (xMin, xMax, grouping = '"xTickGrouping":false,') => `{{< apfigure kind="graph" >}}\n{"ariaLabel":"A line graph titled World Population Increase.","xMin":${xMin},"xMax":${xMax},"yMin":0,"yMax":100,${grouping}"xLabel":"Year","smoothCurves":[{"freeform":true,"through":[[${xMin},47],[${xMax},76.2]]}]}\n{{< /apfigure >}}\n\n`;
  const domain = item('Using the World Population Increase graph above, identify the domain in interval notation.', '$[1950,2000]$', 'The domain is the horizontal extent of the graph: read the first and last years the curve reaches.');
  assert.equal(ungrouped(yearGraph(1950, 2000) + domain, MATH).length, 0, 'Precalculus 1.2: a domain read off a year axis');
  assert.equal(ungrouped(yearGraph(1950, 2000, '') + domain, MATH).length, 2, 'an axis with grouped ticks is no year axis');
  assert.equal(ungrouped(yearGraph(1960, 1990) + domain, MATH).length, 2, 'a value off the year axis is no year');
});

// A stem (or hint, or option) that prints a year-band number bare in math while
// the same item prints that value grouped reads it as a quantity twice over:
// Precalculus 4.1's "$(0,2000)$" above a display "$f(x)=2{,}000(0.1)^x$"
// (December 4, 2026). The general lint skips the band (it cannot tell a year
// from a quantity); the item's own grouped copy is what tells it here.
test('an item that groups a four-digit value groups it everywhere it prints it', () => {
  const MATH = 'content/math/precalculus/04-exponential-and-logarithmic-functions/01-exponential-functions.md';
  const item = (question, display, hint = 'The $y$-intercept gives $a$.') => `{{< fillin question="${question}" answer="1" answerForm="decimal" answerDisplay="${display}" hint="${hint}" >}}\n`;
  const ungrouped = (src) => lintHugo(src, MATH).errors.filter((e) => e.includes('ungrouped'));
  const stem = 'Find the formula for an exponential function that passes through the two points $(0,2000)$ and $(2,20)$.';
  const hits = ungrouped(item(stem, '$f(x)=2{,}000(0.1)^x$'));
  assert.equal(hits.length, 1, 'Precalculus 4.1: the stem coordinate its display groups');
  assert(hits[0].includes('2{,}000') && hits[0].includes('the same item'), 'and the message names the grouped form');
  assert.equal(ungrouped(item(stem.replace('2000', '2{,}000'), '$f(x)=2{,}000(0.1)^x$')).length, 0, 'grouped as written');
  assert.equal(ungrouped(item(stem, '$f(x)=12{,}000(0.1)^x$')).length, 0, 'a longer grouped number that ends in the value is another number');
  assert.equal(ungrouped(item(stem, '$b=0.1$')).length, 0, 'an item that groups it nowhere keeps the band exemption');
  assert.equal(ungrouped(item('Find $a$ for the points $(0,2{,}000)$ and $(2,20)$.', '$a=2{,}000$', 'Substitute $x=0$ to get $a=2000$.')).length, 1, 'a hint is read too');
  assert.equal(ungrouped(item('A town had 2{,}000 people in 2000. Find $P(t)$ with $t$ in years since $2000$.', '$P(t)=2{,}000(1.1)^t$')).length, 0, 'a value the stem prints in prose as a year stays bare');
  assert.equal(ungrouped(item('The model is $y=2{,}000+3(x-2000)$. In what year does $y$ reach 2{,}030?', '$2010$')).length, 0, 'a closing that asks a year keeps the year bare');
  const choice = `{{< multiplechoice question="Which point is the $y$-intercept?" answer="$(0,1{,}500)$" hint="Set $x=0$." >}}\n$(0,1{,}500)$\n$(1500,0)$\n{{< /multiplechoice >}}\n`;
  assert.equal(ungrouped(choice).length, 1, 'a multiple-choice option against its siblings');
});

// The same reading over body prose, by paragraph: Precalculus 4.1's
// continuous-compounding example wrote "\$1{,}000, so $P=1000$".
test('a paragraph that groups a four-digit value groups it everywhere it prints it', () => {
  const MATH = 'content/math/precalculus/04-exponential-and-logarithmic-functions/01-exponential-functions.md';
  const ungrouped = (src) => lintHugo(src, MATH).errors.filter((e) => e.includes('ungrouped'));
  const solution = (p) => '**Solution.** Since the account is growing in value, this is a continuous\ncompounding problem with growth rate $r=0.10$. The initial investment was\n\\$1{,}000, so ' + p + '. We use the continuous compounding formula to find the\nvalue after $t=1$ year:\n';
  const hits = ungrouped(solution('$P=1000$'));
  assert.equal(hits.length, 1, 'Precalculus 4.1: $P=1000$ beside \\$1{,}000');
  assert(hits[0].includes('1{,}000') && hits[0].includes('the same paragraph'), 'and the message names the grouped form');
  assert.equal(ungrouped(solution('$P=1{,}000$')).length, 0, 'grouped as written');
  assert.equal(ungrouped('The year is $1000$.\n\n' + solution('$P=1{,}000$')).length, 0, 'another paragraph keeps the band exemption');
  assert.equal(ungrouped('A town of $2{,}000$ people in 2000 grows by $3\\%$ a year, so $t$ counts years after $2000$.\n').length, 0, 'a value the paragraph prints in prose as a year stays bare');
  assert.equal(ungrouped('The account holds $11{,}000$ dollars, so $P=1000$ is too small.\n').length, 0, 'a longer grouped number that ends in the value is another number');
});

// ---- math span cut by a table cell boundary --------------------------------
// Goldmark splits table rows on `|` before inline math is parsed, so a pipe
// used as an absolute-value bar silently reshapes the table.
test('a math span cut by a table cell boundary is rejected', () => {
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const errorsOf = (src) => lintHugo(src, SECTION).errors
    .filter((error) => error.includes('cut by a table cell boundary'));

  // The header row that regressed Intermediate Algebra 3.6: five cells against
  // a three-cell delimiter row drops the whole chart back to a paragraph.
  assert(
    errorsOf('| $x$ | $f(x)=|x|$ | $(x,f(x))$ |\n| ---: | ---: | :---: |\n| $-3$ | $3$ | $(-3,3)$ |').length === 1,
    'expected a table-row pipe lint for $f(x)=|x|$',
  );
  // \left| … \right| is the same defect in a body cell.
  assert(
    errorsOf('| Step | Result |\n| --- | --- |\n| Take the square root. | $6 \\left|x y\\right|$ |').length === 1,
    'expected a table-row pipe lint for \\left| … \\right|',
  );
  // One report per row, not one per pipe.
  assert.equal(errorsOf('| $|a|$ | $|b|$ |').length, 1, 'the lint reports each row once');

  // The repaired forms are silent.
  assert.equal(errorsOf('| $x$ | $f(x)=\\lvert x\\rvert$ | $(x,f(x))$ |').length, 0);
  assert.equal(errorsOf('| Take the square root. | $6 \\left\\lvert x y\\right\\rvert$ |').length, 0);
  // Cell separators outside math, and pipes in math outside a table, are fine.
  assert.equal(errorsOf('| $x$ | $f(x)$ | $(x,f(x))$ |').length, 0);
  assert.equal(errorsOf('The set is $\\{x \\mid x>0\\}$, written with a | bar.').length, 0);
  // An escaped dollar does not open a math span.
  assert.equal(errorsOf('| Type | Number | Value ($) | Total Value ($) |').length, 0);
  // Fenced examples are documentation, not authored content.
  assert.equal(errorsOf('```\n| $x$ | $f(x)=|x|$ |\n```').length, 0);
});


// ---- graphplot: the lint validates what the component actually renders ------
// `<graph-plot>` applies `tickLabels: true, tickStep: 2` on top of the authored
// grid, but the config parser used to validate the raw authored grid, where
// `tickLabels` was undefined and `tickStep` defaulted to the grid step. So its
// 10,000-label ceiling only ran on a config that had opted in by hand, and a
// wide grid passed `npm run lint` and then asked the browser for a hundred
// thousand tick labels — where buildGraph's own stepCount guard throws, outside
// the component's parse try/catch.
test('an absurd grid span is a lint error, not a runtime throw', () => {
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const graphplot = (grid, snap = 1) => [
    `{{< graphplot question="Graph the line." ariaLabel="A grid." hint="Plot three points." snap="${snap}" >}}`,
    `{"answer":{"slope":1,"intercept":0,"plotPoints":3},"grid":${grid}}`,
    '{{< /graphplot >}}',
  ].join('\n');
  const errorsOf = (grid, snap) => lintHugo(graphplot(grid, snap), SECTION).errors
    .filter((error) => error.includes('graphplot'));

  // Chosen so that every PRE-EXISTING ceiling stays quiet: 201 grid lines, and
  // a snap coarse enough that the selectable-points guard is far from firing.
  // What is left is the one the component would hit — 100,001 tick labels per
  // axis at the effective tick step of 2.
  const WIDE = '{"xMin":-100000,"xMax":100000,"yMin":-7,"yMax":7,"gridStep":1000}';
  assert.equal(errorsOf(WIDE, 1000).length, 1,
    'a grid whose effective tick labels exceed the ceiling must fail the lint');
  assert.match(errorsOf(WIDE, 1000)[0], /too many tick labels/);

  // An author who turns the labels off is asking for something renderable, and
  // the same grid is then fine.
  // (y spans the same range as x: at snap 1000 the answer line y = x only
  // passes through snap-lattice points where both coordinates are multiples
  // of 1000, and the reachability guard would rightly reject a ±7 y-range.)
  assert.equal(errorsOf('{"xMin":-100000,"xMax":100000,"yMin":-100000,"yMax":100000,"gridStep":1000,"tickLabels":false}', 1000).length, 0);

  // The ordinary authored grids stay silent.
  assert.equal(errorsOf('{}').length, 0);
  assert.equal(errorsOf('{"xMin":-10,"xMax":10,"yMin":-10,"yMax":10}').length, 0);
  assert.equal(errorsOf('{"xMin":-20,"xMax":20,"yMin":-20,"yMax":20,"gridStep":2,"tickStep":4}').length, 0);
});

// ---- graphplot: two-point line and quadratic answers are corpus policy errors
// A two-handle line (or vertex-plus-one parabola) can be reproduced from the
// answer display without engaging the graph, so authored exercises must ask
// for at least three placed points. Systems stay exempt — plotPoints does not
// exist on system members.
test('a graphplot answer asking for only two points fails the lint', () => {
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const block = (answer) => [
    '{{< graphplot question="Graph it." ariaLabel="A grid." hint="Plot points." >}}',
    `{"answer":${answer},"grid":{}}`,
    '{{< /graphplot >}}',
  ].join('\n');
  const errorsOf = (answer) => lintHugo(block(answer), SECTION).errors
    .filter((error) => error.includes('at least three placed points'));

  assert.equal(errorsOf('{"slope":2,"intercept":1}').length, 1);
  assert.equal(errorsOf('{"quadratic":{"a":1}}').length, 1);
  assert.equal(errorsOf('{"slope":2,"intercept":1,"plotPoints":2}').length, 1);
  assert.equal(errorsOf('{"slope":2,"intercept":1,"plotPoints":3}').length, 0);
  assert.equal(errorsOf('{"quadratic":{"a":1},"plotPoints":3}').length, 0);
  assert.equal(errorsOf('{"system":[{"slope":1,"intercept":0},{"slope":-1,"intercept":2}]}').length, 0);
  assert.equal(errorsOf('{"points":[[1,1],[2,2]]}').length, 0);
  // Asymptote sets are exempt the same way systems are: two points per member
  // is already 2×N, and plotPoints does not exist on the form.
  assert.equal(errorsOf('{"asymptotes":[{"x":2},{"y":3}]}').length, 0);
  assert.equal(errorsOf('{"asymptotes":[{"x":2}]}').length, 0);
});

// ---- answerDisplay is not a multiplechoice parameter ------------------------
// The lint used to check it for print-source labels, which made it look like a
// supported param; the template never rendered it and no page has ever used it.
test('answerDisplay on a multiplechoice is an error, not a silent no-op', () => {
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const mc = (extra) => `{{< multiplechoice question="Which is larger?" answer="yes"${extra} hint="Compare." >}}\nyes\nno\n{{< /multiplechoice >}}`;
  const errorsOf = (src) => lintHugo(src, SECTION).errors
    .filter((error) => error.includes('does not take "answerDisplay"'));

  assert.equal(errorsOf(mc(' answerDisplay="$yes$"')).length, 1);
  assert.equal(errorsOf(mc('')).length, 0);
  // An empty value is still an author reaching for the param.
  assert.equal(errorsOf(mc(' answerDisplay=""')).length, 1);
  // fillin does support it, and must stay silent.
  assert.equal(
    lintHugo('{{< fillin question="Simplify $x+x$." answer="2x" answerDisplay="$2x$" hint="Add." >}}', SECTION)
      .errors.filter((e) => e.includes('answerDisplay')).length,
    0,
  );
});

// ---------------------------------------------------------------------------
// apfigure — spec-first static figures

const APFIG = (kind, json) => `{{< apfigure kind="${kind}" >}}\n${json}\n{{< /apfigure >}}`;
const SECTION = 'content/math/book/01-chapter/01-section.md';

test('a sound apfigure spec of every kind lints clean', () => {
  const cases = [
    APFIG('graph', '{"ariaLabel":"The line y = 2x + 1.","lines":[{"slope":2,"intercept":1,"label":"y = 2x + 1"}]}'),
    APFIG('numberline', '{"ariaLabel":"x > 3.","min":-1,"max":5,"marker":{"at":3,"type":"paren"},"shade":"right"}'),
    APFIG('figure', '{"ariaLabel":"A right triangle.","polygons":[{"points":[[0,0],[4,0],[0,3]],"rightAngles":[0]}]}'),
  ];
  for (const source of cases) {
    const errors = lintHugo(source, SECTION).errors.filter((e) => e.includes('apfigure'));
    assert.deepEqual(errors, []);
  }
});

test('apfigure rejects bad JSON, a bad kind, and a missing ariaLabel', () => {
  assert(lintHugo(APFIG('graph', '{not json'), SECTION)
    .errors.some((e) => e.includes('apfigure: spec is not valid JSON')));
  assert(lintHugo(APFIG('pie', '{"ariaLabel":"x."}'), SECTION)
    .errors.some((e) => e.includes('kind must be graph, numberline, figure, or space')));
  assert(lintHugo(APFIG('graph', '{"lines":[{"slope":1}]}'), SECTION)
    .errors.some((e) => e.includes('non-empty ariaLabel')));
});

test('a key the graph or space engine does not know is a lint error, on a graphplot grid too', () => {
  const errors = (kind, spec) => lintHugo(APFIG(kind, JSON.stringify({ ariaLabel: 'x.', ...spec })), SECTION).errors.join('\n');
  assert.match(errors('graph', { vectors: [{ to: [1, 2] }] }), /apfigure: spec does not build — graph spec: unknown key "vectors"/);
  assert.match(errors('graph', { points: [{ at: [1, 1], labelOffset: [4, 4] }] }), /points\[0\]: unknown key "labelOffset"/);
  assert.match(errors('space', { axes: { x: [0, 1], y: [0, 1], z: [0, 1] }, xMin: 0 }), /space spec: unknown key "xMin"/);
  const plot = (grid) => lintHugo(`{{< graphplot question="Graph the line." ariaLabel="A grid." hint="Plot." >}}\n${JSON.stringify({ answer: { slope: 1, plotPoints: 3 }, grid })}\n{{< /graphplot >}}`, SECTION)
    .errors.filter((e) => e.includes('unknown key')).length;
  assert.equal(plot({ xMin: -5, xMax: 5 }), 0);
  assert.equal(plot({ xMin: -5, xmax: 5 }), 1);
});

test('apfigure builds every spec through the real engine and reports what fails', () => {
  // bounds inverted — buildGraph itself must reject this
  assert(lintHugo(APFIG('graph', '{"ariaLabel":"x.","xMin":5,"xMax":-5}'), SECTION)
    .errors.some((e) => e.includes('apfigure: spec does not build')));
  // unacknowledged smoothCurves — the engine names the freeform requirement
  assert(lintHugo(APFIG('graph', '{"ariaLabel":"x.","smoothCurves":[{"through":[[0,0],[1,1]]}]}'), SECTION)
    .errors.some((e) => e.includes('freeform: true')));
  // an unclosed apfigure is diagnosed as unclosed, not as a spec problem
  assert(lintHugo('{{< apfigure kind="graph" >}}\n{"ariaLabel":"x."}', SECTION)
    .errors.some((e) => /unclosed|closing/.test(e)));
});

// figure-hand-ticks: Precalculus 6.1 and 7.6 faked π and fraction tick digits
// with rows of `texts`; the engine prints them now (xTickFormat).
const handTicks = (json) => lintHugo(APFIG('graph', json), SECTION).errors.filter((e) => e.includes('figure-hand-ticks'));
const SINE = '"ariaLabel":"A sine wave.","xMin":-0.4,"xMax":6.8,"yMin":-1.9,"yMax":1.8,"grid":false,"tickLabels":"y","curves":[{"kind":"sine"}]';

test('figure-hand-ticks: three numeric text annotations on their own values are a hand tick row on a number line', () => {
  const nl = (json) => lintHugo(APFIG('numberline', json), SECTION).errors.filter((e) => e.includes('figure-hand-ticks'));
  assert.equal(nl('{"ariaLabel":"x.","min":0,"max":1,"step":0.25,"annotations":[{"kind":"text","at":0.25,"label":"0.25"},{"kind":"text","at":0.5,"label":"0.5"},{"kind":"text","at":0.75,"label":"0.75"}]}').length, 1);
  // captions, counts off their value, and two numbers are not tick rows
  assert.deepEqual(nl('{"ariaLabel":"x.","min":-4,"max":4,"annotations":[{"kind":"text","at":-2.5,"side":"below","label":"Negative numbers"},{"kind":"text","at":2.5,"side":"below","label":"Positive numbers"},{"kind":"arc","from":-3,"to":0,"label":"3"}]}'), []);
  assert.deepEqual(nl('{"ariaLabel":"x.","min":0,"max":6,"annotations":[{"kind":"text","at":0.5,"label":"← smaller"},{"kind":"text","at":5.5,"label":"larger →"}]}'), []);
});

// figure-axis-letter (December 13, 2026): Precalculus 12.1 and 12.3 named
// x = a with a `texts` entry under a bare axis — no tick, the label size, a
// guessed offset. xMarks / yMarks draw it; the lint refuses the old form.
const axisLetters = (json) => lintHugo(APFIG('graph', json), SECTION).errors.filter((e) => e.includes('figure-axis-letter'));
const BARE = '"ariaLabel":"A curve.","xMin":-2,"xMax":6,"yMin":-1,"yMax":7,"unit":26,"grid":false';

test('figure-axis-letter: a letter under the x-axis where something stands is a hand-set mark', () => {
  // 12.3: an open point on the curve above x = a
  const hole = axisLetters(`{${BARE},"points":[{"at":[2,3],"open":true}],"texts":[{"at":[2,-0.45],"text":"a","anchor":"middle","italic":true}]}`);
  assert.equal(hole.length, 1, hole.join('; '));
  assert.match(hole[0], /^L1: apfigure: figure-axis-letter: the texts entry "a" names the position x = 2 on the x-axis by hand — a named axis position is a xMarks entry \(\{"at":2,"label":"a"\}\)/);
  // Calculus 2.4: the letter stood 0.3 left of its dashed asymptote to dodge it
  assert.equal(axisLetters('{"ariaLabel":"x.","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":20,"grid":false,"lines":[{"x":2,"dashed":true,"arrows":false}],"texts":[{"at":[1.7,-0.6],"text":"a","italic":true,"fontSize":11}]}').length, 1);
  // Precalculus 1.3: the ends of a curve, a guide, and f(b) left of the y-axis through dx
  const span = axisLetters('{"ariaLabel":"x.","xMin":0,"xMax":8,"yMin":0,"yMax":6,"xUnit":34,"yUnit":30,"grid":false,"quadratics":[{"a":-0.555556,"b":4.444444,"c":-3.888889,"from":1,"to":7,"arrows":false}],"guides":[[4,5]],"texts":[{"at":[1,-0.15],"text":"a","dy":16},{"at":[4,-0.15],"text":"b","dy":16},{"at":[7,-0.15],"text":"c","dy":16},{"at":[0,5],"text":"f(b)","anchor":"end","dx":-6,"dy":4}]}');
  assert.equal(span.length, 4, span.join('; '));
  assert.match(span[3], /"f\(b\)" names the position y = 5 on the y-axis by hand — a named axis position is a yMarks entry/);
  // Calculus 2.2: subscripts, and a dashed segment standing on the axis
  assert.equal(axisLetters('{"ariaLabel":"x.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":22,"grid":false,"segments":[{"from":[0,4],"to":[5,4]},{"from":[5,0],"to":[5,5.2],"dashed":true}],"texts":[{"at":[-0.7,4],"text":"ρ₁"},{"at":[5,-0.7],"text":"xSF"},{"at":[5,-1.4],"text":"a − δ"}]}').length, 2, 'the third is 31px down, out of the digit row');
});

test('figure-axis-letter: a length, a curve name, a number, and a mark are not hand-set marks', () => {
  // the δ between two feet, the c under an ellipse's leg: nothing stands at a midpoint
  assert.deepEqual(axisLetters(`{${BARE},"segments":[{"from":[1,0],"to":[1,3]},{"from":[4,0],"to":[4,3]}],"texts":[{"at":[2.5,-0.45],"text":"δ"}]}`), []);
  assert.deepEqual(axisLetters('{"ariaLabel":"x.","xMin":-7,"xMax":7,"yMin":-4,"yMax":4,"unit":30,"grid":false,"points":[{"at":[4,0]},{"at":[0,3]}],"segments":[{"from":[0,0],"to":[4,0]},{"from":[4,0],"to":[0,3]}],"texts":[{"at":[2,-0.55],"text":"c","anchor":"middle"}]}'), []);
  // an increment under a thin rectangle is a length, though both feet stand within 8px of it; a letter there is still a mark
  assert.deepEqual(axisLetters(`{${BARE},"segments":[{"from":[2,0],"to":[2,3]},{"from":[2.2,0],"to":[2.2,3]}],"texts":[{"at":[2.1,-0.45],"text":"Δx"}]}`), []);
  assert.equal(axisLetters(`{${BARE},"segments":[{"from":[2,0],"to":[2,3]},{"from":[2.2,0],"to":[2.2,3]}],"texts":[{"at":[2.1,-0.45],"text":"a"}]}`).length, 1);
  // an arrow's tail that happens to share a height does not stand on the y-axis
  assert.deepEqual(axisLetters(`{${BARE},"segments":[{"from":[4,4.6],"to":[3,0.1],"arrows":"end"}],"texts":[{"at":[-0.6,4.5],"text":"ε"}]}`), []);
  // above the axis, a sentence, a number (figure-hand-ticks reads those), and the mark itself
  assert.deepEqual(axisLetters(`{${BARE},"points":[{"at":[2,3]}],"texts":[{"at":[2,0.5],"text":"a"},{"at":[2,-0.45],"text":"the hole"},{"at":[2,-0.45],"text":"2"}]}`), []);
  assert.deepEqual(axisLetters(`{${BARE},"points":[{"at":[2,3],"open":true}],"xMarks":[{"at":2,"label":"a"}]}`), []);
});

test('figure-hand-ticks: two π texts on one row are a hand tick row', () => {
  const errors = handTicks(`{${SINE},"texts":[{"at":[3.14159,-1.35],"text":"π"},{"at":[6.28319,-1.35],"text":"2π"}]}`);
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /^L1: apfigure: figure-hand-ticks: 2 texts entries \(π, 2π\) share the row y = -1\.35 — hand-placed tick labels: use tickLabels with xTickStep \/ xTickFormat$/);
});

test('figure-hand-ticks: three plain numbers on a row or column are a hand tick row, two are not', () => {
  const row = handTicks(`{${SINE},"texts":[{"at":[0.025,-0.3],"text":"1/40"},{"at":[0.05,-0.3],"text":"1/20"},{"at":[0.075,-0.3],"text":"3/40"}]}`);
  assert.equal(row.length, 1, row.join('; '));
  assert.match(row[0], /3 texts entries \(1\/40, 1\/20, 3\/40\) share the row y = -0\.3/);
  const column = handTicks(`{${SINE},"texts":[{"at":[-0.2,-1],"text":"−1"},{"at":[-0.2,0.5],"text":"0.5"},{"at":[-0.2,1],"text":"1"}]}`);
  assert.equal(column.length, 1, column.join('; '));
  assert.match(column[0], /share the column x = -0\.2 — hand-placed tick labels: use tickLabels with yTickStep \/ yTickFormat/);
  // a unit circle labels (1, 0) and (−1, 0): two numbers on a row are legitimate
  assert.deepEqual(handTicks('{"ariaLabel":"The unit circle.","xMin":-1.5,"xMax":1.5,"yMin":-1.5,"yMax":1.5,'
    + '"circles":[{"at":[0,0],"r":1}],"texts":[{"at":[1.05,-0.15],"text":"1"},{"at":[-1.05,-0.15],"text":"−1"}]}'), []);
});

test('figure-hand-ticks: a unit circle\'s angle labels are not tick rows', () => {
  // 5.1, 7.2, and 8.3 put π/6 and 5π/6 at the same y — at (cos θ, sin θ), not
  // on their ticks — and set "1" and "−1" beside them on the x-axis row.
  const c = (deg) => Math.cos(deg * Math.PI / 180).toFixed(3), s = (deg) => Math.sin(deg * Math.PI / 180).toFixed(3);
  assert.deepEqual(handTicks('{"ariaLabel":"The unit circle with special angles.","xMin":-1.5,"xMax":1.5,"yMin":-1.5,"yMax":1.5,'
    + '"circles":[{"at":[0,0],"r":1}],"texts":['
    + `{"at":[${c(30)},${s(30)}],"text":"π/6"},{"at":[${c(150)},${s(150)}],"text":"5π/6"},`
    + `{"at":[${c(210)},${s(210)}],"text":"7π/6"},{"at":[${c(330)},${s(330)}],"text":"11π/6"},`
    + '{"at":[0.05,1.1],"text":"π/2"},{"at":[0.05,-1.1],"text":"3π/2"},'
    + '{"at":[1.05,0],"text":"1"},{"at":[-1.05,0],"text":"−1"},{"at":[3.14,0],"text":"π"}]}'), []);
});

test('figure-hand-ticks: three short segments straddling an axis are hand-drawn tick marks', () => {
  const ticks = [1.5708, 3.1416, 4.7124].map((x) => `{"from":[${x},-0.15],"to":[${x},0.15]}`).join(',');
  const errors = handTicks(`{${SINE},"segments":[${ticks}]}`);
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /3 segments are short tick marks straddling the x-axis \(at x = 1\.571, 3\.142, 4\.712\) — hand-drawn tick marks: the engine draws ticks/);
  // two marks, or longer strokes, are something else
  assert.deepEqual(handTicks(`{${SINE},"segments":[{"from":[1,-0.15],"to":[1,0.15]},{"from":[2,-0.15],"to":[2,0.15]},{"from":[3,-1],"to":[3,1]}]}`), []);
  // the engine's own π ticks pass clean
  assert.deepEqual(lintHugo(APFIG('graph', `{${SINE.replace('"tickLabels":"y"', '"tickLabels":true,"xTickFormat":"pi","xTickStep":0.25')}}`), SECTION)
    .errors.filter((e) => e.includes('apfigure')), []);
});

test('a label the engine cannot draw is rejected, not dropped in silence', () => {
  // Precalculus 3.2 carried eight parabolas whose `label` named the equation
  // the author meant printed beside the curve. `buildGraph` labels only lines,
  // segments, points, and region boundaries, so every one of them was
  // discarded without a word and the figures said less than the source they
  // were recreated from.
  const dead = (json) => lintHugo(APFIG('graph', json), SECTION)
    .errors.filter((e) => e.includes('cannot carry'));

  assert(dead('{"ariaLabel":"A parabola.","quadratics":[{"a":1,"b":4,"c":3,"label":"y = x² + 4x + 3"}]}')
    .some((e) => e.includes('quadratics entries cannot carry label')));
  for (const [family, entry] of [
    ['cubics', '{"a":1,"labelSide":"n"}'],
    ['polynomials', '{"coeffs":[0,0,1],"label":"f"}'],
    ['curves', '{"kind":"sqrt","labelAt":0.5}'],
    ['circles', '{"at":[0,0],"r":2,"label":"C"}'],
    ['areas', '{"top":1,"from":0,"to":1,"label":"A"}'],
  ]) {
    assert(dead(`{"ariaLabel":"A curve.","${family}":[${entry}]}`).length > 0, family);
  }

  // The families that DO carry labels stay clean — the rule names what the
  // engine can draw, so it must not fire on the ordinary case. That includes
  // `regions`: its label rides on the boundary line (graph-core forwards
  // label/labelSide/labelAt to the line renderer), so it is as real as a
  // `lines` label and rejecting it would ban a working feature.
  assert.deepEqual(dead('{"ariaLabel":"A line and a point.",'
    + '"lines":[{"slope":1,"intercept":0,"label":"y = x","labelAt":0.4}],'
    + '"points":[{"at":[1,1],"label":"(1, 1)","labelSide":"ne","labelNudge":[0,-4]}],'
    + '"segments":[{"from":[0,0],"to":[2,0],"label":"Domain","labelSide":"left"}]}'), []);
  assert.deepEqual(dead('{"ariaLabel":"The half-plane above y = x.",'
    + '"regions":[{"line":{"slope":1,"intercept":0},"side":[0,3],"label":"y > x","labelAt":0.3}]}'), []);

  // And the list is a statement about buildGraph, not about every builder: a
  // buildFigure circle's `label` is a documented sub-object drawn outside the
  // rim with a leader line, so kind="figure" must pass untouched.
  assert.deepEqual(
    lintHugo(APFIG('figure', '{"ariaLabel":"A circle of radius 2 labelled C.",'
      + '"circles":[{"at":[0,0],"r":2,"label":{"text":"C"}}]}'), SECTION)
      .errors.filter((e) => e.includes('cannot carry')),
    [],
    'a figure-kind circle label renders — the graph-only rule must not reject it',
  );
});

test('a positive unicode superscript exponent after a digit is math set in the page font', () => {
  // 15.1 shipped `4²`, `4³`, `10⁸⁴` under a footer note and 2.2 wrote
  // Avogadro's number as `$6.02 \times 10^{23}$` in one sentence and
  // `6.02 × 10²³` in the next; the minus rule never saw either.
  const exp = (source, opts) => lintHugo(source, SECTION, opts)
    .errors.filter((e) => e.includes('superscript exponent'));

  assert(exp('There are only 16 two-nucleotide combinations (4²).\n').length > 0, 'a squared count in prose');
  assert(exp('About 10⁸⁴ possible combinations exist.\n').length > 0, 'a multi-digit exponent in prose');
  assert(exp('One mole is 6.02 × 10²³ molecules.\n').length > 0, 'scientific notation spelled with a superscript');
  assert(exp('{{< selfcheck question="Why?" hint="Think." >}}\nBecause 4⁴ = 256.\n{{< /selfcheck >}}\n').length > 0,
    'a selfcheck model answer is markdownified and can hold KaTeX, so it is held to the rule');
  assert.deepEqual(exp('Calcium ions (Ca²⁺) and sulfate (SO₄²⁻) differ from carbon-12 (¹²C); the area is $4\\pi r^2$ and $10^{84}$ is math.\n'), [],
    'ion charges, isotopes, and KaTeX exponents have no ASCII digit before the superscript');
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  assert.deepEqual(exp('{{< mediafigure src="biology/fig-1" alt="Hardy-Weinberg worked example." longdesc="Three rows: p² + 2pq + q² = 1, then .7² + 2(.7)(.3) + .3² = 1." >}}\nCaption.\n{{< /mediafigure >}}\n', { mediaManifests: manifests }), [],
    'a mediafigure alt/longdesc is an attribute with no typesetter');
  // A coefficient before a nuclide with both numbers is the source's print (21.2's printed 13(d)).
  assert.deepEqual(exp('Add the missing species: ²³⁵₉₂U ⟶ ? + ¹³⁵₅₅Cs + 4¹₀n, and ²³⁹₉₄Pu + 15¹₀n ⟶ ²⁵⁴₁₀₀Fm + 6⁰₋₁e.\n'), [],
    'a coefficient before a nuclide with both numbers');
  assert(exp('There are 4¹² ways, and 4¹₀ more.\n').length === 2, 'a superscript after a digit with no nuclide after it is still an exponent');
});

test('a unit prefix is the micro sign, not the Greek mu', () => {
  // The two glyphs are indistinguishable on screen and the text grader folds
  // them (NFKD maps U+00B5 to U+03BC), so nothing renders or grades wrong —
  // but Pagefind indexes them apart, and the corpus carried both because each
  // transcription inherited whichever character its source module used.
  const mu = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('Greek small letter mu'));

  assert(mu('A red blood cell is about 8 \u03BCm across.\n').length > 0, 'a Greek mu before a unit in prose');
  assert(mu('{{< mediafigure src="biology/fig-1" alt="A scale bar reading 150 \u03BCm." >}}\nCaption.\n{{< /mediafigure >}}\n').length > 0,
    'an alt attribute is prose to a search index too');
  assert.deepEqual(mu('A red blood cell is about 8 \u00B5m across, and 1 \u00B5m = $10^{-6}$ m.\n'), [],
    'the micro sign itself is the house spelling');
  assert.deepEqual(mu('The population mean \u03BC and the coefficient of friction \u03BC are Greek letters, not unit prefixes.\n'), [],
    'a bare Greek mu is untouched — the rule is exactly mu-then-Latin-letter');
});

test('a β⁻ particle in a text-in question is not a superscript-minus exponent', () => {
  const minus = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('superscript minus'));
  const item = (question) => `{{< textin\n  question="${question}"\n  answer="¹³¹₅₃I ⟶ ¹³¹₅₄Xe + ⁰₋₁e"\n  answerForm="nuclear"\n>}}\n`;
  assert.deepEqual(minus(item('I-131 decays by β⁻ emission. Enter the equation.')), [],
    'a text-in question is prose that refuses math, so β⁻ is the only form the particle has');
  assert(minus(item('The rate is 3 s⁻¹. Enter the equation.')).length > 0,
    'another superscript minus in the question is still read');
  assert(minus('The nuclide decays by β⁻ emission.\n').length > 0,
    'in body prose the particle is still written as math');
});

test('a superscript exponent is math noise in prose and the only form a figure has', () => {
  // The SVG label layer has no typesetter: `f^{-1}(x)` prints those five
  // characters, which is how precalculus 3.8 shipped four inverse curves
  // labelled with raw TeX. Superscript digits were always written this way in
  // figures (`x²`, `x⁶`); the minus has to be allowed on the same terms.
  const minus = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('superscript minus'));

  assert(minus('The decay constant is 10⁻³ per second.\n').length > 0,
    'prose math still has to use a braced exponent');
  assert(minus('The inverse is written f⁻¹(x) in prose.\n').length > 0,
    'an inverse-function exponent in prose is still an exponent');
  assert(minus('A bare ⁻ sign with nothing before it.\n').length > 0,
    'a superscript minus that trails nothing is not an ion charge');
  assert.deepEqual(
    minus('Bicarbonate ions (HCO₃⁻) bind hydrogen ions (H⁺); chloride is Cl⁻, sulfate is SO₄²⁻, and the carboxyl group ionizes to COO⁻.\n'),
    [],
    'a trailing ion charge in chemistry prose is the life-sciences playbook\'s own notation',
  );
  // A bracketed complex ion carries its charge after the bracket (18.9's
  // printed 83, December 9, 2026).
  assert.deepEqual(minus('Aluminum hydroxide dissolves in base as [Al(OH)₄]⁻(aq).\n'), [],
    'the charge of a bracketed complex ion is an ion charge');
  assert.deepEqual(
    minus(APFIG('graph', '{"ariaLabel":"A curve and its inverse.",'
      + '"texts":[{"at":[1,1],"text":"f⁻¹(x)"}]}')),
    [],
    'inside a figure spec the superscript IS the exponent',
  );
  // Microbiology 2.1's EM-spectrum longdesc has to name 10⁻¹⁸ and 10⁻¹² m
  // wavelengths; the author spelled them as words because this rule, unlike
  // the positive-exponent rule, did not exempt the attribute.
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  assert.deepEqual(
    lintHugo('{{< mediafigure src="biology/fig-1" alt="The spectrum from 10⁻¹⁸ m gamma rays to 10³ m radio waves." longdesc="Frequencies run from 10²⁴ Hz down to 10⁵ Hz." >}}\nCaption.\n{{< /mediafigure >}}\n', SECTION, { mediaManifests: manifests })
      .errors.filter((e) => e.includes('superscript minus')),
    [],
    'a mediafigure alt/longdesc is an attribute with no typesetter — the minus is exempt on the same terms as the digit',
  );
  // A mass-action key is the expression in the book's print (13.2's K_P in
  // terms of K_c, R, and T): its power is a superscript by rule. Only that
  // key: the same characters in the stem, or a word key, are still refused.
  const textin = (answer, form) => `{{< textin question="Write the equation relating Kc to KP for the following reaction: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g). Write KP in terms of Kc, R, and T." answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="h" >}}\n`;
  assert.deepEqual(minus(textin('KP = Kc(RT)⁻¹', 'mass-action')), [], 'the key of a mass-action text-in is print');
  assert(minus(textin('KP = Kc(RT)⁻¹', '')).length > 0, 'a key with no form is not exempt');
  assert(minus(textin('KP = Kc(RT)', 'mass-action').replace('Write KP in terms', 'Write KP = Kc(RT)⁻¹ in terms')).length > 0, 'the stem is not exempt');
});

test('a stray double backslash in math is caught, but a row separator is not', () => {
  // KaTeX reads `\\` as a row break and sets what follows as literal letters,
  // so `$x=-\\tfrac{b}{2a}$` renders a line break and the word "tfrac" and
  // never throws — verify-section's KaTeX pass reports it clean and the page
  // merely looks wrong. A heredoc that ate one backslash put exactly this into
  // intermediate algebra 9.6. Inside \begin{…} a `\\` is the row separator,
  // which is every legitimate use in the corpus.
  const stray = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('stray'));

  assert(stray('The axis is $x=-\\\\tfrac{b}{2a}$ here.\n').length > 0,
    'a doubled backslash outside an environment is an escaping bug');
  assert.deepEqual(
    stray('$\\begin{array}{l} x - y = -1 \\\\ 2x - y = -5 \\end{array}$\n'),
    [],
    'inside \\begin{array} the double backslash separates rows',
  );
  assert.deepEqual(
    stray('$$\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}$$\n'),
    [],
    'display math with an environment is equally fine',
  );

  // The environments are BLANKED, not used to skip the span. Skipping on sight
  // of a `\begin{` disabled the rule for every span that also carries one, so
  // the heredoc defect survived whenever it shared a span with a legitimate
  // environment — which is exactly where nobody would look for it.
  assert(
    stray('$x=-\\\\tfrac{b}{2a}\\begin{cases} 1 & x>0 \\\\ -1 & x \\le 0 \\end{cases}$\n').length > 0,
    'a stray outside the environment is caught even when the span opens one',
  );
  assert.deepEqual(
    stray('$\\begin{array}{l} \\begin{aligned} a &= b \\\\ c &= d \\end{aligned} \\\\ e \\end{array}$\n'),
    [],
    'nested environments are blanked as one run, separators and all',
  );

  // The heredoc can eat the backslash on `\begin` ITSELF, and that is still
  // the defect this rule is for: `\\begin{cases}` is a row break followed by
  // the literal word "begin". The environment regex matched on the SECOND
  // backslash of the pair, blanked from there through `\end{cases}`, and left
  // a single lone backslash that the `\\` search cannot match — so the span
  // holding the defect reported clean.
  assert(
    stray('$f(x)=\\\\begin{cases} 1 & x>0 \\\\ -1 & x \\le 0 \\end{cases}$\n').length > 0,
    'a doubled backslash on \\begin itself is the escaping bug, not an environment',
  );
  assert(
    stray('$x=\\\\\\begin{cases} 1 & x>0 \\\\ -1 & x \\le 0 \\end{cases}$\n').length > 0,
    'a stray pair BEFORE a real environment opener is still caught',
  );

  // Fenced code is documentation, not authored math: a shell snippet holding a
  // `$…$`-looking run reported a stray on the raw source.
  assert.deepEqual(
    stray('Run it:\n\n```sh\nprintf "$x \\\\ y"\n```\n'),
    [],
    'a fenced code block is not a math span',
  );

  // `\substack{a \\ b}` stacks rows under a limit, and its `\\` is a row
  // separator KaTeX renders (19.3's author reached for `gathered` instead).
  assert.deepEqual(
    stray('$$\\xrightarrow[\\substack{\\text{high} \\\\ \\text{spin}}]{} x$$\n'),
    [],
    'inside \\substack{…} the double backslash separates rows',
  );
  assert.deepEqual(
    stray('$\\sum_{\\substack{0<i<m \\\\ 0<j<\\frac{n}{2}}} a_{ij}$\n'),
    [],
    'a \\substack holding a nested group is blanked to its own closing brace',
  );
  assert(
    stray('$\\substack{a \\\\ b} + x=-\\\\tfrac{b}{2a}$\n').length > 0,
    'a stray after a \\substack is still caught',
  );
  assert(
    stray('$x=\\\\substack{a \\\\ b}$\n').length > 0,
    'a doubled backslash on \\substack itself is the escaping bug',
  );
});

test('a command name typed without its backslash in math is rejected', () => {
  const bare = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('KaTeX sets it as italic letters'));
  for (const source of ['$9x^2+12x+4 checkmark$', '$$\n3 cdot 4\n$$', '$x+frac12$', '$sqrt{2}$']) {
    assert.equal(bare(source).length, 1, source);
  }
  for (const source of ['$9x^2+12x+4\\ \\checkmark$', '$3\\cdot4$', '$\\text{checkmark}$', '$\\dfrac12$', 'a checkmark in prose']) {
    assert.deepEqual(bare(source), [], source);
  }
});

test('a sign minus after an opening absolute-value bar or \\ldots is rejected', () => {
  // KaTeX's `|` is an ordinary symbol, so `$|-5|$` renders "| − 5|": the sign
  // is spaced as subtraction. It never throws, so only this rule sees it.
  const binary = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('sign minus KaTeX spaces as subtraction'));
  const flagged = [
    '$|-5|$',
    '$| -5|$',
    '$-|-9|$',
    '$8|-7|$',
    '$|-y| = 3$',
    '$|x| = |-35| = 35$',
    '$\\vert -5\\vert$',
    '$|5 - |-3||$',
    '$\\text{so } |-5| = 5$',
    '$$\\begin{array}{rcl} |-5| &>& -|-5| \\end{array}$$',
    '$\\ldots -3, -2, -1$',
    '$\\dots -3, -2$',
    '{{< fillin\n  question="Simplify: $-|-28|$."\n  answer="-28"\n>}}',
    '{{< fillin\n  question="Compare."\n  answer="5"\n  hint="First find $|-3|$."\n>}}',
  ];
  for (const source of flagged) {
    assert(binary(`${source}\n`).length > 0, `expected a binary-sign error for ${JSON.stringify(source)}`);
  }
  // Two hits on one span are two errors, not one.
  assert.equal(binary('$|-5| > -|-5|$\n').length, 2);

  const clean = [
    '$|a|-|b|$',
    '$|5x-4|-3=8$',
    '$|x| - 3$',
    '$\\lvert -5\\rvert$',
    '$-\\lvert -9\\rvert$',
    '$\\left|-5\\right|$',
    '$\\bigl|-5\\bigr|$',
    '$|\\text{actual}-\\text{ideal}|\\leq\\text{tolerance}$',
    '$|(180^\\circ-225^\\circ)|=45^\\circ$',
    '$|20| = 20$',
    '$\\ldots {-3}, -2, -1$',
    '$\\ldots, -3, -2$',
    '$a_1 + \\cdots - a_n$',
    '$\\begin{array}{r|l} -1 & 2 \\end{array}$',
    '| a | -b |\n|---|---|\n| 1 | 2 |',
    'Type `$|-5|$` into the box.',
  ];
  for (const source of clean) {
    assert.deepEqual(binary(`${source}\n`), [], `expected no binary-sign error for ${JSON.stringify(source)}`);
  }
});

test('apfigure must be blank-line separated, or Goldmark parses it inline', () => {
  const FIG = APFIG('graph', '{"ariaLabel":"The line y = x.","lines":[{"slope":1,"intercept":0}]}');
  const blank = (source) => lintHugo(source, SECTION).errors.filter((e) => e.includes('blank line'));

  // Alone, and fully separated, it is clean — including at both file edges,
  // where there is no neighbouring paragraph to be swallowed by.
  assert.deepEqual(blank(FIG), []);
  assert.deepEqual(blank(`Text above.\n\n${FIG}\n\nText below.\n`), []);

  // Text welded to the closing tag is the case that destroyed three
  // exercises: everything up to the next blank line joins the figure's
  // paragraph, so the next shortcode renders as an empty custom element.
  assert(blank(`Text above.\n\n${FIG}\nText below.\n`)
    .some((e) => e.includes('blank line AFTER it')));
  assert(blank(`Text above.\n${FIG}\n\nText below.\n`)
    .some((e) => e.includes('blank line BEFORE it')));

  // Two figures back to back need the separator between them too.
  assert(blank(`${FIG}\n${FIG}\n`).length > 0);
  assert.deepEqual(blank(`${FIG}\n\n${FIG}\n`), []);
});

// ---------------------------------------------------------------------------
// multiplechoice graph mode — spec-JSON options

const MC_GRAPH = (opts) => `{{< multiplechoice
  question="Which graph shows $y=2x$?"
  mode="graph"
  answerIndex="0"
  hint="Check the slope."
>}}
${opts.join('\n===OPT===\n')}
{{< /multiplechoice >}}`;

const LINE_SPEC = '{"ariaLabel":"The line y = 2x.","lines":[{"slope":2,"intercept":0}]}';
const CURVE_SPEC = '{"ariaLabel":"The parabola y = x squared.","quadratics":[{"a":1}]}';
const LEGACY_SVG = '<svg role="img" aria-label="A line." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><line x1="0" y1="0" x2="10" y2="10" stroke="currentColor"/></svg>';

test('spec-JSON graph options lint clean, and a prerendered <svg> option is refused', () => {
  const clean = lintHugo(MC_GRAPH([LINE_SPEC, CURVE_SPEC]), SECTION).errors.filter((e) => e.includes('option'));
  assert.deepEqual(clean, []);
  // The pre-spec form stayed "still valid" for a year while twelve options
  // carried it; they were converted in September 2026 and the branch is
  // closed — an <svg> option now fails the lint (and the template errorf's).
  const legacy = lintHugo(MC_GRAPH([LINE_SPEC, LEGACY_SVG]), SECTION).errors;
  assert(legacy.some((e) => e.includes('option 1: must be a graph-core spec JSON object — prerendered <svg> options are no longer accepted')), legacy.join('; '));
});

test('figure-hand-ticks reads a mode="graph" option spec like an apfigure body', () => {
  assert(lintHugo(MC_GRAPH([LINE_SPEC, `{${SINE},"texts":[{"at":[1.5708,-1.5],"text":"π/2"},{"at":[3.1416,-1.5],"text":"π"}]}`]), SECTION)
    .errors.some((e) => e.includes('option 1: figure-hand-ticks: 2 texts entries (π/2, π)')));
});

test('a spec-JSON graph option is validated like an apfigure body', () => {
  assert(lintHugo(MC_GRAPH(['{not json', LINE_SPEC]), SECTION)
    .errors.some((e) => e.includes('multiplechoice(graph) option 0: spec is not valid JSON')));
  assert(lintHugo(MC_GRAPH([LINE_SPEC, '{"lines":[{"slope":1}]}']), SECTION)
    .errors.some((e) => e.includes('option 1: spec needs a non-empty ariaLabel')));
  assert(lintHugo(MC_GRAPH([LINE_SPEC, '{"kind":"pie","ariaLabel":"x."}']), SECTION)
    .errors.some((e) => e.includes('option 1: kind must be graph, numberline, figure, or space')));
  assert(lintHugo(MC_GRAPH([LINE_SPEC, '{"ariaLabel":"x.","xMin":5,"xMax":-5}']), SECTION)
    .errors.some((e) => e.includes('option 1: spec does not build')));
  // an in-JSON kind that IS valid routes to the right builder
  assert(lintHugo(MC_GRAPH([LINE_SPEC, '{"kind":"numberline","ariaLabel":"x > 3.","min":0,"max":5,"marker":{"at":3,"type":"open"},"shade":"right"}']), SECTION)
    .errors.filter((e) => e.includes('option 1')).length === 0);
});

test('a graph option body is exempt from the prose superscript-minus rule, like an apfigure body', () => {
  // Same population, same terms: an option spec's labels are SVG text with no
  // typesetter, so `f⁻¹(x)` is the only way its exponent can exist. Before the
  // masking covered multiplechoice mode="graph", the first inverse-function
  // option written this way would have been flagged as prose math.
  const errors = lintHugo(MC_GRAPH([
    LINE_SPEC,
    '{"ariaLabel":"A curve and its inverse.","texts":[{"at":[1,1],"text":"f⁻¹(x)"}]}',
  ]), SECTION).errors.filter((e) => e.includes('superscript minus'));
  assert.deepEqual(errors, []);

  // The exemption is the body, not the page: prose outside the shortcode is
  // still policed.
  assert(lintHugo(`The decay constant is 10⁻³ per second.\n\n${MC_GRAPH([LINE_SPEC, CURVE_SPEC])}`, SECTION)
    .errors.some((e) => e.includes('superscript minus')));
});

test('an escaped dollar inside inline math is caught; display math and prose escapes are not', () => {
  // Hugo's passthrough splits an inline span at `\$` and hands KaTeX a
  // fragment starting with a bare backslash, so `hugo` dies with "Unexpected
  // character: '\'" — and only `hugo` runs that parser, so every fast gate
  // passes the page. Precalc 9.7 shipped `$\$10{,}500$` exactly this way and
  // broke `npm run ci` at the build step.
  const dollar = (source) => lintHugo(source, SECTION)
    .errors.filter((e) => e.includes('escaped dollar'));

  assert(dollar('Soriya plans to invest $\\$10{,}500$ into two bonds.\n').length > 0,
    'the shipped 9.7 defect is caught');
  assert(dollar('but $18 \\times \\$55.56 = \\$1{,}000.08$ is over her \\$1,000 budget\n').length > 0,
    'an escape mid-span is caught too — IA knowledge check 1–6 broke the deploy with it after the leading-only rule passed it');
  assert.deepEqual(
    dollar('but $18 \\times \\text{\\textdollar}55.56$ is over her \\$1,000 budget\n'),
    [],
    '\\text{\\textdollar} is the inline-math spelling',
  );
  assert.deepEqual(
    dollar('$$\\$3.99 \\div 24 = \\$0.17$$\n'),
    [],
    'display math legitimately sets currency with an escaped dollar',
  );
  assert.deepEqual(
    dollar('Soriya plans to invest \\$10,500 into two bonds at $8.5\\%$ return.\n'),
    [],
    'the house prose spelling and an ordinary inline span stay clean',
  );
  assert.deepEqual(
    dollar('  question="Patty paid \\$35 for a purse on sale for \\$10 off."\n'),
    [],
    'prose escapes with no math delimiter in front stay clean — the corpus is full of them',
  );
});

test('`{,}` outside math prints its braces; math, code, and a key are not read', () => {
  // The live Precalculus 4.4 page showed "$10{,}000" (December 28, 2026).
  const found = (source, file = SECTION) => lintHugo(source, file).errors.filter((e) => e.includes('`{,}` outside math'));
  assert.equal(found('Text costs \\$10{,}000 now.\n').length, 1);
  assert.match(found('One.\n\nText costs \\$10{,}000 now.\n')[0], /^L3: .*write the number with an ordinary comma \(`\\\$10,500`\)$/, 'the line is named, and the house spelling');
  assert.equal(found('Text costs \\$10{,}000 now.\n', 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md').length, 1, 'every book');
  assert.equal(found('It rose from \\$10{,}000 to $P=12{,}000$, then to 13{,}000.\n').length, 2, 'the math between the two is not read');
  // A question, a hint, a shown answer, and an option line are text with math in it, as the page is.
  assert.equal(found('{{< fillin question="A loan of \\$10{,}000 at $r$ percent." answer="5" hint="See \\$12{,}000." answerDisplay="\\$13{,}000" >}}\n').length, 3);
  assert.equal(found('{{< multiplechoice question="Which?" answer="\\$10{,}000" hint="h" >}}\n\\$10{,}000\n$x$\n{{< /multiplechoice >}}\n').length, 1, 'the option line, and not the key that repeats it');
  for (const sound of [
    'Text costs \\$10,000 now.\n',
    '$$P=\\$10{,}000$$\n',
    'The sum is $10{,}000$ here.\n',
    'A span $a +\n10{,}000$ over a line break.\n',
    '{{< fillin question="Find $P$." answer="10{,}000" accept="10{,}000.0;;10{,}001" hint="h" >}}\n',
    '{{< fillin question="Find $P=10{,}000$." answer="5" hint="As $10{,}000$." answerDisplay="$10{,}000$" >}}\n',
    'Write `10{,}000` in math.\n\n```\n10{,}000\n```\n',
    '{{< graphplot question="Plot." hint="h" ariaLabel="A grid." >}}\n{"note":"10{,}000"}\n{{< /graphplot >}}\n',
  ]) assert.deepEqual(found(sound), [], sound);
});

test('`{,}` in a figure spec prints its braces, in a label of every kind of figure (December 29, 2026)', () => {
  const G = { ariaLabel: 'A graph.', xMin: 0, xMax: 8, yMin: 0, yMax: 6, unit: 40, grid: false };
  const found = (source) => lintHugo(source, SECTION).errors.filter((e) => e.includes('`{,}` in a figure spec prints its braces'));
  const figure = (kind, spec) => `One.\n\n{{< apfigure kind="${kind}" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}\n`;
  const labels = (group) => [
    ['graph', buildGraph, { ...G, texts: [{ at: [2, 2], text: group }] }],
    ['graph', buildGraph, { ...G, xLabel: group }],
    ['graph', buildGraph, { ...G, xMarks: [{ at: 3, label: group }] }],
    ['graph', buildGraph, { ...G, points: [{ at: [2, 2], label: group }] }],
    ['graph', buildGraph, { ...G, texts: [{ at: [2, 2], text: `$${group}$` }] }], // a label has no math span
    ['figure', buildFigure, { ariaLabel: 'x.', texts: [{ at: [2, 2], text: group }] }],
    ['space', buildSpace, { ariaLabel: 'x.', texts: [{ at: [1, 1, 1], text: group }] }],
    ['numberline', buildNumberLine, { ariaLabel: 'x.', min: 0, max: 5, points: [{ at: 2, label: group }] }],
  ];
  for (const [kind, builder, spec] of labels('10{,}000')) {
    assert.match(toSvgString(spec, { builder }), />\$?10\{,\}000\$?</, `the renderer prints the braces: ${JSON.stringify(spec)}`);
    assert.equal(found(figure(kind, spec)).length, 1, JSON.stringify(spec));
  }
  for (const [kind, , spec] of labels('10,000')) assert.deepEqual(found(figure(kind, spec)), [], JSON.stringify(spec));
  assert.match(found(figure('graph', { ...G, xLabel: '10{,}000' }))[0], /^L4: .*write the number with an ordinary comma \(`10,500`\)$/, 'the line is named');
  assert.equal(found(figure('graph', { ...G, ariaLabel: 'To 10{,}000.' })).length, 1, 'the spoken name');
  assert.equal(found(MC_GRAPH([LINE_SPEC.replace('y = 2x', '10{,}000'), LINE_SPEC])).length, 1, 'an option of a graph choice');
  assert.deepEqual(found('The sum is $10{,}000$, and \\$10{,}000 is the other message.\n'), []);
});

// ---- closing tag on an unpaired shortcode ----------------------------------

test('a closing tag on an unpaired shortcode (textin, fillin) is rejected', () => {
  for (const name of ['textin', 'fillin']) {
    const src = `{{< ${name} question="Q?" answer="cell" hint="h" >}}{{< /${name} >}}`;
    const { errors } = lintHugo(src, 'content/test.md');
    assert(
      errors.some((e) => e.includes(`${name} is an unpaired shortcode`)),
      `expected the unpaired-closing-tag lint for ${name}, got ${JSON.stringify(errors)}`,
    );
  }
  const { errors } = lintHugo('{{< textin question="Q?" answer="cell" hint="h" >}}', 'content/test.md');
  assert(!errors.some((e) => e.includes('unpaired shortcode')), 'the unpaired form itself is clean');
});


// ---- sortbins ---------------------------------------------------------------

const SORTBINS_CFG = JSON.stringify({
  bins: ['Prokaryotes', 'Eukaryotes'],
  items: [
    { label: 'Single origin of replication', bin: 0 },
    { label: 'Telomerase present', bin: 1 },
    { label: 'DNA polymerase III elongates strands', bin: 0 },
    { label: 'PCNA sliding clamp', bin: 1 },
  ],
});
const sortbinsWrap = (attrs, cfg = SORTBINS_CFG) => `{{< sortbins ${attrs} >}}\n${cfg}\n{{< /sortbins >}}`;

test('sortbins shortcode rules', () => {
  const good = sortbinsWrap('question="Assign each replication property to the cell type it describes." hint="Think chromosome shape."');
  assert.equal(
    lintHugo(good, 'content/test.md').errors.length,
    0,
    `a well-formed sortbins lints clean: ${lintHugo(good, 'content/test.md').errors.join('; ')}`,
  );

  assert(
    lintHugo(sortbinsWrap('question="" hint="h"'), 'content/test.md')
      .errors.some((e) => e.includes('missing non-empty question')),
    'an empty question is rejected',
  );
  assert(
    lintHugo(sortbinsWrap('question="Sort these." hint="h" answer="x"'), 'content/test.md')
      .errors.some((e) => e.includes('does not take "answer"')),
    'the key lives in the config — answer is rejected',
  );
  assert(
    lintHugo('{{< sortbins question="Sort these." hint="h" >}}\n' + SORTBINS_CFG, 'content/test.md')
      .errors.some((e) => e.includes('is never closed')),
    'an unclosed sortbins is rejected',
  );
  assert(
    lintHugo(sortbinsWrap('question="Sort the $x$ things." hint="h"'), 'content/test.md')
      .errors.some((e) => e.includes('must not contain `$` math')),
    'sortbins takes no math — labels become button names',
  );
  assert(
    lintHugo(sortbinsWrap('question="Sort these." hint="h"', 'not json {'), 'content/test.md')
      .errors.some((e) => e.includes('not valid JSON')),
    'a broken config is reported through the real parser',
  );
  assert(
    lintHugo(sortbinsWrap('question="Sort these."'), 'content/math/book/01-chapter/01-section.md')
      .errors.some((e) => e.includes('missing a hint')),
    'regular-section sortbins exercises require a hint',
  );
});

test('sortbins config rules run through the real parser', () => {
  const grouped = JSON.stringify({
    bins: ['Prokaryotes', 'Eukaryotes'],
    items: [
      { label: 'Single origin of replication', bin: 0 },
      { label: 'DNA polymerase III elongates strands', bin: 0 },
      { label: 'Telomerase present', bin: 1 },
      { label: 'PCNA sliding clamp', bin: 1 },
    ],
  });
  assert(
    lintHugo(sortbinsWrap('question="Sort these." hint="h"', grouped), 'content/test.md')
      .errors.some((e) => e.includes('grouped by bin')),
    'authored order grouped by bin leaks the key through the no-JS shell',
  );
});

test('sortbins giveaway rule — a bin word printed on an item is rejected', () => {
  const giveaway = JSON.stringify({
    bins: ['Prokaryotes', 'Eukaryotes'],
    items: [
      { label: 'Single origin of replication', bin: 0 },
      { label: 'Telomerase present', bin: 1 },
      { label: 'Found only in prokaryotes', bin: 0 },
      { label: 'PCNA sliding clamp', bin: 1 },
    ],
  });
  assert(
    lintHugo(sortbinsWrap('question="Sort these." hint="h"', giveaway), 'content/test.md')
      .errors.some((e) => e.includes('gives its assignment away')),
    'a bin-label content word inside an item label is a giveaway',
  );
});

test('sortbins giveaway rule — a one-token bin label of three characters or fewer still counts', () => {
  const giveaway = JSON.stringify({
    bins: ['A', 'B', 'AB', 'O'],
    items: [
      { label: 'Plasma antibodies: anti-B only', bin: 0 },
      { label: 'Plasma antibodies: anti-A only', bin: 1 },
      { label: 'Plasma antibodies: none', bin: 2 },
      { label: 'Plasma antibodies: both anti-A and anti-B', bin: 3 },
      { label: 'Erythrocyte antigens: A only', bin: 0 },
    ],
  });
  const { errors } = lintHugo(sortbinsWrap('question="Sort these." hint="h"', giveaway), 'content/test.md');
  assert(
    errors.some((e) => e.includes('bin "A" word "a"') && e.includes('gives its assignment away')),
    'a one-letter bin label printed on an item is a giveaway (the length filter is for stopwords inside multi-word labels)',
  );
  const clean = JSON.stringify({
    bins: ['CNS', 'PNS'],
    items: [
      { label: 'Brain and spinal cord', bin: 0 },
      { label: 'Nerves and ganglia', bin: 1 },
    ],
  });
  assert(
    !lintHugo(sortbinsWrap('question="Sort these." hint="h"', clean), 'content/test.md')
      .errors.some((e) => e.includes('gives its assignment away')),
    'a short bin label that no item prints is fine',
  );
});

test('sortbins must be blank-line separated, or Goldmark parses it inline', () => {
  const exercise = sortbinsWrap('question="Sort these." hint="h"');
  const before = `Some prose.\n${exercise}\n\nMore prose.`;
  assert(
    lintHugo(before, 'content/test.md').errors.some((e) => e.includes('blank line BEFORE')),
    'no blank line before is rejected',
  );
  const after = `Some prose.\n\n${exercise}\nMore prose.`;
  assert(
    lintHugo(after, 'content/test.md').errors.some((e) => e.includes('blank line AFTER')),
    'no blank line after is rejected',
  );
  const clean = `Some prose.\n\n${exercise}\n\nMore prose.`;
  assert.equal(
    lintHugo(clean, 'content/test.md').errors.length,
    0,
    `blank-line separated sortbins lints clean: ${lintHugo(clean, 'content/test.md').errors.join('; ')}`,
  );
});


// ---- selfcheck rubric checkpoints -------------------------------------------

const checkpointed = (inner) => `{{< selfcheck question="Why do cells divide?" hint="h" >}}\n${inner}\n{{< /selfcheck >}}`;

test('selfcheck rubric checkpoints — covered clauses pass, everything else is named', () => {
  const good = checkpointed('Cells divide to grow and to repair damaged tissue.\n===CHECKS===\ncells divide to grow\nto repair damaged tissue');
  assert.equal(
    lintHugo(good, 'content/test.md').errors.length,
    0,
    `a covered rubric lints clean: ${lintHugo(good, 'content/test.md').errors.join('; ')}`,
  );

  // One clause is a rubric only under a one-sentence model answer (December 9, 2026).
  const oneClause = (model, clause) => lintHugo(checkpointed(`${model}\n===CHECKS===\n${clause}`), 'content/test.md').errors;
  assert.deepEqual(oneClause('Forceful urination is accomplished by contraction of abdominal muscles.', 'contraction of abdominal muscles'), [], 'a one-point answer carries one clause');
  assert.deepEqual(oneClause('Cells divide, e.g. to grow.', 'cells divide to grow'), [], '"e.g. the" opens no sentence');
  assert(
    oneClause('Cells divide to grow. They also divide to repair damaged tissue.', 'cells divide to grow').some((e) => e.includes('1 checkpoint(s) below ===CHECKS=== — a rubric is 2–6 clauses, or one clause where the model answer is one sentence')),
    'two sentences take two clauses',
  );
  assert(
    oneClause('Cells divide to grow.\n\nThey also divide to repair damaged tissue.', 'cells divide to grow').some((e) => e.includes('a rubric is 2–6 clauses')),
    'two paragraphs take two clauses',
  );
  // A Source note inside the answer is not a sentence of it (Physics 1's 7.3 and 7.4, December 27, 2026).
  const NOTE = '*Source note:* the source gives one case. The other is sound too.';
  assert.deepEqual(oneClause(`Cells divide to grow.\n\n${NOTE}`, 'cells divide to grow'), [], 'one sentence and a Source note carry one clause');
  assert(
    oneClause(`Cells divide to grow. They also divide to repair damaged tissue.\n\n${NOTE}`, 'cells divide to grow').some((e) => e.includes('a rubric is 2–6 clauses')),
    'two sentences and a Source note take two clauses',
  );
  assert(
    oneClause('Cells divide to grow.\n\n*Note:* they also repair tissue.', 'cells divide to grow').some((e) => e.includes('a rubric is 2–6 clauses')),
    'another paragraph is counted',
  );
  assert(
    lintHugo(checkpointed('Model.\n===CHECKS==='), 'content/test.md').errors.some((e) => e.includes('0 checkpoint(s)')),
    'no checkpoint is not a rubric',
  );
  assert(
    lintHugo(checkpointed('Model words here.\n===CHECKS===\na\nb\nc\nd\ne\nf\ng'), 'content/test.md')
      .errors.some((e) => e.includes('a rubric is 2–6 clauses')),
    'seven checkpoints are too many',
  );
  assert(
    lintHugo(checkpointed('Cells divide to grow and to repair damaged tissue.\n===CHECKS===\ncells divide to grow\nmitochondria produce ATP'), 'content/test.md')
      .errors.some((e) => e.includes('not covered by the model answer')),
    'a checkpoint bringing its own claim is rejected',
  );
  assert(
    lintHugo(checkpointed('Cells divide to grow and to repair damaged tissue.\n===CHECKS===\ncells divide to grow\nthe $x$ of tissue'), 'content/test.md')
      .errors.some((e) => e.includes('must not contain `$` math')),
    'a checkpoint is a checkbox label — no math',
  );
  // Checkpoint labels render as plain text (textContent), so raw HTML in one
  // prints literally as tag soup; the model answer above the line keeps its.
  assert(
    lintHugo(checkpointed('The frequency of pp individuals is p<sup>2</sup> in the population.\n===CHECKS===\nthe frequency of pp individuals is p<sup>2</sup>\nin the population'), 'content/test.md')
      .errors.some((e) => e.includes('contains a raw HTML tag')),
    'a raw HTML tag inside a checkpoint is rejected',
  );
  assert.equal(
    lintHugo(checkpointed('The frequency of pp individuals is p<sup>2</sup> in the population.\n===CHECKS===\nthe frequency of pp individuals is p²\nin the population'), 'content/test.md')
      .errors.length,
    0,
    'HTML in the model answer with a Unicode-glyph checkpoint lints clean',
  );
  assert(
    lintHugo(checkpointed('===CHECKS===\ncells divide to grow\nto repair tissue'), 'content/test.md')
      .errors.some((e) => e.includes('model answer above ===CHECKS=== is empty')),
    'the model answer must survive the split',
  );
  assert(
    lintHugo(checkpointed('Model one.\n===CHECKS===\nmodel one\nmodel one again\n===CHECKS===\nmodel'), 'content/test.md')
      .errors.some((e) => e.includes('more than one ===CHECKS=== line')),
    'a second sentinel is rejected',
  );
});

test('selfcheck rubric checkpoints — a superscript glyph or a glued Greek letter reads as its own token', () => {
  const model = 'Substitute $u=\\sin\\theta$, so the integrand $\\sin^2\\theta\\cos\\theta\\,d\\theta$ becomes $u^2\\,du$.';
  for (const [glued, spaced] of [['sin²θ', 'sin² θ'], ['dθ', 'd θ']]) {
    for (const clause of [glued, spaced]) {
      const errors = lintHugo(checkpointed(`${model}\n===CHECKS===\nthe integrand ${clause}\nbecomes u² du`), 'content/test.md').errors;
      assert.equal(errors.length, 0, `${clause}: ${errors.join('; ')}`);
    }
    assert.equal(normalizeText(rubricCoverageText(glued)), normalizeText(rubricCoverageText(spaced)), glued);
  }
  assert.equal(normalizeText(rubricCoverageText('$\\sin^2\\theta$')), 'sin 2 theta');
  assert.equal(normalizeText(rubricCoverageText('sin²θ')), 'sin 2 θ');
  // a checkpoint bringing its own claim is still refused
  assert(
    lintHugo(checkpointed(`${model}\n===CHECKS===\nthe integrand tan²θ sec θ\nbecomes u² du`), 'content/test.md')
      .errors.some((e) => e.includes('is not covered by the model answer')),
  );
});


// ---- per-book practice floors and rubric requirements -----------------------

const floorPage = (count) => {
  const textins = Array.from({ length: count }, (_, i) => (
    `{{< textin question="Name entry ${'x'.repeat(i + 1)} of the study list." answer="term${i}" hint="Recall the list." >}}`
  )).join('\n\n');
  return `---
title: Floor fixture
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify the shared terms
{{< /callout >}}

Body prose.

## Key terms

- **term0** — a term.

## Practice

### Identify the shared terms

${textins}

${ATTRIBUTION}
`;
};

test("practice floors are per book — biology's landed floor is 3/8, math keeps 2/5", () => {
  const bioPath = 'content/life-health-sciences/biology/01-x/01-y.md';
  const five = floorPage(5);
  assert(
    lintHugo(five, bioPath).errors.some((e) => e.includes('at least 8 are required')),
    "biology's landed floor rejects five exercises by default",
  );
  assert.equal(
    lintHugo(five, 'content/math/precalculus/01-x/01-y.md').errors.length,
    0,
    'a math book keeps the 2/5 default',
  );
  const eight = floorPage(8);
  assert.equal(
    lintHugo(eight, bioPath).errors.length,
    0,
    `eight exercises satisfy biology's landed floor: ${lintHugo(eight, bioPath).errors.join('; ')}`,
  );
  assert(
    lintHugo(eight, bioPath, { bookRules: { 'life-health-sciences/biology': { practice: { perObjective: 3, perSection: 9 } } } })
      .errors.some((e) => e.includes('at least 9 are required')),
    'an override can still raise a floor for a future retrofit run',
  );
});

test('a Chemistry checkpoint is a run of the model answer’s words; the life-sciences books keep the overlap bar', () => {
  const chem = 'content/physical-sciences/chemistry/04-x/04-y.md';
  const bio = 'content/life-health-sciences/biology/01-x/01-y.md';
  const runError = (src, file) => lintHugo(src, file).errors.filter((e) => e.includes('is not a run of the model answer'));
  // 4.4's gold atoms, as written before November 15, 2026: every word of the
  // second clause is the model answer's, so the overlap bar passes it.
  const joined = checkpointed('This amount cannot be weighed by ordinary balances and is worthless.\n===CHECKS===\nthis amount cannot be weighed by ordinary balances\nthis amount is worthless');
  assert.equal(runError(joined, chem).length, 1, 'two runs joined over the words between them are refused in Chemistry');
  assert(runError(joined, chem)[0].includes('"this amount is worthless"'), 'the message names the clause');
  assert.equal(lintHugo(joined, bio).errors.length, 0, `a life-sciences book keeps the overlap bar: ${lintHugo(joined, bio).errors.join('; ')}`);
  const copied = checkpointed('This amount cannot be weighed by ordinary balances and is worthless.\n===CHECKS===\nthis amount cannot be weighed by ordinary balances\nis worthless');
  assert.equal(lintHugo(copied, chem).errors.length, 0, `copied clauses lint clean: ${lintHugo(copied, chem).errors.join('; ')}`);
  // A checkpoint is plain text and the model answer is TeX: the same words.
  const notation = checkpointed('$m_l$ determines the orientation of the orbitals, and $\\Delta H^\\circ$ is twice the value for H₂O(*g*).\n===CHECKS===\nmₗ determines the orientation of the orbitals\nΔH° is twice the value for H₂O(g)');
  assert.equal(lintHugo(notation, chem).errors.length, 0, `notation is not a rewording: ${lintHugo(notation, chem).errors.join('; ')}`);
  // The overlap bar would refuse this one for its notation alone: it finds
  // three of the second clause's four tokens, 0.75 against the bar of 0.8.
  const symbols = checkpointed('For an orbital of type (y): $l = 1$, $m_l = -1, 0, \\text{ or } +1$.\n===CHECKS===\nfor an orbital of type (y)\nmₗ = −1, 0, or +1');
  assert.equal(lintHugo(symbols, chem).errors.length, 0, `Chemistry is held to the run alone: ${lintHugo(symbols, chem).errors.join('; ')}`);
  const turned = checkpointed('For an orbital of type (y): $l = 1$, $m_l = -1, 0, \\text{ or } +1$.\n===CHECKS===\nfor an orbital of type (y)\nmₗ = +1, 0, or −1');
  assert.equal(runError(turned, chem).length, 1, 'a clause that turns a sign is not the model answer’s');
  // A Knowledge Check page of the book is held to it too.
  const kc = '{{< selfcheck question="Why?" >}}\nIn solid form its ions are unable to flow.\n===CHECKS===\nin solid form\nits ions cannot flow\n{{< /selfcheck >}}';
  assert.equal(runError(kc, 'content/physical-sciences/chemistry/knowledge-check-01-03.md').length, 1, 'a reworded Knowledge Check clause is refused');
});

test('bookRulesFor merges an override key by key over the published profile', () => {
  assert.deepEqual(bookRulesFor('math/prealgebra'), BOOK_RULES.default, 'an unlisted book gets the defaults');
  assert.deepEqual(bookRulesFor(''), BOOK_RULES.default, 'a page outside any book gets the defaults');
  assert.deepEqual(bookRulesFor('life-health-sciences/biology'), BOOK_RULES['life-health-sciences/biology']);
  const partial = bookRulesFor('life-health-sciences/biology', {
    'life-health-sciences/biology': { knowledgeCheck: { perSection: 4, autoGraded: 2 } },
  });
  assert.deepEqual(partial.knowledgeCheck, { perSection: 4, autoGraded: 2 }, 'the overridden key moves');
  assert.deepEqual(partial.practice, BOOK_RULES['life-health-sciences/biology'].practice, 'the other key keeps the published value');
  const fresh = bookRulesFor('physical-sciences/physics', {
    'physical-sciences/physics': { practice: { perObjective: 1, perSection: 4 } },
  });
  assert.deepEqual(fresh.practice, { perObjective: 1, perSection: 4 });
  assert.equal(fresh.knowledgeCheck, null, 'a new book has no quota until one is published');
  const chemistry = bookRulesFor('physical-sciences/chemistry');
  assert.deepEqual(chemistry.practice, BOOK_RULES.default.practice, 'Chemistry publishes no practice profile, so it gets the default floor');
  assert.deepEqual(chemistry.knowledgeCheck, { perSection: { min: 2, max: 3 }, autoGraded: 1, fillins: true });
});

test('every regular-section selfcheck requires a rubric, whatever the book', () => {
  // The requirement used to be keyed per book, which made it an exemption in
  // disguise: every selfcheck in the corpus is biology and carries a rubric,
  // so the only thing the book gate could ever do was let a math selfcheck
  // ship rubric-less. The corpus was clean, so the rule is unconditional.
  const bare = '{{< selfcheck question="Why?" hint="h" >}}\nModel words here.\n{{< /selfcheck >}}';
  for (const path of ['content/life-health-sciences/biology/01-x/01-y.md', 'content/math/precalculus/01-x/01-y.md']) {
    assert(
      lintHugo(bare, path).errors.some((e) => e.includes('requires rubric checkpoints')),
      `a bare selfcheck on ${path} is refused`,
    );
  }
  assert(
    !lintHugo(bare, 'content/test.md').errors.some((e) => e.includes('requires rubric checkpoints')),
    'a fragment outside any section (a documentation example) is exempt',
  );
  const withRubric = '{{< selfcheck question="Why?" hint="h" >}}\nModel words here.\n===CHECKS===\nmodel words\nwords here\n{{< /selfcheck >}}';
  assert(
    !lintHugo(withRubric, 'content/math/precalculus/01-x/01-y.md').errors.some((e) => e.includes('requires rubric checkpoints')),
    'a checkpointed selfcheck satisfies the requirement',
  );
});


test('an indented pretty-printed sortbins config survives the documentation mask', () => {
  // Markdown treats 4-space-indented lines as code; the lint must parse the
  // config from the raw source, or a pretty-printed items array reads as
  // empty (the mask ate 10.5's seven items).
  const indented = `{{< sortbins question="Assign each replication property to the cell type." hint="h" >}}
{
    "bins": ["Prokaryotes", "Eukaryotes"],
    "items": [
        { "label": "Single origin of replication", "bin": 0 },
        { "label": "Telomerase present", "bin": 1 },
        { "label": "DNA polymerase III elongates strands", "bin": 0 },
        { "label": "PCNA sliding clamp", "bin": 1 }
    ]
}
{{< /sortbins >}}`;
  assert.equal(
    lintHugo(indented, 'content/test.md').errors.length,
    0,
    `indented config lints clean: ${lintHugo(indented, 'content/test.md').errors.join('; ')}`,
  );
});


test('a raw newline inside a shortcode param is rejected — Hugo refuses it', () => {
  const multi = '{{< textin question="Name the\nterm." answer="cell" hint="h" >}}';
  assert(
    lintHugo(multi, 'content/test.md').errors.some((e) => e.includes('contains a raw newline')),
    'a multi-line param value must fail before Hugo does',
  );
  const single = '{{< textin question="Name the organelle that makes ATP." answer="mitochondria" hint="h" >}}';
  assert(
    !lintHugo(single, 'content/test.md').errors.some((e) => e.includes('contains a raw newline')),
    'single-line params are untouched',
  );
});

// ---- Knowledge Check per-section quota ------------------------------------
const kcMC = (q, i) => `{{< multiplechoice question="${q} ${i}?" answer="yes" >}}\nyes\nno\n{{< /multiplechoice >}}`;
const kcTextin = (q, i) => `{{< textin question="${q} ${i} name it." answer="mitochondria" >}}`;
const kcSelfcheck = (q, i) => `{{< selfcheck question="${q} ${i} why?" >}}\nModel words here.\n===CHECKS===\nmodel words\nwords here\n{{< /selfcheck >}}`;
const kcItems = (n, kind = kcMC, tag = 'q') => Array.from({ length: n }, (_, i) => kind(tag, i)).join('\n\n');
const kcPage = (counts, kind) => [
  '---\ntitle: "Knowledge Check: Chapters 1–2"\n---',
  '## Chapter 1: One',
  `### 1.1 First\n\n${kcItems(counts[0], kind, 'a')}`,
  `### 1.2 Second\n\n${kcItems(counts[1], kind, 'b')}`,
  '## Chapter 2: Two',
  `### 2.1 Third\n\n${kcItems(counts[2], kind, 'c')}`,
  ATTRIBUTION,
].join('\n\n');
const bioKC = 'content/life-health-sciences/biology/knowledge-check-01-02.md';
const mathKC = 'content/math/precalculus/knowledge-check-01-02.md';
// A quota book's check also runs the duplicate-stem rule, which needs the
// section side: these tests supply an empty index unless they are about
// duplicates, so a quota assertion sees quota errors only.
const noSections = { loadPracticeIndex: () => buildPracticeIndex([]) };
const lintKC = (src, path = bioKC, extra = {}) => lintHugo(src, path, { ...noSections, ...extra });

test("a life-sciences Knowledge Check holds exactly the book's quota per section", () => {
  const short = lintKC(kcPage([3, 2, 3]), bioKC).errors;
  assert.equal(short.length, 1, `one quota error expected: ${short.join('; ')}`);
  assert.match(short[0], /`### 1\.2` has 2 item\(s\) — this book's quota is exactly 3/);
  const long = lintKC(kcPage([3, 3, 4]), bioKC).errors;
  assert(long.some((e) => e.includes('`### 2.1` has 4 item(s)')), 'four items overshoot the exact quota');
  assert.equal(lintKC(kcPage([3, 3, 3]), bioKC).errors.length, 0, 'three everywhere is clean');
  assert.equal(lintKC(kcPage([3, 2, 3]), mathKC).errors.length, 0, 'math Knowledge Checks have no quota');
  assert(
    lintKC(kcPage([3, 3, 3]), bioKC, { bookRules: { 'life-health-sciences/biology': { knowledgeCheck: { perSection: 4, autoGraded: 1 } } } })
      .errors.some((e) => e.includes('quota is exactly 4')),
    'an override can move the quota for a future book or retrofit',
  );
  assert(
    lintKC(kcPage([3, 2, 3]), mathKC, { bookRules: { 'math/precalculus': { knowledgeCheck: { perSection: 3, autoGraded: 1 } } } })
      .errors.some((e) => e.includes('quota is exactly 3')),
    'a quota published for a math book would apply there too — the rule is per profile, not per shelf',
  );
});

test("a Chemistry Knowledge Check holds two to three items per section, one of them auto-graded, and may grade numbers", () => {
  const chemKC = 'content/physical-sciences/chemistry/knowledge-check-01-02.md';
  const kcFillin = (q, i) => `{{< fillin question="${q} ${i}: enter the mass in grams." answer="1.${i}5" answerForm="sig-figs:3 last-digit:0" >}}`;
  assert.equal(lintKC(kcPage([2, 3, 2]), chemKC).errors.length, 0, 'two and three are both inside the range');
  const short = lintKC(kcPage([2, 1, 3]), chemKC).errors;
  assert.equal(short.length, 1, `one quota error expected: ${short.join('; ')}`);
  assert.match(short[0], /`### 1\.2` has 1 item\(s\) — this book's quota is 2 to 3 per section/);
  assert(lintKC(kcPage([2, 3, 4]), chemKC).errors.some((e) => e.includes('`### 2.1` has 4 item(s)')), 'four overshoots the range');
  assert.equal(
    lintKC(kcPage([2, 2, 2], kcFillin), chemKC).errors.filter((e) => /Knowledge Check/.test(e)).length, 0,
    'numeric fill-ins are this book\'s graded items, and a fill-in is auto-graded',
  );
  assert(
    lintKC(kcPage([2, 2, 2], kcSelfcheck), chemKC).errors.some((e) => e.includes('has no auto-graded item (fillin, multiplechoice, textin, or sortbins)')),
    'a section of only selfchecks is not tested',
  );
  assert(
    lintKC(kcPage([3, 3, 3], kcFillin), bioKC).errors.some((e) => e.includes('fillin/graphplot on a life-sciences Knowledge Check')),
    'the life-sciences refusal of fill-ins is unchanged',
  );
});

test('a complex salt whose brackets Markdown would read as a link is an error', () => {
  const page = (cell) => `| Substance | Value |\n|---|---|\n| ${cell} | −762.7 |\n`;
  const errors = lintHugo(page('[Co(en)₃](ClO₄)₃'), 'content/physical-sciences/chemistry/appendices/g-x.md').errors;
  assert(errors.some((e) => e.includes('as a link to "ClO₄"')), `the unescaped salt is refused: ${errors.join('; ')}`);
  assert.equal(
    lintHugo(page('\\[Co(en)₃\\](ClO₄)₃'), 'content/physical-sciences/chemistry/appendices/g-x.md').errors.filter((e) => e.includes('as a link')).length, 0,
    'escaped brackets print as brackets',
  );
  assert.equal(
    lintHugo('See [the table](https://example.org/table).\n', 'content/math/prealgebra/x.md').errors.filter((e) => e.includes('as a link')).length, 0,
    'a real link is left alone',
  );
});

test('TeX between escaped brackets is an error; brackets alone are brackets', () => {
  const about = (text) => lintHugo(text, 'content/math/prealgebra/x.md').errors.filter((e) => e.includes('is not math on this site'));
  for (const tex of ['So \\(x^2\\) is even.\n', '\\[\n\\frac{1}{2}\n\\]\n', 'The term \\(a_n\\).\n']) assert.equal(about(tex).length, 1, tex);
  for (const plain of ['\\[Co(NH₃)₆\\]Cl₂ and \\(a\\).\n', '\\[PCl₄⁺]\\[PCl₆⁻]\n', '$$\\begin{aligned} a &= b^2 \\\\[6pt] &= \\left[c_1\\right] \\end{aligned}$$\n']) assert.deepEqual(about(plain), [], plain);
});

test('an appendix page needs the attribution footer and nothing a section needs', () => {
  const appendix = 'content/physical-sciences/chemistry/appendices/d-fundamental-physical-constants.md';
  const body = '---\ntitle: "Appendix D: Fundamental Physical Constants"\nsource_appendix: "D"\n---\n\n**Fundamental Physical Constants**\n\n| Name and Symbol | Value |\n|---|---|\n| atomic mass unit (amu) | $1.6605402 \\times 10^{-27}$ kg |\n';
  assert(
    lintHugo(body, appendix).errors.some((e) => e.includes('page has no attribution footer')),
    'an appendix page without a footer is refused',
  );
  assert.deepEqual(lintHugo(`${body}\n${ATTRIBUTION}\n`, appendix).errors, [], 'with its footer it is clean: no objectives callout, no Practice block');
});

test('a Knowledge Check section group ends at the next chapter heading', () => {
  // 1.2 is the last section of chapter 1 and 2.1 the first of chapter 2: if the
  // `##` did not terminate 1.2's group, 1.2 would read as 2 + 4 = 6 and 2.1 as 4.
  const errors = lintKC(kcPage([3, 2, 4]), bioKC).errors;
  assert(errors.some((e) => e.includes('`### 1.2` has 2 item(s)')), '1.2 counts only its own items');
  assert(errors.some((e) => e.includes('`### 2.1` has 4 item(s)')), '2.1 counts only its own items');
});

test('a life-sciences Knowledge Check section needs an auto-graded item and refuses fillin', () => {
  const allSelf = lintKC(kcPage([3, 3, 3], kcSelfcheck), bioKC).errors;
  assert.equal(allSelf.filter((e) => e.includes('has no auto-graded item')).length, 3, `every all-selfcheck section errors: ${allSelf.join('; ')}`);
  assert.equal(lintKC(kcPage([3, 3, 3], kcTextin), bioKC).errors.length, 0, 'textin is auto-graded');
  const withFillin = kcPage([3, 3, 3]).replace(kcMC('a', 0), '{{< fillin question="Compute a 0." answer="1" >}}');
  assert(
    lintKC(withFillin).errors.some((e) => e.includes('fillin/graphplot on a life-sciences Knowledge Check')),
    'fillin is refused on a quota book',
  );
  const loose = `---\ntitle: x\n---\n\n${kcMC('z', 0)}\n\n## Chapter 1: One\n\n### 1.1 First\n\n${kcItems(3)}`;
  assert(
    lintKC(loose).errors.some((e) => e.includes('sits above the first `### N.M`')),
    'an item outside every section group errors',
  );
});

test('a Knowledge Check selfcheck needs a rubric but no hint', () => {
  const bare = '{{< selfcheck question="Why?" >}}\nModel words here.\n{{< /selfcheck >}}';
  for (const path of [bioKC, mathKC]) {
    assert(
      lintKC(bare, path).errors.some((e) => e.includes('requires rubric checkpoints')),
      `a bare selfcheck on ${path} is refused — with no hint and no key, the rubric is what makes it self-gradable`,
    );
  }
  assert(
    !lintKC(kcPage([3, 3, 3], kcSelfcheck), bioKC).errors.some((e) => e.includes('missing a hint')),
    'Knowledge Check items never need hints',
  );
});

// ---- Knowledge Check duplicate-stem rule -----------------------------------
// The section side is a fixture page indexed the way lint-all and
// verify-section index the real book; the check side is one section group
// at the quota, so the only errors in play are duplicates.
const SECTION_PAGE = 'content/life-health-sciences/biology/04-cell-structure/02-prokaryotic-cells.md';
const sectionSrc = [
  '{{< multiplechoice question="Which of the following organisms is a prokaryote?" answer="E. coli" hint="h" >}}',
  'amoeba\ninfluenza A virus\ncharophyte algae\nE. coli\n{{< /multiplechoice >}}',
  '{{< textin question="Prokaryotes are single-celled organisms of the domains ________." answer="Bacteria and Archaea" hint="h" >}}',
  '{{< textin question="A reproductive isolation mechanism that occurs before zygote formation is called a(n) ________." answer="prezygotic barrier" hint="h" >}}',
  '{{< selfcheck question="Explain why not all microbes are harmful." hint="h" >}}\nSome are helpful.\n===CHECKS===\nsome are helpful\n{{< /selfcheck >}}',
].join('\n\n');
const sectionIndex = () => buildPracticeIndex(practiceItems(sectionSrc).map((item) => ({ file: SECTION_PAGE, ...item })));
const withSections = { loadPracticeIndex: sectionIndex };
const kcGroup = (...items) => [
  '---\ntitle: "Knowledge Check: Chapters 1–1"\n---',
  '## Chapter 1: One',
  `### 1.1 First\n\n${[...items, kcMC('filler', 1), kcMC('filler', 2)].slice(0, 3).join('\n\n')}`,
  ATTRIBUTION,
].join('\n\n');
const duplicateErrors = (src) => lintKC(src, bioKC, withSections).errors.filter((e) => e.includes('duplicates a section Practice item'));

test('a Knowledge Check stem that repeats a section item verbatim is refused, naming the page and line', () => {
  const copied = kcGroup('{{< textin question="Prokaryotes are single-celled organisms of the domains ________." answer="Bacteria and Archaea" >}}');
  const errors = duplicateErrors(copied);
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /Knowledge Check textin duplicates a section Practice item \(content\/life-health-sciences\/biology\/04-cell-structure\/02-prokaryotic-cells\.md line 9\)/);
  assert.match(errors[0], /write a fresh stem from the module/);
  const selfcheck = kcGroup('{{< selfcheck question="Explain why not all microbes are harmful." >}}\nWords.\n===CHECKS===\nwords\n{{< /selfcheck >}}');
  assert.equal(duplicateErrors(selfcheck).length, 1, 'a selfcheck stem counts too');
  const fresh = kcGroup('{{< textin question="Name the two domains whose members are all prokaryotes." answer="Bacteria and Archaea" >}}');
  assert.equal(duplicateErrors(fresh).length, 0, 'the same fact behind a different stem is allowed');
});

test('stem equality ignores case, punctuation, blanks, and Markdown emphasis', () => {
  const respelled = kcGroup('{{< textin question="*Prokaryotes* are single celled organisms of the domains ____!" answer="Bacteria and Archaea" >}}');
  assert.equal(duplicateErrors(respelled).length, 1, 'a respelling of the same sentence is the same stem');
});

test('a cloze that moves the blank along the same sentence is the same item; a contrast twin is not', () => {
  const moved = kcGroup('{{< textin question="________ are single-celled organisms of the domains Bacteria and Archaea." answer="Prokaryotes" >}}');
  const errors = duplicateErrors(moved);
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /line 9/, 'the section cloze on that sentence is named');
  const twin = kcGroup('{{< textin question="A reproductive isolation mechanism that occurs after zygote formation is called a(n) ________." answer="postzygotic barrier" >}}');
  assert.equal(duplicateErrors(twin).length, 0, 'before/after twins differ by a word and reconstruct to different sentences');
});

test('a Knowledge Check stem that repeats a sibling Knowledge Check is refused, but the check under lint is never compared with itself', () => {
  // The index carries the book's other checks; a scratch copy of the
  // committed page of the same range shares its file name and is the same
  // page, so its own items must not read as duplicates.
  const SIBLING = 'content/life-health-sciences/biology/knowledge-check-11-17.md';
  const stem = '{{< textin question="A hypothesis that experimental results can disprove is ________." answer="falsifiable" >}}';
  const indexed = (file) => buildPracticeIndex([
    ...practiceItems(sectionSrc).map((item) => ({ file: SECTION_PAGE, ...item })),
    ...practiceItems(stem).map((item) => ({ file, ...item })),
  ]);
  const sibling = lintKC(kcGroup(stem), bioKC, { loadPracticeIndex: () => indexed(SIBLING) }).errors.filter((e) => e.includes('duplicates'));
  assert.equal(sibling.length, 1, sibling.join('; '));
  assert.match(sibling[0], /Knowledge Check textin duplicates an item on another Knowledge Check \(content\/life-health-sciences\/biology\/knowledge-check-11-17\.md line 1\)/);
  const self = lintKC(kcGroup(stem), bioKC, { loadPracticeIndex: () => indexed(bioKC) }).errors.filter((e) => e.includes('duplicates'));
  assert.equal(self.length, 0, `the page's own committed copy is not a sibling: ${self.join('; ')}`);
  const scratch = lintKC(kcGroup(stem), `/tmp/scratch/${bioKC}`, { loadPracticeIndex: () => indexed(bioKC) }).errors.filter((e) => e.includes('duplicates'));
  assert.equal(scratch.length, 0, `a scratch copy at a mirrored path is the same page: ${scratch.join('; ')}`);
});

test('two multiple choices share a stem only when they share an option set; any other kind pair is a duplicate on the stem alone', () => {
  const sameOptions = kcGroup('{{< multiplechoice question="Which of the following organisms is a prokaryote?" answer="E. coli" >}}\nE. coli\ncharophyte algae\namoeba\ninfluenza A virus\n{{< /multiplechoice >}}');
  assert.equal(duplicateErrors(sameOptions).length, 1, 'the same options in another order are the same item');
  const otherOptions = kcGroup('{{< multiplechoice question="Which of the following organisms is a prokaryote?" answer="Halobacterium" >}}\nHalobacterium\nParamecium\nyeast\nmoss\n{{< /multiplechoice >}}');
  assert.equal(duplicateErrors(otherOptions).length, 0, 'a different option set is a different keyed emphasis');
  const clozeAsChoice = kcGroup('{{< multiplechoice question="Prokaryotes are single-celled organisms of the domains ________." answer="Bacteria and Archaea" >}}\nBacteria and Archaea\nBacteria and Eukarya\nArchaea and Eukarya\n{{< /multiplechoice >}}');
  assert.equal(duplicateErrors(clozeAsChoice).length, 1, 'a section textin re-asked as a multiple choice is still its stem');
});

test('the duplicate-stem rule refuses to run silently', () => {
  const page = kcGroup('{{< textin question="Fresh stem here." answer="term" >}}');
  const unsupplied = lintHugo(page, bioKC).errors;
  assert(unsupplied.some((e) => e.includes('cannot run: lintHugo was called without options.loadPracticeIndex')), unsupplied.join('; '));
  const failing = lintHugo(page, bioKC, { loadPracticeIndex: () => { throw new Error('content/x is not a directory'); } }).errors;
  assert(failing.some((e) => e.includes('cannot run: content/x is not a directory')), 'a loader failure is reported in its own words');
  assert.equal(lintHugo(page, mathKC).errors.length, 0, 'a book with no quota needs no loader');
  const key = [];
  lintHugo(page, bioKC, { loadPracticeIndex: (bookKey) => { key.push(bookKey); return buildPracticeIndex([]); } });
  assert.deepEqual(key, ['life-health-sciences/biology'], 'the loader is asked for the page\'s own book');
  // A scratch copy at a path with no book segment used to pass with every
  // per-book rule silently unapplied — the quota included.
  const stray = lintHugo(page, 'scratch/knowledge-check-01-02.md').errors;
  assert(stray.some((e) => e.includes('Knowledge Check page has no book key')), stray.join('; '));
  assert(!lintHugo(page, `scratch/${bioKC}`, withSections).errors.some((e) => e.includes('no book key')), 'a mirrored scratch path carries the key');
});

test('a Knowledge Check stem stands alone — "this section" has no referent on a cumulative page', () => {
  const page = kcGroup('{{< textin question="According to this section, the smallest unit of a polymer is a ________." answer="monomer" >}}');
  const errors = lintKC(page, bioKC, withSections).errors.filter((e) => e.includes('stem says'));
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /stem says "this section"/);
  assert.equal(lintHugo(page, mathKC).errors.filter((e) => e.includes('stem says')).length, 1, 'every book\'s Knowledge Check, quota or not');
  const chapter = kcGroup('{{< selfcheck question="What example does the chapter give?" >}}\nM.\n===CHECKS===\nm\n{{< /selfcheck >}}');
  assert.match(lintKC(chapter, bioKC, withSections).errors.find((e) => e.includes('stem says')) ?? '', /"the chapter"/);
  const section = '{{< textin question="According to this section, x is ________." answer="y" hint="h" >}}';
  assert.equal(lintHugo(section, SECTION).errors.filter((e) => e.includes('stem says')).length, 0, 'a section page may point at itself');
});

// ---- each thing once (practice.distinctItems) -------------------------------
test('a biology page asks each thing once: one sentence clozed twice, or a repeated stem, is an error on the later item', () => {
  const bio = 'content/life-health-sciences/biology/22-prokaryotes/03-metabolism.md';
  const page = (...items) => `## Practice\n\n### Objective\n\n${items.join('\n\n')}`;
  const only = (src, path = bio) => lintHugo(src, path).errors.filter((e) => e.includes('duplicates an earlier item on this page'));
  const clozeA = '{{< textin question="Nutrients required in ________ are called macronutrients." answer="large amounts" hint="h" >}}';
  const clozeB = '{{< textin question="Nutrients required in large amounts are called ________." answer="macronutrients" hint="h" >}}';
  const twin = '{{< textin question="Nutrients required in trace amounts are called ________." answer="micronutrients" hint="h" >}}';
  const errors = only(page(clozeA, clozeB));
  assert.equal(errors.length, 1, errors.join('; '));
  assert.match(errors[0], /^L\d+: textin duplicates an earlier item on this page \(line 5, textin "Nutrients required in ________ are called macronutrients\."\)/);
  assert.equal(only(page(clozeB, twin)).length, 0, 'a contrast twin reconstructs to a different sentence');
  assert.equal(only(page(clozeA, clozeB), 'content/math/prealgebra/01-x/01-y.md').length, 0, 'math books do not opt in — a math stem\'s operators are its content');
  const mc = (answer, options) => `{{< multiplechoice question="Which statement is true?" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
  assert.equal(only(page(mc('a', ['a', 'b']), mc('c', ['c', 'd']))).length, 0, 'a generic stem with another option set is another item');
  assert.equal(only(page(mc('a', ['a', 'b']), mc('b', ['b', 'a']))).length, 1, 'the same options in another order are the same item');
  const selfcheck = '{{< selfcheck question="Nutrients required in large amounts are called ________." hint="h" >}}\nM.\n===CHECKS===\nm\n{{< /selfcheck >}}';
  assert.equal(only(page(clozeB, selfcheck)).length, 1, 'a selfcheck repeating a textin stem is the same stem');
  assert.equal(
    lintHugo(page(clozeA, clozeB), bio, { bookRules: { 'life-health-sciences/biology': { practice: { perObjective: 3, perSection: 8 } } } }).errors.filter((e) => e.includes('duplicates an earlier item')).length,
    0,
    'a profile without distinctItems does not run the rule',
  );
});

// The <br/> rule reads a cell, not a row: 17.4's table of K, ΔG°, and E°cell
// prints its relations as math and its fourth column's two lines, which hold
// no math, with a <br> (the gate run of December 3, 2026).
test('a <br> in a cell of words beside cells of math joins no math spans', () => {
  const errors = (source) => lintHugo(source, SECTION).errors.filter((e) => e.includes('table cell joins math spans with <br/>'));
  assert.deepEqual(errors('| $K$ | |\n|---|---|\n| $> 1$ | Reaction is spontaneous<br>Products more abundant |'), []);
  assert.equal(errors('| a | b |\n|---|---|\n| $> 1$<br>$< 2$ | c |').length, 1);
  assert.equal(errors('| a | b |\n|---|---|\n| c | $x = 1$<br>words |').length, 1, 'a cell with math and a <br>');
});

/* ---------------------------------------------------- once-untested rules */

// Thirteen `err()` sites had never been executed by any test (a coverage
// run found them), so a regression in any of them would have shipped
// silently. One fixture each; the message substring is the contract.
test('each once-untested rule still fires on its own construct', () => {
  const fires = (source, needle, path = SECTION) => assert(
    lintHugo(source, path).errors.some((e) => e.includes(needle)),
    `expected ${JSON.stringify(needle)} for ${JSON.stringify(source.slice(0, 80))}: ${lintHugo(source, path).errors.join('; ')}`,
  );
  const fillinWith = (attrs) => `{{< fillin question="Find it." ${attrs} hint="h" >}}`;
  fires('Compute $\\dfrac{1}{2}$.', '\\dfrac is banned');
  fires('$$\\begin{array}{r@{}l} a & b \\end{array}$$', 'array column spec uses @{…}');
  fires('| a | b |\n|---|---|\n| $x=1$<br/>$y=2$ | c |', 'table cell joins math spans with <br/>');
  fires('<div style="background: url(figure.png)">x</div>', 'file-backed image');
  fires('<style>.a { background-image: url("figure.png"); }</style>', 'file-backed image');
  fires(fillinWith('answer="1" answerMode="ordered"'), 'answerMode must be "expression" or "unordered"');
  fires(fillinWith('answer="1" answerMode="unordered"'), 'unordered answer needs at least two comma-separated members');
  fires('{{< fillin question="Express the ratio of 2 to 5 as a percent." answer="40\\%" hint="h" >}}', 'add "percent" to answerForm');
  fires(fillinWith('answer="10^-3"'), 'unbraced negative exponent');
  fires(fillinWith('answer="x \\neq 2"'), 'true/false statement (contains \\neq)');
  fires('{{< multiplechoice question="Which?" answer="a" >}}\na\nb\n{{< /multiplechoice >}}', 'regular-section exercise is missing a hint');
  fires('{{< multiplechoice question="Which?" hint="h" >}}\na\nb\n{{< /multiplechoice >}}', 'multiplechoice: missing non-empty answer');
  fires('{{< multiplechoice question="Which?" answer="c" hint="h" >}}\na\nb\n{{< /multiplechoice >}}', 'is not one of the options');
  fires(`${MC_GRAPH([LINE_SPEC, CURVE_SPEC])}\n\n${MC_GRAPH([CURVE_SPEC, LINE_SPEC])}`, 'use answerIndex=0 — vary the correct position');
  fires('{{< multiplechoice question="Which?" answer="\\cos^3\\theta" hint="h" >}}\n\\cos^3\\theta\n\\sin^3\\theta\n{{< /multiplechoice >}}', 'has TeX outside `$…$`');
  fires('{{< multiplechoice question="Which?" answer="$x$" hint="h" >}}\n$x$\nYes, x^2 is\n{{< /multiplechoice >}}', 'has TeX outside `$…$`');
  const mathOptions = lintHugo('{{< multiplechoice question="Which?" answer="$\\cos^3\\theta$" hint="h" >}}\n$\\cos^3\\theta$\nYes, because $\\sin x$ costs \\$5\n{{< /multiplechoice >}}', SECTION).errors;
  assert.deepEqual(mathOptions.filter((e) => e.includes('TeX outside')), []);
});

/* -------------------------------------------- data-spec entity decoding */

test('a legacy data-spec is decoded in one pass, by the same decoder the figure tools use', () => {
  // The lint once carried its own five-replace decoder, which disagreed with
  // html.mjs on `&#039;`, `&apos;`, and `&#34;` — the same attribute, read by
  // three tools, through two decoders. One of each divergent spelling, plus
  // the double-encoded `&amp;lt;` a single pass must NOT decode twice.
  const legacy = (spec) => `<div class="ap-figure" data-spec='${spec}'><svg role="img" aria-label="A line."></svg></div>`;
  for (const spec of [
    '{"ariaLabel":"Tom&#39;s line","type":"graph"}',
    '{"ariaLabel":"Tom&apos;s line","type":"graph"}',
    '{"ariaLabel":"a &amp;lt; b","type":"graph"}',
    '{"ariaLabel":"hi",&#34;type&#34;:"graph"}',
  ]) {
    const errors = lintHugo(legacy(spec), SECTION).errors.filter((e) => e.includes('data-spec'));
    assert.deepEqual(errors, [], `${spec} must parse: ${errors.join('; ')}`);
  }
  assert(
    lintHugo(legacy('{"ariaLabel":"broken'), SECTION).errors.some((e) => e.includes('data-spec is not valid JSON')),
    'a genuinely broken attribute is still reported',
  );
});

/* ------------------------------------------- media manifests from disk */

test('mediafigure resolves against the manifests on disk when a caller supplies none', () => {
  // Every other test hands the lint a manifest object, so the production
  // disk path — the one `npm run lint` actually takes — was never executed
  // by a test. A real stem from data/media/biology.json lints clean; a
  // bogus one names the manifest.
  const page = (stem) => `{{< mediafigure src="biology/${stem}" alt="A described image." >}}\nA caption.\n{{< /mediafigure >}}`;
  const bioPath = 'content/life-health-sciences/biology/01-x/01-y.md';
  const clean = lintHugo(page('Figure_01_00_00'), bioPath).errors.filter((e) => e.includes('mediafigure'));
  assert.deepEqual(clean, [], `a vendored stem resolves from disk: ${clean.join('; ')}`);
  assert(
    lintHugo(page('no-such-stem'), bioPath).errors.some((e) => e.includes('"no-such-stem" is not in data/media/biology.json')),
    'an unvendored stem is reported against the on-disk manifest',
  );
});

/* ------------------------------------------------ unknown shortcode params */

test('a param the template never reads is an error on every shortcode, with the reason', () => {
  // Two biology multiple choices shipped `accept="…"` — a textin habit —
  // and Hugo silently ignored it. One allowlist per shortcode now.
  const mc = '{{< multiplechoice question="Which?" answer="a" accept="b" hint="h" >}}\na\nb\n{{< /multiplechoice >}}';
  const errors = lintHugo(mc, SECTION).errors;
  assert(errors.some((e) => e.includes('multiplechoice does not take "accept"') && e.includes('it takes question, answer, answerIndex, hint, mode')), errors.join('; '));
  assert(
    lintHugo('{{< fillin question="Find it." answer="1" hint="h" placeholdr="x" >}}', SECTION).errors
      .some((e) => e.includes('fillin does not take "placeholdr"')),
    'a misspelled param is caught on a shortcode that used to reject nothing',
  );
  assert(
    lintHugo('{{< graphplot question="Graph it." ariaLabel="A grid." hint="h" answerMode="unordered" >}}\n{"answer":{"slope":1,"intercept":0},"grid":{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5}}\n{{< /graphplot >}}', SECTION).errors
      .some((e) => e.includes('graphplot does not take "answerMode"')),
    'graphplot, which used to accept anything',
  );
  assert.deepEqual(
    lintHugo('{{< textin question="Name it." answer="cell" accept="cells" hint="h" >}}', SECTION).errors.filter((e) => e.includes('does not take')),
    [],
    'every read param passes',
  );
  // Hextra's callout is not ours to police.
  assert.deepEqual(
    lintHugo('{{< callout type="info" emoji="x" >}}\nNote.\n{{< /callout >}}', SECTION).errors.filter((e) => e.includes('does not take')),
    [],
  );
});

/* ------------------------------------------- graph production ↔ recognition */

test('a section with two or more graphplots must also carry a graph-recognition multiple choice', () => {
  const graphplot = '{{< graphplot question="Graph $y=x$." ariaLabel="A grid." hint="h" >}}\n{"answer":{"slope":1,"intercept":0},"grid":{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5}}\n{{< /graphplot >}}';
  const two = `${graphplot}\n\n${graphplot.replace('y=x', 'y=2x')}`;
  const needle = 'graphplot exercises but no mode="graph" multiplechoice';
  assert(lintHugo(two, SECTION).errors.some((e) => e.includes(needle)), 'two graphplots on a section with no recognition MC errors');
  assert(!lintHugo(graphplot, SECTION).errors.some((e) => e.includes(needle)), 'a lone graphplot needs no companion');
  assert(!lintHugo(`${two}\n\n${MC_GRAPH([LINE_SPEC, CURVE_SPEC])}`, SECTION).errors.some((e) => e.includes(needle)), 'one recognition MC satisfies it');
  assert(!lintHugo(two, 'content/math/book/knowledge-check-01-06.md').errors.some((e) => e.includes(needle)), 'Knowledge Checks are exempt');
  assert(!lintHugo(MC_GRAPH([LINE_SPEC, CURVE_SPEC]), SECTION).errors.some((e) => e.includes(needle)), 'no graphplots, no requirement');
});

/* ------------------------------------------------- currency read as math */

test('a bare $N,NNN reads as the start of inline math, unless it is really a math digit-group list', () => {
  const money = (source) => lintHugo(source, SECTION).errors.filter((e) => e.includes('reads as the start of inline math'));

  assert(money('The renovation costs between $300,000 and $500,000 to complete.\n').length > 0,
    'a prose currency pair, which Hugo pairs into one bogus math span');
  assert(money('Jermael’s parents put $10,000 in investments for his first birthday, hoping it is worth $50,000 when he turns 18.\n').length > 0,
    'a single unescaped $50,000 followed by prose still opens a math span Hugo never closes on this $');
  assert.deepEqual(money('The three amounts are $1,2,3$ in thousands.\n'), [], 'single-digit comma list, not a currency shape at all');
  assert.deepEqual(money('The counts are $800,400,200$.\n'), [], 'a closed comma-list of three-digit groups');
  assert.deepEqual(money('The counts are $800,400,200,100,50$.\n'), [], 'a closed comma-list whose last member is not a full three-digit group');
  assert.deepEqual(money('The ids are $13,103,1003,10{,}003$.\n'), [], 'a closed comma-list mixing raw and grouped digits, no prose word');
  assert.deepEqual(money('| Substitute the values into the formula. | $50,000=10,000{e}^{r}$ |\n'), [],
    'real math in a table cell — an operator, not a word, follows the last group');
  assert.deepEqual(money('Hector invests \\$300,000 at age 21.\n'), [], 'escaped currency is already correct');
  assert(money('Of its roughly $4 billion budget, about $1 billion was assessed.\n').length > 0,
    'a magnitude-word amount ("$4 billion") opens the same bogus math span (Microbiology 16.4)');
  assert(money('The budget doubled to $1.2 billion for research.\n').length > 0, 'a decimal magnitude-word amount, single unescaped $');
  assert.deepEqual(money('The budget doubled to \\$1.2 billion for research.\n'), [], 'escaped magnitude-word amount is correct');
  const figureSpec = '{{< apfigure kind="graph" >}}\n{"ariaLabel":"A curve.","lines":[{"slope":1,"intercept":0}]}\n{{< /apfigure >}}';
  assert(money(`He earned $300,000 last year.\n\n${figureSpec}\n`).length > 0,
    'the rule still catches the prose sentence beside an unrelated figure spec');
  assert.deepEqual(money(figureSpec), [], 'a figure spec body is not prose the rule should read');
});

/* --------------------------------- a figure answering the item beside it */

test('a mediafigure directly above an item may not print that item\'s answer', () => {
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  const lint = (source) => lintHugo(source, SECTION, { mediaManifests: manifests })
    .errors.filter((e) => e.includes('prints the answer of the item directly below it'));

  const figure = (alt, longdesc = '') => `{{< mediafigure src="biology/fig-1" alt="${alt}"${longdesc ? ` longdesc="${longdesc}"` : ''} >}}\nA caption.\n{{< /mediafigure >}}`;

  // The Art Connection incident: the alt names the part the textin answer is.
  const textin = '{{< textin question="What structure rotates the flagellum?" answer="rotating turret" hint="h" >}}';
  assert(lint(`${figure('A diagram of the rotating turret (2) and the hook (3).')}\n${textin}`).length > 0,
    'the alt states the textin answer directly beneath it');

  // A paragraph of commentary between the figure and the item breaks adjacency.
  assert.deepEqual(lint(`${figure('A diagram of the rotating turret (2) and the hook (3).')}\n\nThis structure is central to motility.\n\n${textin}`), [],
    'a paragraph sits between the figure and the item, so they are not adjacent');

  // An adjacent selfcheck whose rubric checkpoint is covered by the longdesc.
  const selfcheck = '{{< selfcheck question="Describe the flagellum\'s rotary motor." hint="h" >}}\n'
    + 'The rotary motor spins the flagellum using a proton gradient across the membrane.\n'
    + '===CHECKS===\n'
    + 'the rotary motor spins the flagellum\n'
    + 'the proton gradient across the membrane\n'
    + '{{< /selfcheck >}}';
  assert(lint(`${figure('A labelled diagram.', 'The rotary motor spins the flagellum using a proton gradient across the membrane.')}\n${selfcheck}`).length > 0,
    'the longdesc states a rubric checkpoint of the adjacent selfcheck verbatim');

  // Sharing one ordinary word is not the incident this rule polices.
  assert.deepEqual(lint(`${figure('A diagram of the bacterial cell wall.')}\n${textin}`), [],
    'the alt shares only one unrelated word with the textin answer');
});

// Chemistry's periodic table is a control on every page of the book
// (November 11, 2026); the sentence that pointed to it from 74 items is gone.
test('the retired "Use the periodic table." sentence is refused; the source\'s own words about the table are not', () => {
  const link = '[periodic table](/physical-sciences/chemistry/appendices/a-the-periodic-table/)';
  const added = lintHugo(`{{< textin question="Name the following compound: CsCl. Use the ${link}." answer="cesium chloride" hint="h" >}}`, 'content/test.md').errors;
  assert.ok(added.some((e) => e.includes('no longer added to an item')), added.join('\n'));
  const midStem = lintHugo(`{{< textin question="Write the formula: a hydrate. Use the ${link}. Type the dot as a period." answer="x" hint="h" >}}`, 'content/test.md').errors;
  assert.ok(midStem.some((e) => e.includes('no longer added to an item')), midStem.join('\n'));
  // The same link without its trailing slash is the same sentence.
  const slashless = lintHugo(`{{< textin question="Name the following compound: CsCl. Use the ${link.replace('table/)', 'table)')}." answer="cesium chloride" hint="h" >}}`, 'content/test.md').errors;
  assert.ok(slashless.some((e) => e.includes('no longer added to an item')), slashless.join('\n'));
  for (const source of [
    `Using the ${link}, predict whether the following chlorides are ionic or covalent: KCl.`,
    `Predict the formula of lithium peroxide (Hint: Use the ${link} to predict the charge on the lithium ion.)`,
  ]) {
    const kept = lintHugo(`{{< textin question="${source}" answer="x" hint="h" >}}`, 'content/test.md').errors;
    assert.ok(!kept.some((e) => e.includes('no longer added to an item')), kept.join('\n'));
  }
});

// A Greek-prefix name of a metal's compound is the other naming method of
// Chemistry 2.7, answered by the grader with its own message: as an accept
// member it would be graded Correct before the message is reached.
test('textin: a Greek-prefix name of the keyed metal compound is not an accept member', () => {
  const listed = lintHugo('{{< textin question="Name the following compound: TiCl₄." answer="titanium(IV) chloride" accept="titanium tetrachloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(listed.some((e) => e.includes('accept member "titanium tetrachloride" is a Greek-prefix name of the keyed metal compound')), listed.join('\n'));
  const fixed = lintHugo('{{< textin question="Name the following compound: MgCl₂." answer="magnesium chloride" accept="magnesium dichloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(fixed.some((e) => e.includes('accept member "magnesium dichloride" is a Greek-prefix name')), fixed.join('\n'));
  // A molecular compound's second prefix spelling, and the prefix name of
  // another compound, are left alone.
  const molecular = lintHugo('{{< textin question="Name the following compound: N₂O₄." answer="dinitrogen tetroxide" accept="dinitrogen tetraoxide" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!molecular.some((e) => e.includes('Greek-prefix name')), molecular.join('\n'));
  const other = lintHugo('{{< textin question="Name the following compound: TiCl₄." answer="titanium(IV) chloride" accept="titanium trichloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!other.some((e) => e.includes('Greek-prefix name')), 'a wrong accept member is another rule\'s business');
});

// Chemistry footers name each kind of item one way (docs/subjects/chemistry.md
// "The footer"); the pilot's pages said "multiple choices" and "recall items
// (textin)" until November 14, 2026.
test('a Chemistry footer names each kind of item by its one phrase', () => {
  const page = (clause) => `Body.\n\n<small>This section is adapted from a source. Changes: ${clause}.</small>\n`;
  const errorsFor = (clause, file = 'content/physical-sciences/chemistry/01-essential-ideas/01-x.md') => lintHugo(page(clause), file).errors.filter((e) => e.includes('names a kind of item'));
  assert.equal(errorsFor('the exercises carried as six multiple-choice items, two fill-ins, and three text-recall items').length, 0);
  assert.equal(errorsFor('every reaction in a fill-in or multiple-choice stem set as math').length, 0, 'the adjective is not an item name');
  assert.equal(errorsFor('the check carried as two formula text-recall items').length, 0);
  assert.ok(errorsFor('the exercises carried as six multiple choices')[0]?.includes('"multiple choices"'));
  assert.ok(errorsFor('four recall items (textin) added').length >= 1);
  assert.ok(errorsFor('the check carried as two formula items')[0]?.includes('"formula items"'));
  // A rate law's field (12.3): "rate-law text-recall items", one phrase.
  assert.equal(errorsFor('the rate laws carried as six rate-law text-recall items').length, 0);
  for (const slip of ['six rate-law items', 'six rate law items', 'six rate law text-recall items']) {
    assert.equal(errorsFor(`the rate laws carried as ${slip}`).length, 1, slip);
  }
  // A nuclear equation's field (21.2): "nuclear-equation text-recall items",
  // the kind hyphenated before "text-recall", as the condensed formula's is.
  assert.equal(errorsFor('the equations carried as five nuclear-equation text-recall items and one condensed-formula text-recall item').length, 0);
  for (const slip of ['five nuclear items', 'five nuclear-equation items', 'five nuclear equation items', 'five nuclear text-recall items', 'five nuclear equation text-recall items']) {
    assert.equal(errorsFor(`the equations carried as ${slip}`).length, 1, slip);
  }
  // Another book's footers are not held to Chemistry's phrases.
  assert.equal(errorsFor('the exercises carried as six multiple choices', 'content/life-health-sciences/biology/01-x/01-x.md').length, 0);
});

// The keyed name without its numeral, or with an ordinary number for the
// charge, is answered by the grader with its own sentence.
test('textin: the keyed name without its Roman numeral is not an accept member', () => {
  const missing = lintHugo('{{< textin question="Name the following compound: FeCl₂." answer="iron(II) chloride" accept="iron chloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(missing.some((e) => e.includes('accept member "iron chloride" is the keyed name without its Roman numeral')), missing.join('\n'));
  const arabic = lintHugo('{{< textin question="Name the following compound: FeCl₂." answer="iron(II) chloride" accept="iron(2) chloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(arabic.some((e) => e.includes('accept member "iron(2) chloride" is the keyed name with its charge as an ordinary number')), arabic.join('\n'));
  // An ion keyed bare with its two-word form, and a key with no numeral, are left alone.
  const ion = lintHugo('{{< textin question="Name the ion Fe²⁺." answer="iron(II)" accept="iron(II) ion" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!ion.some((e) => e.includes('Roman numeral') || e.includes('ordinary number')), ion.join('\n'));
  const plain = lintHugo('{{< textin question="Name the following compound: NaCl." answer="sodium chloride" accept="table salt" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!plain.some((e) => e.includes('Roman numeral')), plain.join('\n'));
});

// An out-of-date name is not a second name (Chemistry 2.7): the grader
// answers "ferrous chloride" with its own message, which an accept member
// would pre-empt by grading it Correct.
test('textin: an older name of the keyed compound is not an accept member', () => {
  const listed = lintHugo('{{< textin question="Name the following compound: FeCl₂." answer="iron(II) chloride" accept="ferrous chloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(listed.some((e) => e.includes('accept member "ferrous chloride" is an older name of answer "iron(II) chloride"')), listed.join('\n'));
  const viaMember = lintHugo('{{< textin question="Name the ion." answer="iron(II)" accept="iron(II) ion|ferrous ion" hint="h" >}}', 'content/test.md').errors;
  assert.ok(viaMember.some((e) => e.includes('accept member "ferrous ion" is an older name of accept member "iron(II) ion"')), viaMember.join('\n'));
  // The grader folds plurals, so the lint does too: an older name that
  // reaches the key or a member only through a fold is still refused.
  const plural = lintHugo('{{< textin question="Name the ion." answer="iron(II) ion" accept="ferrous ions" hint="h" >}}', 'content/test.md').errors;
  assert.ok(plural.some((e) => e.includes('accept member "ferrous ions" is an older name of answer "iron(II) ion"')), plural.join('\n'));
  const pluralKey = lintHugo('{{< textin question="Name the compounds." answer="iron(II) chlorides" accept="ferrous chloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(pluralKey.some((e) => e.includes('accept member "ferrous chloride" is an older name of answer "iron(II) chlorides"')), pluralKey.join('\n'));
  // A second name the module prints, and a classical word that is not the
  // older name of this key, are left alone.
  const other = lintHugo('{{< textin question="Name the following compound: HBr." answer="hydrogen bromide" accept="hydrobromic acid" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!other.some((e) => e.includes('older name')), other.join('\n'));
  const wrongCharge = lintHugo('{{< textin question="Name the following compound: FeCl₂." answer="iron(II) chloride" accept="ferric chloride" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!wrongCharge.some((e) => e.includes('older name')), 'a wrong accept member is another rule\'s business');
});

// The grader folds a regular plural (form + s / + es) onto every accepted
// form (September 6, 2026), so a listed regular plural is dead weight and a
// prompt that prints the folded plural is a retype hazard.
test('textin: a regular-plural or regular-singular accept member is redundant; an irregular one is not', () => {
  const redundant = lintHugo('{{< textin question="Name the unit." answer="cell" accept="cells" hint="h" >}}', 'content/test.md').errors;
  assert.ok(redundant.some((e) => e.includes('accept member "cells" is the regular plural of answer "cell"')), redundant.join('\n'));
  const esForm = lintHugo('{{< textin question="Name it." answer="gas" accept="gases" hint="h" >}}', 'content/test.md').errors;
  assert.ok(esForm.some((e) => e.includes('is the regular plural of answer "gas"')), esForm.join('\n'));
  const viaMember = lintHugo('{{< textin question="Name it." answer="microRNA" accept="miRNA|miRNAs" hint="h" >}}', 'content/test.md').errors;
  assert.ok(viaMember.some((e) => e.includes('accept member "miRNAs" is the regular plural of accept member "miRNA"')), viaMember.join('\n'));
  const irregular = lintHugo('{{< textin question="Name it." answer="hypothesis" accept="hypotheses" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!irregular.some((e) => e.includes('regular plural')), irregular.join('\n'));
  const singular = lintHugo('{{< textin question="Name them." answer="organisms" accept="organism" hint="h" >}}', 'content/test.md').errors;
  assert.ok(singular.some((e) => e.includes('accept member "organism" is the regular singular of answer "organisms"')), singular.join('\n'));
  const irregularSingular = lintHugo('{{< textin question="Name them." answer="bacteria" accept="bacterium" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!irregularSingular.some((e) => e.includes('regular singular')), irregularSingular.join('\n'));
  const notAPlural = lintHugo('{{< textin question="Name the rank." answer="genus" accept="genu" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!notAPlural.some((e) => e.includes('regular singular')), 'genus is not a plural, so genu is not a fold');
  // A mutually-folding pair beside another key flags only the second member.
  const pair = lintHugo('{{< textin question="Name them." answer="AChR" accept="receptors|receptor" hint="h" >}}', 'content/test.md').errors
    .filter((e) => e.includes('regular singular') || e.includes('regular plural'));
  assert.equal(pair.length, 1, pair.join('\n'));
  assert.ok(pair[0].includes('accept member "receptor" is the regular singular of accept member "receptors"'), pair[0]);
});

test('textin: a question or hint that prints the folded plural or singular of a member is a retype hazard', () => {
  const q = lintHugo('{{< textin question="Ribosomes build proteins; name one such organelle." answer="ribosome" hint="h" >}}', 'content/test.md').errors;
  assert.ok(q.some((e) => e.includes('answer "ribosome"\'s plural "ribosomes" appears as a whole-word run in the question')), q.join('\n'));
  const h = lintHugo('{{< textin question="Name the organelle." answer="ribosome" hint="Think of ribosomes." >}}', 'content/test.md').errors;
  assert.ok(h.some((e) => e.includes('plural "ribosomes" appears as a whole-word run in the hint')), h.join('\n'));
  const clean = lintHugo('{{< textin question="Name the organelle that builds proteins." answer="ribosome" hint="Ribosomal RNA is part of it." >}}', 'content/test.md').errors;
  assert.ok(!clean.some((e) => e.includes('whole-word run')), clean.join('\n'));
  const singularQ = lintHugo('{{< textin question="Each receptor binds one ligand; name the class of proteins." answer="receptors" hint="h" >}}', 'content/test.md').errors;
  assert.ok(singularQ.some((e) => e.includes('answer "receptors"\'s singular "receptor" appears as a whole-word run in the question')), singularQ.join('\n'));
  const singularH = lintHugo('{{< textin question="Name the class of proteins." answer="receptors" hint="Think of a receptor." >}}', 'content/test.md').errors;
  assert.ok(singularH.some((e) => e.includes('singular "receptor" appears as a whole-word run in the hint')), singularH.join('\n'));
});

// ---------------------------------------------------------------------------
// context references — "the graph above" must have a graph above it

test('an exercise that names a figure, graph, or table must have one to resolve to', () => {
  const figure = APFIG('graph', '{"ariaLabel":"The line y = 2x + 1.","lines":[{"slope":2,"intercept":1}]}');
  const graphAbove = `${figure}\n\n{{< fillin question="Which point is on the graph above?" answer="(0,1)" hint="Read it off." >}}`;
  assert.deepEqual(lintHugo(graphAbove, SECTION).errors.filter((e) => e.includes('names a figure')), []);
  const tableBelow = '{{< fillin question="Read the value from the table below." answer="3" hint="Row two." >}}\n\n| x | y |\n|---|---|\n| 1 | 3 |\n';
  assert.deepEqual(lintHugo(tableBelow, SECTION).errors.filter((e) => e.includes('names a figure')), []);
  // A graphplot is the learner's own drawing, never a figure the stem can
  // point at: "use the graph" after one names nothing on the page.
  const graphplot = '{{< graphplot question="Plot it." ariaLabel="A grid." hint="Points." >}}\n{"answer":{"points":[[0,1],[1,3],[2,5]]},"grid":{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5}}\n{{< /graphplot >}}';
  const dangling = lintHugo(`${graphplot}\n\n{{< multiplechoice question="Use the graph to determine the range." answer="all reals" hint="Look." >}}\nall reals\nnone\n{{< /multiplechoice >}}`, SECTION)
    .errors.filter((e) => e.includes('names a figure'));
  assert.equal(dangling.length, 1, dangling.join('\n'));
  assert.match(dangling[0], /"Use the graph" names a figure, graph, or table, but no apfigure, mediafigure, inline <svg>, Markdown table, or image sits above it/);
});

test('a prep-tool scaffold comment left on a Key-terms bullet is an error', () => {
  const src = '# T\n\n## Key terms\n\n- **greater wings of sphenoid bone** — lateral projections.   <!-- glossary term never bolded as a body <term>: check the body; bold its defining occurrence if the module prints it -->\n';
  const errors = lintHugo(src, 'content/life-health-sciences/anatomy-physiology/07-a/02-b.md').errors.filter((e) => e.includes('prep-tool scaffold comment'));
  assert.equal(errors.length, 1, errors.join('\n'));
  const ok = '# T\n\n## Key terms\n\n- **greater wings of sphenoid bone** — lateral projections.\n\n<!-- an author annotation about an item choice -->\n';
  assert.deepEqual(lintHugo(ok, 'content/life-health-sciences/anatomy-physiology/07-a/02-b.md').errors.filter((e) => e.includes('prep-tool scaffold comment')), []);
});

test('a Markdown link whose target is an ellipsis, blank, or a TODO marker is a placeholder', () => {
  for (const target of ['…', '...', '', '#', 'TODO', 'TBD: link 16.1']) {
    const src = `# T\n\nThe case began in [The Language of Epidemiologists](${target}).\n`;
    const errors = lintHugo(src, 'content/x/y/16-a/03-b.md').errors.filter((e) => e.includes('placeholder link target'));
    assert.equal(errors.length, 1, `target ${JSON.stringify(target)} should be flagged`);
  }
  const ok = '# T\n\nSee [16.1](/x/y/16-a/01-c/) and `[quoted](…)` in code. A footnote [^1] too.\n\n[^1]: note\n';
  assert.deepEqual(lintHugo(ok, 'content/x/y/16-a/03-b.md').errors.filter((e) => e.includes('placeholder link target')), []);
});

// ---------------------------------------------------------------------------
// a Source note never separates a paragraph from the figure it introduces

test('a Source note between a paragraph that points at the figure below and that figure is an error', () => {
  const figure = '{{< mediafigure src="chemistry/x" kind="diagram" alt="Three thermometers side by side." >}}\n{{< /mediafigure >}}';
  const note = '*Source note:* the source says the 273.15 is not exact; it is exact by definition.';
  const footer = '<small>Adapted from [Book] by Authors, © OpenStax. Changes: none.</small>';
  const between = (lead) => `# T\n\n${lead}\n\n${note}\n\n${figure}\n\n${footer}\n`;
  const wanted = (src, file = 'content/physical-sciences/chemistry/01-a/06-b.md') => lintHugo(src, file).errors.filter((e) => e.includes('put the note directly after the figure or table'));
  assert.equal(wanted(between('The 273.15 is exact. The figure below shows the relationship among the three temperature scales.')).length, 1);
  assert.equal(wanted(between('The three scales are compared in the following figure.')).length, 1);
  assert.equal(wanted(`# T\n\nThe values are listed below.\n\n${note}\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n${footer}\n`).length, 1, 'a table the paragraph introduces');
  // The note after the figure is the rule; a note over a figure its paragraph
  // does not introduce is no error; and an appendix's note stands over its table.
  assert.deepEqual(wanted(`# T\n\nThe figure below shows the three scales.\n\n${figure}\n\n${note}\n\n${footer}\n`), []);
  assert.deepEqual(wanted(between('The 273.15 in these equations is exact.')), []);
  assert.deepEqual(wanted(between('The structures are shown below.'), 'content/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids.md'), []);
});

// ---------------------------------------------------------------------------
// attribution footer — no run-machinery language

test('an attribution footer naming run machinery (where a correction was logged or reported) is an error', () => {
  const wrap = (small) => `# T\n\nProse.\n\n<small>This section is adapted from [Book, Section 1.1] by Authors and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). ${small}</small>\n`;
  const cases = [
    'Changes: a typo corrected in place, logged as an erratum.',
    'Changes: two suspected source defects, reported to the parent for adjudication.',
    'Changes: an ambiguous key, flagged here for the parent to adjudicate.',
    'Changes: a source-alt defect logged in the ledger rather than the errata file.',
    'Changes: see the errata log for the suspected source defect.',
    'Changes: helper cells serve as the central orchestrator of the response.',
    'Changes: this table was vendored by the media fetch and de-vendored here.',
    'Changes: an image the media pull vendored is de-vendored per the playbook.',
    'Changes: see parent notes for the source of this correction.',
    'Changes: a value decided in run facts before the wave.',
    'Changes: the route named in Part C is now a real link.',
    'Changes: a mislabeled cell reported as a source defect and corrected.',
    'Changes: the misspelling is corrected on the page and reported below.',
    'Changes: two typos corrected (both also reported).',
    'Changes: one claim corrected with a Source note (erratum 414).',
    'Changes: the caption kept as printed (errata 185–188).',
    'Changes: a source defect recorded in this book\'s errata.',
    'Changes: the table is kept as printed; see the erratum named in the footer.',
  ];
  for (const small of cases) {
    const errors = lintHugo(wrap(small), 'content/x/y/01-a/01-b.md').errors
      .filter((e) => e.includes('names run machinery'));
    assert.equal(errors.length, 1, `expected a footer-machinery error for ${JSON.stringify(small)}, got ${JSON.stringify(errors)}`);
  }
  // The playbook's own sanctioned phrasing for a locally written item —
  // "disclosed in/here and in the ledger" — is never a bare "logged" and
  // must not trip the rule, nor may an unrelated "reported"/"logged" used
  // outside the footer (a `logged` occurring in body prose, out of any
  // `<small>` block, is not this rule's concern).
  const clean = wrap('A locally written multiple choice, disclosed here and in the ledger. The first-reported year of 38 cases in the Weekly Report. A mislabeled cell, a source defect, corrected.');
  assert.deepEqual(lintHugo(clean, 'content/x/y/01-a/01-b.md').errors.filter((e) => e.includes('names run machinery')), []);
  const outsideFooter = '# T\n\nA study logged 38 reported cases.\n\n<small>Adapted from [Book] by Authors, © OpenStax. Changes: none.</small>\n';
  assert.deepEqual(lintHugo(outsideFooter, 'content/x/y/01-a/01-b.md').errors.filter((e) => e.includes('names run machinery')), []);
  // A Source note is read in the documented form as well as the older one
  // (December 23, 2026), and an exercise's "part c." is not the parent's "Part C".
  const noted = (note) => lintHugo(`# T\n\nBody.\n\n${note}\n\n<small>Adapted from [Book] by Authors, © OpenStax. Changes: none.</small>\n`, 'content/x/y/01-a/01-b.md').errors
    .filter((e) => e.includes('names run machinery'));
  assert.equal(noted('*Source note:* The source prints 4, logged as a defect.').length, 1, 'the documented form');
  assert.equal(noted('*(Source note: the source prints 4, logged as a defect.)*').length, 1, 'the older form');
  assert.equal(noted('*Source note:* The route named in Part C is a link.').length, 1, 'Part C');
  assert.deepEqual(noted('*Source note:* In part c., the source says “a power series”.'), [], 'part c. of an exercise');
});

// A boxed equation is an `equationbox` (decided December 23, 2026): an info
// callout prints an icon beside it. One form, held from both sides.
test('a boxed equation is an equationbox: displays only, and never an info callout', () => {
  const boxed = (errors) => errors.filter((e) => /equationbox/.test(e));
  const page = (block) => `# T\n\nProse.\n\n${block}\n`;
  const display = '$$\\vec{\\mathbf{B}} = \\alpha\\vec{\\mathbf{A}}$$';
  assert.deepEqual(boxed(lintHugo(page(`{{< equationbox >}}\n${display}\n{{< /equationbox >}}`), SECTION).errors), [], 'one display');
  assert.deepEqual(
    boxed(lintHugo(page(`{{< equationbox >}}\n${display}\n\n$$A_x = A\\cos\\theta$$\n{{< /equationbox >}}`), SECTION).errors), [],
    'the few the source boxes together',
  );
  assert.equal(
    boxed(lintHugo(page(`{{< callout type="info" >}}\n${display}\n{{< /callout >}}`), SECTION).errors).length, 1,
    'an info callout holding only a display is refused',
  );
  assert.deepEqual(
    boxed(lintHugo(page(`{{< callout type="info" >}}\n**Newton’s Second Law of Motion**\n\n${display}\n{{< /callout >}}`), SECTION).errors), [],
    'a titled law is not this rule\'s to refuse (tools/lint/physics-boxes.mjs asks for a titledbox)',
  );
  assert.equal(
    boxed(lintHugo(page(`{{< equationbox >}}\n**Newton’s Second Law of Motion**\n\n${display}\n{{< /equationbox >}}`), SECTION).errors).length, 1,
    'a title inside the box is refused',
  );
  assert.equal(
    boxed(lintHugo(page(`{{< equationbox >}}\n$B = |\\alpha|A$\n{{< /equationbox >}}`), SECTION).errors).length, 1,
    'inline math is not a display',
  );
  assert.ok(
    lintHugo(page(`{{< equationbox kind="law" >}}\n${display}\n{{< /equationbox >}}`), SECTION).errors.some((e) => /equationbox does not take "kind"/.test(e)),
    'it takes no parameters',
  );
  assert.ok(
    lintHugo(page(`{{< equationbox >}}\n${display}`), SECTION).errors.some((e) => /equationbox … >\}\} is never closed/.test(e)),
    'unclosed is reported once, by the shared rule',
  );
});

test('a Media callout with no link is an error; one with a link is fine', () => {
  const page = (body) => `# T\n\nProse.\n\n{{< callout type="info" >}}\n**Media.** Access these online resources for additional instruction and practice with x.${body}\n{{< /callout >}}\n`;
  const bad = lintHugo(page(''), 'content/x/y/01-a/01-b.md').errors.filter((e) => e.includes('empty Media callout'));
  assert.equal(bad.length, 1, JSON.stringify(bad));
  const ok = lintHugo(page('\n\n- [Video](https://example.org/v)'), 'content/x/y/01-a/01-b.md').errors.filter((e) => e.includes('empty Media callout'));
  assert.deepEqual(ok, []);
});

test('the attribution footer must be the last thing on the page, and there is only one', () => {
  const footer = ATTRIBUTION;
  const ok = `# T\n\nProse.\n\n---\n\n${footer}\n`;
  const rule = (e) => e.includes('attribution footer');
  assert.deepEqual(lintHugo(ok, 'content/x/y/01-a/01-b.md').errors.filter(rule), []);
  // The Microbiology KC 21-26 splice: two chapters of questions below the footer.
  const spliced = `# T\n\n## Chapter 24\n\nQ.\n\n${footer}\n\n## Chapter 25\n\nQ.\n`;
  assert.equal(lintHugo(spliced, 'content/x/y/01-a/01-b.md').errors.filter(rule).length, 1);
  const twice = `# T\n\n${footer}\n\nProse.\n\n${footer}\n`;
  assert.ok(lintHugo(twice, 'content/x/y/01-a/01-b.md').errors.some((e) => e.includes('second attribution footer')));
});

// Anatomy and Physiology chapter 8 (October 16, 2026) reached verify-section
// green with its footer still the scaffold placeholder.
test('a section, Knowledge Check, or chapter landing must close on a real attribution footer', () => {
  const rule = (e) => e.includes('not an attribution footer') || e.includes('has no attribution footer');
  const page = (tail) => `---\ntitle: T\n---\n\nProse.\n\n---\n\n${tail}\n`;
  const paths = [
    'content/life-health-sciences/anatomy-physiology/08-the-appendicular-skeleton/01-the-pectoral-girdle.md',
    'content/life-health-sciences/anatomy-physiology/knowledge-check-01-04.md',
    'content/math/precalculus/01-functions/_index.md',
  ];
  for (const path of paths) {
    const placeholder = lintHugo(page('<small>FOOTER</small>'), path).errors.filter(rule);
    assert.equal(placeholder.length, 1, `${path}: the placeholder footer is an error: ${JSON.stringify(placeholder)}`);
    assert.match(placeholder[0], /lacks the name OpenStax, .*link to the source page, .*license link, at least 200 characters \(it has 6\)/);
    assert.equal(lintHugo(page('Closing prose with no footer.'), path).errors.filter(rule).length, 1, `${path}: a missing footer is an error`);
    assert.deepEqual(lintHugo(page(ATTRIBUTION), path).errors.filter(rule), [], `${path}: a real footer is clean`);
  }
  // Each element is required on its own: a footer missing only the license
  // link, or only the source link, still fails.
  const noLicense = ATTRIBUTION.replace('[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)', 'CC BY-NC-SA 4.0');
  assert.match(lintHugo(page(noLicense), paths[0]).errors.filter(rule)[0] ?? '', /lacks a `\]\(https:\/\/creativecommons/);
  const noSource = ATTRIBUTION.replace(/\]\(https:\/\/openstax\.org[^)]*\)/, ']');
  assert.match(lintHugo(page(noSource), paths[0]).errors.filter(rule)[0] ?? '', /link to the source page/);
  // The openings the corpus actually uses are all accepted: the rule reads
  // the footer's content, not its first words.
  for (const opening of ['This knowledge check is drawn from', 'Adapted from', 'This page adapts', 'This chapter overview is adapted from']) {
    assert.deepEqual(lintHugo(page(ATTRIBUTION.replace('This section is adapted from', opening)), paths[0]).errors.filter(rule), []);
  }
  // An earlier `<small>` aside does not stand in for the footer, and the
  // footer is judged even when it is not the first `<small>` on the page.
  assert.equal(lintHugo(page(`${ATTRIBUTION}\n\n<small>FOOTER</small>`), paths[0]).errors.filter(rule).length, 1);
  assert.deepEqual(lintHugo(page(`<small>An aside.</small>\n\n${ATTRIBUTION}`), paths[0]).errors.filter(rule), []);
  // A snippet (no frontmatter) has no footer without that being a defect,
  // and a book landing or non-book page is out of scope.
  assert.deepEqual(lintHugo('Prose.', paths[0]).errors.filter(rule), []);
  assert.deepEqual(lintHugo(page('No footer.'), 'content/math/precalculus/_index.md').errors.filter(rule), []);
  assert.deepEqual(lintHugo(page('No footer.'), 'content/about.md').errors.filter(rule), []);
});

// Carries set as their own right-aligned row sit over the wrong columns.
test('a carry row in a display array is an error; \\overset carries are not', () => {
  const lint = (src) => lintHugo(src, 'content/math/book/01-chapter/01-section.md').errors
    .filter((e) => e.includes('carry/borrow'));
  assert.equal(lint('$$\n\\begin{array}{r}\n{}^{1}{}^{1} \\\\\n324 \\\\\n+586 \\\\\n\\hline\n910\n\\end{array}\n$$').length, 1);
  assert.equal(lint('$$\n\\begin{array}{r}\n\\overset{1}{3}\\overset{1}{2}4 \\\\\n+586 \\\\\n\\hline\n910\n\\end{array}\n$$').length, 0);
});

// The grader folds a hyphen to nothing as well as to a space (October 27,
// 2026), so a hyphenated respelling of a closed compound is dead weight.
test('textin: a hyphenated or closed respelling of the answer is a redundant accept member', () => {
  const hyphen = lintHugo('{{< textin question="Name the region." answer="foregut" accept="fore-gut" hint="h" >}}', 'content/test.md').errors;
  assert.ok(hyphen.some((e) => e.includes('accept member "fore-gut" is the hyphenated or closed respelling of answer "foregut"')), hyphen.join('\n'));
  const closed = lintHugo('{{< textin question="Name the mode." answer="semi-conservative" accept="semiconservative" hint="h" >}}', 'content/test.md').errors;
  assert.ok(closed.some((e) => e.includes('is the hyphenated or closed respelling of answer "semi-conservative"')), closed.join('\n'));
  const plural = lintHugo('{{< textin question="Name them." answer="foregut" accept="fore-guts" hint="h" >}}', 'content/test.md').errors;
  assert.ok(plural.some((e) => e.includes('accept member "fore-guts" is the hyphenated or closed respelling of answer "foregut"')), plural.join('\n'));
  const spaced = lintHugo('{{< textin question="Name the cell." answer="T cell" accept="T-cell" hint="h" >}}', 'content/test.md').errors;
  assert.ok(spaced.some((e) => e.includes('normalizes the same as')), 'a hyphen-versus-space member is still the duplicate rule\'s');
  assert.ok(!spaced.some((e) => e.includes('hyphenated or closed respelling')), spaced.join('\n'));
  const fine = lintHugo('{{< textin question="Name the region." answer="foregut" accept="fore gut" hint="h" >}}', 'content/test.md').errors;
  assert.ok(!fine.some((e) => e.includes('hyphenated or closed respelling')), 'a SPACED respelling is not folded and stays listed');
});

// A Source note under a multiple choice is read beside the item, so a
// re-key note names the source's option by position and never the key
// (October 27, 2026).
test('multiplechoice: a Source note under the item must not print the key', () => {
  const item = (note) => '{{< multiplechoice question="Which is last?" answer="respiratory bronchioles" hint="h" >}}\nalveoli\nbronchi\nterminal bronchioles\nrespiratory bronchioles\n{{< /multiplechoice >}}\n\n' + note + '\n';
  const leak = lintHugo(item('*(Source note: the source keys “alveoli”, so the item is keyed to “respiratory bronchioles” instead.)*'), 'content/test.md').errors;
  assert.ok(leak.some((e) => e.includes('the Source note under the item prints its key "respiratory bronchioles"')), leak.join('\n'));
  const generic = lintHugo(item('*(Source note: the source keys the first option, which this section’s own glossary contradicts; the page keys a different option, and the footer gives the reasoning.)*'), 'content/test.md').errors;
  assert.ok(!generic.some((e) => e.includes('prints its key')), generic.join('\n'));
  // The documented form is read too: the lint read `*(Source note: …)*` only
  // until the life-sciences notes were swept (December 23, 2026).
  const documented = lintHugo(item('*Source note:* The source keys “alveoli”, so the item is keyed to “respiratory bronchioles” instead.'), 'content/test.md').errors;
  assert.ok(documented.some((e) => e.includes('the Source note under the item prints its key "respiratory bronchioles"')), documented.join('\n'));
  const documentedGeneric = lintHugo(item('*Source note:* The source keys the first option. The page keys a different option.'), 'content/test.md').errors;
  assert.ok(!documentedGeneric.some((e) => e.includes('prints its key')), documentedGeneric.join('\n'));
  const elsewhere = lintHugo(item('A paragraph.\n\n*(Source note: respiratory bronchioles are named here, under something else.)*'), 'content/test.md').errors;
  assert.ok(!elsewhere.some((e) => e.includes('prints its key')), 'only a note DIRECTLY under the item is read beside it');
});

// A Key terms glossary is one entry per bullet (October 27, 2026; the math
// books' 172 run-on paragraphs were split that day).
test('Key terms: two glossary entries in one paragraph or bullet is an error; prose and one-per-bullet pass', () => {
  const page = (body) => '# Title\n\nBody.\n\n## Key terms\n\n' + body + '\n\n## Practice\n';
  const runOn = lintHugo(page('**variable** — a letter that stands for a number. **constant** — a number whose value stays the same.'), 'content/test.md').errors;
  assert.ok(runOn.some((e) => e.includes('Key terms: 2 entries run together in one paragraph')), runOn.join('\n'));
  const bullet = lintHugo(page('- **variable** — a letter that stands for a number. **constant** — a number whose value stays the same.'), 'content/test.md').errors;
  assert.ok(bullet.some((e) => e.includes('run together in one bullet')), bullet.join('\n'));
  const list = lintHugo(page('- **variable** — a letter that stands for a number.\n- **constant** — a number whose value stays the same.\n- **base** and **exponent** — in $a^n$, the base is $a$.'), 'content/test.md').errors;
  assert.ok(!list.some((e) => e.includes('Key terms:')), list.join('\n'));
  const prose = lintHugo(page('A **linear inequality** is an inequality in one variable. A **compound inequality** joins two inequalities.'), 'content/test.md').errors;
  assert.ok(!prose.some((e) => e.includes('Key terms:')), prose.join('\n'));
});

test('a measured quantity declares sig-figs and last-digit together, on one numeral key', () => {
  // The two tokens change how the VALUE is compared, but only for a key that
  // is one nonzero numeral (checkAnswer's measuredVerdict). Declared by
  // halves, or on a key the grader does not read as a measured quantity,
  // they would sit on the item and grade nothing.
  const lint = (source) => lintHugo(source, 'content/physical-sciences/chemistry/03-composition/03-molarity.md').errors;
  const fillin = (answer, form, extra = '') =>
    `{{< fillin question="Calculate the molarity of the solution. Enter the molarity in mol/L." answer="${answer}" answerForm="${form}"${extra} hint="Convert to moles and liters first." >}}`;
  const measured = (error) => /sig-figs/.test(error) && !/name no form/.test(error);
  const errorsFor = (answer, form, extra) => lint(fillin(answer, form, extra)).filter(measured);

  assert.deepEqual(errorsFor('0.674', 'sig-figs:3 last-digit:1'), [], 'the pair on a decimal key is sound');
  assert.deepEqual(errorsFor('4.585\\times10^{22}', 'sig-figs:4 last-digit:1 scientific-notation'), [], 'a scientific-notation key is one numeral');
  assert.deepEqual(errorsFor('31.6', 'sig-figs:3 last-digit:0'), [], 'a rounding drill takes no allowance');
  assert.deepEqual(errorsFor('48.3\\%', 'sig-figs:3 last-digit:1 percent'), [], 'a percent key declares percent');
  assert.deepEqual(errorsFor('-494', 'sig-figs:3 last-digit:1'), [], 'a negative quantity is one numeral');

  assert.match(errorsFor('0.674', 'sig-figs:3')[0], /exactly one `sig-figs:<n>` and one `last-digit:<k>` together/, 'sig-figs alone');
  assert.match(errorsFor('0.674', 'decimal last-digit:1')[0], /exactly one `sig-figs:<n>` and one `last-digit:<k>` together/, 'last-digit alone');
  assert.match(errorsFor('0.674', 'sig-figs:3 sig-figs:4 last-digit:1')[0], /exactly one/, 'two counts');
  assert.match(errorsFor('5', 'sig-figs:1 last-digit:1')[0], /no last digit to spare/, 'one figure with an allowance');
  assert.deepEqual(errorsFor('5', 'sig-figs:1 last-digit:0'), [], 'one figure, compared exactly');
  assert.match(errorsFor('5371,3239', 'sig-figs:4 last-digit:0')[0], /grades ONE nonzero number/, 'a list key');
  // A key has one value. The percent band (to November 12, 2026) and the
  // second "worked" value that replaced it for a day are no longer forms.
  assert.match(lint(fillin('0.08644', 'sig-figs:4 last-digit:1 worked:0.08642')).join('\n'), /"worked:0\.08642" name no form/);
  assert.match(lint(fillin('123.896', 'worked:123.88')).join('\n'), /"worked:123\.88" name no form/);
  assert.match(lint(fillin('82.24', 'sig-figs:4 tolerance:0.05%')).join('\n'), /"tolerance:0\.05%" name no form/);
  assert.match(errorsFor('(1.2,3.4)', 'sig-figs:2 last-digit:1')[0], /grades ONE nonzero number/, 'a pair key');
  assert.match(errorsFor('2.5x', 'sig-figs:2 last-digit:1')[0], /grades ONE nonzero number/, 'an expression key');
  assert.match(errorsFor('0', 'sig-figs:1 last-digit:0')[0], /grades ONE nonzero number/, 'zero shows no significant figures');
  assert.match(errorsFor('48.3\\%', 'sig-figs:3 last-digit:1')[0], /declares `percent` too/, 'a percent key without percent');
  assert.match(errorsFor('0.674', 'sig-figs:3 last-digit:1', ' answerMode="unordered"')[0], /can(?:not)? be declared with answerMode="unordered"/);

  // The pair is a value form: it refuses the key restated unworked, so the
  // numeric-key rule asks for nothing more.
  assert.equal(lint(fillin('0.674', 'sig-figs:3 last-digit:1')).filter((e) => e.includes('accepted unworked')).length, 0);
  // …and a form that names neither token is not this rule's business.
  assert.deepEqual(errorsFor('0.674', 'decimal'), []);
});

test('a structure drawing can stand uncaptioned in the text and inside a selfcheck model answer', () => {
  // Chemistry 2e prints about 490 images outside any captioned <figure>:
  // Lewis structures and structural formulas in running text, in exercise
  // stems, and as the keyed answer to "draw the structure" exercises. Two
  // shapes the life-sciences books never needed carry them, and both must
  // keep linting clean: a mediafigure with no caption (the source prints
  // none), and a mediafigure nested in a selfcheck, whose model answer is the
  // drawing with a sentence the rubric is taken from.
  const manifests = { chemistry: { figures: {
    numbonds: { file: 'numbonds-514.webp', width: 514, height: 179 },
    asf3: { file: 'asf3-150.webp', width: 150, height: 99 },
  } } };
  const page = [
    'Oxygen and other atoms in group 16 obtain an octet by forming two covalent bonds:',
    '',
    '{{< mediafigure src="chemistry/numbonds" kind="diagram" alt="Three Lewis structures labeled ammonia, water, and hydrogen fluoride." >}}',
    '{{< /mediafigure >}}',
    '',
    '{{< selfcheck question="Write the Lewis structure for arsenic trifluoride, AsF₃." hint="Count the valence electrons first." >}}',
    '{{< mediafigure src="chemistry/asf3" kind="diagram" alt="A Lewis structure: an arsenic atom with one lone pair, single-bonded to three fluorine atoms, each with three lone pairs." >}}',
    '{{< /mediafigure >}}',
    '',
    'Arsenic is the central atom, single-bonded to three fluorine atoms. Arsenic keeps one lone pair, and each fluorine atom has three lone pairs.',
    '===CHECKS===',
    'arsenic is the central atom',
    'single-bonded to three fluorine atoms',
    'each fluorine atom has three lone pairs',
    '{{< /selfcheck >}}',
    '',
  ].join('\n');
  const file = 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures.md';
  const { errors } = lintHugo(page, file, { mediaManifests: manifests });
  assert.deepEqual(errors, [], errors.join('\n'));
  // The same page with the nested figure's stem missing from the manifest
  // still fails: nesting does not hide a figure from the manifest rule.
  const unvendored = lintHugo(page.replace('chemistry/asf3', 'chemistry/never-vendored'), file, { mediaManifests: manifests }).errors;
  assert(unvendored.some((error) => /never-vendored/.test(error)), unvendored.join('\n'));
});

test('the lettered parts of one source question count as one question in a body run', () => {
  const lint = (source) => lintHugo(source, 'content/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty.md').errors
    .filter((error) => /consecutive interactive questions/.test(error));
  const part = (stem, answer) => `{{< fillin question="${stem}" answer="${answer}" answerForm="sig-figs:2 last-digit:0" hint="Look at the digit to be dropped." >}}`;
  const lead = 'Round the following to the indicated number of significant figures:';
  const four = ['0.424 (to two significant figures)', '0.0038661 (to three significant figures)', '421.25 (to four significant figures)', '28,683.5 (to five significant figures)'];
  const parts = (texts) => texts.map((text) => part(`${lead} ${text}`, '0.42')).join('\n\n');
  const other = (n) => part(`What is the density of sample ${n}? Enter the density in g/mL.`, '1.0');
  // Four parts under one lead-in, nothing between them: one question.
  assert.deepEqual(lint(`Text.\n\n${parts(four)}\n\nMore text.\n`), []);
  // …followed by two more questions of their own: still within the limit (1 + 2).
  assert.deepEqual(lint(`Text.\n\n${parts(four)}\n\n${other(1)}\n\n${other(2)}\n`), []);
  // Four separate questions in a row are still four.
  assert.equal(lint(`Text.\n\n${[1, 2, 3, 4].map(other).join('\n\n')}\n`).length, 1);
  // A different lead-in is a different question: one + one + two more = four.
  const second = part('Express the following number in exponential notation: 704', '7.0');
  assert.equal(lint(`Text.\n\n${parts(four.slice(0, 2))}\n\n${second}\n\n${other(1)}\n\n${other(2)}\n`).length, 1);
  // A short shared opening ("Simplify: …") is not a lead-in: the math books' runs are counted as before.
  const simplify = (n) => `{{< fillin question="Simplify: $${n}x+${n}x$" answer="${2 * n}x" answerForm="no-like-terms" hint="Combine like terms." >}}`;
  assert.equal(lintHugo(`Text.\n\n${[1, 2, 3, 4].map(simplify).join('\n\n')}\n`, 'content/math/book/01-chapter/01-section.md').errors
    .filter((error) => /consecutive interactive questions/.test(error)).length, 1);
});

test('a footer whose <small> opens an HTML block is an error', () => {
  const block = 'Body.\n\n---\n\n<small>\nAdapted from [*Intermediate Algebra 2e*](https://openstax.org/x).\n</small>\n';
  const inline = 'Body.\n\n---\n\n<small>Adapted from [*Intermediate Algebra 2e*](https://openstax.org/x).</small>\n';
  assert(lintHugo(block, 'content/test.md').errors.some((e) => e.includes('alone on its line opens an HTML block')));
  assert(!lintHugo(inline, 'content/test.md').errors.some((e) => e.includes('opens an HTML block')));
});

test('a followup directly follows the graded item it waits for and holds items only', () => {
  const lint = (source) => lintHugo(source, 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/06-ionic-and-molecular-compounds.md').errors
    .filter((message) => /followup/.test(message));
  const choice = '{{< multiplechoice question="Is BaO ionic or covalent?" answer="ionic" hint="Find a metal." >}}\nionic\ncovalent\n{{< /multiplechoice >}}';
  const ion = (which, key) => `{{< textin question="Is BaO ionic or covalent? Enter the symbol of the ${which}." answer="${key}" answerForm="formula" hint="Balance the charges." >}}`;
  const wrapped = `{{< followup >}}\n${ion('cation', 'Ba²⁺')}\n\n${ion('anion', 'O²⁻')}\n{{< /followup >}}`;

  assert.deepEqual(lint(`${choice}\n\n${wrapped}\n`), []);

  const messages = (source) => lint(source).join('\n');
  assert.match(messages(`${choice}\n\nA sentence between.\n\n${wrapped}\n`), /must come directly after the graded item/);
  assert.match(messages(`## Practice\n\n${wrapped}\n`), /must come directly after the graded item/);
  assert.match(messages(`{{< selfcheck question="Why?" hint="Think." >}}\nBecause.\n{{< /selfcheck >}}\n\n${wrapped}\n`), /must come directly after the graded item/);
  assert.match(messages(`${choice}\n\n{{< followup >}}\nNow write the ions.\n\n${ion('cation', 'Ba²⁺')}\n{{< /followup >}}\n`), /holds something that is not an item \("Now write the ions\."\)/);
  assert.match(messages(`${choice}\n\n{{< followup >}}\n\n{{< /followup >}}\n`), /holds no item/);
  assert.match(messages(`${choice}\n\n{{< followup >}}\n${ion('cation', 'Ba²⁺')}\n`), /is never closed/);
  assert.match(messages(`${choice}\n\n{{< followup >}}\n${ion('cation', 'Ba²⁺')}\n{{< followup >}}\n${ion('anion', 'O²⁻')}\n{{< /followup >}}\n{{< /followup >}}\n`), /cannot hold another followup/);
  assert.match(messages(`${choice}\n\n{{< followup >}}\n${ion('cation', 'Ba²⁺')}\n{{< /followup >}}\n\n{{< followup >}}\n${ion('anion', 'O²⁻')}\n{{< /followup >}}\n`), /the item before it is inside another followup/);
  assert.match(messages(`${choice}\n\n{{< followup after="correct" >}}\n${ion('cation', 'Ba²⁺')}\n{{< /followup >}}\n`), /followup does not take "after".*it takes no parameters/);
});

test('a graph reading declares reading:<division> alone, on one numeral key, and needs no value form', () => {
  const lint = (source) => lintHugo(source, 'content/physical-sciences/chemistry/09-gases/02-ideal-gas-law.md').errors;
  const fillin = (answer, form, extra = '') => `---\ntitle: T\nweight: 2\n---\n\n## Practice\n\n{{< fillin question="Determine the volume of the gas at a pressure of 11.0 psi, using the graph above. Enter the volume you read from the graph, in milliliters." answer="${answer}" answerForm="${form}"${extra} answerDisplay="$\\text{about }18\\ \\text{mL}$" hint="Read the curve." >}}\n`;
  const about = (errors) => errors.filter((e) => /reading|unworked|name no form/.test(e));
  assert.deepEqual(about(lint(fillin('17.7', 'reading:5'))), [], 'the form is a value form: the key restated unworked is refused');
  assert.match(about(lint(fillin('17.7', 'reading:5 sig-figs:3 last-digit:1'))).join('\n'), /declared alone/);
  assert.match(about(lint(fillin('17, 18', 'reading:5'))).join('\n'), /grades ONE number/);
  assert.match(about(lint(fillin('17.7', 'reading:0'))).join('\n'), /not zero/);
  assert.match(about(lint(fillin('17.7', 'reading:5mL'))).join('\n'), /"reading:5mL" name no form/);
});

test('stem-value is declared beside sig-figs, on a stem that prints the value to be rounded (Chemistry 2e 1.5)', () => {
  const lint = (question, answer, form) => lintHugo(`{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="Count from the first nonzero digit." >}}`,
    'content/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision.md').errors.filter((error) => /stem-value/.test(error));
  assert.deepEqual(lint('Round off the following number to two significant figures: 135', '140', 'sig-figs:2 last-digit:0 stem-value'), []);
  assert.match(lint('A reaction is run at 37 °C. Enter the activation energy in kJ/mol.', '52', 'sig-figs:2 last-digit:0 stem-value')[0], /no number of the stem is the key's value in another writing/);
  assert.match(lint('Write 135 as a decimal.', '135', 'decimal stem-value')[0], /declared beside `sig-figs:<n> last-digit:<k>`/);
});

test('a mass-action key is declared, written in print, and takes no accept list (Chemistry 2e 12.6)', async () => {
  const { lintLeaks } = await import('./lints-leaks.mjs');
  const PAGE = 'content/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms.md';
  const item = (answer, form = '', accept = '') => `Body text.\n\n{{< textin\n  question="The first step of a proposed multistep mechanism is: F₂(g) ⇌ 2F(g) (fast). Write [F] in terms of [F₂] and the rate constants k₁ and k₋₁."\n  answer="${answer}"${form ? `\n  answerForm="${form}"` : ''}${accept ? `\n  accept="${accept}"` : ''}\n  hint="Set the rates of the forward and reverse reactions equal."\n>}}\n`;
  const errors = (source, pattern) => lintHugo(source, 'content/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms.md').errors.filter((error) => pattern.test(error));
  const asWords = (source) => lintLeaks(source, PAGE).errors.filter((error) => /mass-action expression graded as words — declare answerForm="mass-action"/.test(error)).length;
  assert.equal(asWords(item('[F] = (k₁[F₂]/k₋₁)¹⁄²')), 1);
  assert.equal(asWords(item('Kc = [NH₃]²/([N₂][H₂]³)')), 1);
  assert.equal(asWords(item('[F] = (k₁[F₂]/k₋₁)¹⁄²', 'mass-action')), 0);
  assert.equal(asWords(item('the equilibrium constant')), 0);
  assert.deepEqual(errors(item('[F] = (k₁[F₂]/k₋₁)¹⁄²', 'mass-action'), /mass-action|not written in print|accept/), []);
  assert.equal(errors(item('[F] = (k1[F2]/k-1)^(1/2)', 'mass-action'), /not written in print/).length, 1);
  assert.equal(errors(item('[F] = (k₁[F₂]/k₋₁)¹⁄²', 'mass-action', '(k1[F2]/k-1)^0.5'), /no accept list/).length, 1);
});

test('a mediafigure above an equation field is read for its accept members as equations (November 30, 2026)', () => {
  const manifests = { biology: { figures: { 'fig-1': { file: 'fig-1.webp', width: 400, height: 300 } } } };
  const lint = (source) => lintHugo(source, SECTION, { mediaManifests: manifests })
    .errors.filter((e) => e.includes('prints the answer of the item directly below it'));
  const figure = (alt) => `{{< mediafigure src="biology/fig-1" alt="${alt}" >}}\nA caption.\n{{< /mediafigure >}}`;
  const field = '{{< textin question="Enter the equation for the reaction of NH₃ with H⁺." answer="NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)" accept="NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)" answerForm="equation" hint="h" >}}';
  const hits = lint(`${figure('Ammonia takes a proton from water: NH₃ + H₂O ⟶ NH₄⁺ + OH⁻')}\n${field}`);
  assert.equal(hits.length, 1);
  assert.match(hits[0], /the same equation/);
  assert.deepEqual(lint(`${figure('Ammonia and water, NH₃ and H₂O, beside NH₄⁺ and OH⁻ ions.')}\n${field}`), [], 'its species named one by one are no equation');
});

test('a self-check\'s rubric clause may carry a Unicode power of ten; body prose and `$` in a clause may not', () => {
  // December 1, 2026 (Chemistry 14.5): a checkpoint is a checkbox label set as
  // plain text, so it refuses `$…$`; "1.8 × 10⁻⁵" and "10²³" in Unicode are
  // the only way it can carry a power of ten — exempt as alt text is.
  const page = 'content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md';
  const sup = (source) => lintHugo(source, page).errors.filter((e) => /superscript (?:minus|exponent)/.test(e));
  const selfcheck = (clauses) => `{{< selfcheck question="What is K_b?" hint="Use the data." >}}\nThe constant is $1.8 \\times 10^{-5}$, and a mole is $6.02 \\times 10^{23}$ particles.\n===CHECKS===\n${clauses}\n{{< /selfcheck >}}\n`;
  assert.deepEqual(sup(selfcheck('the constant is 1.8 × 10⁻⁵\na mole is 6.02 × 10²³ particles')), [], 'a clause with a Unicode power of ten');
  const run = (clauses) => lintHugo(selfcheck(clauses), page).errors.filter((e) => e.includes('not a run of the model answer'));
  assert.deepEqual(run('the constant is 1.8 × 10⁻⁵\na mole is 6.02 × 10²³ particles'), [], 'the clause\'s 10⁻⁵ is the model\'s $10^{-5}$ word for word');
  assert.equal(run('the constant is 1.8 × 10⁻⁶\na mole is 6.02 × 10²³ particles').length, 1, 'another exponent is no run');
  assert.equal(sup('The constant is 1.8 × 10⁻⁵, and a mole is 6.02 × 10²³ particles.\n').length, 2, 'the same text in body prose still fails, both rules');
  assert.equal(sup(selfcheck('the constant is 1.8 × 10⁻⁵\nfine').replace('The constant is $1.8 \\times 10^{-5}$', 'The constant is 1.8 × 10⁻⁵')).length, 1, 'the model answer above ===CHECKS=== is still held');
  const dollar = lintHugo(selfcheck('the constant is $1.8 \\times 10^{-5}$\na mole is 6.02 × 10²³ particles'), page).errors.filter((e) => e.includes('must not contain `$` math'));
  assert.equal(dollar.length, 1, '`$` in a clause still fails');
});

test('a text-in\'s question may print a power of ten in Unicode; nothing else of it, and no other field', () => {
  // December 1, 2026 (Chemistry 15.1's printed 57): a text-in question is
  // prose and refuses `$…$`, so "7.1 × 10⁻¹²" is the only form a constant
  // there can take.
  const page = 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md';
  const sup = (source) => lintHugo(source, page).errors.filter((e) => /superscript (?:minus|exponent)/.test(e));
  const textin = (question) => `{{< textin question="${question}" answer="Ksp = [Mg²⁺][OH⁻]²" answerForm="mass-action" hint="h" >}}\n`;
  assert.deepEqual(sup(textin('Ksp = 7.1 × 10⁻¹² and Kw = 1 × 10⁻¹⁴ = [H₃O⁺][OH⁻]. Enter the expression.')), [], 'powers of ten, and ion charges');
  assert.deepEqual(sup(textin('A mole is 6.02 × 10²³ particles. Enter the expression.')), [], 'a positive power of ten');
  assert.equal(sup(textin('The rate is k(RT)⁻¹. Enter the expression.')).length, 1, 'another superscript minus in the question is still held');
  assert.equal(sup('{{< fillin question="Ksp = 7.1 × 10⁻¹². Enter the mass." answer="1" hint="h" >}}\n').length, 1, 'a fill-in\'s question takes math: still held');
});

// Chemistry 16.2 (December 2, 2026): "Enter the probability … as a fraction
// or a decimal." names both shapes, and `decimal-or-fraction` grades both.
test('an ask for "a fraction or a decimal" (either order) is answered by decimal-or-fraction; "as a fraction" alone is not', () => {
  const lint = (source) => lintHugo(source, 'content/physical-sciences/chemistry/16-thermodynamics/02-entropy.md').errors;
  const named = (errors) => errors.filter((error) => error.includes('the question asks for'));
  const fillin = (closing, form = '') => `{{< fillin question="What is the probability of having all six particles in only one of the two boxes? ${closing}" answer="0.03125"${form ? ` answerForm="${form}"` : ''} hint="Count the microstates." >}}`;
  assert.deepEqual(named(lint(fillin('Enter the probability for the six-particle system as a fraction or a decimal.', 'decimal-or-fraction'))), []);
  assert.deepEqual(named(lint(fillin('Enter the probability as a decimal or a fraction.', 'decimal-or-fraction'))), []);
  assert.equal(named(lint(fillin('Enter the probability as a fraction or a decimal.'))).length, 1, 'no form: still fires');
  assert.equal(named(lint(fillin('Enter the probability as a fraction.', 'decimal-or-fraction'))).length, 1, 'a fraction alone: decimal-or-fraction does not answer it');
  assert.equal(named(lint(fillin('Enter the probability as a decimal.', 'decimal-or-fraction'))).length, 1, 'a decimal alone: decimal-or-fraction does not answer it');
});

// The grouped-number skip ran across braces: `\frac{1{,}442}{2012}` blanked
// `1{,}442}{2012` as one number, so the run after the group was never read
// (the December 4 display rows, Precalculus 2.1). A grouped number is
// `\d{1,3}(?:\{,\}\d{3})+` and nothing more.
test('the grouped-number skip stops at the number: a run after a closing brace is read', () => {
  const ungrouped = (src, options) => lintHugo(src, 'content/test.md', options).errors.filter((e) => e.includes('ungrouped'));
  assert(ungrouped('$\\frac{1{,}442}{20120}$').some((e) => e.includes('20{,}120')), 'a five-digit run after a grouped one in the next group');
  assert.equal(ungrouped('$\\frac{1{,}442}{2012}$').length, 0, 'a year-band run still keeps the year exemption in prose math');
  assert.equal(ungrouped('$\\frac{1{,}442}{2{,}012}$ and $12{,}345{,}678$').length, 0, 'grouped numbers on both sides');
});

test('an organic compound\'s name counts its words by its spaces, not its locants and hyphens (20.1, December 10, 2026)', () => {
  const page = 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md';
  const textin = (answer, accept = '') => `{{< textin question="Name the following molecule, shown in the figure above." answer="${answer}"${accept ? ` accept="${accept}"` : ''} hint="Number the chain." >}}`;
  const capped = (source) => lintHugo(source, page).errors.filter((error) => /words — keep/.test(error));
  assert.deepEqual(capped(textin('3,3-dibromo-2-iodopentane')), [], 'one word, though it normalizes to five');
  assert.deepEqual(capped(textin('4-fluoro-4-methyl-1-octyne', '4-fluoro-4-methyloct-1-yne')), [], 'one word, and its other placement one');
  assert.deepEqual(capped(textin('butyl ethyl ether')), [], 'three words');
  assert.equal(capped(textin('the alkane chain of the molecule')).length, 1, 'an answer of words is still capped at four');
});

test('an emphasis closed after a hyphen before a letter is flagged in body, stem, hint, and caption; one closed before the hyphen is not (20.1, December 10, 2026)', () => {
  const page = 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md';
  const flagged = (source) => lintHugo(source, page).errors.filter((error) => /emphasis closed after a hyphen/.test(error));
  assert.equal(flagged('This molecule is the *cis-*isomer.\n').length, 1, 'body text');
  assert.match(flagged('This molecule is the *cis-*isomer.\n')[0], /Close it before the hyphen: `\*cis\*-`/);
  assert.equal(flagged('Symmetric about the **y-**axis.\n').length, 1, 'bold too');
  assert.equal(flagged('{{< selfcheck question="Name the *trans-*isomer." hint="Look at the *cis-*isomer." >}}\n').length, 2, 'stem and hint');
  assert.equal(flagged('{{< figure src="/x.png" alt="Two isomers." caption="The *cis-*isomer." >}}\n').length, 1, 'caption');
  assert.deepEqual(flagged('The *cis*-isomer, the *trans*-isomer, *cis*-2-pentene, **F**ilamenting **t**emperature-**s**ensitive, *cis–trans* isomers, a *cis-* isomer.\n'), []);
  assert.deepEqual(flagged('Code `*cis-*isomer` and math $a*b-*c$.\n'), [], 'code and math are masked');
});

// 19.1's worked example opens "… covered in the chapter on electronic
// structure and periodic properties of elements ([Section 6.4 …](…))". The
// phrase names its chapter and links the section meant, so the referent
// lint passes it; a chapter named with no link, and "this chapter", fail.
test('a Knowledge Check stem may say "the chapter on <topic>" when a link to the section follows; no other chapter referent passes', () => {
  const link = '([Section 6.4 Electronic Structure of Atoms (Electron Configurations)](/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/04-electronic-structure-of-atoms-electron-configurations/))';
  const hits = (stem) => lintHugo(kcGroup(`{{< textin question="${stem}" answer="monomer" >}}`), mathKC).errors.filter((e) => e.includes('stem says'));
  assert.deepEqual(hits(`Review how to write electron configurations, covered in the chapter on electronic structure and periodic properties of elements ${link}. The smallest unit of a polymer is a ________.`), []);
  assert.equal(hits('Review how to write electron configurations, covered in the chapter on electronic structure and periodic properties of elements. The smallest unit of a polymer is a ________.').length, 1, 'no link');
  assert.equal(hits(`Review electron configurations, covered in this chapter ${link}. The smallest unit of a polymer is a ________.`).length, 1, '"this chapter" names nothing');
  assert.equal(hits(`Review electron configurations, covered in the chapter ${link}. The smallest unit of a polymer is a ________.`).length, 1, 'no topic');
  assert.equal(hits(`Covered in the chapter on electronic structure ${link}. According to this section, the smallest unit of a polymer is a ________.`).length, 1, 'a second, bare referent in the same stem still fails');
  assert.equal(hits('The chapter on polymers is long. See the notes ([Section 6.4 Electronic Structure](/x/)). A polymer’s smallest unit is a ________.').length, 1, 'a link in a later sentence does not name the chapter');
});

// Chemistry Knowledge Check 7 (December 12, 2026): a self-check's stem asks
// the one question; a sentence after it that opens "Say …" prints the
// rubric's outline. Chemistry's checks only.
test('a Chemistry Knowledge Check self-check whose stem lists what to say is an error', () => {
  const page = (stem) => `---\ntitle: "Knowledge Check: Chapters 18–21"\nsource_chapters: "18-21"\n---\n\n## Chapter 18: X\n\n### 18.7 Y\n\n{{< selfcheck question="${stem}" >}}\nMost substances exhibit color by absorbing visible light. NO does not absorb in the visible region.\n===CHECKS===\nby absorbing visible light\nNO does not absorb in the visible region\n{{< /selfcheck >}}\n`;
  const hits = (stem, file = 'content/physical-sciences/chemistry/knowledge-check-18-21.md') => lintHugo(page(stem), file).errors.filter((e) => /lists what to say/.test(e));
  assert.equal(hits('Why is nitric oxide colorless? Say how most substances exhibit color, and why NO does not.').length, 1);
  assert.equal(hits('Why is nitric oxide colorless?').length, 0);
  assert.equal(hits('Some chemists say nitric oxide is colorless. Why is it?').length, 0, 'the word inside a sentence is not a listing');
  assert.equal(hits('Why is nitric oxide colorless? Say how most substances exhibit color.', 'content/life-health-sciences/biology/knowledge-check-18-20.md').length, 0, 'another book\'s check is not read');
});

test('a part label is a lone parenthesized letter, never a function argument', () => {
  const multipart = (source) => lintHugo(source, 'content/test.md').errors.filter((error) => error.includes('multi-part'));
  const choice = (question) => `{{< multiplechoice question="${question}" answer="false" hint="Read the theorem." >}}\ntrue\nfalse\n{{< /multiplechoice >}}`;
  const blank = (question) => `{{< fillin question="${question}" answer="3" answerForm="decimal" hint="Add." >}}`;
  // Calculus Volume 1 Section 2.4, exercise 165: the theorem's own endpoints.
  assert.equal(multipart(choice('If $f(x)$ is continuous such that $f(a)$ and $f(b)$ have opposite signs, then $f(x)=0$ has exactly one solution in $[a,b].$')).length, 0);
  assert.equal(multipart(blank("Given $g'(a)=1$ and $g'(b)=2,$ find $g'(a)+g'(b).$")).length, 0);
  // Real part labels still fire, in prose and at the head of the stem.
  assert.equal(multipart(choice('(a) Is $f$ continuous? (b) Is $g$ continuous?')).length, 1);
  assert.equal(multipart(blank('Find (a) the sum and (b) the product of $1$ and $2.$')).length, 1);
});

test('the infinity legend is not a printed subject of an Evaluate prompt', () => {
  const retype = (source) => lintHugo(source, 'content/test.md').errors.filter((error) => /retyp|printed/.test(error));
  const blank = (question, answer) => `{{< fillin question="${question}" answer="${answer}" hint="Look at the sign of the denominator near the point." >}}`;
  // Calculus Volume 1 Checkpoint 2.18, in the source's own words.
  assert.deepEqual(retype(blank('Evaluate $\\lim_{x\\to1}\\tfrac{x+2}{(x-1)^2}.$ Enter a number, $\\infty$, or $-\\infty$.', '\\infty')), []);
  assert.deepEqual(retype(blank('Evaluate $\\lim_{x\\to1^-}\\tfrac{x+2}{x-1}.$ Enter a number, $\\infty$, or $-\\infty$.', '-\\infty')), []);
  // Only the exact legend is exempt: the key printed anywhere else still fires.
  assert.equal(retype(blank('Evaluate $\\infty$ as the limit of $\\tfrac{1}{x^2}$ at $0.$', '\\infty')).length, 1);
});

test('a page whose every free-order multiple choice keys its first option is refused', () => {
  const position = (source) => lintHugo(source, 'content/test.md').errors.filter((error) => error.includes('vary the correct position'));
  const choice = (n, key, options) => `{{< multiplechoice question="Which is right, case ${n}?" answer="${key}" hint="Work it out." >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
  const first = [1, 2, 3, 4].map((n) => choice(n, `right ${n}`, [`right ${n}`, `wrong ${n}a`, `wrong ${n}b`]));
  assert.equal(position(first.join('\n\n')).length, 1);
  // One key somewhere else is enough.
  const varied = [...first.slice(0, 3), choice(4, 'right 4', ['wrong 4a', 'right 4', 'wrong 4b'])];
  assert.equal(position(varied.join('\n\n')).length, 0);
  // A closed class asked in one order every time is not a free order, and
  // neither is a two-option true/false.
  const closed = [1, 2, 3, 4].map((n) => choice(n, 'continuous', ['continuous', 'removable discontinuity', 'jump discontinuity', 'infinite discontinuity']));
  assert.equal(position(closed.join('\n\n')).length, 0);
  const truth = [1, 2, 3, 4].map((n) => `{{< multiplechoice question="Statement ${n} holds." answer="true" hint="Test it." >}}\ntrue\nfalse\n{{< /multiplechoice >}}`);
  assert.equal(position(truth.join('\n\n')).length, 0);
});

test('the infinity legend stands on every limit fill-in of a Practice group that holds an infinite key', () => {
  const legend = 'Enter a number, $\\infty$, or $-\\infty$.';
  const lone = (source) => lintHugo(source, 'content/test.md').errors.filter((error) => error.includes('gives their answers away'));
  const blank = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="Substitute, then look at the signs." >}}`;
  const infinite = blank(`Evaluate $\\lim_{x\\to1^-}\\tfrac{x+2}{x-1}.$ ${legend}`, '-\\infty');
  const bare = blank('Evaluate $\\lim_{x\\to7}x^2.$', '49', 'decimal');
  const marked = blank(`Evaluate $\\lim_{x\\to7}x^2.$ ${legend}`, '49', 'decimal');
  const page = (...groups) => `## Practice\n\n${groups.map((items, n) => `### Objective ${n + 1}\n\n${items.join('\n\n')}`).join('\n\n')}\n`;
  // The legend on the infinite item alone names its answer class.
  assert.equal(lone(page([infinite, bare])).length, 1);
  assert.equal(lone(page([infinite, marked])).length, 0);
  // Another group, and a fill-in that asks no limit, owe nothing.
  assert.equal(lone(page([infinite, marked], [bare])).length, 0);
  assert.equal(lone(page([infinite, blank('Find the value of $k.$', '3', 'decimal')])).length, 0);
  // A table-cell item names the limit and asks a functional value.
  assert.equal(lone(page([infinite, blank('Set up a table of values for $\\lim_{z\\to0}\\tfrac{z-1}{z^2(z+3)}.$ Enter entry b, the value at $z=-0.01.$', '-3378.5', 'decimal')])).length, 0);
  // A checkpoint in the body is outside Practice.
  assert.equal(lone(`${infinite}\n\n${bare}\n\n${page([bare])}`).length, 0);
});

test('the infinity legend stands in no Practice group without an infinite key, and on no body item keyed a number', () => {
  const legend = 'Enter a number, $\\infty$, or $-\\infty$.';
  const stray = (source) => lintHugo(source, 'content/test.md').errors.filter((error) => error.includes('take the legend out'));
  const blank = (question, answer) => `{{< fillin question="${question}" answer="${answer}" hint="Substitute, then look at the signs." >}}`;
  const infinite = blank(`Evaluate $\\lim_{x\\to1^-}\\tfrac{x+2}{x-1}.$ ${legend}`, '-\\infty');
  const marked = blank(`Evaluate $\\lim_{x\\to7}x^2.$ ${legend}`, '49');
  const bare = blank('Evaluate $\\lim_{x\\to7}x^2.$', '49');
  const page = (...groups) => `## Practice\n\n${groups.map((items, n) => `### Objective ${n + 1}\n\n${items.join('\n\n')}`).join('\n\n')}\n`;
  assert.deepEqual(stray(page([infinite, marked], [bare])), []);
  assert.match(stray(page([marked, bare])).join('\n'), /no key of its Practice group is infinite/);
  assert.equal(stray(page([marked, marked])).length, 2, 'every item that carries it');
  assert.equal(stray(page([infinite], [marked])).length, 1, 'another group\'s infinite key is no reason');
  // The body: the item's own key alone (calculus.md, ruling 2).
  assert.deepEqual(stray(`${infinite}\n\n${page([bare])}`), []);
  assert.match(stray(`${infinite}\n\n${marked}\n\n${page([bare])}`).join('\n'), /its key is 49/);
  assert.equal(stray(marked).length, 1, 'a page with no Practice block');
  // The radius legend is another sentence, on every radius item whatever its key.
  assert.deepEqual(stray(page([blank('Find the radius of convergence. Enter a number or $\\infty$.', '3')])), []);
});


test('a differential or a general antiderivative declares its token alone, on a key of its shape (Calculus Volume 1 4.2, 4.10)', () => {
  const lint = (source) => lintHugo(source, 'content/math/calculus-volume-1/04-applications-of-derivatives/02-linear-approximations-and-differentials.md').errors;
  const fillin = (question, answer, form) => `---\ntitle: T\nweight: 2\n---\n\n## Practice\n\n{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="Differentiate, then write the answer in the form asked." >}}\n`;
  const about = (errors) => errors.filter((e) => /`differential`|`plus-constant`|name no form/.test(e));
  const differential = (answer, form = 'differential') => about(lint(fillin('Find the differential $dy$ of $y=6x^{2}.$', answer, form)));
  assert.deepEqual(differential('12x\\,dx'), []);
  assert.match(differential('12x').join('\n'), /does not end in one/);
  assert.match(differential('12x\\,dx', 'differential polynomial').join('\n'), /declared alone.*`polynomial` beside it/);
  const constant = (answer, form = 'plus-constant') => about(lint(fillin('Find the general antiderivative of $f(x)=\\sin x.$', answer, form)));
  assert.deepEqual(constant('-\\cos x+C'), []);
  assert.match(constant('-\\cos x').join('\n'), /no `\+C` term/);
  assert.match(constant('-\\cos x+C', 'plus-constant exact').join('\n'), /declared alone.*`exact` beside it/);
});

test('a general solution declares its token alone, on a key that holds its C (Calculus Volume 2 chapter 4)', () => {
  const page = 'content/math/calculus-volume-1/04-applications-of-derivatives/10-antiderivatives.md';
  const fillin = (answer, form, more = '') => `---\ntitle: T\nweight: 2\n---\n\n## Practice\n\n{{< fillin question="Find the general solution of $y'=3y+2.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$" answer="${answer}" answerForm="${form}"${more} hint="Separate the variables, then solve for $y$." >}}\n`;
  const about = (source, file = page) => lintHugo(source, file).errors.filter((e) => /`general-solution`|`plus-constant`|name no form/.test(e));
  const solution = (answer, form = 'general-solution', more = '') => about(fillin(answer, form, more));
  assert.deepEqual(solution('Ce^{3x}-\\frac{2}{3}'), []);
  assert.deepEqual(about(fillin('Ce^{3x}-\\frac{2}{3}', 'general-solution'), 'content/math/elementary-algebra/test.md'), []);
  assert.deepEqual(solution('\\frac{1}{\\sqrt{2}\\sqrt{C-e^{x}}}'), []);
  assert.deepEqual(solution('y=\\frac{1}{C-x^{2}}'), []);
  assert.match(solution('Ce^{3x}-\\frac{2}{3}', 'plus-constant').join('\n'), /no `\+C` term/);
  assert.match(solution('Ce^{3x}-\\frac{2}{3}', 'general-solution exact').join('\n'), /declared alone.*`exact` beside it/);
  assert.match(solution('e^{3x}-\\frac{2}{3}').join('\n'), /holds no `C`/);
  assert.match(solution('C_1e^{3x}-\\frac{2}{3}').join('\n'), /more than one constant/);
  assert.match(solution('Ce^{3x},Cx').join('\n'), /is a list/);
  assert.match(solution('Ce^{3x}/C').join('\n'), /does not change with its C/);
  assert.deepEqual(solution('Ce^{3x}-\\frac{2}{3}', 'general-solution', ' accept=\"\\frac{3Ce^{3x}-2}{3}\"'), []);
  assert(solution('Ce^{3x}-\\frac{2}{3}', 'general-solution', ' accept=\"e^{3x}-\\frac{2}{3}\"').some((e) => /accept member .*holds no `C`/.test(e)));
});

test('a general solution with two numbered constants is a key, and its stem names them (Calculus Volume 3 chapter 7)', () => {
  const page = 'content/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations.md';
  const fillin = (answer, pin, more = '', form = 'general-solution') => `---\ntitle: T\nweight: 2\n---\n\n## Practice\n\n{{< fillin question="Find the general solution of $y''-3y'-10y=0.$ ${pin}" answer="${answer}" answerForm="${form}"${more} hint="Solve the characteristic equation." >}}\n`;
  const about = (source, file = page) => lintHugo(source, file).errors.filter((e) => /`general-solution`/.test(e));
  const key = 'c_{1}e^{5x}+c_{2}e^{-2x}';
  const pin = 'Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$';
  assert.deepEqual(about(fillin(key, pin)), []);
  assert.deepEqual(about(fillin(key, pin), 'content/math/elementary-algebra/test.md'), []);
  assert.deepEqual(about(fillin(key, pin.replace('c_1', 'c_{1}').replace('c_2', 'c_{2}'))), []);
  assert.deepEqual(about(fillin(key, pin, ' accept=\"c_{1}\\cosh 5x+c_{2}e^{-2x}+c_{1}\\sinh 5x\"')), []);
  // the pin is asked for, with the key's own variable and names
  assert.match(about(fillin(key, '')).join('\n'), /end it "Enter the general solution as an expression in \$x\$ with the arbitrary constants \$c_1\$ and \$c_2\.\$"/);
  assert.match(about(fillin(key, 'Enter the general solution as an expression in $x$ with the arbitrary constant $C.$')).join('\n'), /arbitrary constants \$c_1\$ and \$c_2\.\$/);
  assert.match(about(fillin(key, pin.replace('$x$', '$t$'))).join('\n'), /expression in \$x\$/);
  assert.match(about(fillin('c_{0}x^{3}+\\frac{c_{1}}{x}', pin)).join('\n'), /arbitrary constants \$c_0\$ and \$c_1\.\$/);
  assert.deepEqual(about(fillin('c_{1}e^{t}+c_{2}te^{t}+te^{t}\\ln|t|', pin.replace('$x$', '$t$'))), []);
  assert.deepEqual(about(fillin('c_{1}\\cos(at)+c_{2}\\sin(at)', 'Enter the general solution as an expression in $t$ and $a$ with the arbitrary constants $c_1$ and $c_2.$')), []);
  // the opening words may differ; the variable and the constants may not
  assert.deepEqual(about(fillin('4\\cos(3x)+C\\sin(3x)', 'Enter the solutions as an expression in $x$ with the arbitrary constant $C.$')), []);
  assert.deepEqual(about(fillin('Ce^{-x^{2}}', 'Enter the general solution in closed form, as an expression in $x$ with the arbitrary constant $C.$')), []);
  assert.match(about(fillin('Ce^{-x^{2}}', 'Enter the general solution in closed form with the arbitrary constant $C.$')).join('\n'), /expression in \$x\$/);
  assert.match(about(fillin(key, 'Enter the solutions as an expression in $x$ with two arbitrary constants.')).join('\n'), /arbitrary constants \$c_1\$ and \$c_2\.\$/);
  // a one-constant key is asked for its own pin
  assert.match(about(fillin('Ce^{3x}-\\frac{2}{3}', pin)).join('\n'), /with the arbitrary constant \$C\.\$/);
  assert.match(about(fillin('Ce^{3x}-\\frac{2}{3}', '')).join('\n'), /end it "Enter the general solution as an expression in \$x\$ with the arbitrary constant \$C\.\$"/);
  // a bad key is an error, key and accept member alike, and is not asked for a pin besides
  assert.match(about(fillin('c_{1}e^{5x}+c_{2}e^{5x}', pin)).join('\n'), /are dependent/);
  assert.match(about(fillin('c_{1}e^{c_{2}x}', pin)).join('\n'), /not affine in its two constants/);
  assert.equal(about(fillin('c_{1}e^{c_{2}x}', '')).length, 1);
  assert.match(about(fillin(key, pin, '', 'general-solution exact')).join('\n'), /declared alone/);
  assert(about(fillin(key, pin, ' accept=\"(c_{1}+c_{2})e^{5x}\"')).some((e) => /accept member .*are dependent/.test(e)));
  assert(about(fillin(key, pin, ' accept=\"c_{1}e^{5x}\"')).some((e) => /accept member .*no two numbered constants/.test(e)));
});

test('a fill-in may carry accept keys, each held to the key\'s shape', () => {
  const item = (accept) => `{{< fillin\n  question="Find $\\int\\frac{dx}{x\\sqrt{x^2-9}}$."\n  answer="\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C"\n  accept="${accept}"\n  answerForm="plus-constant"\n  hint="Use the inverse secant rule."\n>}}`;
  const errors = (accept) => lintHugo(item(accept), 'content/test.md').errors;
  assert.deepEqual(errors('\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})+C').filter((e) => /accept|unknown|param/i.test(e)), []);
  assert(errors('\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})').some((e) => /accept member .*has no `\+C` term/.test(e)));
});
