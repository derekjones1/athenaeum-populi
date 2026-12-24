#!/usr/bin/env node
/**
 * The parent's tools for a Knowledge Check run
 * (docs/briefs/anatomy-physiology/kc-run.md, docs/briefs/chemistry/kc-run.md).
 * Every earlier check run rebuilt these in its scratchpad; they live here
 * now. `examples` and `sources` read a keyed-only book (Chemistry), whose
 * checks re-ask worked examples; the rest read any book.
 *
 *   weights <book-dir> [--write]
 *       Chapters and checks share one sequential weight order (the core
 *       playbook, "Where the file goes"): each chapter in number order, each
 *       `knowledge-check-XX-YY.md` right after chapter YY. The weights are
 *       DERIVED from which chapters and checks exist, so landing a check
 *       needs no shift range — the one step earlier runs got wrong (a shift
 *       started at the unit's first chapter instead of the chapter after its
 *       last). A book's `appendices/` landing takes the weight after every
 *       chapter and check, so landing a chapter moves it too. Prints every
 *       file whose weight differs; `--write` rewrites them. Exit 1 on a
 *       difference without `--write`.
 *   assemble <out-page> --head <file> --foot <file> <chapter-scratch>...
 *       Concatenates the head (frontmatter and the opening callout), the
 *       `## Chapter N` blocks cut from each author's scratch page, and the
 *       foot (the attribution footer, last). Refuses chapters out of order, a
 *       `### N.M` heading under the wrong chapter, and a head whose
 *       `source_chapters` does not name exactly the chapters assembled.
 *   notes <page> <provenance.json>... --out <dir>
 *       Turns the authors' provenance files — `{ "<item stem>": "KC <n>
 *       <N.M> § <subsection>, m<module>", … }` — into a merge-ready ledger
 *       result for every item on the assembled page (matched by the stem with
 *       Markdown and HTML stripped), keeping any verdict and `solved` the
 *       ledger already holds. An item with no provenance whose record is
 *       already a solved `KC <n> <N.M> §` record (a block derived from another
 *       volume's check) keeps it. Lists items with no provenance and provenance
 *       that matched no item; exit 1 on either.
 *   leaks <page>
 *       Report only: every item whose key or accept member (or its regular
 *       plural or singular) is printed in ANOTHER item's stem, options,
 *       rubric, or sortbins labels anywhere on the page. (A root match, which
 *       the textin hint lint uses on a neighbour, drowns a whole page in
 *       "cyclin"/"cycle" hits, so it is left to the reader.) The KC playbook's
 *       whole-page grep, run after every replacement round; a hit is a
 *       candidate for the parent's read, not a verdict — ordinary vocabulary
 *       recurs across unrelated sections. A fill-in is read too: its stem as
 *       printed text, and its key as a NUMBER of three digits or more that
 *       another item's stem or options print (a worked example whose answer
 *       is the next example's given datum).
 *   examples <book-dir> <first>-<last>
 *       The worked examples of every mapped section of those chapters, from
 *       the pinned CNXML: title, question, the end of the Solution, the
 *       example its question leans on, the images it holds. The run facts'
 *       inventory for a keyed-only book's check.
 *   sources <page-or-dir>...
 *       The gate for "a graded item needs a source key" on a keyed-only
 *       book's check (docs/knowledge-check-playbook-chemistry.md, "Where the
 *       items come from"): every `fillin`, and every `textin` that declares
 *       `answerForm="formula"` or `"equation"`, must print a worked example's
 *       question from the module of the `### N.M` section it sits under, and
 *       its key must be what that example's Solution prints — to the
 *       significant figures a declared `sig-figs:<n>` names, and not a
 *       number the question itself gives. Exit 1 on any other item. A
 *       directory is walked for `knowledge-check-XX-YY.md`; a check of a
 *       book that is not keyed-only is passed over. An absent source bundle
 *       is skipped, and fails under ATHENAEUM_REQUIRE_SOURCES=1.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseCliArgs } from '../lib/cli.mjs';
import { bookKeyOf, parseFrontmatter, shortcodes } from '../lib/content.mjs';
import { KEYED_ONLY_BOOKS, isMeasuredModule, moduleAliases, printedNumerals, sequentialParts, solutionStart, unitFor, unlinked, workedExampleUnits, workedExamples } from '../lib/keyed-units.mjs';
import { bundleSourceDirectory, descendants, elementChildren, firstElement, loadSourceLock, localName, parseXml, textContent } from '../lib/openstax-source.mjs';
import { ELEMENT_DATA_BOOKS, askedConfigurations, judgeKeyedUnit, keyNumeral, pageItems, rateChain, sameNumeral, sourceMassActions } from '../verify/verify-source-keys.mjs';
import { loadElements } from '../lib/elements.mjs';
import { normalizeStem } from '../lib/practice-index.mjs';
import { extractExercises, readLedger } from '../verify/answer-ledger.mjs';
import { chemCanon } from '../../assets/js/lib/text/check-chem.mjs';
import { foldedForms, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { equationMemberPrinted } from '../lint/lints-leaks.mjs';

const CHECK_FILE = /^knowledge-check-(\d+)-(\d+)\.md$/;
const CHAPTER_DIR = /^(\d+)-/;

/* ---- weights --------------------------------------------------------------- */

/** @returns {{ file: string, current: number|null, target: number }[]} in weight order */
export function plannedWeights(bookDir) {
  const names = readdirSync(bookDir, { withFileTypes: true });
  const chapters = names
    .filter((entry) => entry.isDirectory() && CHAPTER_DIR.test(entry.name))
    .map((entry) => ({ number: Number(entry.name.match(CHAPTER_DIR)[1]), file: path.join(bookDir, entry.name, '_index.md') }))
    .sort((a, b) => a.number - b.number);
  const checks = names
    .filter((entry) => entry.isFile() && CHECK_FILE.test(entry.name))
    .map((entry) => ({ last: Number(entry.name.match(CHECK_FILE)[2]), file: path.join(bookDir, entry.name) }));
  const order = [];
  for (const chapter of chapters) {
    order.push(chapter.file);
    for (const check of checks.filter((c) => c.last === chapter.number)) order.push(check.file);
  }
  const placed = new Set(order);
  const orphans = checks.filter((check) => !placed.has(check.file));
  if (orphans.length) {
    throw new Error(`no chapter ends where ${orphans.map((o) => path.basename(o.file)).join(', ')} does — author the chapter first`);
  }
  // A book's appendices follow its last chapter or check, whatever exists:
  // the sidebar lists them at the end, so their weight is always the last.
  if (names.some((entry) => entry.isDirectory() && entry.name === 'appendices')) {
    order.push(path.join(bookDir, 'appendices', '_index.md'));
  }
  return order.map((file, index) => {
    const weight = parseFrontmatter(readFileSync(file, 'utf8')).attributes.weight;
    return { file, current: weight === undefined ? null : Number(weight), target: index + 1 };
  });
}

function writeWeight(file, target) {
  const text = readFileSync(file, 'utf8');
  const end = text.indexOf('\n---', 4);
  const head = text.slice(0, end);
  if (!/^weight:\s*\S+/m.test(head)) throw new Error(`${file} has no weight line in its frontmatter`);
  writeFileSync(file, head.replace(/^weight:\s*\S+/m, `weight: ${target}`) + text.slice(end));
}

/* ---- assemble -------------------------------------------------------------- */

/** The `## Chapter N` blocks of one scratch page: from the first chapter
 * heading to the footer (a `<small>` paragraph, with its `---` rule). */
export function chapterBlocks(scratch) {
  const start = scratch.search(/^## Chapter \d+/m);
  if (start === -1) return '';
  let body = scratch.slice(start);
  const foot = body.search(/^(?:---\s*\n\s*)?<small>/m);
  if (foot !== -1) body = body.slice(0, foot);
  return body.trimEnd();
}

export function assemble(head, scratches, foot) {
  const blocks = scratches.map(chapterBlocks);
  const chapters = [];
  for (const [index, block] of blocks.entries()) {
    if (!block) throw new Error(`scratch page ${index + 1} holds no "## Chapter N" block`);
    let current = null;
    for (const line of block.split('\n')) {
      const chapter = line.match(/^## Chapter (\d+)\b/);
      if (chapter) {
        current = Number(chapter[1]);
        if (chapters.length && current <= chapters[chapters.length - 1]) {
          throw new Error(`Chapter ${current} is out of order after Chapter ${chapters[chapters.length - 1]}`);
        }
        chapters.push(current);
      }
      const section = line.match(/^### (\d+)\.\d+\b/);
      if (section && Number(section[1]) !== current) throw new Error(`"${line.trim()}" sits under Chapter ${current}`);
    }
  }
  const range = parseFrontmatter(head).attributes.source_chapters;
  const [first, last] = String(range ?? '').split('-').map(Number);
  const expected = Number.isInteger(first) && Number.isInteger(last)
    ? Array.from({ length: last - first + 1 }, (_, i) => first + i) : [];
  if (expected.join(',') !== chapters.join(',')) {
    throw new Error(`source_chapters "${range}" does not match the chapters assembled (${chapters.join(', ')})`);
  }
  return `${head.trimEnd()}\n\n${blocks.join('\n\n')}\n\n${foot.trim()}\n`;
}

/* ---- notes ----------------------------------------------------------------- */

const stemKey = (question) => normalizeStem(String(question ?? '').replace(/<[^>]+>/g, ' '));

/** @returns {{ results: object[], missing: object[], unused: string[] }} */
export function provenanceResults(exercises, provenance, entries = {}) {
  const byStem = new Map(Object.entries(provenance).map(([stem, note]) => [stemKey(stem), { stem, note }]));
  const used = new Set();
  const results = [];
  const missing = [];
  const kept = [];
  for (const exercise of exercises) {
    const found = byStem.get(stemKey(exercise.params?.question));
    if (!found) {
      // An item of a block derived from another volume's check (calculus-shared.mjs
      // check-block) keeps the record its origin earned: the note already ties it to
      // the origin's check and it was solved there.
      const held = entries[exercise.hash];
      if (held?.solved && /^KC \d+ \d+\.\d+ § /.test(held.note ?? '')) kept.push(exercise.hash);
      else missing.push({ line: exercise.line, kind: exercise.kind, question: exercise.params?.question ?? '' });
      continue;
    }
    if (!/^KC \d+ \d+\.\d+ § /.test(found.note)) throw new Error(`provenance for "${found.stem}" does not open "KC <n> <N.M> § …": ${found.note}`);
    used.add(found.stem);
    const existing = entries[exercise.hash];
    results.push({
      hash: exercise.hash,
      verdict: existing?.verdict ?? 'ok',
      note: found.note,
      ...(existing?.solved ? { solved: existing.solved } : {}),
    });
  }
  const unused = [...byStem.values()].filter((entry) => !used.has(entry.stem)).map((entry) => entry.stem);
  return { results, missing, unused, kept };
}

/* ---- leaks ----------------------------------------------------------------- */

/** A stem's numbers as `printedNumerals` reads them: TeX's `\times10^{n}` and `{,}` grouping written as print. */
const numeralText = (text) => String(text ?? '').replace(/\\times\s*/g, ' × ').replace(/\{,\}/g, '').replace(/\$/g, ' ').replace(/10\^(-?\d)/g, '10^{$1}');

const COUNT_KEY = /^(?:\d[\d ,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|hundred)$/;

/** Each item's keys and the text it prints, in page order. */
export function checkItems(markdown) {
  const items = [];
  const lineOf = (index) => markdown.slice(0, index).split('\n').length;
  for (const kind of ['multiplechoice', 'textin', 'selfcheck', 'sortbins', 'fillin']) {
    for (const sc of shortcodes(markdown, kind)) {
      const p = sc.params;
      // An equation field's accept members are equations, not words
      // (November 30, 2026): they are searched for as equations below.
      const equationField = kind === 'textin' && p.answerForm === 'equation';
      const keys = kind === 'textin' ? [p.answer, ...(equationField ? [] : String(p.accept ?? '').split('|'))]
        : kind === 'multiplechoice' ? [p.answer] : [];
      // A fill-in's key is a number: it leaks where another item prints the
      // same VALUE, however it is written. Three digits or more — a count
      // or a two-figure datum recurs across a page by chance.
      const number = kind === 'fillin' ? keyNumeral(p.answer) : null;
      // Where each printed run sits, so a reader can weigh the hit: a stem
      // that states the tested fact is the leak; an option or a revealed
      // rubric clause rarely is.
      const printed = { stem: p.question ?? '', option: '', rubric: '', label: '' };
      if (kind === 'multiplechoice') printed.option = sc.inner ?? '';
      if (kind === 'selfcheck') printed.rubric = (sc.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m)[1] ?? '';
      if (kind === 'sortbins') {
        try {
          const config = JSON.parse(sc.inner);
          printed.label = [...(config.bins ?? []), ...(config.items ?? []).map((item) => item.label)].join(' ');
        } catch { /* the lint names an unparseable config */ }
      }
      items.push({
        kind, line: lineOf(sc.index), index: sc.index,
        // A count key ("three") shares its option list with every other count
        // item on the page; it is never the leak this report is for.
        keys: keys.map((key) => normalizeText(key ?? '')).filter((key) => key.length >= 3 && !COUNT_KEY.test(key)),
        number: number && String(number.mantissa).length >= 3 ? { numeral: number, written: String(p.answer) } : null,
        numerals: Object.fromEntries(Object.entries(printed).map(([part, text]) => [part, printedNumerals(numeralText(text))])),
        printed: Object.fromEntries(Object.entries(printed).map(([part, text]) => [part, ` ${normalizeText(text)} `])),
        raw: printed,
        equationParams: equationField && p.accept ? p : null,
      });
    }
  }
  return items.sort((a, b) => a.index - b.index);
}

export function findLeaks(markdown) {
  const items = checkItems(markdown);
  const leaks = [];
  for (const owner of items) {
    if (owner.number) {
      for (const other of items) {
        if (other === owner) continue;
        for (const [part, numerals] of Object.entries(other.numerals)) {
          const same = numerals.find((numeral) => sameNumeral(numeral, owner.number.numeral));
          if (same) leaks.push({ key: owner.number.written, keyLine: owner.line, printedLine: other.line, part, as: same.printed, distance: Math.abs(other.index - owner.index) });
        }
      }
    }
    for (const key of owner.keys) {
      const forms = [key, ...foldedForms(key)];
      for (const other of items) {
        if (other === owner) continue;
        // Another multiple choice offering this key as an option is a leak
        // too; an item's own key among its own options is not (owner skipped).
        for (const [part, text] of Object.entries(other.printed)) {
          const form = forms.find((f) => text.includes(` ${f} `));
          if (form) leaks.push({ key, keyLine: owner.line, printedLine: other.line, part, as: form, distance: Math.abs(other.index - owner.index) });
        }
      }
    }
  }
  // An equation field's accept member printed as an equation, either way round.
  for (const owner of items.filter((item) => item.equationParams)) {
    for (const other of items) {
      if (other === owner) continue;
      for (const [part, text] of Object.entries(other.raw)) {
        const hit = equationMemberPrinted(text, owner.equationParams);
        if (hit) leaks.push({ key: hit.member, keyLine: owner.line, printedLine: other.line, part, as: hit.norm, distance: Math.abs(other.index - owner.index) });
      }
    }
  }
  return leaks.sort((a, b) => a.distance - b.distance);
}

/* ---- examples and sources: a keyed-only book's check ------------------------ */

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');

/**
 * The mapped sections of the book a path sits in, by section number, each
 * with the path of its pinned module: `{ book, sections: Map<"N.M",
 * { moduleId, modulePath, title, localPath }>, absent }`. The book is the
 * `content/<shelf>/<book>/` segment of the path, so a scratch copy of a
 * check at a mirrored path is read as the book it mirrors. `absent` is the
 * bundle's directory when the checkout is not there.
 */
export function bookSections(filePath, root = ROOT) {
  const bookKey = bookKeyOf(path.join(filePath, 'x'));
  const map = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-map.json'), 'utf8'));
  const lock = loadSourceLock(root);
  const mapped = map.sections.filter((section) => section.localPath.startsWith(`content/${bookKey}/`));
  const sections = new Map();
  let absent = null;
  for (const section of mapped) {
    const directory = bundleSourceDirectory(root, lock, section.bundle);
    if (!existsSync(directory)) absent = directory;
    sections.set(section.sourceSection, {
      moduleId: section.moduleId, title: section.sourceTitle, localPath: section.localPath,
      modulePath: path.join(directory, 'modules', section.moduleId, 'index.cnxml'),
    });
  }
  return { book: mapped[0]?.book ?? '', sections, absent };
}

const isLettered = (node) => localName(node) === 'list' && node.attributes['list-type'] === 'enumerated' && node.attributes['number-style'] === 'lower-alpha';
const isBulleted = (node) => localName(node) === 'list' && node.attributes['list-type'] === 'bulleted';

/** Every list `wanted` takes under `nodes`, in order, none inside another or inside a figure or a table. */
const listsIn = (nodes, wanted) => nodes.flatMap((node) => descendants(node, wanted, { prune: (inner) => wanted(inner) || ['figure', 'table'].includes(localName(inner)) }));

/** Each item of a list as a paragraph, opened by its letter where `from` numbers the first (0 is "(a)"). */
const itemParagraphs = (list, from = null) => elementChildren(list, 'item').map((item, index) => ({
  name: 'para', attributes: {},
  children: [...(from === null ? [] : [`(${String.fromCharCode(97 + from + index)}) `]), ...item.children],
}));

/**
 * A module's CNXML, parsed, with the parts of a worked example that its
 * markup numbers written out, for `workedExamples` and `workedExampleUnits`
 * (../lib/keyed-units.mjs), which read a question's prose and leave its
 * lists out. University Physics sets nine worked examples' parts as a
 * lettered list ("Calculating Instantaneous Acceleration", 3.3, m58284) and
 * two examples' data as a bulleted one (the four weighings of 1.6's bag of
 * apples): the parts were lost whole, and the question ended before them
 * (December 24, 2026).
 *
 * In the question, before the Strategy or the Solution, each item becomes a
 * paragraph, a lettered list's opened by the letter the list prints. The
 * Solution's one lettered list is opened by its letters too where the
 * question has at least as many parts, listed or typed "(a) … (b) …": each
 * part is then held to its own answer, not to all of them, and a part past
 * the list's last item (3.6's motorboat, five parts and four items) to none. A numbered list is left as it is: in a Solution it is a run of steps
 * (Chemistry's 11.4), and the one in a question is a procedure (Chemistry's
 * 9.3). Chemistry letters no list in a worked example and reads as before.
 */
export function withListedParts(xml) {
  const document = parseXml(xml);
  const physics = isMeasuredModule(document);
  const examples = descendants(document, (node) => localName(node) === 'example');
  const opens = (node, words) => localName(node) === 'para' && words.test(textContent(firstElement(node, 'title')).trim());
  const rewrite = (node, paragraphs) => {
    node.children = node.children.flatMap((child) => {
      if (typeof child === 'string') return [child];
      if (paragraphs.has(child)) return paragraphs.get(child);
      rewrite(child, paragraphs);
      return [child];
    });
  };
  const solutions = new Map();
  for (const example of examples) {
    const children = elementChildren(example);
    const solutionAt = solutionStart(children, physics);
    if (solutionAt < 1) continue;
    const askedTo = children.findIndex((child, index) => index > 0 && opens(child, /^(?:strategy|solution)\b/i));
    const asked = children.slice(0, askedTo);
    const lettered = listsIn(asked, isLettered);
    // (To the Significance, whose own lettered list answers nothing: 11.1's cylinder.)
    const workedTo = children.findIndex((child, index) => index > solutionAt && opens(child, /^(?:check your learning|significance)\b/i));
    solutions.set(example, listsIn(children.slice(solutionAt, workedTo === -1 ? children.length : workedTo), isLettered));
    rewrite(example, new Map([
      ...(lettered.length === 1 ? [[lettered[0], itemParagraphs(lettered[0], 0)]] : []),
      ...listsIn(asked, isBulleted).map((list) => [list, itemParagraphs(list)]),
    ]));
  }
  // The question's parts are counted as the reader itself splits them.
  const questions = new Map(workedExamples(document).map((example) => [example.id, sequentialParts(example.marked)?.parts.length ?? 0]));
  for (const [example, lists] of solutions) {
    if (lists.length !== 1) continue;
    const written = itemParagraphs(lists[0], 0);
    if (written.length <= questions.get(example.attributes.id)) rewrite(example, new Map([[lists[0], written]]));
  }
  return document;
}

/** The `### N.M` section each line of a check sits under ('' above the first, and after a `## ` heading). */
function sectionAtLine(markdown) {
  const at = [];
  let current = '';
  for (const line of markdown.split('\n')) {
    const section = line.match(/^### (\d+\.\d+)\b/);
    if (section) current = section[1];
    else if (/^## /.test(line)) current = '';
    at.push(current);
  }
  return (line) => at[line - 1] ?? '';
}

const SOURCED_FORMS = /^(?:formula|condensed|nuclear|equation|configuration|ordering|quantum-numbers|rate-law|mass-action|cell)$/;
/** The items of a keyed-only book's check that must re-ask a worked example. */
const mustBeSourced = (item) => item.type === 'fillin' || (item.type === 'textin' && SOURCED_FORMS.test(item.form || ''));

/** The longest run of a Solution's words read as one formula, and as one equation. */
const WINDOW = { formula: 14, condensed: 24, equation: 48, configuration: 48, ordering: 24, 'quantum-numbers': 32, 'rate-law': 40, 'mass-action': 40, cell: 48 };

/**
 * Whether a worked Solution prints a formula or an equation. A Solution is
 * prose — "We designate this by … adding a subscript 2. The formula is
 * Ca(H _2 PO _4 ) _2 ." — so the key is looked for as any run of its words,
 * each run read by the grader's own parser (`chemCanon`), which reads the
 * source's spaced subscripts and the page's print as one formula.
 */
/** The index after a state symbol that opens at `at` — "( a q )", "(aq)", "( s )" — or `at` where none does. */
function stateEnd(words, at) {
  if (/^\((?:aq|s|l|g)\)$/.test(words[at] ?? '')) return at + 1;
  if (words[at] !== '(') return at;
  let end = at + 1;
  while (end < words.length && /^[aqslg]$/.test(words[end])) end += 1;
  return words[end] === ')' && end > at + 1 ? end + 1 : at;
}

export function solutionPrints(solution, key, form) {
  return printedSpans(solution, key, form).length > 0;
}

/**
 * Where a worked Solution prints a key: every run of its words, as
 * `{ from, to }` word indices, that reads as the key (`solutionPrints`).
 */
export function printedSpans(solution, key, form) {
  const spans = [];
  const wanted = chemCanon(key, form);
  if (!wanted) return spans;
  // A nuclide's prescripts are glued to the word before them by the
  // Solution's reading ("Thus, the product is^{28}_{13} Al .", 21.2): they
  // open a word of their own.
  const words = String(solution).replace(GLUED_PRESCRIPT, '$1 $2').split(/\s+/).filter(Boolean);
  for (let from = 0; from < words.length; from += 1) {
    // A set of quantum numbers may open with its first label ("n = 4, l = 0, …").
    if (!/^(?:[\[(]?[A-Z0-9]|\^\{\d+\}_\{)/.test(words[from]) && !(form === 'rate-law' && /^(?:rate|\*?k\*?)/i.test(words[from])) && !(form === 'quantum-numbers' && /^[(\[{]?(?:n|[+−–-]?[\d.½])/.test(words[from]))) continue;
    // A configuration, an ordering, or a set of quantum numbers is read
    // whole: the first subshells of a longer configuration, the first
    // members of a longer ranking, or four values of a longer run of
    // numbers (a table of several sets) are not one the Solution prints.
    // An equation is read whole too: "HSO 3^{−} ( a q ) + HI ( a q ) ⇌ H 2 SO
    // 3 ( a q )" is no equation 14.1's Solution prints, which goes on "+ I^{−}
    // ( a q )".
    // A cell schematic is read whole: one that goes on past a line is longer.
    const goesOn = { cell: /^[│║|‖∥,]/, configuration: /^(?:[1-7]|[1-7]?[spdf]\^)/, ordering: /^[<>]/, 'quantum-numbers': /^[+−–-]?(?:\d|\.\d|\(|½)/, 'rate-law': /^(?:\[|\^)/, equation: /^(?:\+|⇌|⟶|→|⇄|<=>|->)$/ }[form];
    if (goesOn && form !== 'rate-law' && from > 0 && (goesOn.test(words[from - 1]) || /^[spdf]\^/.test(words[from - 1]))) continue;
    for (let to = from + 1; to <= Math.min(words.length, from + WINDOW[form]); to += 1) {
      // (A set ends with its spin, so a number after it starts the next row.)
      if (goesOn && form !== 'quantum-numbers' && to < words.length && !/[.,;:]$/.test(words[to - 1]) && goesOn.test(words[to])) continue;
      // (…nor where a state symbol the window leaves out stands before the "+".)
      if (form === 'equation' && to < words.length && !/[.,;:]$/.test(words[to - 1]) && goesOn.test(words[stateEnd(words, to)] ?? '')) continue;
      if (chemCanon(words.slice(from, to).join(' ').replace(/[.,;:]+$/, ''), form) === wanted) { spans.push({ from, to, words }); break; }
    }
  }
  return spans;
}

/** A nuclide's prescripts, "^{28}_{13}", as `answerText` writes them, and the same glued to the word before. */
const PRESCRIPT = /^\^\{\d+\}_\{[−–-]?\d+\}/;
const GLUED_PRESCRIPT = /(\S)(\^\{\d+\}_\{[−–-]?\d+\})/g;

/**
 * Whether a nuclide key is the last nuclide a worked Solution prints. 21.2's
 * Solution writes the reaction first — "²⁵₁₂Mg + ⁴₂He ⟶ ¹₁H + ᴬ_Z X" — and
 * then "Thus, the product is ²⁸₁₃Al.": the reactants and the proton are
 * nuclides it prints, and none is the answer. True for a key that is no
 * nuclide with both numbers.
 */
export function lastNuclidePrinted(solution, key) {
  if (!/^\^\d+_[−–-]?\d+/.test(chemCanon(key, 'formula') ?? '')) return true;
  return printedSpans(solution, key, 'formula').some(({ to, words }) => !words.slice(to).some((word) => PRESCRIPT.test(word)));
}

/**
 * The values a worked Solution gives the one case an item's stem names, in
 * the sentence before its closing: "Answer for the aldehyde, CH₂O." (20.3's
 * oxidation numbers of five carbons, asked for one). The Solution is read as
 * its clauses (split at ";" and at a full stop), and the case is each clause
 * that names it — by a word the sentence gives ("aldehyde") or by a formula
 * it prints ("For CH ₄ , …"). Under an oxidation-state closing only the
 * numbers the clause binds to "oxidation number" count: the aldehyde's clause
 * also prints its oxygen's −2. Null where the stem names no case; empty
 * where no clause names it.
 */
export function namedCaseValues(answer, question) {
  const sentences = String(question ?? '').split(/(?<=[.?!])\s+/);
  const closingAt = sentences.findLastIndex((sentence) => /^Enter\b/.test(sentence));
  const which = closingAt > 0 ? /^Answer for (?:the )?(.+?)\.$/.exec(sentences[closingAt - 1]) : null;
  if (!which) return null;
  const names = which[1].split(/,\s*/).map((name) => name.trim()).filter(Boolean);
  const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const namesCase = (piece) => names.some((name) => (/[A-Z]/.test(name)
    ? solutionPrints(piece, name, 'formula')
    : new RegExp(`\\b${escape(name)}\\b`, 'i').test(piece)));
  const pieces = String(answer ?? '').split(/[;.](?=\s|$)/).filter(namesCase);
  const oxidation = /\boxidation (?:number|state)\b/.test(sentences[closingAt]);
  const values = [];
  for (const piece of pieces) {
    if (!oxidation) { values.push(...printedNumerals(piece)); continue; }
    for (const match of piece.matchAll(/oxidation (?:number|state)(?: for the [a-z]+ atom)? (?:is|of) ([+−–-]?\d+)|([+−–-]?\d+) oxidation (?:number|state)\b/g)) {
      values.push(...printedNumerals(match[1] ?? match[2]).slice(0, 1));
    }
  }
  return values;
}

const ARROW = /^(?:⟶|→|⇌|⇄|<=>|->)$/;
/**
 * Whether an equation key is the last equation a worked Solution prints, not
 * a step on the way to it. The half-reaction method prints every step as an
 * equation — the skeletal half-reactions, step 7's sum with H⁺, step 8's line
 * with H⁺ and OH⁻ both (17.1) — and a cell example its two half-reactions
 * twice before the cell reaction (17.2): each is an equation the Solution
 * prints, and none is the answer. The key is held to the last run that reads
 * as it: no arrow may follow it in the part of the Solution the item asks.
 */
export function lastEquationPrinted(solution, key) {
  const spans = printedSpans(solution, key, 'equation');
  return spans.some(({ to, words }) => !words.slice(to).some((word) => ARROW.test(word)));
}

/**
 * Every ranking a worked Solution prints, as the grader's canonical
 * orderings. A Solution reasons in steps and prints the pieces before the
 * whole — "so Ge < Fl … so Kr < Br < Ge. Putting the trends together, we
 * obtain Kr < Br < Ge < Fl." (6.5) — so a key is held to the LONGEST: a
 * step is no answer to the question.
 */
export function printedOrderings(solution) {
  const words = String(solution).split(/\s+/).filter(Boolean);
  const found = new Set();
  for (let from = 0; from < words.length; from += 1) {
    for (let to = from + 3; to <= Math.min(words.length, from + WINDOW.ordering); to += 1) {
      const canon = chemCanon(words.slice(from, to).join(' ').replace(/[.,;:]+$/, ''), 'ordering');
      if (canon) found.add(canon);
    }
  }
  return [...found];
}

/** A species label as its characters: the source's "Sm 3+" part and its Solution's "Sm^{3+}" label are one. */
const tightLabel = (value) => String(value ?? '').normalize('NFKC').replace(/[\s{}^_]/g, '').replace(/[−–]/g, '-');

/**
 * The configurations a worked Solution prints each after its label, with
 * nothing between them but the next label — "Zn: [Ar]3 d^{10} 4 s^{2} Cr:
 * [Ar]3 d^{5} 4 s^{1} … Zn^{2+} : [Ar]3 d^{10} Cr^{3+} : [Ar]3 d^{3}" (7.1's
 * cations), "Se^{2–} : [Ar]3 d^{10} 4 s^{2} 4 p^{6} I^{–} : [Kr]4 d^{10} …"
 * (7.1's anions) — as verify-source-keys' `labelledConfigurations` entries
 * (`{ symbol, charged, canon, printed }`), each the longest run of words
 * after its label that reads as one configuration. [] unless two or more.
 */
export function proseConfigurations(solution) {
  const text = String(solution);
  const labels = [...text.matchAll(/(?<![\w^{}\]])([A-Z][a-z]?)\s*(?:\^\s*\{\s*(\d*\s*[+−–-])\s*\})?\s*:\s*/g)];
  const entries = [];
  labels.forEach((label, index) => {
    const end = index + 1 < labels.length ? labels[index + 1].index : text.length;
    const words = text.slice(label.index + label[0].length, end).split(/\s+/).filter(Boolean);
    const longest = (from) => {
      for (let count = Math.min(words.length - from, WINDOW.configuration); count >= 1; count -= 1) {
        const printed = words.slice(from, from + count).join(' ').replace(/[.,;:]+$/, '');
        const canon = chemCanon(printed, 'configuration');
        if (canon) return { canon, printed, end: from + count };
      }
      return null;
    };
    let read = longest(0);
    // A configuration rewritten after "=" — "Fe^{2+} : …4 s^{2} 3 d^{6} =
    // …3 d^{6}", "Sm^{3+} : …6 s^{2} 4 f^{6} = …4 f^{5}" (6.4's ions) — is
    // the label's answer as the last form it is given in.
    // `end` is the word after the form, counted from the label: each pass
    // moves past one "=", and a "=" no configuration follows ends the walk.
    while (read && words[read.end] === '=') {
      const next = longest(read.end + 1);
      if (!next) break;
      read = next;
    }
    if (read) entries.push({ symbol: label[1], charged: Boolean(label[2]), label: label[0].replace(/\s*:\s*$/, ''), canon: read.canon, printed: read.printed });
  });
  return entries.length >= 2 ? entries : [];
}

/**
 * The sets of quantum numbers a worked Solution gives one label at a time,
 * in prose — "Therefore, n = 3 and, for a p-type orbital, l = 1. The m _l
 * value could be –1, 0, or +1. … thus, m s = + ( 1 )/( 2 ) ." (6.4's
 * phosphorus) — one canonical set per m_l value it allows; [] unless all
 * four labels are read.
 */
export function proseQuantumSets(solution) {
  const text = String(solution).replace(/[−–]/g, '-');
  const last = (pattern) => [...text.matchAll(pattern)].pop()?.[1];
  const n = last(/(?<![\w])n\s*=\s*(\d+)/g);
  const l = last(/(?<![\w])l\s*=\s*(\d+)/g);
  const mlAt = text.search(/(?<![\w])m\s*_?\s*l\b/);
  const mlSentence = mlAt === -1 ? '' : text.slice(mlAt).split(/\.\s/)[0];
  const ml = [...mlSentence.replace(/^m\s*_?\s*l/, '').matchAll(/(?<![\w.])([+-]?\d+)(?![\w.])/g)].map((match) => Number(match[1]));
  const spin = /(?<![\w])m\s*_?\s*s\s*=\s*([+-])?\s*(?:\(\s*1\s*\)\s*\/\s*\(\s*2\s*\)|1\s*\/\s*2|½)/.exec(text);
  if (n == null || l == null || !ml.length || !spin) return [];
  const ms = spin[1] === '-' ? '-1/2' : '+1/2';
  return [...new Set(ml)].map((value) => chemCanon(`${n} ${l} ${value} ${ms}`, 'quantum-numbers')).filter(Boolean);
}

/* ---- a worked Solution read for the one thing the item asks ---------------- */

/**
 * A lettered part's own answer, where the Solution prints every part in one
 * block: "( a ) AgI ( s ) ⇌ … K sp = [ Ag^{+} ] [ I^{−} ] ( b ) … ( d ) Mg (
 * NH 4 ) PO 4 ( s ) ⇌ … ( e ) …" (15.1's Writing Equations and Solubility
 * Products). The labels are read in order, each the first "( x )" after the
 * one before, so a state symbol before its part's label is passed over. An
 * answer without the sequence up to the part's label is returned whole.
 */
export function partAnswer(answer, label) {
  const text = String(answer ?? '');
  if (!label || !/^[a-z]$/.test(label)) return text;
  const mark = (letter, from) => {
    const found = new RegExp(`\\(\\s*${letter}\\s*\\)`).exec(text.slice(from));
    return found ? { start: from + found.index, end: from + found.index + found[0].length } : null;
  };
  let at = null;
  for (let code = 'a'.charCodeAt(0); code <= label.charCodeAt(0); code += 1) {
    at = mark(String.fromCharCode(code), at ? at.end : 0);
    if (!at) return text;
  }
  const next = mark(String.fromCharCode(label.charCodeAt(0) + 1), at.end);
  return text.slice(at.end, next ? next.start : text.length).trim();
}

/**
 * The case of a Solution the item's stem restates, where the Solution works
 * several cases one after another under labels — "Experiment 1: Q c = … =
 * 0.040 … forward direction. Experiment 2: … = 1.4 × 10^{2} … reverse
 * direction." (13.2's Predicting the Direction of Reaction, asked on a check
 * for one experiment with its data inline): the one case whose numbers the
 * stem prints most of. Several cases tied, or none labelled, and the
 * Solution is returned whole.
 */
const CASE_LABEL = /(?=\b(?:Experiment|Trial|Mixture|Sample|Case)\s+\d+\s*:)/;
export function caseSegment(answer, question) {
  const text = String(answer ?? '');
  const cases = text.split(CASE_LABEL).filter((piece) => /^(?:Experiment|Trial|Mixture|Sample|Case)\s+\d+\s*:/.test(piece));
  if (cases.length < 2) return text;
  const given = printedNumerals(numeralText(question));
  const scores = cases.map((piece) => {
    const printed = printedNumerals(piece);
    return given.filter((numeral, index) => given.findIndex((other) => sameNumeral(other, numeral)) === index
      && printed.some((other) => sameNumeral(other, numeral))).length;
  });
  const best = Math.max(...scores);
  return best > 0 && scores.filter((score) => score === best).length === 1 ? cases[scores.indexOf(best)].trim() : text;
}

/**
 * Every mass-action expression a worked Solution prints, read as the
 * section pages' gate reads one (`sourceMassActions`), with each link of a
 * chain read against the chain's left side: "K _P = K _c ( RT )^{Δn} = K _c
 * ( RT )^{−2} = ( K c )/( ( R T )^{2} )" (13.2's Calculation of K_P (c))
 * prints K_P = K_c(RT)⁻², and no shorter run of its words is an expression
 * it prints — "K _P = K _c" is (b)'s, not (c)'s.
 */
const MASS_ACTION_LEFT = /(?<![\w\]^])(?:[KQ]\s*(?:_\s*)?\{?\s*(?:c|p|P|C|eq|sp|a|b|w|f)?\s*\}?|\[[^\][]*\])\s*=(?!=)/g;
export function printedMassActions(answer) {
  const text = String(answer ?? '');
  const found = [...sourceMassActions(text)];
  for (const left of text.matchAll(MASS_ACTION_LEFT)) {
    const links = text.slice(left.index + left[0].length).split(/=/);
    for (const link of links.slice(0, 6)) {
      found.push(...sourceMassActions(`${left[0]} ${link.trim()}`));
      // A link that runs into prose ends the chain.
      if (/[A-Za-z]{3,}\s+[a-z]{2,}/.test(link)) break;
    }
  }
  return found;
}

/**
 * The values a worked Solution gives the quantity an item's closing asks for
 * by its symbol — "Enter the value of $K_c$.", "Enter the reaction quotient,
 * $Q$.", "Enter the pH." — each the number that opens a link of a chain whose
 * left side is that symbol ("K c = ( … )/( … ) = ( 3.39 × 10^{−4} M )/( … ) =
 * 776" gives 776, never the 3.39 × 10⁻⁴ it substitutes; "pH = … = − ( −2.92 )
 * = 2.92" gives 2.92); or, under a closing that asks a percent, the numbers
 * the Solution prints before "%". Null when the closing names no such
 * quantity or the Solution gives it no value: the item is then held as
 * before, to any number the Solution prints.
 */
export function askedQuantityValues(answer, question) {
  const text = String(answer ?? '');
  const closing = String(question ?? '').split(/(?<=[.?!])\s+/).filter((sentence) => /^Enter\b/.test(sentence)).at(-1) ?? '';
  if (/\bpercent\b/i.test(closing)) {
    const values = [...text.matchAll(/(-?\d[\d.]*)\s*%/g)].flatMap((match) => printedNumerals(match[1]));
    return values.length ? values : null;
  }
  let left = null;
  const log = /\bEnter the (pH|pOH)\b/.exec(closing);
  const symbol = /\$\s*([KQ])\s*(?:_\s*\{?\s*(?:\\text\s*\{\s*)?([A-Za-z]{1,3})\s*\}?\s*\}?)?\s*\$/.exec(closing);
  if (log) left = new RegExp(`(?<![\\w])${log[1]}\\s*=(?!=)`, 'g');
  else if (symbol && /\b(?:value of|reaction quotient|constant)\b/i.test(closing)) {
    const sub = symbol[2] ? `\\s*(?:_\\s*)?\\{?\\s*${symbol[2]}\\s*\\}?` : '(?:\\s*(?:_\\s*)?\\{?\\s*[A-Za-z]{1,3}\\s*\\}?)?';
    left = new RegExp(`(?<![\\w^])${symbol[1]}${sub}\\s*=(?!=)`, symbol[2] ? 'gi' : 'g');
  }
  if (!left) return null;
  const values = [];
  for (const match of text.matchAll(left)) {
    for (const link of text.slice(match.index + match[0].length).split('=')) {
      const lead = /^\s*([−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\s*\{\s*[−–-]?\s*\d+\s*\})?)(?![\d^])/.exec(link);
      if (lead) values.push(...printedNumerals(lead[1].replace(/\s+/g, ' ')).slice(0, 1));
      if (/[A-Za-z]{3,}\s+[a-z]{2,}/.test(link)) break;
    }
  }
  return values.length ? values : null;
}

/**
 * The part of a worked Solution an item is held to: its lettered part's own
 * answer, then the case its stem restates; for a multiple choice whose
 * options are rate chains, the chain after the Solution's lead-in ("… the
 * rates for the consumption of reactants and formation of products are: −
 * ( 1 )/( 4 ) ( Δ [ NH 3 ] )/( Δ t ) = …", 12.1).
 */
function heldUnit(unit, item) {
  let answer = caseSegment(partAnswer(unit.answer, unit.label), item.question);
  if (item.type === 'multiplechoice' && answer.includes(':')) {
    const tail = answer.slice(answer.lastIndexOf(':') + 1).trim();
    if (rateChain(tail)) answer = tail;
  }
  return answer === unit.answer ? unit : { ...unit, answer };
}

/** A page's prose with every shortcode tag taken out: what its body prints, without its items' parameters. */
const bodyOf = (markdown) => String(markdown).replace(/\{\{<[\s\S]*?>\}\}/g, ' ');

/**
 * `sources` for one page. `moduleOf(section)` returns the module's CNXML for
 * a section number, or null.
 *
 * A book that works its numbers from a periodic table of its own
 * (`ELEMENT_DATA_BOOKS`) passes `elements` and `pageOf(section)`, the
 * section page's Markdown. There the section's worked example is recomputed
 * from the table, so its Solution can stand a unit or two of the last place
 * from the source's print (`data-differs`). The check item keys what the
 * SECTION PAGE prints: a key near the source's print is confirmed only when
 * the section's body prints that very number, so the check and the section
 * can never give two answers to one question.
 * A Physics key the gate could not compare with the Solution, or could not
 * pin to one of several numbers it prints, is `named`, never counted silently
 * (verify-source-keys `judgeMeasuredFillin`; December 23, 2026). `file` is
 * the page's path, for the book's grader.
 * @returns {{ confirmed: number, failures: { line: number, detail: string }[], named?: { line: number, detail: string }[] }}
 */
export function checkSources(markdown, moduleOf, { elements = null, pageOf = () => null, file = '' } = {}) {
  const sectionOf = sectionAtLine(markdown);
  const read = new Map();
  const unitsOf = (section) => {
    if (!read.has(section)) {
      const xml = moduleOf(section);
      read.set(section, xml ? { units: workedExampleUnits(withListedParts(xml)), aliases: moduleAliases(xml) } : null);
    }
    return read.get(section);
  };
  const failures = [];
  const named = [];
  let confirmed = 0;
  const sorted = pageItems(markdown).filter((item) => mustBeSourced(item) || item.type === 'multiplechoice').sort((a, b) => a.line - b.line);
  for (const item of sorted) {
    const section = sectionOf(item.line);
    const what = `${item.type}${item.form ? ` (${item.form})` : ''} "${item.question.slice(0, 70)}…"`;
    const source = section ? unitsOf(section) : null;
    // A multiple choice that re-asks a worked example (a direction, a closed
    // set, a chain of rate expressions) is held to what its Solution says;
    // any other multiple choice is a written item, a reader's to check.
    if (item.type === 'multiplechoice') {
      const own = source ? unitFor(unlinked(item.question), source.units, item) : null;
      if (!own) continue;
      const verdict = judgeKeyedUnit(item, source.units.map((unit) => (unit === own ? heldUnit(unit, item) : unit)), { aliases: source.aliases, elements, file });
      // A Solution whose prose names several of the options as it reasons
      // gives no one choice to hold the key to: the item is left to readers.
      if (verdict?.status === 'confirmed') confirmed += 1;
      else if (['key-differs', 'wrong-option', 'figures-differ'].includes(verdict?.status) && !verdict.severalNamed) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer.slice(0, 80))}, which is not the answer the Solution of worked example ${verdict.exercise.id} gives (${verdict.status}${verdict.detail ? `: ${verdict.detail.slice(0, 240)}` : ''})` });
      }
      continue;
    }
    if (!source) {
      failures.push({ line: item.line, detail: `${what} sits under ${section ? `Section ${section}, which the source map does not hold` : 'no "### N.M" heading'}` });
      continue;
    }
    const notAnExample = `${what} is not the question of a worked example of Section ${section} — on this book's checks a fill-in, a formula, or an equation re-asks a worked example and keys what its Solution prints`;
    if (item.type === 'textin') {
      const found = unitFor(unlinked(item.question), source.units, item);
      if (!found) { failures.push({ line: item.line, detail: notAnExample }); continue; }
      // The lettered part's own answer, and the case the stem restates.
      const unit = heldUnit(found, item);
      const key = chemCanon(item.answer, item.form);
      // A mass-action expression is read as the section pages' gate reads
      // one, link by link of its chain; any other form as a run of words.
      // A set given one label at a time in prose (6.4) is a set the Solution prints.
      const printed = (item.form === 'mass-action'
        ? Boolean(key) && printedMassActions(unit.answer).some((entry) => entry.canon === key)
        : solutionPrints(unit.answer, item.answer, item.form))
        || (item.form === 'quantum-numbers' && Boolean(key) && proseQuantumSets(unit.answer).includes(key));
      if (!printed) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, which the Solution of worked example ${unit.id} does not print as one ${item.form}` });
        continue;
      }
      // A configuration is held to the one its closing sentence names, where
      // the Solution prints several after labels (7.1: the neutral atoms
      // first, then each ion) — the gate the section pages already apply.
      if (item.form === 'configuration') {
        const entries = proseConfigurations(unit.answer);
        // A lettered part names its species itself ("(e) Sm³⁺", 6.4): the
        // item is held to the last configuration the part's answer gives
        // under that label, the atom's before it and a first form set aside.
        const own = unit.partText ? entries.filter((entry) => tightLabel(entry.label) === tightLabel(unit.partText)).slice(-1) : [];
        const asked = own.length ? own : entries.length ? askedConfigurations(entries, item.question, unit.stem) : null;
        if (asked && (asked.length !== 1 || asked[0].canon !== key)) {
          failures.push({ line: item.line, detail: asked.length === 1
            ? `${what} keys ${JSON.stringify(item.answer)} for the configuration its closing sentence names, which the Solution of worked example ${unit.id} prints as ${JSON.stringify(asked[0].printed)}`
            : `${what}: the Solution of worked example ${unit.id} prints ${entries.length} configurations; the closing sentence must name the one it keys ("Enter the electron configuration of the chromium ion.")` });
          continue;
        }
      }
      // An equation is the one the Solution reaches, not a step toward it (17.1, 17.2).
      if (item.form === 'equation' && !lastEquationPrinted(unit.answer, item.answer)) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, a step of the Solution of worked example ${unit.id}, which prints another equation after it — key the equation the Solution reaches` });
        continue;
      }
      // A nuclide is the one the Solution reaches, not a reactant or a particle of the reaction it writes first (21.2).
      if (item.form === 'formula' && !lastNuclidePrinted(unit.answer, item.answer)) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, a nuclide the Solution of worked example ${unit.id} prints before the one it reaches — key the nuclide its last sentence gives` });
        continue;
      }
      // An ordering is the Solution's whole ranking, not a step toward it (6.5).
      if (item.form === 'ordering') {
        const longest = Math.max(0, ...printedOrderings(unit.answer).map((canon) => canon.split(' < ').length));
        if (key && key.split(' < ').length < longest) {
          failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, a step of the Solution of worked example ${unit.id}, which ranks ${longest} members — key its whole ranking` });
          continue;
        }
      }
      confirmed += 1;
      continue;
    }
    const found = unitFor(unlinked(item.question), source.units, item);
    const held = found ? heldUnit(found, item) : null;
    const verdict = judgeKeyedUnit(item, source.units.map((unit) => (unit === found ? held : unit)), { aliases: source.aliases, elements, file });
    if (!verdict) {
      failures.push({ line: item.line, detail: notAnExample });
      continue;
    }
    if (verdict.uncompared) { named.push({ line: item.line, detail: `NOT compared: ${verdict.detail}` }); continue; }
    if (verdict.several) named.push({ line: item.line, detail: `read it: ${verdict.several}` });
    if (verdict.status === 'data-differs') {
      const key = keyNumeral(item.answer);
      const sectionPage = pageOf(section);
      const printed = sectionPage ? printedNumerals(numeralText(bodyOf(sectionPage))) : [];
      if (!printed.some((numeral) => sameNumeral(numeral, key) && numeral.exponent === key.exponent)) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)} where the source's Solution of worked example ${verdict.exercise.id} prints ${verdict.sourcePrint}, and the body of Section ${section}'s page does not print ${item.answer} — a check item keys what the section's own worked example prints, recomputed from this book's periodic table` });
        continue;
      }
    } else if (verdict.status !== 'confirmed') {
      const why = verdict.status === 'figures-differ' || (held?.measured !== undefined && verdict.detail) ? verdict.detail
        : `keys ${JSON.stringify(item.answer)}, which the Solution of worked example ${verdict.exercise.id} does not print (${verdict.status})`;
      failures.push({ line: item.line, detail: `${what} ${why}` });
      continue;
    }
    const unit = source.units.find((candidate) => candidate.id === verdict.exercise.id);
    const key = item.type === 'fillin' ? keyNumeral(item.answer) : null;
    // An unlettered example's question is read as printed, its subscripts
    // marked (`stemPrint`): O₂'s 2 is no datum. A lettered part's own stem
    // has no such reading and is read as before.
    const given = unit ? printedNumerals(unit.label == null && unit.stemPrint ? unit.stemPrint : unit.stem) : [];
    if (key && given.some((numeral) => sameNumeral(numeral, key))) {
      failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, a number worked example ${unit.id}'s own question prints — choose an example whose answer its question does not give` });
      continue;
    }
    // A worked Solution prints its working too: where the closing asks a
    // quantity by its symbol (K_c, Q, pH) or asks a percent, the key is a
    // value the Solution gives THAT quantity — never a number it substitutes
    // on the way (13.4's 3.39 × 10⁻⁴ before K_c = 776, 14.3's [H₃O⁺] =
    // 0.0081 before 6.5%, 14.2's −2.92 before pH = 2.92).
    // (A Physics key was held to the quantity its closing asks already.)
    const chained = held?.measured === undefined;
    const values = chained && key && held && verdict.status === 'confirmed' ? askedQuantityValues(held.answer, item.question) : null;
    if (values && !values.some((numeral) => sameNumeral(numeral, key))) {
      failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer)}, which the Solution of worked example ${unit?.id ?? verdict.exercise.id} prints on the way to the quantity the closing asks; it gives that quantity as ${values.map((numeral) => numeral.printed).join(' or ')}` });
      continue;
    }
    // A stem that names one case of several ("Answer for the aldehyde, CH₂O.", 20.3) is held to that case's value.
    const cases = chained && key && held && verdict.status === 'confirmed' ? namedCaseValues(held.answer, item.question) : null;
    if (cases && !cases.some((numeral) => sameNumeral(numeral, key))) {
      failures.push({ line: item.line, detail: cases.length
        ? `${what} keys ${JSON.stringify(item.answer)}, which is not the value the Solution of worked example ${unit?.id ?? verdict.exercise.id} gives the case its stem names; it gives ${cases.map((numeral) => numeral.printed).join(' or ')}`
        : `${what}: its "Answer for …" sentence names no case the Solution of worked example ${unit?.id ?? verdict.exercise.id} names — name the case in the Solution's own word or formula ("Answer for the aldehyde, CH₂O.")` });
      continue;
    }
    confirmed += 1;
  }
  return { confirmed, failures, ...(named.length ? { named } : {}) };
}

/** Every `knowledge-check-XX-YY.md` at or under a path. */
function checkPages(target) {
  if (CHECK_FILE.test(path.basename(target))) return [target];
  if (!existsSync(target)) return [];
  return readdirSync(target, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && CHECK_FILE.test(entry.name))
    .map((entry) => path.join(entry.parentPath ?? entry.path, entry.name)).sort();
}

/* ---- CLI ------------------------------------------------------------------- */

function main() {
  let cli;
  try {
    cli = parseCliArgs(process.argv.slice(2), {
      commands: ['weights', 'assemble', 'notes', 'leaks', 'examples', 'sources'],
      valueFlags: ['head', 'foot', 'out'],
      boolFlags: ['write'],
    });
  } catch (error) {
    console.error(`knowledge-check: ${error.message}`);
    console.error('usage: node tools/source/knowledge-check.mjs <weights|assemble|notes|leaks|examples|sources> … (see the header)');
    process.exit(2);
  }
  const { command, positional, flag, bool } = cli;
  if (command === 'weights') {
    const plan = plannedWeights(positional[0]);
    const off = plan.filter((entry) => entry.current !== entry.target);
    for (const entry of off) console.log(`  ${entry.file}: weight ${entry.current} → ${entry.target}`);
    if (bool('write')) {
      for (const entry of off) writeWeight(entry.file, entry.target);
      console.log(`rewrote ${off.length} weight(s) in ${positional[0]}`);
      return;
    }
    console.log(off.length ? `${off.length} weight(s) out of order; rerun with --write` : `weights in order (${plan.length} entries)`);
    process.exit(off.length ? 1 : 0);
  }
  if (command === 'assemble') {
    const [out, ...scratches] = positional;
    if (!out || !scratches.length || !flag('head') || !flag('foot')) {
      console.error('usage: node tools/source/knowledge-check.mjs assemble <out-page> --head <file> --foot <file> <chapter-scratch>...');
      process.exit(2);
    }
    const page = assemble(readFileSync(flag('head'), 'utf8'), scratches.map((file) => readFileSync(file, 'utf8')), readFileSync(flag('foot'), 'utf8'));
    writeFileSync(out, page);
    console.log(`assembled ${scratches.length} chapter block(s) into ${out}`);
    return;
  }
  if (command === 'notes') {
    const [page, ...files] = positional;
    if (!page || !files.length || !flag('out')) {
      console.error('usage: node tools/source/knowledge-check.mjs notes <page> <provenance.json>... --out <dir>');
      process.exit(2);
    }
    const provenance = Object.assign({}, ...files.map((file) => JSON.parse(readFileSync(file, 'utf8'))));
    const wanted = path.relative(process.cwd(), path.resolve(page));
    const exercises = extractExercises(path.dirname(path.resolve(page))).filter((exercise) => exercise.path === wanted);
    const { results, missing, unused, kept } = provenanceResults(exercises, provenance, readLedger().entries);
    mkdirSync(flag('out'), { recursive: true });
    writeFileSync(path.join(flag('out'), 'kc-notes.json'), `${JSON.stringify({ results }, null, 1)}\n`);
    for (const item of missing) console.error(`  no provenance: ${page}:${item.line} (${item.kind}) ${item.question.slice(0, 80)}`);
    for (const stem of unused) console.error(`  provenance matched no item: ${stem.slice(0, 80)}`);
    console.log(`${results.length} note(s) written to ${path.join(flag('out'), 'kc-notes.json')}; ${kept.length} item(s) keep the record another check earned; ${missing.length} item(s) without provenance, ${unused.length} unused`);
    process.exit(missing.length || unused.length ? 1 : 0);
  }
  if (command === 'leaks') {
    const leaks = findLeaks(readFileSync(positional[0], 'utf8'));
    for (const leak of leaks) console.log(`  key "${leak.key}" (line ${leak.keyLine}) printed as "${leak.as}" in the ${leak.part} at line ${leak.printedLine}`);
    console.log(`${leaks.length} candidate leak(s) — read each; this is not a verdict`);
  }
  if (command === 'examples') {
    const [bookDir, range] = positional;
    const [first, last = first] = String(range ?? '').split('-').map(Number);
    if (!bookDir || !Number.isInteger(first) || !Number.isInteger(last)) {
      console.error('usage: node tools/source/knowledge-check.mjs examples <book-dir> <first>-<last>');
      process.exit(2);
    }
    const { book, sections, absent } = bookSections(bookDir);
    if (!KEYED_ONLY_BOOKS.includes(book)) { console.error(`knowledge-check: ${bookDir} is not a keyed-only book (${KEYED_ONLY_BOOKS.join(', ')})`); process.exit(2); }
    if (absent) { console.error(`knowledge-check: the source bundle is not checked out at ${absent} — run npm run source:fetch`); process.exit(1); }
    let total = 0;
    for (const [number, section] of [...sections].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }))) {
      const chapter = Number(number.split('.')[0]);
      if (chapter < first || chapter > last) continue;
      const examples = workedExamples(withListedParts(readFileSync(section.modulePath, 'utf8')));
      const titles = new Map(examples.map((example) => [example.id, example.title]));
      total += examples.length;
      console.log(`\n### ${number} ${section.title} (${section.moduleId}) — ${examples.length} worked example(s)`);
      for (const example of examples) {
        const notes = [
          example.leansOn ? `leans on "${titles.get(example.leansOn) ?? example.leansOn}"` : '',
          example.figures ? `${example.figures} image(s) in the question` : '',
        ].filter(Boolean).join('; ');
        console.log(`- ${example.title} [${example.id}]${notes ? ` — ${notes}` : ''}`);
        console.log(`    Q: ${example.stem}`);
        console.log(`    Solution ends: …${example.answer.slice(-220)}`);
      }
    }
    console.log(`\n${total} worked example(s) in chapters ${first}–${last}`);
  }
  if (command === 'sources') {
    if (!positional.length) {
      console.error('usage: node tools/source/knowledge-check.mjs sources <page-or-dir>...');
      process.exit(2);
    }
    const strict = Boolean(process.env.ATHENAEUM_REQUIRE_SOURCES);
    let confirmed = 0, failed = 0, pages = 0, passedOver = 0;
    const skipped = new Set();
    for (const page of positional.flatMap(checkPages)) {
      const { book, sections, absent } = bookSections(path.dirname(page));
      if (!KEYED_ONLY_BOOKS.includes(book)) { passedOver += 1; continue; }
      if (absent) { skipped.add(absent); continue; }
      pages += 1;
      const result = checkSources(readFileSync(page, 'utf8'), (section) => {
        const found = sections.get(section);
        return found && existsSync(found.modulePath) ? readFileSync(found.modulePath, 'utf8') : null;
      }, {
        elements: ELEMENT_DATA_BOOKS.includes(book) ? loadElements(ROOT) : null, file: path.relative(ROOT, path.resolve(page)),
        pageOf: (section) => {
          const found = sections.get(section);
          const file = found ? path.join(ROOT, found.localPath) : '';
          return file && existsSync(file) ? readFileSync(file, 'utf8') : null;
        },
      });
      confirmed += result.confirmed;
      failed += result.failures.length;
      for (const failure of result.failures) console.error(`✖ ${page}:${failure.line} ${failure.detail}`);
      for (const note of result.named ?? []) console.log(`  · ${page}:${note.line} ${note.detail}`);
    }
    for (const directory of skipped) console.log(`  skipped: the source bundle is not checked out at ${directory}`);
    console.log(`${confirmed} worked-example item(s) confirmed on ${pages} keyed-only check(s); ${failed} failure(s)${passedOver ? `; ${passedOver} check(s) of other books passed over` : ''}`);
    if (skipped.size && strict) { console.error('✖ ATHENAEUM_REQUIRE_SOURCES is set and a bundle is absent — run npm run source:fetch'); process.exit(1); }
    process.exit(failed ? 1 : 0);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) main();
