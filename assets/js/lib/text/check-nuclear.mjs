/**
 * check-nuclear — a NUCLEAR EQUATION read species by species (`answerForm=
 * "nuclear"`; Chemistry 2e chapter 21, approved by Derek December 11, 2026:
 * "Typed, graded. Each species as ^A_Z then its symbol; the grader compares
 * species with the key; α/He, β/e, p/H are taken as the same particle as the
 * book's table prints them; a missing atomic number is held open with a form
 * sentence").
 *
 * The equation form (check-chem.mjs) reads a nuclide's mass number and
 * nothing below it, takes `e` for an electron only as `e-`, and balances
 * atoms — which a nuclear equation does not conserve. This module reads each
 * species as its mass number A and atomic number Z, and grades the equation
 * by those pairs.
 *
 * WHAT IT READS
 *
 *   species    joined by `+`, each with an optional whole-number coefficient
 *   one arrow  `->`, `-->`, `→`, `⟶` (and the equation form's `=>`, `==>`,
 *              `=`); an equilibrium arrow, two arrows, or none do not read
 *   a nuclide  the mass number after `^`, the atomic number after `_`, in
 *              either order, braces allowed, or as Unicode super- and
 *              subscripts, then the element's symbol: `^27_13Al`, `_13^27Al`,
 *              `^{27}_{13}Al`, `²⁷₁₃Al`; spaces ignored
 *   particles  each in every writing the book's table (Figure 21.2's
 *              "Nuclearrxs") and its glossary print, the writings of one
 *              particle one species:
 *                neutron    ^1_0n
 *                proton     ^1_1H, ^1_1p
 *                alpha      ^4_2He, ^4_2α, α
 *                electron   ^0_-1e, ^0_-1β, β, β-, β^-
 *                positron   ^0_+1e, ^0_1e, ^0_+1β, ^0_1β, β+, β^+
 *                gamma ray  γ, ^0_0γ
 *              the words alpha, beta, gamma wherever the Greek letter is;
 *              the Unicode minus and the subscript signs ₋ ₊ as - and +
 *   excited    an element's nucleus with an asterisk after its symbol
 *              (`^60_27Co*`, `Co^*`, `Co∗`): read and printed with it, and
 *              counted as its ground state (same A and Z) — so it balances,
 *              and against a key it is the nuclide itself
 *
 * WHAT IS COMPARED
 *
 * Each side is a multiset of (A, Z) pairs with coefficients, a species typed
 * twice being its coefficient 2. Correct: both sides the key's, in any order
 * within a side. Everything else is a verdict of `nuclearVerdict` below; no
 * message names a species of the key.
 */
import { ELEMENTS } from './check-chem.mjs';

// Built on first use: check-chem.mjs imports this module, so ELEMENTS is not
// yet defined while this module is evaluated.
let atomicNumbers = null;
let symbolsByLower = null;
const atomicNumberOf = (symbol) => (atomicNumbers ??= new Map([...ELEMENTS].map((el, index) => [el, index + 1]))).get(symbol) ?? null;
const symbolOf = (z) => [...ELEMENTS][z - 1] ?? null;
const symbolsFolded = (lower) => (symbolsByLower ??= [...ELEMENTS].reduce((map, el) => map.set(el.toLowerCase(), [...(map.get(el.toLowerCase()) ?? []), el]), new Map())).get(lower) ?? [];

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** The particles' fixed numbers. `e` and `β` are an electron or a positron by the sign of their atomic number. */
const PARTICLE = Object.freeze({ n: { a: 1, z: 0 }, p: { a: 1, z: 1 }, α: { a: 4, z: 2 }, γ: { a: 0, z: 0 } });
const LEPTONS = new Set(['e', 'β']);

/** One spelling for every way a nuclear equation is typed or printed. */
export function nuclearText(raw) {
  return String(raw ?? '').normalize('NFC')
    .replace(/[‐‑‒–—−]/g, '-')
    // An excited nucleus's asterisk (21.3's ⁶⁰₂₇Co*): one spelling.
    .replace(/[∗⁎]/g, '*')
    .replace(/[₊₋₀-₉]+/g, (run) => `_${[...run].map((c) => (c === '₊' ? '+' : c === '₋' ? '-' : SUBSCRIPTS.indexOf(c))).join('')}`)
    .replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, (run) => `^${[...run].map((c) => (c === '⁺' ? '+' : c === '⁻' ? '-' : SUPERSCRIPTS.indexOf(c))).join('')}`)
    .replace(/\\(?:ce|text|mathrm)\b|[{}$]/g, '')
    .replace(/alpha/gi, 'α')
    .replace(/beta/gi, 'β')
    .replace(/gamma/gi, 'γ');
}

const ONE_WAY = /-->|->|==>|=>|→|⟶|=/g;
const EQUILIBRIUM = /<=>|<->|⇌|⇄|⟷|↔/;

/**
 * Every reading of one side, `[[species, …], …]`: a species is `{ coef, mass,
 * atomic, symbol, sign }` as typed (null where not typed). `anyCase` reads a
 * symbol in any capitals (the capitals verdict).
 */
function readSide(text, anyCase) {
  const out = [];
  const ws = (i) => {
    while (i < text.length && /\s/.test(text[i])) i += 1;
    return i;
  };
  const species = (start) => {
    const results = [];
    let i = ws(start);
    let coef = 1;
    const digits = /^\d+/.exec(text.slice(i));
    if (digits) {
      coef = Number(digits[0]);
      if (!coef) return results;
      i = ws(i + digits[0].length);
    }
    let mass = null;
    let atomic = null;
    let atomicText = null;
    for (let round = 0; round < 2; round += 1) {
      const up = /^\^\s*(\d+)/.exec(text.slice(i));
      const down = /^_\s*([+-]?)\s*(\d+)/.exec(text.slice(i));
      if (up && mass === null) {
        mass = Number(up[1]);
        i = ws(i + up[0].length);
      } else if (down && atomic === null) {
        atomic = Number(down[2]) * (down[1] === '-' ? -1 : 1);
        atomicText = `${down[1]}${down[2]}`;
        i = ws(i + down[0].length);
      } else {
        break;
      }
    }
    const symbols = [];
    const two = text.slice(i, i + 2);
    const one = text[i] ?? '';
    if (/^[A-Za-z]{2}$/.test(two)) {
      if (ELEMENTS.has(two)) symbols.push(two);
      else if (anyCase) symbols.push(...symbolsFolded(two.toLowerCase()));
    }
    if (/^[A-Za-z]$/.test(one)) {
      if (ELEMENTS.has(one)) symbols.push(one);
      else if (anyCase) symbols.push(...symbolsFolded(one.toLowerCase()));
      if (['n', 'p', 'e'].includes(one) || (anyCase && ['N', 'P', 'E'].includes(one))) symbols.push(one.toLowerCase());
    }
    if (['α', 'β', 'γ'].includes(one)) symbols.push(one);
    for (const symbol of new Set(symbols)) {
      const width = symbol.length;
      let after = i + width;
      // An element's nucleus in an excited state, marked by an asterisk after
      // its symbol (`Co*`, `Co^*`, 21.3's ⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co): read, and
      // counted as its ground state — the asterisk changes neither number.
      const star = ELEMENTS.has(symbol) && text.slice(i, after) === symbol ? /^\s*(?:\^\s*)?\*/.exec(text.slice(after)) : null;
      if (star) after += star[0].length;
      const base = { coef, mass, atomic, atomicText, symbol, sign: null, ...(star ? { excited: true } : {}) };
      results.push({ species: base, end: after });
      if (LEPTONS.has(symbol)) {
        // A sign after the letter (β+, β^-, e-): attached, or after a caret.
        const signed = /^(\^\s*([+-])|([+-]))/.exec(text.slice(after));
        if (signed) results.push({ species: { ...base, sign: (signed[2] || signed[3]) === '+' ? 1 : -1, caret: Boolean(signed[2]) }, end: after + signed[0].length });
      }
    }
    return results;
  };
  const walk = (start, done) => {
    if (out.length > 64) return;
    for (const { species: one, end } of species(start)) {
      const next = ws(end);
      if (next >= text.length) {
        out.push([...done, one]);
      } else if (text[next] === '+') {
        walk(next + 1, [...done, one]);
      }
    }
  };
  walk(0, []);
  return out;
}

/**
 * Resolve a typed species to its numbers: `{ ...typed, a, z, kind, missing,
 * wrong }`. `missing` is 'mass' (no mass number), 'atomic' (a mass number
 * and no atomic number), or null; `wrong` is 'atomic' (an element typed
 * with another's atomic number) or 'particle' (a particle typed with numbers
 * not its own). `kind` is what the species is without its mass number: an
 * element's symbol (H for the proton, He for the alpha particle), n, e-, e+,
 * γ, or 'e?' for an electron or positron with no sign at all.
 */
function resolve(typed) {
  const { symbol, mass, atomic, sign } = typed;
  if (PARTICLE[symbol]) {
    const { a, z } = PARTICLE[symbol];
    const kind = symbol === 'n' ? 'n' : symbol === 'γ' ? 'γ' : symbol === 'p' ? 'H' : 'He';
    // α and γ alone are complete, as the table prints them; n and p need their numbers.
    const bare = mass === null && atomic === null;
    if (bare && (symbol === 'α' || symbol === 'γ')) return { ...typed, a, z, kind, missing: null, wrong: null };
    if (mass === null) return { ...typed, a: null, z: atomic ?? z, kind, missing: 'mass', wrong: atomic !== null && atomic !== z ? 'particle' : null };
    const wrong = mass !== a || (atomic !== null && atomic !== z) ? 'particle' : null;
    return { ...typed, a: mass, z: atomic ?? z, kind, missing: atomic === null ? 'atomic' : null, wrong };
  }
  if (LEPTONS.has(symbol)) {
    // β alone is the beta particle, an electron; e alone is no species until
    // its numbers are typed (the table prints it only with them).
    const signed = sign ?? (atomic !== null && atomic !== 0 ? Math.sign(atomic) : null) ?? (symbol === 'β' && mass === null ? -1 : null);
    const kind = signed === 1 ? 'e+' : signed === -1 ? 'e-' : 'e?';
    const bare = mass === null && atomic === null;
    if (bare && symbol === 'β') return { ...typed, a: 0, z: signed, kind, missing: null, wrong: null };
    const wrongAtomic = atomic !== null && (Math.abs(atomic) !== 1 || (sign !== null && sign !== Math.sign(atomic)));
    if (mass === null) return { ...typed, a: null, z: signed, kind, missing: 'mass', wrong: wrongAtomic ? 'particle' : null };
    const wrong = mass !== 0 || wrongAtomic ? 'particle' : null;
    return { ...typed, a: mass, z: signed, kind, missing: atomic === null && sign === null ? 'atomic' : null, wrong };
  }
  const expected = atomicNumberOf(symbol);
  if (mass === null) return { ...typed, a: null, z: expected, kind: symbol, missing: 'mass', wrong: atomic !== null && atomic !== expected ? 'atomic' : null };
  if (atomic === null) return { ...typed, a: mass, z: expected, kind: symbol, missing: 'atomic', wrong: null };
  return { ...typed, a: mass, z: atomic, kind: symbol, missing: null, wrong: atomic !== expected ? 'atomic' : null };
}

/**
 * Every reading of a nuclear equation: `{ status: 'read'|'unread', readings:
 * [{ sides: [[species, …], [species, …]] }], arrows }`, each species resolved.
 */
export function readNuclear(raw, { anyCase = false } = {}) {
  const text = nuclearText(raw);
  if (EQUILIBRIUM.test(text)) return { status: 'unread', readings: [], arrows: 2 };
  const arrows = text.match(ONE_WAY) ?? [];
  if (arrows.length !== 1) return { status: 'unread', readings: [], arrows: arrows.length };
  const at = text.search(ONE_WAY);
  const sides = [text.slice(0, at), text.slice(at + arrows[0].length)].map((side) => readSide(side.trim(), anyCase).map((list) => list.map(resolve)));
  if (!sides[0].length || !sides[1].length) return { status: 'unread', readings: [], arrows: 1 };
  const readings = sides[0].flatMap((left) => sides[1].map((right) => ({ sides: [left, right] })));
  return { status: 'read', readings };
}

/** One species read alone (a "missing species" item): its readings, each resolved, or []. */
export function readNuclearSpecies(raw, { anyCase = false } = {}) {
  const text = nuclearText(raw).trim();
  if (!text || ONE_WAY.test(text)) return [];
  ONE_WAY.lastIndex = 0;
  return readSide(text, anyCase).filter((list) => list.length === 1 && list[0].coef === 1).map(([one]) => resolve(one));
}

const complete = (species) => !species.missing && !species.wrong && species.a !== null && species.z !== null;
const id = (species) => `${species.a}_${species.z}`;

/** A side as `{ 'A_Z': coefficient }`, duplicates added up. */
function tally(side, idOf = id) {
  const counts = {};
  for (const species of side) counts[idOf(species)] = (counts[idOf(species)] || 0) + species.coef;
  return counts;
}
const sameTally = (a, b) => {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((key) => (a[key] || 0) === (b[key] || 0));
};
const sameEquation = (reading, key) => reading.sides.every((side, i) => sameTally(tally(side), tally(key.sides[i])));
const allComplete = (reading) => reading.sides.flat().every(complete);

/** The totals of A and Z on each side. */
function totals(side) {
  return side.reduce((sum, species) => ({ a: sum.a + species.coef * species.a, z: sum.z + species.coef * species.z }), { a: 0, z: 0 });
}

/** A species in the book's print: `²⁷₁₃Al`, `4¹₀n`, `β⁺`, `α`. */
export function printSpecies(species) {
  const sup = (n) => [...String(n)].map((c) => SUPERSCRIPTS[c]).join('');
  const sub = (text) => [...String(text)].map((c) => (c === '+' ? '₊' : c === '-' ? '₋' : SUBSCRIPTS[c])).join('');
  const coef = species.coef === 1 ? '' : String(species.coef);
  const mass = species.mass === null ? '' : sup(species.mass);
  let low = '';
  if (species.atomic !== null) {
    // A lepton's atomic number is printed signed, as the book's table prints it (⁰₋₁e, ⁰₊₁e).
    low = sub(LEPTONS.has(species.symbol) && species.atomic > 0 ? `+${species.atomic}` : String(species.atomic));
  }
  const tail = species.sign === null ? '' : species.sign > 0 ? '⁺' : '⁻';
  return `${coef}${mass}${low}${species.symbol}${tail}${species.excited ? '*' : ''}`;
}

/** What the field shows a learner it has read, or '' when it reads nothing yet. */
export function previewNuclear(input) {
  const reading = readNuclear(input).readings[0];
  if (!reading) {
    const [one] = readNuclearSpecies(input);
    return one ? printSpecies(one) : '';
  }
  return reading.sides.map((side) => side.map(printSpecies).join(' + ')).join(' ⟶ ');
}

/** The key's canonical spelling, for a gate comparing a page key with a source answer: sorted `coef×A_Z` per side. */
export function nuclearCanon(text) {
  const { readings } = readNuclear(text);
  if (readings.length !== 1 || !allComplete(readings[0])) return null;
  return canonOf(readings[0]);
}
const canonOf = (reading) => reading.sides.map((side) => Object.entries(tally(side)).map(([key, n]) => `${n}×${key}`).sort().join(' + ')).join(' -> ');

/**
 * The nuclear equations a source answer prints, each `{ printed, canon }`
 * (canon null where the piece does not read or a number is not its
 * symbol's): split at `;` and `,`, and — where the source sets equations one
 * after another with nothing between (21.3's decay series, "… + ⁴₂He ²³⁰₉₀Th
 * ⟶ …") — where a symbol is followed by a prescript, which within one
 * equation never happens (a prescript stands before its symbol, after a `+`
 * or an arrow). Prose before a colon is cut ("conversion of a neutron to a
 * proton: ¹₀n ⟶ …").
 */
export function nuclearEquations(answer) {
  const text = nuclearText(answer).replace(/([A-Za-zαβγ])\s*(?=[\^_]\s*[+-]?\s*\d)/g, '$1 ; ');
  return text.split(/[;,]/)
    .map((piece) => piece.slice(piece.lastIndexOf(':') + 1).trim().replace(/[.]\s*$/, ''))
    .filter((piece) => (piece.match(ONE_WAY) ?? []).length === 1)
    .map((printed) => ({ printed, canon: nuclearCanon(printed) }));
}

/**
 * The species a "complete the equation by adding the missing species" stem
 * leaves out of a source equation (21.2: "²⁷₁₃Al + ⁴₂He ⟶ ? + ¹₀n" against
 * the answer's whole equation): each a formula canon (`^30_15P`), a
 * coefficient other than 1 written before it (`4^1_0n`). The source
 * equation's species, less every nuclide the stem prints, one for one.
 */
export function missingSpecies(answer, stem) {
  // The typing sentence's example (^14_6C) is no species of the stem.
  const asked = String(stem ?? '').split(/(?<=[.?!])\s+/).filter((sentence) => !/^Type\b/.test(sentence.trim())).join(' ');
  const printed = [...nuclearText(asked).matchAll(/(?<![\d^_])(\d*)\s*((?:\^\s*\d+\s*_\s*[+-]?\s*\d+|_\s*[+-]?\s*\d+\s*\^\s*\d+)\s*(?:[A-Z][a-z]?|[npeαβγ]))/g)]
    .map((match) => [match[1], nuclideCanon(match[2])]).filter(([, canon]) => canon)
    .map(([coef, canon]) => (coef && coef !== '1' ? `${coef}${canon}` : canon));
  // …and the source's own stem, whose MathML prescripts read as plain
  // numbers, the mass number first ("235 92 U ⟶ ? + 135 55 Cs + 4 1 0 n").
  {
    for (const [, coef, mass, atomic, symbol] of asked.normalize('NFC').replace(/[−–]/g, '-').matchAll(/(?<![\w.])(?:(\d+)\s+)?(\d+)\s+([+-]?\s*\d+)\s+([A-Z][a-z]?|[npeαβγ])(?![a-z])/g)) {
      const canon = nuclideCanon(`^${mass}_${atomic.replace(/\s+/g, '')}${symbol}`);
      if (canon) printed.push(coef && coef !== '1' ? `${coef}${canon}` : canon);
    }
  }
  return nuclearEquations(answer).filter((entry) => entry.canon).map(({ printed: equation }) => {
    const left = [...printed];
    const out = [];
    for (const species of readNuclear(equation).readings[0].sides.flat()) {
      const bare = nuclideCanon(printSpecies({ ...species, coef: 1 }));
      const canon = species.coef === 1 ? bare : `${species.coef}${bare}`;
      const at = left.indexOf(canon);
      if (at >= 0) left.splice(at, 1);
      else out.push(canon);
    }
    return out;
  });
}

/** One species' canon in the formula form's spelling (`^1_0n`, `^0_-1e`, `^4_2He`), or null. */
export function nuclideCanon(text) {
  const readings = readNuclearSpecies(text);
  if (readings.length !== 1 || !complete(readings[0])) return null;
  const [{ a, z }] = readings;
  const symbol = a === 1 && z === 0 ? 'n' : z === -1 || (a === 0 && z === 1) ? 'e' : z === 0 ? 'γ' : symbolOf(z);
  return `^${a}_${z > 0 && symbol === 'e' ? '+1' : z}${symbol}`;
}

// The messages, in the house voice of the formula and equation forms. None
// names a species of the key, or prints the answer.
export const NUCLEAR_EXAMPLES = Object.freeze(['^14_6C', '^9_4Be', '^24_11Na']);
export const NUCLEAR_ATOMIC_MISSING = 'Those are the right nuclides — now include each atomic number as well: type it after an underscore, as in <example>.';
export const NUCLEAR_MASS_MISSING = 'Each species needs its mass number and its atomic number: type them before every symbol, the mass number after ^ and the atomic number after _, as in <example>.';
export const NUCLEAR_WRONG_ATOMIC = 'An atomic number you typed is not its element’s — an element’s atomic number is fixed by its symbol: find the element in the periodic table.';
export const NUCLEAR_WRONG_PARTICLE = 'A particle is typed with numbers that are not its own: each particle’s mass number and atomic number are fixed, as the table of particles prints them.';
export const NUCLEAR_MASS_UNBALANCED = 'The mass numbers do not add to the same total on both sides.';
export const NUCLEAR_ATOMIC_UNBALANCED = 'The atomic numbers (the charges, for an electron or positron) do not add to the same total on both sides.';
export const NUCLEAR_BOTH_UNBALANCED = 'Neither the mass numbers nor the atomic numbers (the charges, for an electron or positron) add to the same total on both sides.';
export const NUCLEAR_MULTIPLE = 'That is balanced — now write it with the smallest whole-number coefficients.';
export const NUCLEAR_CAPITALS = 'Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter.';
export const NUCLEAR_UNREAD = 'That does not read as a nuclear equation. Type each species with its mass number after ^ and its atomic number after _, before the symbol, the species joined by + and the two sides by one arrow ->, with no charges or state symbols.';

/** A sentence's example: the first of NUCLEAR_EXAMPLES that is none of the keys' species. */
function example(sentence, keyIds) {
  const pick = NUCLEAR_EXAMPLES.find((candidate) => {
    const [one] = readNuclearSpecies(candidate);
    return one && !keyIds.has(id(one));
  }) ?? NUCLEAR_EXAMPLES[NUCLEAR_EXAMPLES.length - 1];
  return sentence.replace('<example>', pick);
}

/**
 * The kinds of a side, once each: a number typed before a symbol with no
 * caret reads as a coefficient ("27Al"), and is most often a mass number
 * typed without its caret, so the coefficients are not compared here; 'e?'
 * is either lepton.
 */
const kindTally = (side) => tally(side.map((species) => ({ ...species, coef: 1 })), (species) => species.kind);
const once = (counts) => Object.fromEntries(Object.keys(counts).map((kind) => [kind, 1]));
function sameKinds(reading, key) {
  return reading.sides.every((side, i) => {
    const typed = once(kindTally(side));
    const wanted = once(kindTally(key.sides[i]));
    // An electron or positron typed with no sign stands for either.
    let open = typed['e?'] || 0;
    delete typed['e?'];
    for (const lepton of ['e-', 'e+']) {
      const short = (wanted[lepton] || 0) - (typed[lepton] || 0);
      if (short > 0 && open >= short) {
        typed[lepton] = (typed[lepton] || 0) + short;
        open -= short;
      }
    }
    return !open && sameTally(typed, wanted);
  });
}

/** The verdict one reading of the response earns against the keys. */
function nuclearVerdict(reading, keys, keyIds) {
  const all = reading.sides.flat();
  if (all.some((species) => species.wrong === 'atomic')) return { status: 'incorrect', message: NUCLEAR_WRONG_ATOMIC };
  if (all.some((species) => species.wrong === 'particle')) return { status: 'incorrect', message: NUCLEAR_WRONG_PARTICLE };
  if (all.some((species) => species.missing === 'mass')) {
    return { status: keys.some((key) => sameKinds(reading, key)) ? 'form' : 'incorrect', message: example(NUCLEAR_MASS_MISSING, keyIds) };
  }
  if (all.some((species) => species.missing === 'atomic')) {
    // An electron or positron with neither sign nor atomic number: either.
    const filled = expandLeptons(reading);
    if (filled.some((one) => keys.some((key) => sameEquation(one, key)))) return { status: 'form', message: example(NUCLEAR_ATOMIC_MISSING, keyIds) };
    if (all.some((species) => species.z === null)) return { status: 'incorrect', message: example(NUCLEAR_ATOMIC_MISSING, keyIds) };
  }
  const [left, right] = reading.sides.map(totals);
  if (left.a !== right.a || left.z !== right.z) {
    return { status: 'incorrect', message: left.a !== right.a && left.z !== right.z ? NUCLEAR_BOTH_UNBALANCED : left.a !== right.a ? NUCLEAR_MASS_UNBALANCED : NUCLEAR_ATOMIC_UNBALANCED };
  }
  // The key with every coefficient multiplied by one whole number: the equation form's rule.
  for (const key of keys) {
    const factor = multipleOf(reading, key);
    if (factor > 1) return { status: 'form', message: NUCLEAR_MULTIPLE };
  }
  return { status: 'incorrect' };
}

function expandLeptons(reading) {
  let readings = [{ sides: [[], []] }];
  reading.sides.forEach((side, i) => {
    for (const species of side) {
      const options = species.z === null ? [-1, 1].map((z) => ({ ...species, z, missing: null })) : [{ ...species, missing: null }];
      readings = readings.flatMap((one) => options.map((option) => {
        const sides = one.sides.map((list) => [...list]);
        sides[i].push(option);
        return { sides };
      }));
    }
  });
  return readings;
}

/** The whole number every key coefficient is multiplied by to give the reading's, or 0. */
function multipleOf(reading, key) {
  let factor = 0;
  for (const i of [0, 1]) {
    const typed = tally(reading.sides[i]);
    const wanted = tally(key.sides[i]);
    if (Object.keys(typed).length !== Object.keys(wanted).length) return 0;
    for (const [species, n] of Object.entries(wanted)) {
      const ratio = (typed[species] || 0) / n;
      if (!Number.isInteger(ratio) || ratio < 1) return 0;
      if (factor && ratio !== factor) return 0;
      factor = ratio;
    }
  }
  return factor;
}

const RANK = (verdict) => (verdict.status === 'correct' ? 3 : verdict.status === 'form' ? 2 : verdict.message ? 1 : 0);

/*
 * A γ ray among the PRODUCTS (parent ruling, chapter 21 gate, December 11,
 * 2026): where a key prints none, a γ typed among the products is free — the
 * response is graded as if it were not typed, since a nucleus left excited
 * emits one and the γ changes neither total ("²³²₉₀Th + ¹₀n ⟶ ²³³₉₀Th + γ"
 * against ²³²₉₀Th + ¹₀n ⟶ ²³³₉₀Th). A γ among the reactants is not free.
 * Where the key prints a γ among its products, it is required: the response
 * without one is `form` (NUCLEAR_GAMMA_MISSING).
 */
const isGamma = (species) => species.symbol === 'γ' && !species.wrong && !species.missing;
const keyHasGamma = (key) => key.sides[1].some(isGamma);
/** The reading with every γ product dropped, or the reading itself where nothing else would be left. */
function gammaFree(reading) {
  const products = reading.sides[1].filter((species) => !isGamma(species));
  return products.length && products.length !== reading.sides[1].length ? { sides: [reading.sides[0], products] } : reading;
}
/** A reading against one key, the γ products dropped where the key prints none. */
const matches = (reading, key) => sameEquation(keyHasGamma(key) ? reading : gammaFree(reading), key);
export const NUCLEAR_GAMMA_MISSING = 'Those species are right — but the reaction also releases energy as the ray the question names: include it among the products.';

/**
 * Grade a typed nuclear equation against a key and its `accept` members
 * (each another key, graded as the key is).
 * @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }}
 */
export function checkNuclear(input, answer, { accept = '' } = {}) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const members = [answer, ...String(accept || '').split('|')].map((member) => member.trim()).filter(Boolean);
  const keys = members.flatMap((member) => readNuclear(member).readings.slice(0, 1)).filter(allComplete);
  if (!keys.length) return { status: 'incorrect' };
  const keyIds = new Set(keys.flatMap((key) => key.sides.flat().map(id)));
  const typed = readNuclear(input);
  const sound = typed.readings.filter(allComplete);
  if (sound.some((reading) => keys.some((key) => matches(reading, key)))) return { status: 'correct' };
  const folded = readNuclear(input, { anyCase: true }).readings.filter(allComplete);
  if (folded.some((reading) => keys.some((key) => matches(reading, key)))) return { status: 'form', message: NUCLEAR_CAPITALS };
  // A key that prints a γ product, typed without it: every other species the key's.
  const gammaKeys = keys.filter(keyHasGamma).map((key) => ({ sides: [key.sides[0], key.sides[1].filter((species) => !isGamma(species))] }));
  if (sound.some((reading) => !reading.sides[1].some(isGamma) && gammaKeys.some((key) => sameEquation(reading, key)))) return { status: 'form', message: NUCLEAR_GAMMA_MISSING };
  if (typed.status !== 'read') return { status: 'incorrect', message: NUCLEAR_UNREAD };
  // The other verdicts read the response with its γ products dropped where no key prints one.
  const anyGammaKey = keys.some(keyHasGamma);
  let best = null;
  for (const reading of typed.readings) {
    const verdict = nuclearVerdict(anyGammaKey ? reading : gammaFree(reading), keys, keyIds);
    if (!best || RANK(verdict) > RANK(best)) best = verdict;
  }
  return best;
}

// One species, for a "complete the equation by adding the missing species"
// item (answerForm="formula", keyed with a nuclide or a particle).
export const NUCLIDE_ATOMIC_MISSING = 'That is the right nuclide — now include its atomic number as well: type it after an underscore, as in ^14_6C.';
export const NUCLIDE_WRONG_ATOMIC = 'The atomic number you typed is not this element’s — find the element in the periodic table.';

/** Whether a formula key is a particle of the book's table that the formula reader cannot read, or prints as an element (¹₁H, ⁴₂He). */
export function isParticleKey(text) {
  const readings = readNuclearSpecies(text);
  if (readings.length !== 1 || !complete(readings[0])) return false;
  const [one] = readings;
  return ['n', 'p', 'e', 'α', 'β', 'γ'].includes(one.symbol) || (one.atomic !== null && ['1_1', '4_2'].includes(id(one)));
}

/**
 * Grade one typed species against a particle key (`¹₀n`, `⁰₋₁e`, `⁰₊₁e`,
 * `⁴₂He`, `¹₁H`): every writing of the particle is the key; the nuclide
 * rules of the formula form apply to the rest. Null when the response is not
 * a particle's writing and the key also reads as a formula (¹₁H, ⁴₂He): the
 * formula form grades it then, as before.
 */
export function checkParticle(input, keys, { formulaReads = false } = {}) {
  const keyReadings = keys.flatMap((member) => readNuclearSpecies(member)).filter(complete);
  if (!keyReadings.length) return null;
  const keyIds = new Set(keyReadings.map(id));
  const readings = readNuclearSpecies(input);
  const particleTyped = readings.some((one) => !ELEMENTS.has(one.symbol));
  if (formulaReads && !particleTyped) return null;
  if (readings.some((one) => complete(one) && keyIds.has(id(one)))) return { status: 'correct' };
  if (readNuclearSpecies(input, { anyCase: true }).some((one) => complete(one) && keyIds.has(id(one)))) return { status: 'form', message: NUCLEAR_CAPITALS };
  if (!readings.length) return formulaReads ? null : { status: 'incorrect', message: NUCLEAR_UNREAD_SPECIES };
  if (readings.some((one) => one.wrong === 'atomic')) return { status: 'incorrect', message: NUCLIDE_WRONG_ATOMIC };
  if (readings.some((one) => one.wrong === 'particle')) return { status: 'incorrect', message: NUCLEAR_WRONG_PARTICLE };
  const kinds = new Set(keyReadings.map((one) => one.kind));
  if (readings.some((one) => one.missing === 'atomic' && (keyIds.has(id(one)) || (one.z === null && [...keyIds].some((k) => k.startsWith(`${one.a}_`) && Math.abs(Number(k.split('_')[1])) === 1))))) {
    return { status: 'form', message: NUCLIDE_ATOMIC_MISSING };
  }
  if (readings.some((one) => one.missing === 'mass' && (kinds.has(one.kind) || (one.kind === 'e?' && (kinds.has('e-') || kinds.has('e+')))))) {
    return { status: 'incorrect', message: example(NUCLEAR_MASS_MISSING, keyIds) };
  }
  return { status: 'incorrect' };
}
export const NUCLEAR_UNREAD_SPECIES = 'That does not read as a nuclide or a particle. Type its mass number after ^ and its atomic number after _, before the symbol, as in ^14_6C.';

/** Why a nuclear KEY (or an accept member) cannot be graded, or null. `written: false` skips the print rule (a source's MathML). */
export function nuclearKeyProblem(answer, accept = '', { written = true } = {}) {
  const members = [answer, ...String(accept || '').split('|').map((entry) => entry.trim()).filter(Boolean)];
  const canons = [];
  for (const member of members) {
    const what = member === answer ? JSON.stringify(member) : `the accept member ${JSON.stringify(member)}`;
    const { readings } = readNuclear(member);
    if (!readings.length) return `${what} does not read as a nuclear equation with one arrow`;
    if (readings.length > 1) return `${what} reads more than one way — print a lepton's sign as a superscript (β⁺)`;
    const [reading] = readings;
    for (const species of reading.sides.flat()) {
      if (species.wrong === 'atomic') return `${what} prints the atomic number ${species.atomic} on ${species.symbol}, which is element ${atomicNumberOf(species.symbol)}`;
      if (species.wrong === 'particle') return `${what} prints ${printSpecies(species)}, numbers that are not the particle's`;
      if (species.missing) return `${what} prints ${printSpecies(species)} without its ${species.missing === 'mass' ? 'mass number' : 'atomic number'}`;
    }
    const [left, right] = reading.sides.map(totals);
    if (left.a !== right.a) return `${what} does not balance in mass number (${left.a} ⟶ ${right.a})`;
    if (left.z !== right.z) return `${what} does not balance in atomic number (${left.z} ⟶ ${right.z})`;
    const coefs = reading.sides.flat().map((species) => species.coef);
    if (coefs.reduce(gcd) > 1) return `${what}: the coefficients are not in lowest terms`;
    if (written && previewNuclear(member) !== member) return `${what} is not in the book's print, as a key is: write it ${JSON.stringify(previewNuclear(member))}`;
    const canon = nuclearCanon(member);
    if (canons.includes(canon)) return member === answer ? null : `${what} is the key's own equation in another writing, already graded correct`;
    // A γ product added to a key that prints none is free (checkNuclear), so already correct.
    if (member !== answer && canons.length && !keyHasGamma(readNuclear(answer).readings[0]) && reading.sides[1].some(isGamma) && canonOf(gammaFree(reading)) === canons[0]) {
      return `${what} is the key's own equation with a γ ray added, already graded correct`;
    }
    canons.push(canon);
  }
  return null;
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
