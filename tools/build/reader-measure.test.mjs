// What an agent held before its first write, read off a transcript
// (tools/build/reader-measure.mjs; the chapter 14 report's fix 7, December 1,
// 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SHORTEST_LINE_SOUGHT, filesOpened, lastLineThrough, linesDelivered, linesShort, measureTranscript, readingSets, runsOf, toolResults, transcriptsAt } from './reader-measure.mjs';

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
// lines; `--coverage` is the reading that shows it. It counts what came
// back to the agent, never what a command asked for: in Physics Chapter 9
// six of fourteen authors and checkers were short of up to 502 lines of a
// playbook their commands had named whole.
const result = (text) => JSON.stringify({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 't', content: text }] } });
const parts = (...texts) => JSON.stringify({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 't', content: texts.map((text) => ({ type: 'text', text })) }] } });
const DOCUMENT = Array.from({ length: 40 }, (_, i) => (i % 10 === 4 ? '' : i % 10 === 9 ? '|---|---|' : `- **Rule ${i + 1}.** The page does the ${i + 1}th thing, and says so in its footer.`)).join('\n');
const numbered = (from, to) => DOCUMENT.split('\n').slice(from - 1, to).map((line, i) => `${String(from + i).padStart(6)}→${line}`).join('\n');
const plain = (from, to) => DOCUMENT.split('\n').slice(from - 1, to).join('\n');

test('a line reached the agent when a tool result holds its text, with or without a line number in front', () => {
  const transcript = [
    assistant('m1', [1, 0, 1], use('Read', { file_path: '/repo/docs/playbook.md', offset: 1, limit: 12 })),
    result(numbered(1, 12)),
    assistant('m2', [1, 0, 1], use('Bash', { command: "sed -n '21,24p' docs/playbook.md" })),
    parts(plain(21, 24)),
  ].join('\n');
  assert.deepEqual(toolResults(transcript), [numbered(1, 12), plain(21, 24)]);
  assert.deepEqual(runsOf(linesDelivered(transcript, DOCUMENT)), [[1, 12], [21, 24]]);
  assert.deepEqual(runsOf(linesShort(transcript, DOCUMENT, 24)), [[13, 20]]);
});

test('what a command asked for is not counted: a preview, a cut, or no result at all delivers only the lines it holds', () => {
  // The harness returns a long shell output as a two-kilobyte preview.
  const preview = `<persisted-output>\nOutput too large (30.4KB). Full output saved to: /tmp/x.txt\n\nPreview (first 2KB):\n${plain(1, 3)}\n...\n</persisted-output>`;
  const asked = assistant('m1', [1, 0, 1], use('Bash', { command: "sed -n '1,40p' docs/playbook.md" }));
  assert.deepEqual(runsOf(linesDelivered([asked, result(preview)].join('\n'), DOCUMENT)), [[1, 3]]);
  assert.equal(linesDelivered(asked, DOCUMENT).size, 0, 'a call with no result delivered nothing');
  // `… | head -c N` ends inside a line: that line did not arrive whole.
  const cut = plain(1, 8).slice(0, plain(1, 8).length - 20);
  assert.deepEqual(runsOf(linesDelivered(result(cut), DOCUMENT)), [[1, 7]]);
  // A Read of the whole file that came back whole is the whole file.
  assert.equal(linesShort(result(numbered(1, 40)), DOCUMENT).length, 0);
});

test('a slice a script prints as one string still delivers the lines inside it', () => {
  const slice = DOCUMENT.split('\n').slice(10, 14).join('  ');
  assert.deepEqual(runsOf(linesDelivered(result(`chars 400 to 800: ${slice}`), DOCUMENT)), [[11, 14]]);
});

test('a line cut in two by a script that prints the file so many characters at a time is delivered by the two results together', () => {
  const text = plain(1, 8);
  const at = text.indexOf('The page does the 3th') + 9;
  const transcript = [result(text.slice(0, at)), result(text.slice(at))].join('\n');
  assert.deepEqual(runsOf(linesDelivered(transcript, DOCUMENT)), [[1, 8]]);
  assert.deepEqual(runsOf(linesDelivered(result(text.slice(0, at)), DOCUMENT)), [[1, 2]], 'the first half alone is not the line');
});

test('a line too short to look for is carried by the longer lines on each side of it', () => {
  const lines = DOCUMENT.split('\n');
  assert.ok(lines[4].length < SHORTEST_LINE_SOUGHT && lines[9].length < SHORTEST_LINE_SOUGHT);
  // Lines 1 to 4 arrived, line 6 did not: the blank line 5 is not carried.
  assert.deepEqual(runsOf(linesDelivered(result(plain(1, 4)), DOCUMENT)), [[1, 4]]);
  // Lines 4 and 6 arrived as two separate results: line 5 between them is carried.
  assert.deepEqual(runsOf(linesDelivered([result(plain(4, 4)), result(plain(6, 6))].join('\n'), DOCUMENT)), [[4, 6]]);
  // The table rule is in every result of every table, and proves nothing alone.
  assert.equal(linesDelivered(result('|---|---|'), DOCUMENT).size, 0);
});

test('the reading files of a directory are one set per page and reader, and an agent is paired with the set it opened', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'reader-measure-'));
  try {
    for (const page of ['9.1', '9.2']) mkdirSync(path.join(dir, 'reading', page), { recursive: true });
    const file = (page, name) => path.join(dir, 'reading', page, name);
    writeFileSync(file('9.1', 'author-1.md'), plain(1, 20));
    writeFileSync(file('9.1', 'author-2.md'), plain(21, 40));
    writeFileSync(file('9.1', 'checker-1.md'), plain(1, 40));
    writeFileSync(file('9.1', 'notes.txt'), 'not a reading file');
    writeFileSync(file('9.2', 'author-1.md'), plain(1, 40));
    assert.deepEqual(readingSets(path.join(dir, 'reading')), [
      { page: '9.1', reader: 'author', files: [file('9.1', 'author-1.md'), file('9.1', 'author-2.md')] },
      { page: '9.1', reader: 'checker', files: [file('9.1', 'checker-1.md')] },
      { page: '9.2', reader: 'author', files: [file('9.2', 'author-1.md')] },
    ]);
    // The author of 9.1 read its first file whole and five lines of its second
    // (the file's line 5 is blank, and the line after it never came).
    const short = [
      assistant('m1', [1, 0, 1], use('Read', { file_path: file('9.1', 'author-1.md') })), result(numbered(1, 20)),
      assistant('m2', [1, 0, 1], use('Read', { file_path: file('9.1', 'author-2.md'), limit: 5 })), result(numbered(21, 25)),
    ].join('\n');
    const whole = [assistant('m1', [1, 0, 1], use('Read', { file_path: file('9.1', 'checker-1.md') })), result(numbered(1, 40))].join('\n');
    assert.deepEqual([...filesOpened(short)], [file('9.1', 'author-1.md'), file('9.1', 'author-2.md')]);
    mkdirSync(path.join(dir, 'subagents'));
    writeFileSync(path.join(dir, 'subagents', 'agent-a.jsonl'), short);
    writeFileSync(path.join(dir, 'subagents', 'agent-a.meta.json'), JSON.stringify({ description: 'Author Section 9.1', model: 'opus' }));
    writeFileSync(path.join(dir, 'subagents', 'agent-b.jsonl'), whole);
    const tool = fileURLToPath(new URL('./reader-measure.mjs', import.meta.url));
    let output = '';
    let status = 0;
    try {
      output = execFileSync(process.execPath, [tool, path.join(dir, 'subagents'), '--reading', path.join(dir, 'reading')], { encoding: 'utf8' });
    } catch (error) {
      status = error.status;
      output = error.stdout;
    }
    assert.equal(status, 1, 'an agent short of its reading fails the run');
    assert.match(output, /✗ 9\.1 author \(2 files\): short of author-2\.md lines 5–20 {2}Author Section 9\.1 \(opus\)/);
    assert.match(output, /✓ 9\.1 checker \(1 file\): whole {2}agent-b/);
    assert.match(output, /· 9\.2 author \(1 file\): no agent opened it/);
    // Sabotage the other way: the same agent with its second file whole passes.
    writeFileSync(path.join(dir, 'subagents', 'agent-a.jsonl'), [short, result(plain(21, 40))].join('\n'));
    assert.doesNotThrow(() => execFileSync(process.execPath, [tool, path.join(dir, 'subagents'), '--reading', path.join(dir, 'reading')], { encoding: 'utf8' }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the required part runs from the top through the named section, its subsections included', () => {
  const markdown = ['# Title', 'a', '## Exercises', 'b', '### Stems', 'c', '## Notation', 'd', '### Signs', 'e', '## Shape rows', 'f'].join('\n');
  assert.equal(lastLineThrough(markdown, 'Notation'), 10);
  assert.equal(lastLineThrough(markdown, 'Stems'), 6);
  assert.equal(lastLineThrough(markdown, 'Shape rows'), 12);
  assert.equal(lastLineThrough(markdown, 'Figures'), null);
});
