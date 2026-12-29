// The Physics reading list (physics-reading.mjs): who reads each section of
// docs/subjects/physics.md. A section read on demand is a rule an author
// meets only if the list names it, so the map, the word count's reader
// lists, and the briefs are held together here, and the triggers are held to
// pages whose forms are known.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sections } from '../build/corpus-words.mjs';
import {
  ASKS_A_DRAWING, MEASURED_ON_A_DRAWING, ON_DEMAND, OTHER_READERS, PLAYBOOK,
  chapters, exceptList, formatReadingList, readingList, sectionMap, sectionsOnDemand,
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
    assert.equal(titles.filter((title) => title === name).length, 1, `"${name}" is exactly one heading of ${PLAYBOOK}: a renamed heading is renamed in physics-reading.mjs, in data/corpus-words.json, and in the author and checker briefs`);
  }
  const map = sectionMap(playbook);
  assert.ok(map.length >= 25, `the map has a row for each ## and ### section (${map.length})`);
  assert.deepEqual(map.filter((row) => row.reads !== 'whole').map((row) => row.title), exceptList(playbook));
  // The sections an author cannot write a section page without stay whole.
  for (const title of ['Decided', 'Answer shapes: the forms ruled on the grader', 'Stems, closings, and displays', 'The figures of a measured key', 'The value of $g$', 'Worked examples and body claims', 'Figures', 'The footer', 'Lints', 'Source gates', 'Open, for Derek']) {
    assert.equal(map.find((row) => row.title === title)?.reads, 'whole', `"${title}" is read whole`);
  }
  // A `##` row counts its own words only, so the rows sum to the document below its first heading.
  const below = playbook.slice(playbook.indexOf('\n## '));
  assert.equal(map.reduce((sum, row) => sum + row.words, 0), below.match(/\S+/g).length);
});

test('the word count gives both Physics readers the playbook less exactly the sections the map names', () => {
  const counts = JSON.parse(read('data/corpus-words.json'));
  for (const reader of ['Physics section author', 'Physics section checker']) {
    const entry = counts.readers[reader]?.reads.find((item) => item.file === PLAYBOOK);
    assert.ok(entry, `${reader} reads ${PLAYBOOK}`);
    assert.deepEqual(entry.except, exceptList(), `${reader}: "except" is the map of physics-reading.mjs, in the playbook's order`);
    // What Physics takes from Chemistry is read on its own page, whole; chemistry.md itself is opened on demand and is in neither list.
    assert.deepEqual(counts.readers[reader].reads.filter((item) => /^docs\/subjects\/(?:physics-inherited|chemistry)\.md$/.test(item.file)), [{ file: 'docs/subjects/physics-inherited.md' }], `${reader} reads docs/subjects/physics-inherited.md whole, and no section of chemistry.md`);
  }
});

test('the author and checker briefs name every section they do not read whole, and the run facts carry the list', () => {
  for (const brief of ['docs/briefs/physics/author.md', 'docs/briefs/physics/checker.md']) {
    const text = squash(read(brief));
    for (const name of exceptList()) {
      assert.ok(text.includes(`"${name}"`), `${brief} names "${name}": a section an agent is not told about is one it reads whole or never`);
    }
    assert.ok(text.includes('"Reading list"'), `${brief} sends its reader to the run facts' reading list`);
    assert.ok(/read that section then/.test(text), `${brief} says to open a section the list missed`);
  }
  for (const file of ['docs/briefs/physics/run-facts-template.md', 'docs/briefs/physics/run.md']) {
    assert.ok(squash(read(file)).includes('node tools/source/physics-reading.mjs <chapter>'), `${file} names the tool that prints the list`);
  }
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
