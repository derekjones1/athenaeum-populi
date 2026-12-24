// The pure parts of check-external-links.mjs: classification, retry, and
// the register's rows (offline; December 12, 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOK_PROFILES } from '../lib/books.mjs';
import { classify, longDate, registerNote, registerRefusal, registerRows, retryAsGet, rowIsDead, serializeRegister, shouldRetry, withoutScheme } from './external-links-register.mjs';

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

// Physics 1 gate rulings, December 23, 2026: the one register was
// Chemistry's, and the writer replaces the file whole.
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHEMISTRY = BOOK_PROFILES['physical-sciences/chemistry'];
const PHYSICS = BOOK_PROFILES['physical-sciences/physics-1'];
const refusal = (root, register) => registerRefusal(root, register, repositoryRoot);

test('a register is written only from its own book\'s whole content root', () => {
  assert.equal(refusal('content/physical-sciences/chemistry', 'data/verification/external-links.json'), null);
  assert.equal(refusal('content/physical-sciences/physics-1/', './data/verification/external-links-physics-1.json'), null, 'however the paths are written');
  assert.equal(refusal(path.join(repositoryRoot, 'content/physical-sciences/physics-1'), path.join(repositoryRoot, PHYSICS.externalLinksRegister)), null);
  assert.match(refusal('content/physical-sciences/physics-1', 'data/verification/external-links.json'), /Physics 1, whose register is data\/verification\/external-links-physics-1\.json/);
  assert.match(refusal('content/physical-sciences/chemistry', PHYSICS.externalLinksRegister), /Chemistry 2e, whose register is data\/verification\/external-links\.json/);
  assert.match(refusal('content', 'data/verification/external-links.json'), /Chemistry 2e's register and is replaced whole/);
  assert.match(refusal('content/physical-sciences/chemistry/09-gases', 'data/verification/external-links.json'), /replaced whole/, 'one chapter would drop the others\' rows');
  assert.match(refusal('content/math/precalculus', 'out.json'), /not the content root of a book that has a register/);
});

// Run in a throwaway tree with no address in it: were the refusal ever lost,
// this test must fail there, not follow links and empty the real register.
test('the refusal ends the run before a link is followed, and leaves the register as it was', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'external-links-'));
  try {
    mkdirSync(path.join(dir, 'content/physical-sciences/physics-1'), { recursive: true });
    mkdirSync(path.join(dir, 'data/verification'), { recursive: true });
    const register = path.join(dir, CHEMISTRY.externalLinksRegister);
    writeFileSync(register, '{ "rows": [] }');
    const run = (file) => spawnSync(process.execPath, [path.join(repositoryRoot, 'tools/build/check-external-links.mjs'), 'content/physical-sciences/physics-1', '--register', file], { cwd: dir, encoding: 'utf8' });
    const refused = run(CHEMISTRY.externalLinksRegister);
    assert.equal(refused.status, 2);
    assert.match(refused.stderr, /no register written/);
    assert.equal(refused.stdout, '');
    assert.equal(readFileSync(register, 'utf8'), '{ "rows": [] }');
    assert.equal(run(PHYSICS.externalLinksRegister).status, 0, 'its own register is written');
    assert.equal(JSON.parse(readFileSync(path.join(dir, PHYSICS.externalLinksRegister), 'utf8')).root, 'content/physical-sciences/physics-1');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the note names the book it was run on, and Chemistry\'s register keeps its bytes', () => {
  const physics = JSON.parse(serializeRegister('content/physical-sciences/physics-1', []));
  assert.equal(physics.note, registerNote(PHYSICS));
  assert.match(physics.note, /printed under content\/physical-sciences\/physics-1 .*--register data\/verification\/external-links-physics-1\.json`.*Physics 1 only/);
  assert.doesNotMatch(physics.note, /Chemistry|content\/physical-sciences\/chemistry/);
  const register = path.join(repositoryRoot, CHEMISTRY.externalLinksRegister);
  const text = readFileSync(register, 'utf8');
  const { root, rows } = JSON.parse(text);
  assert.equal(serializeRegister(root, rows), text);
});
