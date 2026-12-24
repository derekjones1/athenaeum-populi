import test from 'node:test';
import assert from 'node:assert/strict';
import { gradedBlock, gradedGroupStarts } from './graded-block.mjs';

const cut = (text) => { const block = gradedBlock(text); return block && text.slice(...block); };

test('a section page\'s block is Practice, to the next heading or the end', () => {
  const text = 'Body.\n\n## Key terms\n\n- a\n\n## Practice\n\n### One\n\nx\n\n### Two\n\ny\n\n## After\n\nz\n';
  assert.equal(cut(text), '## Practice\n\n### One\n\nx\n\n### Two\n\ny\n\n');
  assert.deepEqual(gradedGroupStarts(text).map((at) => text.slice(at, at + 7)), ['### One', '### Two']);
  assert.ok(cut('## Practice\n\nx\n').endsWith('x\n'));
});

test('a Chapter Review page\'s block is its two problem headings, whatever their capitals', () => {
  const text = 'Lead.\n\n## Key equations\n\n| a | b |\n\n## Additional problems\n\nx\n\n## Challenge problems\n\ny\n';
  assert.equal(cut(text), text.slice(text.indexOf('## Additional')));
  assert.deepEqual(gradedGroupStarts(text).map((at) => text.slice(at, at + 13)), ['## Additional', '## Challenge ']);
  assert.equal(cut(text.replace('## Additional problems\n\nx\n\n', '')), '## Challenge problems\n\ny\n');
  assert.equal(cut(text.replace('Additional problems', 'Additional Problems')).slice(0, 13), '## Additional');
  assert.equal(cut(`${text}\n## Summary\n\nz\n`), `${text.slice(text.indexOf('## Additional'))}\n`);
});

test('a page with neither has no block', () => {
  assert.equal(gradedBlock('Body.\n\n## Summary\n\nText.\n'), null);
  assert.deepEqual(gradedGroupStarts('Body.\n'), []);
});
