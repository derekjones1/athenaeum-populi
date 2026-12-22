/**
 * Run with:  node --test tools/source/calculus-shared.test.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkShared, deriveDecisions, derivePage, sharedPairs } from './calculus-shared.mjs';

const repo = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

const ORIGIN = [
  '---',
  'title: Approximating Areas',
  'description: >-',
  '  Sigma notation and Riemann sums — adapted from OpenStax Calculus Volume 1,',
  '  Section 5.1.',
  'source_section: "5.1"',
  'weight: 1',
  '---',
  '',
  '{{< fillin question="Find $\\sum_{i=1}^{5} i$." answer="15" >}}',
  '',
  '<small>This section is adapted from [Calculus Volume 1, Section 5.1: Approximating Areas](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax. Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: none.</small>',
  '',
].join('\n');
const FROM = { volume: 1, section: '5.1' };
const TO = { volume: 2, section: '1.1' };

test('a derived page names its own volume and section in the description, source_section, and footer, and nothing else moves', () => {
  const derived = derivePage(ORIGIN, FROM, TO);
  assert.match(derived, /adapted from OpenStax Calculus Volume 2,\n {2}Section 1\.1\.\nsource_section: "1\.1"\n/);
  assert.match(derived, /\[Calculus Volume 2, Section 1\.1: Approximating Areas\]\(https:\/\/openstax\.org\/books\/calculus-volume-2\/pages\/1-1-approximating-areas\)/);
  assert.match(derived, /\(https:\/\/openstax\.org\/details\/books\/calculus-volume-2\)/);
  const changed = ORIGIN.split('\n').filter((line, index) => line !== derived.split('\n')[index]);
  assert.equal(changed.length, 4, 'two description lines, source_section, and the footer');
  assert.ok(derived.includes('{{< fillin question="Find $\\sum_{i=1}^{5} i$." answer="15" >}}'), 'an exercise keeps its text, so its ledger hash');
});

test('a reference the derivation cannot renumber stops it, naming the line', () => {
  for (const [line, found] of [
    ['Recall the arc length formula from Section 2.4.', 'Section 2'],
    ['See Example 6.51.', 'Example 6.51'],
    ['As in [the last section](/math/calculus-volume-1/05-integration/01-approximating-areas/).', 'calculus-volume-1'],
    ['Chapter 5 defined the integral.', 'Chapter 5'],
  ]) {
    const page = ORIGIN.replace('{{< fillin', `${line}\n\n{{< fillin`);
    assert.throws(() => derivePage(page, FROM, TO), new RegExp(`line 10: "${found}"`), line);
  }
  // A number that is no reference passes: an exercise's own figures, a decimal.
  derivePage(ORIGIN.replace('answer="15"', 'answer="15" hint="Add 5.1 and 9.9."'), FROM, TO);
});

test('a page that lacks one of the three places, or is asked to change its place in the chapter, is refused', () => {
  assert.throws(() => derivePage(ORIGIN.replace('source_section: "5.1"\n', ''), FROM, TO), /source_section: expected 1, found 0/);
  assert.throws(() => derivePage(ORIGIN.replace('pages/5-1-', 'pages/5-2-'), FROM, TO), /link to the section: expected 1, found 0/);
  assert.throws(() => derivePage(ORIGIN, FROM, { volume: 2, section: '1.2' }), /keeps its place in the chapter/);
  // Section 5.1 is not Section 5.10.
  assert.throws(() => derivePage(ORIGIN.replaceAll('Section 5.1', 'Section 5.10'), FROM, TO), /expected 2, found 0/);
});

test('each decision of the origin has a twin on the derived page', () => {
  const decisions = {
    metadataDecisions: [],
    sourceDefectDecisions: [
      { localPath: 'a.md', moduleId: 'm1', errataEntry: 7 },
      { localPath: 'other.md', moduleId: 'm2', errataEntry: 8 },
    ],
  };
  assert.deepEqual(deriveDecisions(decisions, 'a.md', 'b.md'), {
    metadataDecisions: [],
    upstreamDriftDecisions: [],
    sourceDefectDecisions: [{ localPath: 'b.md', moduleId: 'm1', errataEntry: 7 }],
  });
});

test('the pairs are read from the map: one module on two calculus books, the lower volume the origin', () => {
  const entry = (book, sourceSection, moduleId, bundle = 'calculus-bundle') => ({ book, sourceSection, moduleId, bundle, localPath: `${book}/${sourceSection}.md` });
  const pairs = sharedPairs({ sections: [
    entry('calculus-volume-2', '1.1', 'm53624'),
    entry('calculus-volume-1', '5.1', 'm53624'),
    entry('calculus-volume-1', '2.1', 'm53485'),
    entry('precalculus', '1.1', 'm53624', 'college-algebra-bundle'),
  ] });
  assert.deepEqual(pairs.map(({ origin, derived }) => [origin.localPath, derived.localPath]), [['calculus-volume-1/5.1.md', 'calculus-volume-2/1.1.md']]);
});

test('every derived page in the tree equals the derivation of its origin, and Volume 2 has begun', () => {
  assert.deepEqual(checkShared(), []);
  const map = JSON.parse(readFileSync(repo('data/openstax/source-map.json'), 'utf8'));
  assert.ok(sharedPairs(map).length >= 2, 'Sections 1.1 and 1.2 of Volume 2 are derived pages');
});
