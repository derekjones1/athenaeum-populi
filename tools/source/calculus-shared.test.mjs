/**
 * Run with:  node --test tools/source/calculus-shared.test.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkShared, deriveDecisions, derivePage, originPath, sharedPairs } from './calculus-shared.mjs';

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
    ['As in the last section (/math/calculus-volume-1/05-integration/01-approximating-areas/).', 'calculus-volume-1'],
    ['Chapter 5 defined the integral.', 'Chapter 5'],
  ]) {
    const page = ORIGIN.replace('{{< fillin', `${line}\n\n{{< fillin`);
    assert.throws(() => derivePage(page, FROM, TO), new RegExp(`line 10: "${found}"`), line);
  }
  // A number that is no reference passes: an exercise's own figures, a decimal.
  derivePage(ORIGIN.replace('answer="15"', 'answer="15" hint="Add 5.1 and 9.9."'), FROM, TO);
});

test('a folded description may break between any two words of "Calculus Volume V, Section N.M"', () => {
  for (const [folded, expected] of [
    ['OpenStax Calculus Volume 1, Section\n  5.1.', 'OpenStax Calculus Volume 2, Section\n  1.1.'],
    ['OpenStax Calculus\n  Volume 1, Section 5.1.', 'OpenStax Calculus\n  Volume 2, Section 1.1.'],
    ['OpenStax Calculus Volume\n  1, Section 5.1.', 'OpenStax Calculus Volume\n  2, Section 1.1.'],
  ]) {
    const derived = derivePage(ORIGIN.replace('OpenStax Calculus Volume 1,\n  Section 5.1.', folded), FROM, TO);
    assert.ok(derived.includes(expected), folded);
  }
});

test('a link into a shared chapter goes to the derived volume, and one into a chapter only the origin holds stays', () => {
  const withLinks = (text) => ORIGIN.replace('{{< fillin', `${text}\n\n{{< fillin`);
  const shared = derivePage(withLinks('As in [the last section](/math/calculus-volume-1/05-integration/01-approximating-areas/) and [Arc Length](/math/calculus-volume-1/06-applications-of-integration/04-arc-length-of-a-curve-and-surface-area/).'), FROM, TO);
  assert.ok(shared.includes('[the last section](/math/calculus-volume-2/01-integration/01-approximating-areas/) and [Arc Length](/math/calculus-volume-2/02-applications-of-integration/04-arc-length-of-a-curve-and-surface-area/)'));
  const kept = 'by the extreme value theorem (see [Maxima and Minima](/math/calculus-volume-1/04-applications-of-derivatives/03-maxima-and-minima/))';
  assert.ok(derivePage(withLinks(kept), FROM, TO).includes(kept), 'Volume 2 has no Chapter 4 of Volume 1: the cross-book link stays');
  // The same link from Volume 2 to Volume 3: only Chapter 7 is shared.
  const from2 = ORIGIN.replaceAll('Volume 1', 'Volume 2').replaceAll('volume-1', 'volume-2').replaceAll('5.1', '7.1').replace('5-1-', '7-1-');
  const third = derivePage(from2.replace('{{< fillin', '[a](/math/calculus-volume-2/07-parametric/01-x/) [b](/math/calculus-volume-2/03-techniques/01-x/)\n\n{{< fillin'), { volume: 2, section: '7.1' }, { volume: 3, section: '1.1' });
  assert.ok(third.includes('[a](/math/calculus-volume-3/01-parametric/01-x/) [b](/math/calculus-volume-2/03-techniques/01-x/)'));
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

test('a defect of the origin\'s numbering alone has no twin', () => {
  const decisions = { sourceDefectDecisions: [
    { localPath: 'a.md', moduleId: 'm53653', errataEntry: 4441 },
    { localPath: 'a.md', moduleId: 'm53653', errataEntry: 4444 },
  ] };
  assert.deepEqual(deriveDecisions(decisions, 'a.md', 'b.md').sourceDefectDecisions, [{ localPath: 'b.md', moduleId: 'm53653', errataEntry: 4444 }]);
});

test('a derived page\'s path reads as its origin\'s, and no other path moves', () => {
  assert.equal(originPath('content/math/calculus-volume-2/02-applications-of-integration/05-physical-applications.md'),
    'content/math/calculus-volume-1/06-applications-of-integration/05-physical-applications.md');
  assert.equal(originPath('content/math/calculus-volume-2/01-integration/01-approximating-areas.md'),
    'content/math/calculus-volume-1/05-integration/01-approximating-areas.md');
  for (const own of [
    'content/math/calculus-volume-2/03-techniques-of-integration/01-integration-by-parts.md',
    'content/math/calculus-volume-1/06-applications-of-integration/05-physical-applications.md',
    'content/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane.md',
    'content/science/chemistry/02-atoms/01-early-ideas.md',
  ]) assert.equal(originPath(own), own);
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
  assert.ok(sharedPairs(map).length >= 16, 'Chapters 1 and 2 of Volume 2 are derived pages');
});
