// The reading list of a Physics page: which sections of
// docs/subjects/physics.md its author and its checker read whole, which they
// open only when the page meets the form, and which are another reader's.
//
// A section author used to read the playbook whole. Some of it is for a page
// that keys a construction or a drawing, some for the Chapter Review page,
// and some for the parent or the Knowledge Check kit. Those sections are
// read ON DEMAND: this tool names them for each page of a chapter from the
// pinned CNXML, the run facts paste its lines, and the author and checker
// briefs send a reader to them. No sentence of the playbook is cut or moved
// for it (docs/briefs/consolidate.md, "At a block's end").
//
// The map is of physics.md alone. docs/subjects/physics-inherited.md, what
// the book takes from Chemistry, is read whole by both readers.
//
// Usage:
//   node tools/source/physics-reading.mjs             every section of the playbook, its words, and who reads it
//   node tools/source/physics-reading.mjs <chapter>   each page of the chapter and the sections it opens on demand
//
// The map below is the one place that says who reads a section.
// `data/corpus-words.json` lists the same sections under `except` for the
// two Physics readers, and a test holds the two together and refuses a
// section of the playbook that the map does not name
// (physics-reading.test.mjs), so a section added to the playbook is read
// whole until someone rules otherwise here.
//
// The triggers are broad on purpose. A section opened without need costs a
// few hundred words; one not opened is a rule not read. A trigger reads the
// stems and answers of the keyed exercises and the worked examples, and
// nothing else: a section's body text that only mentions a ruler does not
// open "Answers measured on a drawing".
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { keyedUnits, workedExamples } from '../lib/keyed-units.mjs';
import { parseCollectionXml } from '../lib/openstax-source.mjs';
import { countWords, sectionNamed, sections } from '../build/corpus-words.mjs';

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

export const OTHER_READERS = Object.freeze([
  { section: 'What the scan found', reader: 'the parent, with the prep tool’s inventory' },
  { section: 'Knowledge Checks', reader: 'the Knowledge Check kit (docs/briefs/physics/kc-run.md)' },
  { section: 'Tools', reader: 'the parent' },
  { section: 'Owed, and when', reader: 'the parent' },
  { section: 'What the readiness scan found', reader: 'the parent and the values reading' },
]);

/** The names a section reader's entry in data/corpus-words.json lists under `except`, in the playbook's order. */
export function exceptList(playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8')) {
  const named = new Set([...ON_DEMAND, ...OTHER_READERS].map((entry) => entry.section));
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
    return { title: section.title, level: section.level, words, reads: demand ? `on demand: ${demand.opens}` : other ? `not a section reader’s: ${other.reader}` : 'whole' };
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

function main(argv) {
  const [first] = argv;
  if (first === undefined) {
    const map = sectionMap();
    const width = Math.max(...map.map((row) => row.title.length + (row.level === 3 ? 2 : 0)));
    console.log(`${PLAYBOOK}: who reads each section (a section author and its checker)\n`);
    for (const row of map) console.log(`  ${`${row.level === 3 ? '  ' : ''}${row.title}`.padEnd(width)} ${String(row.words).padStart(6)}  ${row.reads}`);
    const total = (test) => map.filter(test).reduce((sum, row) => sum + row.words, 0);
    console.log(`\n  read whole ${total((row) => row.reads === 'whole').toLocaleString('en-US')} words; on demand ${total((row) => row.reads.startsWith('on demand')).toLocaleString('en-US')}; another reader’s ${total((row) => row.reads.startsWith('not')).toLocaleString('en-US')} (the lines above the first heading are read whole and are not in these sums)`);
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
