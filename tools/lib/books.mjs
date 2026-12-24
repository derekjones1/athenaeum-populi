/**
 * The physical-sciences books, as data: what a gate needs to know about the
 * book a page belongs to.
 *
 * Chemistry 2e was the shelf's first book, and the gates written for it
 * named it — a content root, a link path, an appendix letter range, the
 * section its Source notes cite — in forty-odd places. University Physics
 * Volume 1 ("Physics 1") is the second, built on the same page, so each of
 * those gates reads its book from here instead (docs/subjects/physics.md,
 * "Engine and gate work"; ruled gate by gate on December 23, 2026).
 * Physics 2 and Physics 3 are added as rows when each is pinned.
 *
 *   const book = bookProfileOf(filename);   // null outside these books
 *   book.subject === 'physics'
 *   sectionsOfBook(book).get('2.1')         // { file, url, title }
 *   linkedBookFile('/physical-sciences/physics-1/02-vectors/', book)
 *
 * A rule about chemical notation asks `book.subject === 'chemistry'`; a rule
 * about the page both books share asks only that `book` is not null.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bookKeyOf } from './content.mjs';

const REPOSITORY_ROOT = fileURLToPath(new URL('../../', import.meta.url));
const letters = (from, to) => Array.from({ length: to.charCodeAt(0) - from.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(from.charCodeAt(0) + i));

/**
 * One row per book, keyed "shelf/book" (`bookKeyOf`).
 *
 * - `subject` — whose notation rules the book takes: `chemistry` (`\ce`,
 *   formulas, state symbols) or `physics` (vectors, SI units).
 * - `lockBook` / `bundle` — the book's key and bundle in
 *   data/openstax/source-lock.json; `bundleDir` is that bundle's checkout.
 * - `sourceName` — the source's own name, as the frontmatter description
 *   and the footer print it.
 * - `appendixLetters` — the appendices the book has; `lookupLetters` those
 *   whose page is a table a body link opens over the section (`lookup:
 *   true`). Physics 1's are set when its appendices are authored.
 * - `significantFiguresSection` — the section a corrected key's Source note
 *   cites for the figures of a result.
 * - `externalLinksRegister` — the register `check:external-links
 *   --register` writes for the book and the footer lint reads offline. One
 *   file per book: the writer replaces the file whole.
 * - `playbook` — the document an error message sends the author to.
 * - `chapterReview` — for a book whose chapters end in a Chapter Review page
 *   (`chapter-review.md`), what the page's footer prints of the source: its
 *   address on openstax.org and its authors. null: the book has no such page.
 */
export const BOOK_PROFILES = Object.freeze({
  'physical-sciences/chemistry': Object.freeze({
    key: 'physical-sciences/chemistry',
    subject: 'chemistry',
    lockBook: 'chemistry',
    bundle: 'chemistry-bundle',
    bundleDir: 'sources/openstax/osbooks-chemistry-bundle',
    title: 'Chemistry 2e',
    sourceName: 'OpenStax Chemistry 2e',
    appendixLetters: Object.freeze(letters('A', 'M')),
    lookupLetters: Object.freeze(letters('C', 'M')),
    significantFiguresSection: Object.freeze({ number: '1.5', title: 'Measurement Uncertainty, Accuracy, and Precision', path: '01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision' }),
    externalLinksRegister: 'data/verification/external-links.json',
    playbook: 'docs/subjects/chemistry.md',
    figureDifferences: 'correction',
    chapterReview: null,
  }),
  'physical-sciences/physics-1': Object.freeze({
    key: 'physical-sciences/physics-1',
    subject: 'physics',
    lockBook: 'physics-1',
    bundle: 'university-physics-bundle',
    bundleDir: 'sources/openstax/osbooks-university-physics-bundle',
    title: 'Physics 1',
    sourceName: 'OpenStax University Physics Volume 1',
    appendixLetters: Object.freeze(letters('A', 'G')),
    lookupLetters: Object.freeze(['A', 'B', 'C', 'D', 'G']),
    significantFiguresSection: Object.freeze({ number: '1.6', title: 'Significant Figures', path: '01-units-and-measurement/06-significant-figures' }),
    externalLinksRegister: 'data/verification/external-links-physics-1.json',
    playbook: 'docs/subjects/physics.md',
    figureDifferences: 'footer',
    chapterReview: Object.freeze({ slug: 'university-physics-volume-1', authors: 'William Moebs, Samuel J. Ling, Jeff Sanny' }),
  }),
});

/** Every profile's key, in the table's order. */
export const PHYSICAL_SCIENCES_BOOKS = Object.freeze(Object.keys(BOOK_PROFILES));

/** The profile of the book a page belongs to, or null for a page of any other book. */
export function bookProfileOf(filename) {
  return BOOK_PROFILES[bookKeyOf(String(filename ?? ''))] ?? null;
}

/** The subject of a page's book — `chemistry`, `physics` — or '' outside these books. */
export const subjectOf = (filename) => bookProfileOf(filename)?.subject ?? '';

/** `/physical-sciences/physics-1/`: the site-root path every link into the book starts with. */
export const bookUrlRoot = (book) => `/${book.key}/`;

/** `content/physical-sciences/physics-1`, relative to the repository. */
export const bookContentPath = (book) => `content/${book.key}`;

/** The book's content directory on disk. */
export const bookContentRoot = (book, repositoryRoot = REPOSITORY_ROOT) => path.join(repositoryRoot, 'content', ...book.key.split('/'));

/** The site-root path of one appendix's folder: `/physical-sciences/physics-1/appendices/`. */
export const bookAppendixUrl = (book) => `${bookUrlRoot(book)}appendices/`;

/** A character class of the book's appendix letters, for a pattern: `A-G`. */
export const appendixLetterClass = (book, { lower = false, lookup = false } = {}) => {
  const list = lookup ? book.lookupLetters : book.appendixLetters;
  if (list.length === 0) return '';
  // Runs of neighbouring letters, so a list with a gap (Physics 1's lookup
  // letters A–D and G) never takes in the letters between.
  const runs = list.reduce((out, letter) => {
    const last = out.at(-1);
    if (last && letter.charCodeAt(0) === last.at(-1).charCodeAt(0) + 1) last.push(letter);
    else out.push([letter]);
    return out;
  }, []);
  const range = runs.map((run) => (run.length > 1 ? `${run[0]}-${run.at(-1)}` : run[0])).join('');
  return lower ? range.toLowerCase() : range;
};

/** The source's words that close a section page's frontmatter description. */
export const descriptionEnding = (book, section) => `— adapted from ${book.sourceName}, Section ${section}.`;

/** The words that close a Chapter Review page's frontmatter description. */
export const reviewDescriptionEnding = (book, chapter) => `— adapted from ${book.sourceName}, Chapter ${chapter}.`;

const escapeRe = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A pattern source for the book's site-root path, for use inside a RegExp. */
export const bookUrlPattern = (book) => escapeRe(bookUrlRoot(book));

/** Is this file a numbered section page of one of these books (`NN-chapter/NN-section.md`)? The section as "N.M", or null. */
export function sectionOfPage(filename) {
  const book = bookProfileOf(filename);
  if (!book) return null;
  const m = /\/(\d\d)-[^/]+\/(\d\d)-[^/]+\.md$/.exec(String(filename).replaceAll('\\', '/'));
  return m ? `${Number(m[1])}.${Number(m[2])}` : null;
}

/** The name of a chapter's Chapter Review page: `NN-chapter/chapter-review.md` (docs/subjects/physics.md, "The Chapter Review page"). */
export const CHAPTER_REVIEW_FILE = 'chapter-review.md';

/**
 * Is this file a Chapter Review page of one of these books
 * (`NN-chapter/chapter-review.md`)? The chapter's number, or null. The page
 * is not a numbered section: `sectionOfPage` reads null for it.
 */
export function reviewChapterOf(filename) {
  const book = bookProfileOf(filename);
  if (!book) return null;
  const m = /\/(\d\d)-[^/]+\/chapter-review\.md$/.exec(String(filename).replaceAll('\\', '/'));
  return m ? Number(m[1]) : null;
}

/** Is this file a chapter landing of one of these books (`NN-chapter/_index.md`)? */
export function isChapterLanding(filename) {
  return bookProfileOf(filename) !== null && /\/\d\d-[^/]+\/_index\.md$/.test(String(filename).replaceAll('\\', '/'));
}

const sectionCache = new Map();
/**
 * The written section pages of a book: Map "5.1" → `{ file, url, title }`,
 * the number from the folder and file names. Read from disk once per
 * content root; `contentRoot` lets a test read a fixture tree.
 */
export function sectionsOfBook(book, contentRoot = bookContentRoot(book)) {
  const cached = sectionCache.get(contentRoot);
  if (cached) return cached;
  const out = new Map();
  if (existsSync(contentRoot)) {
    for (const chapter of readdirSync(contentRoot).filter((name) => /^\d{2}-/.test(name)).sort()) {
      const dir = path.join(contentRoot, chapter);
      for (const page of readdirSync(dir).filter((name) => /^\d{2}-.*\.md$/.test(name)).sort()) {
        const source = readFileSync(path.join(dir, page), 'utf8');
        const title = /^title:\s*["']?(.*?)["']?\s*$/m.exec(source.split(/\n---\n/)[0])?.[1] ?? '';
        out.set(`${Number(chapter.slice(0, 2))}.${Number(page.slice(0, 2))}`, { file: path.join(dir, page), url: `${bookUrlRoot(book)}${chapter}/${page.replace(/\.md$/, '')}/`, title });
      }
    }
  }
  sectionCache.set(contentRoot, out);
  return out;
}

/** The section pages of the book a page belongs to, or an empty map outside these books. */
export const sectionsForPage = (filename) => {
  const book = bookProfileOf(filename);
  return book ? sectionsOfBook(book) : new Map();
};

/** The chapters of a book on disk: `[{ number, slug, title }]`, the title from the landing's frontmatter. */
export function chaptersOfBook(book, contentRoot = bookContentRoot(book)) {
  if (!existsSync(contentRoot)) return [];
  return readdirSync(contentRoot).filter((name) => /^\d{2}-/.test(name)).sort().map((slug) => {
    const landing = path.join(contentRoot, slug, '_index.md');
    const title = existsSync(landing) ? /^title:\s*["']?(.*?)["']?\s*$/m.exec(readFileSync(landing, 'utf8').split(/\n---\n/)[0])?.[1] ?? '' : '';
    return { number: Number(slug.slice(0, 2)), slug, title };
  });
}

/**
 * The file a site-root link into the book names — a section page, a chapter
 * landing, an appendix — or null: for a link to another book, to a page not
 * written, or to no page at all.
 */
export function linkedBookFile(target, book, contentRoot = bookContentRoot(book)) {
  const m = new RegExp(`^${bookUrlPattern(book)}([^#?]*?)/?(?:[#?].*)?$`).exec(String(target));
  if (!m || !m[1]) return null;
  for (const candidate of [path.join(contentRoot, `${m[1]}.md`), path.join(contentRoot, m[1], '_index.md')]) if (existsSync(candidate)) return candidate;
  return null;
}
