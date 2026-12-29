// The Physics reading list (physics-reading.mjs): who reads each section of
// docs/subjects/physics.md, and the reading files it writes for each page's
// author and checker. A section read on demand is a rule an author meets
// only if the files hold it, so the map, the word count's reader lists, and
// the briefs are held together here, the triggers are held to pages whose
// forms are known, and the files are held to the text they copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sectionNamed, sections } from '../build/corpus-words.mjs';
import {
  ASKS_A_DRAWING, CHECKER_SECTION, CONTRACTS, FILE_LIMIT, FORM_READING, INHERITED, MEASURED_ON_A_DRAWING, ON_DEMAND, OTHER_READERS, PLAYBOOK, READERS, SPECIMEN,
  chapters, exceptList, formatReadingList, numberedItem, pageKey, piecesOf, playbookFor, readingAdded, readingFiles, readingList, readingOwed, readingParts,
  runFactsByPage, sectionMap, sectionsOnDemand, shortcodeContract, writeReadingFiles,
} from './physics-reading.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const squash = (text) => text.replace(/\s+/g, ' ');

test('every section the map names is one heading of the Physics playbook, and every other section is read whole', () => {
  const playbook = read(PLAYBOOK);
  const titles = sections(playbook).map((section) => section.title);
  const named = [...ON_DEMAND, ...OTHER_READERS].map((entry) => entry.section);
  assert.equal(new Set(named).size, named.length, 'no section is named twice');
  for (const name of named) {
    assert.equal(titles.filter((title) => title === name).length, 1, `"${name}" is exactly one heading of ${PLAYBOOK}: a renamed heading is renamed in physics-reading.mjs and in data/corpus-words.json`);
  }
  const map = sectionMap(playbook);
  assert.ok(map.length >= 25, `the map has a row for each ## and ### section (${map.length})`);
  // The author is the reader the map takes the most from; the checker keeps what `keeps` names.
  assert.deepEqual(map.filter((row) => row.reads !== 'whole').map((row) => row.title), exceptList(playbook, 'author'));
  const kept = OTHER_READERS.filter((entry) => (entry.keeps ?? []).includes('checker')).map((entry) => entry.section);
  assert.deepEqual(kept, ['Source gates'], 'the one section that is the checker’s and not the author’s');
  assert.deepEqual(exceptList(playbook, 'checker'), exceptList(playbook, 'author').filter((name) => !kept.includes(name)));
  assert.throws(() => exceptList(playbook, 'solver'), /no such reader/);
  // The sections an author cannot write a section page without stay whole.
  for (const title of ['Decided', 'Answer shapes: the forms ruled on the grader', 'Several questions in one stem', 'Stems, closings, and displays', 'The figures of a measured key', 'The value of $g$', 'Worked examples and body claims', 'The practice floor and fillers', 'Figures', 'The footer', 'Lints']) {
    assert.equal(map.find((row) => row.title === title)?.reads, 'whole', `"${title}" is read whole`);
  }
  // A `##` row counts its own words only, so the rows sum to the document below its first heading.
  const below = playbook.slice(playbook.indexOf('\n## '));
  assert.equal(map.reduce((sum, row) => sum + row.words, 0), below.match(/\S+/g).length);
});

test('the word count gives each Physics reader the playbook less exactly the sections the map takes from it', () => {
  const counts = JSON.parse(read('data/corpus-words.json'));
  for (const [reader, name] of [['author', 'Physics section author'], ['checker', 'Physics section checker']]) {
    const entry = counts.readers[name]?.reads.find((item) => item.file === PLAYBOOK);
    assert.ok(entry, `${name} reads ${PLAYBOOK}`);
    assert.deepEqual(entry.except, exceptList(undefined, reader), `${name}: "except" is the map of physics-reading.mjs for the ${reader}, in the playbook's order`);
    // What Physics takes from Chemistry is read on its own page, whole; chemistry.md itself is opened on demand and is in neither list.
    assert.deepEqual(counts.readers[name].reads.filter((item) => /^docs\/subjects\/(?:physics-inherited|chemistry)\.md$/.test(item.file)), [{ file: 'docs/subjects/physics-inherited.md' }], `${name} reads docs/subjects/physics-inherited.md whole, and no section of chemistry.md`);
  }
});

test('the author and checker briefs send their reader to the reading files, and the recipe writes and measures them', () => {
  for (const [reader, brief] of [['author', 'docs/briefs/physics/author.md'], ['checker', 'docs/briefs/physics/checker.md']]) {
    const text = squash(read(brief));
    assert.ok(text.includes(`$SP/reading/<N.M>/${reader}-1.md`), `${brief} names its reader's files`);
    assert.ok(/each with ONE call of the Read tool/.test(text), `${brief} says how a file is read`);
    assert.ok(/Never read them through the shell/.test(text), `${brief} says how a file is not read`);
    // A section opened on demand is one the tool's triggers can miss: the brief names each, and says to open one the set lacks.
    for (const { section } of ON_DEMAND) assert.ok(text.includes(`"${section}"`), `${brief} names "${section}"`);
    assert.ok(/read that section then/.test(text), `${brief} says to open a section the files lack`);
    for (const form of FORM_READING) assert.ok(text.includes(`\`${form.file}\`, "${form.section}"`), `${brief} names ${form.file}, "${form.section}"`);
  }
  const recipe = squash(read('docs/briefs/physics/run.md'));
  assert.ok(recipe.includes('node tools/source/physics-reading.mjs <chapter> --write $SP/reading --run-facts $SP/run-facts.md'), 'run.md gives the command that writes the files');
  assert.ok(/npm run reader:measure -- .* --reading \$SP\/reading/.test(recipe), 'run.md gives the command that measures what reached each agent');
  const template = read('docs/briefs/physics/run-facts-template.md');
  assert.ok(/^# PAGE N\.M — /m.test(template) && /^# PAGE Chapter N+ Review /m.test(template), 'the template has a block per page');
  // The template's own blocks pass the reader that the tool runs on the run facts.
  const facts = runFactsByPage(template.replace(/^# PAGE N\.M — /m, '# PAGE 2.4 — ').replace(/^# PAGE Chapter N+ Review /m, '# PAGE Chapter 2 Review '));
  assert.deepEqual([...facts.pages.keys()], ['2.4', '2-review']);
  for (const page of facts.pages.keys()) assert.doesNotThrow(() => readingAdded(facts.pages.get(page), page), `the template's block for ${page} has a "## Reading list"`);
});

test('a stem that measures on a drawing, and one that asks for a drawing, are told from ordinary stems', () => {
  for (const stem of ['Use a graphical method to find the resultant.', 'Solve graphically.', 'Use a ruler and a protractor.', 'Draw the vectors to scale.']) {
    assert.ok(MEASURED_ON_A_DRAWING.test(stem), stem);
  }
  for (const stem of ['Find the resultant of the two displacements.', 'The photograph shows a ruling pen.', 'What is the scale reading?']) {
    assert.ok(!MEASURED_ON_A_DRAWING.test(stem), stem);
  }
  for (const stem of ['Sketch the velocity-versus-time graph.', 'Draw a free-body diagram of the crate.', 'Illustrate your solution by graphing.', 'Construct the position function and plot it.']) {
    assert.ok(ASKS_A_DRAWING.test(stem), stem);
  }
  for (const stem of ['The photograph shows a paragraph of text.', 'A car is drawn along by a rope.', 'How far does the withdrawn piston move?']) {
    assert.ok(!ASKS_A_DRAWING.test(stem), stem);
  }
});

test('the list opens the sections that the finished chapters needed, and none on a page with neither form', () => {
  const module = (id) => read(`sources/openstax/osbooks-university-physics-bundle/modules/${id}/index.cnxml`);
  const list = (chapter) => Object.fromEntries(readingList(chapter).map((row) => [row.page, row.sections.map((section) => section.name)]));
  const two = list(2);
  // 2.1's keys are measured on a construction; 2.4 keys neither a construction nor a drawing.
  assert.deepEqual(two['2.1'], ['Answers measured on a drawing']);
  assert.deepEqual(two['2.4'], []);
  assert.ok(two['Chapter 2 Review'].includes('The Chapter Review page') && two['Chapter 2 Review'].includes('The Chapter Review page’s gates'));
  // 3.3's keyed answer is a graph, the playbook's own instance.
  assert.ok(list(3)['3.3'].includes('Answers that are a drawing'));
  // 4.5 has the most answers that are a figure (free-body and velocity diagrams).
  assert.ok(list(4)['4.5'].includes('Answers that are a drawing'));
  // A section page never opens the review's sections.
  assert.ok(!sectionsOnDemand(module(chapters()[1].sectionModuleIds[3]), 'section').some((name) => name.startsWith('The Chapter Review page')));
  // Every chapter has its review row, last, in the module that holds the chapter-level problems.
  for (const chapter of chapters()) {
    const rows = readingList(chapter.chapter);
    assert.equal(rows.length, chapter.sectionModuleIds.length + 1, `Chapter ${chapter.chapter}: one row per section and one for the review`);
    assert.equal(rows.at(-1).page, `Chapter ${chapter.chapter} Review`);
    assert.ok(rows.at(-1).sections.some((section) => section.name === 'The Chapter Review page'));
  }
  assert.match(formatReadingList(readingList(2)), /^- 2\.1 \(m58277\): "Answers measured on a drawing" \(\d+ words\)\n- 2\.2 /);
  assert.match(formatReadingList(readingList(2)), /\n- 2\.4 \(m58280\): none\n/);
});

// ── The reading files ──────────────────────────────────────────────────────

/** Run facts for Chapter 2 with a block for each page: what is every page's, then `blocks` by page. */
const runFacts = (blocks = {}) => [
  '# Run facts — Physics 1, Chapter 2',
  '',
  '## Facts',
  '',
  '- A fact that is every page’s: COMMON-FACT.',
  '',
  ...readingList(2).flatMap(({ page }) => {
    const key = pageKey(page);
    return [`# PAGE ${page}${page.startsWith('Chapter') ? ' (m58284)' : ' — A title (m5827x)'}`, '', ...(blocks[key] ?? ['## Reading list', '', '- none', '', '## Decisions', '', `1. A decision of ${key} alone: OWN-${key}.`]), ''];
  }),
  '# Amendments after the readers',
  '',
  '- An amendment, which every page’s readers get: AMENDMENT.',
  '',
].join('\n');

test('the run facts are cut by page: what stands outside a page’s block is every page’s', () => {
  const facts = runFactsByPage(runFacts());
  assert.deepEqual([...facts.pages.keys()], ['2.1', '2.2', '2.3', '2.4', '2-review']);
  const own = facts.forPage('2.2');
  assert.ok(own.includes('COMMON-FACT') && own.includes('OWN-2.2') && own.includes('AMENDMENT'), 'the common lines, the page’s block, and the amendments');
  for (const other of ['2.1', '2.3', '2.4', '2-review']) assert.ok(!own.includes(`OWN-${other}`), `not the block of ${other}`);
  assert.ok(own.indexOf('COMMON-FACT') < own.indexOf('OWN-2.2') && own.indexOf('OWN-2.2') < own.indexOf('AMENDMENT'), 'in the file’s order');
  assert.ok(facts.forPage('2-review').includes('OWN-2-review'));
  assert.throws(() => facts.forPage('2.9'), /no "# PAGE" block for 2\.9 \(they have: 2\.1, /);
  assert.throws(() => runFactsByPage('# PAGE two point one\n\ntext\n'), /names no page/);
  assert.throws(() => runFactsByPage('# PAGE 2.1 — A\n\nx\n\n# PAGE 2.1 — B\n\ny\n'), /two "# PAGE" blocks for 2\.1/);
  // Run facts with no block at all are every page's, and a page asked for is refused.
  assert.throws(() => runFactsByPage('## Facts\n\n- one\n').forPage('2.1'), /no "# PAGE" block for 2\.1 \(they have: none\)/);
  assert.equal(pageKey('Chapter 9 Review'), '9-review');
  assert.equal(pageKey('9.6'), '9.6');
});

test('a bullet of the reading list names a section, the rows of "Shape rows", or the numbered items of a list, and any other bullet that names a document is refused', () => {
  const block = (...bullets) => ['# PAGE 2.4 — A title', '', '## Reading list', '', ...bullets, '', '## Decisions', '', '1. One.'].join('\n');
  assert.deepEqual(readingAdded(block('- none')), []);
  assert.deepEqual(readingAdded(block(
    '- `docs/subjects/math.md`, "Vectors"',
    '- `docs/subjects/chemistry.md`, "Shape rows": `number`,',
    '  `explanation`',
    '- `docs/subjects/calculus.md`, "Rulings on item shapes", 13',
    '- `docs/subjects/calculus.md`, "Rulings on item shapes", 13, 14',
    '- First, in what you read whole: "Decided", 2.',
  )), [
    { file: 'docs/subjects/math.md', section: 'Vectors', rows: null, items: null },
    { file: 'docs/subjects/chemistry.md', section: 'Shape rows', rows: ['number', 'explanation'], items: null },
    { file: 'docs/subjects/calculus.md', section: 'Rulings on item shapes', rows: null, items: [13] },
    { file: 'docs/subjects/calculus.md', section: 'Rulings on item shapes', rows: null, items: [13, 14] },
  ]);
  assert.throws(() => readingAdded('# PAGE 2.4 — A title\n\n## Decisions\n\n1. One.\n', '2.4'), /2\.4 has no "## Reading list"/);
  // A slip in a bullet that names a document is not a section left unread.
  for (const slip of ['- `docs/subjects/math.md` "Vectors"', '- `docs/subjects/math.md`, Vectors', '- `docs/subjects/math.md`, "Vectors" and "Static figures"', '- `docs/subjects/math.md`: "Vectors"']) {
    assert.throws(() => readingAdded(block(slip), '2.4'), /none of the three forms/, slip);
  }
  assert.throws(() => readingAdded(block('- `docs/subjects/no-such.md`, "Vectors"'), '2.4'), /no such document docs\/subjects\/no-such\.md/);
  assert.throws(() => readingAdded(block('- `docs/subjects/math.md`, "Vectors": `number`'), '2.4'), /rows are named only for `docs\/subjects\/chemistry\.md`, "Shape rows"/);
  assert.throws(() => readingAdded(block('- `docs/subjects/chemistry.md`, "Shape rows": number'), '2.4'), /names no row/);
});

test('a numbered item is cut whole, from its number to the next item', () => {
  const rulings = sectionNamed(read('docs/subjects/calculus.md'), 'Rulings on item shapes', 'docs/subjects/calculus.md').text;
  const thirteen = numberedItem(rulings, 13);
  assert.match(thirteen, /^13\. \*\*An ask whose printed answer is an explanation or a proof\*\*/);
  assert.ok(!/^14\. /m.test(thirteen) && !/^12\. /m.test(thirteen), 'one item');
  assert.ok(thirteen.split('\n').length > 3, 'with its indented lines');
  const lines = rulings.split('\n');
  const from = lines.findIndex((line) => line.startsWith('13. '));
  const to = lines.findIndex((line) => line.startsWith('14. '));
  assert.equal(thirteen, lines.slice(from, to).join('\n').replace(/\s+$/, ''), 'word for word');
  assert.throws(() => numberedItem(rulings, 99999, 'calculus.md, "Rulings on item shapes"'), /calculus\.md, "Rulings on item shapes" has no item 99999/);
  assert.equal(numberedItem('1. One\n   more\n2. Two\n', 1), '1. One\n   more');
  assert.equal(numberedItem('1. One\n2. Two\n\n## Next\n\ntext\n', 2), '2. Two');
});

test('a block that rules a vector row or a proof owes the rules for it, and the files are refused until it lists them', () => {
  const rows = (row) => ['## Shape rows', '', '| Unit | Row |', '|---|---|', `| P 1 | \`${row}\` |`];
  const block = (list, row) => ['# PAGE 2.4 — A title', '', '## Reading list', '', ...list, '', ...rows(row)].join('\n');
  const owed = (list, row) => readingOwed(block(list, row), readingAdded(block(list, row))).map((form) => form.bullet);
  assert.deepEqual(owed(['- none'], 'number'), []);
  assert.deepEqual(owed(['- none'], 'vector'), ['- `docs/subjects/math.md`, "Vectors"']);
  assert.deepEqual(owed(['- none'], 'whole-number-vector'), ['- `docs/subjects/math.md`, "Vectors"']);
  assert.deepEqual(owed(['- `docs/subjects/math.md`, "Vectors"'], 'vector'), []);
  assert.deepEqual(owed(['- none'], 'proof'), ['- `docs/subjects/calculus.md`, "Rulings on item shapes", 13']);
  assert.deepEqual(owed(['- `docs/subjects/calculus.md`, "Rulings on item shapes", 13'], 'proof'), []);
  assert.deepEqual(owed(['- `docs/subjects/calculus.md`, "Rulings on item shapes", 14'], 'proof'), ['- `docs/subjects/calculus.md`, "Rulings on item shapes", 13'], 'another item of the list is not the one');
  // A note in the list that names the row is not the block ruling it.
  assert.deepEqual(owed(['- First, in what you read whole: `vector`.'], 'number'), []);
  // Every row keyed as a vector owes the vector rules, and a graph reading its section; the row of "Shape rows" is not that section.
  const [vectors] = FORM_READING;
  for (const row of vectors.rows) assert.deepEqual(owed(['- none'], row), ['- `docs/subjects/math.md`, "Vectors"'], row);
  assert.deepEqual(owed(['- none'], 'vector-along-a-line'), [], 'keyed with a signed number');
  assert.deepEqual(owed(['- none'], 'graph-reading'), ['- `docs/subjects/chemistry.md`, "Graph readings"']);
  assert.deepEqual(owed(['- `docs/subjects/chemistry.md`, "Shape rows": `graph-reading`'], 'graph-reading'), ['- `docs/subjects/chemistry.md`, "Graph readings"']);
  assert.deepEqual(owed(['- `docs/subjects/chemistry.md`, "Graph readings"'], 'graph-reading'), []);
  // The list is the playbook's: each row of "Answer shapes" that is keyed in angle brackets, or under the `vector` row's form.
  const shapes = sectionNamed(read(PLAYBOOK), 'Answer shapes: the forms ruled on the grader', PLAYBOOK).text;
  const table = [...shapes.matchAll(/^\| `([a-z0-9-]+)` \| [^|]* \| (.*) \|\s*$/gm)].map(([, name, build]) => ({ name, build }));
  assert.ok(table.length >= 30, `the table of answer shapes is read (${table.length} rows)`);
  const keyedAsVector = table.filter(({ build }) => /keyed in angle brackets|keyed `\\langle|under the `vector` row[’']s form/.test(build)).map(({ name }) => name);
  assert.deepEqual([...vectors.rows].sort(), keyedAsVector.sort(), 'FORM_READING lists every row keyed as a vector, and no other');
  const facts = runFacts({ '2.4': ['## Reading list', '', '- none', '', ...rows('vector')] });
  assert.throws(() => readingParts({ page: '2.4', reader: 'author', runFacts: facts, opened: [] }), /2\.4: its block of the run facts rules `vector`, and its "Reading list" lacks the rules for it — add:\n {2}- `docs\/subjects\/math\.md`, "Vectors"/);
  assert.doesNotThrow(() => readingParts({ page: '2.3', reader: 'author', runFacts: facts, opened: [] }), 'another page’s set is not held up by it');
});

test('a reader’s set holds, word for word, what that reader reads: the page’s run facts, the playbook less the map’s sections, what the book inherits, what the block lists, and the reader’s own parts', () => {
  const facts = runFacts({
    '2.2': ['## Reading list', '', '- `docs/subjects/chemistry.md`, "Shape rows": `number`', '- `docs/subjects/math.md`, "Vectors"', '- `docs/subjects/calculus.md`, "Rulings on item shapes", 13', '', '## Shape rows', '', '| Unit | Row |', '|---|---|', '| P 1 | `vector` |', '| P 2 | `proof` |'],
  });
  const playbook = read(PLAYBOOK);
  const parts = (reader, page = '2.2', opened = []) => readingParts({ page, reader, runFacts: facts, opened });
  const author = parts('author');
  const checker = parts('checker');
  const sources = (set) => set.map((part) => part.source.replace(/[,:;].*$/s, ''));
  assert.deepEqual(sources(author), ['the run facts', PLAYBOOK, ...INHERITED, 'docs/subjects/chemistry.md', 'docs/subjects/math.md', 'docs/subjects/calculus.md', 'the shortcode contracts', SPECIMEN]);
  assert.deepEqual(sources(checker), ['the run facts', PLAYBOOK, ...INHERITED, 'docs/subjects/chemistry.md', 'docs/subjects/math.md', 'docs/subjects/calculus.md', CHECKER_SECTION.file]);
  assert.throws(() => parts('solver'), /no such reader "solver"/);

  // The run facts: every page's lines and this page's block, and no other page's.
  assert.ok(author[0].text.includes('COMMON-FACT') && author[0].text.includes('`vector`') && !author[0].text.includes('OWN-2.1'));
  assert.equal(author[0].text, checker[0].text);

  // The playbook: every line of every section the reader keeps, and no heading of a section the map takes from it.
  const titles = (text) => text.split('\n').filter((line) => /^#{2,3} /.test(line)).map((line) => line.replace(/^#+ /, ''));
  for (const [reader, set] of [['author', author], ['checker', checker]]) {
    const except = exceptList(playbook, reader);
    assert.deepEqual(titles(set[1].text), titles(playbook).filter((title) => !except.includes(title)), `${reader}: the headings left are the playbook's less the map's`);
    const kept = new Set(set[1].text.split('\n'));
    for (const section of sections(playbook).filter((entry) => entry.level >= 2 && !except.includes(entry.title))) {
      const inner = sections(playbook).filter((other) => other.start > section.start && other.end <= section.end && except.includes(other.title));
      const lines = playbook.split('\n').filter((_, index) => index >= section.start && index < section.end && !inner.some((other) => index >= other.start && index < other.end));
      for (const line of lines) assert.ok(kept.has(line), `${reader}: a line of "${section.title}" is missing: ${line.slice(0, 80)}`);
    }
  }
  assert.ok(checker[1].text.includes('\n### Source gates\n') && !author[1].text.includes('\n### Source gates\n'), '"Source gates" is the checker’s');
  assert.equal(playbookFor([], playbook, 'author').replace(/\s+$/, ''), author[1].text);

  // A section opened on demand comes with its lines, for the page that opens it and for no other.
  const opened = parts('author', '2.1', ['Answers measured on a drawing']);
  assert.ok(opened[1].text.includes('\n### Answers measured on a drawing\n') && !author[1].text.includes('\n### Answers measured on a drawing\n'));
  assert.match(opened[1].source, /opened for this page: "Answers measured on a drawing"/);
  const review = parts('checker', '2-review', ['The Chapter Review page', 'The Chapter Review page’s gates']);
  assert.ok(review[1].text.includes('\n## The Chapter Review page\n') && review[1].text.includes('\n### The Chapter Review page’s gates\n'));

  // What the book inherits is whole; the listed rows, section, and item are the documents' own text.
  INHERITED.forEach((file, index) => assert.equal(author[2 + index].text, read(file).replace(/\s+$/, ''), `${file} is whole`));
  assert.match(author[4].text, /^### `number`\n\n/);
  assert.equal(author[5].text, sectionNamed(read('docs/subjects/math.md'), 'Vectors', 'docs/subjects/math.md').text.replace(/\s+$/, ''));
  assert.match(author[6].text, /^13\. \*\*An ask whose printed answer/);
  assert.equal(checker.at(-1).text, sectionNamed(read(CHECKER_SECTION.file), CHECKER_SECTION.section, CHECKER_SECTION.file).text.replace(/\s+$/, ''));
  for (const name of CONTRACTS) assert.ok(author.at(-2).text.includes(shortcodeContract(name)), `the contract of ${name}`);
  assert.equal(author.at(-1).text, read(SPECIMEN).replace(/\s+$/, ''));

  // A bullet may open an on-demand section of the playbook the tool did not, and nothing else of it.
  const by = (bullet) => runFacts({ '2.4': ['## Reading list', '', bullet] });
  assert.ok(readingParts({ page: '2.4', reader: 'author', runFacts: by('- `docs/subjects/physics.md`, "Answers that are a drawing"'), opened: [] })[1].text.includes('\n## Answers that are a drawing\n'));
  assert.throws(() => readingParts({ page: '2.4', reader: 'author', runFacts: by('- `docs/subjects/physics.md`, "Tools"'), opened: [] }), /"Tools" of docs\/subjects\/physics\.md is another reader’s section/);
  assert.throws(() => readingParts({ page: '2.4', reader: 'author', runFacts: by('- `docs/subjects/physics.md`, "Decided"'), opened: [] }), /"Decided" of docs\/subjects\/physics\.md is read whole already/);
  assert.throws(() => readingParts({ page: '2.4', reader: 'author', runFacts: by('- `docs/subjects/chemistry.md`, "Shape rows": `no-such-row`'), opened: [] }), /has no row `no-such-row`/);
});

test('a text is cut into pieces no longer than a file, at a heading where it can be, and the pieces are the text', () => {
  const text = ['## One', 'a'.repeat(30), '', '## Two', '```', '## not a heading', '```', 'b'.repeat(30), '', '### Two point one', 'c'.repeat(30), '', '## Three', 'd'.repeat(30)].join('\n');
  assert.deepEqual(piecesOf(text, 10_000), [text]);
  for (const limit of [120, 90, 60, 45]) {
    const pieces = piecesOf(text, limit);
    assert.ok(pieces.length > 1 && pieces.every((piece) => piece.length <= limit), `no piece is longer than ${limit}`);
    assert.equal(pieces.join('\n'), text, `the pieces are the text (${limit})`);
  }
  // A cut falls before a `##` heading where one fits, and never before a heading-like line inside a fence.
  const pieces = piecesOf(text, 120);
  assert.ok(pieces.slice(1).every((piece) => /^## (?:Two|Three)$/m.test(piece.split('\n')[0])), 'each later piece opens with a ## heading');
  assert.throws(() => piecesOf('x'.repeat(50), 20), /a line of 50 characters is longer than a reading file \(20\)/);
});

test('the files of a set are numbered, each no longer than one Read returns, and together they hold every line of every part', () => {
  const facts = runFacts();
  for (const reader of READERS) {
    const files = readingFiles({ page: '2.4', reader, runFacts: facts, opened: [] });
    assert.ok(files.length >= 4, `${reader}: the set is several files (${files.length})`);
    files.forEach((text, index) => {
      assert.ok(text.length <= FILE_LIMIT, `${reader}-${index + 1}.md is ${text.length} characters, over ${FILE_LIMIT}`);
      assert.ok(text.startsWith(`READING FILE ${index + 1} OF ${files.length} — Physics 1, Section 2.4 — for the ${reader}\n`), 'the head says which file of how many, and for whom');
      assert.match(text, new RegExp(`\`${reader}-1\\.md\` to \`${reader}-${files.length}\\.md\`\\), each with ONE call of the Read tool`));
      assert.match(text, index + 1 < files.length ? new RegExp(`═════ END OF FILE ${index + 1} OF ${files.length} — read \`${reader}-${index + 2}\\.md\` next ═════\\n$`) : /— the set is complete ═════\n$/);
    });
    const held = new Set(files.join('\n').split('\n'));
    for (const part of readingParts({ page: '2.4', reader, runFacts: facts, opened: [] })) {
      for (const line of part.text.split('\n')) assert.ok(held.has(line), `${reader}: a line of "${part.source.slice(0, 60)}" is in no file: ${line.slice(0, 80)}`);
      assert.ok(files.some((text) => text.includes(`═════ ${part.source} ═════`)), `${reader}: "${part.source.slice(0, 60)}" is named above its text`);
    }
    // A part that runs past a file is named again where it goes on.
    assert.ok(files.slice(1).some((text) => /═════ CONTINUED: /.test(text)), 'a part continued in the next file says so');
  }
  assert.match(readingFiles({ page: '2-review', reader: 'checker', runFacts: facts, opened: [] })[0], /^READING FILE 1 OF \d+ — Physics 1, the Chapter 2 Review page — for the checker\n/);
});

test('the files of a chapter are written one folder a page, and a folder is written afresh', () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'physics-reading-'));
  try {
    const written = writeReadingFiles(2, directory, runFacts());
    assert.deepEqual(readdirSync(directory).sort(), ['2-review', '2.1', '2.2', '2.3', '2.4']);
    assert.equal(written.length, 10, 'five pages, two readers');
    for (const row of written) {
      const names = readdirSync(path.join(directory, row.page)).filter((name) => name.startsWith(`${row.reader}-`));
      assert.equal(names.length, row.files, `${row.page}/${row.reader}: ${row.files} files on disk`);
      assert.ok(row.words > 20_000, `${row.page}/${row.reader}: the set is the reader's whole reading (${row.words} words)`);
    }
    // The page that opens a section on demand has it; its neighbour does not.
    const set = (page, reader) => readdirSync(path.join(directory, page)).filter((name) => name.startsWith(`${reader}-`)).map((name) => readFileSync(path.join(directory, page, name), 'utf8')).join('\n');
    assert.ok(set('2.1', 'author').includes('\n### Answers measured on a drawing\n') && !set('2.4', 'author').includes('\n### Answers measured on a drawing\n'));
    assert.ok(set('2-review', 'checker').includes('\n## The Chapter Review page\n'));
    // A second writing with fewer parts leaves no file of the first behind.
    const before = readdirSync(path.join(directory, '2.4')).length;
    writeReadingFiles(2, directory, runFacts());
    assert.equal(readdirSync(path.join(directory, '2.4')).length, before);
    // A chapter split over two runs: a page with no block gets no folder, and the folder of an earlier writing goes.
    const cut = (facts, page) => facts.slice(0, facts.indexOf(`# PAGE ${page}`)) + facts.slice(facts.indexOf('# PAGE', facts.indexOf(`# PAGE ${page}`) + 1));
    const half = writeReadingFiles(2, directory, cut(runFacts(), '2.3'));
    assert.deepEqual(readdirSync(directory).sort(), ['2-review', '2.1', '2.2', '2.4']);
    assert.deepEqual(half.filter((row) => !row.files).map((row) => row.page), ['2.3']);
    // Two refused blocks are named in one error, and no folder is touched: the earlier writing stands whole.
    const standing = readdirSync(directory).sort();
    const stamp = readFileSync(path.join(directory, '2.1', 'author-1.md'), 'utf8');
    const twoFaults = runFacts({ 2.2: ['It keys a `vector`.', '', '## Reading list', '', '- none'], 2.4: ['It keys a `proof`.', '', '## Reading list', '', '- none'] });
    assert.throws(() => writeReadingFiles(2, directory, twoFaults), (error) => /2 pages’ blocks are refused, and no file was written/.test(error.message) && /2\.2: its block of the run facts rules `vector`/.test(error.message) && /2\.4: its block of the run facts rules `proof`/.test(error.message));
    assert.deepEqual(readdirSync(directory).sort(), standing);
    assert.equal(readFileSync(path.join(directory, '2.1', 'author-1.md'), 'utf8'), stamp);
    // Run facts with no block for the chapter, or with a block for a page it does not have, are refused.
    assert.throws(() => writeReadingFiles(2, directory, '# Run facts\n\n## Facts\n'), /no "# PAGE" block for any page of Chapter 2/);
    assert.throws(() => writeReadingFiles(2, directory, runFacts().replace('# PAGE 2.3', '# PAGE 3.3')), /block for 3\.3, and Chapter 2 has the pages/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
