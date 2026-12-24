import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BOOK_PROFILES, PHYSICAL_SCIENCES_BOOKS, appendixLetterClass, bookAppendixUrl, bookContentPath, bookProfileOf, bookUrlRoot,
  chaptersOfBook, descriptionEnding, isChapterLanding, linkedBookFile, sectionOfPage, sectionsOfBook, subjectOf,
} from './books.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md';
const PHYSICS = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';

test('a page is read to its book, and only a physical-sciences book has a profile', () => {
  assert.equal(bookProfileOf(CHEMISTRY).subject, 'chemistry');
  assert.equal(bookProfileOf(PHYSICS).subject, 'physics');
  assert.equal(bookProfileOf(path.join(root, PHYSICS)).key, 'physical-sciences/physics-1', 'an absolute path too');
  assert.equal(bookProfileOf('content/math/calculus-volume-1/02-limits/01-a-preview-of-calculus.md'), null);
  assert.equal(bookProfileOf('content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md'), null);
  assert.equal(bookProfileOf('content/physical-sciences/_index.md'), null, 'the shelf landing is in no book');
  assert.equal(bookProfileOf(''), null);
  assert.equal(subjectOf(PHYSICS), 'physics');
  assert.equal(subjectOf('fragment.md'), '');
});

test('every profile agrees with the source lock', () => {
  const lock = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-lock.json'), 'utf8'));
  const bundles = lock.bundles ?? lock;
  for (const key of PHYSICAL_SCIENCES_BOOKS) {
    const book = BOOK_PROFILES[key];
    const bundle = bundles[book.bundle];
    assert.ok(bundle, `${key}: the lock has the bundle ${book.bundle}`);
    assert.equal(bundle.sourceDir, book.bundleDir, `${key}: bundleDir`);
    assert.equal(bundle.books[book.lockBook]?.contentPath, bookContentPath(book), `${key}: contentPath`);
  }
});

test('the paths, letters, and endings a gate builds from a profile', () => {
  const chemistry = BOOK_PROFILES['physical-sciences/chemistry'];
  const physics = BOOK_PROFILES['physical-sciences/physics-1'];
  assert.equal(bookUrlRoot(physics), '/physical-sciences/physics-1/');
  assert.equal(bookAppendixUrl(chemistry), '/physical-sciences/chemistry/appendices/');
  assert.equal(appendixLetterClass(chemistry), 'A-M');
  assert.equal(appendixLetterClass(chemistry, { lookup: true, lower: true }), 'c-m');
  assert.equal(appendixLetterClass(physics), 'A-G');
  assert.equal(appendixLetterClass(physics, { lookup: true }), 'A-DG', 'a gap in the lookup letters is kept: E and F are not lookup tables');
  assert.deepEqual([...physics.lookupLetters], ['A', 'B', 'C', 'D', 'G'], 'E is formulas and F the periodic table: neither page has the row filter');
  assert.equal(descriptionEnding(chemistry, '9.4'), '— adapted from OpenStax Chemistry 2e, Section 9.4.');
  assert.equal(descriptionEnding(physics, '2.1'), '— adapted from OpenStax University Physics Volume 1, Section 2.1.');
  assert.equal(chemistry.externalLinksRegister, 'data/verification/external-links.json');
  assert.notEqual(physics.externalLinksRegister, chemistry.externalLinksRegister, 'one register per book: the writer replaces the file whole');
  assert.equal(sectionOfPage(PHYSICS), '2.1');
  assert.equal(sectionOfPage(CHEMISTRY), '9.4');
  assert.equal(sectionOfPage('content/physical-sciences/physics-1/02-vectors/_index.md'), null);
  assert.equal(sectionOfPage('content/math/calculus-volume-1/02-limits/01-a-preview-of-calculus.md'), null, 'not one of these books');
  assert.equal(isChapterLanding('content/physical-sciences/physics-1/02-vectors/_index.md'), true);
  assert.equal(isChapterLanding(PHYSICS), false);
});

test('a key at other figures than the source\'s is the footer\'s in Physics 1 and a per-item correction in Chemistry', () => {
  assert.equal(BOOK_PROFILES['physical-sciences/physics-1'].figureDifferences, 'footer');
  assert.equal(BOOK_PROFILES['physical-sciences/chemistry'].figureDifferences, 'correction');
});

test('the sections, chapters, and linked files of a book are read from its own tree', () => {
  const physics = BOOK_PROFILES['physical-sciences/physics-1'];
  const tree = mkdtempSync(path.join(tmpdir(), 'books-'));
  mkdirSync(path.join(tree, '02-vectors'));
  mkdirSync(path.join(tree, 'appendices'));
  writeFileSync(path.join(tree, '02-vectors', '_index.md'), '---\ntitle: Vectors\n---\n');
  writeFileSync(path.join(tree, '02-vectors', '01-scalars-and-vectors.md'), '---\ntitle: "Scalars and Vectors"\n---\n\nBody.\n');
  writeFileSync(path.join(tree, 'appendices', 'a-units.md'), '---\ntitle: Units\n---\n');
  const sections = sectionsOfBook(physics, tree);
  assert.deepEqual([...sections.keys()], ['2.1']);
  assert.equal(sections.get('2.1').title, 'Scalars and Vectors');
  assert.equal(sections.get('2.1').url, '/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/');
  assert.deepEqual(chaptersOfBook(physics, tree), [{ number: 2, slug: '02-vectors', title: 'Vectors' }]);
  assert.equal(linkedBookFile('/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/', physics, tree), path.join(tree, '02-vectors', '01-scalars-and-vectors.md'));
  assert.equal(linkedBookFile('/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/#practice', physics, tree), path.join(tree, '02-vectors', '01-scalars-and-vectors.md'), 'a fragment is dropped');
  assert.equal(linkedBookFile('/physical-sciences/physics-1/02-vectors/', physics, tree), path.join(tree, '02-vectors', '_index.md'), 'a chapter landing');
  assert.equal(linkedBookFile('/physical-sciences/physics-1/appendices/a-units/', physics, tree), path.join(tree, 'appendices', 'a-units.md'));
  assert.equal(linkedBookFile('/physical-sciences/physics-1/03-motion/01-position/', physics, tree), null, 'a page not written');
  assert.equal(linkedBookFile('/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases/', physics, tree), null, 'a link into another book is not this book\'s file');
  assert.equal(linkedBookFile('/physical-sciences/physics-1/', physics, tree), null);
});

test('Chemistry\'s sections are the pages on disk', () => {
  const sections = sectionsOfBook(BOOK_PROFILES['physical-sciences/chemistry']);
  assert.equal(sections.get('5.1')?.title, 'Energy Basics');
  assert.equal(sections.get('5.1')?.url, '/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/');
});
