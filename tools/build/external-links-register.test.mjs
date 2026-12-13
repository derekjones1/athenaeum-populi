// The pure parts of check-external-links.mjs: classification, retry, and
// the register's rows (offline; December 12, 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, longDate, registerRows, retryAsGet, rowIsDead, serializeRegister, shouldRetry, withoutScheme } from './external-links-register.mjs';

test('a result is classified by its status', () => {
  assert.equal(classify({ status: 200 }), 'ok');
  assert.equal(classify({ status: 404 }), 'dead');
  assert.equal(classify({ status: 410 }), 'dead');
  for (const status of [403, 406, 429]) assert.equal(classify({ status }), 'blocked');
  assert.equal(classify({ status: 500 }), 'error');
  assert.equal(classify({ status: 0, error: 'UND_ERR_CONNECT_TIMEOUT' }), 'unreachable');
});

test('no answer and a 5xx are tried again; a HEAD 404 is asked again as a GET', () => {
  assert.ok(shouldRetry({ status: 0 }) && shouldRetry({ status: 503 }));
  assert.ok(!shouldRetry({ status: 404 }) && !shouldRetry({ status: 403 }));
  assert.ok(retryAsGet(404), 'comtradeplus.un.org and nvlpubs.nist.gov answer HEAD 404 and GET 200');
  assert.ok(!retryAsGet(200));
});

test('the register keeps the rows that are not ok, sorted, in a fixed field order, with a hand-set browser kept', () => {
  const results = [
    { url: 'https://b.example/x', status: 403, finalUrl: 'https://b.example/x', pages: ['p2.md', 'p1.md'] },
    { url: 'http://a.example/', status: 0, error: 'UND_ERR_CONNECT_TIMEOUT', finalUrl: 'http://c.example/', pages: ['p1.md'] },
    { url: 'https://ok.example/', status: 200, pages: ['p1.md'] },
  ];
  const rows = registerRows(results, [{ url: 'https://b.example/x', kind: 'blocked', browser: 'dead' }], '2026-12-12');
  assert.deepEqual(rows.map((row) => row.url), ['http://a.example/', 'https://b.example/x']);
  assert.deepEqual(Object.keys(rows[0]), ['url', 'kind', 'error', 'finalUrl', 'checked', 'pages']);
  assert.deepEqual(rows[1], { url: 'https://b.example/x', kind: 'blocked', status: 403, checked: '2026-12-12', pages: ['p1.md', 'p2.md'], browser: 'dead' });
  assert.ok(rowIsDead(rows[0]) && rowIsDead(rows[1]));
  const again = registerRows([...results].reverse(), rows, '2026-12-12');
  assert.equal(serializeRegister('root', again), serializeRegister('root', rows), 'stable: a re-run with nothing changed writes the same bytes');
  assert.deepEqual(JSON.parse(serializeRegister('root', rows)).rows, rows);
});

test('a footer prints the address without its scheme and the date in words', () => {
  assert.equal(withoutScheme('http://openstax.org/l/16bragg'), 'openstax.org/l/16bragg');
  assert.equal(longDate('2026-12-12'), 'December 12, 2026');
  assert.equal(longDate('2026-11-09'), 'November 9, 2026');
});

test('a row that landed in a browser asks nothing of a page, whatever the script was answered', () => {
  assert.ok(rowIsDead({ url: 'https://a.example/x', kind: 'unreachable', error: 'ERR_SSL' }));
  assert.ok(!rowIsDead({ url: 'https://a.example/x', kind: 'unreachable', error: 'ERR_SSL', browser: 'ok' }));
  assert.ok(!rowIsDead({ url: 'https://a.example/x', kind: 'dead', status: 404, browser: 'ok' }));
  assert.ok(rowIsDead({ url: 'https://a.example/x', kind: 'blocked', status: 403, browser: 'dead' }));
});
