import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import {
  collectionModuleIds,
  formatBookSummaryLine,
  formatTriesCoverage,
  loadSourceLock,
  normalizeSemanticText,
  normalizeText,
  matchHeadings,
  parseCollectionXml,
  parseLocalSection,
  parseModuleXml,
  parseXml,
  phraseCoverage,
  verifyCommittedSourceMap,
} from '../lib/openstax-source.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const biologySourceDir = path.join(repositoryRoot, 'sources/openstax/osbooks-biology-bundle');

test('XML parser preserves namespaces, mixed content, and entities', () => {
  const document = parseXml('<x:root a="1 &amp; 2">before<x:item>3</x:item>after</x:root>');
  const root = document.children[0];
  assert.equal(root.name, 'x:root');
  assert.equal(root.attributes.a, '1 & 2');
  assert.equal(root.children[0], 'before');
  assert.equal(root.children[1].name, 'x:item');
  assert.equal(root.children[2], 'after');
  assert.throws(() => parseXml('<root><item></root>'), /mismatched XML closing tag/);
});

test('collection mapping treats only the first chapter module as the introduction', () => {
  const collection = parseCollectionXml(`
    <col:collection xmlns:col="urn:col" xmlns:md="urn:md">
      <metadata><md:title>Example 2e</md:title><md:slug>example-2e</md:slug><md:uuid>u1</md:uuid></metadata>
      <col:content>
        <col:subcollection>
          <md:title>Chapter One</md:title>
          <col:content>
            <col:module document="intro"/>
            <col:module document="section-1"/>
            <col:module document="section-2"/>
          </col:content>
        </col:subcollection>
      </col:content>
    </col:collection>
  `);
  assert.deepEqual(collection.chapters[0].sectionModuleIds, ['section-1', 'section-2']);
  assert.equal(collection.chapters[0].introModuleId, 'intro');
  assert.equal(collection.chapters[0].unit, null, 'a flat collection has no unit nesting');
  assert.deepEqual(collection.frontMatterModuleIds, []);
  assert.deepEqual(collection.backMatterModuleIds, []);
});

test('collection mapping flattens unit -> chapter -> module nesting on the fixture', () => {
  const xml = readFileSync(
    path.join(repositoryRoot, 'tools/fixtures/openstax/biology-2e-nested.collection.xml'),
    'utf8',
  );
  const collection = parseCollectionXml(xml);
  assert.equal(collection.slug, 'biology-2e-nested-fixture');
  assert.deepEqual(collection.frontMatterModuleIds, ['m-preface']);
  assert.deepEqual(collection.backMatterModuleIds, ['m-appendix']);
  assert.equal(collection.chapters.length, 4);

  assert.deepEqual(collection.chapters.map((chapter) => chapter.chapter), [1, 2, 3, 4]);
  assert.deepEqual(collection.chapters.map((chapter) => chapter.title), [
    'Chapter One', 'Chapter Two', 'Chapter Three', 'Chapter Four',
  ]);
  assert.deepEqual(collection.chapters.map((chapter) => chapter.unit), [
    { index: 1, title: 'Unit One' },
    { index: 1, title: 'Unit One' },
    { index: 2, title: 'Unit Two' },
    { index: 2, title: 'Unit Two' },
  ]);
  assert.deepEqual(collection.chapters[0].moduleIds, ['m-1-0', 'm-1-1', 'm-1-2']);
  assert.equal(collection.chapters[0].introModuleId, 'm-1-0');
  assert.deepEqual(collection.chapters[0].sectionModuleIds, ['m-1-1', 'm-1-2']);
  assert.deepEqual(collection.chapters[2].moduleIds, ['m-3-0', 'm-3-1']);
  assert.deepEqual(collection.chapters[2].sectionModuleIds, ['m-3-1']);
  assert.deepEqual(collection.chapters[3].sectionModuleIds, ['m-4-1', 'm-4-2', 'm-4-3']);
});

// Under strict mode an absent checkout fails the test instead of skipping it.
test('collection mapping flattens unit -> chapter -> module nesting on the real Biology 2e checkout', { skip: !existsSync(biologySourceDir) && !process.env.ATHENAEUM_REQUIRE_SOURCES && 'run npm run source:fetch -- --bundle biology-bundle first' }, () => {
  const xml = readFileSync(
    path.join(biologySourceDir, 'collections/biology-2e.collection.xml'),
    'utf8',
  );
  const collection = parseCollectionXml(xml);
  assert.equal(collection.chapters.length, 47);
  const upstreamSections = collection.chapters.reduce((sum, chapter) => sum + chapter.sectionModuleIds.length, 0);
  assert.equal(upstreamSections, 208);
  assert.ok(collection.chapters.every((chapter) => chapter.unit && Number.isInteger(chapter.unit.index) && chapter.unit.title));
  assert.deepEqual(collection.frontMatterModuleIds, ['m66425']);
  assert.deepEqual(collection.backMatterModuleIds, ['m66719', 'm66716', 'm66717']);
});

test('CNXML extraction keeps math signs and excludes chapter review material', () => {
  const module = parseModuleXml(`
    <document xmlns="urn:cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML">
      <title>Signed Fractions</title>
      <metadata xmlns:md="urn:md">
        <md:content-id>m1</md:content-id>
        <md:uuid>u1</md:uuid>
        <md:abstract><list><item>Solve an inequality</item></list></md:abstract>
      </metadata>
      <content>
        <section id="core"><title>Solve</title>
          <note id="try-1" class="try"><exercise><problem><para>
            Solve <m:math><m:mfrac><m:mn>2</m:mn><m:mn>3</m:mn></m:mfrac><m:mi>x</m:mi><m:mo>−</m:mo><m:mn>1</m:mn></m:math>.
          </para></problem><solution><para><m:math><m:mi>x</m:mi><m:mo>&gt;</m:mo><m:mn>1</m:mn></m:math></para></solution></exercise></note>
        </section>
        <section><title>Chapter 1 Review Exercises</title><note class="try"><exercise><problem><para>Omitted review</para></problem></exercise></note></section>
        <section><title>Chapter 1 Practice Test</title><para>Omitted test</para></section>
      </content>
    </document>
  `);
  assert.deepEqual(module.coreHeadings, ['Solve']);
  assert.equal(module.tries.length, 1);
  assert.deepEqual(module.tries[0].problemMath, ['(2)/(3)x-1']);
  assert.deepEqual(module.tries[0].solutionMath, ['x>1']);
});

test('CNXML extraction reads Microbiology objectives from a learning-objectives section and excludes its end matter', () => {
  // Microbiology's modules carry an empty <md:abstract/>; the objectives are
  // the first content section, and the end matter uses four exercise classes
  // the math bundles and Biology 2e never do. Before this shape was taught to
  // the parser every Microbiology section audited as objective-needs-review
  // (0 source objectives vs 3 local) and heading-needs-review ("Learning
  // Objectives", "Fill in the Blank", ... counted as missing core headings).
  const module = parseModuleXml(`
    <document xmlns="urn:cnxml">
      <title>What Our Ancestors Knew</title>
      <metadata xmlns:md="urn:md">
        <md:content-id>m58781</md:content-id>
        <md:abstract/>
        <md:uuid>u1</md:uuid>
      </metadata>
      <content>
        <section id="lo" class="learning-objectives"><title>Learning Objectives</title>
          <para>By the end of this section, you will be able to:</para>
          <list><item>Describe how our ancestors improved food</item><item>Describe key historical events</item></list>
        </section>
        <note class="microbiology clinical-focus"><title>Part 1</title><para>Cora has a headache.</para></note>
        <section id="a"><title>Fermented Foods and Beverages</title><para>People enjoyed beer.</para></section>
        <section id="b"><title>The Birth of Microbiology</title><para>Leeuwenhoek looked.</para></section>
        <section class="summary"><title>Key Concepts and Summary</title><para>Omitted</para></section>
        <section class="multiple-choice"><title>Multiple Choice</title><para>Omitted</para></section>
        <section class="fill-in-the-blank"><title>Fill in the Blank</title><para>Omitted</para></section>
        <section class="true-false"><title>True/False</title><para>Omitted</para></section>
        <section class="matching"><title>Matching</title><para>Omitted</para></section>
        <section class="short-answer"><title>Short Answer</title><para>Omitted</para></section>
        <section class="critical-thinking"><title>Critical Thinking</title><para>Omitted</para></section>
      </content>
    </document>
  `);
  assert.deepEqual(module.objectives, ['Describe how our ancestors improved food', 'Describe key historical events']);
  assert.deepEqual(module.coreHeadings, ['Fermented Foods and Beverages', 'The Birth of Microbiology']);
  assert.doesNotMatch(module.instructionalText, /Omitted|By the end of this section/);
});

test('semantic normalization distinguishes an upstream sign change', () => {
  const before = normalizeSemanticText(String.raw`$\tfrac{1}{15}z - \tfrac{3}{5}$`);
  const after = normalizeSemanticText(String.raw`$\tfrac{1}{15}z + \tfrac{3}{5}$`);
  assert.equal(before, '(1)/(15)z-(3)/(5)');
  assert.equal(after, '(1)/(15)z+(3)/(5)');
  assert.notEqual(before, after);
});

test('every mapped module id is collected for a collection-scoped sparse checkout', () => {
  const moduleIds = collectionModuleIds(`
    <col:collection xmlns:col="urn:col">
      <col:content>
        <col:module document="preface"/>
        <col:subcollection><col:content>
          <col:module document="intro"/>
          <col:module document="section-1"/>
          <col:module document="section-1"/>
        </col:content></col:subcollection>
      </col:content>
    </col:collection>
  `);
  assert.deepEqual(moduleIds, ['intro', 'preface', 'section-1']);
});

test('the source lock pins one upstream bundle per book', () => {
  const lock = loadSourceLock(repositoryRoot);
  assert.deepEqual(lock.bundleKeys, ['prealgebra-bundle', 'college-algebra-bundle', 'biology-bundle', 'microbiology', 'anatomy-physiology', 'chemistry-bundle', 'calculus-bundle', 'university-physics-bundle']);
  assert.deepEqual(
    [...lock.books.keys()].sort(),
    ['anatomy-physiology', 'biology', 'calculus-volume-1', 'calculus-volume-2', 'calculus-volume-3', 'chemistry', 'elementary-algebra', 'intermediate-algebra', 'microbiology', 'physics-1', 'precalculus', 'prealgebra'].sort(),
  );
  for (const [book, config] of lock.books) {
    assert.ok(lock.bundles[config.bundleKey], `${book} resolves to a declared bundle`);
    assert.match(config.authoredBaselineCommit, /^[0-9a-f]{40}$/, `${book} pins a baseline commit`);
    assert.match(config.contentPath, /^content\/[^/]/, `${book} pins a contentPath under content/`);
    assert.ok(!config.contentPath.endsWith('/'), `${book} contentPath has no trailing slash`);
  }
  assert.equal(lock.books.get('precalculus').bundleKey, 'college-algebra-bundle');
  assert.equal(lock.books.get('precalculus').authoringStatus, 'complete');
  assert.equal(lock.books.get('prealgebra').bundleKey, 'prealgebra-bundle');
  assert.equal(lock.books.get('prealgebra').authoringStatus, 'complete');
  assert.equal(lock.bundles['college-algebra-bundle'].moduleScope, 'mapped-collections');
  assert.equal(lock.books.get('biology').bundleKey, 'biology-bundle');
  assert.equal(lock.books.get('biology').authoringStatus, 'complete');
  assert.equal(lock.books.get('biology').contentPath, 'content/life-health-sciences/biology');
  assert.equal(lock.bundles['biology-bundle'].moduleScope, 'mapped-collections');
  // A single-book upstream repository (no `-bundle` suffix, one entry in
  // META-INF/books.xml): the whole modules tree is the book, so `bundle` scope.
  assert.equal(lock.books.get('microbiology').bundleKey, 'microbiology');
  assert.equal(lock.books.get('microbiology').authoringStatus, 'complete');
  assert.equal(lock.books.get('microbiology').contentPath, 'content/life-health-sciences/microbiology');
  assert.equal(lock.bundles.microbiology.moduleScope, 'bundle');
  // Anatomy and Physiology 2e: also a single-book repository
  // (`osbooks-anatomy-physiology`), pinned September 22, 2026; chapters 1–2
  // were authored the same day, chapter 1 as the pilot; the book is `complete`
  // from chapter 28, its last chapter, on November 2, 2026.
  assert.equal(lock.books.get('anatomy-physiology').bundleKey, 'anatomy-physiology');
  assert.equal(lock.books.get('anatomy-physiology').authoringStatus, 'complete');
  assert.equal(lock.books.get('anatomy-physiology').contentPath, 'content/life-health-sciences/anatomy-physiology');
  assert.equal(lock.bundles['anatomy-physiology'].moduleScope, 'bundle');
  // Chemistry 2e: the first book on the physical-sciences shelf, pinned
  // November 9, 2026. Its upstream repository also ships Chemistry: Atoms
  // First 2e, so the checkout is scoped to the Chemistry 2e collection.
  assert.equal(lock.books.get('chemistry').bundleKey, 'chemistry-bundle');
  assert.equal(lock.books.get('chemistry').contentPath, 'content/physical-sciences/chemistry');
  assert.equal(lock.books.get('chemistry').authoringStatus, 'complete');
  assert.equal(lock.bundles['chemistry-bundle'].moduleScope, 'mapped-collections');
  // Calculus Volume 1: pinned December 13, 2026. Its upstream repository also
  // ships Volumes 2 and 3, so the checkout is scoped to the Volume 1 collection.
  assert.equal(lock.books.get('calculus-volume-1').bundleKey, 'calculus-bundle');
  assert.equal(lock.books.get('calculus-volume-1').contentPath, 'content/math/calculus-volume-1');
  assert.equal(lock.books.get('calculus-volume-1').authoringStatus, 'complete');
  assert.equal(lock.bundles['calculus-bundle'].moduleScope, 'mapped-collections');
  // University Physics Volume 1, on the site as Physics 1: pinned December
  // 23, 2026. Its upstream repository also ships Volumes 2 and 3, so the
  // checkout is scoped to the Volume 1 collection.
  assert.equal(lock.books.get('physics-1').bundleKey, 'university-physics-bundle');
  assert.equal(lock.books.get('physics-1').sourceSlug, 'university-physics-volume-1');
  assert.equal(lock.books.get('physics-1').contentPath, 'content/physical-sciences/physics-1');
  assert.equal(lock.bundles['university-physics-bundle'].moduleScope, 'mapped-collections');
});

test('loadSourceLock rejects a book missing contentPath, naming the book', () => {
  const lock = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-lock.json'), 'utf8'));
  delete lock.bundles['biology-bundle'].books.biology.contentPath;
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'openstax-lock-'));
  try {
    mkdirSync(path.join(tempRoot, 'data/openstax'), { recursive: true });
    writeFileSync(path.join(tempRoot, 'data/openstax/source-lock.json'), JSON.stringify(lock));
    assert.throws(
      () => loadSourceLock(tempRoot),
      /biology-bundle\/biology is missing contentPath/,
    );
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('formatBookSummaryLine states an unmapped book visibly rather than silently', () => {
  const summary = {
    bundle: 'biology-bundle',
    authoringStatus: 'scaffolded',
    upstreamChapters: 47,
    upstreamSections: 208,
    localChapters: 0,
    mappedSections: 0,
  };
  assert.equal(
    formatBookSummaryLine('biology', summary),
    'biology: scaffolded — 0/47 chapters, 0/208 sections mapped',
  );
});

test('formatTriesCoverage reports n/a rather than 0/0 for a book with no note.try elements', () => {
  assert.equal(formatTriesCoverage(0, 0), 'n/a');
  assert.equal(formatTriesCoverage(3, 5), '3/5');
});

test('committed provenance maps all 1072 local sections exactly once', () => {
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.equal(result.expectedCount, 1072);
  assert.equal(result.actualCount, 1072);
  const counts = Object.groupBy(result.map.sections, (entry) => entry.book);
  assert.equal(counts.prealgebra.length, 60);
  assert.equal(counts['elementary-algebra'].length, 71);
  assert.equal(counts['intermediate-algebra'].length, 70);
  assert.equal(counts.precalculus.length, 73);
  assert.equal(counts.biology.length, 208);
  assert.equal(counts.microbiology.length, 127);
  assert.equal(counts['anatomy-physiology'].length, 169);
  assert.equal(counts.chemistry.length, 114);
  const representative = result.map.sections.find((entry) => (
    entry.book === 'intermediate-algebra' && entry.sourceSection === '3.1'
  ));
  assert.equal(representative.moduleId, 'm81369');
  const bundleForBook = {
    prealgebra: 'prealgebra-bundle',
    'elementary-algebra': 'prealgebra-bundle',
    'intermediate-algebra': 'prealgebra-bundle',
    precalculus: 'college-algebra-bundle',
    'calculus-volume-1': 'calculus-bundle',
    'calculus-volume-2': 'calculus-bundle',
    'calculus-volume-3': 'calculus-bundle',
    biology: 'biology-bundle',
    // a single-book upstream repository: the bundle key is the book key
    microbiology: 'microbiology',
    'anatomy-physiology': 'anatomy-physiology',
    chemistry: 'chemistry-bundle',
    'physics-1': 'university-physics-bundle',
  };
  for (const entry of result.map.sections) {
    assert.equal(entry.bundle, bundleForBook[entry.book], `${entry.localPath} is attributed to its pinned bundle`);
  }
});

test('the Precalculus book is mapped complete, every upstream section authored', () => {
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books.precalculus, {
    bundle: 'college-algebra-bundle',
    contentPath: 'content/math/precalculus',
    authoringStatus: 'complete',
    upstreamChapters: 12,
    upstreamSections: 73,
    localChapters: 12,
    mappedSections: 73,
  });
  assert.deepEqual(
    Object.keys(result.map.bundles).sort(),
    ['anatomy-physiology', 'biology-bundle', 'calculus-bundle', 'chemistry-bundle', 'college-algebra-bundle', 'microbiology', 'prealgebra-bundle', 'university-physics-bundle'],
  );
});

test('the Calculus Volume 1 book is mapped complete, every upstream section authored', () => {
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books['calculus-volume-1'], {
    bundle: 'calculus-bundle',
    contentPath: 'content/math/calculus-volume-1',
    authoringStatus: 'complete',
    upstreamChapters: 6,
    upstreamSections: 45,
    localChapters: 6,
    mappedSections: 45,
  });
});

test('the Calculus Volume 2 book is mapped complete, every upstream section authored', () => {
  assert.equal(loadSourceLock(repositoryRoot).books.get('calculus-volume-2').authoringStatus, 'complete');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books['calculus-volume-2'], {
    bundle: 'calculus-bundle',
    contentPath: 'content/math/calculus-volume-2',
    authoringStatus: 'complete',
    upstreamChapters: 7,
    upstreamSections: 43,
    localChapters: 7,
    mappedSections: 43,
  });
});

test('Calculus Volume 2 is pinned: its first two sections are Volume 1\'s modules, mapped once in each book', () => {
  const lock = loadSourceLock(repositoryRoot);
  assert.equal(lock.books.get('calculus-volume-2').bundleKey, 'calculus-bundle');
  assert.equal(lock.books.get('calculus-volume-2').contentPath, 'content/math/calculus-volume-2');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  const book = result.map.books['calculus-volume-2'];
  assert.equal(book.upstreamChapters, 7);
  assert.equal(book.upstreamSections, 43);
  const modulesOf = (key) => result.map.sections.filter((entry) => entry.book === key).map((entry) => entry.moduleId);
  const shared = modulesOf('calculus-volume-2').filter((moduleId) => modulesOf('calculus-volume-1').includes(moduleId));
  assert.ok(shared.includes('m53624') && shared.includes('m53631'), 'Sections 1.1 and 1.2 are Volume 1\'s 5.1 and 5.2');
  // One page per module in a book — two books may share a module, one book may not map it twice.
  for (const key of ['calculus-volume-1', 'calculus-volume-2']) {
    assert.equal(new Set(modulesOf(key)).size, modulesOf(key).length, `${key} maps each module once`);
  }
});

test('the Calculus Volume 3 book is mapped complete, every upstream section authored', () => {
  assert.equal(loadSourceLock(repositoryRoot).books.get('calculus-volume-3').authoringStatus, 'complete');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books['calculus-volume-3'], {
    bundle: 'calculus-bundle',
    contentPath: 'content/math/calculus-volume-3',
    authoringStatus: 'complete',
    upstreamChapters: 7,
    upstreamSections: 43,
    localChapters: 7,
    mappedSections: 43,
  });
});

test('Calculus Volume 3 is pinned: its first chapter is Volume 2\'s last, mapped once in each book', () => {
  const lock = loadSourceLock(repositoryRoot);
  assert.equal(lock.books.get('calculus-volume-3').bundleKey, 'calculus-bundle');
  assert.equal(lock.books.get('calculus-volume-3').contentPath, 'content/math/calculus-volume-3');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  const book = result.map.books['calculus-volume-3'];
  assert.equal(book.upstreamChapters, 7);
  assert.equal(book.upstreamSections, 43);
  const modulesOf = (key) => result.map.sections.filter((entry) => entry.book === key).map((entry) => entry.moduleId);
  const shared = modulesOf('calculus-volume-3').filter((moduleId) => modulesOf('calculus-volume-2').includes(moduleId));
  assert.ok(shared.includes('m53834') && shared.includes('m53846'), 'Chapter 1 is Volume 2\'s Chapter 7');
  // One page per module in a book — two books may share a module, one book may not map it twice.
  for (const key of ['calculus-volume-2', 'calculus-volume-3']) {
    assert.equal(new Set(modulesOf(key)).size, modulesOf(key).length, `${key} maps each module once`);
  }
});

test('Physics 1 is pinned and in progress: two units, seventeen chapters, Chapters 1 to 9\'s forty-nine sections mapped', () => {
  // University Physics Volume 1, pinned December 23, 2026. The counts are the
  // pinned collection's; `localChapters` counts the nine chapter landings and
  // `mappedSections` the forty-nine sections of Chapters 1 to 9.
  const lock = loadSourceLock(repositoryRoot);
  assert.equal(lock.books.get('physics-1').authoringStatus, 'in-progress');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  const book = result.map.books['physics-1'];
  assert.equal(book.bundle, 'university-physics-bundle');
  assert.equal(book.contentPath, 'content/physical-sciences/physics-1');
  assert.equal(book.authoringStatus, 'in-progress');
  assert.equal(book.upstreamChapters, 17);
  assert.equal(book.upstreamSections, 99);
  assert.equal(book.localChapters, 9);
  assert.equal(book.mappedSections, 49);
  assert.equal(book.mappedAppendices, 7, 'the seven appendices are mapped, all or none');
  assert.equal(book.upstreamAppendices, 7);
  assert.deepEqual(result.map.sections.filter((entry) => entry.book === 'physics-1').map((entry) => entry.sourceTitle),
    ['The Scope and Scale of Physics', 'Units and Standards', 'Unit Conversion', 'Dimensional Analysis',
      'Estimates and Fermi Calculations', 'Significant Figures', 'Solving Problems in Physics',
      'Scalars and Vectors', 'Coordinate Systems and Components of a Vector', 'Algebra of Vectors', 'Products of Vectors',
      'Position, Displacement, and Average Velocity', 'Instantaneous Velocity and Speed', 'Average and Instantaneous Acceleration',
      'Motion with Constant Acceleration', 'Free Fall', 'Finding Velocity and Displacement from Acceleration',
      'Displacement and Velocity Vectors',
      'Acceleration Vector',
      'Projectile Motion',
      'Uniform and Nonuniform Circular Motion',
      'Relative Motion in One and Two Dimensions',
      'Forces',
      "Newton's First Law",
      "Newton's Second Law",
      'Mass and Weight',
      'Newton’s Third Law',
      'Common Forces',
      'Drawing Free-Body Diagrams',
      'Solving Problems with Newton’s Laws',
      'Friction',
      'Centripetal Force',
      'Drag Force and Terminal Speed',
      'Work',
      'Kinetic Energy',
      'Work-Energy Theorem',
      'Power',
      'Potential Energy of a System',
      'Conservative and Non-Conservative Forces',
      'Conservation of Energy',
      'Potential Energy Diagrams and Stability',
      'Sources of Energy',
      'Linear Momentum', 'Impulse and Collisions', 'Conservation of Linear Momentum', 'Types of Collisions',
      'Collisions in Multiple Dimensions', 'Center of Mass', 'Rocket Propulsion']);
  assert.deepEqual(book.units.map((unit) => unit.title), ['Mechanics', 'Waves and Acoustics']);
});

test('the Anatomy and Physiology book is pinned and complete, its authored chapters mapped', () => {
  // Pinned September 22, 2026; `complete` from November 2, 2026. The count
  // prints on the book's own line. The local counts are read from
  // the content tree, not pinned here, so a chapter run does not edit this
  // test; the map must agree with what is on disk.
  const bookDir = path.join(repositoryRoot, 'content/life-health-sciences/anatomy-physiology');
  const chapterDirs = readdirSync(bookDir).filter((name) => /^\d{2}-/.test(name));
  const sectionCount = chapterDirs
    .flatMap((dir) => readdirSync(path.join(bookDir, dir)))
    .filter((name) => /^\d{2}-.*\.md$/.test(name)).length;
  assert.ok(chapterDirs.length === 28, 'every upstream chapter is authored');
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books['anatomy-physiology'], {
    bundle: 'anatomy-physiology',
    contentPath: 'content/life-health-sciences/anatomy-physiology',
    authoringStatus: 'complete',
    upstreamChapters: 28,
    upstreamSections: 169,
    localChapters: chapterDirs.length,
    mappedSections: sectionCount,
    units: [
      { index: 1, title: 'Levels of Organization', chapters: [1, 2, 3, 4] },
      { index: 2, title: 'Support and Movement', chapters: [5, 6, 7, 8, 9, 10, 11] },
      { index: 3, title: 'Regulation, Integration, and Control', chapters: [12, 13, 14, 15, 16, 17] },
      { index: 4, title: 'Fluids and Transport', chapters: [18, 19, 20, 21] },
      { index: 5, title: 'Energy, Maintenance, and Environmental Exchange', chapters: [22, 23, 24, 25, 26] },
      { index: 6, title: 'Human Development and the Continuity of Life', chapters: [27, 28] },
    ],
  });
  assert.equal(
    formatBookSummaryLine('anatomy-physiology', result.map.books['anatomy-physiology']),
    `anatomy-physiology: complete — ${chapterDirs.length}/28 chapters, ${sectionCount}/169 sections mapped`,
  );
});

test('the Microbiology book is mapped complete, every upstream section authored', () => {
  // `scaffolded`, then `in-progress` from September 5, 2026 (chapter 1),
  // through September 14, 2026's chapter 25; `complete` from chapter 26,
  // its last chapter, the same day (docs/source/openstax-source-workflow.md).
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books.microbiology, {
    bundle: 'microbiology',
    contentPath: 'content/life-health-sciences/microbiology',
    authoringStatus: 'complete',
    upstreamChapters: 26,
    upstreamSections: 127,
    localChapters: 26,
    mappedSections: 127,
  });
  assert.equal(result.map.books.microbiology.units, undefined, 'Microbiology is a flat collection');
});

test('the Biology book is pinned and in progress, its local landings and mapped sections counted visibly', () => {
  const result = verifyCommittedSourceMap(repositoryRoot);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.map.books.biology, {
    bundle: 'biology-bundle',
    contentPath: 'content/life-health-sciences/biology',
    authoringStatus: 'complete',
    upstreamChapters: 47,
    upstreamSections: 208,
    localChapters: 47,
    mappedSections: 208,
    // The source's unit → chapter grouping, recorded so the sidebar can nest
    // chapters under their unit and so the grouping cannot drift from the
    // pinned collection. Every chapter 1–47 in exactly one unit.
    units: [
      { index: 1, title: 'The Chemistry of Life', chapters: [1, 2, 3] },
      { index: 2, title: 'The Cell', chapters: [4, 5, 6, 7, 8, 9, 10] },
      { index: 3, title: 'Genetics', chapters: [11, 12, 13, 14, 15, 16, 17] },
      { index: 4, title: 'Evolutionary Processes', chapters: [18, 19, 20] },
      { index: 5, title: 'Biological Diversity', chapters: [21, 22, 23, 24, 25, 26, 27, 28, 29] },
      { index: 6, title: 'Plant Structure and Function', chapters: [30, 31, 32] },
      { index: 7, title: 'Animal Structure and Function', chapters: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43] },
      { index: 8, title: 'Ecology', chapters: [44, 45, 46, 47] },
    ],
  });
  assert.equal(result.map.books.precalculus.units, undefined, 'a flat collection records no units key');
});

test('verify-map rejects a units list that drops, duplicates, or misorders a chapter', () => {
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const check = (mutate) => {
    const copy = JSON.parse(JSON.stringify(map));
    mutate(copy.books.biology);
    const dir = mkdtempSync(path.join(os.tmpdir(), 'ap-units-'));
    try {
      // A throwaway repository root holding only the lock, the mutated map,
      // and the biology cover: enough for verifyCommittedSourceMap's book
      // summary checks to run and nothing else to differ.
      mkdirSync(path.join(dir, 'data/openstax'), { recursive: true });
      cpSync(path.join(repositoryRoot, 'data/openstax/source-lock.json'), path.join(dir, 'data/openstax/source-lock.json'));
      writeFileSync(path.join(dir, 'data/openstax/source-map.json'), JSON.stringify(copy));
      copy.sections = [];
      copy.appendices = [];
      copy.reviews = [];
      for (const book of Object.values(copy.books)) {
        book.mappedSections = 0;
        delete book.mappedAppendices;
        delete book.upstreamAppendices;
      }
      writeFileSync(path.join(dir, 'data/openstax/source-map.json'), JSON.stringify(copy));
      return verifyCommittedSourceMap(dir).errors.filter((e) => /unit/.test(e));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  };
  assert.deepEqual(check(() => {}), [], 'the committed grouping is structurally sound');
  assert.match(check((b) => { b.units[0].chapters = [1, 2]; }).join('\n'), /chapter 3 belongs to no unit/);
  assert.match(check((b) => { b.units[1].chapters.push(3); }).join('\n'), /chapter 3 in units 1 and 2/);
  assert.match(check((b) => { b.units.reverse(); }).join('\n'), /out of order/);
  assert.match(check((b) => { b.units[7].title = ' '; }).join('\n'), /unit 8 has no title/);
});

test('reconciliation decisions refer to mapped paths and modules', () => {
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const lock = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-lock.json'), 'utf8'));
  const decisions = JSON.parse(readFileSync(
    path.join(repositoryRoot, 'data/openstax/reconciliation-decisions.json'),
    'utf8',
  ));
  assert.equal(decisions.schemaVersion, 2);
  assert.deepEqual(
    Object.keys(decisions.targetCommits).sort(),
    Object.keys(lock.bundles).sort(),
    'every pinned bundle has a decision target commit',
  );
  for (const [bundleKey, commit] of Object.entries(decisions.targetCommits)) {
    assert.equal(commit, lock.bundles[bundleKey].commit, `decisions target the pinned ${bundleKey} commit`);
  }
  // A decision may name a numbered section or an appendix page: both are
  // mapped to a pinned module.
  const byPath = new Map([...map.sections, ...(map.appendices || [])].map((entry) => [entry.localPath, entry]));
  const keys = new Set();
  for (const decision of [...decisions.metadataDecisions, ...decisions.upstreamDriftDecisions]) {
    const mapped = byPath.get(decision.localPath);
    assert.ok(mapped, `decision path is mapped: ${decision.localPath}`);
    assert.equal(decision.moduleId, mapped.moduleId, `decision module matches ${decision.localPath}`);
    assert.equal(decision.bundle, mapped.bundle, `decision bundle matches ${decision.localPath}`);
    const key = `${decision.localPath}:${decision.status}`;
    assert.ok(!keys.has(key), `decision is unique: ${key}`);
    keys.add(key);
  }
});


test('a local section exposes its objectives list for the audit parity check', () => {
  const listed = parseLocalSection([
    '---',
    'title: Introduction to Whole Numbers',
    'source_section: "1.1"',
    '---',
    '',
    '{{< callout type="info" >}}',
    '**By the end of this section, you will be able to:**',
    '',
    '- Use place value to name whole numbers',
    '- Use place value to write whole numbers',
    '{{< /callout >}}',
    '',
    'Prose.',
  ].join('\n'));
  assert.deepEqual(listed.objectives, [
    'Use place value to name whole numbers',
    'Use place value to write whole numbers',
  ]);

  // The condensation that hid an objective in section 1.1: two source
  // objectives written as one phrase. The audit compares counts, so this
  // parses as a single objective and diverges from the source abstract.
  const condensed = parseLocalSection([
    '---',
    'title: Introduction to Whole Numbers',
    'source_section: "1.1"',
    '---',
    '',
    '{{< callout type="info" >}}',
    '**By the end of this section, you will be able to:**',
    '',
    '- Use place value to name and write whole numbers',
    '{{< /callout >}}',
    '',
    'Prose.',
  ].join('\n'));
  assert.equal(condensed.objectives.length, 1);

  const prose = parseLocalSection([
    '---',
    'title: Introduction to Whole Numbers',
    'source_section: "1.1"',
    '---',
    '',
    '{{< callout type="info" >}}',
    '**By the end of this section, you will be able to:** name whole numbers, and write whole numbers.',
    '{{< /callout >}}',
    '',
    'Prose.',
  ].join('\n'));
  assert.deepEqual(prose.objectives, [], 'prose objectives are not silently split into items');
});

test('normalizeText tokenizes a Unicode sub/superscript digit the way a stripped <sub>/<sup> element reads', () => {
  assert.equal(normalizeText('Acetyl CoA to CO₂'), normalizeText('Acetyl CoA to CO 2'));
  assert.equal(normalizeText('G₀ Phase'), normalizeText('G 0 Phase'));
  assert.equal(normalizeText('10⁻⁷'), normalizeText('10 - 7'));
  assert.notEqual(normalizeText('CO₂'), normalizeText('CO'));
});

test('normalizeText folds the source\'s doubled-plus divalent cation (Ca<sup>++</sup>) onto the page\'s Ca²⁺', () => {
  // Anatomy and Physiology 10.1 keys a Review option "calcium (Ca<sup>++</sup>)",
  // which reads "calcium (Ca ++ )" once its tags are stripped; the page prints
  // the house form "calcium (Ca²⁺)". Both are one answer.
  assert.equal(normalizeText('calcium (Ca ++ )'), normalizeText('calcium (Ca²⁺)'));
  assert.equal(normalizeText('Ca++ binds to troponin'), normalizeText('Ca²⁺ binds to troponin'));
  assert.notEqual(normalizeText('Ca²⁺'), normalizeText('Ca⁺'));
});

test('normalizeText folds the prime family so a source 5ʹ (U+02B9) key matches a page 5′ (U+2032) answer', () => {
  assert.equal(normalizeText('5ʹ end'), normalizeText('5′ end'));
  assert.equal(normalizeText('5ʹ end'), normalizeText("5' end"));
  assert.equal(normalizeText('3ʹ-OH'), normalizeText('3′-OH'));
});

test('a KaTeX-set function name survives into the plain text the objective audit reads', () => {
  // precalculus 6.2 states "Analyze the graph of $y=\\tan x$" verbatim, and the
  // audit flagged it at 80% coverage for a year: the macro sweep erased
  // `\\tan`, so the word "tan" never appeared in the page text. Every named
  // function is a word of its objective.
  const section = parseLocalSection([
    '---',
    'title: Graphs of the Other Trigonometric Functions',
    'source_section: "6.2"',
    '---',
    '',
    '{{< callout type="info" >}}',
    '**By the end of this section, you will be able to:**',
    '',
    '- Analyze the graph of $y=\\tan x$',
    '- Graph variations of $y=\\tan x$',
    '{{< /callout >}}',
    '',
    'The tangent function $\\tan x=\\tfrac{\\sin x}{\\cos x}$ is periodic.',
  ].join('\n'));
  assert.equal(phraseCoverage('Analyze the graph of y=tan x.', section.plainText), 1);
  assert.equal(phraseCoverage('Graph variations of y=tan x.', section.plainText), 1);
});

test('the Chemistry appendices are mapped, A through M, each to its back-matter module', () => {
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const appendices = map.appendices.filter((entry) => entry.book === 'chemistry');
  assert.deepEqual(appendices.map((entry) => entry.sourceAppendix), [...'ABCDEFGHIJKLM']);
  // The collection lists its thirteen appendices as m68859–m68871, in order.
  assert.deepEqual(
    appendices.map((entry) => entry.moduleId),
    Array.from({ length: 13 }, (_, index) => `m${68859 + index}`),
  );
  for (const entry of appendices) {
    assert.match(entry.localPath, new RegExp(`^content/physical-sciences/chemistry/appendices/${entry.sourceAppendix.toLowerCase()}-[a-z0-9-]+\\.md$`));
  }
  assert.equal(map.books.chemistry.mappedAppendices, 13);
  assert.equal(map.books.chemistry.upstreamAppendices, 13);
  assert.equal(map.books.chemistry.authoringStatus, 'complete');
  assert.equal(map.books.chemistry.localChapters, 21);
  assert.equal(map.books.chemistry.mappedSections, 114);
  assert.match(formatBookSummaryLine('chemistry', map.books.chemistry), /, 13\/13 appendices$/);
  // A book that maps none carries neither field, and its line is unchanged.
  assert.equal(map.books.biology.mappedAppendices, undefined);
  assert.doesNotMatch(formatBookSummaryLine('biology', map.books.biology), /appendices/);
  assert.deepEqual(verifyCommittedSourceMap(repositoryRoot).errors, []);
});

test('a heading set in KaTeX is located: a Greek macro and a degree sign are characters, and a delta is a token of its own on both sides', () => {
  const page = (heading) => parseLocalSection(['---', 'title: T', '---', '', `## ${heading}`, '', 'Prose.'].join('\n')).headings;
  const score = (source, local) => matchHeadings([source], page(local))[0].score;
  // 17.4: the source joins the delta to its symbol.
  assert.equal(score('E° and ΔG°', '$E^\\circ$ and $\\Delta G^\\circ$'), 1);
  assert.equal(score('E° and K', '$E^\\circ$ and $K$'), 1);
  // 16.2 and 16.4: the source sets it apart.
  assert.equal(score('Predicting the Sign of Δ S', 'Predicting the Sign of $\\Delta S$'), 1);
  assert.equal(score('What’s “Free” about Δ G ?', 'What’s “Free” about $\\Delta G$?'), 1);
  // A different symbol is still a different heading.
  assert.ok(score('Predicting the Sign of Δ S', 'Predicting the Sign of $\\Delta H$') < 1);
});
