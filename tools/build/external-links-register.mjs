/**
 * The pure parts of check-external-links.mjs: how a probe's result is
 * classified, when it is tried again, and how a run's results become the
 * committed register of addresses that do not answer `ok`
 * (one file per book, `externalLinksRegister` in tools/lib/books.mjs, read
 * offline by tools/lint/chemistry-links.mjs). Nothing here touches the
 * network.
 */
import path from 'node:path';
import { BOOK_PROFILES, bookContentPath } from '../lib/books.mjs';

/**
 * The note at the head of a book's register: the root it was run on, the
 * command that writes it. Chemistry's keeps its last sentence, so a re-run
 * with nothing changed still rewrites only `checked`.
 */
export function registerNote(book) {
  const root = bookContentPath(book);
  const register = book.externalLinksRegister;
  const only = book.subject === 'chemistry'
    ? 'Chemistry only: the other books\' dead links were handled by errata at their completion audits.'
    : `${book.title} only: each physical-sciences book has its own register.`;
  return `External addresses printed under ${root} that did not answer ok when last followed: one row per address, with what it returned (\`kind\`, \`status\` or \`error\`, \`finalUrl\`, the last address reached), the date it was checked, and the pages that print it. Written by \`node tools/build/check-external-links.mjs ${root} --register ${register}\`; a re-run with nothing changed rewrites only \`checked\`. \`blocked\` (403, 406, or 429 to a script) is not dead and asks nothing of a page; a hand-set \`"browser": "dead"\` (someone opened it in a browser and it did not land) is kept across re-runs and makes the lint treat the row as dead, and a hand-set \`"browser": "ok"\` (it landed in a browser, whatever a script was answered) asks nothing of a page. tools/lint/chemistry-links.mjs asks the footer of each page that prints a dead or unreachable address to say what it returned and when. ${only}`;
}

const samePath = (a, b) => path.resolve(a) === path.resolve(b);

/**
 * Why `--register file` may not be written from a run over `root`, or null.
 * The writer replaces the file whole, so a register written from another
 * book's pages would drop every row its own book has (Physics 1 gate
 * rulings, December 23, 2026: the one register was Chemistry's, and a run
 * over Physics 1 would have emptied it of Chemistry's dead links); a run
 * over one chapter would drop the other chapters' rows the same way.
 */
export function registerRefusal(root, register, repositoryRoot = process.cwd()) {
  const at = (target) => path.resolve(repositoryRoot, target);
  const books = Object.values(BOOK_PROFILES);
  const book = books.find((profile) => samePath(at(bookContentPath(profile)), at(root)));
  const owner = books.find((profile) => samePath(at(profile.externalLinksRegister), at(register)));
  if (book && owner === book) return null;
  if (book) return `${root} is ${book.title}, whose register is ${book.externalLinksRegister}, not ${register}`;
  if (owner) return `${register} is ${owner.title}'s register and is replaced whole: run it over ${bookContentPath(owner)}, not ${root}`;
  return `${root} is not the content root of a book that has a register (${books.map(bookContentPath).join(', ')}); --json writes the results of any run`;
}

/** The kind of a probe's result: ok, dead (404/410), blocked (403/406/429), error (another 4xx/5xx), or unreachable (no answer). */
export function classify(result) {
  const status = result.status;
  if (!status) return 'unreachable';
  if (status === 404 || status === 410) return 'dead';
  if (status === 403 || status === 406 || status === 429) return 'blocked';
  if (status >= 400) return 'error';
  return 'ok';
}

/** Whether a result is tried again: no answer, or a server error. */
export const shouldRetry = (result) => !result.status || result.status >= 500;

/** Whether a HEAD answer is repeated as a GET: servers that refuse or mis-answer HEAD (comtradeplus.un.org and nvlpubs.nist.gov answer HEAD 404 and GET 200). */
export const retryAsGet = (status) => status === 404 || status === 405 || status === 410 || status === 403 || status === 406 || status >= 500;

/**
 * Whether a register row asks a page's footer to disclose it. A row someone
 * opened in a browser follows the browser: `dead` did not land, `ok` landed
 * (1.4's scientific-notation review answers a script with a redirect to a
 * bare address that refuses TLS, and a browser with the page).
 */
export const rowIsDead = (row) => row.browser !== 'ok' && (row.kind === 'dead' || row.kind === 'unreachable' || row.browser === 'dead');

/**
 * The register's rows for a run: one per result that is not ok, sorted by
 * URL, its fields in a fixed order, a hand-set `browser` carried over from
 * the previous register's row of the same URL.
 */
export function registerRows(results, previousRows = [], checked) {
  const browser = new Map(previousRows.filter((row) => row.browser).map((row) => [row.url, row.browser]));
  return results
    .filter((result) => (result.kind ?? classify(result)) !== 'ok')
    .map((result) => {
      const row = { url: result.url, kind: result.kind ?? classify(result) };
      if (result.status) row.status = result.status;
      else row.error = String(result.error ?? 'no answer');
      if (result.finalUrl && result.finalUrl !== result.url) row.finalUrl = result.finalUrl;
      row.checked = checked;
      row.pages = [...result.pages].sort();
      if (browser.has(result.url)) row.browser = browser.get(result.url);
      return row;
    })
    .sort((a, b) => (a.url < b.url ? -1 : a.url > b.url ? 1 : 0));
}

/** The register file's text: a header and the rows, one JSON object per row. The note is the root's book's. */
export function serializeRegister(root, rows) {
  const book = Object.values(BOOK_PROFILES).find((profile) => samePath(bookContentPath(profile), root));
  const note = book ? registerNote(book) : `External addresses printed under ${root} that did not answer ok when last followed.`;
  const lines = rows.map((row) => `  ${JSON.stringify(row)}`);
  return `{\n "schemaVersion": 1,\n "note": ${JSON.stringify(note)},\n "root": ${JSON.stringify(root)},\n "rows": [\n${lines.join(',\n')}\n ]\n}\n`;
}

/** The URL without its scheme, as a footer prints it ("openstax.org/l/16bragg"). */
export const withoutScheme = (url) => String(url).replace(/^https?:\/\//, '');

/** "2026-12-12" → "December 12, 2026". */
export function longDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}
