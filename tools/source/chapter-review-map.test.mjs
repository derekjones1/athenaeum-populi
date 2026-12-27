/**
 * Run with:  node --test tools/source/chapter-review-map.test.mjs
 *
 * The source map's `reviews` list (Physics 1, December 24, 2026): one entry a
 * Chapter Review page, bound to the module that holds the chapter's
 * Additional and Challenge Problems. No such page was on disk when this was
 * written, so each test lays a small book in a temp directory over the pinned
 * modules, the lock cut to the University Physics bundle.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  buildSourceMap, chapterReviewModules, formatBookSummaryLine, itemPages, loadSourceLock, pageScope, scopedModuleXml, verifyCommittedSourceMap,
} from '../lib/openstax-source.mjs';
import { displayedWhereSmall, draftKeyEquations, keyEquationTex } from './appendix-draft.mjs';
import { italicDescriptiveSubscripts } from '../lint/chemistry-readings.mjs';
import { KEY_EQUATION_NOTES, compareKeyEquations } from '../verify/verify-source-tables.mjs';

const root = new URL('../../', import.meta.url).pathname;
const BUNDLE = 'university-physics-bundle';
const checkout = path.join(root, 'sources/openstax/osbooks-university-physics-bundle');
const pinned = {
  skip: !existsSync(checkout) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const BOOK = 'content/physical-sciences/physics-1';

function bookLock({ status } = {}) {
  const lock = loadSourceLock(root);
  const books = new Map([...lock.books].filter(([, book]) => book.bundleKey === BUNDLE).map(([key, book]) => [key, { ...book, ...(status ? { authoringStatus: status } : {}) }]));
  return { ...lock, bundles: { [BUNDLE]: lock.bundles[BUNDLE] }, bundleKeys: [BUNDLE], books };
}

const KEY_EQUATION_MODULES = ['m58274', 'm58280', 'm58287', 'm58293', 'm58301', 'm58306', 'm58310', 'm58661', 'm58324', 'm58333', 'm58338', 'm58343', 'm58352', 'm58359', 'm58366', 'm58373', 'm58382'];

/** A temp repository of `pages` (path under the book → text), and its map's builder and verifier. */
function repository(t, pages) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'review-map-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const write = (file, text) => { mkdirSync(path.dirname(path.join(dir, file)), { recursive: true }); writeFileSync(path.join(dir, file), text); };
  for (const [file, text] of Object.entries(pages)) write(`${BOOK}/${file}`, text);
  const lock = bookLock();
  return {
    build: (own = lock) => buildSourceMap(dir, { [BUNDLE]: checkout }, own),
    save: (map) => write('data/openstax/source-map.json', JSON.stringify(map)),
    verify: () => verifyCommittedSourceMap(dir, lock).errors,
    write, remove: (file) => rmSync(path.join(dir, BOOK, file)),
  };
}
const review = (chapter) => `---\ntitle: Chapter ${chapter} Review\nsource_review: "${chapter}"\nweight: 5\n---\n\nText.\n`;
const landing = '---\ntitle: "2. Vectors"\nsource_chapter: 2\nauthoring_status: scaffolded\n---\n';
const chapter2 = { '02-vectors/_index.md': landing, '02-vectors/chapter-review.md': review(2) };

test('a review page is mapped by its chapter to the module that holds the problems, and the map verifies', pinned, (t) => {
  const repo = repository(t, chapter2);
  const { map, errors } = repo.build();
  assert.deepEqual(errors, []);
  assert.equal(map.reviews.length, 1);
  const [{ moduleSha256, ...entry }] = map.reviews;
  assert.match(moduleSha256, /^[0-9a-f]{64}$/);
  assert.deepEqual(entry, { localPath: `${BOOK}/02-vectors/chapter-review.md`, bundle: BUNDLE, book: 'physics-1', sourceChapter: '2', moduleId: 'm58280', sourceTitle: entry.sourceTitle });
  assert.deepEqual([map.books['physics-1'].mappedReviews, map.books['physics-1'].upstreamReviews], [1, 17]);
  assert.match(formatBookSummaryLine('physics-1', map.books['physics-1']), /1\/17 chapter reviews$/);
  repo.save(map);
  assert.deepEqual(repo.verify(), []);
});

test('Chapter 1 keeps its key equations and its problems in two modules, and both are recorded', pinned, (t) => {
  const { map, errors } = repository(t, { '01-units-and-measurement/_index.md': landing.replace('2. Vectors', '1. Units and Measurement').replace('source_chapter: 2', 'source_chapter: 1'), '01-units-and-measurement/chapter-review.md': review(1) }).build();
  assert.deepEqual(errors, []);
  assert.equal(map.reviews[0].moduleId, 'm58275');
  assert.equal(map.reviews[0].keyEquationsModuleId, 'm58274');
  assert.match(map.reviews[0].keyEquationsModuleSha256, /^[0-9a-f]{64}$/);
});

test('a source_review that disagrees with its folder is refused, and so is one on a section page', pinned, (t) => {
  const wrong = repository(t, { ...chapter2, '02-vectors/chapter-review.md': review(3) }).build();
  assert.ok(wrong.errors.some((error) => /02-vectors\/chapter-review\.md/.test(error) && /source_review/.test(error)), wrong.errors.join('\n'));
  const elsewhere = repository(t, { '02-vectors/_index.md': landing, '02-vectors/04-products-of-vectors.md': '---\ntitle: "2.4 Products of Vectors"\nsource_section: "2.4"\nsource_review: "2"\n---\n' }).build();
  assert.ok(elsewhere.errors.some((error) => /source_review belongs only to/.test(error)), elsewhere.errors.join('\n'));
});

test('a committed map is held to the disk both ways, and to the module\'s hash', pinned, (t) => {
  const repo = repository(t, chapter2);
  const { map } = repo.build();
  repo.save({ ...map, reviews: [] });
  assert.ok(repo.verify().some((error) => /chapter-review\.md: missing from source map/.test(error)));
  repo.save({ ...map, reviews: [map.reviews[0], map.reviews[0]] });
  assert.ok(repo.verify().some((error) => /duplicate local path/.test(error)), 'a duplicate entry');
  repo.save({ ...map, reviews: [{ ...map.reviews[0], moduleSha256: 'short' }] });
  assert.ok(repo.verify().some((error) => /sha/i.test(error)), repo.verify().join('\n'));
  repo.save(map);
  repo.remove('02-vectors/chapter-review.md');
  assert.ok(repo.verify().some((error) => /no local Chapter Review page/.test(error)), 'a stale entry');
});

test('a complete book must map every review, and a chapter without problems has none', pinned, (t) => {
  const { errors } = repository(t, chapter2).build(bookLock({ status: 'complete' }));
  assert.ok(errors.some((error) => /review/i.test(error) && /17/.test(error)), errors.join('\n'));
  const plain = '<document><content><section class="review-problems"/></content></document>';
  const problems = '<document><content><section class="review-challenge"/></content></document>';
  assert.equal(chapterReviewModules(['a'], () => plain), null);
  assert.deepEqual(chapterReviewModules(['a', 'b'], (id) => (id === 'b' ? problems : plain)), { moduleId: 'b', keyEquationsModuleId: null });
  assert.throws(() => chapterReviewModules(['a', 'b'], () => problems), /more than one module/);
});

test('a page\'s scope, and the module cut to it', () => {
  assert.equal(pageScope({ sourceSection: '2.4' }), 'section');
  const pages = itemPages({ sections: [{ sourceSection: '2.4' }], reviews: [{ sourceChapter: '2' }] });
  assert.deepEqual(pages.map((page) => [page.sourceSection, pageScope(page)]), [['2.4', 'section'], ['Chapter 2 Review', 'chapter']]);
  const own = '<section class="review-problems"><section><title>In</title></section></section>';
  const kept = '<section class="review-challenge"><section><title>Out</title></section></section>';
  const xml = `<document><title>T</title><content id="c"><para>P</para>${own}${kept}</content><glossary/></document>`;
  assert.equal(scopedModuleXml(xml), xml.replace(kept, ''));
  assert.equal(scopedModuleXml(xml, 'chapter'), `<document><title>T</title><content id="c">${kept}</content></document>`);
});

test('every chapter\'s key equations are drafted without a warning and agree with the source, cell for cell', pinned, () => {
  const map = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-map.json'), 'utf8'));
  assert.equal(map.books['physics-1'].upstreamReviews, 17);
  const xmlOf = (id) => readFileSync(path.join(checkout, 'modules', id, 'index.cnxml'), 'utf8');
  // The seventeen modules that print a key-equations table.
  const modules = KEY_EQUATION_MODULES.map((id) => {
    const warnings = [];
    const page = draftKeyEquations(xmlOf(id), { warn: (message) => warnings.push(message) });
    const read = compareKeyEquations(xmlOf(id), page);
    assert.deepEqual([warnings, read.errors], [[], []], id);
    return read.cells;
  });
  assert.equal(modules.reduce((sum, cells) => sum + cells, 0), 514);
});

test('one key equation changed, one row dropped, or two rows exchanged is refused', pinned, () => {
  const xml = readFileSync(path.join(checkout, 'modules/m58280/index.cnxml'), 'utf8');
  const page = draftKeyEquations(xml);
  const errorsOf = (text) => compareKeyEquations(xml, text).errors;
  assert.equal(compareKeyEquations(xml, page).cells, 62);
  const lines = page.split('\n');
  const rows = lines.map((line, index) => (/^\| .*\$/.test(line) ? index : -1)).filter((index) => index >= 0);
  const [first, second] = rows;
  assert.ok(errorsOf(lines.filter((line, index) => index !== first).join('\n')).length > 0, 'a dropped row');
  assert.match(errorsOf(lines.filter((line, index) => index !== rows.at(-1)).join('\n')).join(), /the source has 31 row\(s\), the page 30/, 'the last row dropped');
  const swapped = [...lines];
  [swapped[first], swapped[second]] = [lines[second], lines[first]];
  assert.ok(errorsOf(swapped.join('\n')).length > 0, 'rows in another order');
  const sum = lines.findIndex((line) => /\\cos/.test(line));
  const other = lines.with(sum, lines[sum].replace('\\cos', () => '\\sin')).join('\n');
  assert.equal(errorsOf(other).length, 1, 'one cell changed is one error');
  assert.match(errorsOf('Text.\n')[0], /has 0 table\(s\) under `## Key equations`/);
});

test('the relations, the bars, and the braces of the key equations are held', pinned, () => {
  const drafts = KEY_EQUATION_MODULES.map((id) => {
    const xml = readFileSync(path.join(checkout, 'modules', id, 'index.cnxml'), 'utf8');
    return { xml, page: draftKeyEquations(xml) };
  });
  for (const [from, to] of [
    [/\\Leftrightarrow/, '='], [/\\parallel/, '\\perp'], [/\\equiv/, '='], [/\\overline|\\bar/, ''], [/\\langle/, ''],
    [/\\begin\{cases\}(.*?)\\end\{cases\}/, '\\begin{aligned}$1\\end{aligned}'],
  ]) {
    const own = drafts.find(({ page }) => from.test(page));
    if (!own) { assert.fail(`no key equation prints ${from}`); }
    assert.equal(compareKeyEquations(own.xml, own.page.replace(from, to)).errors.length, 1, String(from));
  }
});

test('an appendix whose title is one word is not failed for the label before it', pinned, (t) => {
  const page = (title) => `---\ntitle: "Appendix F: ${title}"\nsource_appendix: "F"\nweight: 6\n---\n\nText.\n`;
  const repo = repository(t, { ...chapter2, 'appendices/f-chemistry.md': page('Chemistry') });
  repo.save(repo.build().map);
  // One appendix of seven is another failure, and the only one.
  assert.deepEqual(repo.verify().filter((error) => !/all or none/.test(error)), []);
  repo.write(`${BOOK}/appendices/f-chemistry.md`, page('Conversion Factors'));
  assert.ok(repo.verify().some((error) => /unexpectedly different/.test(error)));
});

test('"final" is upright and a summed index italic, and the gate accepts the cell either way', pinned, () => {
  assert.equal(keyEquationTex('v_f'), 'v_\\text{f}');
  assert.equal(keyEquationTex('x_\\text{i}'), 'x_\\text{i}', '"initial", as the source sets it');
  assert.equal(keyEquationTex('\\sum x_\\text{i}'), '\\sum x_i', 'an index');
  assert.equal(keyEquationTex('x_e-x_b'), 'x_e - x_b', 'the source\'s own italic is kept');
  const xml = readFileSync(path.join(checkout, 'modules/m58287/index.cnxml'), 'utf8');
  const page = draftKeyEquations(xml);
  assert.ok(page.includes('v_\\text{f}-v_0') && page.includes('\\Delta x_i$'), page);
  for (const text of [page, page.replace('v_\\text{f}-', 'v_f-'), page.replace('\\Delta x_i$', () => '\\Delta x_\\text{i}$')]) {
    assert.deepEqual(compareKeyEquations(xml, text).errors, []);
  }
  assert.equal(compareKeyEquations(xml, page.replace('v_\\text{f}-', () => 'v_\\text{i}-')).errors.length, 1, 'another letter is still another cell');
  for (const id of KEY_EQUATION_MODULES) {
    assert.deepEqual(italicDescriptiveSubscripts(draftKeyEquations(readFileSync(path.join(checkout, 'modules', id, 'index.cnxml'), 'utf8')), { initial: false }), [], id);
  }
});

test('a fraction that holds an accent, and a sum on a line of a stack, are drafted at display size and read as the same cell', pinned, () => {
  const R = String.raw;
  for (const [tex, drawn] of [
    [R`\hat{\mathbf{V}} = \frac{\vec{\mathbf{V}}}{V}`, R`\displaystyle\hat{\mathbf{V}} = \frac{\vec{\mathbf{V}}}{V}`],
    [R`a_\text{T} = \frac{d\vert\vec{\mathbf{v}}\vert}{dt}`, R`\displaystyle a_\text{T} = \frac{d\vert\vec{\mathbf{v}}\vert}{dt}`],
    [R`\begin{cases} a = \sum_{k=1}^Nx \\ b = \sum_{k=1}^Ny \end{cases}`, R`\begin{cases} a = \displaystyle\sum_{k=1}^Nx \\[14pt] b = \displaystyle\sum_{k=1}^Ny \end{cases}`],
    // A fraction of plain letters, an accent outside the fraction, and a sum on a line of its own stay.
    ...[R`\frac{a}{b}`, R`\vec{\mathbf{a}} = \frac{F}{m}\hat{\mathbf{i}}`, R`\sum_{i}F_i = 0`].map((same) => [same, same]),
  ]) assert.equal(displayedWhereSmall(tex), drawn);
  let sized = 0;
  for (const id of KEY_EQUATION_MODULES) {
    const xml = readFileSync(path.join(checkout, 'modules', id, 'index.cnxml'), 'utf8');
    const page = draftKeyEquations(xml);
    sized += page.split('\n').filter((line) => line.includes('\\displaystyle')).length;
    // A page pasted before the change still passes, and no draft writes the banned \dfrac.
    assert.deepEqual(compareKeyEquations(xml, page.replaceAll('\\displaystyle', '').replaceAll('\\\\[14pt]', '\\\\')).errors, [], id);
    assert.ok(!page.includes('\\dfrac'), id);
  }
  assert.equal(sized, 18);
  // The equation is still held: another sum's limit is another cell.
  const xml = readFileSync(path.join(checkout, 'modules/m58280/index.cnxml'), 'utf8');
  const page = draftKeyEquations(xml);
  assert.equal(compareKeyEquations(xml, page.replace('\\sum_{k=1}', '\\sum_{k=2}')).errors.length, 1);
  assert.match(page, /\$\\displaystyle\\hat\{\\mathbf\{V\}\} = \\frac/);
});

test('Chapter 4: the limit of the instantaneous acceleration is drafted as Δt → 0 with its Source note, and held to both (erratum 5940)', pinned, () => {
  const xml = readFileSync(path.join(checkout, 'modules/m58293/index.cnxml'), 'utf8');
  const notes = KEY_EQUATION_NOTES[`${BUNDLE}:m58293`];
  const warnings = [];
  const page = draftKeyEquations(xml, { warn: (message) => warnings.push(message), notes });
  assert.deepEqual(warnings, []);
  assert.equal(page.match(/\\lim_\{\\Delta t\\to0\}/g).length, 2, 'the velocity row as the source has it, and the acceleration row');
  assert.doesNotMatch(page, /\\lim_\{t\\to0\}/);
  const errorsOf = (text) => compareKeyEquations(xml, text, notes).errors;
  assert.deepEqual(errorsOf(page), []);
  assert.match(errorsOf(page.replace(/\*Source note:\*[^\n]*/, '')).join(), /erratum 5940.*no Source note under the table/);
  assert.match(errorsOf(draftKeyEquations(xml)).join(), /stale deviation/, 'the source\'s own limit leaves the entry unused');
  assert.equal(compareKeyEquations(xml, page).errors.length, 1, 'without the entry');
  assert.equal(draftKeyEquations(xml, { warn: (message) => warnings.push(message), notes: { typeset: [['Range', '\\lim', 'x']] } }).includes('Source note'), false);
  assert.match(warnings.join(), /has nothing to correct/);
});

test('Chapter 8: the work over a closed path is drafted with the circle on its integral and its Source note, and held to both (erratum 6563)', pinned, () => {
  const xml = readFileSync(path.join(checkout, 'modules/m58661/index.cnxml'), 'utf8');
  const notes = KEY_EQUATION_NOTES[`${BUNDLE}:m58661`];
  const warnings = [];
  const page = draftKeyEquations(xml, { warn: (message) => warnings.push(message), notes });
  assert.deepEqual(warnings, []);
  assert.equal(page.match(/\\oint/g).length, 1);
  assert.doesNotMatch(page, /\\int(?![a-z])/);
  const errorsOf = (text) => compareKeyEquations(xml, text, notes).errors;
  assert.deepEqual(errorsOf(page), []);
  assert.match(errorsOf(page.replace(/\*Source note:\*[^\n]*/, '')).join(), /erratum 6563.*no Source note under the table/);
  assert.match(errorsOf(draftKeyEquations(xml)).join(), /stale deviation/, 'the source\'s plain sign leaves the entry unused');
  assert.equal(compareKeyEquations(xml, page).errors.length, 1, 'without the entry');
});

test('a key equation set on aligned rows is the equation on one: only a break before a relation sign is typesetting (Chapter 8)', pinned, () => {
  const xml = readFileSync(path.join(checkout, 'modules/m58661/index.cnxml'), 'utf8');
  const notes = KEY_EQUATION_NOTES[`${BUNDLE}:m58661`];
  const LAST = /^(\| Conservation of energy[^|]*\| )\$[^|]*\$( \|)$/m;
  const page = draftKeyEquations(xml, { notes });
  assert.match(page, LAST);
  const errors = (tex) => compareKeyEquations(xml, page.replace(LAST, (_, name, end) => `${name}$${tex}$${end}`), notes).errors;
  const rows = (first, second) => String.raw`\begin{aligned} ${first} \\ ${second} \end{aligned}`;
  assert.deepEqual(errors(rows(String.raw`0 = W_{\text{nc},AB} &= \Delta(K + U)_{AB}`, String.raw`&= \Delta E_{AB}`)), []);
  // Another value, a lost row, and a break that is before no relation are differences.
  assert.equal(errors(rows(String.raw`0 = W_{\text{nc},AB} &= \Delta(K + U)_{AB}`, String.raw`&= \Delta K_{AB}`)).length, 1);
  assert.equal(errors(String.raw`0 = W_{\text{nc},AB} = \Delta(K + U)_{AB}`).length, 1);
  assert.equal(errors(rows(String.raw`0 = W_{\text{nc},AB} = \Delta(K + U)_{AB} =`, String.raw`\Delta E_{AB}`)).length, 1);
});
