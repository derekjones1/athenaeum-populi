#!/usr/bin/env node
/**
 * A calculus module that two volumes share is authored once.
 *
 * Volume 1's Chapters 5 and 6 are Volume 2's Chapters 1 and 2, and Volume 2's
 * Chapter 7 is Volume 3's Chapter 1: the same modules of the pinned bundle,
 * numbered differently. The page in the lower volume (the ORIGIN) is the one
 * that was authored, checked, and blind-solved. The page in the higher volume
 * (the DERIVED page) is that page with its own volume and section number in
 * the three places a section page names them — the description, the
 * `source_section`, and the attribution footer — and nothing else changed, so
 * every exercise keeps its ledger hash and is verified once.
 *
 *   node tools/source/calculus-shared.mjs list
 *       the shared sections, from the pinned collections (needs the checkout)
 *   node tools/source/calculus-shared.mjs write <N.M> [<N.M> …] [--volume 2]
 *       write the derived page of each section of that volume (default 2), and
 *       a twin of each of the origin's reconciliation decisions
 *   node tools/source/calculus-shared.mjs check-block <chapter> [--volume 2] [--out <file>]
 *       a shared chapter's block of the origin volume's Knowledge Check under
 *       this volume's chapter and section numbers, for `knowledge-check.mjs
 *       assemble`: the chapter's review set is the same module, so its items
 *       are the origin's and keep their ledger hashes
 *   node tools/source/calculus-shared.mjs check
 *       offline, from the committed source map: every derived page equals the
 *       derivation of its origin as it stands now, and every decision of the
 *       origin has its twin. An edit to an origin page is followed by `write`.
 *       A shared chapter's block of a derived volume's Knowledge Check equals
 *       the derivation of the origin's block.
 *
 * A link to another page of the site is the one reference the body carries.
 * One into a chapter both volumes hold (`SHARED_CHAPTERS`) is renumbered to
 * the derived volume's own page; one into a chapter only the origin's volume
 * holds (Volume 1's Chapters 1 to 4, from Volume 2) stays, as the cross-book
 * link the source itself prints.
 *
 * A derived page is never edited by hand. A reference this tool does not know
 * how to renumber ("Section 2.4", "Example 6.51", a link into the origin's
 * volume) stops the derivation: teach `derivePage` the reference, with a
 * test, rather than leave the origin's number on the other volume's page.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BUNDLE = 'calculus-bundle';
const BOOK = /^calculus-volume-(\d+)$/;
const DECISION_LISTS = ['metadataDecisions', 'upstreamDriftDecisions', 'sourceDefectDecisions'];

/** The chapters two volumes share: `'<origin volume>→<derived volume>'` to origin chapter → derived chapter. */
export const SHARED_CHAPTERS = { '1→2': { 5: 1, 6: 2 }, '2→3': { 7: 1 } };

/**
 * The origin's path for a derived page's path, and any other path unchanged:
 * a list keyed by page (verify-replay's sound coincidences) names the origin,
 * and its derived page is the same page.
 */
export function originPath(relative) {
  return relative.replace(/calculus-volume-(\d+)\/(\d\d)-/, (whole, volume, chapter) => {
    for (const [pair, chapters] of Object.entries(SHARED_CHAPTERS)) {
      const [from, to] = pair.split('→');
      const origin = Object.entries(chapters).find(([, derived]) => to === volume && derived === Number(chapter));
      if (origin) return `calculus-volume-${from}/${origin[0].padStart(2, '0')}-`;
    }
    return whole;
  });
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const dashed = (section) => section.replace('.', '-');

function replaceCounted(text, pattern, replacement, expected, what) {
  let count = 0;
  const result = text.replace(pattern, (...match) => {
    count += 1;
    return typeof replacement === 'function' ? replacement(...match) : replacement;
  });
  if (count !== expected) throw new Error(`${what}: expected ${expected}, found ${count}`);
  return result;
}

/**
 * The origin's section page as the other volume's page.
 * `from` and `to` are `{ volume, section }`, e.g. `{ volume: 1, section: '5.1' }`.
 */
export function derivePage(text, from, to) {
  if (from.section.split('.')[1] !== to.section.split('.')[1]) {
    throw new Error(`a shared section keeps its place in the chapter: ${from.section} is not ${to.section}`);
  }
  const fromBook = `calculus-volume-${from.volume}`;
  const toBook = `calculus-volume-${to.volume}`;
  let page = text;
  page = replaceCounted(page, new RegExp(`^source_section: "${escape(from.section)}"$`, 'm'),
    `source_section: "${to.section}"`, 1, 'source_section');
  // The description and the footer, each once; the folded description may break its line between any two words.
  page = replaceCounted(page, new RegExp(`Calculus(\\s+)Volume(\\s+)${from.volume},(\\s+)Section(\\s+)${escape(from.section)}(?!\\d)`, 'g'),
    (_, a, b, c, d) => `Calculus${a}Volume${b}${to.volume},${c}Section${d}${to.section}`, 2, '"Calculus Volume V, Section N.M" (description and footer)');
  page = replaceCounted(page, new RegExp(`/books/${fromBook}/pages/${dashed(from.section)}-`, 'g'),
    `/books/${toBook}/pages/${dashed(to.section)}-`, 1, 'the footer\'s link to the section');
  page = replaceCounted(page, new RegExp(`/details/books/${fromBook}(?!\\d)`, 'g'),
    `/details/books/${toBook}`, 1, 'the footer\'s link to the book');
  // A site link into a chapter both volumes hold goes to this volume's page;
  // one into a chapter only the origin's volume holds is a cross-book link and stays.
  const chapters = SHARED_CHAPTERS[`${from.volume}→${to.volume}`] || {};
  const siteLink = new RegExp(`\\]\\(/math/${fromBook}/(\\d\\d)-`, 'g');
  page = page.replace(siteLink, (link, chapter) => {
    const shared = chapters[Number(chapter)];
    return shared ? `](/math/${toBook}/${String(shared).padStart(2, '0')}-` : link;
  });

  const left = [];
  for (const [index, line] of page.split('\n').entries()) {
    // A site link the origin makes into a third volume (Volume 2's 7.2 into
    // Volume 1's Chapter 4, read from Volume 3) is a cross-book link too.
    const stripped = line.replace(siteLink, '](').replace(/\]\(\/math\/calculus-volume-\d+\/\d\d-/g, '](').replaceAll(`Calculus Volume ${to.volume}`, '').replaceAll(toBook, '')
      .replaceAll(`Section ${to.section}`, '');
    const found = stripped.match(/calculus-volume-\d+|Calculus Volume \d+|\b(?:Sections?|Chapters?) \d+|\b(?:Examples?|Figures?|Tables?|Theorems?|Checkpoints?|Exercises?|Equations?) \d+\.\d+/);
    if (found) left.push(`line ${index + 1}: "${found[0]}"`);
  }
  if (left.length > 0) {
    throw new Error(`a reference derivePage cannot renumber — ${left.join('; ')}`);
  }
  return page;
}

/** The `## Chapter N` block of a Knowledge Check page, to the next chapter or the footer's rule; null when absent. */
export function checkBlock(text, chapter) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.startsWith(`## Chapter ${chapter}: `));
  if (start < 0) return null;
  let end = lines.findIndex((line, index) => index > start && (/^## /.test(line) || line === '---'));
  if (end < 0) end = lines.length;
  return `${lines.slice(start, end).join('\n').replace(/\n+$/, '')}\n`;
}

/**
 * A shared chapter's block of the origin's Knowledge Check as the other
 * volume's block: the chapter's review set is the same module, so its items
 * are the origin's, unchanged, under this volume's chapter and section
 * numbers. `from` and `to` are `{ volume, chapter }`.
 */
export function deriveCheckBlock(text, from, to) {
  const block = checkBlock(text, from.chapter);
  if (block === null) throw new Error(`the origin's check has no "## Chapter ${from.chapter}" block`);
  const left = [];
  const lines = block.split('\n').map((line, index) => {
    if (index === 0) return line.replace(`## Chapter ${from.chapter}: `, `## Chapter ${to.chapter}: `);
    const heading = line.match(/^### (\d+)\.(\d+) /);
    if (heading) {
      if (Number(heading[1]) !== from.chapter) throw new Error(`"${line}" is not a section of Chapter ${from.chapter}`);
      return line.replace(/^### \d+\./, `### ${to.chapter}.`);
    }
    const found = line.match(/\]\(\/math\/|calculus-volume-\d+|Calculus Volume \d+|\b(?:Sections?|Chapters?) \d+|\b(?:Examples?|Figures?|Tables?|Theorems?|Checkpoints?|Exercises?|Equations?) \d+\.\d+/);
    if (found) left.push(`line ${index + 1}: "${found[0]}"`);
    return line;
  });
  if (left.length > 0) throw new Error(`a reference deriveCheckBlock cannot renumber — ${left.join('; ')}`);
  return lines.join('\n');
}

const CHECK_FILE = /^knowledge-check-(\d\d)-(\d\d)\.md$/;

/** The check of `bookDir` (under `root`) whose range holds `chapter`; null when none is authored. */
function checkHolding(root, bookDir, chapter) {
  const directory = path.join(root, bookDir);
  if (!existsSync(directory)) return null;
  const name = readdirSync(directory).find((file) => {
    const range = file.match(CHECK_FILE);
    return range && Number(range[1]) <= chapter && chapter <= Number(range[2]);
  });
  return name ? `${bookDir}/${name}` : null;
}

/** Every shared chapter whose derived volume has a Knowledge Check over it, with the origin's check. */
export function sharedCheckBlocks(map, root = REPO) {
  const seen = new Map();
  for (const { origin, derived } of sharedPairs(map)) {
    const from = { volume: sideOf(origin).volume, chapter: Number(origin.sourceSection.split('.')[0]) };
    const to = { volume: sideOf(derived).volume, chapter: Number(derived.sourceSection.split('.')[0]) };
    const key = `${from.volume}.${from.chapter}→${to.volume}.${to.chapter}`;
    if (seen.has(key)) continue;
    const bookOf = (entry) => path.dirname(path.dirname(entry.localPath));
    seen.set(key, {
      from, to,
      originCheck: checkHolding(root, bookOf(origin), from.chapter),
      derivedCheck: checkHolding(root, bookOf(derived), to.chapter),
    });
  }
  return [...seen.values()];
}

/**
 * Errata that are a defect only in the origin's volume, so the derived page
 * carries no twin of their decision. 4441: 6.9's "Recall from Section 2.4" is
 * Volume 2's number for the arc length section — wrong in Volume 1, right in
 * Volume 2, and a link by title on both pages.
 */
export const ORIGIN_ONLY_ERRATA = new Set([4441]);

/** Twins of the origin's decisions, for the derived page. */
export function deriveDecisions(decisions, originPath, derivedPath) {
  const twins = {};
  for (const list of DECISION_LISTS) {
    twins[list] = (decisions[list] || [])
      .filter((decision) => decision.localPath === originPath && !ORIGIN_ONLY_ERRATA.has(decision.errataEntry))
      .map((decision) => ({ ...decision, localPath: derivedPath }));
  }
  return twins;
}

function withTwins(decisions, originPath, derivedPath) {
  const twins = deriveDecisions(decisions, originPath, derivedPath);
  const result = { ...decisions };
  for (const list of DECISION_LISTS) {
    if (!decisions[list]) continue;
    const kept = decisions[list].filter((decision) => decision.localPath !== derivedPath);
    const last = kept.findLastIndex((decision) => decision.localPath === originPath);
    result[list] = last < 0 ? kept : [...kept.slice(0, last + 1), ...twins[list], ...kept.slice(last + 1)];
  }
  return result;
}

const readJson = (relative, root = REPO) => JSON.parse(readFileSync(path.join(root, relative), 'utf8'));

/**
 * Every pair the committed source map holds: two calculus pages on one module.
 * The origin is the page of the lower volume.
 */
export function sharedPairs(map) {
  const byModule = new Map();
  for (const entry of map.sections) {
    if (entry.bundle !== BUNDLE || !BOOK.test(entry.book)) continue;
    byModule.set(entry.moduleId, [...(byModule.get(entry.moduleId) || []), entry]);
  }
  const pairs = [];
  for (const entries of byModule.values()) {
    const ordered = entries.toSorted((a, b) => Number(a.book.match(BOOK)[1]) - Number(b.book.match(BOOK)[1]));
    for (const derived of ordered.slice(1)) {
      pairs.push({ origin: ordered[0], derived });
    }
  }
  return pairs;
}

const sideOf = (entry) => ({ volume: Number(entry.book.match(BOOK)[1]), section: entry.sourceSection });

/** The errors `check` prints; none when every derived page is in step. */
export function checkShared(root = REPO) {
  const errors = [];
  const decisions = readJson('data/openstax/reconciliation-decisions.json', root);
  for (const { origin, derived } of sharedPairs(readJson('data/openstax/source-map.json', root))) {
    let expected;
    try {
      expected = derivePage(readFileSync(path.join(root, origin.localPath), 'utf8'), sideOf(origin), sideOf(derived));
    } catch (error) {
      errors.push(`${derived.localPath}: ${error.message}`);
      continue;
    }
    if (readFileSync(path.join(root, derived.localPath), 'utf8') !== expected) {
      errors.push(`${derived.localPath}: differs from the derivation of ${origin.localPath} — a derived page is not edited by hand; `
        + `edit the origin and run \`node tools/source/calculus-shared.mjs write ${derived.sourceSection} --volume ${sideOf(derived).volume}\``);
    }
    const twins = deriveDecisions(decisions, origin.localPath, derived.localPath);
    for (const list of DECISION_LISTS) {
      const have = (decisions[list] || []).filter((decision) => decision.localPath === derived.localPath);
      if (JSON.stringify(have) !== JSON.stringify(twins[list])) {
        errors.push(`${derived.localPath}: its ${list} are not the twins of ${origin.localPath}'s (${have.length} against ${twins[list].length})`);
      }
    }
  }
  for (const { from, to, originCheck, derivedCheck } of sharedCheckBlocks(readJson('data/openstax/source-map.json', root), root)) {
    if (!derivedCheck) continue;
    if (!originCheck) {
      errors.push(`${derivedCheck}: Volume ${from.volume} has no Knowledge Check over its Chapter ${from.chapter} to derive Chapter ${to.chapter}'s block from`);
      continue;
    }
    let expected;
    try {
      expected = deriveCheckBlock(readFileSync(path.join(root, originCheck), 'utf8'), from, to);
    } catch (error) {
      errors.push(`${derivedCheck}: ${error.message}`);
      continue;
    }
    if (checkBlock(readFileSync(path.join(root, derivedCheck), 'utf8'), to.chapter) !== expected) {
      errors.push(`${derivedCheck}: its Chapter ${to.chapter} block differs from the derivation of ${originCheck}'s Chapter ${from.chapter} block — `
        + `a derived block is not edited by hand; edit the origin and run \`node tools/source/calculus-shared.mjs check-block ${to.chapter} --volume ${to.volume} --out <file>\`, then assemble again`);
    }
  }
  return errors;
}

// --- the commands that read the pinned collections -------------------------

async function collections() {
  const { loadSourceLock, bundleSourceDirectory, parseCollectionXml } = await import('../lib/openstax-source.mjs');
  const lock = loadSourceLock(REPO);
  const sourceDir = bundleSourceDirectory(REPO, lock, BUNDLE);
  const volumes = new Map();
  for (const volume of [1, 2, 3]) {
    const file = path.join(sourceDir, 'collections', `calculus-volume-${volume}.collection.xml`);
    if (!existsSync(file)) throw new Error(`${file} is absent: run \`npm run source:fetch -- --bundle ${BUNDLE}\``);
    const sections = new Map();
    for (const chapter of parseCollectionXml(readFileSync(file, 'utf8')).chapters) {
      chapter.sectionModuleIds.forEach((moduleId, index) => sections.set(moduleId, `${chapter.chapter}.${index + 1}`));
    }
    volumes.set(volume, sections);
  }
  return { lock, volumes };
}

async function sharedFromCollections() {
  const { lock, volumes } = await collections();
  const shared = [];
  for (const [volume, sections] of volumes) {
    for (const [moduleId, section] of sections) {
      for (let lower = 1; lower < volume; lower += 1) {
        const originSection = volumes.get(lower).get(moduleId);
        if (originSection) {
          shared.push({ moduleId, origin: { volume: lower, section: originSection }, derived: { volume, section } });
          break;
        }
      }
    }
  }
  return { lock, shared };
}

function sectionPage(contentPath, section) {
  const [chapter, place] = section.split('.').map((part) => part.padStart(2, '0'));
  const root = path.join(REPO, contentPath);
  const folder = existsSync(root) ? readdirSync(root).find((name) => name.startsWith(`${chapter}-`)) : undefined;
  if (!folder) return { folder: null, file: null };
  const file = readdirSync(path.join(root, folder)).find((name) => name.startsWith(`${place}-`) && name.endsWith('.md'));
  return { folder, file: file ? `${contentPath}/${folder}/${file}` : null };
}

async function main(argv) {
  const [command, ...rest] = argv;
  if (command === 'check') {
    const errors = checkShared();
    for (const error of errors) console.error(error);
    const pairs = sharedPairs(readJson('data/openstax/source-map.json'));
    console.log(`calculus-shared: ${pairs.length} derived page(s), ${errors.length} error(s)`);
    return errors.length > 0 ? 1 : 0;
  }
  if (command === 'list') {
    const { lock, shared } = await sharedFromCollections();
    for (const { moduleId, origin, derived } of shared) {
      const originPage = sectionPage(lock.books.get(`calculus-volume-${origin.volume}`).contentPath, origin.section).file;
      const book = lock.books.get(`calculus-volume-${derived.volume}`);
      const derivedPage = book ? sectionPage(book.contentPath, derived.section).file : null;
      console.log(`${moduleId}  Volume ${origin.volume} ${origin.section} → Volume ${derived.volume} ${derived.section}  `
        + `${originPage ? 'authored' : 'not authored'}, ${derivedPage ? 'derived' : 'not derived'}`);
    }
    return 0;
  }
  if (command === 'write') {
    const volumeFlag = rest.indexOf('--volume');
    const volume = volumeFlag < 0 ? 2 : Number(rest[volumeFlag + 1]);
    const wanted = rest.filter((arg, index) => /^\d+\.\d+$/.test(arg) && (volumeFlag < 0 || index !== volumeFlag + 1));
    if (wanted.length === 0) throw new Error('write needs at least one section, e.g. `write 1.1 1.2`');
    const { lock, shared } = await sharedFromCollections();
    const decisionsFile = path.join(REPO, 'data/openstax/reconciliation-decisions.json');
    let decisions = JSON.parse(readFileSync(decisionsFile, 'utf8'));
    for (const section of wanted) {
      const pair = shared.find((entry) => entry.derived.volume === volume && entry.derived.section === section);
      if (!pair) throw new Error(`Volume ${volume} Section ${section} is not a module an earlier volume holds`);
      const originBook = lock.books.get(`calculus-volume-${pair.origin.volume}`);
      const derivedBook = lock.books.get(`calculus-volume-${volume}`);
      if (!derivedBook) throw new Error(`calculus-volume-${volume} is not in the source lock`);
      const origin = sectionPage(originBook.contentPath, pair.origin.section);
      if (!origin.file) throw new Error(`Volume ${pair.origin.volume} Section ${pair.origin.section} has no page to derive from`);
      const chapter = section.split('.')[0].padStart(2, '0');
      const folder = `${chapter}-${origin.folder.replace(/^\d+-/, '')}`;
      const derivedPath = `${derivedBook.contentPath}/${folder}/${path.basename(origin.file)}`;
      const page = derivePage(readFileSync(path.join(REPO, origin.file), 'utf8'), pair.origin, pair.derived);
      mkdirSync(path.join(REPO, derivedBook.contentPath, folder), { recursive: true });
      writeFileSync(path.join(REPO, derivedPath), page);
      decisions = withTwins(decisions, origin.file, derivedPath);
      console.log(`${derivedPath}  ← ${origin.file}`);
    }
    writeFileSync(decisionsFile, `${JSON.stringify(decisions, null, 2)}\n`);
    return 0;
  }
  if (command === 'check-block') {
    const volumeFlag = rest.indexOf('--volume');
    const volume = volumeFlag < 0 ? 2 : Number(rest[volumeFlag + 1]);
    const outFlag = rest.indexOf('--out');
    const chapter = Number(rest[0]);
    const block = sharedCheckBlocks(readJson('data/openstax/source-map.json')).find((entry) => entry.to.volume === volume && entry.to.chapter === chapter);
    if (!block) throw new Error(`Volume ${volume} Chapter ${chapter} is not a chapter an earlier volume holds`);
    if (!block.originCheck) throw new Error(`Volume ${block.from.volume} has no Knowledge Check over its Chapter ${block.from.chapter}`);
    const text = deriveCheckBlock(readFileSync(path.join(REPO, block.originCheck), 'utf8'), block.from, block.to);
    if (outFlag < 0) process.stdout.write(text);
    else {
      mkdirSync(path.dirname(path.resolve(rest[outFlag + 1])), { recursive: true });
      writeFileSync(path.resolve(rest[outFlag + 1]), text);
      console.log(`${rest[outFlag + 1]}  ← ${block.originCheck}, Chapter ${block.from.chapter}`);
    }
    return 0;
  }
  console.error('usage: calculus-shared.mjs list | write <N.M>… [--volume V] | check-block <chapter> [--volume V] [--out file] | check');
  return 2;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (error) => {
    console.error(`calculus-shared: ${error.message}`);
    process.exit(1);
  });
}
