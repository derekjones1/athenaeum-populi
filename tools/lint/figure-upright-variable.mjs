/**
 * A variable that stands upright in a drawn figure label. The text sets a
 * variable italic ($f(x)$, $x_0$, $\theta$), so a figure's label does too
 * (docs/subjects/math.md, "Static figures"; the rule of December 23, 2026).
 * The engine draws a `texts` entry, a point's, line's, or segment's label, and
 * a caption upright unless the spec says otherwise: `"italic": true` on an
 * entry that is all mathematics, `\mathit{…}` round each variable of a label
 * that holds words or whose entry takes no `italic` key, and `\mathbf{…}` (or
 * `"bold": true`) for a vector's name, which is upright and bold.
 *
 * What counts as a variable, in a label that is not italic as a whole and
 * outside its `\mathit{…}` and `\mathbf{…}` runs: a letter that stands alone
 * (Latin or small Greek), or a product or differential the books print (`dx`,
 * `xy`). Not one: a word, the name of a function, a unit after its number
 * (`6 N`, `9.8 m/sec²`) or in the parentheses of an axis title (`Time (s)`), the article
 * "a", a panel's letter `(a)`, a region's type (`Type I`), and π, a constant,
 * which stands upright in a tick's number.
 *
 * `uprightVariables` reads one label; `figureUprightHits` reads a page.
 * `classifyLabel` is the reading itself, which the pass of December 23, 2026
 * used to write the marks, so the pass and the lint cannot disagree.
 */
import { blankPreservingOffsets, maskCode, shortcodes } from '../lib/content.mjs';

/** The pages the lint is an error on; add another by its path. */
export const UPRIGHT_VARIABLE_SCOPES = ['content/math/calculus-volume-'];
export const uprightVariableInScope = (filename) => UPRIGHT_VARIABLE_SCOPES.some((scope) => String(filename ?? '').replace(/\\/g, '/').includes(scope));

const FUNCTIONS = new Set('arcsin arccos arctan sinh cosh tanh sech csch coth sin cos tan cot sec csc ln log exp lim max min det curl div proj'.split(' '));
const PRODUCTS = new Set(['dx', 'dy', 'xy', 'xz', 'yz']);
const RAISED = 'ᵢⱼₙᵤᵗˣᶿⁿ'; // letters set as Unicode scripts
const GREEK = 'α-ορ-ωϕ'; // small Greek but π
const TOKEN = new RegExp(`\\\\math(?:bf|it)\\{[^}]*\\}|\\\\frac|[A-Za-z]+(?:[‐’'][A-Za-z]+)*[${RAISED}]*|[${GREEK}]\\p{M}*[${RAISED}]*|[${RAISED}]+|[^]`, 'gu');
const LETTER = new RegExp(`^[${GREEK}${RAISED}]`, 'u');

/** Does the single letter `w` stand for something other than a variable here? */
function isNotVariable(w, before, after) {
  if (/^[Aa]$/.test(w) && /^ [a-z]{2,}/.test(after) && !/^ (?:is|and|or|in)\b/.test(after)) return true; // the article
  if (w === 'a' && !after && /[a-z]{3,} $/.test(before)) return true; // the article at a line's end: "… producing a"
  if (/^[mNsKg]$/.test(w) && !after.trim() && /^[\d.,]+ $/.test(before)) return true; // a unit after its number
  if (w === 'm' && /\d $/.test(before) && /^\/(?:sec|s|min|hr)/.test(after)) return true; // −9.8 m/sec²
  if (/^[sK]$/.test(w) && /[A-Za-z]{2,} \($/.test(before) && after.startsWith(')')) return true; // an axis title's unit
  if (/°$/.test(before)) return true; // 39°N, °F
  if (/^[a-h]$/.test(w) && before === '(' && after.startsWith(')')) return true; // a panel's letter
  if (/\bType $/.test(before)) return true;
  return /^(?:D|C)$/.test(w) && /D\.C\.$/.test(`${before}${w}${after}`.slice(0, before.length + 4).trim());
}

/**
 * A label cut into `[kind, text]` parts: `variable`, `vector` (a name in
 * `vectors`), `mark` (a run already marked), `function`, `word`, or `other`.
 */
export function classifyLabel(text, vectors = new Set()) {
  const s = String(text ?? '');
  const parts = [];
  for (const { 0: t, index } of s.matchAll(TOKEN)) {
    const before = s.slice(0, index), after = s.slice(index + t.length);
    const word = /^([A-Za-z]+)((?:[‐’'][A-Za-z]+)*)/u.exec(t);
    if (t.startsWith('\\math')) parts.push(['mark', t]);
    else if (LETTER.test(t)) parts.push(['variable', t]);
    else if (!word) parts.push(['other', t]);
    else if (word[2]) {
      const axis = (word[1].length === 1 || PRODUCTS.has(word[1])) && /^‐(?:axis|axes|plane)/.test(word[2]);
      if (axis) parts.push(['variable', word[1]], ['word', t.slice(word[1].length)]);
      else parts.push(['word', t]);
    } else if (vectors.has(t)) parts.push(['vector', t]);
    else if (word[1] === 'sec' && /[a-z]\/$/.test(before)) parts.push(['word', t]); // a second, not a secant
    else if (FUNCTIONS.has(word[1])) parts.push(['function', t]);
    else if (word[1] === 'Acos') parts.push(['variable', 'A'], ['function', 'cos']);
    else if (vectors.has('i') && /^[xy][ij]$/.test(t)) parts.push(['variable', t[0]], ['vector', t[1]]);
    else if (PRODUCTS.has(word[1])) parts.push(['variable', t]);
    else if (word[1].length === 1 && !isNotVariable(word[1], before, after)) parts.push(['variable', t]);
    else parts.push(['word', t]);
  }
  return parts;
}

/** The variables of an upright label that no mark slants or sets bold. */
export const uprightVariables = (text) => classifyLabel(text).filter(([kind]) => kind === 'variable').map(([, t]) => t);

/** Is this entry's label drawn italic or bold as a whole? The engine's own defaults, by the list the entry stands in. */
function drawnStyled(entry, path, kind) {
  if (entry.bold === true || entry.italic === true) return true;
  if (entry.italic === false) return false;
  if (/(?:^|\.)[xy]Marks$/.test(path)) return true;
  if (kind !== 'space') return false;
  if (path === 'vectors') return entry.bold !== false;
  return path === 'angles' || path.startsWith('axes') || path === 'boxes.ticks';
}

/** `[{ label, path }]`, every label of a parsed spec the engine draws upright. */
export function uprightLabels(spec, kind) {
  const out = [];
  const walk = (node, path) => {
    if (Array.isArray(node)) { node.forEach((item) => (typeof item === 'string' ? /\.(?:edge|vertex)Labels$/.test(path) && out.push({ label: item, path }) : walk(item, path))); return; }
    if (!node || typeof node !== 'object') return;
    for (const [key, value] of Object.entries(node)) {
      if (typeof value !== 'string') walk(value, path ? `${path}.${key}` : key);
      else if (/^(?:text|label|caption|title|riseLabel|runLabel)$/.test(key) && !drawnStyled(node, path, kind)) out.push({ label: value, path });
    }
  };
  walk(spec, '');
  return out;
}

/** `[{ index, text, letters }]`, one per label of the page with an upright variable. */
export function figureUprightHits(src) {
  const text = maskCode(src).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
  const bodies = [];
  for (const { params, inner, index, open, openIndex, closed } of shortcodes(text, 'apfigure')) {
    if (closed) bodies.push({ kind: params.kind, body: inner, start: openIndex + open.length + 3, index });
  }
  for (const { params, inner, index, open, openIndex, closed } of shortcodes(text, 'multiplechoice')) {
    if (!closed || params.mode !== 'graph') continue;
    let start = openIndex + open.length + 3;
    for (const opt of inner.split('===OPT===')) {
      bodies.push({ body: opt, start, index });
      start += opt.length + '===OPT==='.length;
    }
  }
  const hits = [];
  for (const { kind, body, start, index } of bodies) {
    if (!body.trim().startsWith('{')) continue;
    let spec;
    try { spec = JSON.parse(body); } catch { continue; } // lints.mjs names bad JSON
    for (const { label } of uprightLabels(spec, kind ?? spec.kind ?? spec.type ?? 'graph')) {
      const letters = uprightVariables(label);
      if (!letters.length) continue;
      const at = body.indexOf(JSON.stringify(label));
      hits.push({ index: at >= 0 ? start + at : index, text: label, letters: [...new Set(letters)] });
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}
