/**
 * Twelve forms a Physics page is held to: eleven proposed at the end of block 1
 * (docs/history/physics.md, "Lints proposed, not written") and written on
 * December 28, 2026, and `vectorFormHits` a day later. Each holds a rule of docs/subjects/physics.md:
 *
 *   orderOfMagnitudeHits   a key `10^{n}`: its form, its closing, and, where
 *                          the stem asks for an estimate, the words "order of
 *                          magnitude", without which the grader cannot ask
 *                          for the rounding (December 29, 2026)
 *   dimensionClosingHits   a key in powers of L, M, T: its closing. An item
 *                          is known by its question, which says "dimension"
 *                          outside "in terms of"; a length L is not read
 *   dimensionLineHits      the line on how a dimension is typed: once, word
 *                          for word, directly above the first such item
 *   oneFigureHits          a one-figure key whose question says "uncertainty"
 *   drawnLengthHits        a three-figure length measured on a drawing. An
 *                          angle is not read, nor how many vectors are drawn
 *   exactZeroHits          a scalar key of zero under no `whole-number`
 *   vectorUnitHits         a unit after a unit vector inside a stem's math; one
 *                          directly after a number is `stemValueUnit`'s
 *                          (lints-leaks.mjs), and a coefficient's own unit,
 *                          `(5\ \text{N/m})y\hat{\mathbf{i}}`, stays
 *   vectorLastDigitHits    `last-digit:1` or more on a key in angle brackets
 *   vectorFormHits         a key in angle brackets, every component a plain
 *                          number, with no form: a sum left undone is graded
 *                          correct. A zero vector and a unit vector carry none
 *   altGlyphHits           an arrowed or a hatted letter in a `mediafigure`'s
 *                          alt or longdesc; a word's own accent (hôtel) passes
 *   bracketedProductHits   a product in brackets, unbraced, in a stem's inline
 *                          math. Bars, |A × B|, are not read, and `\left(…\right)`
 *                          needs no braces: a line never breaks inside it
 *   checkPageHits          a Knowledge Check's footer with a clause on
 *                          figures, or a link to an appendix on the page
 *
 * Measured the same day on Physics 1: bracketedProductHits 1, the Chapter 2
 * Review's volume of a parallelepiped, now braced; the other ten 0. On December
 * 29, 2026 vectorFormHits had 6, each now under `decimal`. They read
 * Physics alone: the rules are its playbook's.
 */
import { mathSpans, shortcodes } from '../lib/content.mjs';
import { isKnowledgeCheckPage } from '../lib/practice-index.mjs';

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const nameOf = (item) => `${item.kind} (${squash(item.params?.question).slice(0, 40)}…)`;
const keyOf = (item) => (item.kind === 'fillin' ? squash(item.params?.answer) : '');
const formOf = (item) => squash(item.params?.answerForm);
const closingOf = (item) => squash(item.params?.question).split(/(?<=[.?!][)”’"]?)\s+/).at(-1);
/** The inline math of an item's question. */
const stemMath = (item) => mathSpans(String(item.params?.question ?? ''), { allowNewlines: true }).filter(({ display }) => !display);

/* ---- an order of magnitude ------------------------------------------------- */

/**
 * The grader's own pattern (`ORDER_OF_MAGNITUDE_ASK`, check-answer.mjs): only
 * where the question matches it is a right estimate left unrounded told to
 * round. It is not exported there, so this is a copy, and a test holds the two
 * equal.
 */
export const ORDER_OF_MAGNITUDE_ASK = /\borders? of magnitude\b/i;
/**
 * Does the stem ask for an estimate? Settled on Physics 1's 18 keys of a bare
 * power: "Estimate the diameter", "…, estimate its distance", "Approximately
 * how many", "Roughly how many", "Calculate the approximate number". An
 * estimate that is a datum ("an estimate of the maximum number", "there are
 * roughly $10^{24}$ molecules", "is about $10^{18}$ kg/m³") asks for none: 1.3's
 * density of nuclear matter is an exact conversion.
 */
const ASKS_ESTIMATE = /(?:^|[.?!:;,)]\s+|\b(?:and|then|to|you|or)\s+)estimate\b|\b(?:approximately|roughly|about)\s+(?:how|what)\b|\b(?:calculate|compute|find|determine|give|what (?:is|are|was|were))\s+(?:the|an?)\s+(?:approximate|rough)\b/i;

export function orderOfMagnitudeHits(items) {
  return items.filter((item) => /^10\^(?:\{[+\-−]?\d+\}|\d)$/.test(keyOf(item))).flatMap((item) => {
    const hits = [];
    if (formOf(item) !== 'sig-figs:1 last-digit:0') hits.push({ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is a power of ten alone, and its form is "${formOf(item)}" — write \`answerForm="sig-figs:1 last-digit:0"\`` });
    if (!/\bas a power of ten\.$/.test(closingOf(item))) hits.push({ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is a power of ten alone, and the closing does not end "as a power of ten." — "…, and enter the number as a power of ten.", or "Enter the distance in meters, as a power of ten."` });
    const question = squash(item.params.question);
    if (ASKS_ESTIMATE.test(question) && !ORDER_OF_MAGNITUDE_ASK.test(question)) hits.push({ index: item.index, message: `${nameOf(item)}: the stem asks for an estimate, the key ${keyOf(item)} is its order of magnitude, and the question never says "order of magnitude", so a right estimate left unrounded is told only that it is wrong — close "Enter the order of magnitude of the diameter in meters, as a power of ten.", or, for a pure number, "Round each quantity to its order of magnitude first, then enter the number as a power of ten."` });
    return hits;
  });
}

/* ---- a dimension ------------------------------------------------------------ */

export const DIMENSION_TYPING_LINE = '*To enter a dimension, type capital letters with their powers, as in ML^-3 or M/L^3. A dimensionless quantity has dimension 1.*';
const isDimensionItem = (item) => /^(?:[LMT](?:\^(?:\{[+\-−]?\d+\}|\d))?\s*)+$/.test(keyOf(item))
  && /\bdimensions?\b/i.test(item.params.question ?? '') && !/\bin terms of\b/.test(closingOf(item));

export function dimensionClosingHits(items) {
  return items.filter((item) => isDimensionItem(item) && !/^Enter the dimension of .+ as a product of powers of L, M, and T\.$/.test(closingOf(item)))
    .map((item) => ({ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is a dimension, and the closing is another — write "Enter the dimension of $v$ as a product of powers of L, M, and T.", with nothing after it` }));
}

export function dimensionLineHits(text, items) {
  const src = String(text);
  const lines = [...src.matchAll(/^\*To enter a dimension\b[^\n]*$/gm)].map((line) => ({ index: line.index, said: line[0].trimEnd() }));
  const first = items.find(isDimensionItem);
  if (!first) return lines.map(({ index }) => ({ index, message: 'the line on how a dimension is typed stands on a page that asks for no dimension — take it out' }));
  const misworded = lines.filter(({ said }) => said !== DIMENSION_TYPING_LINE);
  if (misworded.length) return misworded.map(({ index }) => ({ index, message: `the line on how a dimension is typed is, word for word: ${DIMENSION_TYPING_LINE}` }));
  const above = src.slice(0, first.index).trimEnd();
  return [
    ...(above.endsWith(DIMENSION_TYPING_LINE) ? [] : [{ index: first.index, message: `the page's first item that asks for a dimension has no typing line directly above it: ${DIMENSION_TYPING_LINE}` }]),
    ...lines.filter(({ index, said }) => index + said.length !== above.length).map(({ index }) => ({ index, message: 'the line on how a dimension is typed stands once, directly above the first item that asks for one' })),
  ];
}

/* ---- the form of a key --------------------------------------------------------- */

export function oneFigureHits(items) {
  return items.filter((item) => item.kind === 'fillin' && /(?:^| )sig-figs:1(?: |$)/.test(formOf(item)) && /\buncertaint(?:y|ies)\b/i.test(item.params.question ?? '')
    && !/\bto one significant figure\b/.test(item.params.question))
    .map((item) => ({ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is an uncertainty of one figure, and the question does not say so — end the closing ", to one significant figure."` }));
}

const isAngle = (item) => /\\circ|°/.test(item.params.answerDisplay ?? '') || /\bin degrees\b|\bangle\b/.test(closingOf(item));
export function drawnLengthHits(items) {
  return items.filter((item) => item.kind === 'fillin' && /(?:^| )drawn(?: |$)/.test(formOf(item)) && /(?:^| )sig-figs:3(?: |$)/.test(formOf(item)) && !isAngle(item) && !/(?:^| )last-digit:2(?: |$)/.test(formOf(item)))
    .map((item) => ({ index: item.index, message: `${nameOf(item)}: a length of three figures measured on a drawing has the form "${formOf(item)}" — write \`answerForm="sig-figs:3 last-digit:2 drawn"\`, since careful drawings miss it by two in the last place` }));
}

export function exactZeroHits(items) {
  return items.filter((item) => /^[+\-−]?0+(?:\.0*)?$/.test(keyOf(item)) && !/(?:^| )whole-number(?: |$)/.test(formOf(item)))
    .map((item) => ({ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is an exact zero, which is a count — write \`answer="0"\` and \`answerForm="whole-number"\`` }));
}

/** Is the key a vector, written in angle brackets? */
const isVectorKey = (item) => /^(?:\\left\s*)?\\langle\b/.test(keyOf(item));
const PLAIN_COMPONENT = /^([+\-−]?(?:\d+(?:\.\d+)?|\.\d+))(?:\s*\\times\s*10\^(?:\{([+\-−]?\d+)\}|(\d)))?$/;
/** The components of a vector key as numbers; null where one of them is no plain number (a letter, a fraction, a radical). */
export function plainComponents(key) {
  const inside = /^(?:\\left\s*)?\\langle\b\s*(.*?)\s*(?:\\right\s*)?\\rangle$/.exec(squash(key))?.[1];
  if (inside === undefined) return null;
  const read = inside.replace(/\{,\}/g, '').split(',').map((one) => PLAIN_COMPONENT.exec(one.trim()));
  return read.every(Boolean) ? read.map(([, number, power, digit]) => Number(`${number}e${power ?? digit ?? 0}`.replace(/−/g, '-'))) : null;
}

/**
 * A vector of plain numbers carries a form. With none,
 * `\langle -3-1,-2-4\rangle` is graded correct against `\langle -4,-6\rangle`
 * (2.3, December 29, 2026). A zero vector and a unit vector carry none
 * (physics.md, the `zero-vector` and `unit-vector` rows). A unit vector is known
 * by its magnitude, 1, or, where its components are rounded, by the closing
 * "Enter the unit vector …".
 */
export function vectorFormHits(items) {
  return items.filter((item) => isVectorKey(item) && !formOf(item)).flatMap((item) => {
    const components = plainComponents(keyOf(item));
    if (!components || components.every((one) => one === 0)) return [];
    if (Math.abs(Math.hypot(...components) - 1) < 1e-9 || /^Enter the unit vector\b/.test(closingOf(item))) return [];
    return [{ index: item.index, message: `${nameOf(item)}: the key ${keyOf(item)} is a vector of plain numbers with no \`answerForm\`, so a sum left undone in a component is graded correct — write \`answerForm="decimal"\` where the stem's own numbers give the components exactly, or \`answerForm="sig-figs:N last-digit:0"\` where they are measured, N the figures of the key (docs/subjects/physics.md, "Answer shapes", the \`vector\` row)` }];
  });
}

export function vectorLastDigitHits(items) {
  return items.filter((item) => isVectorKey(item) && /(?:^| )last-digit:[1-9]/.test(formOf(item)))
    .map((item) => ({ index: item.index, message: `${nameOf(item)}: "${/last-digit:\d+/.exec(formOf(item))[0]}" on a vector loosens every component — write \`last-digit:0\`, with the other rounding of a tie in \`accept\` as the whole vector, or one fillin per component where one of them needs the allowance` }));
}

/* ---- a stem's math ------------------------------------------------------------- */

/** `\hat{\mathbf{i}}`, the brackets that close after it, a space, and a unit: words of one to three letters, so that `\text{-component}` is none. */
const UNIT_AFTER_HAT = /\\hat\s*\{(?:[^{}]|\{[^{}]*\})*\}(?:_(?:\w|\{[^{}]*\}))?(?:\s|\\right(?![A-Za-z])|[)\]}])*(?:\\[ ,;:]|~|\s)*\\(?:text|mathrm)\s*\{(?!\s*(?:and|or|of|for|to|in|is|if|at|are|the)\b)(\s*[A-Za-zµΩ]{1,3}(?:\s*[·/ ]\s*[A-Za-zµΩ]{1,3})*\s*)\}/;
export function vectorUnitHits(items) {
  return items.flatMap((item) => stemMath(item).flatMap(({ tex }) => {
    const unit = UNIT_AFTER_HAT.exec(tex);
    return unit ? [{ index: item.index, message: `${nameOf(item)}: the stem's math \`${squash(tex).slice(0, 80)}\` holds the unit of its vector, "${unit[1].trim()}" — close the math before the unit: \`$\\vec{\\mathbf{F}}_1 = 18\\hat{\\mathbf{i}}$ N\`` }] : [];
  }));
}

/** Each outermost `(…)` or `[…]` that no brace holds and that has a `\times` or a `\cdot` a line can break at. */
export function unbracedProducts(tex) {
  const src = String(tex);
  const open = [];
  const found = new Map();
  for (const token of src.matchAll(/\\(?:left|right)(?![A-Za-z])\s*(?:\\[A-Za-z]+|\\?[^\s])|\\(?:times|cdot)(?![A-Za-z])|\\[A-Za-z]+|\\.|[{}()[\]]/gs)) {
    const [said] = token;
    if (said === '{' || /^\\left(?![A-Za-z])/.test(said)) open.push({ held: true });
    else if (said === '}' || /^\\right(?![A-Za-z])/.test(said)) { while (open.length && !open.pop().held); }
    else if (said === '(' || said === '[') open.push({ held: false, index: token.index });
    else if (said === ')' || said === ']') {
      if (!open.length || open.at(-1).held) continue;
      const { index } = open.pop();
      if (found.has(index)) found.set(index, src.slice(index, token.index + 1));
    } else if (/^\\(?:times|cdot)$/.test(said) && open.length && !open.some(({ held }) => held)) {
      if (!found.has(open[0].index)) found.set(open[0].index, src.slice(open[0].index));
    }
  }
  return [...found.values()];
}
export function bracketedProductHits(items) {
  return items.flatMap((item) => stemMath(item).flatMap(({ tex }) => unbracedProducts(tex).map((product) => (
    { index: item.index, message: `${nameOf(item)}: the bracketed product \`${squash(product).slice(0, 80)}\` can break at the end of a line — set braces round the bracket: \`\${(\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{F}})} \\cdot \\vec{\\mathbf{D}}$\`` }
  ))));
}

/* ---- an alt --------------------------------------------------------------------- */

/** Read in decomposed form, so that î is i and its hat: an arrow over any letter, a hat over a letter that stands alone. */
const ACCENTED = /\p{L}[\u20D0\u20D1\u20D6\u20D7\u20E1]|(?<!\p{L})\p{L}\u0302(?!\p{L})/u;
export function altGlyphHits(text) {
  return [...shortcodes(String(text), 'mediafigure')].flatMap((figure) => ['alt', 'longdesc'].flatMap((param) => {
    const glyph = ACCENTED.exec(String(figure.params[param] ?? '').normalize('NFD'));
    return glyph ? [{ index: figure.index, message: `the ${param} prints "${glyph[0].normalize('NFC')}", which a screen reader takes for another letter — write an arrowed letter as "vector A" and a hat in words, "i hat"` }] : [];
  }));
}

/* ---- a Knowledge Check ------------------------------------------------------------- */

/** How each clause of physics.md, "The figures of a measured key", begins; the whole ones are verify-source-keys.mjs's `FIGURES_CLAUSE` and `DRAWN_CLAUSE`. */
const CLAUSES = /\banswers are given to the significant figures\b|\banswers to the exercises that call for a graphical method\b|\bdiffer in their last digits\b/;
export function checkPageHits(text, filename = '') {
  if (!isKnowledgeCheckPage(filename)) return [];
  const src = String(text);
  return [
    ...[...src.matchAll(/<small>[\s\S]*?<\/small>/g)].flatMap((footer) => {
      const clause = CLAUSES.exec(footer[0]);
      return clause ? [{ index: footer.index + clause.index, message: `the footer of a Knowledge Check says "${clause[0]}" — every key of a check is the source's print, so take the clause out` }] : [];
    }),
    ...[...src.matchAll(/\]\(([^)\s]*\/appendices(?:\/[^)\s]*)?)\)/g)].map((link) => ({ index: link.index, message: `a Knowledge Check links an appendix, ${link[1]} — no item of a check needs one: put the value in the question, or use another example` })),
  ];
}

export function physicsFormHits(text, items, filename = '') {
  return [
    ...orderOfMagnitudeHits(items), ...dimensionClosingHits(items), ...dimensionLineHits(text, items), ...oneFigureHits(items), ...drawnLengthHits(items), ...exactZeroHits(items),
    ...vectorUnitHits(items), ...vectorLastDigitHits(items), ...vectorFormHits(items), ...altGlyphHits(text), ...bracketedProductHits(items), ...checkPageHits(text, filename),
  ];
}
