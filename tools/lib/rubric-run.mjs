/**
 * A rubric clause read as a run of its model answer's words.
 *
 * A `selfcheck` checkpoint is a checkbox label and prints as plain text, while
 * the model answer above it is Markdown with TeX, `\ce{}` and inline HTML. So
 * the two are compared as READ, not as typed: `$m_l$` and `mₗ` are one word,
 * `$\frac{4}{5}$` and `4/5` one value, `4*s*` and `4s` one subshell. Capitals,
 * punctuation and spacing are folded; a plus or a minus sign is not, so a
 * clause cannot turn `δ−` into `δ+` or `−1` into `+1`.
 */

const GREEK = Object.freeze({
  alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν',
  xi: 'ξ', pi: 'π', Pi: 'Π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ',
  chi: 'χ', psi: 'ψ', Psi: 'Ψ', omega: 'ω', Omega: 'Ω',
});

const MINUS = '−';

/**
 * A unit vector's hat, with or without the bold and the dotless letter:
 * `\hat{\mathbf{i}}`, `\hat{i}`, `\hat{\imath}`, `\hat i` read "î", as a clause
 * types it. The hat was dropped, and "3î plus 2ĵ" was refused as no run of
 * `$3\hat{\mathbf{i}}$ plus $2\hat{\mathbf{j}}$` (December 23, 2026, Physics 1
 * gate rulings).
 */
const HAT_LETTER = String.raw`(?:([ijk])|\\([ij])math)`;
const UNIT_VECTOR = new RegExp(String.raw`\\hat(?:\s*\{\s*(?:\\(?:mathbf|boldsymbol|mathrm|mathit)\s*\{\s*${HAT_LETTER}\s*\}|${HAT_LETTER})\s*\}|\s*${HAT_LETTER}(?![A-Za-z]))`, 'g');
const HATTED = Object.freeze({ i: 'î', j: 'ĵ', k: 'k\u0302' });

/** The `{…}` group opening at `open` (which must be a `{`): its inside and the index after its `}`. */
function group(tex, open) {
  let depth = 0;
  for (let i = open; i < tex.length; i++) {
    if (tex[i] === '\\') { i++; continue; }
    if (tex[i] === '{') depth++;
    else if (tex[i] === '}' && --depth === 0) return { inner: tex.slice(open + 1, i), end: i + 1 };
  }
  return null;
}

/** Rewrite every `\name{A}{B}` by `write(A, B)`, innermost last, so a nested fraction is read whole. */
function twoArgs(tex, names, write) {
  const re = new RegExp(`\\\\(?:${names.join('|')})\\s*(?=\\{)`, 'g');
  let out = '';
  let from = 0;
  for (let m = re.exec(tex); m; m = re.exec(tex)) {
    const a = group(tex, m.index + m[0].length);
    const b = a && tex[a.end] === '{' ? group(tex, a.end) : null;
    if (!b) continue;
    out += tex.slice(from, m.index) + write(twoArgs(a.inner, names, write), twoArgs(b.inner, names, write));
    from = b.end;
    re.lastIndex = from;
  }
  return out + tex.slice(from);
}

/** One span of TeX as the words and values a reader says. */
const FUNCTION_NAMES = new Set(['ln', 'log', 'exp', 'sin', 'cos', 'tan']);

function readTex(tex) {
  let s = tex.replace(UNIT_VECTOR, (whole, ...groups) => HATTED[groups.slice(0, 6).find(Boolean)]);
  // A braced hyphen is the bond between two symbols (`{\text{C}}{-}{\text{H}}`), a dash, not a sign.
  s = s.replace(/\{-\}/g, ' ');
  s = twoArgs(s, ['dfrac', 'tfrac', 'frac'], (top, bottom) => ` ${top} / ${bottom} `);
  // `\overset{δ−}{C}` reads base first, as a caption of the drawing would: "C δ−".
  s = twoArgs(s, ['overset'], (over, base) => ` ${base} ${over} `);
  s = twoArgs(s, ['underset'], (under, base) => ` ${base} ${under} `);
  s = s.replace(/\\(?:begin|end)\s*\{[^}]*\}/g, ' ');
  s = s.replace(/\\\\(?:\[[^\]]*\])?/g, ' ');
  // A named function is a word of the sentence: `\ln k` reads "ln k".
  s = s.replace(/\\([A-Za-z]+)/g, (whole, name) => GREEK[name] ?? (FUNCTION_NAMES.has(name) ? ` ${name} ` : ' '));
  s = s.replace(/\\./g, ' ');
  // A sign typed in math is a minus; `->` is an arrow of `\ce{}` and is punctuation.
  s = s.replace(/-+>/g, ' ').replace(/-/g, MINUS);
  // Subscripts, superscripts and the braces that group them join their base: `m_l` is "ml".
  return s.replace(/[_^{}]/g, '').replace(/&/g, ' ');
}

/** Markdown with TeX, inline HTML and shortcodes, as plain text. */
export function readPlain(text) {
  let s = String(text ?? '');
  // A shortcode's tag is markup (a drawing's alt is not the model answer's sentence).
  s = s.replace(/\{\{[<%][\s\S]*?[%>]\}\}/g, ' ');
  const spans = [];
  const keep = (tex) => `\u0000${spans.push(readTex(tex)) - 1}\u0000`;
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (whole, tex) => ` ${keep(tex)} `);
  s = s.replace(/(?<!\\)\$((?:\\.|[^$\\])+?)\$/g, (whole, tex) => keep(tex));
  s = s.replace(/<\/?[a-zA-Z][^>]*>/g, '');
  // A link is `[text](target)`; a bracketed complex followed by its state
  // symbol (`2Na[Al(OH)₄](s)`, `[Cu(NH₃)₄](aq)`) is a formula, not a link.
  s = s.replace(/!?\[([^\]]*)\]\((?!(?:s|l|g|aq|cr|am)\))[^)]*\)/g, '$1');
  s = s.replace(/\*+/g, '');
  s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  s = s.replace(/\u0000(\d+)\u0000/g, (whole, n) => spans[Number(n)]);
  return s.normalize('NFKC');
}

/** The letters Unicode has as subscripts: no capital, and of the small ones not b, c, d, f, g, q, w, y, or z. */
const NO_SUBSCRIPT = /[A-Zbcdfgqwyz]/;
const SUBSCRIPT = /_\s*(?:\\(?:text|mathrm|operatorname)\s*\{([^{}]*)\}|\{((?:[^{}]|\{[^{}]*\})*)\}|([A-Za-z]))/g;

/**
 * Why a clause's `$…$` may not stand, or null. A clause prints a symbol in
 * Unicode ("F₁"), and Unicode has no subscript R: "Fᵣ" beside the drawing's
 * F_R names another letter (Physics 1's Chapter 5 Review, 93(b), December 27,
 * 2026). The shortcode sets a clause's inline math as it sets a stem's, so
 * such a symbol is copied, TeX and all, from the model answer above. Any other
 * symbol keeps its Unicode, so a checklist is written one way.
 */
export function clauseMathProblem(clause, model) {
  const spans = (text) => [...String(text ?? '').matchAll(/(?<![\\$])\$((?:\\.|[^$\\])+)\$(?!\$)/g)].map((match) => match[1].trim());
  const own = spans(clause);
  if (!own.length || /(?<!\\)\$/.test(String(clause).replace(/(?<![\\$])\$(?:\\.|[^$\\])+\$(?!\$)/g, ' '))) return 'its `$` signs do not pair as inline math';
  const printed = spans(model);
  for (const tex of own) {
    if (!printed.includes(tex)) return `the model answer does not print \`$${tex}$\` — copy its math as it stands there`;
    const lowered = [...tex.matchAll(SUBSCRIPT)].map((match) => (match[1] ?? match[2] ?? match[3]).replace(/\\[A-Za-z]+/g, ' '));
    if (!lowered.some((text) => NO_SUBSCRIPT.test(text))) return `\`$${tex}$\` has a plain spelling — a checkpoint writes a symbol in Unicode ("F₁"), and takes math only for a subscript Unicode has no letter for ("F" with a capital R below it)`;
  }
  return null;
}

/** A verb that makes the words before it and after it one statement. */
const STATES = /(?:^|\s)(?:is|are|was|were|equals?|represents?|gives?|makes?|becomes?)(?=\s|$)/;

/**
 * A clause cut at the sum it states: "the position measured in S is the
 * position measured in S′" where the model answer goes on "plus the position
 * of the origin of S′", or the other half, "plus the position of …". Ticked
 * alone the first is false and the second says nothing (Physics 1 Section 4.5,
 * Problem 69 (b) and (c), December 24, 2026). Only the words "plus" and
 * "minus" after a statement: in a list of things drawn ("a row of five carbon
 * atoms, plus eight O=O molecules", Chemistry 20.1) each half stands alone.
 * Returns the word it is cut at, or null.
 */
export function cutAtSum(clause, model) {
  const words = (text) => readPlain(text).toLowerCase().replace(/[^\p{L}\p{N}\p{M}+−.!?]+/gu, ' ').trim();
  const read = ` ${words(model)} `;
  const own = words(clause).replace(/[.!?]+$/, '');
  if (!own) return null;
  for (let at = read.indexOf(` ${own}`); at !== -1; at = read.indexOf(` ${own}`, at + 1)) {
    const sentence = read.slice(0, at).split(/[.!?] /).pop();
    const opens = /^(plus|minus) /.exec(`${own} `)?.[1];
    if (opens && STATES.test(` ${sentence}`)) return opens;
    const next = /^ (plus|minus) /.exec(read.slice(at + 1 + own.length))?.[1];
    if (next && STATES.test(own)) return next;
  }
  return null;
}

/** The words of a text as read: letters, digits and signs, lowercase; k̂, which has no character of its own, keeps its hat. */
export function readWords(text) {
  return readPlain(text).toLowerCase().match(/(?:k\u0302|[\p{L}\p{N}+−])+/gu) ?? [];
}

/**
 * Is `clause` a run of `model`'s words? Spacing inside the run is not
 * compared (`ΔT` and `Δ T` are one reading), but the run starts at the start
 * of a word of the model answer and ends at the end of one.
 */
export function isWordRun(clause, model) {
  const needle = readWords(clause).join('');
  if (!needle) return true;
  const words = readWords(model);
  const starts = new Set();
  const ends = new Set();
  let stream = '';
  for (const word of words) {
    starts.add(stream.length);
    stream += word;
    ends.add(stream.length);
  }
  for (let at = stream.indexOf(needle); at !== -1; at = stream.indexOf(needle, at + 1)) {
    if (starts.has(at) && ends.has(at + needle.length)) return true;
  }
  return false;
}
