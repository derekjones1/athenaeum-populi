import test from 'node:test';
import assert from 'node:assert/strict';

import { acceptUnprinted } from './source-readings.mjs';

const TEXT = ' as a result of the velocity function being linear the kinetic energy can never be negative and the net force is zero ';
const listed = (answer, accept) => acceptUnprinted({ type: 'textin', answer, accept }, TEXT);

test('acceptUnprinted drops a leading article, as the grader does', () => {
  // The key with a noun after it (4.1, 7.2).
  assert.deepEqual(listed('linear', 'a linear function'), []);
  assert.deepEqual(listed('negative', 'A negative number|less than zero'), ['less than zero']);
  // A member the module prints without the article or with another, and a key that carries one.
  assert.deepEqual(listed('resultant', 'a net force|an velocity function'), []);
  assert.deepEqual(listed('the resultant', 'resultant vector'), []);
});

test('acceptUnprinted still lists an unprinted member, by the words the page writes', () => {
  assert.deepEqual(listed('linear', 'a straight line'), ['a straight line']);
  assert.deepEqual(listed('units', 'the dimensions'), ['the dimensions']);
  // Only a whole word at the start is an article.
  assert.deepEqual(listed('zero', 'another net force|theory'), ['another net force', 'theory']);
});
