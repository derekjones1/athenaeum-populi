/**
 * A section page's worked examples and titled boxes against the titles its
 * module prints (docs/subjects/physics.md, "Worked examples and body claims";
 * proposed at Physics block 1, written December 28, 2026). Physics only: the
 * rules are that book's.
 *
 *   exampleFailures  each `**Example.** *Title.*` prints the parts the source
 *                    titles inside its `<example>` (Strategy, Solution,
 *                    Significance), in the source's order, and no other; and
 *                    each example of the module is on the page
 *   boxFailures      the page's `titledbox` titles are, in order and word for
 *                    word, the `<title>`s of the module's `<note>`s that have
 *                    no class
 *
 * `structureFailures(section, markdown, moduleXml)` runs both and returns
 * sentences; `checkCoverage` (verify-source-coverage.mjs) reports each as a
 * failure. A Chapter Review page is not read: it holds neither.
 *
 * What is NOT read: whether the words under a part's title are that part's (a
 * strategy printed under **Solution.**), the words of a box, and where on the
 * page an example or a box stands.
 *
 * Measured December 28, 2026 on Physics 1, Chapters 1 to 9: 134 examples and
 * 33 titled boxes, 0 hits.
 */
import { descendants, localName, normalizeWhitespace, pageScope, parseXml, textContent } from '../lib/openstax-source.mjs';
import { shortcodes } from '../lib/content.mjs';
import { subjectOf } from '../lib/books.mjs';
import { texAsText } from '../lib/keyed-units.mjs';

/** A title as it reads: a symbol in math is its letter ("(constant $a$)" is the source's "(constant a)"), the spaces MathML leaves around it closed. */
const titleText = (title) => normalizeWhitespace(texAsText(String(title ?? '')))
  .replace(/([([])\s+/g, '$1').replace(/\s+([)\],.])/g, '$1');

/** A title without the period a run-in heading ends on. */
const unstopped = (title) => titleText(title).replace(/\.$/, '');

const said = (titles) => (titles.length ? titles.map((title) => `“${title}”`).join(', ') : 'none');

/** The worked examples of a module in order: `{ title, parts }`, the example's own title and the titles inside it. A title in a figure, a table, a note, or an exercise is not a part's. */
export function moduleExamples(moduleXml) {
  const apart = (node) => ['figure', 'table', 'note', 'exercise'].includes(localName(node));
  return descendants(parseXml(moduleXml), (node) => localName(node) === 'example').map((example) => {
    const [title, ...parts] = descendants(example, (node) => localName(node) === 'title' || apart(node), { prune: apart })
      .filter((node) => localName(node) === 'title').map((node) => unstopped(textContent(node)));
    // (14.1's dam titles its part "solution": the page's title has its capital.)
    return { title: title ?? '', parts: parts.map((part) => part.replace(/^\p{Ll}/u, (letter) => letter.toUpperCase())) };
  });
}

/** What ends a worked example on a page: the next one, a heading, or an item. */
const EXAMPLE_ENDS = /^(?:\*\*Example\.\*\*|#{1,6} |\{\{<\s*(?:fillin|multiplechoice|textin|selfcheck|sortbins|graphplot|followup)\b|<small>)/m;

/** The worked examples a page prints, in order: `{ title, parts, line }`, a part being a bold title with its period at the head of a paragraph (`**Strategy.**`). */
export function pageExamples(markdown) {
  const page = String(markdown);
  return [...page.matchAll(/^\*\*Example\.\*\*[ \t]*(?:\*((?:[^*\n]|\*\*[^*\n]*\*\*)+)\*)?/gm)].map((open) => {
    const rest = page.slice(open.index + open[0].length);
    const end = rest.search(EXAMPLE_ENDS);
    const body = (end === -1 ? rest : rest.slice(0, end)).replace(/\{\{<\s*(mediafigure|apfigure|titledbox)\b[\s\S]*?\{\{<\s*\/\1\s*>\}\}/g, ' ');
    return {
      title: unstopped(open[1]),
      parts: [...body.matchAll(/^\*\*([^*\n]+)\.\*\*/gm)].map((match) => unstopped(match[1])),
      line: page.slice(0, open.index).split('\n').length,
    };
  });
}

export function exampleFailures(markdown, moduleXml) {
  const failures = [];
  const free = pageExamples(markdown);
  const fold = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  for (const example of moduleExamples(moduleXml)) {
    // (Two examples of one title, 3.4's "Calculating Final Velocity", are taken in order.)
    const at = free.findIndex((other) => fold(other.title) === fold(example.title));
    if (at === -1) {
      failures.push(`the source's worked example “${example.title}” is not on the page — print it as \`**Example.** *${example.title}.*\` with the source's parts (${said(example.parts)})`);
      continue;
    }
    const [own] = free.splice(at, 1);
    if (own.parts.join('|') === example.parts.join('|')) continue;
    failures.push(`line ${own.line}: the worked example “${example.title}” prints the parts ${said(own.parts)}, and the source titles ${said(example.parts)} — an example prints the parts the source titles, in its order, and no others: ${example.parts.map((part) => `\`**${part}.**\``).join(', ') || 'no part has a title'}`);
  }
  for (const own of free) failures.push(`line ${own.line}: the worked example “${own.title}” is none of the source's (${said(moduleExamples(moduleXml).map((example) => example.title))}) — print the source's title, word for word, or take the example out`);
  return failures;
}

/** The titles of a module's boxed laws and definitions: its `<note>`s with a title and no class, in order. */
export const moduleBoxTitles = (moduleXml) => descendants(parseXml(moduleXml), (node) => localName(node) === 'note' && !String(node.attributes?.class ?? '').trim())
  .map((note) => (note.children ?? []).find((child) => localName(child) === 'title')).filter(Boolean).map((title) => titleText(textContent(title)));

export function boxFailures(markdown, moduleXml) {
  const theirs = moduleBoxTitles(moduleXml);
  const boxes = [...shortcodes(markdown, 'titledbox')].map((box) => ({ title: titleText(box.params.title), line: String(markdown).slice(0, box.index).split('\n').length }));
  const at = Array.from({ length: Math.max(theirs.length, boxes.length) }, (_, index) => index).find((index) => boxes[index]?.title !== theirs[index]);
  if (at === undefined) return [];
  const where = boxes[at] ? `line ${boxes[at].line}: the titled box “${boxes[at].title}” stands` : 'the page ends its titled boxes';
  const wants = theirs[at] === undefined ? 'where the module boxes no further titled law or definition' : `where the module's titled box ${at + 1} is “${theirs[at]}”`;
  return [`${where} ${wants} — the page's \`titledbox\` titles are the module's \`<note>\` titles, in its order and word for word: ${said(theirs)}`];
}

/** Both, for a section page of Physics; none for any other page. */
export function structureFailures(section, markdown, moduleXml) {
  if (subjectOf(section.localPath) !== 'physics' || pageScope(section) !== 'section') return [];
  return [...exampleFailures(markdown, moduleXml), ...boxFailures(markdown, moduleXml)];
}
