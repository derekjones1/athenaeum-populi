// The lints of the consistency reading (Physics 1's pilot, December 23, 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CONSISTENCY_LINTS, CONSISTENCY_OFF, consistencyRuns, headsOf, keyedOpenings } from './consistency.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const PAGE = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const itemsOf = (text) => ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins']
  .flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (name, text, options, filename = PAGE) => CONSISTENCY_LINTS[name](text, itemsOf(text), filename, options);
const count = (...args) => run(...args).length;
const fillin = (question, { answer = '36', form = 'sig-figs:2 last-digit:0', display = '$36$' } = {}) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="${display}"\n  hint="h"\n>}}\n`;
const selfcheck = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n===CHECKS===\nnames a vector\n{{< /selfcheck >}}\n`;
const figure = (src, alt) => `{{< mediafigure src="${src}" kind="diagram" alt="${alt}" >}}\nA caption.\n{{< /mediafigure >}}\n`;

test('image-with-two-alts: one image file has one alt in a book', () => {
  const elsewhere = [{ page: 'content/physical-sciences/physics-1/02-vectors/02-x.md', src: 'p/map', alt: 'A map of the cabin.' }];
  assert.equal(count('image-with-two-alts', figure('p/map', 'A map of the cabin.'), { images: elsewhere }), 0);
  const [hit] = run('image-with-two-alts', figure('p/map', 'The lake and the cabin.'), { images: elsewhere });
  assert.match(hit.message, /another alt in .*02-x\.md/);
  assert.equal(count('image-with-two-alts', figure('p/dog', 'A dog.'), { images: elsewhere }), 0, 'another image');
  // The page's own copy on disk is not a second image.
  assert.equal(count('image-with-two-alts', figure('p/map', 'New words.'), { images: [{ ...elsewhere[0], page: PAGE }] }), 0);
  assert.match(run('image-with-two-alts', figure('p/a', 'One.') + figure('p/a', 'Two.'), { images: [] })[0].message, /above on this page/);
});

test('display-names-quantity: the display is the value with its unit, alone', () => {
  for (const display of ['$D = 16\\ \\text{m}$', '$|\\vec{\\mathbf{G}}| = 28\\ \\text{cm}$', '$\\theta_G = 291^\\circ$', 'D = 16 m', '$D$ = 16 m', '$D$ = $16\\ \\text{m}$', '$\\theta_G$ = 291°']) {
    assert.equal(count('display-names-quantity', fillin('How far?', { display })), 1, display);
  }
  for (const display of ['$16\\ \\text{m}$', '$-16\\ \\text{m}\\ \\hat{\\mathbf{u}}$', '$36^\\circ$ west of north', '$|A - B|$', '$16$ m at $t = 2$ s', '$16$ = $4^2$']) {
    assert.equal(count('display-names-quantity', fillin('How far?', { display })), 0, display);
  }
  assert.equal(count('display-names-quantity', fillin('Write the equation.', { answer: 'y=2x', display: '$y = 2x$' })), 0, 'a key that is an equation');
});

test('answers-vary-first: the criteria come first', () => {
  const good = 'A good answer names a vector quantity and states its magnitude.';
  assert.equal(count('answers-vary-first', selfcheck('Give a vector.', `Answers may vary. ${good}`)), 1);
  assert.equal(count('answers-vary-first', selfcheck('Give a vector.', `${good} Answers may vary.`)), 0);
  assert.equal(count('answers-vary-first', selfcheck('Give a vector.', 'Answers will vary. One example is a force of 5 N down.')), 0, 'a sample, not criteria');
});

test('angle-closing: radians say how the angle is written, degrees from where it is measured', () => {
  const of = (closing) => count('angle-closing', fillin(`A vector is drawn. ${closing}`));
  assert.equal(of('Enter the angle coordinate of point $B$ in radians, between 0 and $2\\pi$.'), 1);
  assert.equal(of('Enter the angle coordinate of point $B$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\\pi$.'), 0);
  assert.equal(of('Enter the angle in radians, in terms of $\\pi$.'), 0);
  assert.equal(of('Enter the direction angle in degrees, between $0^\\circ$ and $360^\\circ$.'), 1);
  assert.equal(of('Enter the angle in degrees, to the nearest degree, measured west of north.'), 0);
  assert.equal(of('Enter the angle between $\\vec{\\mathbf{A}}$ and $\\vec{\\mathbf{B}}$ in degrees.'), 0, 'an angle between two directions');
  assert.equal(of('Enter the temperature in degrees Celsius.'), 0);
  assert.equal(count('angle-closing', fillin('A ladder stands at an angle measured in degrees. Enter its height in meters.')), 0, 'the closing alone is read');
});

test('greek-word-in-alt: the letter is printed', () => {
  assert.match(run('greek-word-in-alt', figure('p/a', 'The vector is at angle theta sub A from the x-axis, and phi is its azimuth.'))[0].message, /"theta", "phi"/);
  assert.equal(count('greek-word-in-alt', figure('p/a', 'The vector is at angle θ from the x-axis.')), 0);
  assert.equal(count('greek-word-in-alt', figure('p/a', 'A gauge that reads 30 psi beside a magnet and a pipe.')), 0, 'a unit, and letters inside words');
});

test('exercise-in-two-sections: each footer says the other section asks it too', () => {
  const trapper = (whose) => `A trapper walks a 5.0-km straight-line distance from ${whose} cabin to the lake, as shown in the following figure.`;
  const equal = 'If two vectors are equal, what can you say about their components?';
  const module = (...stems) => keyedOpenings(`<document xmlns="http://cnx.rice.edu/cnxml"><content><section class="review-problems"><title>Problems</title>${stems.map((stem, i) => `<exercise id="e${i}"><problem><para>${stem}</para></problem>${stem.endsWith('!') ? '' : '<solution><para>3.8 km</para></solution>'}</exercise>`).join('')}</section></content></document>`);
  const page = (whose, footer) => `${fillin(`${trapper(whose).replace('the following figure', 'the figure above')} Enter it in kilometers.`)}${selfcheck(`${equal} And their directions?`, 'They are equal.')}\n<small>Adapted. Changes: ${footer}.</small>\n`;
  const second = page('her', '');
  const sections = (one, two) => [
    { page: 'a.md', section: '2.1', exercises: one, heads: new Set() },
    { page: 'b.md', section: '2.2', exercises: two, heads: headsOf(second) },
  ];
  const both = sections(module(`${trapper('his')} Draw it.`, `${equal} And their directions?`), module(`${trapper('her')} Compute it.`, equal));
  const said = 'the source asks about the trapper’s walk in Section 2.2 as well; the question about two equal vectors is asked again in Section 2.2';
  assert.equal(count('exercise-in-two-sections', page('his', said), { sections: both }), 0);
  const silent = run('exercise-in-two-sections', page('his', 'x'), { sections: both });
  assert.deepEqual(silent.map((hit) => /“A trapper .* from his/.test(hit.message)), [true, false]);
  assert.equal(count('exercise-in-two-sections', page('his', said.split(';')[0]), { sections: both }), 1, 'one clause does not speak for both');
  assert.equal(count('exercise-in-two-sections', page('his', said.replaceAll('2.2', '2.3')), { sections: both }), 2, 'the section named is the other one');
  assert.equal(count('exercise-in-two-sections', page('his', 'the two references to the trapper and to equal vectors linked to Section 2.2'), { sections: both }), 2, 'a clause that says no such thing');
  // One clause is not read for two exercises that share its words.
  const added = 'If two vectors are added, what can you say about their resultant?';
  const pair = `${selfcheck(equal, 'They are equal.')}${selfcheck(added, 'It is their sum.')}\n<small>Adapted. Changes: the question about two equal vectors is asked again in Section 2.2.</small>\n`;
  const shared = [{ section: '2.1', exercises: module(equal, added), heads: new Set() }, { page: 'b.md', section: '2.2', exercises: module(equal, added), heads: headsOf(pair) }];
  assert.equal(count('exercise-in-two-sections', pair, { sections: shared }), 1);
  // Keyed in one module only, or carried on one page only.
  assert.equal(count('exercise-in-two-sections', page('his', 'x'), { sections: sections(both[0].exercises, module(`${trapper('her')} Compute it!`, equal)) }), 1);
  assert.equal(count('exercise-in-two-sections', page('his', 'x'), { sections: [both[0], { ...both[1], heads: new Set() }] }), 0);
});

test('exercise-in-two-sections: a Chapter Review page and a section, each held to its own classes', () => {
  // m58333's Additional Problem and m58340's Problem, December 24, 2026: 10's review and 12.1.
  const door = 'Two children push on opposite sides of a door during play, one with a force of 4.0 N and the other with 3.5 N.';
  const set = (cls, stem) => `<section class="${cls}"><title>x</title><exercise id="${cls}"><problem><para>${stem}</para></problem><solution><para>5.4 N</para></solution></exercise></section>`;
  const xml = `<document xmlns="http://cnx.rice.edu/cnxml"><content>${set('review-problems', 'A uniform plank of mass 8.0 kg rests on two supports, one at each of its ends.')}${set('review-additional-problems', door)}</content></document>`;
  assert.deepEqual([keyedOpenings(xml).length, keyedOpenings(xml, { chapterLevel: true }).length], [1, 1]);
  assert.match(keyedOpenings(xml, { chapterLevel: true })[0].opening, /two children/i);
  const item = `{{< fillin question="${door} Enter the torque." answer="5.4" hint="Look." >}}\n`;
  const pages = [
    { page: 'r.md', section: 'Chapter 2 Review', exercises: keyedOpenings(xml, { chapterLevel: true }), heads: headsOf(item) },
    { page: 'a.md', section: '2.1', exercises: keyedOpenings(xml, { chapterLevel: true }), heads: headsOf(item) },
  ];
  const review = PAGE.replace(/[^/]+$/, 'chapter-review.md');
  const hits = (footer, page) => CONSISTENCY_LINTS['exercise-in-two-sections'](`${item}\n<small>Adapted. Changes: ${footer}.</small>\n`, [], page, { sections: pages }).map((hit) => hit.message);
  assert.match(hits('x', review)[0], /in Section 2\.1 as well/);
  assert.deepEqual(hits('the source asks about the two children and the door in Section 2.1 as well', review), []);
});

test('drawn-names-place: `drawn` and a place come together', () => {
  const drawn = 'sig-figs:2 last-digit:1 drawn';
  const of = (closing, form) => count('drawn-names-place', fillin(`Use a graphical method. ${closing}`, { form }));
  assert.equal(of('Enter the distance in meters, to the nearest meter.', drawn), 0);
  assert.equal(of('Enter the distance in meters.', drawn), 1);
  assert.equal(of('Enter the distance in meters, to the nearest meter.', 'sig-figs:2 last-digit:1'), 1);
  assert.equal(of('Enter the distance in meters, to the nearest meter.', 'sig-figs:2 last-digit:0'), 0, 'no allowance, no drawing');
  assert.equal(of('Enter the distance in meters.', 'sig-figs:2 last-digit:1'), 0);
});

test('each lint has its books, and lintLeaks runs it on a Physics page', () => {
  assert.deepEqual(Object.keys(CONSISTENCY_OFF), Object.keys(CONSISTENCY_LINTS));
  for (const name of Object.keys(CONSISTENCY_LINTS)) assert.ok(consistencyRuns(name, 'physical-sciences/physics-1'), name);
  assert.equal(consistencyRuns('display-names-quantity', 'math/calculus-volume-1'), false);
  assert.equal(consistencyRuns('image-with-two-alts', 'life-health-sciences/biology'), true);
  assert.equal(consistencyRuns('image-with-two-alts', ''), false, 'a page of no book');
  const errors = lintLeaks(`${fillin('Enter the angle in degrees.', { display: '$\\theta = 36^\\circ$' })}`, PAGE).errors.join('\n');
  assert.match(errors, /names its quantity/);
  assert.match(errors, /not from where it is measured/);
});
