// What an agent held before its first write, read off a transcript
// (tools/build/reader-measure.mjs; the chapter 14 report's fix 7, December 1,
// 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { lastLineThrough, linesRead, measureTranscript, runsOf, transcriptsAt } from './reader-measure.mjs';

const usage = (input, read, created) => ({ input_tokens: input, cache_read_input_tokens: read, cache_creation_input_tokens: created, output_tokens: 9 });
const assistant = (id, tokens, ...content) => JSON.stringify({ type: 'assistant', message: { id, usage: usage(...tokens), content } });
const use = (name, input = {}) => ({ type: 'tool_use', name, input });

test('the context at the first write, the peak, and the files read before it', () => {
  const transcript = [
    JSON.stringify({ type: 'user', message: { content: 'read the brief' } }),
    assistant('m1', [2, 0, 30000], use('Read', { file_path: '/repo/docs/brief.md' })),
    // One request logged as two rows: counted once.
    assistant('m2', [2, 30000, 50000], { type: 'thinking' }),
    assistant('m2', [2, 30000, 50000], use('Read', { file_path: '/repo/docs/playbook.md' }), use('Read', { file_path: '/repo/docs/brief.md' })),
    'not json',
    assistant('m3', [5, 80000, 37000], use('Write', { file_path: '/repo/page.md' })),
    assistant('m4', [5, 117000, 180000], use('Read', { file_path: '/repo/later.md' }), use('Edit', {})),
    assistant('m5', [5, 100000, 1000], { type: 'text', text: 'done' }),
  ].join('\n');
  assert.deepEqual(measureTranscript(transcript), {
    requests: 5,
    before: 117005,
    peak: 297005,
    reads: ['/repo/docs/brief.md', '/repo/docs/playbook.md'],
  });
});

test('an agent that wrote nothing has no "before"; a Bash call is not a write', () => {
  const transcript = [assistant('m1', [1, 0, 4000], use('Bash', { command: 'cat > f' })), assistant('m2', [1, 4000, 500], { type: 'text', text: 'report' })].join('\n');
  assert.deepEqual(measureTranscript(transcript), { requests: 2, before: null, peak: 4501, reads: [] });
  assert.deepEqual(measureTranscript(''), { requests: 0, before: null, peak: 0, reads: [] });
});

test('a directory is read for its transcripts, in name order, and nothing else', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'reader-measure-'));
  try {
    for (const name of ['agent-b.jsonl', 'agent-a.jsonl', 'agent-a.meta.json', 'notes.txt']) writeFileSync(path.join(dir, name), '');
    assert.deepEqual(transcriptsAt(dir), [path.join(dir, 'agent-a.jsonl'), path.join(dir, 'agent-b.jsonl')]);
    assert.deepEqual(transcriptsAt(path.join(dir, 'agent-b.jsonl')), [path.join(dir, 'agent-b.jsonl')]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// Chapter 15's first checker of 15.1 opened 240 of the playbook's 3,140
// lines; `--coverage` is the reading that shows it.
test('the lines of a document a transcript opened: Reads and sed ranges, never a grep', () => {
  const doc = 'docs/subjects/chemistry.md';
  const transcript = [
    assistant('m1', [1, 0, 1], use('Read', { file_path: `/repo/${doc}`, offset: 11, limit: 10 })),
    assistant('m2', [1, 0, 1], use('Bash', { command: `cd /repo; sed -n '31,33p;40,41p' ${doc}; sed -n '90,99p' other.md; grep -n rule ${doc}` })),
    assistant('m3', [1, 0, 1], use('Read', { file_path: '/repo/docs/subjects/chemistry-inherited.md' })),
    assistant('m4', [1, 0, 1], use('Read', { file_path: `/repo/${doc}`, offset: 58 })),
  ].join('\n');
  const read = linesRead(transcript, doc, 60);
  assert.deepEqual(runsOf(read), [[11, 20], [31, 33], [40, 41], [58, 60]]);
  assert.equal(linesRead(assistant('m1', [1, 0, 1], use('Read', { file_path: `/repo/${doc}` })), doc, 60).size, 60, 'a Read with no range is the whole file');
  assert.equal(linesRead(assistant('m1', [1, 0, 1], use('Bash', { command: `grep -n "" ${doc}` })), doc, 60).size, 0);
});

test('the required part runs from the top through the named section, its subsections included', () => {
  const markdown = ['# Title', 'a', '## Exercises', 'b', '### Stems', 'c', '## Notation', 'd', '### Signs', 'e', '## Shape rows', 'f'].join('\n');
  assert.equal(lastLineThrough(markdown, 'Notation'), 10);
  assert.equal(lastLineThrough(markdown, 'Stems'), 6);
  assert.equal(lastLineThrough(markdown, 'Shape rows'), 12);
  assert.equal(lastLineThrough(markdown, 'Figures'), null);
});
