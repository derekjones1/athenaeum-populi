/**
 * Chemistry lints the consistency reading of Sections 12.5–12.6 asked for
 * (November 29, 2026). The same shape as chemistry-ch12.mjs: each is a
 * function of one page's text (code and comments masked) and its items
 * (`kind`, `params`, `inner`, `index`), returning `[{ index, message }]`.
 * `CH12C_LINTS` names each; `CH12C_LINTS_ON` lists the ones lints-leaks.mjs
 * runs on a Chemistry page.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sectionsForPage, subjectOf } from '../lib/books.mjs';
import { blankPreservingOffsets, mathSpans, parseFrontmatter, shortcodes } from '../lib/content.mjs';

const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;
/** `s` with every math span (inline and display) blanked, offsets kept. */
const blankMath = (s) => {
  let out = String(s);
  for (const span of mathSpans(out, { allowNewlines: true })) out = out.slice(0, span.index) + blankPreservingOffsets(out.slice(span.index, span.index + span.length)) + out.slice(span.index + span.length);
  return out;
};
const insideMath = (s, at) => mathSpans(s, { allowNewlines: true }).some((span) => at >= span.index && at < span.index + span.length);

const cellsOf = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
/**
 * Every Markdown table's headings: `{ index, row, sideways }`, `row` the
 * heading row (the row before a `|---|` line). A table set on its side
 * (12.1's "| Time (s) | 0.0 | 5.0 | …", 12.4's nitroglycerin data) has its
 * headings down the first column — the heading row's cells after its first
 * are all numbers — and `row` then also holds every row's first cell.
 */
export function tableHeadings(text) {
  const heads = [];
  const lines = String(text).split('\n');
  let offset = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const prev = lines[i - 1] ?? '';
    if (/^\s*\|/.test(lines[i]) && !/^\s*\|/.test(prev) && /^\s*\|\s*:?-{3,}/.test(lines[i + 1] ?? '')) {
      const sideways = cellsOf(lines[i]).length > 1 && cellsOf(lines[i]).slice(1).every((cell) => /^[−-]?\d[\d.,]*$/.test(cell));
      let row = lines[i];
      if (sideways) for (let j = i + 2; j < lines.length && /^\s*\|/.test(lines[j]); j += 1) row += ` | ${cellsOf(lines[j])[0]} |`;
      heads.push({ index: offset, row, sideways });
    }
    offset += lines[i].length + 1;
  }
  return heads;
}

/** A mediafigure's caption (its inner text), with the caption's offset in the page. */
const captions = (text) => [...shortcodes(text, 'mediafigure')].map((fig) => ({ index: fig.openIndex + fig.open.length + 3, caption: fig.inner }));

/*
 * 1. An unnamed species is upright in an item (the parent's ruling A on
 * finding 1 of the 12.5–12.6 consistency reading): a Markdown-italic capital
 * (`*A*`, `[*A*]`, `*BC*`) in a fill-in's, text-in's, multiple choice's, or
 * self-check's question, hint, options, model answer, or rubric, or in the
 * heading row of the table an item names ("the table above"). The molarity
 * `*M*` is a unit. An italic capital that is a quantity (`*T*`, `*K*`) is
 * refused here too: in an item a quantity is math (`$T$`), so the letter is
 * wrong either way, and the message names both fixes.
 *
 * On a Physics page (December 23, 2026, Physics 1 gate rulings) the capital
 * is a quantity or a labelled point, never a species: the message says so,
 * and `*M*` is a mass, so it is refused with the rest. A text-in's question
 * and hint take no math (lints.mjs), so italics are the only way to set a
 * symbol there and they are not read.
 */
const ITALIC_CAPS = /(?<![*\w\\])\*([A-Z]{1,2})\*(?![*\w])/g;
const ITEM_KINDS = ['fillin', 'textin', 'multiplechoice', 'selfcheck'];
// A text-in stem is prose (no math renders there), so a quantity with a
// subscript is italic HTML, `*K*<sub>b</sub>` (11.4): not a species.
const italicCaps = (s, { prose = false, physics = false } = {}) => [...blankMath(s).matchAll(ITALIC_CAPS)]
  .filter((m) => !(prose && /^<su[bp]>/.test(s.slice(m.index + m[0].length))))
  .map((m) => m[1]).filter((letters) => physics || letters !== 'M');
/** The strings of an item a learner reads: question, hint, and its inner text (options, or model answer and rubric). */
const itemStrings = (item) => [['question', item.params.question], ['hint', item.params.hint], [item.kind === 'multiplechoice' ? 'options' : 'model answer and rubric', ['multiplechoice', 'selfcheck'].includes(item.kind) ? item.inner : '']];
/** The table an item names: the nearest table heading above an item whose question says "table above". */
const namedTable = (text, item, heads) => (/\btable above\b/i.test(String(item.params.question ?? '')) ? heads.filter((head) => head.index < item.index).at(-1) : undefined);
const speciesFix = (letters) => `an unnamed species is upright in an item — write ${letters} (Unicode in prose, \\ce{${letters}} in math); a quantity is math, $${letters}$`;
const quantityFix = (letters) => `a quantity or a labelled point in an item is math, $${letters}$`;

export function italicSpeciesInItems(text, items, filename = '') {
  const physics = subjectOf(filename) === 'physics';
  const fix = physics ? quantityFix : speciesFix;
  const hits = [];
  const heads = tableHeadings(text);
  const tablesSeen = new Set();
  for (const item of items.filter((entry) => ITEM_KINDS.includes(entry.kind))) {
    for (const [field, value] of physics && item.kind === 'textin' ? [] : itemStrings(item)) {
      const found = italicCaps(value ?? '', { prose: item.kind === 'textin', physics });
      if (found.length) hits.push({ index: item.index, message: `${labelOf(item)}: its ${field} sets ${found.map((letters) => `*${letters}*`).join(', ')} in Markdown italics — ${fix(found[0])}` });
    }
    const head = namedTable(text, item, heads);
    if (head && !tablesSeen.has(head.index)) {
      tablesSeen.add(head.index);
      const found = italicCaps(head.row, { physics });
      if (found.length) hits.push({ index: head.index, message: `the headings of the table ${labelOf(item)} names ("the table above") sets ${found.map((letters) => `*${letters}*`).join(', ')} in Markdown italics — ${fix(found[0])}` });
    }
  }
  return hits;
}

/*
 * 2. A quantity symbol in a table's heading row or a figure caption is math
 * (finding 3): `*t* (s)`, `*k* (L/mol/s)`, `*T* (K)` → `$t$ (s)`. One letter
 * only; the molarity `*M*` is a unit, a phase label `(*g*)` is not a
 * quantity, and a bracketed `[*A*]` is a species' concentration (lint 1).
 *
 * Those exemptions are Chemistry's. On a Physics page (December 23, 2026,
 * Physics 1 gate rulings) `*M*` is a mass, `(*g*)` the acceleration of free
 * fall, and a letter joined to a word by a hyphen is the quantity's own
 * ("*x*-component"): each is refused.
 */
const ITALIC_LETTER = /(?<![*\w\\])\*([A-Za-z])\*(?![*\w])/g;
const quantityLetters = (s, physics) => (physics ? [...blankMath(s).matchAll(ITALIC_LETTER)] : [...blankMath(s).matchAll(ITALIC_LETTER)]
  .filter((m) => m[1] !== 'M')
  .filter((m) => !(s[m.index - 1] === '(' && s[m.index + m[0].length] === ')' && /^(?:s|l|g)$/.test(m[1])))
  .filter((m) => !(s[m.index - 1] === '[' && s[m.index + m[0].length] === ']'))
  // The italic prefix of a compound's name, joined to the name by a hyphen
  // (*n*-butane, *o*-xylene; 20.1), is no quantity symbol; an axis or an
  // intercept named by its variable (*x*-axis) still is.
  .filter((m) => !(/^-\p{L}/u.test(s.slice(m.index + m[0].length)) && !/^-(?:axis|axes|intercept|coordinate|value|direction)\b/i.test(s.slice(m.index + m[0].length)))))
  .map((m) => m[1]);
export function italicQuantityInHeadings(text, items, filename = '') {
  const physics = subjectOf(filename) === 'physics';
  const hits = [];
  for (const head of tableHeadings(text)) {
    const found = quantityLetters(head.row, physics);
    if (found.length) hits.push({ index: head.index, message: `a table's heading ${head.sideways ? 'row or column' : 'row'} sets ${found.map((letter) => `*${letter}*`).join(', ')} in Markdown italics — a quantity symbol is math, $${found[0]}$ (playbook, "Symbols for quantities")` });
  }
  for (const { index, caption } of captions(text)) {
    const found = quantityLetters(caption, physics);
    if (found.length) hits.push({ index, message: `a figure caption sets ${found.map((letter) => `*${letter}*`).join(', ')} in Markdown italics — a quantity symbol is math, $${found[0]}$ (playbook, "Symbols for quantities")` });
  }
  return hits;
}

/*
 * 3. A function name is inside the math its argument is in (finding 2):
 * "ln $k$", "log $K$", "ln *k*" anywhere on a page → `$\ln k$`. All-prose
 * "ln[H₂O₂]" and all-math `$\ln k$` stay.
 */
const HALF_FUNCTION = /(?<![\\\p{L}])(ln|log)\s+(?=\$|\*[A-Za-z])/gu;
export function functionNameOutsideMath(text) {
  return [...String(text).matchAll(HALF_FUNCTION)].filter((m) => !insideMath(text, m.index))
    .map((m) => ({ index: m.index, message: `"${m[1]}" stands in prose before its argument's ${text[m.index + m[0].length] === '$' ? 'math' : 'Markdown italics'} (${JSON.stringify(text.slice(m.index, m.index + m[0].length + 6))}) — set the function and its argument in one math span, $\\${m[1]} k$ (an expression is all math or all prose)` }));
}

/*
 * 4. No comma, period, or semicolon is the last character inside an inline
 * math span (finding 12): `$\frac{1}{T},$` → `$\frac{1}{T}$,`. A TeX space
 * (`\,`, `\;`) is not punctuation. Display math has its own lint, 4b.
 */
export function punctuationInInlineMath(text) {
  return mathSpans(String(text)).filter((span) => !span.display && /(?<!\\)[,.;]\s*$/.test(span.tex))
    .map((span) => ({ index: span.index, message: `the inline math \`$${span.tex.slice(-40)}$\` ends with its sentence's punctuation — close the math before the ${/,\s*$/.test(span.tex) ? 'comma' : /;\s*$/.test(span.tex) ? 'semicolon' : 'period'}` }));
}

/*
 * 4b. Nor does one end a display equation (November 29, 2026: 733 of the
 * book's 738 displays ended with none, and five carried their sentence's
 * period). A display stands alone on its line and takes no punctuation, the
 * sentence going on after it; the mark is read at the end of the math, before
 * a closing `\end{aligned}`.
 */
export function punctuationInDisplayMath(text) {
  return mathSpans(String(text)).filter((span) => span.display)
    .map((span) => ({ span, end: span.tex.replace(/(?:\s*\\end\{[a-z*]+\})+\s*$/, '').trimEnd() }))
    .filter(({ end }) => /(?<!\\)[,.;]$/.test(end))
    .map(({ span, end }) => ({ index: span.index, message: `the display equation ending \`${end.slice(-40)}\` carries its sentence's punctuation — a display equation ends with no ${end.endsWith(',') ? 'comma' : end.endsWith(';') ? 'semicolon' : 'period'}` }));
}

/*
 * 5. A plain "Section N.M" whose page exists is a link (finding 5; playbook
 * page-skeleton rule 9): in the body, an example, and a Source note. A hint
 * is plain text (playbook "Hints"), and items, the footer, and the
 * frontmatter are not read. The sections are those of the page's own book
 * (`sectionsForPage`; December 23, 2026, Physics 1 gate rulings).
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
/** The section numbers of the Chemistry pages on disk: Map "12.6" → title. */
export function chemistrySections(contentRoot = path.join(root, 'content/physical-sciences/chemistry')) {
  const map = new Map();
  for (const chapter of readdirSync(contentRoot).filter((name) => /^\d\d-/.test(name))) {
    for (const page of readdirSync(path.join(contentRoot, chapter)).filter((name) => /^\d\d-.*\.md$/.test(name))) {
      const fm = parseFrontmatter(readFileSync(path.join(contentRoot, chapter, page), 'utf8'));
      const data = fm.attributes;
      const number = String(data.source_section ?? `${Number(chapter.slice(0, 2))}.${Number(page.slice(0, 2))}`);
      map.set(number, String(data.title ?? ''));
    }
  }
  return map;
}
/** The page text the rule reads: items, shortcode tags, the footer, the frontmatter, and Markdown links blanked. */
const bodyOnly = (text) => {
  let out = String(text);
  const blank = (re) => { out = out.replace(re, blankPreservingOffsets); };
  blank(/^---\n[\s\S]*?\n---\n/);
  for (const kind of ['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins', 'graphplot']) {
    for (const sc of shortcodes(out, kind)) out = out.slice(0, sc.index) + blankPreservingOffsets(out.slice(sc.index, sc.end)) + out.slice(sc.end);
  }
  blank(/\{\{<[\s\S]*?>\}\}/g);
  blank(/<small>[\s\S]*?<\/small>/g);
  blank(/\[[^\]]*\]\([^)]*\)/g);
  return out;
};
export function unlinkedSectionReferences(text, items, filename = '', { sections } = {}) {
  const known = sections ?? sectionsForPage(filename);
  // Not a reference to another page: the page's own section, and "the
  // source's Section 4.2" (4.2's Source note), which names the OpenStax
  // text, not this book's page.
  const own = parseFrontmatter(String(text)).attributes.source_section;
  const body = bodyOnly(text);
  return [...body.matchAll(/\bSection (\d+\.\d+)\b/g)].filter((m) => known.has(m[1]) && m[1] !== own)
    .filter((m) => !/\bsource[’']s\s+$/.test(body.slice(Math.max(0, m.index - 12), m.index)))
    .map((m) => ({ index: m.index, message: `"Section ${m[1]}" is plain text and its page exists — link it, [Section ${m[1]} ${known.get(m[1]).title}](${known.get(m[1]).url}) (playbook page-skeleton rule 9), and say so in the footer` }));
}

/*
 * 6. R's unit in prose has its parentheses (finding 4): the gas constant's
 * value followed by J/mol/K, L atm/mol/K, or kPa L/mol/K outside math →
 * 8.314 J/(mol K) (playbook, Notation).
 */
const R_UNIT = /\b(8\.314|0\.08206|0\.0821|8\.31|62\.36|62\.4)\s*((?:J|kJ|L atm|kPa L|L kPa|L torr|L mmHg)\/mol(?:\/K|\s*[·⋅]\s*K))/g;
export function gasConstantUnit(text) {
  return [...blankMath(text).matchAll(R_UNIT)]
    .map((m) => ({ index: m.index, message: `the gas constant's unit "${m[2]}" — write it with parentheses, ${m[1]} ${m[2].replace(/\/mol(?:\/K|\s*[·⋅]\s*K)$/, '/(mol K)')} (playbook, Notation)` }));
}

export const CH12C_LINTS = Object.freeze({
  'italic-species-in-items': italicSpeciesInItems,
  'italic-quantity-in-headings': italicQuantityInHeadings,
  'function-name-outside-math': functionNameOutsideMath,
  'punctuation-in-inline-math': punctuationInInlineMath,
  'punctuation-in-display-math': punctuationInDisplayMath,
  'unlinked-section-reference': unlinkedSectionReferences,
  'gas-constant-unit': gasConstantUnit,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured November 29,
 * 2026 on the whole book, every hit a true violation, left for the parent to
 * fix after the 12.5–12.6 blind solve: italic-species-in-items 14 (12.1–12.4),
 * italic-quantity-in-headings 3 (6.3, 12.1, 12.4), punctuation-in-inline-math
 * 1 (4.3); the other three silent. punctuation-in-display-math was added
 * the same day, its 5 hits (2.1, 4.2, 6.3, 9.4, 11.4) fixed with it.
 */
export const CH12C_LINTS_ON = Object.freeze(['italic-species-in-items', 'italic-quantity-in-headings', 'function-name-outside-math', 'punctuation-in-inline-math', 'punctuation-in-display-math', 'unlinked-section-reference', 'gas-constant-unit']);
