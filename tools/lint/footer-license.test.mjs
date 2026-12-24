import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { footerLicense, licensesOf, printedLicense } from './footer-license.mjs';
import { lintHugo } from './lints.mjs';

const lock = JSON.parse(readFileSync(new URL('../../data/openstax/source-lock.json', import.meta.url), 'utf8'));
const URL_NC_SA = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const page = (license) => `Text.\n\n---\n\n<small>This section is adapted from [A Book, Section 1.1](https://openstax.org/books/a-book/pages/1-1) by An Author and OpenStax, © OpenStax, licensed under ${license}. Access the original for free at [openstax.org](https://openstax.org/details/books/a-book). Changes: exercises adapted into interactive items with hints.</small>\n`;
const SOUND = `[CC BY-NC-SA 4.0](${URL_NC_SA})`;
const hits = (src, file) => lintHugo(src, file).errors.filter((error) => /this page's book is licensed under/.test(error));

test('the lock gives every pinned book a license, printed as a footer prints it', () => {
  assert.equal(printedLicense('CC-BY-NC-SA-4.0'), 'CC BY-NC-SA 4.0');
  assert.equal(printedLicense('CC-BY-4.0'), 'CC BY 4.0');
  const books = Object.values(lock.bundles).flatMap((bundle) => Object.values(bundle.books));
  const licenses = licensesOf(lock);
  assert.equal(licenses.size, books.length);
  for (const [book, license] of licenses) {
    assert.match(book, /^[a-z-]+\/[a-z0-9-]+$/);
    assert.match(license.name, /^CC BY/);
    assert.match(license.url, /^https:\/\/creativecommons\.org\/licenses\//);
  }
});

test('every page type of every pinned book is held to its book\'s license', () => {
  for (const book of licensesOf(lock).keys()) {
    for (const file of ['01-a-chapter/01-a-section.md', '01-a-chapter/_index.md', 'knowledge-check-01-03.md', '01-a-chapter/chapter-review.md', 'appendices/a-units.md']) {
      const at = `content/${book}/${file}`;
      assert.equal(hits(page(SOUND), at).length, 0, at);
      assert.equal(hits(page('[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)'), at).length, 1, at);
    }
  }
});

test('the name and the address are each read; a wrapped name is sound; other pages are not read', () => {
  const at = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
  assert.equal(footerLicense(page(`[CC BY 4.0](${URL_NC_SA})`), at).length, 1, 'the name alone is wrong');
  assert.equal(footerLicense(page('[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by/4.0/)'), at).length, 1, 'the address alone is wrong');
  assert.equal(footerLicense(page(`[CC BY-NC-SA\n4.0](${URL_NC_SA})`), at).length, 0);
  // A credit in the Changes clause may link another license; the page's own comes first.
  assert.equal(footerLicense(page(`${SOUND}. A photograph is under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)`), at).length, 0);
  assert.equal(footerLicense(page('[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)'), 'content/about.md').length, 0);
  // The lock decides, not a constant: a book pinned under CC BY 4.0 is held to that.
  const other = new Map([['physical-sciences/physics-1', { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' }]]);
  assert.equal(footerLicense(page(SOUND), at, other).length, 1);
});
