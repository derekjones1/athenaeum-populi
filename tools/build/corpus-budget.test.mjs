import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUDGET_FILE, budgetRow, countWords, entryWords, headroomFor, headroomRule, measure, operativeDocs, sectionNamed, sections, tightened } from './corpus-budget.mjs';

const DOC = [
  '# Book',
  '',
  'one two',
  '',
  '## Exercises',
  '',
  'three four five',
  '',
  '### Stems',
  '',
  'six',
  '',
  '```',
  '## not a heading',
  '```',
  '',
  '## Forms: `token`',
  '',
  'seven eight',
  '',
].join('\n');

test('words are counted as wc -w counts them', () => {
  assert.equal(countWords('a  b\n\nc\t d'), 4);
  assert.equal(countWords(''), 0);
});

test('a section runs to the next heading of its level or higher, and a fenced # is not a heading', () => {
  const found = sections(DOC);
  assert.deepEqual(found.map((s) => s.title), ['Book', 'Exercises', 'Stems', 'Forms: `token`']);
  const exercises = found[1];
  assert.match(exercises.text, /### Stems/);
  assert.match(exercises.text, /## not a heading/, 'the fenced line stays inside its section');
  assert.doesNotMatch(exercises.text, /seven/);
});

test('a reader names a section by its heading or the heading\'s opening words, and exactly one', () => {
  assert.equal(sectionNamed(DOC, 'Forms').title, 'Forms: `token`');
  assert.equal(sectionNamed(DOC, 'Stems').title, 'Stems');
  assert.throws(() => sectionNamed(DOC, 'Hints', 'x.md'), /x\.md: "Hints" names 0 headings/);
  assert.throws(() => sectionNamed('## A one\n\n## A two\n', 'A'), /names 2 headings/);
});

test('an entry is the whole file, only its named sections, or the file without them', () => {
  const whole = countWords(DOC);
  assert.equal(entryWords(DOC), whole);
  const forms = countWords('## Forms: `token`\n\nseven eight');
  assert.equal(entryWords(DOC, { only: ['Forms'] }), forms);
  assert.equal(entryWords(DOC, { except: ['Forms'] }), whole - forms);
  // A subsection named with its parent is dropped once.
  assert.equal(entryWords(DOC, { except: ['Exercises', 'Stems'] }), entryWords(DOC, { except: ['Exercises'] }));
  assert.throws(() => entryWords(DOC, { only: ['Stems'], except: ['Forms'] }), /"only" or "except", not both/);
});

test('the gate fails on a document over budget, a reader over budget, and a document with no budget', () => {
  const docs = ['docs/a.md', 'docs/b.md', 'docs/history/h.md'];
  const readText = (file) => (file === 'docs/a.md' ? DOC : 'one two three');
  const budget = {
    documents: { 'docs/a.md': 100, 'docs/b.md': 3 },
    unbudgeted: { 'docs/history/': 'narrative' },
    readers: { author: { words: 100, reads: [{ file: 'docs/a.md', except: ['Forms'] }, { file: 'docs/b.md' }] } },
  };
  const clean = measure(budget, { docs, readText });
  assert.deepEqual(clean.problems, []);
  assert.equal(clean.readerRows[0].words, entryWords(DOC, { except: ['Forms'] }) + 3);

  const over = measure({ ...budget, documents: { 'docs/a.md': 100, 'docs/b.md': 2 } }, { docs, readText });
  assert.match(over.problems.join('\n'), /docs\/b\.md is 3 words, 1 over its budget of 2/);

  const readerOver = measure({ ...budget, readers: { author: { ...budget.readers.author, words: 5 } } }, { docs, readText });
  assert.match(readerOver.problems.join('\n'), /reader "author" reads \d+ words, \d+ over its budget of 5/);

  const unlisted = measure({ ...budget, documents: { 'docs/a.md': 100 }, readers: {} }, { docs, readText });
  assert.match(unlisted.problems.join('\n'), /docs\/b\.md has no budget/);

  const renamed = measure({ ...budget, readers: { author: { words: 100, reads: [{ file: 'docs/a.md', only: ['Hints'] }] } } }, { docs, readText });
  assert.match(renamed.problems.join('\n'), /reader "author": docs\/a\.md: "Hints" names 0 headings/);

  const stale = measure({ ...budget, documents: { ...budget.documents, 'docs/gone.md': 10 } }, { docs, readText });
  assert.match(stale.problems.join('\n'), /budgets docs\/gone\.md, which does not exist/);

  const deadExemption = measure({ ...budget, unbudgeted: { 'docs/history/': 'x', 'docs/old/': 'y' } }, { docs, readText, fileExists: () => true });
  assert.match(deadExemption.problems.join('\n'), /exempts docs\/old\/, which matches no document/);
  // A gitignored local file is exempt by name and absent in CI: not a stale exemption.
  const localOnly = measure({ ...budget, unbudgeted: { 'docs/history/': 'x', 'docs/local.md': 'gitignored' } }, { docs, readText, fileExists: () => false });
  assert.deepEqual(localOnly.problems, []);
});

const RULE = { percent: 3, roundTo: 50, duePercent: 50 };

test('the headroom is a share of the consolidated size, rounded up, and never less than one step', () => {
  assert.equal(headroomFor(34309, RULE), 1050);
  assert.equal(headroomFor(7062, RULE), 250);
  assert.equal(headroomFor(5000, RULE), 150, 'an exact multiple is not rounded further');
  assert.equal(headroomFor(90, RULE), 50, 'a short brief still has room for a sentence');
  assert.equal(headroomFor(34309, { percent: 0, roundTo: 50 }), 0);
  assert.deepEqual(headroomRule({}), { percent: 0, roundTo: 1, duePercent: 100 }, 'a budget file with no headroom gives none');
  assert.deepEqual(headroomRule({ headroom: { percent: 3 } }), { percent: 3, roundTo: 1, duePercent: 50 });
  assert.throws(() => headroomRule({ headroom: { percent: -1 } }), /"headroom\.percent" must be a share/);
  assert.throws(() => headroomRule({ headroom: { percent: 40 } }), /"headroom\.percent" must be a share/);
  assert.throws(() => headroomRule({ headroom: { percent: 3, roundTo: 0 } }), /"headroom\.roundTo"/);
  assert.throws(() => headroomRule({ headroom: { percent: 3, duePercent: 0 } }), /"headroom\.duePercent"/);
});

test('a row says what is spent, is due at half its headroom, and is over only past all of it', () => {
  const row = (words) => budgetRow({ file: 'a.md', words, size: 7062 }, RULE);
  assert.deepEqual(row(7100), { file: 'a.md', words: 7100, size: 7062, headroom: 250, limit: 7312, spent: 38, due: false, over: false });
  assert.equal(row(7000).spent, 0, 'under its size a document has spent nothing');
  assert.equal(row(7186).due, false, '124 of 250');
  assert.equal(row(7187).due, true, '125 of 250 is half');
  assert.equal(row(7312).due, true, 'the last word of the headroom');
  assert.equal(row(7312).over, false);
  const past = row(7313);
  assert.equal(past.over, true);
  assert.equal(past.due, false, 'over is not due: the run consolidates before it commits');
  assert.equal(past.spent, 250, 'never more than the headroom');
  // With no headroom every size is a hard limit and nothing is ever due.
  const hard = budgetRow({ file: 'a.md', words: 10, size: 10 }, headroomRule({}));
  assert.equal(hard.limit, 10);
  assert.equal(hard.due, false);
});

test('the gate passes a document inside its headroom, names the ones due, and fails past the headroom', () => {
  const docs = ['docs/a.md', 'docs/b.md'];
  const words = (n) => Array.from({ length: n }, () => 'w').join(' ');
  const budget = {
    documents: { 'docs/a.md': 1000, 'docs/b.md': 1000 },
    readers: { author: { words: 2000, reads: [{ file: 'docs/a.md' }, { file: 'docs/b.md' }] } },
    headroom: { percent: 3, roundTo: 50, duePercent: 50 },
  };
  const at = (a, b) => measure(budget, { docs, readText: (file) => words(file === 'docs/a.md' ? a : b) });

  const spending = at(1020, 1000);
  assert.deepEqual(spending.problems, []);
  assert.deepEqual(spending.due, [], '20 of 50 is not half');
  assert.equal(spending.documentRows.find((row) => row.file === 'docs/a.md').spent, 20);
  assert.equal(spending.readerRows[0].spent, 20);
  assert.equal(spending.readerRows[0].headroom, 100, 'a reader keeps the same share of what it reads');

  const due = at(1025, 1030);
  assert.deepEqual(due.problems, [], 'a document due for consolidation does not fail the gate');
  assert.deepEqual(due.due.map((row) => row.file || row.name), ['docs/a.md', 'docs/b.md', 'author']);

  const over = at(1051, 1000);
  assert.equal(over.problems.length, 1);
  assert.match(over.problems[0], /docs\/a\.md is 1051 words, 1 over its budget of 1050 \(1000 consolidated \+ 50 of headroom\): consolidate it back to 1000 words/);

  // A reader's headroom is a share of its own size, so it can be spent while
  // each document it reads is still inside its own.
  const tighter = { ...budget, readers: { author: { ...budget.readers.author, words: 1990 } } };
  const readerOver = measure(tighter, { docs, readText: () => words(1050) });
  assert.equal(readerOver.problems.length, 1);
  assert.match(readerOver.problems[0], /reader "author" reads 2100 words, 10 over its budget of 2090 \(1990 consolidated \+ 100 of headroom\)/);
});

test('tightening lowers a consolidated size to the words in use and never raises one', () => {
  const budget = { documents: { 'a.md': 1000, 'b.md': 100, 'c.md': 500 }, readers: { r: { words: 900, reads: [] }, s: { words: 900, reads: [] } } };
  const { next, changes } = tightened(budget, {
    documentRows: [{ file: 'a.md', words: 412, size: 1000 }, { file: 'b.md', words: 100, size: 100 }, { file: 'c.md', words: 520, size: 500 }],
    readerRows: [{ name: 'r', words: 501, size: 900 }, { name: 's', words: 930, size: 900 }],
  });
  assert.deepEqual(next.documents, { 'a.md': 412, 'b.md': 100, 'c.md': 500 }, 'a document with headroom spent keeps its size');
  assert.equal(next.readers.r.words, 501);
  assert.equal(next.readers.s.words, 900);
  assert.equal(changes.length, 2);
  assert.equal(budget.documents['a.md'], 1000, 'the budget passed in is not changed');
});

test('the committed budget accounts for every operative document, and each reader names live sections', () => {
  // The numbers themselves are held by `npm run corpus:budget` (part of
  // `npm test`); here the file's shape: every document is budgeted or
  // exempt with a reason, and every reader's list resolves.
  const budget = JSON.parse(readFileSync(new URL(`../../${BUDGET_FILE}`, import.meta.url), 'utf8'));
  for (const [pattern, reason] of Object.entries(budget.unbudgeted)) {
    assert.ok(typeof reason === 'string' && reason.length > 15, `${pattern} is exempt with a reason`);
  }
  const { problems } = measure(budget);
  const structural = problems.filter((problem) => !/over its budget/.test(problem));
  assert.deepEqual(structural, []);
  assert.ok(operativeDocs().includes('docs/briefs/consolidate.md'));
  for (const [name, reader] of Object.entries(budget.readers)) {
    assert.ok(reader.reads.length && Number.isInteger(reader.words), `reader "${name}" has a list and a budget`);
  }
  // One rule gives every document and every reader its headroom: no list of
  // the documents that keep some, which a new book would have to be added
  // to by hand and which left the run recipes with none.
  assert.deepEqual(Object.keys(budget.headroom).sort(), ['duePercent', 'percent', 'roundTo']);
  const rule = headroomRule(budget);
  assert.ok(rule.percent > 0, 'every document keeps headroom');
  const { documentRows, readerRows } = measure(budget);
  for (const row of [...documentRows, ...readerRows]) {
    assert.ok(row.headroom >= rule.roundTo, `${row.file || row.name} has room for a sentence`);
  }
});
