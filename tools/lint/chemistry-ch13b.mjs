/**
 * Chemistry lints the readings of Sections 13.3 and 13.4 asked for
 * (November 29, 2026). The same shape as chemistry-ch13.mjs: each is a
 * function of one page's text and its items (`kind`, `params`, `inner`,
 * `index`), returning `[{ index, message }]`. `CH13B_LINTS` names each;
 * `CH13B_LINTS_ON` lists the ones lints-leaks.mjs runs on a Chemistry page.
 * A lint named in `CH13B_LINTS` and not in `CH13B_LINTS_ON` is measured and
 * awaits its sweep (or, for rubric-overlap, Derek's ruling).
 *
 * A rubric checkpoint (a line under `===CHECKS===`) is a checkbox label set
 * as plain text — no `$` math (lints.mjs) — so lint 1 does not read it, and
 * lints 2–4 read nothing else.
 */
import { blankPreservingOffsets, mathSpans } from '../lib/content.mjs';

const blankRange = (s, from, to) => s.slice(0, from) + blankPreservingOffsets(s.slice(from, to)) + s.slice(to);
const CHECKS_BLOCK = /^[ \t]*===CHECKS===[ \t]*\n([\s\S]*?)(?=^[ \t]*\{\{<\s*\/selfcheck\s*>\}\})/gm;

/** Every rubric checkpoint of the page: `{ index, line, group }`, `group` the offset of its `===CHECKS===` line. */
export function checkpointLines(text) {
  const src = String(text);
  const lines = [];
  for (const block of src.matchAll(CHECKS_BLOCK)) {
    let at = block.index + block[0].length - block[1].length;
    for (const raw of block[1].split('\n')) {
      const line = raw.trim();
      if (line) lines.push({ index: at + raw.indexOf(line), line, group: block.index });
      at += raw.length + 1;
    }
  }
  return lines;
}

/*
 * 1. A coefficient or a sign is inside the math of its variable (13.4's
 * drafts wrote "2$x$" and "−2*x*" three times on one page): a digit or a
 * sign (+, −, or a hyphen-minus after a space, "(", "[", or "=") directly
 * before an inline `$x$` (one letter, a subscript allowed) or an italic
 * `*x*` is written `$2x$`, `$-2x$`. Read: body prose, every item's stem,
 * hint, and model answer. Not read: the front matter, code, the footer, and
 * rubric checkpoints (plain text: "2x" is their form). Not caught: a
 * hyphen of a compound word ("base-$e$", "$x$-$y$", "a 3.20-*M* solution")
 * and the italic units *M* and *m* after a number ("0.250 *M*").
 */
const VARIABLE_TEX = /^[A-Za-z](?:_(?:\{[^{}]*\}|[A-Za-z0-9]))?$/;
const SIGN_BEFORE = /(?:\d|[+−]|(?:^|(?<=[\s(=[]))-)$/;
const ITALIC_VARIABLE = /(\d|[+−]|(?:^|(?<=[\s(=[]))-)\*(?!\*)([A-LN-Za-ln-z])\*(?!\*)/g;
const readableText = (text) => {
  let out = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  out = out.replace(/`[^`\n]*`/g, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  return out.replace(CHECKS_BLOCK, blankPreservingOffsets);
};
export function signOutsideVariableMath(text) {
  const src = readableText(text);
  const hits = [];
  const spans = mathSpans(src, { allowNewlines: true });
  for (const span of spans) {
    if (span.display || !VARIABLE_TEX.test(span.tex.trim())) continue;
    const sign = SIGN_BEFORE.exec(src.slice(Math.max(0, span.index - 2), span.index));
    if (!sign) continue;
    const mark = sign[0].slice(-1);
    const digit = /\d/.test(mark);
    const coefficient = digit ? /[\d.]*\d$/.exec(src.slice(0, span.index))[0] : mark === '+' ? '+' : '-';
    const at = span.index - (digit ? coefficient.length : 1);
    hits.push({ index: at, message: `"${src.slice(at, span.index + span.length)}" sets the ${digit ? 'coefficient' : 'sign'} outside the math of its variable — write \`$${coefficient}${span.tex.trim()}$\` (one span; a minus is "-" inside math)` });
  }
  let blanked = src;
  for (const span of spans) blanked = blankRange(blanked, span.index, span.index + span.length);
  for (const m of blanked.matchAll(ITALIC_VARIABLE)) {
    const digit = /\d/.test(m[1]);
    const coefficient = digit ? /[\d.]*\d$/.exec(blanked.slice(0, m.index + 1))[0] : m[1] === '+' ? '+' : '-';
    const at = m.index + 1 - (digit ? coefficient.length : 1);
    hits.push({ index: at, message: `"${src.slice(at, m.index + m[0].length)}" sets a ${/\d/.test(m[1]) ? 'coefficient' : 'sign'} before an italic variable in prose — a term of an expression is math: \`$${coefficient}${m[2]}$\`` });
  }
  return hits.sort((a, b) => a.index - b.index);
}

/*
 * 2. A rubric clause ends before its point (13.4: "the three make
 * [C]²/([A][B]²) equal to"): a checkpoint whose last word, closing
 * punctuation aside, is one of the words a clause cannot end on, in lower
 * case (a capital "A" is a species: "an excess of A").
 */
const DANGLING = new Set(['to', 'of', 'the', 'a', 'an', 'than', 'that', 'is', 'are', 'for', 'with', 'and', 'or']);
export function danglingCheckpoint(text) {
  return checkpointLines(text).flatMap(({ index, line }) => {
    // Case kept: "an excess of A" ends on the species A, not the article.
    const last = /([\p{L}]+)[\s.,;:]*$/u.exec(line)?.[1];
    return last && DANGLING.has(last) ? [{ index, message: `checkpoint "${line}" ends on "${last}" — a clause ends on its point: copy the run of the model answer's words through the thing it names` }] : [];
  });
}

/*
 * 3. A rubric checkpoint's parentheses and brackets balance (13.3 had a
 * stray ")"): each "(" and "[" closed, in order, on the same line.
 */
const CLOSERS = { ')': '(', ']': '[' };
export function unbalancedCheckpoint(text) {
  return checkpointLines(text).flatMap(({ index, line }) => {
    const stack = [];
    let bad = null;
    for (const ch of line) {
      if (ch === '(' || ch === '[') stack.push(ch);
      else if (CLOSERS[ch]) { if (stack.pop() !== CLOSERS[ch]) { bad = `a stray "${ch}"`; break; } }
    }
    if (!bad && stack.length) bad = `an unclosed "${stack.at(-1)}"`;
    return bad ? [{ index, message: `checkpoint "${line}" has ${bad} — copy the clause with its parentheses and brackets whole, or end it before them` }] : [];
  });
}

/*
 * 4. Two checkpoints of one self-check overlap: they share a run of four or
 * more consecutive words, and are not parallel (parallel: the same number
 * of words, differing in at most two places — "the change for SO₂ is 2x" /
 * "the change for SO₃ is −2x"). OFF: measured on the book (see the report).
 */
const wordsOf = (line) => line.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const RUN = 4;
export function overlappingCheckpoints(text) {
  const groups = new Map();
  for (const entry of checkpointLines(text)) groups.set(entry.group, [...(groups.get(entry.group) ?? []), entry]);
  const hits = [];
  for (const lines of groups.values()) {
    for (let i = 0; i < lines.length; i += 1) {
      for (let j = i + 1; j < lines.length; j += 1) {
        const a = wordsOf(lines[i].line), b = wordsOf(lines[j].line);
        if (a.length === b.length && a.filter((w, k) => w !== b[k]).length <= 2) continue;
        const grams = new Set(a.slice(0, a.length - RUN + 1).map((_, k) => a.slice(k, k + RUN).join(' ')));
        const shared = b.slice(0, Math.max(0, b.length - RUN + 1)).map((_, k) => b.slice(k, k + RUN).join(' ')).find((g) => grams.has(g));
        if (shared) hits.push({ index: lines[j].index, message: `checkpoints "${lines[i].line}" and "${lines[j].line}" share the words "${shared}" — each clause checks its own point; copy the run that is the second one's point alone` });
      }
    }
  }
  return hits;
}

/*
 * 5. A Source note between a lead-in and what it introduces (13.3's Haber
 * note stood between "…:" and its bulleted list): a paragraph opening
 * `*Source note:*` whose previous non-blank block ends with ":" and whose
 * next non-blank block is a list item, a table row, or a `$$` display. The
 * note goes after the list, table, or display.
 */
export function sourceNoteSplitsLeadIn(text) {
  const src = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  const blocks = [];
  const re = /(?:^|\n)((?:[ \t]*\S[^\n]*(?:\n|$))+)/g;
  for (const m of src.matchAll(re)) blocks.push({ index: m.index + m[0].length - m[1].length, body: m[1].trim() });
  const hits = [];
  for (let i = 1; i < blocks.length - 1; i += 1) {
    if (!/^\*Source note:\*/.test(blocks[i].body)) continue;
    if (!blocks[i - 1].body.endsWith(':')) continue;
    if (!/^(?:[-*+]\s|\d+[.)]\s|\||\$\$)/.test(blocks[i + 1].body)) continue;
    hits.push({ index: blocks[i].index, message: `a Source note stands between the lead-in "…${blocks[i - 1].body.slice(-40)}" and the ${/^\|/.test(blocks[i + 1].body) ? 'table' : /^\$\$/.test(blocks[i + 1].body) ? 'display' : 'list'} it introduces — move the note after the ${/^\|/.test(blocks[i + 1].body) ? 'table' : /^\$\$/.test(blocks[i + 1].body) ? 'display' : 'list'}` });
  }
  return hits;
}

export const CH13B_LINTS = Object.freeze({
  'sign-outside-variable-math': signOutsideVariableMath,
  'dangling-checkpoint': danglingCheckpoint,
  'unbalanced-checkpoint': unbalancedCheckpoint,
  'overlapping-checkpoints': overlappingCheckpoints,
  'source-note-splits-lead-in': sourceNoteSplitsLeadIn,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured November 29,
 * 2026 on the whole book: sign-outside-variable-math, dangling-checkpoint,
 * unbalanced-checkpoint, and source-note-splits-lead-in silent (13.3's and
 * 13.4's drafts already corrected), so on. overlapping-checkpoints is off:
 * 66 pairs, most of them parallel clauses differing in three or more words
 * ("the starting materials consist of four green spheres…" / "the products
 * consist of four green spheres…"), awaiting Derek's ruling.
 */
export const CH13B_LINTS_ON = Object.freeze(['sign-outside-variable-math', 'dangling-checkpoint', 'unbalanced-checkpoint', 'source-note-splits-lead-in']);
