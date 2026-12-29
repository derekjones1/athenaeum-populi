/**
 * The Chapter Review page's own form (`NN-chapter/chapter-review.md`,
 * Physics 1; docs/subjects/physics.md, "The Chapter Review page"). Each lint
 * is `(text, items, filename, options?) → [{ index, message }]` and reads
 * that page only, but for `review-landing-bullet`, which reads the chapter
 * landing that lists it, and `vector-typing-line`, which reads every page of
 * the book that asks for a vector. The rules the page shares with a section page are
 * ruled in physics-review-rulings.mjs; the frontmatter's presence and the
 * landing's list are validate-content.mjs's.
 *
 * On since December 24, 2026, before the book had such a page.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPreservingOffsets, parseFrontmatter } from '../lib/content.mjs';
import { bookProfileOf, chaptersOfBook, isChapterLanding, reviewChapterOf, reviewDescriptionEnding, sectionOfPage, subjectOf } from '../lib/books.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { CHAPTER_LEVEL_CLASSES, parseCollectionXml } from '../lib/openstax-source.mjs';
import { isKnowledgeCheckPage } from '../lib/practice-index.mjs';
import { descriptionOf } from './chemistry-page.mjs';
import { gradedBlock } from './graded-block.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));

export const REVIEW_HEADINGS = Object.freeze(['Key equations', 'Additional problems', 'Challenge problems']);
export const KEY_EQUATIONS_HEADER = '| Name | Equation |';
export const VECTOR_TYPING_LINE = '*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*';
/** Any writing of that line, a wrong one too: the lint below and `assemble` (tools/source/knowledge-check.mjs) find it with this one pattern. */
export const VECTOR_TYPING_LINE_PATTERN = /^\*To enter a vector\b[^\n]*$/gm;
const SET_NAMES = Object.freeze({ 'review-additional-problems': 'Additional', 'review-challenge': 'Challenge' });
/** The landing's bullet for a chapter with the given sets of keyed problems: Chapter 8 of Volume 1 has no Challenge Problems. */
export const landingBullet = (sets) => `- **Chapter Review** — the chapter’s key equations and its ${CHAPTER_LEVEL_CLASSES.filter((name) => sets.includes(name)).map((name) => SET_NAMES[name]).join(' and ')} Problems.`;
export const LANDING_BULLET = landingBullet(CHAPTER_LEVEL_CLASSES);
/** The page's one paragraph of its own. */
export const reviewLead = (chapter) => `This page holds the key equations of Chapter ${chapter} and the problems the book sets on the chapter as a whole. The summary, key terms, and practice of each section are on that section’s page.`;

const flat = (text) => String(text).replace(/\s+/g, ' ').trim();
const short = (text, length = 70) => flat(text).slice(0, length);
const FRONT = /^---\n([\s\S]*?)\n---(?:\n|$)/;

/** The page's chapter and book, or null where the text is another page or a fragment without frontmatter. */
function pageOf(text, filename) {
  const chapter = reviewChapterOf(filename);
  const front = FRONT.exec(String(text));
  return chapter === null || !front ? null : { chapter, book: bookProfileOf(filename), front: front[1], bodyStart: front[0].length };
}
/** The `## ` headings: `[{ index, end, title }]`. */
const headingsOf = (text) => [...String(text).matchAll(/^## +([^\n]*?)[ \t]*$/gm)].map((m) => ({ index: m.index, end: m.index + m[0].length, title: m[1] }));
/** The blank-line-separated blocks of a stretch of the text: `[{ index, text }]`. */
const blocksOf = (text, from, to) => [...String(text).slice(from, to).matchAll(/\S[\s\S]*?(?=\n[ \t]*\n|\s*$)/g)].map((m) => ({ index: from + m.index, text: m[0] }));

/* 1. The title is the chapter's: "Chapter 2 Review". */
export function reviewTitle(text, items, filename = '') {
  const page = pageOf(text, filename);
  if (!page) return [];
  const { title } = parseFrontmatter(text).attributes;
  const want = `Chapter ${page.chapter} Review`;
  return title === want ? [] : [{ index: 0, message: `the title is ${JSON.stringify(title ?? '')} — a Chapter Review page is titled "${want}", the number its folder's` }];
}

/* 2. `source_review` is the folder's number, quoted, and the page declares no section and no chapter. */
export function reviewSource(text, items, filename = '') {
  const page = pageOf(text, filename);
  if (!page) return [];
  const hits = [];
  if (!new RegExp(`^source_review:[ \\t]*(["'])${page.chapter}\\1[ \\t]*$`, 'm').test(page.front)) {
    hits.push({ index: 0, message: `the frontmatter needs \`source_review: "${page.chapter}"\` — the chapter's number, quoted, the same as the folder's` });
  }
  const other = /^(source_section|source_chapters?|source_appendix):/m.exec(page.front);
  if (other) hits.push({ index: 0, message: `the frontmatter declares \`${other[1]}\` — a Chapter Review page declares \`source_review\` alone` });
  return hits;
}

/* 3. The description says where the page comes from. */
export function reviewDescription(text, items, filename = '') {
  const page = pageOf(text, filename);
  if (!page) return [];
  const ending = reviewDescriptionEnding(page.book, page.chapter);
  return descriptionOf(page.front).endsWith(ending) ? [] : [{ index: 0, message: `the frontmatter description does not end "${ending}"` }];
}

/* 4. The weight is the source chapter's number of numbered sections, plus
 *    one: the page is the chapter's last whatever is written yet. Read from
 *    the pinned collection, so silent where the checkout is absent. */
const collections = new Map();
/** The pinned collection's row for a chapter, or null where the checkout is absent. */
function sourceChapterRow(book, chapter) {
  if (!collections.has(book.key)) {
    const lock = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-lock.json'), 'utf8'));
    const file = path.join(root, book.bundleDir, lock.bundles[book.bundle].books[book.lockBook].collectionPath);
    collections.set(book.key, existsSync(file) ? new Map(parseCollectionXml(readFileSync(file, 'utf8')).chapters.map((row) => [row.chapter, row])) : null);
  }
  return collections.get(book.key)?.get(chapter) ?? null;
}
const sourceSectionCount = (book, chapter) => sourceChapterRow(book, chapter)?.sectionModuleIds.length ?? null;
/** The classes of the chapter-level problems a source chapter keys, or null where the checkout is absent. */
export function sourceReviewSets(book, chapter) {
  const row = sourceChapterRow(book, chapter);
  if (!row) return null;
  const files = row.moduleIds.map((id) => path.join(root, book.bundleDir, 'modules', id, 'index.cnxml'));
  if (!files.every((file) => existsSync(file))) return null;
  const held = new Set(files.map((file) => readFileSync(file, 'utf8'))
    .filter((xml) => CHAPTER_LEVEL_CLASSES.some((name) => xml.includes(`class="${name}"`)))
    .flatMap((xml) => keyedUnits(xml, { scope: 'chapter' }).map((unit) => unit.cls)));
  return CHAPTER_LEVEL_CLASSES.filter((name) => held.has(name));
}
export function reviewWeight(text, items, filename = '', { count = sourceSectionCount } = {}) {
  const page = pageOf(text, filename);
  const sections = page && count(page.book, page.chapter);
  if (!sections) return [];
  const { weight } = parseFrontmatter(text).attributes;
  return Number(weight) === sections + 1 ? [] : [{ index: 0, message: `weight ${weight ?? '(none)'} — the source's Chapter ${page.chapter} has ${sections} numbered sections, so the Chapter Review page's weight is ${sections + 1}` }];
}

/* 5. The lead paragraph, word for word, and nothing else above the first heading. */
export function reviewLeadParagraph(text, items, filename = '') {
  const page = pageOf(text, filename);
  if (!page) return [];
  const want = reviewLead(page.chapter);
  const lead = blocksOf(text, page.bodyStart, headingsOf(text)[0]?.index ?? String(text).length);
  if (lead.length === 1 && flat(lead[0].text) === want) return [];
  const extra = lead.find((block) => flat(block.text) !== want);
  return [{ index: extra?.index ?? page.bodyStart, message: `above its first heading the page has one paragraph, word for word: ${JSON.stringify(want)}${extra ? ` — here ${JSON.stringify(short(extra.text))}` : ''}` }];
}

/* 6. The headings: the three, in order, each at most once, none deeper, none empty. */
export function reviewHeadings(text, items, filename = '') {
  if (!pageOf(text, filename)) return [];
  const hits = [];
  const allowed = REVIEW_HEADINGS.map((title) => `\`## ${title}\``).join(', ');
  let last = -1;
  const headings = headingsOf(text);
  if (!headings.length) hits.push({ index: 0, message: `the page has no heading — it has those of ${allowed} the chapter has material for` });
  headings.forEach((heading, i) => {
    const at = REVIEW_HEADINGS.indexOf(heading.title);
    if (at === -1) hits.push({ index: heading.index, message: `\`## ${heading.title}\` is no heading of a Chapter Review page — it has ${allowed}, and no Summary, Key terms, or Practice` });
    else if (at <= last) hits.push({ index: heading.index, message: `\`## ${heading.title}\` is repeated or out of order — the headings are ${allowed}, in that order, each at most once` });
    else last = at;
    if (at > 0 && !items.some((item) => item.index > heading.index && item.index < (headings[i + 1]?.index ?? Infinity))) {
      hits.push({ index: heading.index, message: `\`## ${heading.title}\` holds no exercise — a chapter with no keyed one has no such heading` });
    }
  });
  for (const m of String(text).matchAll(/^(#|#{3,6}) +([^\n]*)$/gm)) {
    hits.push({ index: m.index, message: `\`${short(m[0], 50)}\` — a Chapter Review page has \`## \` headings only; its problems stand in the source's order, with no objective groups` });
  }
  return hits;
}

/* 7. `## Key equations` holds one table, `| Name | Equation |`, each
 *    equation one inline formula. A Source note may follow the table. */
export function reviewKeyEquations(text, items, filename = '') {
  if (!pageOf(text, filename)) return [];
  const headings = headingsOf(text);
  const at = headings.findIndex((heading) => heading.title === 'Key equations');
  if (at === -1) return [];
  const blocks = blocksOf(text, headings[at].end, headings[at + 1]?.index ?? String(text).length);
  const isTable = (block) => block?.text.startsWith('|');
  const hits = blocks.filter((block, i) => (i ? !block.text.startsWith('*Source note:*') : !isTable(block)))
    .map((block) => ({ index: block.index, message: `\`## Key equations\` holds one table and nothing else but a Source note under it — here ${JSON.stringify(short(block.text))}` }));
  if (!blocks.length) hits.push({ index: headings[at].index, message: '`## Key equations` holds no table' });
  if (!isTable(blocks[0])) return hits;
  let index = blocks[0].index;
  blocks[0].text.split('\n').forEach((line, row) => {
    const cells = line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim());
    if (row === 0) {
      if (flat(line) !== KEY_EQUATIONS_HEADER) hits.push({ index, message: `the Key equations table's header is ${JSON.stringify(short(line))} — it is \`${KEY_EQUATIONS_HEADER}\`` });
    } else if (row === 1) {
      if (!cells.every((cell) => /^:?-+:?$/.test(cell))) hits.push({ index, message: 'the Key equations table has no `| --- | --- |` row under its header' });
    } else if (cells.length !== 2) {
      hits.push({ index, message: `the Key equations row ${JSON.stringify(short(line, 50))} has ${cells.length} cells, not 2 — a bar inside math ends a table cell: write \`\\vert\`` });
    } else {
      if (!cells[0]) hits.push({ index, message: `the Key equations row ${JSON.stringify(short(line, 50))} has no name — one source row is one page row, and equations the source stacks in one cell stay one cell, never rows of their own: \`$\\begin{cases} … \\end{cases}$\` where it draws a brace, \`$\\begin{aligned} … \\end{aligned}$\` where it does not` });
      if (!/^\$(?!\$)(?:[^$\\]|\\[\s\S])+\$$/.test(cells[1])) hits.push({ index, message: `the Key equations row ${JSON.stringify(short(cells[0], 50))}: its equation cell is not one inline formula, \`$…$\` — here ${JSON.stringify(short(cells[1], 50))}` });
    }
    index += line.length + 1;
  });
  if (blocks[0].text.split('\n').length < 3) hits.push({ index: blocks[0].index, message: 'the Key equations table has no rows' });
  return hits;
}

/* 8. No callout: the page has no objectives, and nothing else of its is boxed. */
export function reviewNoCallout(text, items, filename = '') {
  if (!pageOf(text, filename)) return [];
  return [...String(text).matchAll(/\{\{<\s*callout\b|^\*\*(?:By the end of this section|Example\.)/gm)]
    .map((m) => ({ index: m.index, message: `${JSON.stringify(m[0])} — a Chapter Review page has no objectives callout, no box, and no worked example; those are the sections'` }));
}

/* 9. Every item stands under one of the two problem headings. */
export function reviewItemsPlaced(text, items, filename = '') {
  if (!pageOf(text, filename)) return [];
  const [start, end] = gradedBlock(text) ?? [Infinity, Infinity];
  return items.filter((item) => item.index < start || item.index > end)
    .map((item) => ({ index: item.index, message: `${item.kind} (${short(item.params?.question, 40)}…) stands under neither \`## Additional problems\` nor \`## Challenge problems\`` }));
}

/* 10. The footer opens on the source's chapter, word for word, up to "Changes:". */
export function reviewFooter(text, items, filename = '', { chapters } = {}) {
  const page = pageOf(text, filename);
  if (!page?.book.chapterReview) return [];
  const footer = [...String(text).matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1);
  if (!footer) return []; // a page with no footer at all is lints.mjs's to report
  const { slug, authors } = page.book.chapterReview;
  const source = page.book.sourceName.replace(/^OpenStax /, '');
  const title = (chapters ?? chaptersOfBook(page.book)).find((row) => row.number === page.chapter)?.title;
  const before = `This chapter review is adapted from [${source}, Chapter ${page.chapter}: `;
  const said = flat(footer[1]);
  const head = said.startsWith(before) ? said.slice(before.length) : null;
  const printed = head === null ? null : head.slice(0, head.indexOf(']('));
  const after = `](https://openstax.org/books/${slug}/pages/${page.chapter}-key-equations) by ${authors}, and OpenStax, © OpenStax, licensed under [`;
  const access = `Access the original for free at [openstax.org](https://openstax.org/details/books/${slug}). Changes: `;
  const hits = [];
  if (head === null || !head.slice(printed.length).startsWith(after)) {
    hits.push({ index: footer.index, message: `the footer opens "${before}${title ?? '<chapter title>'}${after}…" — here ${JSON.stringify(short(said, 90))}` });
  } else if (title && printed.replace(/’/g, "'") !== title.replace(/’/g, "'")) {
    hits.push({ index: footer.index, message: `the footer names Chapter ${page.chapter} ${JSON.stringify(printed)} — the chapter is ${JSON.stringify(title)}` });
  }
  if (!said.includes(access)) hits.push({ index: footer.index, message: `the footer lacks "${access}…" after the license` });
  const label = /<small>This (\w+(?: \w+)?) is adapted/.exec(footer[0])?.[1];
  if (label && label !== 'chapter review' && head !== null) hits.push({ index: footer.index, message: 'the footer calls the page a chapter review' });
  return hits;
}

/* 11. How a vector is typed is said once, directly above the page's first
 *     vector item, and only where the page has one (Decided December 23,
 *     2026, Derek; physics.md, "Answer shapes"). */
export function vectorTypingLine(text, items, filename = '') {
  // A Chapter Review page, and a numbered section or a Knowledge Check of a
  // Physics book: the rule is one rule for every page that asks for a vector
  // (physics.md, "Answer shapes" and "Knowledge Checks"). On a check the line
  // stands under the item's own `### N.M` heading, since nothing but the item
  // may stand between them.
  if (!pageOf(text, filename) && !(subjectOf(filename) === 'physics' && (sectionOfPage(filename) !== null || isKnowledgeCheckPage(filename)))) return [];
  const src = String(text);
  const first = items.find((item) => item.kind === 'fillin' && /\\langle\b/.test(String(item.params?.answer ?? '')));
  const lines = [...src.matchAll(VECTOR_TYPING_LINE_PATTERN)];
  if (!first) return lines.map((line) => ({ index: line.index, message: 'the line on how a vector is typed stands on a page with no vector item' }));
  const above = src.slice(0, first.index).trimEnd();
  const hits = lines.filter((line) => line[0].trim() !== VECTOR_TYPING_LINE)
    .map((line) => ({ index: line.index, message: `the line on how a vector is typed is one sentence pair, word for word: ${VECTOR_TYPING_LINE}` }));
  if (hits.length) return hits;
  if (!above.endsWith(VECTOR_TYPING_LINE)) hits.push({ index: first.index, message: `the page's first vector item has no typing line directly above it: ${VECTOR_TYPING_LINE}` });
  for (const line of lines.filter((entry) => above.length !== entry.index + entry[0].trimEnd().length)) {
    hits.push({ index: line.index, message: 'the line on how a vector is typed stands once, directly above the first vector item' });
  }
  return hits;
}

/* 12. The landing's bullet for the page: the last of `## Sections`, word for
 *     word, naming the sets of problems the source chapter keys. Where the
 *     checkout is absent, either wording stands. */
const EVERY_BULLET = Object.freeze([LANDING_BULLET, ...CHAPTER_LEVEL_CLASSES.map((name) => landingBullet([name]))]);
export function reviewLandingBullet(text, items, filename = '', { sets = sourceReviewSets } = {}) {
  if (!isChapterLanding(filename)) return [];
  const src = String(text);
  const heading = /^## Sections[ \t]*$/m.exec(src);
  if (!heading) return [];
  const from = heading.index + heading[0].length;
  const block = src.slice(from).split(/^(?:## |---[ \t]*$)/m)[0];
  const bullets = [...block.matchAll(/^- [^\n]*(?:\n[ \t]+\S[^\n]*)*/gm)];
  return bullets.flatMap((bullet, i) => {
    if (!/^- \*\*Chapter (?:\d+ )?Review\*\*/.test(bullet[0])) return [];
    const held = sets(bookProfileOf(filename), Number(/\/(\d\d)-[^/]+\/_index\.md$/.exec(String(filename).replaceAll('\\', '/'))[1]));
    const wanted = held?.length ? [landingBullet(held)] : EVERY_BULLET;
    const index = from + bullet.index;
    if (!wanted.includes(flat(bullet[0]))) return [{ index, message: `the Chapter Review page's bullet is, word for word, \`${wanted[0]}\`` }];
    return i === bullets.length - 1 ? [] : [{ index, message: 'the Chapter Review bullet is the last of `## Sections`, as the page is the chapter\'s last' }];
  });
}

export const REVIEW_LINTS = Object.freeze({
  'review-title': reviewTitle,
  'review-source': reviewSource,
  'review-description-ending': reviewDescription,
  'review-weight': reviewWeight,
  'review-lead': reviewLeadParagraph,
  'review-headings': reviewHeadings,
  'review-key-equations': reviewKeyEquations,
  'review-no-callout': reviewNoCallout,
  'review-items-placed': reviewItemsPlaced,
  'review-footer': reviewFooter,
  'vector-typing-line': vectorTypingLine,
  'review-landing-bullet': reviewLandingBullet,
});
