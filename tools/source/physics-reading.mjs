// The reading list of a Physics page: which sections of
// docs/subjects/physics.md its author and its checker read whole, which they
// open only when the page meets the form, and which are another reader's.
//
// A section author used to read the playbook whole. Some of it is for a page
// that keys a construction or a drawing, some for the Chapter Review page,
// and some for the parent or the Knowledge Check kit. Those sections are
// read ON DEMAND: this tool names them for each page of a chapter from the
// pinned CNXML and puts the ones a page opens into that page's reading
// files. No sentence of the playbook is cut or moved for it
// (docs/briefs/consolidate.md, "At a block's end").
//
// The map is of physics.md alone. docs/subjects/physics-inherited.md, what
// the book takes from Chemistry, is read whole by both readers.
//
// Usage:
//   node tools/source/physics-reading.mjs             every section of the playbook, its words, and who reads it
//   node tools/source/physics-reading.mjs <chapter>   each page of the chapter and the sections it opens on demand
//   node tools/source/physics-reading.mjs <chapter> --write <directory> --run-facts <file>
//                                                     the reading files of every page of the chapter
//
// `--write` puts what a page's author and checker read into files they open
// with the Read tool, one folder per page: `<directory>/9.6/author-1.md`,
// `author-2.md`, …, `checker-1.md`, …, and `<directory>/9-review/` for the
// Chapter Review page. A reader used to be sent to five documents and told
// which sections of each to read; it read them through the shell in slices,
// a long slice came back as a two-kilobyte preview, and in Chapter 9 six of
// fourteen authors and checkers were short of up to 502 lines of rules they
// had been told to read whole. A set holds, word for word and in this
// order: the run facts that are every page's and the page's own block of
// them; the playbook but for the sections of the map below, with the
// on-demand sections this page opens; the two pages of what the book
// inherits; the sections and rows of other playbooks the page's block of the
// run facts names under "Reading list"; for the checker, the defect classes
// of the life-sciences playbook; for the author, the shortcode contracts and
// the specimen page. No file is longer than one call of the Read tool
// returns whole, and `npm run reader:measure -- <subagents> --reading
// <directory>` says, from each agent's transcript, whether every line of its
// set reached it. The brief is not in the set: an agent's task names it.
//
// A page's block of the run facts opens with `## Reading list`, and a bullet
// there that opens with a path in backticks has one of three forms: a
// section whole, the named rows of Chemistry's "Shape rows", or the numbered
// items of a section that is a numbered list. Any other bullet that names a
// document is refused. A block that rules a row keyed as a vector, a proof,
// or a graph reading and does not list the rules for it is refused too
// (`FORM_READING`).
//
// The map below is the one place that says who reads a section, and it says
// so for each of the two readers: "Source gates" is the checker's and not
// the author's. `data/corpus-words.json` lists the same sections under
// `except` for each Physics reader, and a test holds the two together
// (physics-reading.test.mjs). A section added to the playbook is read whole
// by both until someone rules otherwise here.
//
// The triggers are broad on purpose. A section opened without need costs a
// few hundred words; one not opened is a rule not read. A trigger reads the
// stems and answers of the keyed exercises and the worked examples, and
// nothing else: a section's body text that only mentions a ruler does not
// open "Answers measured on a drawing".
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { keyedUnits, workedExamples } from '../lib/keyed-units.mjs';
import { parseCollectionXml } from '../lib/openstax-source.mjs';
import { countWords, sectionNamed, sections } from '../build/corpus-words.mjs';
import { rowsToRead, shapeRows } from './chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const PLAYBOOK = 'docs/subjects/physics.md';
const BUNDLE = 'sources/openstax/osbooks-university-physics-bundle';
const COLLECTION = 'collections/university-physics-volume-1.collection.xml';

/** A stem or an example that has the learner measure on a drawing: the `graphical-method` row. */
export const MEASURED_ON_A_DRAWING = /\bgraphical(?:ly)?\b|\bruler\b|\bprotractor\b|\bto scale\b|\bscale drawing\b/i;
/** A stem that asks for a drawing, whatever its answer prints. */
export const ASKS_A_DRAWING = /\b(?:sketch(?:es)?|draw(?:ing)?s?|graph(?:ing)?|plot|illustrate|construct)\b|\bfree-body diagrams?\b/i;

/**
 * The sections of the playbook a section author and checker do not read
 * whole. `demand` sections are opened when `when` is true of the page;
 * `other` sections belong to the reader named and are never a section
 * reader's. Every other section of the playbook is read whole.
 */
export const ON_DEMAND = Object.freeze([
  {
    section: 'Answers measured on a drawing',
    opens: 'a keyed stem or a worked example says "graphical", "ruler", "protractor", or "to scale"',
    when: ({ units, examples }) => units.some((unit) => MEASURED_ON_A_DRAWING.test(unit.stem))
      || examples.some((example) => MEASURED_ON_A_DRAWING.test(`${example.stem} ${example.answer}`)),
  },
  {
    section: 'Answers that are a drawing',
    opens: 'a keyed answer prints a figure, or a keyed stem asks for a sketch, a drawing, a graph, or a free-body diagram',
    when: ({ units }) => units.some((unit) => (unit.answerMedia || []).length > 0 || ASKS_A_DRAWING.test(unit.stem)),
  },
  {
    section: 'The Chapter Review page',
    opens: 'the page is the Chapter Review page',
    when: ({ review }) => review,
  },
  {
    section: 'The Chapter Review page’s gates',
    opens: 'the page is the Chapter Review page',
    when: ({ review }) => review,
  },
]);

/**
 * Sections that are another reader's. `keeps` names the section readers
 * that still read one whole: the checker runs the source gates' findings
 * down and the author runs none of them, so "Source gates" is the
 * checker's and not the author's.
 */
export const OTHER_READERS = Object.freeze([
  { section: 'What the scan found', reader: 'the parent, with the prep tool’s inventory' },
  { section: 'Knowledge Checks', reader: 'the Knowledge Check kit (docs/briefs/physics/kc-run.md)' },
  { section: 'Appendices', reader: 'whoever derives a volume’s appendices' },
  { section: 'Source gates', reader: 'the checker, the consistency reader, and the parent', keeps: ['checker'] },
  { section: 'Tools', reader: 'the parent' },
  { section: 'Owed, and when', reader: 'the parent' },
  { section: 'What the readiness scan found', reader: 'the parent and the values reading' },
  { section: 'Decided from the open list', reader: 'the parent' },
  { section: 'Open, for Derek', reader: 'the parent' },
]);

export const READERS = Object.freeze(['author', 'checker']);

/** The sections one section reader does not read whole — its entry's `except` in data/corpus-words.json — in the playbook's order. */
export function exceptList(playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8'), reader = 'author') {
  if (!READERS.includes(reader)) throw new Error(`no such reader "${reader}" (${READERS.join(', ')})`);
  const named = new Set([...ON_DEMAND, ...OTHER_READERS.filter((entry) => !(entry.keeps ?? []).includes(reader))].map((entry) => entry.section));
  return sections(playbook).filter((section) => named.has(section.title)).map((section) => section.title);
}

/** Every `##` and `###` section of the playbook with its own words and who reads it. A `##` section's words leave out its `###` sections, which have their own rows. */
export function sectionMap(playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8')) {
  const all = sections(playbook).filter((section) => section.level === 2 || section.level === 3);
  return all.map((section) => {
    const inner = all.filter((other) => other.level === 3 && other.start > section.start && other.end <= section.end);
    const words = countWords(section.text) - (section.level === 2 ? inner.reduce((sum, other) => sum + countWords(other.text), 0) : 0);
    const demand = ON_DEMAND.find((entry) => entry.section === section.title);
    const other = OTHER_READERS.find((entry) => entry.section === section.title);
    const kept = other?.keeps?.length ? `the ${other.keeps.join('’s and the ')}’s, whole, and not the ${READERS.filter((reader) => !other.keeps.includes(reader)).join('’s or the ')}’s: ${other.reader}` : null;
    return { title: section.title, level: section.level, words, reads: demand ? `on demand: ${demand.opens}` : kept ?? (other ? `not a section reader’s: ${other.reader}` : 'whole') };
  });
}

/** The chapters of Physics 1, each with its section modules in order. */
export function chapters() {
  return parseCollectionXml(readFileSync(path.join(root, BUNDLE, COLLECTION), 'utf8')).chapters;
}

/** The on-demand sections one page opens, from its module's CNXML: `scope` is "section" for a section page and "chapter" for the Chapter Review page. */
export function sectionsOnDemand(xml, scope = 'section') {
  const page = { units: keyedUnits(xml, { scope }), examples: scope === 'section' ? workedExamples(xml) : [], review: scope === 'chapter' };
  return ON_DEMAND.filter((entry) => entry.when(page)).map((entry) => entry.section);
}

/** Each page of a chapter with the sections it opens and the words they come to. */
export function readingList(chapterNumber, playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8')) {
  const chapter = chapters().find((candidate) => candidate.chapter === chapterNumber);
  if (!chapter) throw new Error(`Physics 1 has no Chapter ${chapterNumber}`);
  const wordsOf = (name) => countWords(sectionNamed(playbook, name, PLAYBOOK).text);
  const row = (page, moduleId, names) => ({ page, moduleId, sections: names.map((name) => ({ name, words: wordsOf(name) })) });
  const rows = [];
  let reviewModule = null;
  chapter.sectionModuleIds.forEach((moduleId, index) => {
    const xml = readFileSync(path.join(root, BUNDLE, 'modules', moduleId, 'index.cnxml'), 'utf8');
    rows.push(row(`${chapterNumber}.${index + 1}`, moduleId, sectionsOnDemand(xml, 'section')));
    if (keyedUnits(xml, { scope: 'chapter' }).length) reviewModule = { moduleId, xml };
  });
  if (reviewModule) rows.push(row(`Chapter ${chapterNumber} Review`, reviewModule.moduleId, sectionsOnDemand(reviewModule.xml, 'chapter')));
  return rows;
}

/** The lines the run facts paste under "Reading list". */
export function formatReadingList(rows) {
  return rows.map(({ page, moduleId, sections: opened }) => {
    const list = opened.length ? opened.map(({ name, words }) => `"${name}" (${words.toLocaleString('en-US')} words)`).join(', ') : 'none';
    return `- ${page} (${moduleId}): ${list}`;
  }).join('\n');
}

// ── The reading files ──────────────────────────────────────────────────────

/** The longest reading file, in characters: short enough that one call of the Read tool returns it whole. */
export const FILE_LIMIT = 60_000;
/** Read whole by both readers, after the playbook. */
export const INHERITED = Object.freeze(['docs/subjects/physics-inherited.md', 'docs/subjects/chemistry-inherited.md']);
/** The checker's one section of the life-sciences playbook. */
export const CHECKER_SECTION = Object.freeze({ file: 'docs/subjects/life-sciences.md', section: 'Defect classes the checkers find' });
/** The shortcodes whose leading comment is the contract an author writes against. */
export const CONTRACTS = Object.freeze(['fillin', 'multiplechoice', 'textin', 'selfcheck', 'mediafigure', 'apfigure', 'sortbins', 'followup']);
export const SPECIMEN = 'tools/fixtures/physics-specimen.md';
const SHAPE_ROWS = { file: 'docs/subjects/chemistry.md', section: 'Shape rows' };

/** The folder of a page's reading files: `9.6`, or `9-review` for the Chapter Review page. */
export const pageKey = (page) => (/^Chapter (\d+) Review$/.exec(page) ? `${/^Chapter (\d+) Review$/.exec(page)[1]}-review` : page);

/**
 * The run facts cut by page. A level-1 heading `# PAGE 9.6 — <title>
 * (<module>)` or `# PAGE Chapter 9 Review (<module>)` opens that page's own
 * block, which runs to the next level-1 heading; everything else is every
 * page's.
 *
 * @returns {{ pages: Map<string, string>, forPage: (page: string) => string }}
 */
export function runFactsByPage(runFacts) {
  const lines = String(runFacts).split('\n');
  const tops = sections(runFacts).filter((section) => section.level === 1);
  const blocks = [];
  if (!tops.length || tops[0].start > 0) blocks.push({ page: null, text: lines.slice(0, tops.length ? tops[0].start : lines.length).join('\n') });
  for (const top of tops) {
    const named = /^PAGE\s+(?:(\d+\.\d+)|Chapter (\d+) Review)(?=$|[\s—–:(-])/.exec(top.title);
    if (/^PAGE\b/.test(top.title) && !named) throw new Error(`the run facts' heading "# ${top.title}" names no page: write "# PAGE 9.6 — <title> (<module>)" or "# PAGE Chapter 9 Review (<module>)"`);
    blocks.push({ page: named ? (named[1] ?? `${named[2]}-review`) : null, text: lines.slice(top.start, top.end).join('\n') });
  }
  const pages = new Map();
  for (const block of blocks) {
    if (block.page === null) continue;
    if (pages.has(block.page)) throw new Error(`the run facts have two "# PAGE" blocks for ${block.page}`);
    pages.set(block.page, block.text);
  }
  const forPage = (page) => {
    if (!pages.has(page)) throw new Error(`the run facts have no "# PAGE" block for ${page} (they have: ${[...pages.keys()].join(', ') || 'none'})`);
    return blocks.filter((block) => block.page === null || block.page === page).map((block) => block.text.replace(/\s+$/, '')).join('\n\n');
  };
  return { pages, forPage };
}

/**
 * What a page's block of the run facts adds to its readers' files: under its
 * `## Reading list`, each bullet of the form
 *
 *     - `docs/subjects/math.md`, "Vectors"
 *     - `docs/subjects/chemistry.md`, "Shape rows": `number`, `explanation`
 *
 *     - `docs/subjects/calculus.md`, "Rulings on item shapes", 13
 *
 * names one section of one document, whole; or the named rows of "Shape
 * rows" with every row they cite; or the numbered items of a section that
 * is one numbered list. A bullet that opens with a path in backticks and is
 * none of the three is an error, so a slip in a bullet is not a section left
 * unread; a bullet that opens with anything else is the parent's note to the
 * reader and adds nothing.
 *
 * @returns {{ file: string, section: string, rows: string[] | null, items: number[] | null }[]}
 */
export function readingAdded(pageBlock, page = 'the page') {
  const list = sections(pageBlock).find((section) => section.level === 2 && section.title === 'Reading list');
  if (!list) throw new Error(`the run facts' block for ${page} has no "## Reading list": write the heading, with "- none" under it where the page adds nothing`);
  const bullets = [];
  for (const line of list.text.split('\n').slice(1)) {
    if (/^- /.test(line)) bullets.push(line);
    else if (/^\s+\S/.test(line) && bullets.length) bullets[bullets.length - 1] += ` ${line.trim()}`;
  }
  const added = [];
  for (const bullet of bullets) {
    if (!/^- `[^`]+\.md`/.test(bullet)) continue;
    const match = /^- `([^`]+\.md)`, "([^"]+)"(?:: (.*)|((?:, \d+)+))?$/.exec(bullet.trimEnd());
    if (!match) throw new Error(`${page}, "Reading list": this bullet names a document and is none of the three forms — \`<file>\`, "<Section>" · \`<file>\`, "<Section>": \`row\`, \`row\` · \`<file>\`, "<Section>", 13 — so nothing would be read for it:\n  ${bullet}`);
    const [, file, section, tail, numbers] = match;
    if (!existsSync(path.join(root, file))) throw new Error(`${page}, "Reading list": no such document ${file} (give the path from the repository root)`);
    const rows = tail === undefined ? null : [...tail.matchAll(/`([^`]+)`/g)].map((row) => row[1]);
    if (rows && !(file === SHAPE_ROWS.file && section === SHAPE_ROWS.section)) throw new Error(`${page}, "Reading list": rows are named only for \`${SHAPE_ROWS.file}\`, "${SHAPE_ROWS.section}" (got ${file}, "${section}")`);
    if (rows && !rows.length) throw new Error(`${page}, "Reading list": the bullet for "${section}" ends in a colon and names no row`);
    const items = numbers === undefined ? null : [...numbers.matchAll(/\d+/g)].map((number) => Number(number[0]));
    added.push({ file, section, rows, items });
  }
  return added;
}

/**
 * One numbered item of a section that is a numbered list ("13. **An ask
 * whose printed answer…"), with its indented lines, up to the next item or
 * heading.
 */
export function numberedItem(sectionText, number, where = 'the section') {
  const lines = sectionText.split('\n');
  const start = lines.findIndex((line) => new RegExp(`^${number}\\. `).test(line));
  if (start < 0) throw new Error(`${where} has no item ${number}`);
  let end = start + 1;
  while (end < lines.length && !/^\d+\. /.test(lines[end]) && !/^#{1,6} /.test(lines[end])) end += 1;
  return lines.slice(start, end).join('\n').replace(/\s+$/, '');
}

/**
 * The reading a row of the page's own block calls for. A page that rules
 * one of these rows and does not list the section is refused, so a vector
 * page is not written by an author who was not handed the vector rules.
 * The vector rows are the rows of the playbook's "Answer shapes" that are
 * keyed in angle brackets (a test holds the list to the table). What no row
 * name tells is the parent's to list: a `function-of-time` that is a vector,
 * and a figure that is an `apfigure`.
 */
export const FORM_READING = Object.freeze([
  { rows: ['vector', 'vector-product', 'zero-vector', 'unit-vector', 'whole-number-vector', 'either-of-two-vectors'], file: 'docs/subjects/math.md', section: 'Vectors', items: null },
  { rows: ['proof'], file: 'docs/subjects/calculus.md', section: 'Rulings on item shapes', items: [13] },
  { rows: ['graph-reading'], file: 'docs/subjects/chemistry.md', section: 'Graph readings', items: null },
]);

/** The readings a page's block rules a row for and does not list, as the bullets to add. */
export function readingOwed(pageBlock, added) {
  const list = sections(pageBlock).find((section) => section.level === 2 && section.title === 'Reading list');
  const lines = pageBlock.split('\n');
  const outside = list ? [...lines.slice(0, list.start), ...lines.slice(list.end)].join('\n') : pageBlock;
  return FORM_READING.filter((form) => form.rows.some((row) => outside.includes(`\`${row}\``))
    && !added.some((entry) => entry.file === form.file && entry.section === form.section && (form.items ?? []).every((item) => entry.items === null || entry.items.includes(item))))
    .map((form) => ({ ...form, bullet: `- \`${form.file}\`, "${form.section}"${form.items ? `, ${form.items.join(', ')}` : ''}`, ruled: form.rows.filter((row) => outside.includes(`\`${row}\``)) }));
}

/** The leading comment of a shortcode: the contract an author writes its params against. */
export function shortcodeContract(name) {
  const file = `layouts/shortcodes/${name}.html`;
  const comment = /^\s*\{\{-?\s*\/\*[\s\S]*?\*\/\s*-?\}\}/.exec(readFileSync(path.join(root, file), 'utf8'));
  if (!comment) throw new Error(`${file} opens with no comment: the contract an author reads is gone`);
  return comment[0].trim();
}

/** The playbook as one section reader reads it: whole but for the sections the map takes from that reader, with the on-demand ones in `opened` kept. */
export function playbookFor(opened, playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8'), reader = 'author') {
  const lines = playbook.split('\n');
  const dropped = new Set(exceptList(playbook, reader).filter((name) => !opened.includes(name)));
  const cut = sections(playbook).filter((section) => dropped.has(section.title));
  return lines.filter((_, index) => !cut.some((section) => index >= section.start && index < section.end)).join('\n').replace(/\n{3,}/g, '\n\n');
}

/**
 * The parts of one reader's reading for one page, in the order they are read.
 *
 * @param {{ page: string, reader: 'author' | 'checker', runFacts: string, opened: string[] }} of `page` is the folder's name (`9.6`, `9-review`); `opened` the on-demand sections the tool found for it
 * @returns {{ source: string, text: string }[]}
 */
export function readingParts({ page, reader, runFacts, opened }) {
  if (!READERS.includes(reader)) throw new Error(`no such reader "${reader}" (${READERS.join(', ')})`);
  const read = (file) => readFileSync(path.join(root, file), 'utf8');
  const facts = runFactsByPage(runFacts);
  const block = facts.pages.get(page) ?? facts.forPage(page);
  const added = readingAdded(block, page);
  const owed = readingOwed(block, added);
  if (owed.length) throw new Error(`${page}: its block of the run facts rules ${owed.map((form) => form.ruled.map((row) => `\`${row}\``).join(' and ')).join(', and ')}, and its "Reading list" lacks the rules for it — add:\n${owed.map((form) => `  ${form.bullet}`).join('\n')}`);
  const onDemand = ON_DEMAND.map((entry) => entry.section);
  const fromPlaybook = added.filter((entry) => entry.file === PLAYBOOK);
  for (const entry of fromPlaybook) {
    if (!onDemand.includes(entry.section) || entry.items) throw new Error(`${page}, "Reading list": "${entry.section}" of ${PLAYBOOK} is ${!onDemand.includes(entry.section) ? (exceptList(undefined, reader).includes(entry.section) ? 'another reader’s section' : 'read whole already') : 'opened whole'}; a bullet names only a section opened on demand, whole (${onDemand.join('; ')})`);
  }
  const open = onDemand.filter((name) => opened.includes(name) || fromPlaybook.some((entry) => entry.section === name));
  const parts = [
    { source: `the run facts: what is every page’s, and the block of ${page}`, text: facts.forPage(page) },
    { source: `${PLAYBOOK}, whole but for the sections another reader or another form owns${open.length ? `; opened for this page: ${open.map((name) => `"${name}"`).join(', ')}` : ''}`, text: playbookFor(open, undefined, reader) },
    ...INHERITED.map((file) => ({ source: `${file}, whole`, text: read(file) })),
  ];
  for (const entry of added.filter((item) => item.file !== PLAYBOOK)) {
    if (entry.items) {
      const section = sectionNamed(read(entry.file), entry.section, entry.file).text;
      parts.push({ source: `${entry.file}, "${entry.section}", ${entry.items.join(', ')}`, text: entry.items.map((number) => numberedItem(section, number, `${entry.file}, "${entry.section}"`)).join('\n\n') });
    } else if (entry.rows) {
      const all = shapeRows(read(entry.file));
      const unknown = entry.rows.filter((name) => !all.some((row) => row.key === name));
      if (unknown.length) throw new Error(`${page}, "Reading list": ${entry.file}, "${entry.section}" has no row ${unknown.map((name) => `\`${name}\``).join(', ')}`);
      const rows = rowsToRead(entry.rows, all);
      parts.push({ source: `${entry.file}, "${entry.section}": the rows ${rows.map((row) => `\`${row.key}\``).join(', ')} (the rows the run facts name, and each row they cite)`, text: rows.map((row) => `### \`${row.key}\`\n\n${row.text}`).join('\n\n') });
    } else {
      parts.push({ source: `${entry.file}, "${entry.section}"`, text: sectionNamed(read(entry.file), entry.section, entry.file).text });
    }
  }
  if (reader === 'checker') parts.push({ source: `${CHECKER_SECTION.file}, "${CHECKER_SECTION.section}"`, text: sectionNamed(read(CHECKER_SECTION.file), CHECKER_SECTION.section, CHECKER_SECTION.file).text });
  if (reader === 'author') {
    parts.push({ source: `the shortcode contracts: the leading comment of ${CONTRACTS.map((name) => `layouts/shortcodes/${name}.html`).join(', ')}`, text: CONTRACTS.map((name) => `<!-- layouts/shortcodes/${name}.html -->\n${shortcodeContract(name)}`).join('\n\n') });
    parts.push({ source: `${SPECIMEN}: the format of a Physics page (its text is cut and altered)`, text: read(SPECIMEN) });
  }
  return parts.map((part) => ({ source: part.source, text: part.text.replace(/\s+$/, '') }));
}

/** A text in pieces no longer than `limit`, cut before a `##` heading, else before a `###` heading, else at a blank line, else at a line. */
export function piecesOf(text, limit = FILE_LIMIT) {
  if (text.length <= limit) return [text];
  for (const boundary of [/^## /, /^### /, /^$/, null]) {
    const lines = text.split('\n');
    const starts = [0];
    let fenced = false;
    lines.forEach((line, index) => {
      if (/^\s*(?:```|~~~)/.test(line)) fenced = !fenced;
      if (index && (boundary === null || (!fenced && boundary.test(line)))) starts.push(index);
    });
    if (starts.length === 1) continue;
    const chunks = starts.map((start, i) => lines.slice(start, starts[i + 1] ?? lines.length).join('\n'));
    const pieces = [];
    for (const chunk of chunks) {
      const fits = pieces.length && pieces.at(-1).length + 1 + chunk.length <= limit;
      if (fits) pieces[pieces.length - 1] += `\n${chunk}`;
      else if (chunk.length <= limit) pieces.push(chunk);
      else pieces.push(...piecesOf(chunk, limit));
    }
    if (pieces.every((piece) => piece.length <= limit)) return pieces;
  }
  throw new Error(`a line of ${text.length} characters is longer than a reading file (${limit})`);
}

/**
 * One reader's files for one page: the parts in order, a part that does not
 * fit the room left in a file continued in the next.
 *
 * @returns {string[]} the text of `<reader>-1.md`, `<reader>-2.md`, …
 */
export function readingFiles({ page, reader, runFacts, opened, limit = FILE_LIMIT }) {
  const rule = (source, more) => `═════ ${more ? 'CONTINUED: ' : ''}${source} ═════`;
  // The head of a file is written once the count is known; room for it is kept.
  const HEAD = 700;
  const bodies = [''];
  for (const part of readingParts({ page, reader, runFacts, opened })) {
    let more = false;
    const pieces = piecesOf(part.text, limit - HEAD - part.source.length - 40);
    for (const piece of pieces) {
      const block = `${rule(part.source, more)}\n\n${piece}`;
      if (bodies.at(-1) && bodies.at(-1).length + 2 + block.length > limit - HEAD) bodies.push('');
      bodies[bodies.length - 1] += `${bodies.at(-1) ? '\n\n' : ''}${block}`;
      more = true;
    }
  }
  const who = reader === 'author' ? 'the author' : 'the checker';
  const where = /-review$/.test(page) ? `the Chapter ${page.split('-')[0]} Review page` : `Section ${page}`;
  return bodies.map((body, index) => [
    `READING FILE ${index + 1} OF ${bodies.length} — Physics 1, ${where} — for ${who}`,
    '',
    `Read all ${bodies.length} files of this set whole and in order (\`${reader}-1.md\` to \`${reader}-${bodies.length}.md\`), each with ONE call of the Read tool and no offset or limit. Never read them through the shell: it returns a long file as a short preview and drops the rest without saying what. Each part below names the repository file it is copied from, word for word; cite a rule by that file, its section, and the rule's bold opening words. The parent measures, from your transcript, whether every line reached you.`,
    '',
    body,
    '',
    `═════ END OF FILE ${index + 1} OF ${bodies.length}${index + 1 < bodies.length ? ` — read \`${reader}-${index + 2}.md\` next` : ' — the set is complete'} ═════`,
    '',
  ].join('\n'));
}

/**
 * Write the reading files of a chapter under `directory`, a folder for each
 * page that has a block in the run facts, and return what was written. A
 * page of the chapter with no block gets no folder and a row with `files: 0`
 * (a chapter split over two runs has blocks for the pages of this run only);
 * run facts with no block for any page of the chapter are refused, and so is
 * a block for a page the chapter does not have. Every page's set is made
 * before a file is written: one refused block, and the folders stand as they
 * were, with every refusal in the one error.
 */
export function writeReadingFiles(chapterNumber, directory, runFacts) {
  const written = [];
  const rows = readingList(chapterNumber);
  const blocks = [...runFactsByPage(runFacts).pages.keys()];
  const pages = rows.map((row) => pageKey(row.page));
  const strangers = blocks.filter((page) => !pages.includes(page));
  if (strangers.length) throw new Error(`the run facts have a "# PAGE" block for ${strangers.join(', ')}, and Chapter ${chapterNumber} has the pages ${pages.join(', ')}`);
  if (!blocks.length) throw new Error(`the run facts have no "# PAGE" block for any page of Chapter ${chapterNumber} (${pages.join(', ')}): write "# PAGE ${pages[0]} — <title> (<module>)" and its "## Reading list"`);
  // Every set is made before one file is written, so that a fault in one page's block leaves no folder half new.
  const sets = [];
  const faults = [];
  for (const row of rows) {
    const page = pageKey(row.page);
    if (!blocks.includes(page)) {
      sets.push({ page, files: null });
      continue;
    }
    try {
      sets.push({ page, files: READERS.map((reader) => ({ reader, texts: readingFiles({ page, reader, runFacts, opened: row.sections.map((section) => section.name) }) })) });
    } catch (error) {
      faults.push(error.message);
    }
  }
  if (faults.length) throw new Error(`${faults.length === 1 ? '' : `${faults.length} pages’ blocks are refused, and no file was written:\n`}${faults.join('\n')}`);
  for (const { page, files } of sets) {
    const folder = path.join(directory, page);
    rmSync(folder, { recursive: true, force: true });
    if (!files) {
      written.push({ page, reader: null, files: 0, characters: 0, words: 0 });
      continue;
    }
    mkdirSync(folder, { recursive: true });
    for (const { reader, texts } of files) {
      texts.forEach((text, index) => writeFileSync(path.join(folder, `${reader}-${index + 1}.md`), text));
      written.push({ page, reader, files: texts.length, characters: texts.reduce((sum, text) => sum + text.length, 0), words: texts.reduce((sum, text) => sum + countWords(text), 0) });
    }
  }
  return written;
}

function main(argv) {
  if (argv.includes('--write')) {
    const number = Number(argv[0]);
    const directory = argv[argv.indexOf('--write') + 1];
    const factsFile = argv.includes('--run-facts') ? argv[argv.indexOf('--run-facts') + 1] : null;
    if (!Number.isInteger(number) || !directory || !factsFile) throw new Error('usage: node tools/source/physics-reading.mjs <chapter> --write <directory> --run-facts <file>');
    if (!existsSync(factsFile)) throw new Error(`no such run facts ${factsFile}`);
    const written = writeReadingFiles(number, directory, readFileSync(factsFile, 'utf8'));
    console.log(`Reading files, Chapter ${number}, under ${directory} — each agent reads every file of its set with the Read tool:\n`);
    for (const row of written.filter((entry) => entry.files)) console.log(`  ${`${row.page}/${row.reader}-1.md … ${row.reader}-${row.files}.md`.padEnd(44)} ${String(row.files).padStart(2)} files  ${row.words.toLocaleString('en-US').padStart(7)} words`);
    const skipped = written.filter((entry) => !entry.files).map((entry) => entry.page);
    if (skipped.length) console.log(`\n  NOT WRITTEN, no "# PAGE" block in the run facts: ${skipped.join(', ')} — right for a page this run does not author, and a page of this run whose author would find no files`);
    console.log(`\nAfter each wave: npm run reader:measure -- <the session's subagents folder> --reading ${directory}`);
    return;
  }
  const [first] = argv;
  if (first === undefined) {
    const map = sectionMap();
    const width = Math.max(...map.map((row) => row.title.length + (row.level === 3 ? 2 : 0)));
    console.log(`${PLAYBOOK}: who reads each section (a section author and its checker)\n`);
    for (const row of map) console.log(`  ${`${row.level === 3 ? '  ' : ''}${row.title}`.padEnd(width)} ${String(row.words).padStart(6)}  ${row.reads}`);
    const total = (test) => map.filter(test).reduce((sum, row) => sum + row.words, 0);
    console.log(`\n  read whole by both ${total((row) => row.reads === 'whole').toLocaleString('en-US')} words; by one of the two ${total((row) => row.reads.startsWith('the ')).toLocaleString('en-US')}; on demand ${total((row) => row.reads.startsWith('on demand')).toLocaleString('en-US')}; another reader’s ${total((row) => row.reads.startsWith('not')).toLocaleString('en-US')} (the lines above the first heading are read whole and are not in these sums)`);
    return;
  }
  const number = Number(first);
  if (!Number.isInteger(number)) throw new Error('usage: node tools/source/physics-reading.mjs [<chapter>]');
  console.log(`Reading list, Chapter ${number} — the sections of ${PLAYBOOK} each page’s author and checker open, beside what both read whole:\n`);
  console.log(formatReadingList(readingList(number)));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`physics-reading: ${error.message}`);
    process.exit(2);
  }
}
