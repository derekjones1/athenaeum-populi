/**
 * check-rate — grading for a typed RATE LAW (`answerForm="rate-law"`;
 * Chemistry 2e from Section 12.3 on, approved November 26, 2026).
 *
 * The key is the source's rate law in the book's print, in Unicode:
 * `rate = k[NO]²[Cl₂]`, `rate = k[NOCl]²`, `rate = k[I⁻][OCl⁻]`,
 * `rate = k[A]²`, and `rate = k` for a zero-order reaction. A factor is a
 * formula in square brackets, read by the formula reader (check-chem.mjs
 * `readSpecies`), or one capital letter the source uses for an unnamed
 * species (`[A]`, `[Q]`); its order is a Unicode superscript.
 *
 *   correct    every factor of the key with its order, and no other factor
 *              but one to the power 0: the factors in any order; `rate =`,
 *              `Rate =`, another left side, or none; an order after `^`, as
 *              a superscript, in braces or parentheses after the caret, or
 *              as a plain number straight after the bracket (`[NO]2`); an
 *              order of 1 written out; spaces anywhere; `*`, `·`, `×`, or
 *              the letter x between factors; a constant with a number
 *              (`k1`, `k₁`, `k_1`); a formula in any writing the
 *              formula field reads; a state symbol in a bracket dropped
 *   form       the right law written another way: no `k`; a number where `k`
 *              belongs; parentheses, braces, or nothing where the square
 *              brackets belong; a formula's capitals; a formula's atoms in
 *              another order; a capital K; a concentration written twice
 *   incorrect  anything else — with a sentence only where it says nothing
 *              about the orders: no rate law at all, a sum, a coefficient
 *              before a bracket. A wrong order, a missing or added species,
 *              or another species gets NO sentence: "those are the right
 *              substances" would tell, on an item with a zero-order
 *              reactant, which reactants belong in the law.
 *
 * Nothing here names a species or an order of the key.
 */
import { ionChargeMessage, prettySpecies, readSpecies } from './check-chem.mjs';

export const RATE_UNREAD = 'That does not read as a rate law. Type it as in rate = k[X]^3[Y].';
export const RATE_SUM = 'A rate law is a product: the rate constant times each concentration raised to its order.';
export const RATE_COEFFICIENT = 'An order is an exponent on its concentration, not a number in front of it.';
// "[2B]" for a species of coefficient 2 (review #326, December 24, 2026): the
// 2 was read as a mass number, and the line told its atoms were "ordered
// differently". It does not say what becomes of the coefficient: only an
// elementary reaction's is an order.
export const RATE_COEFFICIENT_INSIDE = 'Put only a substance’s formula inside its brackets: a number in front of the formula does not belong there.';
export const RATE_NO_K = 'That has the right concentrations and orders — a rate law also has the rate constant: write k in front.';
export const RATE_NUMBER_K = 'Write the rate constant as the letter k, not as its value.';
export const RATE_BRACKETS = 'Write each concentration in square brackets, as in [X].';
export const RATE_CAPITAL_K = 'Write the rate constant as a small k, not a capital K.';
export const RATE_TWICE = 'Write each concentration once, with its order as its exponent.';
// The formula field's sentences, said of a factor's formula.
export const RATE_CAPITALS = 'Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter.';
// …of a capital letter the source uses for an unnamed species ([A]), which is no element's symbol.
export const RATE_LETTER_CAPITALS = 'Those are the right letters — now fix the capitals.';
export const RATE_ATOM_ORDER = 'Those are the same atoms as the answer’s, arranged or ordered differently: write each formula as the question prints it.';

const SUPERSCRIPT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
const SUPER_RUN = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g;
const STATE = /\((?:s|l|g|aq)\)\s*$/i;
const NUMBER = /^(?:\d+(?:\.\d+)?|\.\d+)(?:\s*(?:[eE]\s*[-+]?\d+|[×xX*·]\s*10\s*\^?\s*\(?\s*[-+]?\d+\s*\)?))?/;
/** A bracket's contents opened by a coefficient: "2B", "3 H2" — no mass number stands in a concentration. */
export const coefficientInside = (inner) => /^\s*\d+\s*[A-Z(]/.test(String(inner));
const ORDER = /^[-+]?\s*\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/;

/** A bracket's contents as one factor: `{ id, letters, composition, shown }`, or null. */
export function readFactor(raw) {
  const inner = String(raw).replace(/\*/g, '').replace(STATE, '').trim();
  if (!inner) return null;
  // One capital letter the source uses for an unnamed species ("[A]"): not
  // every such letter is an element, so it is its own reading.
  if (/^[A-Za-z]$/.test(inner) && !readSpecies(inner).length) {
    return { id: `?${inner}`, alternatives: [`?${inner}`], letters: inner.toLowerCase(), composition: `?${inner}`, shown: inner, letter: true };
  }
  const readings = readSpecies(inner);
  // The letters, counts, and charge signs, capitals folded: `no` for NO, `ocl-` for OCl⁻.
  const letters = inner.normalize('NFKC').replace(/[−–]/g, '-').replace(/[\s_^()[\]{}·.]/g, '').toLowerCase();
  if (!readings.length) return { id: null, alternatives: [], letters, composition: null, shown: inner };
  const composition = (species) => `${Object.keys(species.atoms).sort().map((el) => `${el}${species.atoms[el]}`).join(' ')}|${species.charge}`;
  return {
    id: readings[0].canon,
    alternatives: readings.map((species) => species.canon),
    compositions: readings.map(composition),
    composition: composition(readings[0]),
    // The atoms alone, a charge set aside: what an ion typed without its charge still has right.
    atomsOnly: readings.map((species) => composition(species).split('|')[0]),
    charges: readings.map((species) => species.charge),
    readings,
    letters,
    shown: readings[0],
  };
}

const orderValue = (text) => {
  const clean = String(text).replace(/\s+/g, '');
  const [top, bottom] = clean.split('/');
  const value = Number(top) / (bottom === undefined ? 1 : Number(bottom));
  return Number.isFinite(value) ? value : NaN;
};

/**
 * Read a typed or printed rate law: `{ left, k, capitalK, number, factors:
 * [{ factor, order, bracket }], sum, coefficient, junk }`, or null when the
 * text holds an arrow, a Δ, or more than one equals sign.
 */
export function readRateLaw(raw) {
  let text = String(raw ?? '').normalize('NFC')
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/\\(?:text|mathrm|mathit)\b/g, '')
    .replace(/\$/g, '')
    .replace(/\\cdot|\\times/g, '*')
    .trim();
  if (!text) return null;
  if (/<=>|<->|->|=>|⟶|→|⇌|Δ|\\Delta|delta/i.test(text)) return null;
  const sides = text.split('=');
  if (sides.length > 2) return null;
  let left = null;
  if (sides.length === 2) {
    const [a, b] = sides.map((side) => side.trim());
    // "k[NO]^2 = rate" reads the same way round.
    const word = /^[A-Za-z]+(?:\s*_?\s*\{?\s*\d*\s*\}?|[₀-₉]*)$/;
    if (word.test(b) && !/[[(]/.test(b) && /[[(k]/.test(a)) { left = b; text = a; } else { left = a; text = b; }
    if (!left || /[[\]]/.test(left)) return null;
  }
  const read = { left, k: false, capitalK: false, number: null, factors: [], sum: false, coefficient: false, inside: false, constant: '', junk: false, twice: false };
  let i = 0;
  let last = null; // 'k' | 'factor' | 'number' | null
  const skipSpace = () => { while (i < text.length && /\s/.test(text[i])) i += 1; };
  const takeOrder = () => {
    // After a factor: ^ with digits, braces, or parentheses; superscripts; or a plain number.
    skipSpace();
    let rest = text.slice(i);
    if (rest.startsWith('^')) {
      i += 1;
      skipSpace();
      rest = text.slice(i);
      const group = /^[{(]\s*([^})]*)\s*[})]/.exec(rest);
      if (group) { i += group[0].length; return orderValue(group[1]); }
      const plain = ORDER.exec(rest);
      if (plain) { i += plain[0].length; return orderValue(plain[0]); }
      return NaN;
    }
    const sup = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/.exec(rest);
    if (sup) { i += sup[0].length; return orderValue([...sup[0]].map((c) => SUPERSCRIPT[c]).join('')); }
    // A plain number straight after the bracket, as a keyboard writes a
    // subscript in a formula — unless a bracket follows it with no space
    // (`[NO]2[Cl2]` is still an order: the number is the bracket's).
    const plain = /^\d+(?:\.\d+)?/.exec(rest);
    if (plain) { i += plain[0].length; return orderValue(plain[0]); }
    return 1;
  };
  const addFactor = (inner, bracket) => {
    if (coefficientInside(inner)) read.inside = true;
    const factor = readFactor(inner);
    // Words in brackets ("(third order)") are no concentration.
    if (!factor || (factor.id === null && /\S\s+\S/.test(inner.trim()))) { read.junk = true; return; }
    read.factors.push({ factor, order: takeOrder(), bracket });
    last = 'factor';
  };
  while (i < text.length) {
    skipSpace();
    if (i >= text.length) break;
    const c = text[i];
    const rest = text.slice(i);
    if (c === '[' || c === '(' || c === '{') {
      const close = { '[': ']', '(': ')', '{': '}' }[c];
      // A bracket's own parentheses (a state symbol, Ca(OH)₂) nest inside it.
      let depth = 0;
      let j = i;
      for (; j < text.length; j += 1) {
        if (text[j] === c) depth += 1;
        else if (text[j] === close) { depth -= 1; if (!depth) break; }
      }
      if (j >= text.length) { read.junk = true; break; }
      const inner = text.slice(i + 1, j);
      i = j + 1;
      addFactor(inner, c === '[' ? 'square' : 'other');
      continue;
    }
    if (/[*·×]/.test(c)) { i += 1; continue; }
    if (c === '+' || c === '-') { read.sum = true; i += 1; continue; }
    // A numbered constant, as 12.6 writes a step's: k1, k₁, k_1, k_{1} (review
    // #328, December 24, 2026). The number touches the k and is one digit; set
    // apart ("k 2[NO]"), or a decimal, it is a number in front of a bracket.
    const numbered = /^k(?:_?(\d)|_\{(\d)\}|_?([₀-₉]))(?![\d.₀-₉])/.exec(rest);
    if (numbered && !read.k) {
      read.k = true;
      const digit = numbered[1] ?? numbered[2];
      read.constant = digit === undefined ? numbered[3] : '₀₁₂₃₄₅₆₇₈₉'[Number(digit)];
      i += numbered[0].length;
      last = 'k';
      continue;
    }
    if (c === 'k' && !/^k[a-z]/.test(rest)) { read.k = true; i += 1; last = 'k'; continue; }
    if (c === 'K' && !/^K[a-z]/.test(rest) && (/^K\s*(?:$|[[({*·×])/.test(rest))) { read.k = true; read.capitalK = true; i += 1; last = 'k'; continue; }
    // The letter x between factors is a times sign.
    if (c === 'x' && last && /^x\s*[[({kA-Z]/.test(rest)) { i += 1; continue; }
    const number = NUMBER.exec(rest);
    if (number) {
      i += number[0].length;
      skipSpace();
      const next = text[i];
      if (last === null && !read.k && (next === undefined || /[[({A-Z*·×]/.test(next)) && !/^[k]/.test(text.slice(i))) {
        read.number = number[0];
        last = 'number';
      } else {
        read.coefficient = true;
      }
      continue;
    }
    // A formula typed with no bracket at all ("k NO^2 Cl2").
    const bare = /^[A-Z][A-Za-z0-9₀-₉_]*/.exec(rest);
    if (bare) {
      i += bare[0].length;
      const factor = readFactor(bare[0]);
      if (!factor || !factor.id) { read.junk = true; continue; }
      read.factors.push({ factor, order: takeOrder(), bracket: 'none' });
      last = 'factor';
      continue;
    }
    read.junk = true;
    i += 1;
  }
  return read;
}

/** Whether a reading is a rate law at all (a `k`, a number for it, or a factor). */
const readsAsLaw = (read) => Boolean(read) && !read.junk && (read.k || read.factors.length > 0 || (read.number !== null && read.left !== null));

/** `[{ ids, order, factor }]` of the factors with an order other than 0, or null when a factor does not read. */
function orderedFactors(read) {
  const out = [];
  for (const entry of read.factors) {
    if (!(entry.order === entry.order)) return null; // NaN
    if (entry.order === 0) continue;
    out.push(entry);
  }
  return out;
}

/** Whether response factors match key factors one for one under `same(responseFactor, keyFactor)`, orders equal. */
function matches(responseFactors, keyFactors, same) {
  if (responseFactors.length !== keyFactors.length) return false;
  const used = new Set();
  const place = (index) => {
    if (index === keyFactors.length) return true;
    const key = keyFactors[index];
    for (let j = 0; j < responseFactors.length; j += 1) {
      if (used.has(j)) continue;
      const typed = responseFactors[j];
      if (Math.abs(typed.order - key.order) > 1e-9 || !same(typed.factor, key.factor)) continue;
      used.add(j);
      if (place(index + 1)) return true;
      used.delete(j);
    }
    return false;
  };
  return place(0);
}

const sameSpecies = (typed, key) => typed.id !== null && typed.alternatives.includes(key.id);
const sameLetters = (typed, key) => typed.letters && typed.letters === key.letters;
const sameAtoms = (typed, key) => Boolean(typed.compositions && key.composition) && typed.compositions.includes(key.composition);

/** Factors written twice merged into one, their orders added; `twice` says so. */
function merged(factors) {
  const out = [];
  let twice = false;
  for (const entry of factors) {
    const same = out.find((other) => other.factor.id !== null && other.factor.id === entry.factor.id);
    if (same) { same.order += entry.order; twice = true; } else out.push({ ...entry });
  }
  return { factors: out.filter((entry) => entry.order !== 0), twice };
}

/** @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }} */
export function checkRateLaw(input, answer) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const keyRead = readRateLaw(answer);
  const keyFactors = keyRead ? orderedFactors(keyRead) : null;
  if (!keyFactors) return { status: 'incorrect' };
  const read = readRateLaw(input);
  if (!readsAsLaw(read)) return { status: 'incorrect', message: RATE_UNREAD };
  if (read.sum) return { status: 'incorrect', message: RATE_SUM };
  if (read.inside) return { status: 'incorrect', message: RATE_COEFFICIENT_INSIDE };
  const typed = orderedFactors(read);
  if (!typed) return { status: 'incorrect' };
  if (read.coefficient) return { status: 'incorrect', message: RATE_COEFFICIENT };
  const { factors, twice } = merged(typed);
  const sameLaw = matches(factors, keyFactors, sameSpecies);
  if (sameLaw) {
    if (read.factors.some((entry) => entry.bracket !== 'square')) return { status: 'form', message: RATE_BRACKETS };
    if (read.number !== null) return { status: 'form', message: RATE_NUMBER_K };
    if (!read.k) return { status: 'form', message: RATE_NO_K };
    if (read.capitalK) return { status: 'form', message: RATE_CAPITAL_K };
    if (twice) return { status: 'form', message: RATE_TWICE };
    return { status: 'correct' };
  }
  // The right law but for how a formula is written: told only where the
  // rest of the law is right.
  const rest = read.k && !read.capitalK && read.number === null && read.factors.every((entry) => entry.bracket === 'square') && !twice;
  if (rest && matches(factors, keyFactors, (t, k) => sameSpecies(t, k) || sameLetters(t, k))) {
    // Of an unnamed species' letter ([a] for [A]) the element sentence is wrong: it is no symbol.
    const letterOnly = keyFactors.filter((k) => !factors.some((t) => sameSpecies(t.factor, k.factor))).every((k) => k.factor.letter);
    return { status: 'form', message: letterOnly ? RATE_LETTER_CAPITALS : RATE_CAPITALS };
  }
  // The right law but for an ion typed without its charge (`k[OCl]^2[I]` for
  // rate = k[OCl⁻]²[I⁻]): the formula field's sentence, its example pair
  // sharing no element with the key. A charge typed wrong gets nothing.
  const uncharged = (t, k) => Boolean(t.atomsOnly && k.atomsOnly) && t.charges.some((charge) => charge === 0)
    && k.charges[0] !== 0 && t.atomsOnly.some((atoms, at) => t.charges[at] === 0 && atoms === k.atomsOnly[0]);
  if (rest && matches(factors, keyFactors, (t, k) => sameSpecies(t, k) || uncharged(t, k))
    && keyFactors.some((k) => !factors.some((t) => sameSpecies(t.factor, k.factor)))) {
    return { status: 'incorrect', message: ionChargeMessage(keyFactors.flatMap((k) => k.factor.readings ?? [])) };
  }
  if (rest && matches(factors, keyFactors, (t, k) => sameSpecies(t, k) || sameAtoms(t, k))) return { status: 'form', message: RATE_ATOM_ORDER };
  return { status: 'incorrect' };
}

/** A factor in the book's print: `[NO]²`, `[Cl₂]`, `[I⁻]`. */
function factorText(entry) {
  const sup = (value) => [...String(value)].map((c) => ({ '-': '⁻', '+': '⁺', '/': '⁄', '.': '·' }[c] ?? '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])).join('');
  const inner = typeof entry.factor.shown === 'string' ? entry.factor.shown : prettySpecies(entry.factor.shown);
  const [open, close] = entry.bracket === 'square' ? ['[', ']'] : entry.bracket === 'other' ? ['(', ')'] : ['', ''];
  return `${open}${inner}${close}${entry.order === 1 ? '' : sup(entry.order)}`;
}

/** What the field shows it has read, in the book's print, or ''. */
export function previewRateLaw(input) {
  const read = readRateLaw(input);
  if (!readsAsLaw(read) || read.factors.some((entry) => !(entry.order === entry.order) || entry.factor.id === null)) return '';
  const left = read.left ? `${read.left.replace(/\s+/g, '')} = ` : '';
  const constant = read.number !== null ? read.number : read.k ? (read.capitalK ? 'K' : `k${read.constant}`) : '';
  return `${left}${constant}${read.factors.map((entry) => factorText(entry)).join('')}`;
}

/** The law's canonical spelling — `k [Cl2]^1 [NO]^2`, factors sorted — or null. Reads the source's print too. */
export function rateLawCanon(text) {
  const read = readRateLaw(String(text ?? '').replace(/\s*[.;,]\s*$/, ''));
  if (!readsAsLaw(read) || !read.k || read.sum || read.coefficient || read.number !== null) return null;
  const factors = orderedFactors(read);
  if (!factors || factors.some((entry) => entry.factor.id === null)) return null;
  const { factors: once } = merged(factors);
  return ['k', ...once.map((entry) => `[${entry.factor.id}]^${entry.order}`).sort()].join(' ');
}

/** Why a rate-law KEY cannot be graded, or null (the lint, through chemKeyProblem). */
export function rateLawKeyProblem(answer, accept = '') {
  if (String(accept ?? '').trim()) return 'a rate law takes no accept list: the order of the factors, the left side, and each formula\'s writing are already free';
  const text = String(answer ?? '');
  const print = /^rate = k((?:\[[^\][]+\][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*)$/.exec(text);
  if (!print) return `${JSON.stringify(answer)} is not written in print — "rate = k" and each concentration in square brackets with its order as a superscript, as in rate = k[NO]²[Cl₂]`;
  const seen = new Set();
  for (const [, inner, order] of print[1].matchAll(/\[([^\]]+)\]([⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g)) {
    if (order === '¹') return `${JSON.stringify(answer)} writes an order of 1 — an order of 1 is not written`;
    if (/^⁰+$/.test(order)) return `${JSON.stringify(answer)} raises a concentration to the power 0 — a zero-order species is left out of the law`;
    if (STATE.test(inner)) return `[${inner}] carries a state symbol — a concentration takes none`;
    if (/[0-9^+\-−]/.test(inner)) return `[${inner}] is not written in print — subscripts and charges as Unicode, as in [Cl₂] and [OCl⁻]`;
    let id;
    if (/^[A-Z]$/.test(inner)) id = `?${inner}`;
    else {
      const readings = readSpecies(inner);
      if (!readings.length) return `[${inner}] does not read as a formula or a capital letter for an unnamed species`;
      if (readings.length > 1) return `[${inner}] reads two ways — write its charge as a superscript`;
      id = readings[0].canon;
    }
    if (seen.has(id)) return `${JSON.stringify(answer)} writes [${inner}] twice`;
    seen.add(id);
  }
  return null;
}
