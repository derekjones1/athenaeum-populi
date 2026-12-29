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
 *       `source_chapters` does not name exactly the chapters assembled. The
 *       line on how a vector is typed, which each Physics scratch page brings
 *       for itself, is kept where it stands first and dropped after that.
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
 *       rubric, model answer, or sortbins labels anywhere on the page. (A
 *       self-check's reveal is its model answer and its rubric together: a key
 *       both print is two rows.) (A root match, which
 *       the textin hint lint uses on a neighbour, drowns a whole page in
 *       "cyclin"/"cycle" hits, so it is left to the reader.) The KC playbook's
 *       whole-page grep, run after every replacement round; a hit is a
 *       candidate for the parent's read, not a verdict — ordinary vocabulary
 *       recurs across unrelated sections. A fill-in is read too: its stem as
 *       printed text, and its key as a NUMBER of three digits or more that
 *       another item's stem or options print (a worked example whose answer
 *       is the next example's given datum). A plain number of two figures
 *       recurs by chance, so it is read on a Physics check alone, and only as
 *       a candidate: found in another item's stem, option, rubric, model
 *       answer, label, or `answerDisplay`, it is printed after the rest,
 *       marked "two figures", and counted apart. One whose unit is read in
 *       both places, and is of another dimension (6.2 km and 6.2 N), is
 *       dropped, and the last line counts those; a unit not read keeps the
 *       row. A key of one figure is NOT read, and a print of the other sign
 *       (15 for −15) is not the key.
 *       On a Physics check two more keys are read: a VECTOR
 *       (`\langle a,b\rangle`) where another item's stem or model answer, or
 *       one of its options, prints every nonzero component, signs aside and
 *       whatever the figures; and a FUNCTION or an expression where another
 *       item's stem or model answer prints it in its math (spaces, braces, and
 *       units aside). Then one line
 *       for every multiple choice whose options are the option set of one on a
 *       section or Chapter Review page of the book, or hold all of it but one,
 *       with each such item's file and line; a yes/no or true/false set is
 *       passed over.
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
 *       number the question itself gives. A Physics fill-in is held to the
 *       SECTION PAGE too: the page's own worked example must print the key,
 *       since a page that corrected its example has made the CNXML's print the
 *       wrong key; a `*Source note:*` inside or right after that example is
 *       printed as a "read it" line. Where the Solution works several legs
 *       ("On the first leg, …", 2.2's Trooper) and the stem prints the data
 *       of exactly one, the item is held to that leg. A Physics choice that
 *       re-asks a worked example is held to an inequality its Solution ends
 *       on, or to what the answers of the lettered parts it offers say, and is
 *       printed as "NOT compared" where neither reads it. So is a choice of
 *       any keyed-only book whose question only shares most of its words with
 *       a worked example of its section (`looselyAsked`), or whose Solution
 *       gave no answer to hold the key to: such an item was passed over in
 *       silence. A measured key whose
 *       Solution prints the arithmetic it comes from (`= \sqrt{…} = 6.91`) is
 *       worked from that side, and printed as a "read it" line where the value
 *       rounds twice across a boundary, or stands at a tie, and `accept` lacks
 *       the other rounding (`roundsTwice`). Exit 1 on any other item. A
 *       directory is walked for `knowledge-check-XX-YY.md`; a check of a
 *       book that is not keyed-only is passed over. An absent source bundle
 *       is skipped, and fails under ATHENAEUM_REQUIRE_SOURCES=1.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseCliArgs } from '../lib/cli.mjs';
import { bookKeyOf, parseFrontmatter, shortcodes } from '../lib/content.mjs';
import { subjectOf } from '../lib/books.mjs';
import { KEYED_ONLY_BOOKS, alignmentsApart, isMeasuredModule, leadingUnit, measuredQuantities, moduleAliases, namesSymbol, plain, printedNumerals, sequentialParts, solutionStart, unitFor, unlinked, vectorComponent, workedExampleUnits, workedExamples } from '../lib/keyed-units.mjs';
import { bundleSourceDirectory, descendants, elementChildren, firstElement, loadSourceLock, localName, parseXml, textContent } from '../lib/openstax-source.mjs';
import { ELEMENT_DATA_BOOKS, askedConfigurations, judgeKeyedUnit, judgeMeasuredFillin, keyMembers, keyNumeral, pageItems, rateChain, sameNumeral, sourceMassActions } from '../verify/verify-source-keys.mjs';
import { loadElements } from '../lib/elements.mjs';
import { normalizeStem } from '../lib/practice-index.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { extractExercises, readLedger } from '../verify/answer-ledger.mjs';
import { ce, checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { chemCanon } from '../../assets/js/lib/text/check-chem.mjs';
import { foldedForms, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { equationMemberPrinted } from '../lint/lints-leaks.mjs';
import { VECTOR_TYPING_LINE_PATTERN } from '../lint/physics-review.mjs';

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

/** The blocks with the vector typing line kept once, where it stands first: a
 * page says it once (lint `vector-typing-line`), and each scratch page of a
 * Physics check carries its own so that it passes the lint alone. */
function oneTypingLine(blocks) {
  let held = false;
  return blocks.map((block) => {
    let out = '';
    let cursor = 0;
    for (const line of block.matchAll(VECTOR_TYPING_LINE_PATTERN)) {
      if (held) {
        // The line goes with the blank line under it.
        out += block.slice(cursor, line.index);
        cursor = line.index + line[0].length + /^\n*/.exec(block.slice(line.index + line[0].length))[0].length;
      }
      held = true;
    }
    return out + block.slice(cursor);
  });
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
  return `${head.trimEnd()}\n\n${oneTypingLine(blocks).join('\n\n')}\n\n${foot.trim()}\n`;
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
export const numeralText = (text) => String(text ?? '').replace(/\\times\s*/g, ' × ').replace(/\{,\}/g, '').replace(/\$/g, ' ').replace(/10\^(-?\d)/g, '10^{$1}');

const COUNT_KEY = /^(?:\d[\d ,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|hundred)$/;

/**
 * An expression with only its characters, for a match by print: spaces,
 * braces, delimiters, and units gone, a lone coefficient out of its
 * parentheses, and a unit vector a bar, which ends its coefficient —
 * "(1.5\ \text{m/s}^3)t^2" and "1.5t^{2}" are one.
 */
const bareTex = (tex) => String(tex ?? '').replace(/\u2212/g, '-').replace(/\\hat\s*\{\s*(?:\\mathbf\s*\{\s*)?(?:\\[ij]math|[ijk])\s*\}?\s*\}/g, '|').replace(/\\(?:left|right|displaystyle|mathbf|mathrm|vec|hat)(?![a-zA-Z])/g, '')
  .replace(/(?<!_\s*\{?\s*)(?:\\[ ,;:!]|\s|~)*\\text\s*\{[^{}]*\}(?:\s*\^\s*(?:\{[^{}]*\}|\d))?/g, ' ')
  .replace(/\\[ ,;:!]|[\s{}~]|\\cdot(?![a-zA-Z])/g, '').replace(/\((-?[\d.]+)\)(?=[a-zA-Z\\])/g, '$1');

/** The formulas a text prints between dollar signs, each as its characters. */
const printedFormulas = (text) => [...String(text ?? '').matchAll(/\$\$?([^$]+)\$\$?/g)].map((match) => bareTex(match[1]));

/** Whether a formula prints an expression whole: not the end of a longer number or name, nor a base whose power it leaves out. */
function formulaPrints(formula, expression) {
  for (let at = formula.indexOf(expression); at !== -1; at = formula.indexOf(expression, at + 1)) {
    if (!/[\w.\\]$/.test(formula.slice(0, at)) && !/^(?:[\w^]|\.\d)/.test(formula.slice(at + expression.length))) return true;
  }
  return false;
}

/** An expression worth looking for: not one symbol or one number, which stems print everywhere. */
const isExpression = (bare) => bare.length >= 2 && !/^-?\\?[a-zA-Z]+(?:_\w+)?$/.test(bare) && !/^-?[\d.,]+$/.test(bare);

/**
 * A Physics fill-in's key as the vector or the expression a neighbour could
 * print: `{ written, pieces }`, each piece a `numeral` or an `expression`, all
 * of which one print must hold; null for a plain number or a lone symbol.
 */
export function shapedKey(answer) {
  const listed = keyMembers(answer);
  if (listed?.kind === 'vector') {
    const pieces = listed.members.map((member) => ({ numeral: keyNumeral(member), expression: bareTex(member) }))
      .filter(({ numeral }) => !numeral || numeral.mantissa !== 0n);
    return pieces.length ? { written: String(answer), vector: true, pieces } : null;
  }
  const expression = bareTex(answer);
  return !keyNumeral(answer) && isExpression(expression) ? { written: String(answer), vector: false, pieces: [{ numeral: null, expression }] } : null;
}

/** The runs of an item's print a shaped key is looked for in: its stem, its model answer, and, for a vector, each option by itself. */
const shapedRuns = (item, vector) => [['stem', item.raw.stem], ['model answer', item.raw['model answer']], ...(vector ? String(item.raw.option).split('\n').map((line) => ['option', line]) : [])];

/** Whether one run of print holds every piece of a shaped key, a number by its value with its sign aside. */
export function printsShaped(text, { pieces }) {
  const numerals = printedNumerals(numeralText(text));
  const formulas = printedFormulas(text);
  return pieces.every(({ numeral, expression }) => (numeral
    ? numerals.some((printed) => sameNumeral({ ...printed, negative: false }, { ...numeral, negative: false }))
    : formulas.some((formula) => formulaPrints(formula, expression))));
}

/** An expression's letters, each with its subscript: `\frac{m_2g}{m_1}` is m_2, g, m_1; commands that name no letter are none. */
const symbolsOf = (tex) => new Set([...String(tex ?? '').replace(/_\s*\\(?:text|mathrm)\s*\{([^{}]*)\}/g, '_{$1}').replace(/\\(?:text|mathrm|operatorname)\s*\{[^{}]*\}/g, ' ')
  .matchAll(/(\\[A-Za-z]+|[A-Za-z])\s*(?:_\s*(?:\{([^{}]*)\}|([A-Za-z0-9])))?/g)]
  .filter(([, name]) => !/^\\(?:[tdc]?frac|left|right|displaystyle|sqrt|cdot|times|mathbf|vec|hat)$/.test(name))
  .map(([, name, braced, bare]) => (braced ?? bare ? `${name}_${(braced ?? bare).replace(/\s/g, '')}` : name)));

/**
 * Whether a run of print holds an expression in another writing, by the
 * grader: "$a = \frac{m_2g}{m_1 + m_2}$" gives away `\frac{m_2}{m_1+m_2}g`,
 * and no match by characters says so (the block 2 probe, December 27, 2026).
 * Each side of each formula that holds the key's letters and no others is graded.
 */
export function printsEqual(text, answer, file) {
  const own = symbolsOf(answer);
  if (!own.size) return false;
  return [...String(text ?? '').matchAll(/\$\$?([^$]+)\$\$?/g)]
    .flatMap((match) => match[1].split(/[=<>;]|\\(?:approx|leq?|geq?|equiv)(?![a-zA-Z])/))
    .filter((side) => { const theirs = symbolsOf(side); return theirs.size === own.size && [...own].every((symbol) => theirs.has(symbol)); })
    .some((side) => { try { return checkAnswer(side, answer, graderOptionsFor(file)) === 'correct'; } catch { return false; } });
}

/* A two-figure number's unit, for the pairs that are two quantities (December 28, 2026). */
const FORCE = { M: 1, L: 1, T: -2 };
const ENERGY = { M: 1, L: 2, T: -2 };
const POWER = { M: 1, L: 2, T: -3 };
const PRESSURE = { M: 1, L: -1, T: -2 };
/** Each unit's dimension, by `leadingUnit`'s names; a pound or an ounce is a mass or a force, as a stem has it. */
const UNIT_DIMENSIONS = Object.fromEntries([
  ['m ft mi nmi yd AU ly', [{ L: 1 }]], ['g lbm', [{ M: 1 }]], ['lb oz', [{ M: 1 }, FORCE]], ['s min h d y My Gy', [{ T: 1 }]], ['L', [{ L: 3 }]],
  ['N', [FORCE]], ['J eV cal kcal', [ENERGY]], ['W hp', [POWER]], ['Pa atm psi bar torr mmHg', [PRESSURE]], ['Hz', [{ T: -1 }]], ['knot', [{ L: 1, T: -1 }]],
  ['V', [{ ...POWER, I: -1 }]], ['K °C °F', [{ Θ: 1 }]], ['rad rev ° %', [{}]],
].flatMap(([names, dimensions]) => names.split(' ').map((name) => [name, dimensions])));
const PREFIXED_UNIT = /^(?:da|[YZEPTGMkhdcmμnpfazy])(m|g|s|L|N|J|W|Pa|Hz|V|eV)$/;

/** The dimensions a canonical unit ("km1 h-1") can have, each as one string, or null where a part of it is not known. */
function unitDimensions(unit) {
  let read = [{}];
  for (const part of unit.split(' ')) {
    const [, name, power] = /^(.*?)(-?\d+)$/.exec(part) ?? [];
    const own = UNIT_DIMENSIONS[name] ?? UNIT_DIMENSIONS[PREFIXED_UNIT.exec(name ?? '')?.[1]];
    if (!own) return null;
    read = read.flatMap((sum) => own.map((dimension) => {
      const next = { ...sum };
      for (const [base, exponent] of Object.entries(dimension)) next[base] = (next[base] ?? 0) + exponent * Number(power);
      return next;
    }));
  }
  return read.map((sum) => Object.entries(sum).filter(([, exponent]) => exponent).sort(([a], [b]) => (a < b ? -1 : 1)).map(([base, exponent]) => base + exponent).join(' '));
}

/**
 * The dimensions of each print of a number in a text, one entry per print:
 * null where its unit is not read whole. A letter set in the math beside it is
 * a symbol ("$4.9m$"), a unit cut short ("m^{1/2}") is none, and a vector's
 * component has its unit outside the parenthesis; each is null.
 */
function printedDimensions(text, numeral) {
  const run = String(text ?? '').replace(/\{,\}/g, '');
  return [...run.matchAll(/(?<![\w.^{])[−–-]?\d[\d,]*(?:\.\d+)?/g)].flatMap((match) => {
    const after = run.slice(match.index + match[0].length);
    if (/^\s*(?:\\[,;:! ]\s*)*(?:×|\\times)/.test(after)) return [];
    const [number] = printedNumerals(match[0]);
    if (!number || !sameNumeral(number, numeral)) return [];
    const inMath = (run.slice(0, match.index).split('$').length - 1) % 2 === 1;
    if (inMath && /^(?:\s|~|\\[,;:! ])*[A-Za-z]/.test(after)) return [null];
    const read = leadingUnit(after.replace(/^-(?=[A-Za-z])/, ''));
    // (After a bar the reader stops at a space, "W/(m² K)": what follows may be the rest of the unit.)
    if (!read || /^(?:[\^·/-]|per\b)/.test(read.rest) || (/-\d/.test(read.unit) && leadingUnit(read.rest))) return [null];
    return [unitDimensions(read.unit)];
  });
}

/**
 * Whether a number a text prints is another quantity than a key of the same
 * digits: every print of it, and the key in its own `answerDisplay`, has a
 * unit that is read, and no two are of one dimension. N·m and J, N/kg and
 * m/s², a pound and a newton, km and cm are kept: only a reader tells those.
 */
export function unitsApart(display, text, numeral) {
  const key = printedDimensions(display, numeral);
  const prints = printedDimensions(text, numeral);
  const counted = printedNumerals(numeralText(text)).filter((printed) => sameNumeral(printed, numeral)).length;
  if (!key.length || !prints.length || prints.length !== counted || [...key, ...prints].includes(null)) return false;
  return prints.every((print) => key.every((own) => !own.some((dimension) => print.includes(dimension))));
}

/**
 * A text without the TeX commands that print a sign or set the type and no
 * word: `\times` is "×", not the key "time" in its plural, and `\right)` no
 * "right" (December 28, 2026). A Greek letter or a function (`\Delta`, `\log`)
 * is read by its name, as the text grader reads the letter.
 */
const wordText = (text) => String(text ?? '').replace(/\\(?:times|cdot|left|right|frac|sqrt|text|textbf|textit|mathbf|mathrm|vec|hat|bar|dot|overline|underline|circ|degree|quad|displaystyle|begin|end|to)(?![a-zA-Z])/g, ' ');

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
      // (A two-figure key in powers of ten, 7.2's 1.7 × 10¹⁵ kg, recurs by no
      // chance, and a plain one is a candidate marked as such: both are read
      // on Physics alone, `findLeaks`.)
      const power = number !== null && /\\times\s*10\s*\^/.test(p.answer);
      // Where each printed run sits, so a reader can weigh the hit: a stem
      // that states the tested fact is the leak; an option or a revealed
      // rubric clause rarely is.
      const printed = { stem: p.question ?? '', option: '', rubric: '', 'model answer': '', label: '' };
      if (kind === 'multiplechoice') printed.option = sc.inner ?? '';
      if (kind === 'selfcheck') [printed['model answer'], printed.rubric = ''] = (sc.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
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
        shaped: kind === 'fillin' ? shapedKey(p.answer) : null,
        number: number && (power || String(number.mantissa).length >= 2) ? { numeral: number, written: String(p.answer), short: String(number.mantissa).length < 3, pair: !power && String(number.mantissa).length === 2 } : null,
        numerals: Object.fromEntries(Object.entries(printed).map(([part, text]) => [part, printedNumerals(numeralText(text))])),
        printed: Object.fromEntries(Object.entries(printed).map(([part, text]) => [part, ` ${normalizeText(wordText(text))} `])),
        raw: printed,
        // What the item shows once it is answered: a two-figure key alone is looked for in it.
        display: printedNumerals(numeralText(p.answerDisplay)),
        rawDisplay: p.answerDisplay ?? '',
        equationParams: equationField && p.accept ? p : null,
      });
    }
  }
  return items.sort((a, b) => a.index - b.index);
}

/**
 * `file` is the page's path: a vector, an expression, and a two-figure number
 * (`pair`, listed last) are read on a Physics check alone. A pair of two
 * dimensions (`unitsApart`) goes to `dropped`, not to the list.
 */
export function findLeaks(markdown, { file = '', dropped = [] } = {}) {
  const items = checkItems(markdown);
  const physics = subjectOf(file) === 'physics';
  const leaks = [];
  for (const owner of items) {
    if (physics && owner.shaped) {
      for (const other of items) {
        if (other === owner) continue;
        const hit = shapedRuns(other, owner.shaped.vector).find(([, text]) => text && (printsShaped(text, owner.shaped) || (!owner.shaped.vector && printsEqual(text, owner.shaped.written, file))));
        if (hit) leaks.push({ key: owner.shaped.written, keyLine: owner.line, printedLine: other.line, part: hit[0], as: owner.shaped.vector ? 'every nonzero component' : 'the expression', distance: Math.abs(other.index - owner.index) });
      }
    }
    if (owner.number && (physics || !owner.number.short)) {
      for (const other of items) {
        if (other === owner) continue;
        for (const [part, numerals] of [...Object.entries(other.numerals), ...(owner.number.pair ? [['display', other.display]] : [])]) {
          const same = numerals.find((numeral) => sameNumeral(numeral, owner.number.numeral));
          const apart = same && owner.number.pair && unitsApart(owner.rawDisplay, part === 'display' ? other.rawDisplay : other.raw[part], owner.number.numeral);
          if (same) (apart ? dropped : leaks).push({ key: owner.number.written, keyLine: owner.line, printedLine: other.line, part, as: same.printed, distance: Math.abs(other.index - owner.index), ...(owner.number.pair ? { pair: true } : {}) });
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
  return leaks.sort((a, b) => Boolean(a.pair) - Boolean(b.pair) || a.distance - b.distance);
}

/** A multiple choice's options as a set: their print without its dress (case, spaces, braces, and Markdown aside, every sign kept). */
const optionSet = (inner) => new Set(String(inner ?? '').split('\n').map((line) => line.toLowerCase().replace(/\\(?:[ ,;:!]|left(?![a-z])|right(?![a-z]))|[\s${}*]/g, '').replace(/−/g, '-').replace(/\.$/, '')).filter(Boolean));
const YES_NO = new Set(['yes', 'no', 'true', 'false']);

/** Every multiple choice of a text whose options are a set of its own, not yes/no or true/false: `{ line, options }`. */
const optionSets = (markdown) => [...shortcodes(markdown, 'multiplechoice')]
  .map((sc) => ({ line: markdown.slice(0, sc.index).split('\n').length, options: optionSet(sc.inner) }))
  .filter(({ options }) => options.size > 1 && [...options].some((option) => !YES_NO.has(option)));

/**
 * The check's multiple choices that offer the options of one a section or
 * Chapter Review page already asks: the same set, or all of the page's but
 * one (of three or more). `pages` are `{ file, markdown }`. A learner who did
 * the page's item meets the choice again, whatever the stem now says; it is a
 * line to read and never a failure, since a closed set ("scalar", "vector")
 * can carry two sound questions.
 * @returns {{ line: number, asked: { file: string, line: number, shared: number, of: number, same: boolean }[] }[]}
 *   one entry per item of the check, `asked` with the whole sets first
 */
export function sharedOptionSets(markdown, pages) {
  const theirs = pages.flatMap(({ file, markdown: text }) => optionSets(text).map((item) => ({ file, ...item })));
  return optionSets(markdown).map(({ line, options }) => ({
    line,
    asked: theirs.map((page) => {
      const shared = [...page.options].filter((option) => options.has(option)).length;
      return { file: page.file, line: page.line, shared, of: page.options.size, same: shared === page.options.size && shared === options.size };
    }).filter(({ same, shared, of }) => same || (of >= 3 && shared >= of - 1)).sort((a, b) => Number(b.same) - Number(a.same)),
  })).filter(({ asked }) => asked.length);
}

/** The section and Chapter Review pages of the book a check's path names (a scratch copy's, at a mirrored path, too): every page but the checks. */
export function bookPages(filePath, root = ROOT) {
  const key = bookKeyOf(filePath);
  const directory = path.join(root, 'content', key);
  if (!key || !existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && !CHECK_FILE.test(entry.name))
    .map((entry) => path.join(entry.parentPath ?? entry.path, entry.name)).sort()
    .map((file) => ({ file: path.relative(root, file), markdown: readFileSync(file, 'utf8') }));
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
 * The one case of a Physics Solution an item's closing names, where the
 * Solution works several under their names — "For the gold coin, the
 * coordinates are … For the silver coin, the coordinates are …" (2.2's Polar
 * Coordinates, asked for "the $x$-coordinate of the gold coin"): the text from
 * that name to the next. The Solution whole where the closing names none of
 * them, or more than one.
 */
export function closingCase(text, question) {
  const said = String(text ?? '');
  const closing = String(question ?? '').split(/(?<=[.?!])\s+/).filter((sentence) => /^Enter\b/.test(sentence)).at(-1) ?? '';
  const heads = [...said.matchAll(/(?<=^|[.;]\s+|\n)For the ([a-z]+(?: [a-z]+){0,3}),\s/g)];
  const named = heads.filter((head) => new RegExp(`\\b${head[1]}\\b`, 'i').test(closing));
  if (new Set(heads.map((head) => head[1])).size < 2 || named.length !== 1) return said;
  return said.slice(named[0].index, heads[heads.indexOf(named[0]) + 1]?.index ?? said.length).trim();
}

/** Where a Physics Solution opens one leg of several: "On the first leg, …", "On the last leg, …" (2.2's Trooper, m58278). */
const LEG_HEAD = /(?<=^|[.;:]\s+|\n)On the (?:first|second|third|fourth|fifth|sixth|last) ([a-z]+)\b/g;
/** A direction in words, with the angle that opens it: "southeast", "north", "30° west of north". */
const COMPASS = /(?:(\d[\d.]*) ?° ?)?\b(north|south|east|west)(?:(east|west)| of (north|south|east|west))?\b/gi;
const compassIn = (text) => [...String(text).replace(/\^\s*(?:\{\s*)?\\circ(?:\s*\})?/g, '°').replace(/\$|\\[ ,;:!]/g, ' ').replace(/\s+/g, ' ').matchAll(COMPASS)]
  .map(([, angle, first, joined, of]) => `${angle ?? ''} ${first}${joined ?? ''} ${of ?? ''}`.toLowerCase());

/** One leg of a Solution, from its head ("On the first leg") to the next; the text whole where it does not open the leg once. */
export function legCut(text, leg) {
  const said = String(text ?? '');
  if (!leg) return said;
  const heads = [...said.matchAll(LEG_HEAD)];
  const own = heads.filter((head) => head[0] === leg);
  return own.length === 1 ? said.slice(own[0].index, heads[heads.indexOf(own[0]) + 1]?.index ?? said.length).trim() : said;
}

/**
 * The one leg of a Physics worked example an item restates by its data,
 * where the Solution works several under "On the first leg, … On the second
 * leg, …" and the source's question gives each its own ("On one of the legs
 * he walks 200.0 m southeast, then he runs north some 300.0 m."): the head
 * that opens it in the Solution, or null. A leg's data are the numbers, at
 * their figures, and the directions in words that its Solution and the
 * source's question both print. The stem must print all the data of exactly
 * one leg and no datum of another; two legs' data, or none, bind nothing. The
 * closing is not read for a direction, since it places the axes ("the
 * $y$-axis to the north").
 */
export function restatedLeg(answer, sourceQuestion, question) {
  const said = String(answer ?? '');
  const heads = [...said.matchAll(LEG_HEAD)];
  if (new Set(heads.map((head) => head[0])).size < 2 || new Set(heads.map((head) => head[1])).size !== 1) return null;
  const stem = String(question ?? '').split(/(?<=[.?!])\s+/).filter((sentence) => !/^Enter\b/.test(sentence)).join(' ');
  const dataOf = (words, numbers = words) => [
    ...printedNumerals(numeralText(numbers)).map((numeral) => ({ numeral })), ...compassIn(words).map((direction) => ({ direction })),
  ];
  const same = (a, b) => (a.numeral ? Boolean(b.numeral) && samePrint(a.numeral, b.numeral) : a.direction === b.direction);
  const among = (datum, list) => list.some((other) => same(datum, other));
  const given = dataOf(sourceQuestion);
  const printed = dataOf(stem, question);
  const legs = heads.map((head) => ({ head: head[0], data: dataOf(legCut(said, head[0])).filter((datum) => among(datum, given)) }));
  const whole = legs.filter(({ data }) => data.length && data.every((datum) => among(datum, printed)));
  if (whole.length !== 1) return null;
  const [own] = whole;
  return legs.some((leg) => leg !== own && leg.data.some((datum) => among(datum, printed) && !among(datum, own.data))) ? null : own.head;
}

/** The symbol of another leg that an item's closing names, though its stem gives the data of `unit.leg`; null where it names none. */
function otherLegNamed(unit, whole, question) {
  const labels = (text) => new Set(measuredQuantities(text).map((entry) => entry.label).filter(Boolean));
  const own = labels(unit.measured);
  const closing = String(question ?? '').split(/(?<=[.?!])\s+/).filter((sentence) => /^Enter\b/.test(sentence)).at(-1) ?? '';
  return [...labels(whole.measured)].find((label) => !own.has(label) && namesSymbol(closing, label)) ?? null;
}

/**
 * The part of a worked Solution an item is held to: its lettered part's own
 * answer, then the case its stem restates, or, in Physics, the case its
 * closing names (`closingCase`) and the one leg whose data its stem prints
 * (`restatedLeg`, carried as `leg`); for a multiple choice whose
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
  if (item.type === 'fillin' && unit.measured !== undefined) {
    const leg = restatedLeg(answer, unit.stem, item.question);
    const cut = (text) => legCut(closingCase(text, item.question), leg);
    const measured = cut(unit.measured);
    if (measured !== unit.measured) return { ...unit, answer: cut(answer), measured, ...(leg ? { leg } : {}) };
  }
  return answer === unit.answer ? unit : { ...unit, answer };
}

/** A page's prose with every shortcode tag taken out: what its body prints, without its items' parameters. */
const bodyOf = (markdown) => String(markdown).replace(/\{\{<[\s\S]*?>\}\}/g, ' ');

/** Each worked example of a module by its id: `{ title, nth }`, the title it prints and how many of that title stand before it. */
export function exampleTitles(document) {
  const seen = new Map();
  return new Map(workedExamples(document).map(({ id, title }) => {
    const nth = seen.get(titleKey(title)) ?? 0;
    seen.set(titleKey(title), nth + 1);
    return [id, { title, nth }];
  }));
}

/** A title as its letters and digits: the page's "1 $g$." is the source's "1 g". */
const titleKey = (title) => String(title ?? '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/** What ends a worked example on a section page: the next one, a heading, or an item. */
const EXAMPLE_ENDS = /^(?:\*\*Example\.\*\*|#{1,6} |\{\{<\s*(?:fillin|multiplechoice|textin|selfcheck|sortbins|graphplot|followup)\b)/m;

/**
 * A worked example as a section page prints it, found by its title
 * (`**Example.** *Title.* …`): `{ solution, notes }`, the Solution without its
 * Significance and without any note, and every `*Source note:*` that stands
 * inside the example or after it before the next heading, item, or example,
 * as `{ line, text }`. `nth` counts the examples of one title from 0 (3.4 has
 * two titled "Calculating Final Velocity"). Null where the page has no such
 * example.
 */
export function pageExample(markdown, title, nth = 0) {
  const page = String(markdown);
  let before = 0;
  for (const open of page.matchAll(/^\*\*Example\.\*\* \*((?:[^*\n]|\*\*[^*\n]*\*\*)+)\*/gm)) {
    if (titleKey(open[1]) !== titleKey(title) || (before += 1) <= nth) continue;
    const rest = page.slice(open.index + open[0].length);
    const end = rest.search(EXAMPLE_ENDS);
    const body = end === -1 ? rest : rest.slice(0, end);
    const notes = [...body.matchAll(/^\*Source note[\s\S]*?(?=\n[ \t]*\n|(?![\s\S]))/gm)]
      .map((note) => ({ line: page.slice(0, open.index + open[0].length + note.index).split('\n').length, text: note[0].replace(/\s+/g, ' ').trim() }));
    // (A figure's caption and description are no part of the Solution's print.)
    const said = bodyOf(body.replace(/\{\{<\s*(mediafigure|apfigure)\b[\s\S]*?\{\{<\s*\/\1\s*>\}\}/g, ' ')).replace(/^\*Source note[\s\S]*?(?=\n[ \t]*\n|(?![\s\S]))/gm, ' ');
    const from = /^\*\*Solution\b[^*]*\*\*/m.exec(said) ?? /^\*\*Strategy\b[^*]*\*\*/m.exec(said);
    const worked = from ? said.slice(from.index + from[0].length) : said;
    return { solution: worked.split(/^\*\*Significance\b/m)[0].trim(), notes };
  }
  return null;
}

/** A page's Solution as the judges' `measured` reads a module's (../lib/keyed-units.mjs): the same TeX without its dress. */
export const pageMeasured = (text) => alignmentsApart(String(text).replace(/\$\$([^$]*)\$\$/g, '$$$1$$ ; ').replace(/\n[ \t]*\n/g, ' ; '))
  .replace(/;\s*(?=\\approx)/g, ' ')
  .replace(/\\(?:mathbf|boldsymbol|mathrm)\s*\{([^{}]*)\}/g, '$1').replace(/\\(?:left|right)(?![a-zA-Z])/g, '')
  .replace(/\\[ ,;:!]/g, ' ').replace(/\{,\}/g, '').replace(/\^\\circ/g, '^{\\circ}').replace(/([_^])\s*([\w])/g, '$1{$2}').replace(/\s+/g, ' ');

/** Two numerals of one value printed to one place: the same figures, not only the same number. */
const samePrint = (a, b) => sameNumeral(a, b) && a.exponent === b.exponent;

/** The value of one side of a Solution's equation that is arithmetic alone, `\sqrt{(4.50\ \text{N})^2 + (5.25\ \text{N})^2}`, its units set aside; null where a letter, a vector, or anything unread stands in it. */
export function arithmeticValue(side) {
  const text = String(side ?? '').replace(/\{,\}/g, '').replace(/\\(?:left|right|displaystyle)(?![a-zA-Z])/g, ' ').replace(/\\[ ,;:!]|~/g, ' ').replace(/\\[td]frac(?![a-zA-Z])/g, '\\frac')
    .replace(/\\(?:text|mathrm)\s*\{[^{}]*\}(?:\s*\^\s*(?:\{\s*-?\d+\s*\}|\d))?/g, ' ').replace(/\\frac\s*\{\s*\}\s*\{\s*\}/g, ' ')
    .replace(/(\d+(?:\.\d+)?)\s*(?:\^\s*(?:\{\s*\\circ\s*\}|\\circ(?![a-zA-Z]))|°)/g, '(\\frac{$1\\pi}{180})').trim();
  if (!/\d/.test(text) || /[a-zA-Z]/.test(text.replace(/\\(?:frac|sqrt|sin|cos|tan|cdot|times|pi)(?![a-zA-Z])/g, ' '))) return null;
  try {
    const read = ce.parse(text);
    const value = read.isValid ? read.N().re : NaN;
    return Number.isFinite(value) ? value : null;
  } catch { return null; }
}
/** A number at a count of figures, as a learner types it: 6.915, `3.0\times10^{2}`. */
const readout = (value, figures) => value.toPrecision(figures).replace(/e\+?(-?\d+)$/, '\\times10^{$1}');
/** A number rounded to a count of figures, a tie away from zero or (`up: false`) toward it. Eleven places are read: 525.0000000001 is the tie 525. */
function roundedAt(value, figures, up = true) {
  const [digits, power] = Math.abs(value).toExponential(11).split('e');
  const drop = 10n ** BigInt(12 - figures);
  const [kept, rest] = [BigInt(digits.replace('.', '')) / drop, 2n * (BigInt(digits.replace('.', '')) % drop)];
  return Math.sign(value) * Number(`${kept + (rest > drop || (up && rest === drop) ? 1n : 0n)}e${Number(power) - figures + 1}`);
}

/**
 * A measured key whose unrounded value has two roundings, and only one of them
 * graded: √(4.50² + 5.25²) = 6.914658 is 6.91, and 6.92 from the 6.915 on the
 * way (6.1's helicopter; docs/subjects/physics.md, "The figures of a measured
 * key"). The key cannot show it, and the Solution seldom prints the value at
 * one more figure; what it prints is the arithmetic, `= \sqrt{…} = 6.91`. That
 * side, where it is numbers alone, is worked, a power of ten between the units
 * moved, and what a learner may rightly type of its value goes through the
 * grader with the item's own `accept`: the value rounded once, at one more
 * figure, and rounded again from there, and at a tie both ways. Returns the
 * sentence where the grader takes one of them and calls another `incorrect`;
 * null where it takes them all, or refuses them all (a side misread, or a key
 * from carried digits). `undefined` where no side could be worked: the checker
 * holds that key, as it holds every one.
 */
export function roundsTwice(item, solution) {
  const figures = Number(/(?:^|\s)sig-figs:(\d+)/.exec(item.form ?? '')?.[1]);
  const key = keyNumeral(item.answer);
  if (!figures || !key) return undefined;
  const maths = [...String(solution ?? '').matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g)].map(([, display, inline]) => (display ?? inline)
    .replace(/\\(?:begin|end)\s*\{[^{}]*\}/g, ' ').replace(/\\\\(?:\[[^\]]*\])?|&/g, ' '));
  let worked;
  for (const math of maths) {
    const sides = math.split(/=|\\approx(?![a-zA-Z])/).map((side) => side.trim());
    for (let at = 1; at < sides.length; at += 1) {
      const printed = keyNumeral(sides[at].replace(/\\[ ,;:!]/g, ' ').replace(/\\text\s*\{[^{}]*\}(?:\s*\^\s*(?:\{-?\d+\}|\d))?|[.,]\s*$/g, ' ').trim());
      const own = printed && samePrint(printed, key) ? arithmeticValue(sides[at - 1]) : null;
      if (!own) continue;
      // Kilojoules from kilograms and meters per second: a power of ten between the units moves no digit.
      const shift = Math.round(Math.log10(Math.abs((Number(key.mantissa) * 10 ** key.exponent) / own)));
      const value = Number.isFinite(shift) && shift ? Number(`${own}e${shift}`.replace(/e([+-]?\d+)e(-?\d+)$/, (match, a, b) => `e${Number(a) + Number(b)}`)) : own;
      worked = null;
      const longer = roundedAt(value, figures + 1);
      const typed = [...new Set([readout(roundedAt(value, figures), figures), readout(roundedAt(value, figures, false), figures), readout(longer, figures + 1), readout(roundedAt(longer, figures), figures)])];
      const verdicts = typed.map((response) => checkAnswer(response, item.answer, { form: item.form, accept: item.accept, question: item.question }));
      const missed = typed.filter((response, index) => verdicts[index] === 'incorrect');
      if (missed.length && missed.length < typed.length) {
        return `the Solution works this key as ${sides[at - 1].replace(/\s+/g, ' ')} = ${readout(value, figures + 4)}, and typed as ${missed.join(' or ')} it is graded incorrect — a value that rounds twice across a boundary, or a tie, takes the other rounding in \`accept\``;
      }
    }
  }
  return worked;
}

/**
 * A Physics fill-in the CNXML confirmed, held to the section page that prints
 * the same worked example. A page may have corrected it, and then the source's
 * print is the wrong key, which the CNXML alone confirms. A number and a
 * vector must stand in the page's Solution (in the asked part of a lettered
 * one) at the key's figures; an expression goes through the grader, as against
 * the module. Returns `{ failure }`, `{ named }` (what could not be compared),
 * `{ twice }` (roundsTwice's sentence), or `{}`, and `notes`, the example's
 * Source notes.
 */
export function heldToPage(item, unit, { title, nth = 0 } = {}, sectionPage, file = '') {
  if (!sectionPage) return { named: 'NOT held to the section page, which is not on disk', notes: [] };
  const example = pageExample(sectionPage, title, nth);
  if (!example) return { named: `NOT held to the section page, which prints no worked example titled ${JSON.stringify(title)}`, notes: [] };
  const { notes } = example;
  const solution = legCut(closingCase(partAnswer(example.solution, unit.label), item.question), unit.leg);
  const differs = { failure: `keys ${JSON.stringify(item.answer)}, as the source prints it, and the Solution of ${JSON.stringify(title)} on the section page does not print it — where the page corrected its worked example the source's print is the wrong key; choose another example`, notes };
  const key = keyNumeral(item.answer);
  if (key) {
    const printed = [...printedNumerals(numeralText(solution)), ...measuredQuantities(pageMeasured(solution)).filter((entry) => entry.kind === 'number').map((entry) => entry.numeral)];
    if (!printed.some((numeral) => samePrint(numeral, key))) return differs;
    const twice = roundsTwice(item, solution);
    return twice ? { twice, notes } : { notes };
  }
  const listed = keyMembers(item.answer);
  const members = listed?.members.map((member) => keyNumeral(member));
  if (listed?.kind === 'vector' && members.every(Boolean)) {
    const vectors = measuredQuantities(pageMeasured(solution)).filter((entry) => entry.kind === 'vector');
    const same = (vector) => members.every((member, at) => {
      const printed = vectorComponent(vector, at);
      return printed ? samePrint(printed, member) || (printed.exact && sameNumeral(printed, member)) || (member.mantissa === 0n && printed.mantissa === 0n) : member.mantissa === 0n;
    }) && (members.length > 2 || (vectorComponent(vector, 2)?.mantissa ?? 0n) === 0n);
    return vectors.some(same) ? { notes } : differs;
  }
  const verdict = judgeMeasuredFillin(item, { ...unit, answer: solution, measured: pageMeasured(solution) }, { id: unit.id }, file);
  if (verdict.status === 'confirmed') return { notes };
  return verdict.uncompared ? { named: 'NOT compared with the section page: its Solution prints no expression the gate can read against the key', notes } : differs;
}

/** The words an option opens a bound with, and the sign each is. */
const BOUND_WORDS = [[/^(?:higher|greater|more|larger|longer|farther|faster|above) (?:than )?/i, '>'], [/^(?:lower|less|smaller|shorter|closer|slower|below) (?:than )?/i, '<'], [/^at least /i, '≥'], [/^at most /i, '≤']];
const BOUND_SIGNS = [[/^(?:>|\\gt)$/, '>'], [/^(?:<|\\lt)$/, '<'], [/^(?:≥|\\geq?|\\geqslant)$/, '≥'], [/^(?:≤|\\leq?|\\leqslant)$/, '≤']];

/** An option that is one bound in letters or numbers, "higher than $\frac{5R}{2}$", as `{ sign, tex }`; null for any other. */
export function optionBound(option) {
  const text = String(option ?? '').trim();
  const words = BOUND_WORDS.find(([pattern]) => pattern.test(text));
  const math = words ? /^\$([^$]+)\$\.?$/.exec(text.replace(words[0], '')) : null;
  return math ? { sign: words[1], tex: math[1] } : null;
}

/** The last inequality a Solution prints ("… > 0 or y₁ > 5R/2"), as `{ sign, tex }`, or null. */
export function lastBound(measured) {
  const found = [...String(measured ?? '').matchAll(/([<>≤≥]|\\(?:geqslant|leqslant|geq?|leq?|gt|lt)(?![a-zA-Z]))\s*([^<>≤≥=;$]+?)\s*[.,]?\s*(?=\$|;|$|\\(?:text|quad)|\bor\b)/g)].at(-1);
  return found ? { sign: BOUND_SIGNS.find(([pattern]) => pattern.test(found[1]))[1], tex: found[2] } : null;
}

/** A formula as its letters, digits, and signs in reading order: an option's TeX and a lettered part's flattened text are one string. */
const inkOf = (text) => String(text ?? '').normalize('NFKC').replace(/−/g, '-')
  .replace(/\\(?:displaystyle|[tdc]?frac|hat|vec|mathbf|mathrm|text|left|right|cdot)(?![a-zA-Z])/g, ' ').replace(/[^A-Za-z0-9+=-]/g, '');

/**
 * A choice whose options are the lettered parts of one worked example ("Which
 * of the following two-dimensional forces is not conservative?", 8.2): the
 * part each option is and what that part's answer calls it, by its last use of
 * the word ("so this force is non-conservative", "again conservative").
 * `{ id, right }`, the options the question asks for, `right: null` where a
 * part's answer never uses the word; null for a choice that is none.
 * `answerOf` gives a part's answer: the module's, or the section page's.
 */
export function partsOffered(item, units, answerOf = (part) => part.answer) {
  if (item.type !== 'multiplechoice' || item.options.length < 2) return null;
  const groups = new Map();
  for (const unit of units) if (unit.partText && unit.measured !== undefined) groups.set(unit.group, [...(groups.get(unit.group) ?? []), unit]);
  for (const [id, parts] of groups) {
    const own = item.options.map((option) => parts.find((part) => inkOf(option).length > 1 && inkOf(part.partText) === inkOf(option)));
    if (!own.every(Boolean) || new Set(own).size !== own.length) continue;
    const asked = /\bWhich\b[^?]*\b(?:is|are) (not |non-?)?([a-z]+)\?/.exec(item.question);
    if (!asked) return { id, right: null };
    const said = own.map((part) => [...String(answerOf(part)).matchAll(new RegExp(`\\b(not |non-?)?${asked[2]}\\b`, 'gi'))].at(-1));
    return { id, right: said.every(Boolean) ? item.options.filter((_, at) => Boolean(said[at][1]) === Boolean(asked[1])) : null };
  }
  return null;
}

/**
 * A Physics choice that re-asks a worked example, held to its Solution where
 * the judges read none of its options there: an inequality, by its sign and
 * its bound; the lettered parts of the example, by what each part's answer
 * says. `{ status: 'confirmed' }`, `{ failure }`, or `{ named }` for what a
 * reader holds: before the block 2 probe (December 27, 2026) such a choice
 * printed nothing, and every option passed as its key.
 */
function heldChoice(item, own, units, { titles, sectionPage, file }) {
  const keys = `keys ${JSON.stringify(item.answer.slice(0, 80))}`;
  const pageSolution = (id) => {
    const { title, nth } = titles.get(id) ?? {};
    return (sectionPage ? pageExample(sectionPage, title, nth)?.solution : null) ?? null;
  };
  const offered = partsOffered(item, units);
  if (offered) {
    if (!offered.right) return { named: `NOT compared: a choice among the parts of worked example ${offered.id} ${keys}, and the parts' answers do not all use the word its question asks by` };
    if (offered.right.length === 1 && offered.right[0] === item.answer) {
      const solution = pageSolution(offered.id);
      const onPage = solution === null ? null : partsOffered(item, units, (part) => partAnswer(solution, part.label)).right;
      if (!onPage) return { status: 'confirmed', named: `NOT held to the section page: a choice that ${keys}` };
      if (onPage.length === 1 && onPage[0] === item.answer) return { status: 'confirmed' };
      return { failure: `${keys}, as the source prints it, and the Solution of worked example ${offered.id} on the section page does not` };
    }
    return { failure: `${keys}, and by the Solution of worked example ${offered.id} the question's answer is ${offered.right.map((option) => JSON.stringify(option)).join(' and ') || 'none of its options'}` };
  }
  if (own?.measured === undefined) return null;
  const answers = `the Solution of worked example ${own.id} answers ${JSON.stringify(own.answer.slice(-140))}`;
  const bounds = item.options.map(optionBound);
  const printed = bounds.every(Boolean) ? lastBound(own.measured) : null;
  if (!printed) return { named: `NOT compared: a choice that re-asks a worked example ${keys}; ${answers}` };
  const key = optionBound(item.answer);
  const same = (bound) => bound.sign === key.sign && checkAnswer(bound.tex, key.tex, graderOptionsFor(file)) === 'correct';
  if (!same(printed)) return { failure: `${keys}, and ${answers}` };
  const solution = pageSolution(own.group ?? own.id);
  const onPage = solution === null ? null : lastBound(pageMeasured(partAnswer(solution, own.label)));
  if (onPage && !same(onPage)) return { failure: `${keys}, as the source prints it, and the Solution of worked example ${own.id} on the section page does not` };
  return onPage ? { status: 'confirmed' } : { status: 'confirmed', named: `NOT held to the section page: a choice that ${keys}` };
}

/** The words that tell one question from another: of four letters or more, and numbers of two figures or more, question words aside. */
const tellingWords = (text) => new Set((plain(text).toLowerCase().match(/(?<![\p{L}\d.])(?:\p{L}{4,}|\d[\d.]*\d)(?![\p{L}\d])/gu) ?? [])
  .filter((word) => !/^(?:which|what|this|that|these|those|with|from|have|does|will|when|where|following|each)$/.test(word)));

/**
 * The worked example whose question a choice shares most of its words with,
 * where `unitFor`, which asks for the question as printed, finds none:
 * `{ unit, shared, of }`, or null. Seven words in ten, and five at least: on the
 * committed checks (December 28, 2026) that is the one such choice, 1.4's
 * dimensions, and no recall item (the nearest share five of eight). Of the
 * parts of a lettered example, whose lead-in is one, the part whose own text
 * the question prints is taken; `several` where it prints none's.
 */
export function looselyAsked(question, units) {
  const words = tellingWords(unlinked(question));
  const ink = inkOf(question);
  const printsPart = (unit) => inkOf(unit.partText).length > 1 && ink.includes(inkOf(unit.partText));
  let best = null;
  for (const unit of units) {
    const theirs = tellingWords(`${unit.lead ?? ''} ${unit.stem} ${unit.partText ?? ''}`);
    const shared = [...words].filter((word) => theirs.has(word)).length;
    if (shared > (best?.shared ?? 0) || (best && shared === best.shared && printsPart(unit) && !printsPart(best.unit))) best = { unit, shared, of: words.size, several: Boolean(unit.partText) && !printsPart(unit) };
  }
  return best && best.shared >= 5 && best.shared >= 0.7 * best.of ? best : null;
}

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
 * (verify-source-keys `judgeMeasuredFillin`; December 23, 2026). A Physics key
 * the module confirms is then held to the section page (`heldToPage`), which
 * `pageOf` gives; without a `pageOf` it is held to the module alone. `file` is
 * the page's path, for the book's grader.
 * @returns {{ confirmed: number, failures: { line: number, detail: string }[], named?: { line: number, detail: string }[] }}
 */
export function checkSources(markdown, moduleOf, { elements = null, pageOf = null, file = '' } = {}) {
  const sectionOf = sectionAtLine(markdown);
  const read = new Map();
  const unitsOf = (section) => {
    if (!read.has(section)) {
      const xml = moduleOf(section);
      const document = xml ? withListedParts(xml) : null;
      read.set(section, xml ? { units: workedExampleUnits(document), aliases: moduleAliases(xml), titles: exampleTitles(document) } : null);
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
      if (!own && !(source && partsOffered(item, source.units))) {
        const like = source ? looselyAsked(item.question, source.units) : null;
        if (like) named.push({ line: item.line, detail: `NOT compared: a choice that keys ${JSON.stringify(item.answer.slice(0, 80))} and whose question prints ${like.shared} of its ${like.of} telling words from worked example ${like.several ? `${like.unit.group}, none of its lettered parts' text` : like.unit.id}, but not the example's question; ${like.several ? 'read it against the part it asks' : `if it re-asks that example, the Solution answers ${JSON.stringify(like.unit.answer.slice(-140))}`}` });
        continue;
      }
      const verdict = own ? judgeKeyedUnit(item, source.units.map((unit) => (unit === own ? heldUnit(unit, item) : unit)), { aliases: source.aliases, elements, file }) : null;
      // A Solution whose prose names several of the options as it reasons
      // gives no one choice to hold the key to: the item is left to readers.
      if (verdict?.status === 'confirmed') confirmed += 1;
      else if (['key-differs', 'wrong-option', 'figures-differ'].includes(verdict?.status) && !verdict.severalNamed) {
        failures.push({ line: item.line, detail: `${what} keys ${JSON.stringify(item.answer.slice(0, 80))}, which is not the answer the Solution of worked example ${verdict.exercise.id} gives (${verdict.status}${verdict.detail ? `: ${verdict.detail.slice(0, 240)}` : ''})` });
      } else {
        const held = heldChoice(item, own, source.units, { titles: source.titles, sectionPage: pageOf?.(section), file });
        if (held?.failure) failures.push({ line: item.line, detail: `${what} ${held.failure}` });
        if (held?.named) named.push({ line: item.line, detail: held.named });
        if (held?.status === 'confirmed') confirmed += 1;
        if (!held) named.push({ line: item.line, detail: `NOT compared: a choice that re-asks worked example ${own.id} keys ${JSON.stringify(item.answer.slice(0, 80))}; the Solution answers ${JSON.stringify(own.answer.slice(-140))}` });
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
    const otherLeg = held?.leg ? otherLegNamed(held, found, item.question) : null;
    if (otherLeg) {
      failures.push({ line: item.line, detail: `${what}: its stem prints the data the Solution of worked example ${found.id} works under ${JSON.stringify(held.leg)}, and its closing names ${otherLeg}, another's — name the quantity the stem gives the data of, or no symbol` });
      continue;
    }
    if (verdict.uncompared) { named.push({ line: item.line, detail: `NOT compared: ${verdict.detail}` }); continue; }
    if (verdict.several) named.push({ line: item.line, detail: `read it: ${verdict.several}${verdict.endsOn ? ` — and the key is NOT the value the Solution ends on, ${verdict.endsOn}` : ''}` });
    if (verdict.status === 'data-differs') {
      const key = keyNumeral(item.answer);
      const sectionPage = pageOf?.(section);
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
    if (held?.measured !== undefined && pageOf) {
      const title = source.titles.get(held.group ?? held.id);
      const { failure, named: unread, twice, notes } = heldToPage(item, held, title, pageOf(section), file);
      for (const note of notes) named.push({ line: item.line, detail: `read it: a Source note stands with this item's worked example on Section ${section}'s page (line ${note.line}): ${JSON.stringify(note.text.slice(0, 200))}` });
      if (failure) { failures.push({ line: item.line, detail: `${what} ${failure}` }); continue; }
      if (unread) named.push({ line: item.line, detail: `${unread}: ${what}` });
      if (twice) named.push({ line: item.line, detail: `read it: ${twice}` });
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
    const dropped = [];
    const leaks = findLeaks(readFileSync(positional[0], 'utf8'), { file: positional[0], dropped });
    for (const leak of leaks) console.log(`  key "${leak.key}" (line ${leak.keyLine}) printed as "${leak.as}" in the ${leak.part} at line ${leak.printedLine}${leak.pair ? ' (two figures)' : ''}`);
    const sets = sharedOptionSets(readFileSync(positional[0], 'utf8'), bookPages(positional[0]));
    for (const { line, asked } of sets) {
      const [first] = asked;
      const places = [...Map.groupBy(asked, (item) => item.file)].map(([file, items]) => `${file}:${items.map((item) => item.line).join(',')}`);
      console.log(`  options at line ${line} are ${first.same ? 'the whole set' : `${first.shared} of the ${first.of}`} of ${asked.length} multiple choice item(s) the book already asks: ${places.join('; ')}`);
    }
    const pairs = leaks.filter((leak) => leak.pair).length;
    console.log(`${leaks.length} candidate leak(s) — read each; this is not a verdict${pairs ? ` (${pairs} of them a two-figure key, which another item can print by chance)` : ''}${dropped.length ? `; ${dropped.length} two-figure pair(s) dropped, each number read in a unit of another dimension than the key's` : ''}`);
    if (sets.length) console.log(`${sets.length} item(s) with the option set of a section or Chapter Review item — read each beside the page's`);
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
