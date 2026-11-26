import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUDGET_FILE, countWords, entryWords, measure, operativeDocs, sectionNamed, sections, tightened } from './corpus-budget.mjs';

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

test('tightening lowers a budget to the next hundred above the words in use and never raises one', () => {
  const budget = { documents: { 'a.md': 1000, 'b.md': 100 }, readers: { r: { words: 900, reads: [] } } };
  const { next, changes } = tightened(budget, {
    documentRows: [{ file: 'a.md', words: 412, limit: 1000 }, { file: 'b.md', words: 100, limit: 100 }],
    readerRows: [{ name: 'r', words: 501, limit: 900 }],
  });
  assert.deepEqual(next.documents, { 'a.md': 500, 'b.md': 100 });
  assert.equal(next.readers.r.words, 600);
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
});
