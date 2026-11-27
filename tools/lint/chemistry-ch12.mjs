/**
 * Chemistry lints the readings of Sections 12.3–12.4 asked for (November 27,
 * 2026). Each is a function of one page's text and its items (`kind`,
 * `params`, `inner`, `index`, as lints-leaks.mjs collects them) returning
 * `[{ index, message }]`. `CH12_LINTS` names each; `CH12_LINTS_ON` lists the
 * ones lints-leaks.mjs runs — a lint stays off, written and tested, while it
 * has hits on the book (tools/lint/measure-ch12.mjs prints them).
 */
import { directlyAboveLeak } from './lints-leaks.mjs';

/** The closing sentence: from the last "Enter " to the end. */
const closingOf = (question) => {
  const text = String(question ?? '').trim();
  const at = text.lastIndexOf('Enter ');
  return at < 0 ? '' : text.slice(at);
};
const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;

/*
 * 1. An order's closing is one of three sentences (12.3, 12.4; the gate reads
 * the species after "with respect to", playbook row `rate-law`): "Enter the
 * order with respect to <species>.", "Enter the overall order of the
 * reaction as a number.", "Enter the order of the reaction as a number."
 */
const ORDER_CLOSINGS = [/^Enter the order with respect to \S[^.]*\.$/, /^Enter the overall order of the reaction as a number\.$/, /^Enter the order of the reaction as a number\.$/];
export function orderClosings(text, items) {
  return items.filter((item) => item.kind === 'fillin' && /\bwhole-number\b/.test(item.params.answerForm ?? ''))
    .map((item) => ({ item, closing: closingOf(item.params.question) }))
    .filter(({ closing }) => /^Enter the (?:overall )?order\b/.test(closing) && !ORDER_CLOSINGS.some((form) => form.test(closing)))
    .map(({ item, closing }) => ({ index: item.index, message: `${labelOf(item)}: the order's closing ${JSON.stringify(closing)} is none of the three — "Enter the order with respect to <species>.", "Enter the overall order of the reaction as a number.", "Enter the order of the reaction as a number."` }));
}

/*
 * 2. A reaction in a stem is `$\ce{…}$`, never an arrow set by hand (playbook
 * "Stems"). A word equation is not a reaction's formulas: `$\text{glucose}
 * \longrightarrow \text{ethanol} + \text{carbon dioxide}$` (1.2) sets words
 * on both sides, and stays.
 */
const HAND_ARROW = /\\(?:longrightarrow|rightarrow|to)(?![A-Za-z])/;
const HAND_ARROW_ALL = new RegExp(HAND_ARROW.source, 'g');
const wordEquation = (span) => {
  const words = [...span.matchAll(/\\(?:text|mathrm)\s*\{([^{}]*)\}/g)].map((match) => match[1].trim());
  const rest = span.replace(/\\(?:text|mathrm)\s*\{[^{}]*\}/g, ' ').replace(HAND_ARROW_ALL, ' ').replace(/\\[,;: ]|\\quad/g, ' ');
  return words.length > 0 && words.every((word) => /^[a-z][a-z ]{2,}$/.test(word)) && !/[A-Za-z0-9]/.test(rest);
};
export function handArrowInStem(text, items) {
  return items.filter((item) => ['fillin', 'multiplechoice', 'selfcheck'].includes(item.kind))
    .filter((item) => [...String(item.params.question ?? '').matchAll(/\$([^$]+)\$/g)].some((span) => HAND_ARROW.test(span[1]) && !wordEquation(span[1])))
    .map((item) => ({ index: item.index, message: `${labelOf(item)}: the stem sets an arrow by hand (\\longrightarrow, \\rightarrow, or \\to) — a reaction in a stem is $\\ce{… -> …}$ (playbook "Stems")` }));
}

/* 3. A percent's closing reads "…, as a number, without the percent sign." */
export function percentClosing(text, items) {
  return items.filter((item) => /\bas a number without the percent sign\b/.test(String(item.params.question ?? '')))
    .map((item) => ({ index: item.index, message: `${labelOf(item)}: write the percent closing "…, as a number, without the percent sign." — a comma before and after "as a number"` }));
}

/* 4. One unit, one spelling in a page's answer displays: `\text{d}` beside `\text{days}` is refused. */
const UNIT_PAIRS = [['d', 'days?'], ['h', 'hours?'], ['min', 'minutes?'], ['s', 'seconds?'], ['g', 'grams?'], ['L', 'liters?']];
export function displayUnitSpellings(text, items) {
  const displays = items.map((item) => ({ item, display: String(item.params.answerDisplay ?? '') })).filter(({ display }) => display);
  const hits = [];
  for (const [symbol, word] of UNIT_PAIRS) {
    const bySymbol = displays.filter(({ display }) => new RegExp(`\\\\text\\{${symbol}\\}`).test(display));
    const byWord = displays.filter(({ display }) => new RegExp(`\\\\text\\{${word}\\}`).test(display));
    if (bySymbol.length && byWord.length) {
      const later = [...bySymbol, ...byWord].sort((a, b) => a.item.index - b.item.index).at(-1);
      hits.push({ index: later.item.index, message: `the page's answer displays write one unit two ways, \\text{${symbol}} (${bySymbol.length}) and \\text{${word.replace('s?', 's')}} (${byWord.length}) — write it one way on the page` });
    }
  }
  return hits;
}

/* 5. A minus sign U+2212 inside a word of a question ("iodine−131"): a hyphen joins a name and its mass number. */
export function minusInWord(text, items) {
  return items.filter((item) => /\p{L}−\d/u.test(String(item.params.question ?? '').replace(/\$[^$]*\$/g, ' ')))
    .map((item) => ({ index: item.index, message: `${labelOf(item)}: ${JSON.stringify(/\S*\p{L}−\d\S*/u.exec(item.params.question)[0])} sets a minus sign inside a word — a name and its mass number take a hyphen (iodine-131)` }));
}

/*
 * 6. A closing that names the unit the stem already asks in: "(min)" with
 * "Enter the … in minutes.", "How many days …" with "… in days.".
 */
const SHORT_UNITS = { min: 'minutes', s: 'seconds', h: 'hours' };
export function redundantUnitClosing(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'fillin')) {
    const question = String(item.params.question ?? '');
    const closing = closingOf(question);
    const unit = /\bin ([a-z]+)\.$/.exec(closing)?.[1];
    if (!unit) continue;
    const stem = question.slice(0, question.length - closing.length);
    // A stem that asks more than one quantity ("How many moles …? How many
    // grams of BF₃?", 9.2; "… in joules and in calories") needs its closing
    // to say which one the item keys (rows `several-quantities`,
    // `quantities-in-one-sentence`): never a repeat.
    const asks = (stem.match(/\?/g) || []).length;
    if (asks >= 2 || (stem.match(/\bHow (?:many|much)\b/gi) || []).length >= 2 || /\bin [a-z]+ and in [a-z]+\b/i.test(stem)) continue;
    const short = [...stem.matchAll(/\((min|s|h)\)/g)].some((match) => SHORT_UNITS[match[1]] === unit);
    const howMany = new RegExp(`\\bHow many ${unit}\\b`, 'i').test(stem);
    if (short || howMany) hits.push({ index: item.index, message: `${labelOf(item)}: the stem already asks in ${unit}, and the closing ${JSON.stringify(closing)} says it again` });
  }
  return hits;
}

/*
 * 8. The cloze leak both ways: an added cloze (a `textin` whose stem holds a
 * blank) printing, in its stem or hint, the key of another added cloze of
 * the page, above it or below it.
 */
export function clozeLeaksBothWays(text, items) {
  const clozes = items.filter((item) => item.kind === 'textin' && item.params.answerForm === undefined && /_{4,}/.test(String(item.params.question ?? '')));
  const hits = [];
  for (const target of clozes) {
    for (const other of clozes) {
      if (other === target) continue;
      const leak = directlyAboveLeak({ ...other, kind: 'textin' }, target);
      if (leak) hits.push({ index: target.index, message: `${labelOf(target)}: its key ${JSON.stringify(leak.member)} is printed in the ${leak.field} of another added cloze of the page (line of that item ${String(text).slice(0, other.index).split('\n').length}) — choose another sentence for one of them` });
    }
  }
  return hits;
}

export const CH12_LINTS = Object.freeze({
  'order-closing': orderClosings,
  'hand-arrow-in-stem': handArrowInStem,
  'percent-closing': percentClosing,
  'display-unit-spellings': displayUnitSpellings,
  'minus-in-word': minusInWord,
  'redundant-unit-closing': redundantUnitClosing,
  'cloze-leak-both-ways': clozeLeaksBothWays,
});

/** The lints lints-leaks.mjs runs on a Chemistry page: each silent on the whole book when it was turned on. */
// Measured November 27, 2026 on the whole book (tools/lint/measure-ch12.mjs):
// each of these silent. `redundant-unit-closing` went on last: 11.3's HCl
// closing was dropped, and a stem that asks two quantities (9.2's BF₃) is
// no repeat.
export const CH12_LINTS_ON = Object.freeze(['order-closing', 'hand-arrow-in-stem', 'percent-closing', 'display-unit-spellings', 'minus-in-word', 'redundant-unit-closing', 'cloze-leak-both-ways']);
