/**
 * The names of the Greek letters (data/greek-letters.json) and of the signs
 * of mathematics and the sciences (data/math-symbols.json), for the name
 * shown over a character under the pointer (assets/js/symbol-names.js) and
 * for the build audit, which asks the built pages what the box on a book's
 * pages claims (tools/build/audit-build.mjs). Nothing here touches the page,
 * so `node --test` reads it with the real data files.
 *
 * layouts/_partials/utils/symbol-names.html builds the same index inside
 * Hugo for the box on the page where a book first prints a letter or a
 * sign; all three read the two files.
 */

/** The micro sign of "µm" is its own character (U+00B5), drawn as a mu. The
 * life sciences type it for every micrometre, and a learner pointing at it
 * is asking what a learner pointing at μ asks, so it is read as μ here —
 * whose note says that a unit's μ is read "micro". The box on a book's
 * pages does not count it: it is a sign, not the letter's first use. */
const MICRO_SIGN = String.fromCharCode(0xb5);

/** KaTeX's \not: a private glyph (U+E020) drawn across the character that
 * follows it. \neq is this stroke and an equals sign, so "≠" is on no page
 * a formula prints it on; a sign's `struck` field names what is struck. */
export const NOT_STROKE = String.fromCharCode(0xe020);

/** KaTeX ends a stack of sub- and superscripts with a zero-width space. It
 * is no part of what a formula prints. */
export const ZERO_WIDTH = String.fromCharCode(0x200b);

/** How a name's second half is printed: say “TOW” (rhymes with “now”) for a
 * letter, read “the sum of” (a large capital sigma) for a sign, and the
 * note alone for a sign read by its place.
 * layouts/_partials/utils/symbol-names.html writes the same sentence as
 * `how`; the browser suite holds the two together. */
export function howText({ say, read, note }) {
  const quoted = (list) => list.map((one) => `“${one}”`).join(' or ');
  const said = say?.length ? `say ${quoted(say)}` : read?.length ? `read ${quoted(read)}` : '';
  if (!said) return note || '';
  return note ? `${said} (${note})` : said;
}

/**
 * Every name the library has, by the character that prints it.
 *
 * An entry is { key, name, how, kind, box }: `key` is one per letter and
 * case and one per sign, so ε and ϵ — or → and ⟶ — are one thing; `kind` is
 * "letter" or "symbol"; `box` says whether the page where a book first
 * prints it names it in the box (every letter; a sign that asks for it).
 *
 * `composites` are the signs KaTeX prints as more than one character — each
 * the characters of its HTML layer, longest first — and `bb` the Latin
 * letters it sets double-struck, each with the character it stands for.
 *
 * @param {{name: string, say: string[], note?: string, lower: string, upper: string}[]} letters
 * @param {{chars: string, name: string, read?: string[], note?: string, box?: boolean, katex?: string, struck?: string, bb?: string}[]} [symbols]
 * @returns {{byChar: Map<string, object>, composites: {text: string[], entry: object}[], bb: Map<string, string>}}
 */
export function symbolIndex(letters, symbols) {
  const byChar = new Map();
  const composites = [];
  const bb = new Map();
  for (const letter of letters || []) {
    const how = howText(letter);
    for (const [field, name] of [['lower', letter.name], ['upper', `capital ${letter.name}`]]) {
      const entry = { key: `${letter.name}-${field}`, name, how, kind: 'letter', box: true };
      for (const char of letter[field] || '') byChar.set(char, entry);
    }
  }
  if (byChar.has('μ')) byChar.set(MICRO_SIGN, byChar.get('μ'));
  for (const symbol of symbols || []) {
    const entry = { key: `symbol-${symbol.name}`, name: symbol.name, how: howText(symbol), kind: 'symbol', box: symbol.box === true };
    for (const char of symbol.chars) byChar.set(char, entry);
    if (symbol.katex) composites.push({ text: [...symbol.katex], entry });
    if (symbol.struck) composites.push({ text: [NOT_STROKE, ...symbol.struck], entry });
    if (symbol.bb) bb.set(symbol.bb, [...symbol.chars][0]);
  }
  composites.sort((a, b) => b.text.length - a.text.length);
  return { byChar, composites, bb };
}

/**
 * The named things in a run of printed characters: [{ start, length, entry }].
 *
 * One character is one name, except where KaTeX composes a sign: the ∈ of
 * "∈/" is not "is an element of" but half of ∉, and the = under a \not
 * stroke is half of ≠. A stroke across a relation the library has no name
 * for names nothing — the relation under it is not named as if it stood
 * alone — and the build audit refuses the page until the sign is added.
 *
 * @param {string[]} chars one printed character each, in reading order
 * @param {ReturnType<typeof symbolIndex>} names
 */
export function nameSpans(chars, names) {
  const spans = [];
  for (let at = 0; at < chars.length;) {
    const composite = names.composites.find(({ text }) => text.every((char, offset) => chars[at + offset] === char));
    if (composite) {
      spans.push({ start: at, length: composite.text.length, entry: composite.entry });
      at += composite.text.length;
    } else if (chars[at] === NOT_STROKE) {
      at += 2;
    } else {
      const entry = names.byChar.get(chars[at]);
      if (entry) spans.push({ start: at, length: 1, entry });
      at += 1;
    }
  }
  return spans;
}

/**
 * Whether a character outside ASCII is one the library has declared it
 * does not name (the `unnamed` list of data/math-symbols.json): an accented
 * Latin letter, a dash, a raised digit, a piece of a tall brace. The build
 * audit asks this of every character a built page prints and no name
 * covers, so a sign new to the library is decided before it ships.
 *
 * @param {{why: string, chars?: string, ranges?: string[][], codes?: string[], script?: string}[]} unnamed
 * @returns {(char: string) => boolean}
 */
export function unnamedTest(unnamed) {
  const chars = new Set();
  const ranges = [];
  const scripts = [];
  for (const kind of unnamed || []) {
    for (const char of kind.chars || '') chars.add(char);
    for (const code of kind.codes || []) chars.add(String.fromCodePoint(parseInt(code, 16)));
    for (const [from, to] of kind.ranges || []) ranges.push([parseInt(from, 16), parseInt(to, 16)]);
    if (kind.script) scripts.push(new RegExp(`^\\p{Script=${kind.script}}$`, 'u'));
  }
  return (char) => {
    if (chars.has(char)) return true;
    const code = char.codePointAt(0);
    return ranges.some(([from, to]) => code >= from && code <= to) || scripts.some((script) => script.test(char));
  };
}

/**
 * Where the name goes: centred over the letter, a gap above it; under the
 * letter when there is no room above; never past the window's side edges.
 *
 * @param {{left: number, right: number, top: number, bottom: number}} anchor the letter, in viewport pixels
 * @param {{width: number, height: number}} size the name's box
 * @param {{width: number, height: number}} viewport
 * @returns {{left: number, top: number}}
 */
export function placeTip(anchor, size, viewport, gap = 6, edge = 4) {
  const centre = (anchor.left + anchor.right) / 2;
  const maxLeft = Math.max(edge, viewport.width - size.width - edge);
  const left = Math.min(Math.max(edge, centre - size.width / 2), maxLeft);
  const above = anchor.top - gap - size.height;
  const top = above >= edge ? above : anchor.bottom + gap;
  return { left: Math.round(left), top: Math.round(top) };
}
