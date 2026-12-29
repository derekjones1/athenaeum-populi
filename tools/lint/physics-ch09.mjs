/**
 * Eleven forms a Physics page is held to, asked for by the readings of
 * Chapter 9 (gate round 3, December 28, 2026). Each began as a fault that a
 * reader found and no check did; the twelfth of the list, a number grouped
 * before its decimal point, is `ungroupedDigitRuns` in lints.mjs, and the
 * printed arithmetic is printed-arithmetic.mjs.
 *
 *   appendixDataHits     "From [Appendix D](…)," and the data after it, to the
 *                        end of its sentence and the display that sentence
 *                        runs on to: each is a value that appendix's page
 *                        prints, to the figures given. Not read: data "in" or
 *                        "see" an appendix, a datum with no unit, one that a
 *                        later sentence gives, which row of the table it is
 *   brokenRowHits        a side of an equation broken before a + or − of the
 *                        side that carries the relation
 *   keyTermSymbolHits    a subscripted symbol of a key term that the page uses
 *                        nowhere else
 *   earlierExampleHits   "an earlier example", neither named nor placed
 *   captionPanelHits     "(a) … (b) …" in a caption, and no letter in the alt
 *                        or in the note under the figure; the image is not read
 *   typingLineFooterHits the vector typing line, and a footer without it
 *   rubricUnderscoreHits a literal underscore in a rubric clause
 *   twoLetterEnergyHits  `KE_\text{i}`, `(KE)`, `\text{KE}_\text{i}`,
 *                        `\mathrm{PE}`; not one in a subscript
 *   bareNumberHits       "(1{,}200)(27.57^2) = … J"
 *   pointClosingHits     a point in letters, and a closing with no tuple
 *   clozeNounHits        a blank before a noun, and `accept` without the noun
 *
 * Measured the same day on Physics 1: clozeNounHits 3, all true (1.2 twice,
 * 9.6); the other ten 0. They read Physics alone.
 */
import { existsSync, readFileSync } from 'node:fs';
import { gradeText } from '../../assets/js/lib/text/check-text.mjs';
import { mathSpans, shortcodes } from '../lib/content.mjs';
import { checkpointLines } from './chemistry-ch13b.mjs';
import { chainsOf, displayRows, printedArithmeticHits, quantitiesAgree, relationIn, valueOf } from './printed-arithmetic.mjs';

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const blank = (value) => value.replace(/[^\n]/g, ' ');

/* ---- data taken from an appendix ---------------------------------------------- */

const SCALE = { thousand: 1e3, million: 1e6, billion: 1e9 };
const CELL_NUMERAL = /(?<![\d.,])\d{1,3}(?:,\d{3})+(?:\.\d+)?|(?<![\d.,])\d+(?:\.\d+)?/g;
/** Every quantity an appendix page's tables print: in math, or bare in a cell under a header that gives its unit. */
export function appendixQuantities(page) {
  const found = mathSpans(String(page)).flatMap(({ tex }) => displayRows(tex).flatMap((row) => row.split('=').map((member) => valueOf(member)))).filter(Boolean);
  let units = null;
  for (const line of String(page).split('\n')) {
    if (!line.startsWith('|')) { units = null; continue; }
    const cells = line.split('|').slice(1, -1);
    if (!units) { units = cells.map((cell) => /\((?:(thousand|million|billion) )?([^()=]+)\)\s*$/.exec(cell.trim())); continue; }
    cells.forEach((cell, at) => {
      const unit = units[at];
      if (!unit || cell.includes('$')) return;
      for (const [numeral] of cell.matchAll(CELL_NUMERAL)) {
        const value = valueOf(`${numeral} \\times ${SCALE[unit[1]] ?? 1}\\ \\text{${unit[2]}}`);
        if (value) found.push(value);
      }
    });
  }
  return found;
}

const FROM_APPENDIX = /\b[Ff]rom (?:the [^.\[\]]{0,60}(?:in|of) )?\[(Appendix ([A-G]))[^\]]*\]\((\/[^)#]+?)\/?(?:#[^)]*)?\)/g;
const readPage = (link) => { const path = `content${link}.md`; return existsSync(path) ? readFileSync(path, 'utf8') : null; };
/** A number with a unit that stands for a datum: alone, or the one value of its chain ("m = 5.97 × 10²⁴ kg"). */
export function appendixDataHits(text, { read = readPage } = {}) {
  const src = String(text);
  return [...src.matchAll(FROM_APPENDIX)].flatMap((from) => {
    const page = read(from[3]);
    if (page === null) return [];
    const rest = src.slice(from.index);
    // Its own sentence, and the display that sentence runs on to.
    const paragraph = rest.split(/\n\s*\n/);
    const end = /[^\d\s]\.(?=\s|$)|[?!](?=\s|$)|\$\.(?=\s|$)/.exec(paragraph[0].slice(from[0].length));
    const sentence = end ? paragraph[0].slice(0, from[0].length + end.index + 1) : paragraph[0];
    const reach = !end && /^\s*\$\$/.test(paragraph[1] ?? '') ? rest.slice(0, rest.indexOf(paragraph[1]) + paragraph[1].length) : sentence;
    const printed = appendixQuantities(page);
    return mathSpans(reach).flatMap((span) => chainsOf(span.tex).flatMap(({ members }) => {
      const data = members.map((tex) => ({ tex: squash(tex), value: valueOf(tex) })).filter(({ value }) => value);
      if (data.length !== 1 || !/\\text|\\mathrm/.test(data[0].tex)) return [];
      if (printed.some((one) => quantitiesAgree(one, data[0].value))) return [];
      return [{ index: from.index + span.index, message: `"${data[0].tex}" is given as from ${from[1]}, and that appendix's page prints no such value — a learner who follows the link meets another number; take the appendix's` }];
    }));
  });
}

/* ---- the rows of a display ---------------------------------------------------- */

/** A row with no relation whose next row opens on + or − and has one: that row, read alone, is another equation. */
export function brokenRowHits(text) {
  return mathSpans(String(text), { maskCode: true }).filter(({ display }) => display).flatMap(({ tex, index }) => {
    const rows = displayRows(tex).map((row) => row.replace(/^(?:\s|&|\\q?quad(?![a-zA-Z])|\\[ ,;:!])+/, ''));
    return rows.slice(1).flatMap((row, at) => {
      if (!/^[+\-−]/.test(row) || relationIn(rows[at]) || !relationIn(row)) return [];
      return [{ index, message: `the row "${squash(row).slice(0, 80)}" goes on with the side of the equation that the row above it begins, and read alone it is another equation — keep a side whole in one row (\`gathered\` takes less width than \`aligned\`)` }];
    });
  });
}

/* ---- key terms ---------------------------------------------------------------- */

const SUBSCRIPTED = /(?:\\(?:vec|hat|overline|mathbf)\s*\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-zA-Z]+|[A-Za-z])_(?:\{(?:[^{}]|\{[^{}]*\})*\}|\\(?:text|mathrm)\s*\{[^{}]*\}|[A-Za-z0-9])/g;
const symbolsIn = (text) => mathSpans(text).flatMap(({ tex, index }) => [...tex.matchAll(SUBSCRIPTED)].filter(([symbol]) => !/^\\(?:text|sum|int|lim|log|prod)\b/.test(symbol)).map((m) => ({ symbol: m[0].replace(/_\{([^{}\\]|\\(?:text|mathrm)\s*\{[^{}]*\})\}$/, '_$1').replace(/\s+/g, ''), index: index + m.index })));
export function keyTermSymbolHits(text) {
  // A note speaks of the source's symbols, not the page's.
  const src = String(text).replace(/\*Source note:\*.*$/gm, blank);
  const start = /^## Key terms[ \t]*$/m.exec(src);
  if (!start) return [];
  const after = src.slice(start.index + 3).search(/^## /m);
  const end = after < 0 ? src.length : start.index + 3 + after;
  const elsewhere = new Set(symbolsIn(src.slice(0, start.index) + src.slice(end)).map(({ symbol }) => symbol));
  return symbolsIn(src.slice(start.index, end)).filter(({ symbol }) => !elsewhere.has(symbol))
    .map(({ symbol, index }) => ({ index: start.index + index, message: `the symbol $${symbol}$ of a key term stands nowhere else on the page — use the page's own symbol for the quantity` }));
}

/* ---- an earlier example --------------------------------------------------------- */

export function earlierExampleHits(text) {
  const src = String(text).replace(/<small>[\s\S]*?<\/small>/g, blank).replace(/^\*Source note:\*.*$/gm, blank);
  return src.split(/\n/).reduce(({ hits, at }, line) => {
    for (const sentence of line.matchAll(/[^\s](?:[^.?!]|[.?!](?![)”’"*]*\s))*(?:[.?!][)”’"*]*|$)/g)) {
      const said = /\ban earlier (?:example|problem)\b/i.exec(sentence[0]);
      if (said && !/\]\(|\bSection \d|\babove\b|\bthis section\b/.test(sentence[0])) hits.push({ index: at + sentence.index + said.index, message: `"${said[0]}" is named and placed nowhere in its sentence — name the example and link its section ("“Ice Hockey 1” in [Section 9.3 …](…)")` });
    }
    return { hits, at: at + line.length + 1 };
  }, { hits: [], at: 0 }).hits;
}

/* ---- a caption's parts ----------------------------------------------------------- */

/** A caption's own "(a) …", at the head of a sentence; "to solve (a)" is a part of the problem. */
const PANEL = /(?:^|[.:;]\s+|\n\s*)\(([a-f])\)(?=\s)/g;
/** "(a)", "panel (b)", "the first drawing", "Drawing A": the alt or the note tells the parts apart by letter. */
const LETTERED = /\([a-f]\)|\b(?:parts?|panels?|drawings?|figures?|graphs?|photographs?|pictures?|labeled|lettered|marked) “?[a-fA-F]\b/i;
export function captionPanelHits(text) {
  const src = String(text);
  return [...shortcodes(src, 'mediafigure')].flatMap((figure) => {
    const letters = [...new Set([...squash(figure.inner).matchAll(PANEL)].map((m) => m[1]))];
    if (letters.length < 2) return [];
    const note = /^\s*(\*Source note:\*[^\n]*)?/.exec(src.slice(figure.end))[1] ?? '';
    if (LETTERED.test(`${figure.params.alt ?? ''} ${figure.params.longdesc ?? ''} ${note}`)) return [];
    return [{ index: figure.openIndex ?? figure.index, message: `the caption cites its parts (${letters.join('), (')}), and neither the alt nor a Source note under the figure uses a letter — name the parts in the alt, or say in a note which drawing is which ("the caption's parts (a) to (c) are the three drawings, from top to bottom")` }];
  });
}

/* ---- the typing line -------------------------------------------------------------- */

const TYPING_LINE = /^\*To enter a vector, type it with the unit vectors\b/m;
export function typingLineFooterHits(text) {
  const line = TYPING_LINE.exec(String(text));
  const footer = /<small>[\s\S]*<\/small>/.exec(String(text));
  if (!line || !footer || /\btype a vector\b/.test(footer[0])) return [];
  return [{ index: footer.index, message: 'the page carries the line on how to type a vector, and its footer does not list it — write ", and a line on how to type a vector above the first item that asks for one"' }];
}

/* ---- a rubric clause, a symbol, a bare number ------------------------------------- */

export function rubricUnderscoreHits(text) {
  return checkpointLines(text).flatMap(({ line, index }) => {
    const said = String(line).replace(/\$[^$]*\$/g, ' ');
    return /(?<!_)_(?!_)/.test(said) ? [{ index, message: `checkpoint "${squash(line).slice(0, 90)}" prints a literal underscore — write the subscript as math, or in the model answer's words` }] : [];
  });
}

/** `_{…}` and `_\text{…}` blanked, a brace inside a brace counted: what is left stands outside every subscript. */
function withoutSubscripts(tex) {
  let out = tex;
  for (const { 0: opener, index } of tex.matchAll(/_\s*(?:\\[A-Za-z]+\s*)?\{/g)) {
    let end = index + opener.length;
    for (let depth = 1; end < tex.length && depth > 0; end += 1) {
      if (tex[end - 1] === '\\') continue;
      if (tex[end] === '{') depth += 1;
      if (tex[end] === '}') depth -= 1;
    }
    out = out.slice(0, index) + blank(tex.slice(index, end)) + out.slice(end);
  }
  return out;
}

/** Not read: one in a subscript (`E_\text{KE}`, `v_\text{PE}`), and one in the braces of another command (`\overline{PE}`, a segment). */
export function twoLetterEnergyHits(text) {
  return mathSpans(String(text), { maskCode: true }).flatMap(({ tex, index }) => [
    ...[...withoutSubscripts(tex).matchAll(/(?<![A-Za-z\\{])[KP]E(?![A-Za-z}])/g)].map((m) => ({ index: index + m.index, message: `$${m[0]}$ is two letters multiplied — the book writes a kinetic energy $K$ and a potential energy $U$` })),
    ...[...withoutSubscripts(tex).matchAll(/\\(?:text|mathrm)\s*\{\s*[KP]E\s*\}/g)].map((m) => ({ index: index + m.index, message: `$${m[0]}$ — the book writes a kinetic energy $K$ and a potential energy $U$, also where the source prints KE or PE` })),
  ]);
}

/** `\frac{1}{2}(1{,}200)(27.57^2) = 4.6 \times 10^{5}\ \text{J}`: a member of bare numbers against a result with a unit. */
export function bareNumberHits(text) {
  return mathSpans(String(text), { maskCode: true }).flatMap(({ tex, index }) => chainsOf(tex).flatMap(({ members }) => members.flatMap((member, at) => {
    const grouped = /\)\s*\(\d{1,3}(?:\{,\}\d{3})+(?:\.\d+)?\)|\}\s*\(\d{1,3}(?:\{,\}\d{3})+(?:\.\d+)?\)|\(\d{1,3}(?:\{,\}\d{3})+(?:\.\d+)?\)\s*[(\d]/.exec(member);
    if (!grouped || /\\(?:text|mathrm)\b/.test(member) || !members.slice(at + 1).some((later) => /[\d}]\s*(?:\\[ ,]|~)\s*\\(?:text|mathrm)\b/.test(later))) return [];
    return [{ index, message: `"${squash(member).slice(0, 80)}" gives its numbers no units, and its result has one — write each number with its unit` }];
  })));
}

/* ---- a point in letters ------------------------------------------------------------ */

export function pointClosingHits(items) {
  return items.flatMap((item) => {
    const key = item.kind === 'fillin' ? String(item.params?.answer ?? '') : '';
    if (!/^\s*\([^,]*,[^,]*(?:,[^,]*)?\)\s*$/.test(key) || !/[a-zA-Z]/.test(key.replace(/\\(?:d?frac|sqrt|infty|circ|pi|text|times)(?![a-zA-Z])/g, ''))) return [];
    const closing = squash(item.params.question).split(/(?<=[.?!][)”’"]?)\s+/).filter((sentence) => /^\(?Enter\b/.test(sentence)).at(-1) ?? '';
    return /\$[^$]*\([^$()]*,[^$]*\)[^$]*\$/.test(closing) || /\bfirst\b/.test(closing) ? [] : [{ index: item.index, message: `fillin: the key ${item.params.answer} is a point in letters, and the closing neither names a tuple nor says which coordinate comes first — "Enter the center of mass as a point $(x_\\text{CM}, y_\\text{CM})$ …"` }];
  });
}

/* ---- a blank and the noun after it ---------------------------------------------------- */

const NO_NOUN = /^(?:of|in|on|at|to|for|from|by|with|and|or|is|are|was|were|be|been|as|than|that|which|when|if|the|a|an|its|it|has|have|had|does|do|can|will|between|because|while|but|only|not|per|times|into|over|along|exerted|equal|once|twice|[a-z]+(?:ing|ly|ed)|done|occurs?)$/i;
export function clozeNounHits(items) {
  return items.flatMap((item) => {
    if (item.kind !== 'textin' || item.params?.form) return [];
    const { question = '', answer = '', accept = '' } = item.params;
    const after = /_{3,}\s+([A-Za-z][A-Za-z-]*)/.exec(question)?.[1];
    if (!after || NO_NOUN.test(after) || (question.match(/_{3,}/g) ?? []).length > 1) return [];
    const phrase = `${answer} ${after}`;
    const { status } = gradeText(phrase, answer, { accept, question });
    return status === 'correct' ? [] : [{ index: item.index, message: `textin: the blank stands before "${after}", and "${phrase}" grades \`${status}\` — add it to \`accept\`` }];
  });
}

export function physicsCh09Hits(text, items) {
  return [
    ...printedArithmeticHits(text), ...appendixDataHits(text), ...brokenRowHits(text), ...keyTermSymbolHits(text), ...earlierExampleHits(text), ...captionPanelHits(text),
    ...typingLineFooterHits(text), ...rubricUnderscoreHits(text), ...twoLetterEnergyHits(text), ...bareNumberHits(text), ...pointClosingHits(items), ...clozeNounHits(items),
  ];
}
