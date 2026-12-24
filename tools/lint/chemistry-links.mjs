/**
 * Chemistry lints on external addresses and the footer's figure clause
 * (December 12, 2026, the links agent of the chapter 21 hardening run). The
 * same shape as chemistry-ch21.mjs: each is a function of one page's text,
 * its items, and its filename, returning `[{ index, message }]`;
 * `LINK_LINTS_ON` lists the ones lints-leaks.mjs runs on a Chemistry page.
 *
 * The address lints read only the committed register,
 * data/verification/external-links.json, which
 * `node tools/build/check-external-links.mjs content/physical-sciences/chemistry --register data/verification/external-links.json`
 * writes from the network; the lint never touches it, so `npm test` stays
 * offline. Each book has its own register (`externalLinksRegister`,
 * tools/lib/books.mjs; December 23, 2026, Physics 1 gate rulings): the
 * writer replaces the file whole, so one file for two books would drop the
 * other's rows. A register not yet written is an empty one.
 */
import { existsSync, readFileSync } from 'node:fs';
import { BOOK_PROFILES, bookContentPath, bookProfileOf, reviewChapterOf, sectionOfPage } from '../lib/books.mjs';
import { longDate, rowIsDead, withoutScheme } from '../build/external-links-register.mjs';

const registerCache = new Map();
/** The rows of a book's committed register (Chemistry's by default); none where the file is not written. */
export function registerRowsOnDisk(book = BOOK_PROFILES['physical-sciences/chemistry']) {
  const register = book.externalLinksRegister;
  if (!registerCache.has(register)) {
    const file = new URL(`../../${register}`, import.meta.url);
    registerCache.set(register, existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).rows ?? [] : []);
  }
  return registerCache.get(register);
}

/** A page's path from its book on ("physical-sciences/chemistry/…"), however the caller spelled it; null outside these books. */
const bookPath = (file) => {
  const book = bookProfileOf(file);
  if (!book) return null;
  const name = String(file).replace(/\\/g, '/');
  return name.slice(name.lastIndexOf(`${book.key}/`));
};

/** The page's footer: its closing `<small>` paragraph, with where it starts. */
export function footerOf(text) {
  const start = String(text).lastIndexOf('<small>');
  if (start === -1) return { start: -1, footer: '' };
  const end = String(text).indexOf('</small>', start);
  return { start, footer: String(text).slice(start, end === -1 ? undefined : end) };
}

const DATE = /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b/;

/**
 * A dead or unreachable address the page prints is disclosed in its
 * footer: one clause (between semicolons) prints the address without its
 * scheme and the date it was checked; a register row whose page no longer
 * prints its address is stale; a footer clause that says an
 * `openstax.org/l/…` address returned or redirected, and does not say the
 * link was replaced, has a register row.
 */
export function deadLinkUndisclosed(text, items, filename = '', { rows: given } = {}) {
  const page = bookPath(filename);
  if (!page) return [];
  const book = bookProfileOf(filename);
  const register = book.externalLinksRegister;
  const rows = given ?? registerRowsOnDisk(book);
  const { start, footer } = footerOf(text);
  const clauses = footer.split(';');
  const hits = [];
  const mine = rows.filter((row) => row.pages.some((p) => bookPath(p) === page));
  for (const row of mine) {
    const at = String(text).indexOf(row.url);
    if (at === -1) {
      hits.push({ index: Math.max(start, 0), message: `${row.url} is in ${register} for this page, which no longer prints it: re-run \`node tools/build/check-external-links.mjs ${bookContentPath(book)} --register ${register}\`` });
      continue;
    }
    if (!rowIsDead(row)) continue;
    const short = withoutScheme(row.url);
    if (clauses.some((clause) => clause.includes(short) && DATE.test(clause))) continue;
    const returned = row.status ? `answered ${row.status}` : `did not answer (${row.error})`;
    hits.push({ index: at, message: `${row.url} ${row.browser === 'dead' ? 'did not land in a browser' : `${row.finalUrl ? `redirected to ${withoutScheme(row.finalUrl)}, which ` : ''}${returned}`} (${register}, checked ${row.checked}): keep the source's link and words, and say in one footer clause what the address (${short}) returned and on what date — "on ${longDate(row.checked)} it redirected to …, which …, and the link is kept as the source gives it"` });
  }
  const registered = new Set(rows.map((row) => withoutScheme(row.url)));
  let offset = start;
  for (const clause of clauses) {
    for (const m of clause.matchAll(/openstax\.org\/l\/[A-Za-z0-9_-]+/g)) {
      if (!/\b(?:returned|redirected)\b/.test(clause) || /\breplaced\b/.test(clause) || registered.has(m[0])) continue;
      hits.push({ index: offset + m.index, message: `the footer says ${m[0]} returned or redirected, and ${register} has no row for it: the link was fixed (drop the clause) or the register was not rewritten (re-run ${book.subject === 'chemistry' ? 'check-external-links with --register' : `\`node tools/build/check-external-links.mjs ${bookContentPath(book)} --register ${register}\``})` });
    }
    offset += clause.length + 1;
  }
  return hits;
}

/** A section page, or a Chapter Review page, with a `mediafigure` says in its footer that its figures were re-encoded as WebP. A redrawn graph (`apfigure`) is not a raster and is not counted. */
export function webpFooterClause(text, items, filename = '') {
  if (!sectionOfPage(filename) && reviewChapterOf(filename) === null) return [];
  const count = (String(text).match(/\{\{<\s*mediafigure\b/g) ?? []).length;
  if (!count) return [];
  const { start, footer } = footerOf(text);
  if (/re-encoded as WebP/.test(footer)) return [];
  return [{ index: Math.max(start, 0), message: `the page has ${count} mediafigure${count === 1 ? '' : 's'} and its footer does not say "re-encoded as WebP": add a clause in its siblings' words ("the ${count} figures re-encoded as WebP and marked as …"), the number counted from the page's mediafigures` }];
}

export const LINK_LINTS = Object.freeze({
  'dead-link-undisclosed': deadLinkUndisclosed,
  'webp-footer-clause': webpFooterClause,
});

/**
 * Both on. Measured December 12, 2026 on every Chemistry page: before the
 * footers were written, dead-link-undisclosed 4 hits on 3 pages (10.6,
 * 12.7, 21.4 twice) and webp-footer-clause 2 (16.4, 20.1); after, 0.
 */
export const LINK_LINTS_ON = Object.freeze(['dead-link-undisclosed', 'webp-footer-clause']);
