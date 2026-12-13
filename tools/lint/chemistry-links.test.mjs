// The footer's disclosure of a dead source address and of the WebP figures
// (Chemistry 2e, the links agent of the chapter 21 hardening run, December
// 12, 2026): the address lints read the committed register, never the
// network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { deadLinkUndisclosed, footerOf, LINK_LINTS_ON, registerRowsOnDisk, webpFooterClause } from './chemistry-links.mjs';

const PAGE = 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md';
const ROW = { url: 'http://openstax.org/l/16bragg', kind: 'dead', status: 404, finalUrl: 'http://skuld.bmsc.washington.edu/~merritt/bc530/bragg/', checked: '2026-12-12', pages: [PAGE] };
const body = 'Visit this [site](http://openstax.org/l/16bragg) for the Bragg equation.\n\n';
const page = (footer) => `${body}<small>This section is adapted from … Changes: the figures re-encoded as WebP; ${footer}; and the 15 exercises the source prints no answer for are omitted.</small>\n`;
const run = (text, rows, file = PAGE) => deadLinkUndisclosed(text, [], file, { rows });

test('a dead source address the page prints is disclosed in one footer clause with its short address and a date', () => {
  const hits = run(page('the source’s tables kept'), [ROW]);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /openstax\.org\/l\/16bragg/);
  assert.match(hits[0].message, /December 12, 2026/, 'the message says what to write');
  assert.equal(hits[0].index, body.indexOf('http://openstax.org/l/16bragg'));
  assert.deepEqual(run(page('that link’s short address (openstax.org/l/16bragg) does not land: on December 12, 2026 it redirected to skuld.bmsc.washington.edu/~merritt/bc530/bragg/, which answered 404 (not found), and the link is kept as the source gives it'), [ROW]), []);
  assert.equal(run(page('that link’s short address (openstax.org/l/16bragg) does not land'), [ROW]).length, 1, 'no date');
  assert.equal(run(page('that link (openstax.org/l/16bragg) is kept; it was checked on December 12, 2026'), [ROW]).length, 1, 'the date in another clause');
  assert.deepEqual(run(page('the source’s tables kept'), [ROW], 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md'), [], 'another page');
});

test('an unreachable row is dead; a blocked row asks nothing unless a browser found it dead', () => {
  assert.equal(run(page('none'), [{ ...ROW, kind: 'unreachable', status: undefined, error: 'UND_ERR_CONNECT_TIMEOUT' }]).length, 1);
  assert.deepEqual(run(page('none'), [{ ...ROW, kind: 'blocked', status: 403 }]), []);
  assert.equal(run(page('none'), [{ ...ROW, kind: 'blocked', status: 403, browser: 'dead' }]).length, 1);
  assert.match(run(page('none'), [{ ...ROW, kind: 'blocked', status: 403, browser: 'dead' }])[0].message, /did not land in a browser/);
});

test('a register row whose page no longer prints its address is stale', () => {
  const hits = run(page('none').replace(body, 'Visit this site.\n\n'), [{ ...ROW, kind: 'blocked', status: 403 }]);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /no longer prints it/);
});

test('a footer that says a short address redirected needs its register row, unless the link was replaced', () => {
  const clause = 'that link’s short address (openstax.org/l/16bragg) does not land: on December 12, 2026 it redirected to a page that answered 404';
  const hits = run(page(clause), []);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /no row for it/);
  assert.ok(page(clause).slice(hits[0].index).startsWith('openstax.org/l/16bragg'), 'pointed at the address in the footer');
  assert.deepEqual(run(page('that link’s short address (http://openstax.org/l/16isomers), which on November 24, 2026 redirected through the retired NSF Multimedia Gallery page to the NSF News index, replaced by the same video on YouTube'), []), [], '2.4’s replaced link');
});

test('the footer is the closing small paragraph', () => {
  assert.equal(footerOf('<small>a</small>\n\n<small>b; c</small>').footer, '<small>b; c');
  assert.equal(footerOf('no footer').start, -1);
});

test('a section page with a mediafigure says its figures were re-encoded as WebP', () => {
  const fig = '{{< mediafigure src="chemistry/x" kind="diagram" alt="A drawing." >}}\n{{< /mediafigure >}}\n';
  const file = 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md';
  const hits = webpFooterClause(`${fig}${fig}<small>Changes: the alts rewritten.</small>`, [], file);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /2 mediafigures/);
  assert.deepEqual(webpFooterClause(`${fig}<small>Changes: the figure re-encoded as WebP.</small>`, [], file), []);
  assert.deepEqual(webpFooterClause('<small>Changes: none.</small>', [], file), [], 'no mediafigure');
  assert.deepEqual(webpFooterClause(`${fig}<small>Changes: the image re-encoded for the web.</small>`, [], 'content/physical-sciences/chemistry/16-thermodynamics/_index.md'), [], 'a landing page has its own wording');
});

test('the committed register parses, is sorted, and every page it names exists and prints its address', () => {
  const rows = registerRowsOnDisk();
  assert.ok(rows.length > 0);
  const urls = rows.map((row) => row.url);
  assert.deepEqual(urls, [...urls].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
  for (const row of rows) for (const p of row.pages) assert.ok(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8').includes(row.url), `${p} prints ${row.url}`);
  assert.ok(LINK_LINTS_ON.includes('dead-link-undisclosed') && LINK_LINTS_ON.includes('webp-footer-clause'));
});
