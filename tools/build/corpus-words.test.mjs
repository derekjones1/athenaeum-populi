import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WORDS_FILE, countRow, countWords, entryWords, measure, operativeDocs, recorded, sectionNamed, sections } from './corpus-words.mjs';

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

test('a count above the recorded one is no problem; a document with no entry, a stale entry, and a dead section are', () => {
  const docs = ['docs/a.md', 'docs/b.md', 'docs/history/h.md'];
  const readText = (file) => (file === 'docs/a.md' ? DOC : 'one two three');
  const counts = {
    documents: { 'docs/a.md': 100, 'docs/b.md': 3 },
    uncounted: { 'docs/history/': 'narrative' },
    readers: { author: { words: 100, reads: [{ file: 'docs/a.md', except: ['Forms'] }, { file: 'docs/b.md' }] } },
  };
  const clean = measure(counts, { docs, readText });
  assert.deepEqual(clean.problems, []);
  assert.equal(clean.readerRows[0].words, entryWords(DOC, { except: ['Forms'] }) + 3);

  // No number is a limit: a document, and a reader, far past what was recorded.
  const grown = measure({ ...counts, documents: { 'docs/a.md': 1, 'docs/b.md': 1 }, readers: { author: { ...counts.readers.author, words: 1 } } }, { docs, readText });
  assert.deepEqual(grown.problems, []);
  assert.equal(grown.documentRows.find((row) => row.file === 'docs/b.md').change, 2);
  assert.ok(grown.readerRows[0].change > 0);

  const unlisted = measure({ ...counts, documents: { 'docs/a.md': 100 }, readers: {} }, { docs, readText });
  assert.match(unlisted.problems.join('\n'), /docs\/b\.md has no entry/);

  const renamed = measure({ ...counts, readers: { author: { words: 100, reads: [{ file: 'docs/a.md', only: ['Hints'] }] } } }, { docs, readText });
  assert.match(renamed.problems.join('\n'), /reader "author": docs\/a\.md: "Hints" names 0 headings/);

  const stale = measure({ ...counts, documents: { ...counts.documents, 'docs/gone.md': 10 } }, { docs, readText });
  assert.match(stale.problems.join('\n'), /counts docs\/gone\.md, which does not exist/);

  const twice = measure({ ...counts, documents: { ...counts.documents, 'docs/history/h.md': 3 } }, { docs, readText });
  assert.match(twice.problems.join('\n'), /lists docs\/history\/h\.md under both "documents" and "uncounted"/);

  const deadExemption = measure({ ...counts, uncounted: { 'docs/history/': 'x', 'docs/old/': 'y' } }, { docs, readText, fileExists: () => true });
  assert.match(deadExemption.problems.join('\n'), /exempts docs\/old\/, which matches no document/);
  // A gitignored local file is exempt by name and absent in CI: not a stale exemption.
  const localOnly = measure({ ...counts, uncounted: { 'docs/history/': 'x', 'docs/local.md': 'gitignored' } }, { docs, readText, fileExists: () => false });
  assert.deepEqual(localOnly.problems, []);
});

test('a row is the words in use, the words recorded, and the change between them', () => {
  assert.deepEqual(countRow({ file: 'a.md', words: 7100, recorded: 7062 }), { file: 'a.md', words: 7100, recorded: 7062, change: 38 });
  assert.equal(countRow({ file: 'a.md', words: 7000, recorded: 7062 }).change, -62);
  assert.equal(countRow({ name: 'author', words: 10, recorded: 10, parts: [] }).change, 0);
});

test('recording sets a named document, and every reader of it, to the words in use — up or down — and touches nothing else', () => {
  const counts = {
    documents: { 'a.md': 1000, 'b.md': 100, 'c.md': 500 },
    readers: { r: { words: 900, reads: [] }, s: { words: 900, reads: [] }, t: { words: 50, reads: [] } },
  };
  const result = {
    documentRows: [{ file: 'a.md', words: 412, recorded: 1000 }, { file: 'b.md', words: 130, recorded: 100 }, { file: 'c.md', words: 520, recorded: 500 }],
    readerRows: [
      { name: 'r', words: 501, recorded: 900, parts: [{ file: 'a.md', words: 412 }] },
      { name: 's', words: 930, recorded: 900, parts: [{ file: 'b.md', words: 130 }] },
      { name: 't', words: 70, recorded: 50, parts: [{ file: 'c.md', words: 70 }] },
    ],
  };
  const { next, changes } = recorded(counts, result, ['a.md', 'b.md']);
  assert.deepEqual(next.documents, { 'a.md': 412, 'b.md': 130, 'c.md': 500 }, 'a document not named keeps its recorded words');
  assert.equal(next.readers.r.words, 501);
  assert.equal(next.readers.s.words, 930, 'a consolidation that leaves a reader longer records that too');
  assert.equal(next.readers.t.words, 50, 'a reader of no named document is not recorded');
  assert.equal(changes.length, 4);
  assert.equal(counts.documents['a.md'], 1000, 'the counts passed in are not changed');
  assert.throws(() => recorded(counts, result, ['docs/none.md']), /docs\/none\.md is no document of data\/corpus-words\.json/);
});

test('the committed counts account for every operative document, each reader names live sections, and no number is a limit', () => {
  const counts = JSON.parse(readFileSync(new URL(`../../${WORDS_FILE}`, import.meta.url), 'utf8'));
  for (const [pattern, reason] of Object.entries(counts.uncounted)) {
    assert.ok(typeof reason === 'string' && reason.length > 15, `${pattern} is exempt with a reason`);
  }
  // The whole gate: a broken map fails, a size never does.
  assert.deepEqual(measure(counts).problems, []);
  assert.ok(operativeDocs().includes('docs/briefs/consolidate.md'));
  for (const [name, reader] of Object.entries(counts.readers)) {
    assert.ok(reader.reads.length && Number.isInteger(reader.words), `reader "${name}" has a list and a recorded count`);
  }
  // The word budget and its headroom are gone, and nothing in the file can bring a limit back.
  assert.deepEqual(Object.keys(counts).sort(), ['//', 'documents', 'readers', 'uncounted']);
  // The tool's own text names no flag that failed a run on a size.
  const tool = readFileSync(new URL('./corpus-words.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(tool, /--due|--tighten|over its budget/);
});
