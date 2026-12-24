// The page and chapter 16–21 lints of Chemistry, adapted to a Physics page
// (December 23, 2026, "Physics 1 gate rulings"): each case that fires is the
// defect the rule exists for, on a Physics filename; each that does not is
// sound physics the rule refused before, or read against Chemistry's book.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { shortcodes } from '../lib/content.mjs';
import { BOOK_PROFILES, sectionsOfBook } from '../lib/books.mjs';
import { entropyUnitForm, keyOnLinkedPage, unlinkedSectionInStem } from './chemistry-ch16.mjs';
import { figureBelowResolves, hintNamesOperation, repeatedStem } from './chemistry-ch17.mjs';
import { listMembersKeyInBody } from './chemistry-ch17b.mjs';
import { stemLinkPrintsKey } from './chemistry-ch18.mjs';
import { sectionPageExists, staleUnwrittenClause } from './chemistry-ch18b.mjs';
import { sourceNoteBeforeIntroducedFigure } from './chemistry-ch19.mjs';
import { bodyLinkAppendixRowKey, chapterLinkElsewhere, chapterNamed, chapterTitlesFor, topicChapterWithoutSection } from './chemistry-ch21.mjs';
import { sectionReferenceUnlinked } from './chemistry-ch21b.mjs';
import { displaySign } from './chemistry-display-sign.mjs';
import { deadLinkUndisclosed, registerRowsOnDisk, webpFooterClause } from './chemistry-links.mjs';
import { correctedKeyNoteTemplate } from './chemistry-source-note.mjs';
import { descriptionEnding, firstFigureNotEager } from './chemistry-page.mjs';

const PHYS = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const CHEM = 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md';
const BOOK = BOOK_PROFILES['physical-sciences/physics-1'];
const CHAPTERS = ['Units and Measurement', 'Vectors', 'Motion Along a Straight Line', 'Motion in Two and Three Dimensions', 'Newton’s Laws of Motion', 'Applications of Newton’s Laws', 'Work and Kinetic Energy', 'Potential Energy and Conservation of Energy', 'Linear Momentum and Collisions', 'Fixed-Axis Rotation', 'Angular Momentum', 'Static Equilibrium and Elasticity', 'Gravitation', 'Fluid Mechanics', 'Oscillations', 'Waves', 'Sound'].map((title, i) => ({ number: i + 1, title }));
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const fillin = (question, { answer = '5.0', form = 'sig-figs:2', display = '', hint = '' } = {}) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="${display}"\n  hint="${hint}"\n>}}\n`;
const run = (lint, text, file = PHYS, options) => lint(text, itemsOf(text), file, options);
const MEDIA = '{{< mediafigure src="physics-1/x" kind="diagram" alt="A drawing." >}}\n{{< /mediafigure >}}\n';
const AP = '{{< apfigure kind="graph" >}}\n<svg></svg>\n{{< /apfigure >}}\n';

// The book's section list is read once and cached: a section no real page
// has (2.99) stands in for a written one.
sectionsOfBook(BOOK).set('2.99', { file: '/x/02-vectors/99-a-fixture.md', url: '/physical-sciences/physics-1/02-vectors/99-a-fixture/', title: 'A Fixture' });

/** A fixture content tree of the book: `{ 'path.md': text }`. */
const tree = (files) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'physics-b-'));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    writeFileSync(path.join(dir, name), text);
  }
  return dir;
};

test('unlinked-section-in-stem and section-reference-unlinked read the sections of the page\'s own book', () => {
  const stem = (n) => fillin(`Use the method of Section ${n}. Enter the magnitude in meters.`);
  const hits = run(unlinkedSectionInStem, stem('2.99'));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /\[Section 2\.99 A Fixture\]\(\/physical-sciences\/physics-1\//);
  assert.deepEqual(run(unlinkedSectionInStem, stem('21.1')), [], 'Chemistry has a 21.1; Physics 1 has 17 chapters');
  assert.equal(run(unlinkedSectionInStem, stem('21.1'), CHEM).length, 1, 'Chemistry, as before');

  const found = run(sectionReferenceUnlinked, 'As Section 2.99 A Fixture shows, vectors add.\n');
  assert.equal(found.length, 1);
  assert.match(found[0].message, /\(\/physical-sciences\/physics-1\/02-vectors\/99-a-fixture\/\)/);
  assert.deepEqual(run(sectionReferenceUnlinked, 'As Section 21.1 shows.\n'), []);
  assert.deepEqual(run(sectionReferenceUnlinked, 'As [Section 2.99 A Fixture](/physical-sciences/physics-1/02-vectors/99-a-fixture/) shows.\n'), []);
  assert.deepEqual(run(sectionReferenceUnlinked, 'As Section 2.99 shows.\n', 'content/physical-sciences/physics-1/02-vectors/99-a-fixture.md'), [], 'the page\'s own section');
});

test('entropy-unit-form: the appendices exempted are the page\'s own book\'s', () => {
  const page = 'The gas constant is 8.31 J/mol·K here.\n';
  const hits = run(entropyUnitForm, page);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /J\/\(mol K\)/);
  assert.doesNotMatch(hits[0].message, /entropy/);
  assert.deepEqual(run(entropyUnitForm, page, 'content/physical-sciences/physics-1/appendices/c-fundamental-constants.md'), []);
  assert.deepEqual(run(entropyUnitForm, 'A torque of 5 N·m, 9.8 m/s², 4186 J/(kg·°C), and 8.31 J/(mol K).\n'), []);
});

test('key-on-linked-page and stem-link-prints-key resolve links in the page\'s own book', () => {
  const contentRoot = tree({
    '03-motion/01-position.md': '---\ntitle: P\n---\n\nThe car goes 35.2 m/s down the road.\n',
    'appendices/d-astronomical-data.md': '---\ntitle: D\n---\n\n| Body | Speed |\n|---|---|\n| Moon | 35.2 m/s |\n',
  });
  const ask = (url) => fillin(`What is the speed of the car of [Section 3.1](${url})? Enter the speed in meters per second.`, { answer: '35.2', form: 'sig-figs:3', display: '$35.2\\ \\text{m/s}$' });
  const own = ask('/physical-sciences/physics-1/03-motion/01-position/');
  assert.equal(run(stemLinkPrintsKey, own, PHYS, { contentRoot }).length, 1);
  assert.equal(run(keyOnLinkedPage, own, PHYS, { contentRoot }).length, 1);
  const other = ask('/physical-sciences/chemistry/03-motion/01-position/');
  assert.deepEqual(run(stemLinkPrintsKey, other, PHYS, { contentRoot }), [], 'a link into another book');
  assert.deepEqual(run(keyOnLinkedPage, other, PHYS, { contentRoot }), []);
  assert.deepEqual(run(stemLinkPrintsKey, ask('/physical-sciences/physics-1/appendices/d-astronomical-data/'), PHYS, { contentRoot }), [], 'an appendix table row is the item\'s design');
  const disclosed = `${own}\n<small>Adapted. Changes: the page of Section 3.1 that the stem links prints the key of the speed item.</small>\n`;
  assert.deepEqual(run(stemLinkPrintsKey, disclosed, PHYS, { contentRoot }), []);
});

test('figure-below-resolves: a redrawn graph is a figure, and a spatial "below" points at none', () => {
  const says = 'The graph is shown in the figure below.\n\n';
  assert.equal(run(figureBelowResolves, says).length, 1);
  assert.deepEqual(run(figureBelowResolves, says + AP), []);
  assert.deepEqual(run(figureBelowResolves, says + MEDIA), []);
  for (const place of ['The lens is thin and the image is below the axis.', 'The image forms 3 cm below its focal point.', 'The image is below sea level.']) assert.deepEqual(run(figureBelowResolves, `${place}\n`), [], place);
  assert.equal(run(figureBelowResolves, 'In the figure below the car moves east.\n').length, 1, 'no verb of place: it points');
  assert.equal(run(figureBelowResolves, 'The figure is below.\n').length, 1);
  assert.equal(run(figureBelowResolves, 'The image is below the axis.\n', CHEM).length, 1, 'Chemistry, as before');
});

test('repeated-stem: a redrawn graph between two stems makes two asks', () => {
  const ask = fillin('What is the displacement in the graph above? Enter it in meters.');
  assert.deepEqual(run(repeatedStem, `${AP}\n${ask}\n${AP}\n${ask}`), []);
  assert.equal(run(repeatedStem, `${AP}\n${ask}\n${ask}`).length, 1);
});

test('source-note-before-introduced-figure reads a redrawn graph', () => {
  const page = (figure) => `The path is shown below.\n\n*Source note:* the source prints the axis in feet.\n\n${figure}`;
  assert.equal(run(sourceNoteBeforeIntroducedFigure, page(AP)).length, 1);
  assert.equal(run(sourceNoteBeforeIntroducedFigure, page(MEDIA)).length, 1);
  assert.deepEqual(run(sourceNoteBeforeIntroducedFigure, `The path is shown below.\n\n${AP}\n*Source note:* the source prints the axis in feet.\n`), []);
});

test('hint-names-operation: vector addition by its method is the section\'s operation, the item\'s arithmetic is not', () => {
  const hint = (words, file = PHYS) => run(hintNamesOperation, fillin('Find the resultant. Enter its magnitude in meters.', { hint: words }), file).length;
  for (const sound of [
    'Draw both to scale, then add the vectors head to tail.',
    'Draw both to scale, then add them tip to tail.',
    'Draw a scale diagram, then add $\\vec{\\mathbf{A}}_1$ and $\\vec{\\mathbf{B}}_2$ tail-to-tip.',
    'Choose axes, then subtract the vectors $\\vec{\\mathbf{A}}$ and $\\vec{\\mathbf{B}}$.',
    'Choose axes, then add the two vectors A and B.',
  ]) assert.equal(hint(sound), 0, sound);
  for (const refused of [
    'Find the time first, then divide the displacement by the time.',
    'Resolve each, then add 3.0 m to 4.0 m.',
    'Draw them, then add the vectors 3.0 m and 4.0 m.',
    'Draw them, then add the magnitudes of A and B head to tail.',
    'Read the scale, then add the mass to the load and place the arrows tip to tail.',
    'Read each, then subtract the initial velocity from the final velocity.',
    'Draw a scale diagram, then add the vectors head to tail and divide the length by the scale.',
  ]) assert.equal(hint(refused), 1, refused);
  assert.equal(hint('Choose axes, then add the vectors A and B.', CHEM), 1, 'Chemistry, as before');
});

test('list-members-key-in-body: a one-letter unit symbol is not an element\'s name on a Physics page', () => {
  const family = (yes, all) => all.map((unit) => `{{< multiplechoice\n  question="Is ${unit} a unit of force?"\n  answer="${yes.includes(unit) ? 'Yes' : 'No'}"\n>}}\nYes\nNo\n{{< /multiplechoice >}}\n`).join('\n');
  const page = (body, yes, all) => `${body}\n\n## Practice\n\n${family(yes, all)}`;
  assert.equal(run(listMembersKeyInBody, page('Force is measured in N or lb.', ['N', 'lb'], ['N', 'lb', 'W'])).length, 1);
  const spelled = page('Air is mostly nitrogen, and lb is a unit.', ['N', 'lb'], ['N', 'lb', 'W']);
  assert.deepEqual(run(listMembersKeyInBody, spelled), []);
  assert.equal(run(listMembersKeyInBody, spelled, CHEM).length, 1, 'Chemistry reads the element\'s name, as before');
});

test('stale-unwritten-clause finds the page in its own book', () => {
  const footer = (n) => `<small>Changes: Section ${n} is named in plain text, since that page is not yet written.</small>\n`;
  assert.equal(run(staleUnwrittenClause, footer('2.99')).length, 1);
  assert.deepEqual(run(staleUnwrittenClause, footer('21.1')), [], 'on disk in Chemistry only');
  assert.equal(sectionPageExists(CHEM, 21, 1), true);
});

test('chapter-link-elsewhere and topic-chapter-without-section name the page\'s own book\'s chapters', () => {
  const titles = chapterTitlesFor(PHYS, CHAPTERS);
  assert.equal(chapterNamed('vectors', titles), 2);
  assert.equal(chapterNamed('gravitation', titles), 13);
  assert.equal(chapterNamed('Newton’s laws of motion', titles), 5);
  assert.equal(chapterNamed('energy', titles), null, 'two chapters alike');
  const link = (n) => `(/physical-sciences/physics-1/${n}/01-x/)`;
  const wrong = run(chapterLinkElsewhere, `See the chapter on gravitation, [Section 14.1 X]${link('14-fluid-mechanics')}.\n`, PHYS, { chapters: CHAPTERS });
  assert.equal(wrong.length, 1);
  assert.match(wrong[0].message, /names chapter 13 \(Gravitation\).*chapter 14 \(Fluid Mechanics\)/);
  assert.deepEqual(run(chapterLinkElsewhere, `See the chapter on gravitation, [Section 13.1 X]${link('13-gravitation')}.\n`, PHYS, { chapters: CHAPTERS }), []);
  assert.deepEqual(run(chapterLinkElsewhere, `See the chapter on motion, [Section 3.1 X]${link('03-motion-along-a-straight-line')}.\n`, PHYS, { chapters: CHAPTERS }), [], 'the landed title shares the word');
  assert.deepEqual(run(chapterLinkElsewhere, `See the chapter on motion along a line, [Section 3.1 X]${link('03-motion-along-a-straight-line')}.\n`, PHYS, { chapters: CHAPTERS.filter(({ number }) => number !== 3) }), [], 'the landed chapter has no landing yet');

  const bare = run(topicChapterWithoutSection, 'You will meet it again in the gravitation chapter.\n', PHYS, { chapters: CHAPTERS });
  assert.equal(bare.length, 1);
  assert.match(bare[0].message, /names chapter 13, Gravitation/);
  const unwritten = run(topicChapterWithoutSection, 'You will meet it again in the thermodynamics chapter.\n', PHYS, { chapters: CHAPTERS });
  assert.equal(unwritten.length, 1);
  assert.doesNotMatch(unwritten[0].message, /names chapter/, 'not Chemistry\'s chapter 16');
  assert.deepEqual(run(topicChapterWithoutSection, 'You will meet it again in the gravitation chapter, Section 13.1 X.\n', PHYS, { chapters: CHAPTERS }), []);
});

test('body-link-appendix-row-key reads the page\'s own lookup appendices, short names included', () => {
  const rows = '| Body | Mass (kg) |\n|---|---|\n| Sun | $1.99 \\times 10^{30}$ |\n| Moon | $7.35 \\times 10^{22}$ |\n';
  const contentRoot = tree({
    'appendices/d-astronomical-data.md': `---\ntitle: D\nlookup: true\n---\n\n${rows}`,
    'appendices/e-mathematical-formulas.md': `---\ntitle: E\n---\n\n${rows}`,
  });
  const link = (slug) => `Data are in [Appendix ${slug[0].toUpperCase()}](/physical-sciences/physics-1/appendices/${slug}/).`;
  const moon = fillin('Find the mass of the Moon from its orbit. Enter the mass in kilograms.', { answer: '7.35\\times10^{22}', form: 'sig-figs:3' });
  const sun = fillin('Find the mass of the Sun from Earth’s orbit. Enter the mass in kilograms.', { answer: '2.0\\times10^{30}' });
  const page = (body, item, changes = 'none') => `${body}\n\n## Practice\n\n${item}\n<small>Adapted. Changes: ${changes}.</small>\n`;
  const read = (text) => run(bodyLinkAppendixRowKey, text, PHYS, { contentRoot });
  const D = link('d-astronomical-data');
  assert.equal(read(page(D, moon)).length, 1);
  assert.match(read(page(D, moon))[0].message, /quantity or body/);
  assert.equal(read(page(D, sun)).length, 1);
  assert.deepEqual(read(page(D, moon, 'Appendix D, which the body links, prints in its Moon row the answer to the exercise on the Moon’s mass')), []);
  assert.deepEqual(read(page(link('e-mathematical-formulas'), moon)), [], 'not lookup: true');
  assert.deepEqual(read(page(D, fillin('Find the mass of the crate. Enter the mass in kilograms.', { answer: '7.35\\times10^{22}', form: 'sig-figs:3' }))), [], 'no row named');
});

test('display-sign: a Physics display prints the sign the book prints; a zero prints none', () => {
  const item = (question, answer, display) => fillin(question, { answer, display });
  assert.equal(run(displaySign, item('What is $\\Delta x$? Enter it in meters.', '0', '$+0\\ \\text{m}$')).length, 1);
  for (const [question, answer, display] of [
    ['Enter the potential energy in joules.', '24', '$24\\ \\text{J}$'],
    ['What is $\\Delta x$?', '3.0', '$3.0\\ \\text{m}$'],
    ['Enter the $x$-component of the velocity in meters per second.', '3.0', '$+3.0\\ \\text{m/s}$'],
    ['Enter the $x$-component of the velocity in meters per second.', '-3.0', '$-3.0\\ \\text{m/s}$'],
    ['What is $\\Delta x$?', '0', '$0\\ \\text{m}$'],
  ]) assert.deepEqual(run(displaySign, item(question, answer, display)), [], `${question} ${display}`);
  assert.equal(run(displaySign, item('What is $\\Delta x$?', '3.0', '$3.0\\ \\text{m}$'), CHEM).length, 1, 'Chemistry, as before');
});

test('dead-link-undisclosed reads the page\'s own register and names its own command', () => {
  const row = { url: 'https://openstax.org/l/21compveccalc', kind: 'dead', status: 404, checked: '2026-12-23', pages: [PHYS] };
  const page = (clause) => `Try this [calculator](https://openstax.org/l/21compveccalc).\n\n<small>Adapted. Changes: ${clause}.</small>\n`;
  const hits = run(deadLinkUndisclosed, page('none'), PHYS, { rows: [row] });
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /data\/verification\/external-links-physics-1\.json/);
  assert.deepEqual(run(deadLinkUndisclosed, page('on December 23, 2026 openstax.org/l/21compveccalc answered 404, and the link is kept'), PHYS, { rows: [row] }), []);
  const stale = run(deadLinkUndisclosed, 'No link.\n', PHYS, { rows: [row] });
  assert.match(stale[0].message, /check-external-links\.mjs content\/physical-sciences\/physics-1 --register data\/verification\/external-links-physics-1\.json/);
  assert.deepEqual(registerRowsOnDisk({ externalLinksRegister: 'data/verification/no-such-register.json' }), [], 'a register not written is empty');
  assert.ok(!registerRowsOnDisk(BOOK).some((entry) => registerRowsOnDisk().includes(entry)), 'the two registers are two files');
  assert.deepEqual(run(deadLinkUndisclosed, page('none'), CHEM, { rows: [row] }), [], 'another book\'s page');
});

test('webp-footer-clause reads a Physics section page, and counts no redrawn graph', () => {
  const footer = '<small>Adapted. Changes: the alts rewritten.</small>\n';
  assert.equal(run(webpFooterClause, `${MEDIA}\n${AP}\n${footer}`).length, 1);
  assert.match(run(webpFooterClause, `${MEDIA}\n${AP}\n${footer}`)[0].message, /has 1 mediafigure /);
  assert.deepEqual(run(webpFooterClause, `${AP}\n${footer}`), []);
  assert.deepEqual(run(webpFooterClause, `${MEDIA}\n<small>Changes: the figure re-encoded as WebP.</small>\n`), []);
});

test('corrected-key-note-template takes the book\'s appendices and its significant-figures section', () => {
  const note = (cause) => run(correctedKeyNoteTemplate, `*Source note:* the answer graded here is not the one the source prints; ${cause}\n`);
  const rounding = 'the source’s printed answer is not rounded by the significant-figure rules of';
  for (const sound of [
    'the source’s value does not follow from the stem’s data.',
    'the source’s value does not follow from the stem’s and [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/)’s data.',
    `${rounding} [Section 1.6 Significant Figures](/physical-sciences/physics-1/01-units-and-measurement/06-significant-figures/).`,
    `${rounding} Section 1.6 Significant Figures.`,
  ]) assert.deepEqual(note(sound), [], sound);
  for (const refused of [
    'the source slipped.',
    'the source’s value does not follow from [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/)’s data.',
    'the source’s value does not follow from [Appendix K](/physical-sciences/physics-1/appendices/k-x/)’s data.',
    `${rounding} [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/).`,
  ]) assert.equal(note(refused).length, 1, refused);
  assert.match(note('the source slipped.')[0].message, /Section 1\.6 Significant Figures/);
});

test('corrected-key-note-template: on Physics the note never says the sign or the direction is the fault', () => {
  const opening = '*Source note:* the answer graded here is not the one the source prints';
  const note = (rest, file = PHYS) => run(correctedKeyNoteTemplate, `${opening}${rest}\n`, file);
  for (const sound of [
    ' for the displacement; the source’s value does not follow from the stem’s data.',
    ' for the direction angle; the source’s value does not follow from the stem’s data.',
    ' for the $x$-component; the source’s value does not follow from the figure’s data.',
    '.',
  ]) assert.deepEqual(note(sound), [], sound);
  for (const refused of [
    ' for the displacement; the source’s value does not follow from the stem’s data. The source’s sign is wrong.',
    ' for the velocity. The source gives the opposite direction.',
    ' for the displacement. The source’s components are reversed.',
    '. Its direction should be west of north.',
  ]) {
    assert.equal(note(refused).length, 1, refused);
    assert.match(note(refused)[0].message, /hands over the answer/);
  }
  // Chemistry's notes are not read for the words: "the direction of the shift" is chemistry.
  assert.deepEqual(note('. The source gives the opposite direction of shift.', CHEM), []);
});

test('description-ending names the page\'s own source and section', () => {
  const page = (ending) => `---\ntitle: "2.1 Scalars and Vectors"\ndescription: "What a vector is ${ending}"\n---\n\nBody.\n`;
  assert.deepEqual(run(descriptionEnding, page('— adapted from OpenStax University Physics Volume 1, Section 2.1.')), []);
  assert.equal(run(descriptionEnding, page('— adapted from OpenStax University Physics Volume 1, Section 2.2.')).length, 1);
  assert.equal(run(descriptionEnding, page('— adapted from OpenStax Chemistry 2e, Section 2.1.')).length, 1);
  assert.deepEqual(run(descriptionEnding, page('.'), 'content/physical-sciences/physics-1/02-vectors/_index.md'), []);
});

test('first-figure-not-eager reads Physics sections and landings', () => {
  const eager = MEDIA.replace('kind=', 'eager="true" kind=');
  assert.equal(run(firstFigureNotEager, MEDIA).length, 1);
  assert.equal(run(firstFigureNotEager, MEDIA, 'content/physical-sciences/physics-1/02-vectors/_index.md').length, 1);
  assert.deepEqual(run(firstFigureNotEager, `${eager}\n${MEDIA}`), []);
  assert.equal(run(firstFigureNotEager, `${eager}\n${eager}`).length, 1);
  assert.deepEqual(run(firstFigureNotEager, `${AP}\n${eager}`), [], 'the first raster after a redrawn graph');
  assert.deepEqual(run(firstFigureNotEager, MEDIA, 'content/physical-sciences/physics-1/_index.md'), [], 'the cover');
});
