/**
 * check-chem — grading for a typed chemical FORMULA or EQUATION.
 *
 * Chemistry 2e keys about 60 answers that are a formula ("Mn₃(PO₄)₂",
 * "FeCl₃·2H₂O", "Se²⁻") and about 200 that are an equation ("2Na(s) +
 * 2H₂O(l) ⟶ 2NaOH(aq) + H₂(g)"), from chapter 2 on. Neither grader could
 * take them. The text grader lowercases and drops punctuation, so `CO`
 * would pass for `Co`, `No` for `NO`, and a hydrate for its anhydrous salt;
 * the math grader cannot take words at all, and MathLive has no formula
 * input. This module reads what a learner can type on a plain keyboard —
 * `Mn3(PO4)2`, `SO4^2-`, `2H2 + O2 -> 2H2O` — into the same structure the
 * key has, and compares structures.
 *
 * WHAT IS COMPARED
 *
 *   formula   correct   the same symbols, counts, grouping, charge, hydrate,
 *                       and mass number, in the same order
 *             form      the same atoms and charge, arranged differently
 *                       (`ClNa`, `Mn3P2O8`) — or the right letters with the
 *                       wrong capitals (`nacl`, `CO` typed as `Co`)
 *   equation  correct   the same species with the same coefficients on each
 *                       side, in any order within a side
 *             form      the same species, balanced by a multiple of the key's
 *                       coefficients (`4H2 + 2O2 -> 4H2O`), or with a state
 *                       symbol the key does not print
 *             incorrect anything else; the message says when the substances
 *                       are right and the equation is not balanced
 *
 * An equation's `accept` members are equations, each graded as the key is:
 * only the key under its other arrow, the water form / H⁺ form of the same
 * proton transfer, or the key with a substance under another formula the
 * module prints (checkEquation, chemKeyProblem).
 *
 * State symbols are optional in a response: `(s)`, `(l)`, `(g)`, `(aq)` are
 * compared only where the learner typed one.
 *
 * WHAT A LEARNER MAY TYPE
 *
 *   subscripts   plain digits, `_2`, or Unicode: `H2O`, `H_2O`, `H₂O`
 *   charges      after `^`, in Unicode, or bare at the end of the species,
 *                number or sign first: `SO4^2-`, `SO₄²⁻`, `SO42-`, `SO4-2`
 *   hydrate dot  `·`, `•`, `*`, or a full stop: `CuSO4.5H2O`
 *   arrows       `->`, `-->`, `→`, `⟶`, `=`; `<=>`, `⇌` for an equilibrium
 *   electrons    `e-`, `e^-`, `e⁻`
 *   mass number  before the symbol: `^14C`, `¹⁴C`, `14C` (a formula only)
 *   ligand       inside a complex's square brackets, the abbreviation as
 *                printed: `[Co(en)3]^3+`, `[Fe(ox)3]^3-`, `[Ca(EDTA)]^2-`
 *
 * A bare `SO42-` is ambiguous on its face (four oxygens and 2−, or forty-two
 * and 1−). The KEY is never ambiguous — the lint requires its charges as
 * superscripts — so a response is read every way its characters allow and
 * is right when one reading is the key's.
 *
 * Two more forms are dispatched from here (Chemistry 2e chapter 6): an
 * electron CONFIGURATION (`1s²2s²2p⁶`, `[Kr]5s²4d¹⁰`), read by
 * check-config.mjs, and an ORDERING (`Rb < Li < N < F`, `Si⁴⁺ < Al³⁺ < Ca²⁺
 * < K⁺`), read below: its members are formulas, read by `readSpecies`.
 * And one more (Section 6.3): a SET OF QUANTUM NUMBERS (`4 0 0 +1/2`), read
 * by check-quantum.mjs — not a formula at all, dispatched here so that every
 * caller of the chemistry forms (the field, the lint, the gates) meets it.
 * And one more (Section 12.3): a RATE LAW (`rate = k[NO]²[Cl₂]`), read by
 * check-rate.mjs, whose factors are formulas read by `readSpecies`.
 * And one more (Section 12.6): a MASS-ACTION EXPRESSION (`[F] =
 * (k₁[F₂]/k₋₁)¹⁄²`, `Kc = [NH₃]²/([N₂][H₂]³)`), read by check-mass.mjs.
 * And one more (Section 17.2): a CELL SCHEMATIC (`Mg(s) | Mg²⁺(aq) ‖
 * Ni²⁺(aq) | Ni(s)`), read by check-cell.mjs, whose species are formulas
 * read by `readSpecies`.
 *
 * And one more (Section 20.1): a CONDENSED STRUCTURAL FORMULA (`CH₃CH(OH)CH₃`,
 * `CH₂=CH₂`), read by check-condensed.mjs into the molecule's graph. An
 * equation reads a species written so too (`readEquation`, below).
 *
 * And one more (Section 21.2): a NUCLEAR EQUATION (`²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P +
 * ¹₀n`), read by check-nuclear.mjs species by species as mass number and
 * atomic number, each particle in every writing the book's table prints. A
 * particle keyed alone in a formula item (`¹₀n`, `⁰₋₁e`, "add the missing
 * species") is read there too (`checkFormula`).
 */
import {
  checkConfiguration, configurationCanon, configurationKeyProblem, isConfiguration, previewConfiguration,
} from './check-config.mjs';
import { checkQuantum, previewQuantum, quantumCanon, quantumKeyProblem } from './check-quantum.mjs';
import { checkRateLaw, previewRateLaw, rateLawCanon, rateLawKeyProblem } from './check-rate.mjs';
import { checkMassAction, massActionCanon, massActionKeyProblem, previewMassAction } from './check-mass.mjs';
import { cellCanon, cellKeyProblem, checkCell, isCellSchematic, previewCell } from './check-cell.mjs';
import {
  CONDENSED_ISOMER_MESSAGE, CONDENSED_BONDS_MESSAGE, checkCondensed, compositionOf, condensedCanon, condensedFormMessage, condensedKeyProblem,
  condensedText, previewCondensed, readCondensed,
} from './check-condensed.mjs';
import {
  checkNuclear, checkParticle, isParticleKey, nuclearCanon, nuclearKeyProblem, nuclideCanon, previewNuclear, readNuclearSpecies, printSpecies,
} from './check-nuclear.mjs';

export const ELEMENTS = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr '
  + 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg '
  + 'Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' '));

/** An element's atomic number: its place in the list above. */
const ATOMIC_NUMBER = new Map([...ELEMENTS].map((symbol, index) => [symbol, index + 1]));

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
// `=>` and `==>` are a keyboard's one-way arrow too (audit G7, November 24, 2026).
const ARROW = /<=>|<->|⇌|⇄|⟷|↔|-->|->|==>|=>|→|⟶|=/g;
const EQUILIBRIUM = /<=>|<->|⇌|⇄|⟷|↔/;
const STATES = new Set(['s', 'l', 'g', 'aq']);

export const CHEM_FORMS = Object.freeze(['formula', 'condensed', 'nuclear', 'equation', 'configuration', 'ordering', 'quantum-numbers', 'rate-law', 'mass-action', 'cell']);

/*
 * A fractional coefficient (Chemistry 2e 5.3: a formation equation is
 * written for ONE mole of its product, "4C(s, graphite) + 5H₂(g) + ½O₂(g) ⟶
 * C₂H₅OC₂H₅(l)"). A KEY prints it as the book does: the vulgar-fraction
 * glyph where Unicode has one (½, ¼, ¾, ⅓, …), otherwise its digits around
 * the fraction slash U+2044 (3⁄2) — `fractionText`, which the lint holds a
 * key to and the "Read as:" preview prints. A learner may type it any of
 * the ways a keyboard gives: 1/2, ½, 0.5, 3/2, 1.5, 1½.
 */
const FRACTION_GLYPHS = Object.freeze({
  '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5],
  '⅙': [1, 6], '⅚': [5, 6], '⅐': [1, 7], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8], '⅑': [1, 9], '⅒': [1, 10],
});
const GLYPH_OF = new Map(Object.entries(FRACTION_GLYPHS).map(([glyph, [top, bottom]]) => [`${top}/${bottom}`, glyph]));
const GLYPH_RE = new RegExp(`(\\d*)([${Object.keys(FRACTION_GLYPHS).join('')}])`, 'g');

/** A coefficient as the book prints it: `2`, `½`, `3⁄2`. */
export function fractionText(value) {
  if (Number.isInteger(value)) return String(value);
  for (let bottom = 2; bottom <= 12; bottom += 1) {
    const top = Math.round(value * bottom);
    if (Math.abs(top / bottom - value) < 1e-9) {
      const divisor = gcd(top, bottom);
      const key = `${top / divisor}/${bottom / divisor}`;
      return GLYPH_OF.get(key) ?? `${top / divisor}\u2044${bottom / divisor}`;
    }
  }
  return String(value);
}

/** One spelling for every way the characters of a formula are typed or printed. */
function prepare(raw) {
  return String(raw ?? '').normalize('NFC')
    // ½ and 1½ as n/d (a whole number before a glyph is a mixed number), the fraction slash as /.
    .replace(GLYPH_RE, (_, whole, glyph) => {
      const [top, bottom] = FRACTION_GLYPHS[glyph];
      return `${(Number(whole || 0) * bottom) + top}/${bottom}`;
    })
    .replace(/\u2044/g, '/')
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/[₀-₉]+/g, (run) => `_${[...run].map((c) => SUBSCRIPTS.indexOf(c)).join('')}`)
    .replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, (run) => `^${[...run].map((c) => (c === '⁺' ? '+' : c === '⁻' ? '-' : SUPERSCRIPTS.indexOf(c))).join('')}`)
    .replace(/\\(?:ce|text|mathrm)\b|[{}$]/g, '')
    // The source's MathML prints a fractional coefficient as "( 1 )/( 2 )".
    .replace(/\(\s*(\d+)\s*\)\s*\/\s*\(\s*(\d+)\s*\)/g, '$1/$2')
    // A learner's fraction in parentheses, (3/2)O2, and a mixed number typed
    // with a space, 1 1/2 O2 (audit G7, November 24, 2026: neither read).
    .replace(/\(\s*(\d+)\s*\/\s*(\d+)\s*\)/g, '$1/$2')
    .replace(/(?<![\d/.])(\d+)\s+(\d+)\s*\/\s*(\d+)/g, (_, whole, top, bottom) => `${Number(whole) * Number(bottom) + Number(top)}/${bottom}`)
    // A charge typed in parentheses after the caret: Fe^(3+), NO3^(-).
    .replace(/\^\(\s*(\d*)\s*([+-])\s*(\d*)\s*\)/g, '^$1$2$3')
    // …and with no caret, straight after the symbol: Tc(2+), 127I(-). It was
    // told to fix capitals that were right (review #34, #139, December 24, 2026).
    .replace(/(?<=[A-Za-z0-9)\]]\s*)\(\s*(?:(\d*)\s*([+-])|([+-])\s*(\d+))\s*\)/g, (_, size, sign, first, after) => `^${size ?? after}${sign ?? first}`)
    // Heat over the arrow is a condition, not a species.
    .replace(/(->|→|⟶)\s*Δ|Δ\s*(->|→|⟶)/g, '$1$2')
    .replace(/[·•∙⋅*]/g, '·');
}

/**
 * The ligand abbreviations a coordination formula is printed with (Chemistry
 * 2e 19.2: "[Co(en)₃]³⁺", "[Pt(en)₂Cl₂]Cl₂"), each with the atoms of the
 * ligand as it is bound: ethylenediamine H₂NCH₂CH₂NH₂, oxalate C₂O₄²⁻, and
 * EDTA⁴⁻ (O₂CCH₂)₂NCH₂CH₂N(CH₂CO₂)₂. Until December 10, 2026 a formula
 * holding one did not read, and its item was a self-check. An abbreviation
 * is read only inside a complex's square brackets — "ox" and "en" alone are
 * no formula — or anywhere in an equation, where the free ligand is a
 * species (`Ni^2+ + 3en -> [Ni(en)3]^2+`), and is one unit, as an element's symbol is: it is matched to
 * the key's as printed, so `[Co(en)3]^3+` is the key and the ligand written
 * out, `[Co(C2H8N2)3]^3+`, is the right atoms in another writing ("form").
 * "en" and "ox" are small letters, as printed; EDTA is read in either case.
 */
export const LIGANDS = Object.freeze({
  en: Object.freeze({ C: 2, H: 8, N: 2 }),
  ox: Object.freeze({ C: 2, O: 4 }),
  EDTA: Object.freeze({ C: 10, H: 12, N: 2, O: 8 }),
});
const LIGAND_AT = /^(?:en|ox|EDTA|edta)(?![a-z])/;
/** Whether a formula's text holds a ligand abbreviation inside a square bracket. */
export const hasLigandAbbreviation = (raw) => readSpecies(raw).some((reading) => reading.ligands);
const holdsLigand = (items) => items.some((item) => Boolean(item.lig) || (item.group ? holdsLigand(item.group) : false));

/**
 * Parse a run of symbols, groups, and counts from `text[start]`; null when it
 * does not read. `complex` is true inside a square bracket, where a ligand's
 * abbreviation reads.
 */
function parseBody(text, start, closer, complex = false) {
  const items = [];
  let i = start;
  while (i < text.length) {
    const c = text[i];
    if (closer && c === closer) return { items, end: i + 1 };
    let item = null;
    if (c === '(' || c === '[') {
      const inner = parseBody(text, i + 1, c === '(' ? ')' : ']', complex || c === '[');
      if (!inner || !inner.items.length) return null;
      item = { group: inner.items, bracket: c === '[' };
      i = inner.end;
    } else if (complex && LIGAND_AT.test(text.slice(i))) {
      const [typed] = LIGAND_AT.exec(text.slice(i));
      item = { lig: typed === 'edta' ? 'EDTA' : typed };
      i += typed.length;
    } else if (/[A-Z]/.test(c)) {
      const two = text.slice(i, i + 2);
      const symbol = /^[A-Z][a-z]$/.test(two) && ELEMENTS.has(two) ? two : c;
      if (!ELEMENTS.has(symbol)) return null;
      item = { el: symbol };
      i += symbol.length;
    } else {
      break;
    }
    const count = /^(_?)(\d+)/.exec(text.slice(i));
    if (count) {
      item.n = Number(count[2]);
      item.digits = count[2];
      item.marked = count[1] === '_';
      i += count[0].length;
      if (!item.n) return null;
    } else {
      item.n = 1;
    }
    items.push(item);
  }
  return closer ? null : { items, end: i };
}

const serialize = (items) => items.map((item) => `${item.el ?? item.lig ?? `(${serialize(item.group)})`}${item.n > 1 ? item.n : ''}`).join('');
/** As typed, square brackets kept: what the field shows back. */
const serializeShown = (items) => items.map((item) => `${item.el ?? item.lig ?? (item.bracket ? `[${serializeShown(item.group)}]` : `(${serializeShown(item.group)})`)}${item.n > 1 ? item.n : ''}`).join('');

/**
 * A group taken once is only grouping INSIDE AN EQUATION: `[Ag(NH₃)₂]⁺` is
 * `Ag(NH₃)₂⁺`, and `(NH₄)₂(Cr₂O₇)` is `(NH₄)₂Cr₂O₇` (Chemistry 2e 4.37(b)
 * prints the complex ion in brackets; it is as often written without them).
 * This is the `loose` spelling, used only where an equation's response
 * species is matched to the key's. `canon` keeps every group: a formula item
 * grades how the formula is written (`Ag(NH3)2+` for `[Ag(NH₃)₂]⁺` is "form",
 * the usual-grouping message), and the gates that read `chemCanon` must not
 * take the first words of "Ca(H₂PO₄)₂" for a key "CaH₂PO₄".
 */
const flatten = (items) => items.flatMap((item) => (item.group && item.n === 1 ? flatten(item.group) : [item.group ? { ...item, group: flatten(item.group) } : item]));

function addAtoms(items, times, atoms) {
  for (const item of items) {
    if (item.el) atoms[item.el] = (atoms[item.el] || 0) + item.n * times;
    else if (item.lig) for (const [el, n] of Object.entries(LIGANDS[item.lig])) atoms[el] = (atoms[el] || 0) + n * item.n * times;
    else addAtoms(item.group, item.n * times, atoms);
  }
  return atoms;
}

/** A species' sorted atom counts and charge as one comparable string. */
const compositionKey = (species) => `${Object.keys(species.atoms).sort().map((el) => `${el}${species.atoms[el]}`).join(' ')}|${species.charge}|${species.mass ?? ''}`;

const fraction = (text) => {
  const [top, bottom] = text.split('/').map(Number);
  return bottom ? top / bottom : top;
};

/**
 * Every reading of one species: `[{ canon, atoms, charge, mass, state, coef }]`,
 * empty when the text is not a formula. `equation` reads a leading number as
 * a coefficient; a formula reads it as a mass number. `ligands` reads a
 * ligand's abbreviation outside square brackets as well as inside them: an
 * equation does, and checkFormula does for a response to a key that holds one
 * (so "Co(en)3^3+" is told its brackets are missing, not its capitals).
 */
export function readSpecies(raw, { equation = false, ligands = equation } = {}) {
  let text = prepare(raw).replace(/\s+/g, '');
  if (!text) return [];
  let state = null;
  let allotrope = null;
  // "(s, graphite)": the allotrope rides with the state, and is compared
  // where both the key and the response name one (graphite is not diamond).
  // A state typed in capitals, (S) or (AQ), is the same state.
  const stateMatch = /\((s|l|g|aq)(?:,([a-z]+))?\)$/i.exec(text);
  // An allotrope named alone, C(graphite), is a solid's: (s, graphite)
  // (audit G7, November 24, 2026: it did not read).
  const allotropeOnly = stateMatch ? null : /\((graphite|diamond|rhombic|monoclinic|white|red)\)$/i.exec(text);
  if (stateMatch && STATES.has(stateMatch[1].toLowerCase())) {
    state = stateMatch[1].toLowerCase();
    allotrope = stateMatch[2] ? stateMatch[2].toLowerCase() : null;
    text = text.slice(0, stateMatch.index);
  } else if (allotropeOnly) {
    state = 's';
    allotrope = allotropeOnly[1].toLowerCase();
    text = text.slice(0, allotropeOnly.index);
  }
  let coef = 1;
  let mass = null;
  if (equation) {
    // A coefficient: a whole number, a fraction (1/2, and ½ or 3⁄2 as
    // prepare() spells them), or a decimal (0.5, 1.5, .5).
    const leading = /^(\d+\/\d+|\d+\.\d+|\.\d+|\d+)/.exec(text);
    if (leading) {
      coef = fraction(leading[1]);
      text = text.slice(leading[0].length);
      if (!coef) return [];
    }
  }
  // An electron: e-, e^-, e⁻.
  if (equation && /^e\^?-$/.test(text)) return [{ canon: 'e^-', loose: 'e^-', atoms: {}, charge: -1, mass: null, state, allotrope, coef }];
  // A nuclide's prescripts: the mass number, and below it the atomic number
  // where one is written (`^23_11Na`, `²³₁₁Na`).
  let atomic = null;
  const isotope = (equation ? /^\^(\d+)(?:_(\d+))?/ : /^\^?(\d+)(?:_(\d+))?(?=[A-Z([])/).exec(text);
  // The two prescripts are stacked in print, so either may be typed first:
  // `_11^23Na`, `_{11}^{23}Na`, `₁₁²³Na` (audit G6, November 24, 2026: the
  // atomic number first was "does not read as a formula").
  const lowFirst = isotope ? null : /^_(\d+)\^(\d+)(?=[A-Z([])/.exec(text);
  if (isotope) {
    mass = Number(isotope[1]);
    atomic = isotope[2] === undefined ? null : Number(isotope[2]);
    text = text.slice(isotope[0].length);
  } else if (lowFirst) {
    mass = Number(lowFirst[2]);
    atomic = Number(lowFirst[1]);
    text = text.slice(lowFirst[0].length);
  }
  const body = parseBody(text, 0, null, ligands);
  if (!body || !body.items.length) return [];
  let rest = text.slice(body.end);
  // A hydrate: ·5H2O. A full stop is the same dot when a formula follows it.
  let hydrate = null;
  const dot = /^[·.](\d*)(?=[A-Z(])/.exec(rest);
  if (dot) {
    const water = parseBody(rest, dot[0].length, null);
    if (!water || !water.items.length) return [];
    hydrate = { coef: Number(dot[1] || 1), items: water.items };
    rest = rest.slice(water.end);
    if (!hydrate.coef) return [];
  }
  // The charge, and the two ways a bare tail of digits and a sign can be read.
  const tails = [];
  const last = body.items[body.items.length - 1];
  const marked = /^\^(?:(\d*)([+-])|([+-])(\d*))$/.exec(rest);
  const signFirst = /^([+-])(\d+)$/.exec(rest);
  const bareSign = /^([+-])$/.exec(rest);
  if (!rest) {
    tails.push({ charge: 0 });
  } else if (marked) {
    const sign = marked[2] || marked[3];
    tails.push({ charge: Number(marked[1] || marked[4] || 1) * (sign === '+' ? 1 : -1) });
  } else if (signFirst && !hydrate) {
    tails.push({ charge: Number(signFirst[2]) * (signFirst[1] === '+' ? 1 : -1) });
  } else if (bareSign && !hydrate) {
    const sign = bareSign[1] === '+' ? 1 : -1;
    tails.push({ charge: sign });
    // "SO42-": the last digit of an unmarked count may be the charge's size.
    // The likelier reading goes first, for the preview: two digits split
    // (SO₄²⁻, Hg₂²⁺), and one digit after a lone symbol is its charge
    // (Fe³⁺, O²⁻) where after a group of atoms it is a count (MnO₄⁻, NH₄⁺).
    // A written count of 1 is never a count: `Al13+` is not Al₁³⁺ (Al³⁺) but
    // the "13+" the group number suggests, which Section 2.6 warns against
    // (audit G2, November 24, 2026). It reads only as thirteen atoms, 1+.
    if (last.digits && !last.marked && /[1-9]$/.test(last.digits) && last.digits.slice(0, -1) !== '1') {
      const split = { charge: Number(last.digits.slice(-1)) * sign, lastCount: Number(last.digits.slice(0, -1) || 1) };
      const lone = body.items.length === 1 && Boolean(last.el);
      // …and after a complex's square bracket ("[Zn(OH)4]2-", 19.2) the digit
      // is its charge: a bracket closes a complex ion, which carries one.
      if (last.digits.length > 1 || lone || last.bracket) tails.unshift(split); else tails.push(split);
    }
  } else {
    return [];
  }
  return tails.map((tail) => {
    const items = tail.lastCount === undefined ? body.items
      : [...body.items.slice(0, -1), { ...last, n: tail.lastCount }];
    const atoms = addAtoms(items, 1, {});
    if (hydrate) addAtoms(hydrate.items, hydrate.coef, atoms);
    const charge = tail.charge;
    const spell = (write, flat) => `${mass === null ? '' : `^${mass}`}${write(flat(items))}`
      + `${hydrate ? `·${hydrate.coef > 1 ? hydrate.coef : ''}${write(flat(hydrate.items))}` : ''}`
      + `${charge ? `^${Math.abs(charge) > 1 ? Math.abs(charge) : ''}${charge > 0 ? '+' : '-'}` : ''}`;
    const canon = spell(serialize, (list) => list);
    const loose = spell(serialize, flatten);
    const shown = spell(serializeShown, (list) => list);
    // The atomic number the species' one element has, when it is one
    // element: what a written atomic number is held to.
    const symbols = Object.keys(atoms);
    const expected = symbols.length === 1 ? ATOMIC_NUMBER.get(symbols[0]) ?? null : null;
    const ligands = holdsLigand(items);
    return { canon, loose, shown, atoms, charge, mass, atomic, expected, state, allotrope, coef, ligands };
  });
}

/** A reading in the book's own print: `Mn₃(PO₄)₂`, `SO₄²⁻`, `¹⁴C`. */
export function prettySpecies(species) {
  const sub = (digits) => [...String(digits)].map((d) => SUBSCRIPTS[d]).join('');
  const sup = (text) => [...String(text)].map((c) => (c === '+' ? '⁺' : c === '-' ? '⁻' : SUPERSCRIPTS[c])).join('');
  const body = (species.shown ?? species.canon)
    .replace(/^\^(\d+)/, (_, mass) => `${sup(mass)}${species.atomic === null || species.atomic === undefined ? '' : sub(species.atomic)}`)
    .replace(/\^(\d*[+-])$/, (_, charge) => sup(charge))
    .replace(/·(\d*)/, (_, n) => `·\u0000${n}\u0000`)
    .replace(/(?<![\u0000\d])(\d+)(?!\d*\u0000)/g, (_, n) => sub(n))
    .replace(/\u0000/g, '');
  const coef = species.coef === 1 ? '' : fractionText(species.coef);
  const state = species.state ? `(${species.state}${species.allotrope ? `, ${species.allotrope}` : ''})` : '';
  return `${coef}${species.canon === 'e^-' ? 'e⁻' : body}${state}`;
}

const flatLetters = (text) => prepare(text).replace(/[\s_^()[\]·.]/g, '').toLowerCase();

// Names no formula and no factor (November 14, 2026; until then a bare "Not quite").
// A condensed structure typed where the key names each element once
// ("CH3CH2CH=CHCH3" for C₅H₁₀, "HOO-" for HO₂⁻): "its usual order and
// grouping" did not say what to change (review #357, #587, December 24, 2026).
export const EACH_SYMBOL_ONCE = 'That has the right atoms — now write each element’s symbol once, followed by the number of its atoms.';
const ATOMS_FORM = 'That has the right atoms — now write the formula in its usual order and grouping.';
/** Whether a formula's text names some element more than once. */
const repeatsAnElement = (text) => {
  const symbols = String(text).match(/[A-Z][a-z]?/g) ?? [];
  return new Set(symbols).size !== symbols.length;
};
export const MULTIPLIED_FORMULA = 'That has the right elements in the right ratio, with every count multiplied up. Write the formula with the smallest whole numbers of atoms in that ratio.';

/** @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }} */
/**
 * The examples an ion's charge message gives — a cation and an anion — chosen
 * so that neither is the item's key nor shares an element with it: "as in
 * Ca2+ or Cl-" was said to a bare "Cl" against the key Cl⁻ (Chemistry 7.1).
 */
const ION_EXAMPLES = Object.freeze([['Ca2+', 'Cl-', ['Ca', 'Cl']], ['Mg2+', 'F-', ['Mg', 'F']], ['Na+', 'Br-', ['Na', 'Br']], ['K+', 'I-', ['K', 'I']]]);
export const ION_CHARGE_MESSAGE = 'An ion’s symbol ends with its charge: type it after the symbol, as in <cation> or <anion>.';
export const BARE_CHARGE_MESSAGE = 'That is a charge on its own. An ion’s symbol is the element’s symbol with the charge after it.';
export const UNSIGNED_CHARGE_MESSAGE = 'A charge carries its sign: type + or - after its number.';
/** The ion-charge sentence with examples that share no element with any key reading. */
export function ionChargeMessage(keyReadings) {
  const used = new Set(keyReadings.flatMap((key) => Object.keys(key.atoms)));
  const [cation, anion] = ION_EXAMPLES.find(([, , elements]) => elements.every((element) => !used.has(element))) ?? ION_EXAMPLES[ION_EXAMPLES.length - 1];
  return ION_CHARGE_MESSAGE.replace('<cation>', cation).replace('<anion>', anion);
}
/** Whether a response is a charged key's atoms followed by the charge's size with no sign ("O2" for O²⁻). */
function unsignedCharge(input, keyReadings) {
  const typed = String(input ?? '').normalize('NFKC').replace(/[\s^_]/g, '');
  return keyReadings.some((key) => key.charge && key.mass === null && typed === `${key.canon.split('^')[0]}${Math.abs(key.charge)}`);
}


// Coordination formulas (Chemistry 2e 19.2–19.3; the rendered-page readers,
// December 10, 2026). None names an element, a ligand, or a number.
export const BRACKETS_MESSAGE = 'That has the right atoms — now put the complex in square brackets: the metal and its ligands inside, its charge or other ions outside.';
export const CHARGE_INSIDE_BRACKET_MESSAGE = 'That is the right complex — now write its charge after the closing square bracket, outside it.';
export const CHARGE_PLACE_MESSAGE = 'A complex’s charge goes after its closing square bracket, outside it.';
export const LIGAND_ABBREVIATION_MESSAGE = 'That has the right atoms — now write the ligand by its abbreviation, as the question prints it.';
export const LIGAND_CAPITALS_MESSAGE = 'Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter, and a ligand’s abbreviation is typed as the question prints it.';
export const COMPLEX_ION_ALONE_MESSAGE = 'That is the complex ion alone. The answer is the whole compound: add the ions outside the square brackets that balance its charge.';
/** A formula's text with subscripts and superscripts as typed digits, no spaces or underscores. */
const flatFormula = (raw) => prepare(raw).replace(/[_\s]/g, '');
/** The top-level square-bracket groups of a formula's text, each with its brackets. */
const bracketGroups = (text) => text.match(/\[[^[\]]*\]/g) ?? [];
// Ions a salt of one complex is written with, and their charges: enough to
// give the complex its charge from what stands outside its brackets.
const COUNTER_IONS = [
  ['ClO4', -1], ['NO3', -1], ['SCN', -1], ['CN', -1], ['OH', -1], ['Cl', -1], ['Br', -1], ['I', -1], ['F', -1],
  ['SO4', -2], ['CO3', -2], ['C2O4', -2], ['PO4', -3],
  ['NH4', 1], ['Li', 1], ['Na', 1], ['K', 1], ['Rb', 1], ['Cs', 1], ['Mg', 2], ['Ca', 2], ['Ba', 2],
];
/**
 * The complex ion of a salt key written with ONE square-bracket group and
 * one counter-ion outside it ("[Co(H₂O)₆]Cl₂", "K[Ag(CN)₂]",
 * "[Co(NH₃)₆](NO₃)₃"), as text with the charge the counter-ions give it
 * ("[Co(H2O)6]^2+"), or null.
 */
function complexIonOfSalt(key) {
  const text = flatFormula(key);
  const groups = bracketGroups(text);
  if (groups.length !== 1 || /\^/.test(text)) return null;
  const outside = text.replace(groups[0], '');
  for (const [ion, charge] of COUNTER_IONS) {
    const match = new RegExp(`^(?:\\(${ion}\\)(\\d+)|${ion}(\\d*))$`).exec(outside);
    if (!match) continue;
    const total = -charge * Number(match[1] || match[2] || 1);
    return `${groups[0]}^${Math.abs(total) === 1 ? '' : Math.abs(total)}${total > 0 ? '+' : '-'}`;
  }
  return null;
}
/** Each bracket group's atoms, as a sorted list of composition strings (null where a group does not read). */
const groupCompositions = (text) => bracketGroups(text).map((group) => {
  const [reading] = readSpecies(group.slice(1, -1), { ligands: true });
  return reading ? Object.keys(reading.atoms).sort().map((el) => `${el}${reading.atoms[el]}`).join(' ') : null;
}).sort();

// A key that prints a nuclide with both numbers (²³₁₁Na, ³⁴₁₄Si, ⁴⁵₂₅Mn⁺;
// the rendered-page readers of 21.1 and 21.2, December 11, 2026): the
// messages give the both-numbers writing the stem's closing gives, never the
// mass-number-only "14C". The example is a nuclide of none of the key's
// elements. Neither names anything of the key.
export const ISOTOPE_MASS_MESSAGE = 'A symbol for one isotope carries its mass number: type it before the symbol, as in 14C.';
export const NUCLIDE_NUMBERS_MESSAGE = 'A symbol for one isotope carries its mass number and its atomic number: type the mass number after ^ and the atomic number after _, before the symbol, as in <example>.';
export const NUCLIDE_UNREAD_MESSAGE = 'That does not read as a nuclide. Type the mass number after ^ and the atomic number after _, before the symbol, as in <example>.';
const NUCLIDE_EXAMPLES = Object.freeze([['^14_6C', 'C'], ['^9_4Be', 'Be'], ['^24_11Na', 'Na']]);
function nuclideMessage(sentence, keyReadings) {
  const used = new Set(keyReadings.flatMap((key) => Object.keys(key.atoms)));
  const [example] = NUCLIDE_EXAMPLES.find(([, element]) => !used.has(element)) ?? NUCLIDE_EXAMPLES[NUCLIDE_EXAMPLES.length - 1];
  return sentence.replace('<example>', example);
}
/**
 * A mass number no isotope of the element has — below its atomic number, or
 * past three times it and ten (the heaviest known isotopes of an element stay
 * well inside: ⁷H, ¹⁰He, ²⁹⁴Og) — is two numbers typed run together
 * ("3414Si", "4525Mn+"), not a nuclide.
 */
const impossibleMass = (mass, z) => mass !== null && z !== null && (mass < z || mass > 3 * z + 10);

export function checkFormula(input, answer, { accept = '' } = {}) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const keys = [answer, ...String(accept || '').split('|')].map((member) => member.trim()).filter(Boolean);
  const keyReadings = keys.flatMap((member) => readSpecies(member).slice(0, 1));
  // A particle of the book's table keyed alone (21.2's "add the missing
  // species": ¹₀n, ⁰₋₁e, ⁰₊₁e, and ⁴₂He or ¹₁H printed with both numbers):
  // every writing of the particle is the key (check-nuclear.mjs). A response
  // to ⁴₂He or ¹₁H that is no particle's writing is graded below, as before.
  const particles = keys.filter(isParticleKey);
  if (particles.length) {
    const verdict = checkParticle(input, particles, { formulaReads: keyReadings.length > 0 });
    if (verdict) return verdict;
  }
  // The key's atoms followed by its charge's size with no sign — "O2" for
  // O²⁻, "Al3" or "Al^3" for Al³⁺ (Chemistry 7.1's checker): read as O₂, or
  // as nothing, it was a bare "incorrect". Said what is missing, never which sign.
  if (unsignedCharge(input, keyReadings)) return { status: 'incorrect', message: UNSIGNED_CHARGE_MESSAGE };
  // A charge typed alone — "3-", "-3", "2+", "+2", "3−" — against an ion's
  // symbol (7.1: "Predict the charge … Enter the ion’s symbol."): told the
  // symbol is missing, never which element or charge.
  if (/^\s*[+\-−–]?\s*\d*\s*[+\-−–]?\s*$/.test(String(input ?? '')) && /[+\-−–]/.test(String(input)) && keyReadings.some((key) => key.charge)) {
    return { status: 'incorrect', message: BARE_CHARGE_MESSAGE };
  }
  // A complex's charge typed inside its closing bracket ("[Zn(OH)4^2-]"): did
  // not read, and was told to fix its capitals. Moved outside, it is the key.
  if (/\]\s*$/.test(String(input ?? ''))) {
    // The charge's digits, or its sign alone ("[Ag(NH3)2+]": the 2 is a count).
    const moved = [/\^?\s*(\d*\s*[+\-−–])\s*\]\s*$/, /\^?\s*([+\-−–])\s*\]\s*$/].map((re) => String(input).replace(re, ']^$1')).filter((text) => text !== String(input));
    if (moved.some((text) => readSpecies(text).some((reading) => keyReadings.some((key) => key.canon === reading.canon)))) {
      return { status: 'form', message: CHARGE_INSIDE_BRACKET_MESSAGE };
    }
    // Another complex or charge, written the same way: still wrong, and told where a charge goes.
    if (!readSpecies(input).length && moved.some((text) => readSpecies(text).length)) return { status: 'incorrect', message: CHARGE_PLACE_MESSAGE };
  }
  // A key printed with a ligand's abbreviation: the abbreviation is read in
  // the response wherever it stands, so a missing bracket is told as one.
  const abbreviated = keyReadings.some((key) => key.ligands);
  const bothNumbers = keyReadings.some((key) => key.mass !== null && key.atomic !== null);
  const readings = readSpecies(input, { ligands: abbreviated });
  if (!readings.length) {
    // Bonds drawn: a structure, not a formula, and read as one.
    if (/[=#≡]/.test(String(input))) {
      const structure = readCondensed(input);
      if (structure.status === 'read' || structure.status === 'ambiguous') {
        const right = keyReadings.find((key) => !key.charge && key.mass === null && compositionOf(key.atoms) === compositionOf(structure.atoms));
        if (!right) return { status: 'incorrect' };
        return { status: 'form', message: repeatsAnElement(right.canon) ? ATOMS_FORM : EACH_SYMBOL_ONCE };
      }
    }
    if (keys.some((member) => flatLetters(member) === flatLetters(input))) {
      return { status: 'form', message: abbreviated ? LIGAND_CAPITALS_MESSAGE : 'Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter.' };
    }
    // A key that prints a nuclide with both numbers: told how a nuclide is
    // typed, not how a compound's formula is ("15", "silicon-34"). Incorrect,
    // as the formula form's unreadable response is.
    if (bothNumbers) return { status: 'incorrect', message: nuclideMessage(NUCLIDE_UNREAD_MESSAGE, keyReadings) };
    return { status: 'incorrect', message: 'That does not read as a formula. Type element symbols with their capitals and subscripts as plain numbers, like Ca3(PO4)2.' };
  }
  const matched = readings.flatMap((reading) => keyReadings.filter((key) => key.canon === reading.canon).map((key) => ({ reading, key })));
  if (matched.length) {
    // A nuclide's atomic number is its element's. One typed wrong is wrong
    // whatever the key prints; one left out is the right nuclide, short of
    // what a key that prints both numbers asks for.
    const sound = matched.filter(({ reading }) => reading.atomic === null || reading.expected === null || reading.atomic === reading.expected);
    if (!sound.length) return { status: 'incorrect', message: 'The atomic number you typed is not this element’s — find the element in the periodic table.' };
    if (sound.some(({ reading, key }) => key.atomic === null || reading.atomic !== null)) return { status: 'correct' };
    return { status: 'form', message: 'That is the right nuclide — now include its atomic number as well: type it after an underscore, as in ^14_6C.' };
  }
  // The key's element under a mass number no isotope has: the two numbers
  // typed run together ("3414Si" for ³⁴₁₄Si) — the nuclide sentence, incorrect.
  if (bothNumbers && readings.some((reading) => keyReadings.some((key) => key.atomic !== null && reading.expected !== null && reading.expected === key.expected && impossibleMass(reading.mass, reading.expected)))) {
    return { status: 'incorrect', message: nuclideMessage(NUCLIDE_UNREAD_MESSAGE, keyReadings) };
  }
  // A coordination key ("[Zn(OH)₄]²⁻", "K[Ag(CN)₂]") typed without its
  // square brackets, and nothing else changed.
  const bracketed = keys.filter((member) => bracketGroups(flatFormula(member)).length);
  const typedText = flatFormula(input);
  if (bracketed.length && !/\[/.test(typedText)) {
    const stripped = bracketed.flatMap((member) => readSpecies(flatFormula(member).replace(/[[\]]/g, ''), { ligands: true }).slice(0, 1));
    if (readings.some((reading) => stripped.some((key) => key.canon === reading.canon))) return { status: 'form', message: BRACKETS_MESSAGE };
  }
  // The complex ion of a salt key typed alone, with the charge the key's
  // counter-ions give it ("[Co(H2O)6]^2+" for [Co(H₂O)₆]Cl₂). Another
  // complex, or another charge, is not read.
  const ions = bracketed.map(complexIonOfSalt).filter(Boolean).flatMap((ion) => readSpecies(ion).slice(0, 1));
  if (readings.some((reading) => reading.charge && ions.some((ion) => ion.canon === reading.canon))) {
    return { status: 'form', message: COMPLEX_ION_ALONE_MESSAGE };
  }
  if (readings.some((reading) => keyReadings.some((key) => compositionKey(key) === compositionKey(reading)))) {
    // The right atoms around other metals or ligands — a coordination or
    // ionization isomer ("[Cr(NH3)6][Co(CN)6]" for [Co(NH₃)₆][Cr(CN)₆]) — is
    // another compound, and so is an unbracketed writing of a key whose
    // atoms the brackets divide between ions: plainly incorrect.
    if (bracketed.length) {
      const same = bracketed.some((member) => {
        const keyText = flatFormula(member);
        if (/\[/.test(typedText)) return groupCompositions(keyText).join('|') === groupCompositions(typedText).join('|');
        return bracketGroups(keyText).length === 1 && keyText.replace(/\^.*$/, '').replace(bracketGroups(keyText)[0], '') === '';
      });
      if (!same) return { status: 'incorrect' };
      // The key's ligand abbreviation written out as its atoms
      // ("[Co(C2H8N2)3]^3+" for [Co(en)₃]³⁺): the same complex, told which
      // writing is asked, never which ligand.
      if (/\[/.test(typedText) && abbreviated && readings.every((reading) => !reading.ligands)) {
        return { status: 'form', message: LIGAND_ABBREVIATION_MESSAGE };
      }
    }
    const once = !bracketed.length && repeatsAnElement(input)
      && keyReadings.some((key) => compositionKey(key) === compositionKey(readings.find((reading) => compositionKey(key) === compositionKey(reading)) ?? { atoms: {} }) && !repeatsAnElement(key.canon));
    return { status: 'form', message: once ? EACH_SYMBOL_ONCE : ATOMS_FORM };
  }
  // The right atoms without what the key's symbol carries beside them — an
  // ion typed without its charge, a nuclide typed without its mass number.
  // Still wrong (the charge or the mass number is what the item asks for),
  // but said: a bare "incorrect" sent learners back to the atoms they had
  // right (Chemistry 2.3, 2.5, 2.6). Neither message gives the number.
  const atomsOf = (species) => Object.keys(species.atoms).sort().map((el) => `${el}${species.atoms[el]}`).join(' ');
  const bare = (test) => readings.some((reading) => keyReadings.some((key) => atomsOf(key) === atomsOf(reading) && test(reading, key)));
  if (bare((reading, key) => key.mass !== null && key.atomic !== null && reading.mass === null)) {
    return { status: 'incorrect', message: nuclideMessage(NUCLIDE_NUMBERS_MESSAGE, keyReadings) };
  }
  if (bare((reading, key) => key.mass !== null && reading.mass === null)) {
    return { status: 'incorrect', message: ISOTOPE_MASS_MESSAGE };
  }
  if (bare((reading, key) => Boolean(key.charge) && !reading.charge && (key.mass === null) === (reading.mass === null))) {
    return { status: 'incorrect', message: ionChargeMessage(keyReadings) };
  }

  // Every count a whole-number multiple of the key's, the key itself the
  // simplest ratio: a molecular formula typed where the empirical formula is
  // asked (C2H2 for CH on Chemistry 2.4), or an ionic formula not reduced
  // (Na2Cl2). The reader does not know which the item asks, so the sentence
  // says what is true of both; it is said only against a key in lowest
  // terms, where "the smallest whole numbers" IS the key — never against
  // Li₂O₂ or Hg₂Cl₂, whose formulas are not their simplest ratios.
  const multiplied = (reading, key) => {
    if (reading.charge || key.charge || reading.mass !== null || key.mass !== null) return false;
    const elements = Object.keys(key.atoms);
    if (elements.length < 2 || Object.keys(reading.atoms).length !== elements.length) return false;
    const factor = (reading.atoms[elements[0]] ?? 0) / key.atoms[elements[0]];
    return Number.isInteger(factor) && factor >= 2
      && elements.every((el) => reading.atoms[el] === factor * key.atoms[el])
      && elements.map((el) => key.atoms[el]).reduce((a, b) => gcd(a, b)) === 1;
  };
  if (readings.some((reading) => keyReadings.some((key) => multiplied(reading, key)))) {
    return { status: 'incorrect', message: MULTIPLIED_FORMULA };
  }
  return { status: 'incorrect' };
}

/** Split one side of an equation into species texts, every way its plus signs allow. */
function sideSplits(side) {
  const spaced = side.split(/\s+\+\s+/).map((part) => part.trim());
  const splits = [spaced];
  // No spaces typed: a plus followed by the start of a species separates,
  // unless the next character is another plus (then it is a charge).
  const compact = side.replace(/\s+/g, '');
  // Tried beside a split at spaced signs too: "8H+(aq)+5e-" after a spaced one.
  if (compact.includes('+')) {
    const parts = [];
    let current = '';
    for (let i = 0; i < compact.length; i += 1) {
      const c = compact[i];
      const next = compact[i + 1] ?? '';
      if (c === '+' && current && /[\dA-Z([e]/.test(next) && !/^\d*$/.test(compact.slice(i + 1))
        // A state symbol follows a charge, never a plus between substances:
        // "2Al^3+(aq)" (review #469, December 24, 2026: a right equation typed
        // without spaces was "not an equation" wherever it held a dissolved cation).
        && !/^\((?:s|l|g|aq)[,)]/i.test(compact.slice(i + 1))) {
        parts.push(current);
        current = '';
      } else {
        current += c;
      }
    }
    parts.push(current);
    if (parts.length > spaced.length) splits.push(parts);
  }
  return splits;
}

/**
 * A species of an equation written as a condensed structural formula
 * (Chemistry 2e chapter 20: `CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O`). One whose text
 * holds a bond sign, or names an element more than once (`CH₃CH₂OH`,
 * `CH₃COOH`), is read by its connections when it is neutral, holds carbon,
 * and reads as exactly one structure: its `canon` is then the structure's
 * (`G:` and check-condensed's canonical string), so every writing of the
 * molecule is one species and an isomer is another. Any other species is
 * read as before. `text` is the species as typed, coefficient and state cut.
 */
const BOND_SIGN = /[=#≡]|[A-Za-z\d)]-(?=[A-Z(])/;
function condensedSpecies(part, readings) {
  let text = String(part).replace(/\s+/g, '');
  let state = null;
  let allotrope = null;
  const stateMatch = /\((s|l|g|aq)\)$/i.exec(text);
  if (stateMatch) {
    state = stateMatch[1].toLowerCase();
    text = text.slice(0, stateMatch.index);
  }
  let coef = 1;
  const leading = /^(\d+\/\d+|\d+\.\d+|\.\d+|\d+)(?=[A-Z(])/.exec(text);
  if (leading) {
    coef = fraction(leading[1]);
    text = text.slice(leading[0].length);
    if (!coef) return [];
  }
  const salt = carboxylateSalt(text);
  // `printed` keeps the formula's own canon, which `ionsOf` splits into ions.
  if (salt && readings.length) return readings.slice(0, 1).map((species) => ({ ...species, canon: salt, loose: salt, printed: species.canon }));
  const symbols = text.replace(/[\d_^()=#≡+\-]/g, ' ').match(/[A-Z][a-z]?/g) ?? [];
  if (!BOND_SIGN.test(text) && new Set(symbols).size === symbols.length) return readings;
  if (readings.some((reading) => reading.charge) || /[\^+]/.test(text) || /-$/.test(text)) return readings;
  const reading = readCondensed(text);
  if (reading.status !== 'read' || !reading.atoms.C) return readings;
  const graph = `G:${reading.graphs[0]}`;
  const shown = condensedText(text).replace(/-/g, '').replace(/#/g, '≡');
  if (readings.length) {
    // Already a formula: the same reading, compared by its structure.
    return readings.slice(0, 1).map((species) => ({ ...species, canon: graph, loose: graph, shown, graph: reading.graphs[0] }));
  }
  return [{
    canon: graph, loose: graph, shown, atoms: reading.atoms, charge: 0, mass: null, atomic: null, expected: null,
    state, allotrope, coef, ligands: false, graph: reading.graphs[0],
  }];
}

/**
 * A salt of a carboxylic acid written whole, the metal before or after the
 * carboxylate in parentheses and the carboxylate written -COO or -CO₂
 * (`Ca(CH₃CH₂COO)₂`, `(CH₃CH₂CO₂)₂Ca`; Chemistry 2e 20.3's printed 51(b)):
 * one canon for every such writing — the metal, the two counts, and the
 * structure of the acid the carboxylate is, read by check-condensed — or
 * null. Only an equation species is read so; a carboxylate whose acid does
 * not read as one structure (`C₂H₅COO`, a carbon count) is not.
 */
const NONMETALS = new Set(['H', 'He', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Si', 'P', 'S', 'Cl', 'Ar', 'As', 'Se', 'Br', 'Kr', 'Te', 'I', 'Xe', 'At', 'Rn']);
function carboxylateSalt(text) {
  const plainText = String(text).replace(/_/g, '');
  const match = /^([A-Z][a-z]?)(\d*)\(([^()]+?)(COO|CO2)\)(\d*)$/.exec(plainText)
    ?? (/^\(([^()]+?)(COO|CO2)\)(\d*)([A-Z][a-z]?)(\d*)$/.exec(plainText) ?? []).slice(0);
  if (!match.length) return null;
  const [metal, metalCount, chain, , groupCount] = match[0].startsWith('(')
    ? [match[4], match[5], match[1], match[2], match[3]]
    : [match[1], match[2], match[3], match[4], match[5]];
  if (NONMETALS.has(metal)) return null;
  const acid = readCondensed(`${chain}COOH`);
  if (acid.status !== 'read' || acid.graphs.length !== 1) return null;
  return `S:${metal}${metalCount || '1'}:${groupCount || '1'}:G:${acid.graphs[0]}`;
}

/** One species of an equation: its formula readings, or its structure (condensedSpecies); [] when neither reads. */
const readEquationSpecies = (part) => condensedSpecies(part, readSpecies(part, { equation: true })).map((reading) => ({ ...reading, text: part }));

/**
 * `{ sides: [[readings…], [readings…]], equilibrium }` for every way the text
 * splits; [] when it is not an equation. A bare `=` beside another arrow is
 * a double bond (`CH3CH2OH -> CH2=CH2 + H2O`); with no other arrow, each
 * bare `=` is tried as the arrow, the others as bonds.
 */
function readEquation(raw) {
  const text = prepare(raw);
  const arrows = [...text.matchAll(ARROW)];
  // The source prints a bond spaced ("CH 3 CH = CHCH 3"): its neighbours are read past spaces.
  const bond = (match) => match[0] === '=' && /[A-Za-z\d)]\s*$/.test(text.slice(0, match.index)) && /^\s*[A-Z(]/.test(text.slice(match.index + 1));
  let choices = arrows;
  if (arrows.length > 1) {
    const others = arrows.filter((match) => match[0] !== '=');
    if (others.length > 1) return [];
    choices = others.length ? others : arrows;
    choices = choices.filter((choice) => arrows.every((match) => match === choice || bond(match)));
  }
  if (!choices.length) return [];
  const out = [];
  for (const choice of choices) {
    const at = choice.index;
    const arrow = choice[0];
    const equilibrium = EQUILIBRIUM.test(arrow);
    // "OH-->2H2O" typed without spaces: the first hyphen of "-->" may be the
    // charge of the species before a "->".
    const cuts = [[text.slice(0, at), text.slice(at + arrow.length)]];
    if (arrow === '-->') cuts.push([text.slice(0, at + 1), text.slice(at + 3)]);
    for (const [left, right] of cuts) {
      for (const leftParts of sideSplits(left)) {
        for (const rightParts of sideSplits(right)) {
          const sides = [leftParts, rightParts].map((parts) => parts.map(readEquationSpecies));
          if (sides.every((side) => side.length && side.every((readings) => readings.length))) out.push({ sides, equilibrium });
        }
      }
    }
  }
  return out;
}

/**
 * A printed equation's balance, for a lint (chemistry-ch17.mjs): `read` when
 * the text is one equation every species of which reads, `balanced` when some
 * reading of it balances in atoms and charge.
 */
export function equationBalance(raw) {
  const equations = readEquation(raw);
  return { read: equations.length > 0, balanced: equations.some((equation) => balances(equation)) };
}

/**
 * Does some species of the equation read as a condensed structure
 * (`condensedSpecies`: neutral, holds carbon, a bond sign or an element named
 * twice)? The typing guide under an equation field asks for the condensed
 * writing by it (text-in.js; December 10, 2026).
 */
export function equationHasStructure(raw) {
  return readEquation(raw).some((equation) => equation.sides.flat().some((readings) => readings.some((reading) => reading.graph)));
}

/** Assign each key species one response species that can be read as it; null when the side differs. */
function matchSide(keySide, responseSide, id = (species) => species.loose ?? species.canon) {
  if (keySide.length !== responseSide.length) return null;
  const used = new Set();
  const pairs = [];
  const place = (index) => {
    if (index === keySide.length) return true;
    const key = keySide[index][0];
    for (let j = 0; j < responseSide.length; j += 1) {
      if (used.has(j)) continue;
      const reading = responseSide[j].find((candidate) => id(candidate) === id(key));
      if (!reading) continue;
      used.add(j);
      pairs.push({ key, reading });
      if (place(index + 1)) return true;
      used.delete(j);
      pairs.pop();
    }
    return false;
  };
  return place(0) ? pairs : null;
}

/** Atom and charge totals of one side, coefficients applied. */
function sideTotals(side) {
  const totals = { charge: 0 };
  for (const [species] of side) {
    totals.charge += species.charge * species.coef;
    for (const [el, n] of Object.entries(species.atoms)) totals[el] = (totals[el] || 0) + n * species.coef;
  }
  return totals;
}

const sameTotals = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => Math.abs((a[k] || 0) - (b[k] || 0)) < 1e-9);

/*
 * H⁺ and H₃O⁺ are one hydrogen ion (Chemistry 2e 4.2, decided for chapter 4).
 * The half-reaction method balances hydrogen "by adding H⁺ ions", and the
 * answer key prints H₃O⁺ in some answers and H⁺ in others, so a learner who
 * follows the module writes the other notation from the key's. Where the key
 * or the response holds either ion, both are compared after each H₃O⁺ is read
 * as H⁺ + H₂O on its own side, the hydrogen ions and waters of a side are
 * added up, and water common to both sides is cancelled. Nothing else is
 * cancelled: a complete ionic equation keeps its spectator ions.
 */
const PROTON = 'H^+';
const HYDRONIUM = 'H3O^+';
const WATER = 'H2O';
const single = (readings, canon) => readings.length === 1 && readings[0].canon === canon;
const holdsHydrogenIon = (equation) => equation.sides.some((side) => side.some((readings) => single(readings, PROTON) || single(readings, HYDRONIUM)));

function asProtons(equation) {
  const sides = equation.sides.map((side) => {
    const out = [];
    const held = new Map();
    const add = (species) => {
      const same = held.get(species.canon);
      if (same) {
        same.coef += species.coef;
        same.state = same.state ?? species.state;
        return;
      }
      const copy = { ...species };
      held.set(copy.canon, copy);
      out.push([copy]);
    };
    for (const readings of side) {
      if (single(readings, HYDRONIUM)) {
        const [ion] = readings;
        add({ ...ion, canon: PROTON, loose: PROTON, shown: PROTON, atoms: { H: 1 }, expected: 1 });
        // The water's state is not printed with the ion: it is left free.
        add({ ...ion, canon: WATER, loose: WATER, shown: WATER, atoms: { H: 2, O: 1 }, charge: 0, expected: null, state: null });
      } else if (single(readings, PROTON) || single(readings, WATER)) {
        add(readings[0]);
      } else {
        out.push(readings);
      }
    }
    return out;
  });
  const [left, right] = sides.map((side) => side.find((readings) => single(readings, WATER))?.[0]);
  if (left && right) {
    const common = Math.min(left.coef, right.coef);
    left.coef -= common;
    right.coef -= common;
  }
  return { ...equation, sides: sides.map((side) => side.filter((readings) => readings[0].coef > 1e-9)) };
}

/**
 * One species' spelling with H₃O⁺ read as H⁺, nothing else changed — the
 * rename alone, with no water added or cancelled. A cell schematic reads its
 * species through it (check-cell.mjs, December 3, 2026): a schematic has no
 * water to balance.
 */
export const asHydrogenIon = (canon) => (canon === HYDRONIUM ? PROTON : canon);

/** The equation with H₃O⁺ renamed H⁺ and no water added or cancelled: the substances as typed, in one notation. */
const renamedProtons = (equation) => ({
  ...equation,
  sides: equation.sides.map((side) => side.map((readings) => readings.map((r) => (r.canon === HYDRONIUM ? { ...r, canon: asHydrogenIon(r.canon), loose: PROTON } : r)))),
});

/** Whether some reading of each species makes the response balance as typed. */
function balances(response) {
  const pick = (side, choices) => side.map((readings, i) => [readings[choices[i]]]);
  const options = (side) => side.reduce((all, readings) => all.flatMap((choice) => readings.map((_, j) => [...choice, j])), [[]]).slice(0, 64);
  return options(response.sides[0]).some((l) => options(response.sides[1]).some((r) => sameTotals(sideTotals(pick(response.sides[0], l)), sideTotals(pick(response.sides[1], r)))));
}

/*
 * The other solution (Chemistry 2e 4.2, chapter 4). The half-reaction method
 * balances with H⁺ and converts to a basic solution last (adding OH⁻ to both
 * sides, H⁺ + OH⁻ ⟶ H₂O, cancelling water), so a learner who stops early
 * writes the right reaction in acid against a key in base, or the reverse.
 * Each side is split into its other species, which must be the key's, side
 * for side, in one ratio (spectators never cancel), and the medium species:
 * with H⁺ written as H₂O − OH⁻, the net water and the net hydroxide across
 * the arrow must be the key's in the same ratio. Only when one equation holds
 * OH⁻ and the other H⁺ or H₃O⁺ in its place, and only for a response that
 * balances; never `correct`.
 */
const HYDROXIDE = 'OH^-';
const MEDIUM_SPECIES = new Set([PROTON, HYDROXIDE, WATER]);
// Two sentences, chosen by what the key holds: a question about a proton
// transfer names no solution, so the sentence names the ion the answer has
// (November 30, 2026; until then "write it for the solution the question names").
export const OTHER_SOLUTION_ACID = 'That is balanced, but it is written with OH⁻ where the answer has H⁺ (or H₃O⁺). Write it with H⁺ (or H₃O⁺) and no OH⁻.';
export const OTHER_SOLUTION_BASE = 'That is balanced, but it is written with H⁺ (or H₃O⁺) where the answer has OH⁻. Write it with OH⁻ and no H⁺.';

/** Every choice of one reading per species (at most 64), as plain species lists. */
function choices(equation) {
  const side = (readings) => readings.reduce((all, options) => all.flatMap((chosen) => options.map((option) => [...chosen, option])), [[]]).slice(0, 64);
  return side(equation.sides[0]).flatMap((left) => side(equation.sides[1]).map((right) => [left, right]));
}

/** `{ core: [Map, Map], water, hydroxide, acid, base }` of sides already read as H⁺ (asProtons). */
function mediumView(sides) {
  const core = [new Map(), new Map()];
  let water = 0;
  let hydroxide = 0;
  let acid = false;
  let base = false;
  sides.forEach((side, i) => {
    const sign = i ? 1 : -1;
    for (const species of side) {
      const id = species.loose ?? species.canon;
      if (!MEDIUM_SPECIES.has(id)) {
        core[i].set(id, (core[i].get(id) || 0) + species.coef);
      } else if (id === PROTON) {
        acid = true;
        water += sign * species.coef;
        hydroxide -= sign * species.coef;
      } else if (id === HYDROXIDE) {
        base = true;
        hydroxide += sign * species.coef;
      } else {
        water += sign * species.coef;
      }
    }
  });
  return { core, water, hydroxide, acid, base };
}

/** The other-solution sentence for the key's medium, or null. */
function otherSolution(key, responses) {
  const keyView = mediumView(asProtons(key).sides.map((side) => side.map(([species]) => species)));
  // A key whose H⁺ (or OH⁻) is only a spectator, the same on both sides, has no medium to convert.
  if (keyView.acid === keyView.base || Math.abs(keyView.hydroxide) < 1e-9) return null;
  const found = responses.some((response) => {
    const read = asProtons(response);
    return choices(read).some((sides) => {
      const view = mediumView(sides);
      if (view.acid === view.base || view.acid === keyView.acid) return false;
      // Balanced as typed, in the reading chosen.
      if (!sameTotals(sideTotals(sides[0].map((s) => [s])), sideTotals(sides[1].map((s) => [s])))) return false;
      let ratio = null;
      for (let i = 0; i < 2; i += 1) {
        if (view.core[i].size !== keyView.core[i].size) return false;
        for (const [id, coef] of keyView.core[i]) {
          if (!view.core[i].has(id)) return false;
          const r = view.core[i].get(id) / coef;
          if (ratio === null) ratio = r;
          else if (Math.abs(r - ratio) > 1e-9) return false;
        }
      }
      if (ratio === null) return false;
      return Math.abs(view.water - keyView.water * ratio) < 1e-9 && Math.abs(view.hydroxide - keyView.hydroxide * ratio) < 1e-9;
    });
  });
  if (!found) return null;
  return keyView.acid ? OTHER_SOLUTION_ACID : OTHER_SOLUTION_BASE;
}

/*
 * The arrow is part of the equation (decided after chapter 4, for chapter
 * 13): `⟶` says the reaction is written as going to completion, `⇌` that it
 * reaches equilibrium. A response with the key's substances, coefficients,
 * and states under the other arrow is not `correct`; it is told which arrow,
 * and nothing about the reaction that the key's own arrow does not say.
 * `=` is the one-way arrow, as it is everywhere else.
 */
// It says nothing about the reaction (November 30, 2026): an item may key a
// proton transfer with ⟶ that the book elsewhere writes with ⇌.
export const ONE_WAY_ARROW = 'Those are the right substances and coefficients — now write the equation with a single arrow (->), as the answer does.';
export const EQUILIBRIUM_ARROW = 'Those are the right substances and coefficients — now write the equation with the equilibrium arrow (<=>): this reaction does not go to completion.';

/*
 * A formula written as the simplest ratio of its atoms (Chemistry 2e 4.2:
 * P₄ + 5O₂ ⟶ 2P₂O₅ against the key's P₄O₁₀). The response balances, and its
 * species are the key's, side for side, except that one or more is the key's
 * formula divided through by a whole number — atoms and charge alike, so
 * 2Hg⁺ for Hg₂²⁺ is the same slip. Never `correct`: the chapter prints the
 * molecular formula, and Section 3.2 is where the two are told apart. The
 * sentence names no substance.
 */
const SIMPLEST_RATIO = 'That balances, but one formula is an empirical formula — the simplest ratio of its atoms. Write that substance’s molecular formula, a whole-number multiple of it.';
// The same slip on an element (4P for P₄, 2O for O₂) is not an empirical
// formula, and is told as what it is.
const SEPARATE_ATOMS = 'That balances, but one element is written as separate atoms. Write it as the molecule it exists as.';

/** The whole number n ≥ 2 with `whole` = n × `part` in every atom and in charge, or 0. */
function multipleOf(whole, part) {
  const elements = Object.keys(whole.atoms);
  if (!elements.length || elements.length !== Object.keys(part.atoms).length) return 0;
  if ((whole.mass ?? null) !== (part.mass ?? null)) return 0;
  const n = whole.atoms[elements[0]] / (part.atoms[elements[0]] || NaN);
  if (!Number.isInteger(n) || n < 2) return 0;
  if (!elements.every((el) => part.atoms[el] * n === whole.atoms[el])) return 0;
  return part.charge * n === whole.charge ? n : 0;
}

/** The sentence for a response that is the key with a formula divided through, or null. */
function simplestRatioFormula(key, responses) {
  const keySides = key.sides.map((side) => side.map(([species]) => species));
  let compound = false;
  const found = responses.some((response) => choices(response).some((sides) => {
    if (!sameTotals(sideTotals(sides[0].map((s) => [s])), sideTotals(sides[1].map((s) => [s])))) return false;
    let divided = false;
    let dividedCompound = false;
    const matched = [0, 1].every((i) => {
      if (sides[i].length !== keySides[i].length) return false;
      const used = new Set();
      const place = (index) => {
        if (index === keySides[i].length) return true;
        const wanted = keySides[i][index];
        for (let j = 0; j < sides[i].length; j += 1) {
          if (used.has(j)) continue;
          const typed = sides[i][j];
          const same = (typed.loose ?? typed.canon) === (wanted.loose ?? wanted.canon);
          const part = !same && multipleOf(wanted, typed) > 0;
          if (!same && !part) continue;
          used.add(j);
          if (place(index + 1)) {
            if (part) {
              divided = true;
              // A polyatomic ion of one element (Hg₂²⁺) is a formula, not a gas's molecule.
              if (Object.keys(wanted.atoms).length > 1 || wanted.charge !== 0) dividedCompound = true;
            }
            return true;
          }
          used.delete(j);
        }
        return false;
      };
      return place(0);
    });
    if (matched && divided && dividedCompound) compound = true;
    return matched && divided;
  }));
  if (!found) return null;
  return compound ? SIMPLEST_RATIO : SEPARATE_ATOMS;
}

/*
 * Electrons (Chemistry 2e 4.2, the half-reaction method). A bare `e` or `2e`
 * is not a species, so the line did not read as an equation and the learner
 * was sent to the arrow; and a half-reaction typed with every substance and
 * no electrons was plainly wrong. Each is told what is missing.
 */
const ELECTRON = 'e^-';
const BARE_ELECTRON = 'An electron carries its charge: type it as e-, as in 2e-.';
const NO_ELECTRONS = 'Those are the right substances, but a half-reaction also shows the electrons transferred: add e- to the side that balances the charge.';

const typedBareElectron = (input) => prepare(input)
  .split(/<=>|<->|⇌|⇄|⟷|↔|-->|->|==>|=>|→|⟶|=|\+/)
  .some((part) => /^\s*\d*\s*e\s*$/.test(part));

function missingElectrons(key, responses) {
  const isElectron = ([species]) => species.canon === ELECTRON;
  if (!key.sides.some((side) => side.some(isElectron))) return false;
  const bare = key.sides.map((side) => side.filter((readings) => !isElectron(readings)));
  return responses.some((response) => !response.sides.some((side) => side.some((readings) => readings.some((r) => r.canon === ELECTRON)))
    && [0, 1].every((i) => matchSide(bare[i], response.sides[i]) !== null));
}

// A state the learner typed is compared, and one that differs is not the
// key's equation — AgCl(aq) is not the precipitate. But a state is never
// required, and the old sentence ("now check the state symbols, or leave
// them out") did not say the rest was right or that leaving them out is
// allowed rather than a dodge: a learner who typed Ca(OH)2(s) from 4.2's own
// solubility table, against the source's (aq), read it as a wrong equation
// (November 14, 2026). It names no substance.
export const STATE_DIFFERS = 'The substances and coefficients are right. A state symbol you typed differs from the answer’s: check each one, or leave them out — state symbols are optional.';

// A response that balances as a whole-number multiple of a key with a
// fractional coefficient (Chemistry 2e 5.3, a formation equation: 8C + 10H₂
// + O₂ ⟶ 2C₂H₅OC₂H₅ for the key's 4C + 5H₂ + ½O₂ ⟶ C₂H₅OC₂H₅). It names no
// substance (the grader does not know which one the question counts).
export const ONE_MOLE = 'That balances, but the question asks for the equation written for one mole, so a coefficient may be a fraction. Type a fraction as 1/2.';

/** A typed state agrees with the key's where both print one; an allotrope is compared where both name one. */
const stateAgrees = ({ key: k, reading }) => !reading.state || !k.state
  || (reading.state === k.state && (!reading.allotrope || !k.allotrope || reading.allotrope === k.allotrope));

/**
 * The equation as typed, with the same species written twice on one side
 * added up (`H2O + H2O` is `2H2O`, as asProtons does for water) and nothing
 * else changed: no H₃O⁺ split, no water cancelled.
 */
function asTyped(equation) {
  return {
    ...equation,
    sides: equation.sides.map((side) => {
      const out = [];
      const held = new Map();
      for (const readings of side) {
        if (readings.length !== 1) {
          out.push(readings);
          continue;
        }
        const [species] = readings;
        const same = held.get(species.canon);
        if (same) {
          same.coef += species.coef;
          same.state = same.state ?? species.state;
          continue;
        }
        const copy = { ...species };
        held.set(copy.canon, copy);
        out.push([copy]);
      }
      return out;
    }),
  };
}

/** Whether both sides hold the same species with the same coefficients (`H⁺ ⟶ H⁺`). */
function sameBothSides(equation) {
  const pairs = matchSide(equation.sides[0], equation.sides[1]);
  return Boolean(pairs) && pairs.every(({ key, reading }) => Math.abs(key.coef - reading.coef) < 1e-9);
}

/*
 * A degenerate key (November 30, 2026). asProtons reads H₃O⁺ as H⁺ + H₂O and
 * cancels water, so `H₂O(l) + H⁺(aq) ⟶ H₃O⁺(aq)` and `H₃O⁺(aq) ⟶ H⁺(aq) +
 * H₂O(l)` (Chemistry 2e 14.1) both read as H⁺ ⟶ H⁺, and `H+ -> H+`, `H3O+ ->
 * H3O+`, and the reverse equation were graded correct. When the key read
 * through asProtons has the same species and coefficients on both sides, the
 * item — its key and every `accept` member — is compared as typed (asTyped):
 * H₃O⁺ and H⁺ are different species. A member that is itself such an
 * equation is compared as typed too, as it would be were it the key. And a
 * response with the same species and coefficients on both sides is never
 * `correct` against any key.
 */
const degenerateThroughProtons = (equation) => sameBothSides(asProtons(equation));

/** The `|`-separated members of an `accept` list. */
const acceptMembers = (accept) => String(accept || '').split('|').map((member) => member.trim()).filter(Boolean);

/*
 * An equation's `accept` (November 30, 2026, the narrow ruling): each member
 * is graded exactly as a key is, and is only the key under the other arrow,
 * the water form / H⁺ form of the same proton transfer, or (December 1,
 * 2026) the key with a substance under another formula the module prints
 * (chemKeyProblem).
 * A response is `correct` against the key or any member; otherwise the best
 * of the candidates' verdicts stands — `form`, then `incorrect` with a
 * message, then a bare `incorrect`, the key's own first among equals. An
 * arrow sentence is never returned while some candidate carries the other
 * arrow with the same substances: that candidate grades the response
 * `correct`, which returns first.
 *
 * @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }}
 */
export function checkEquation(input, answer, { accept = '' } = {}) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const key = readEquation(answer)[0];
  if (!key) return { status: 'incorrect' };
  const responses = readEquation(input);
  if (!responses.length) {
    if (typedBareElectron(input)) return { status: 'incorrect', message: BARE_ELECTRON };
    return { status: 'incorrect', message: 'That does not read as an equation. Type it on one line with a plus sign between substances and -> for the arrow, like 2H2 + O2 -> 2H2O.' };
  }
  // The same species and coefficients on both sides as typed is no reaction:
  // never correct, and not told it is near any key.
  if (responses.every((typed) => sameBothSides(asTyped(typed)))) return { status: 'incorrect' };
  const itemAsTyped = degenerateThroughProtons(key);
  const candidates = [key, ...acceptMembers(accept).map((member) => readEquation(member)[0]).filter(Boolean)];
  // A DIRECT verdict — the response matched a candidate's own substances
  // side for side (its arrow, a state, the coefficients, one mole; or the
  // right substances unbalanced) — outranks, from any candidate, a FALLBACK
  // (the other solution, a simplest-ratio formula, missing electrons,
  // another writing of a formula): the water form typed doubled against a
  // key in H⁺ with that form in `accept` is told its coefficients, never to
  // drop OH⁻. Among direct verdicts form comes before incorrect with a
  // message; a fallback is returned only when no candidate gives a direct
  // verdict. The key's own comes first among equals.
  const rank = (verdict) => (verdict.status === 'form' ? 2 : verdict.message ? 1 : 0);
  let direct = null;
  let fallback = null;
  for (const candidate of candidates) {
    const { fallback: isFallback, ...verdict } = gradeEquation(candidate, responses, itemAsTyped || degenerateThroughProtons(candidate));
    if (verdict.status === 'correct') return verdict;
    if (isFallback) fallback = fallback ?? verdict;
    else if (rank(verdict) > 0 && (!direct || rank(verdict) > rank(direct))) direct = verdict;
  }
  // A structure of the key's written another way that the reader does not
  // take for it — its molecular formula, or an isomer (chapter 20).
  const structural = structuralVerdict(candidates, responses, itemAsTyped);
  if (structural) return structural;
  if (direct ?? fallback) return direct ?? fallback;
  // Last of all, and only for a response nothing else has a word for: the
  // item's molecular equation written with ions.
  if (ionicWriting(candidates, responses)) return { status: 'form', message: MOLECULAR_FORM };
  return { status: 'incorrect' };
}

/** A species' text with its coefficient and state cut: what check-condensed reads. */
const speciesBody = (text) => String(text ?? '').replace(/\s+/g, '').replace(/\((?:s|l|g|aq)\)$/i, '').replace(/^(?:\d+\/\d+|\d+\.\d+|\.\d+|\d+)(?=[A-Z(])/, '');

/*
 * An equation whose key holds a species read by its structure (chapter 20,
 * `condensedSpecies`): a response that would be the key were each of its
 * species that has a key structure's atoms that structure. Such a species
 * written as a molecular formula, or in a writing that is no structure
 * (C2H5OH), holds the answer open with the condensed sentence; one that is
 * another structure of those atoms — an isomer — is incorrect, said so;
 * one that reads as more than one structure, the key's among them, is told
 * to type its bonds. Never `correct`; null when no species differs so.
 */
function structuralVerdict(candidates, responses, typedOnly) {
  const structures = candidates.flatMap((candidate) => candidate.sides.flat().map((readings) => readings[0]).filter((species) => species.graph));
  if (!structures.length) return null;
  const order = { isomer: 3, formula: 2, bonds: 1 };
  let worst = null;
  for (const response of responses) {
    let kind = null;
    const sides = response.sides.map((side) => side.map((readings) => readings.map((species) => {
      if (species.charge || structures.some((key) => key.canon === species.canon)) return species;
      const key = structures.find((candidate) => compositionOf(candidate.atoms) === compositionOf(species.atoms));
      if (!key) return species;
      let here = 'formula';
      if (species.graph) here = 'isomer';
      else {
        const reading = readCondensed(speciesBody(species.text));
        if (reading.status === 'ambiguous' && reading.graphs.includes(key.graph)) here = 'bonds';
        else if (reading.status === 'read' || reading.status === 'ambiguous') here = 'isomer';
      }
      if (!kind || order[here] > order[kind]) kind = here;
      return { ...species, canon: key.canon, loose: key.loose, graph: key.graph };
    })));
    if (!kind) continue;
    const substituted = { ...response, sides };
    if (candidates.some((candidate) => gradeEquation(candidate, [substituted], typedOnly || degenerateThroughProtons(candidate)).status === 'correct')) {
      if (!worst || order[kind] > order[worst]) worst = kind;
    }
  }
  if (worst === 'isomer') return { status: 'incorrect', message: CONDENSED_ISOMER_MESSAGE };
  if (worst === 'formula') {
    const keyReadings = structures.map((key) => ({ graphs: [key.graph], atoms: key.atoms }));
    return { status: 'form', message: condensedFormMessage(keyReadings) };
  }
  if (worst === 'bonds') return { status: 'form', message: CONDENSED_BONDS_MESSAGE };
  return null;
}

/** One candidate's verdict on a response's readings; `typedOnly` compares as typed (no H⁺/H₃O⁺ reading). */
function gradeEquation(key, responses, typedOnly) {
  const hydrogenIon = !typedOnly && (holdsHydrogenIon(key) || responses.some(holdsHydrogenIon));
  const comparedKey = hydrogenIon ? asProtons(key) : typedOnly ? asTyped(key) : key;
  const compare = (typed) => (hydrogenIon ? asProtons(typed) : typedOnly ? asTyped(typed) : typed);
  let best = { status: 'incorrect' };
  for (const typed of responses) {
    const response = compare(typed);
    const left = matchSide(comparedKey.sides[0], response.sides[0]);
    const right = matchSide(comparedKey.sides[1], response.sides[1]);
    // The right substances: the same species on each side, read in one
    // notation before water is cancelled, or in the compared form after.
    const sameSubstances = Boolean(left && right)
      || (hydrogenIon && [0, 1].every((i) => matchSide(renamedProtons(key).sides[i], renamedProtons(typed).sides[i]) !== null));
    if (left && right) {
      const pairs = [...left, ...right];
      const ratios = pairs.map(({ key: k, reading }) => reading.coef / k.coef);
      // `(s)` typed for the key's `(s, graphite)` agrees: the state symbol
      // is s, and a response that leaves every state out is right, so one
      // that types the state without the allotrope is no less right. An
      // allotrope typed is compared: `(s, diamond)` is not graphite.
      const statesAgree = pairs.every(stateAgrees);
      if (ratios.every((ratio) => Math.abs(ratio - 1) < 1e-9)) {
        if (statesAgree && typed.equilibrium !== key.equilibrium) {
          return { status: 'form', message: key.equilibrium ? EQUILIBRIUM_ARROW : ONE_WAY_ARROW };
        }
        // `H+ -> H+` is never right, whatever the key (one reading of a response that reads two ways).
        if (statesAgree && !sameBothSides(asTyped(typed))) return { status: 'correct' };
        if (statesAgree) continue;
        best = { status: 'form', message: STATE_DIFFERS };
        continue;
      }
      if (ratios.every((ratio) => Math.abs(ratio - ratios[0]) < 1e-9)) {
        // A key with a fractional coefficient is written for one mole, so
        // "smallest whole-number coefficients" is the wrong advice there.
        const fractional = pairs.some(({ key: k }) => !Number.isInteger(k.coef));
        if (best.status !== 'form') best = { status: 'form', message: fractional ? ONE_MOLE : 'That is balanced — now write it with the smallest whole-number coefficients.' };
        continue;
      }
    }
    // Said only of a response that does not balance: one balanced with
    // other coefficients is not the key's, and is not told it is unbalanced.
    if (sameSubstances && best.status === 'incorrect' && !balances(typed)) {
      best = { status: 'incorrect', message: 'Those are the right substances, but the equation is not balanced: count each element, and the charge, on both sides.' };
    }
  }
  if (best.status === 'incorrect') {
    const medium = otherSolution(key, responses);
    if (medium) return { status: 'form', message: medium, fallback: true };
  }
  if (best.status === 'incorrect' && !best.message) {
    const divided = simplestRatioFormula(key, responses);
    if (divided) return { status: 'form', message: divided, fallback: true };
    if (missingElectrons(key, responses)) return { status: 'incorrect', message: NO_ELECTRONS, fallback: true };
    if (otherFormulaWriting(comparedKey, responses.map(compare), key.equilibrium)) return { status: 'form', message: OTHER_FORMULA_WRITING, fallback: true };
  }
  return best;
}

/*
 * A substance written with another formula of the same atoms — `(C2H5)2O`
 * or `CH3CH2OCH2CH3` for the key's C₂H₅OC₂H₅ (Chemistry 2e 5.3; audit G7),
 * or an ion or acid in another atom order than the stem's (`OCN⁻`/`NCO⁻` for
 * CNO⁻, `HOBr` for HBrO; audit G8), H⁺ and H₃O⁺ read as one ion first. The
 * formula field's precedent: the same atoms arranged differently are `form`.
 * The sentence claims only what is true of every such response, an isomer
 * (butanol for diethyl ether) included: the atoms are the answer's, arranged
 * or ordered differently — never that the compound is right (round 2,
 * November 24, 2026). Every species and coefficient must otherwise be the
 * key's, and the arrow and every typed state too: with either also wrong it
 * is plainly incorrect, so the message never masks them.
 */
// "As this book prints it", not "as the question prints it" (November 30,
// 2026): a product the question does not print (14.1: methanol typed HOCH3
// for CH₃OH) has no print in the question. The formula field has its own
// sentence; check-rate.mjs's RATE_ATOM_ORDER is a separate constant.
export const OTHER_FORMULA_WRITING = 'Those are the same atoms as the answer’s, arranged or ordered differently: write each formula as this book prints it.';
function otherFormulaWriting(key, responses, equilibrium) {
  return responses.some((response) => {
    if (response.equilibrium !== equilibrium) return false;
    const pairs = [0, 1].map((i) => matchSide(key.sides[i], response.sides[i], compositionKey));
    return pairs.every(Boolean) && pairs.flat().every((pair) => Math.abs(pair.reading.coef - pair.key.coef) < 1e-9 && stateAgrees(pair));
  });
}

/*
 * A molecular key answered with ions (December 9, 2026; measured on 18.10's
 * run). "Write a balanced equation for zinc added to hydrobromic acid" keys
 * Zn(s) + 2HBr(aq) ⟶ ZnBr₂(aq) + H₂(g), and a learner who types the net
 * ionic equation, Zn + 2H⁺ ⟶ Zn²⁺ + H₂, has the reaction right in another
 * form; it was a bare `incorrect`. Every ionic writing of the key is derived
 * from the key itself and the response is graded against each as it would be
 * against a key (states optional, H⁺ and H₃O⁺ one ion, any order), so only
 * the key's own ions qualify: a wrong spectator, a wrong acid, or a weak acid
 * written as H⁺ is not told its form. Never `correct`.
 *
 * What is written as ions follows the KEY'S STATE: an `(aq)` strong acid
 * (the six of Section 4.2's "Common Strong Acids", which are 14.3's), an
 * `(aq)` strong base (the hydroxides 4.2 and 14.3 name), or an `(aq)` salt,
 * split against the ion lists below; and a solid REACTANT that 4.2's
 * solubility guidelines call soluble (Cs₂CO₃ added to an acid), since a
 * learner may write it dissolved. A weak acid, any other molecular species,
 * and every other (s), (l), or (g) species stay whole, and a species with no
 * state symbol is not decided. Each such species is taken whole or as its
 * ions, in every combination — the complete ionic equation, and a writing
 * with the acid whole and the salt as ions — each with and without the ions
 * common to both sides cancelled and the coefficients reduced. A key that
 * already holds an ion or an electron is not a molecular key and has no
 * ionic writing; a salt the lists do not split gets no message.
 */
export const MOLECULAR_FORM = 'That is balanced, but it is written with ions where the answer has whole compounds. Write the molecular equation: each compound as its formula, not as its ions.';

const ionText = (formula, charge) => `${formula}^${Math.abs(charge) > 1 ? Math.abs(charge) : ''}${charge > 0 ? '+' : '-'}`;
// [formula, [protons, anion, anion's charge]]
const STRONG_ACIDS = new Map([
  ['HCl', [1, 'Cl', -1]], ['HBr', [1, 'Br', -1]], ['HI', [1, 'I', -1]],
  ['HNO3', [1, 'NO3', -1]], ['HClO4', [1, 'ClO4', -1]], ['H2SO4', [2, 'SO4', -2]],
]);
// A cation's charge, or null where the element has more than one (read off the anion). Hg₂²⁺ before Hg.
const SALT_CATIONS = [
  ['NH4', 1], ['Hg2', 2], ['Li', 1], ['Na', 1], ['K', 1], ['Rb', 1], ['Cs', 1], ['Ag', 1],
  ['Be', 2], ['Mg', 2], ['Ca', 2], ['Sr', 2], ['Ba', 2], ['Zn', 2], ['Cd', 2], ['Ni', 2],
  ['Al', 3], ['Ga', 3], ['Cu', null], ['Fe', null], ['Co', null], ['Mn', null], ['Cr', null],
  ['Sn', null], ['Pb', null], ['Hg', null],
];
// Longest first, so ClO₄⁻ is not read as ClO⁻ taken four times. No oxide, hydride, nitride, or phosphide: those react with water.
const SALT_ANIONS = [
  ['CH3COO', -1], ['CH3CO2', -1], ['C2H3O2', -1], ['H2PO4', -1], ['HCO3', -1], ['HSO4', -1], ['HSO3', -1], ['HPO4', -2],
  ['Cr2O7', -2], ['S2O3', -2], ['C2O4', -2], ['ClO4', -1], ['ClO3', -1], ['ClO2', -1], ['BrO3', -1], ['MnO4', -1], ['CrO4', -2],
  ['NO3', -1], ['NO2', -1], ['IO3', -1], ['SO4', -2], ['SO3', -2], ['CO3', -2], ['PO4', -3], ['SCN', -1], ['ClO', -1],
  ['CN', -1], ['OH', -1], ['Br', -1], ['Cl', -1], ['F', -1], ['I', -1], ['S', -2],
];
const GROUP_1 = new Set(['Li', 'Na', 'K', 'Rb', 'Cs']);
const GROUP_2 = new Set(['Be', 'Mg', 'Ca', 'Sr', 'Ba']);

/** `{ cation, cationCharge, cations, anion, anionCharge, anions }` of a neutral salt's canon (`Al(ClO4)3`), or null. */
function splitSalt(canon) {
  for (const [cation, fixed] of SALT_CATIONS) {
    const head = canon.startsWith(`(${cation})`) ? /^\([^()]+\)(\d+)(.+)$/.exec(canon)
      : canon.startsWith(cation) ? /^(\d*)(.+)$/.exec(canon.slice(cation.length)) : null;
    if (!head) continue;
    const cations = Number(head[1] || 1);
    const grouped = /^\(([^()]+)\)(\d+)$/.exec(head[2]);
    for (const [anion, anionCharge] of SALT_ANIONS) {
      let anions;
      if (grouped) {
        if (grouped[1] !== anion) continue;
        anions = Number(grouped[2]);
      } else if (head[2] === anion) {
        anions = 1;
      } else if (head[2].startsWith(anion) && /^\d+$/.test(head[2].slice(anion.length))) {
        anions = Number(head[2].slice(anion.length));
      } else {
        continue;
      }
      const cationCharge = fixed ?? (-anionCharge * anions) / cations;
      if (!Number.isInteger(cationCharge) || cationCharge <= 0 || cationCharge * cations + anionCharge * anions !== 0) break;
      return { cation, cationCharge, cations, anion, anionCharge, anions };
    }
  }
  return null;
}

/** Whether Section 4.2's solubility guidelines call the salt soluble (a salt the table does not list is not). */
function solubleByGuidelines({ cation, anion }) {
  if (cation === 'NH4' || GROUP_1.has(cation)) return true;
  if (['Cl', 'Br', 'I'].includes(anion)) return !['Ag', 'Hg2', 'Pb'].includes(cation);
  if (anion === 'F') return !(GROUP_2.has(cation) || cation === 'Pb' || cation === 'Fe');
  if (['CH3COO', 'CH3CO2', 'C2H3O2', 'HCO3', 'NO3', 'ClO3'].includes(anion)) return true;
  if (anion === 'SO4') return !['Ag', 'Ba', 'Ca', 'Hg2', 'Pb', 'Sr'].includes(cation);
  if (anion === 'OH') return cation === 'Ba';
  return false;
}

/** The ions one key species may be written as, `[[count, ion], …]`, or null where it stays whole. */
function ionsOf(species, reactant) {
  if (species.charge !== 0 || species.mass !== null) return null;
  const acid = STRONG_ACIDS.get(species.canon);
  if (acid) return species.state === 'aq' ? [[acid[0], PROTON], [1, ionText(acid[1], acid[2])]] : null;
  const salt = splitSalt(species.printed ?? species.canon);
  if (!salt) return null;
  if (species.state !== 'aq' && !(reactant && species.state === 's' && solubleByGuidelines(salt))) return null;
  return [[salt.cations, ionText(salt.cation, salt.cationCharge)], [salt.anions, ionText(salt.anion, salt.anionCharge)]];
}

/** Every ionic writing of a molecular key, each read as an equation; none for a key that holds an ion. */
function ionicWritings(key) {
  const species = key.sides.map((side) => side.map(([first]) => first));
  if (species.flat().some((s) => s.charge !== 0 || !Number.isInteger(s.coef))) return [];
  const slots = [];
  species.forEach((side, i) => side.forEach((s, j) => {
    const ions = ionsOf(s, i === 0);
    if (ions) slots.push({ i, j, ions });
  }));
  if (!slots.length || slots.length > 6) return [];
  const stateText = (s) => (s.state ? `(${s.state}${s.allotrope ? `,${s.allotrope}` : ''})` : '');
  const write = (side) => side.filter((x) => x.coef > 0).map((x) => `${x.coef === 1 ? '' : x.coef}${x.text}`).join(' + ');
  const texts = new Set();
  for (let mask = 1; mask < (1 << slots.length); mask += 1) {
    const sides = species.map((side, i) => {
      const held = new Map();
      const add = (text, coef, ion) => {
        if (held.has(text)) held.get(text).coef += coef;
        else held.set(text, { text, coef, ion });
      };
      side.forEach((s, j) => {
        const k = slots.findIndex((slot) => slot.i === i && slot.j === j);
        if (k >= 0 && (mask >> k) & 1) for (const [n, ion] of slots[k].ions) add(`${ion}(aq)`, n * s.coef, true);
        // (A species read by its structure, `G:…`, is written back as typed: CH3COOH.)
        else add(`${s.graph ? s.shown : s.canon}${stateText(s)}`, s.coef, false);
      });
      return [...held.values()];
    });
    texts.add(`${write(sides[0])} -> ${write(sides[1])}`);
    // The ions common to both sides cancelled, and the coefficients reduced.
    for (const left of sides[0]) {
      const right = left.ion && sides[1].find((x) => x.ion && x.text === left.text);
      if (!right) continue;
      const common = Math.min(left.coef, right.coef);
      left.coef -= common;
      right.coef -= common;
    }
    const divisor = sides.flat().map((x) => x.coef).filter(Boolean).reduce(gcd, 0) || 1;
    for (const x of sides.flat()) x.coef /= divisor;
    if (sides.every((side) => side.some((x) => x.coef > 0))) texts.add(`${write(sides[0])} -> ${write(sides[1])}`);
  }
  return [...texts].map((text) => readEquation(text)[0]).filter(Boolean).map((writing) => ({ ...writing, equilibrium: key.equilibrium }));
}

/** Whether the response is an ionic writing of one of the item's candidates (its key, then each `accept` member). */
function ionicWriting(candidates, responses) {
  return candidates.some((candidate) => ionicWritings(candidate)
    .some((writing) => gradeEquation(writing, responses, degenerateThroughProtons(writing)).status === 'correct'));
}

/*
 * An ORDERING (Chemistry 2e 6.5: "rank the following atoms in order of
 * increasing first ionization energy: F, Li, N, Rb" → "Rb < Li < N < F").
 * The key is printed with `<` between members, each a formula or an ion in
 * the book's print. A response is its members separated by `<`, or by `>`
 * (the same order written from the other end); a list with no sign is not
 * read (a stem that lists its members in the key's order would answer
 * itself). Each member is read by
 * `readSpecies`, so `Ca2+`, `Ca^2+`, and `Ca²⁺` are one member. Nothing is
 * `form`: the members and their order are the whole answer.
 */
export const ORDERING_REVERSED = 'That is the reverse of the order asked for.';
export const ORDERING_MIXED = 'Use one sign all the way through: every < or every >.';
export const ORDERING_ORDER = 'Those are the right members, but not in the right order.';
export const ORDERING_UNREAD = 'That does not read as a list. Type the symbols separated by <.';
// A list of formulas with no sign between them: what is missing is the sign.
export const ORDERING_NO_SIGN = 'Put < between the symbols to show the order.';
export const ORDERING_CAPITALS = 'Check the capitals: an element’s symbol is one capital letter, or a capital and a small letter.';
export const ORDERING_CHARGE = 'These are ions: type each one’s charge after its symbol.';
const orderingMembers = (count) => `Use each of the ${count} members the question lists, each once.`;

/** The members of an ordering as typed, in the key's direction: `{ pieces, mixed }`, or null. */
function orderingPieces(raw) {
  // "Much less than" is still less than: "HTe⁻ < HS⁻ << PH₂⁻ < NH₂⁻" (14.3's
  // printed 43(e) prints one), typed as << or ≪, and >> or ≫ the other way.
  const text = prepare(String(raw ?? '').replace(/<<|≪/g, '<').replace(/>>|≫/g, '>')).trim();
  if (!text) return null;
  const less = text.includes('<');
  const more = text.includes('>');
  if (less && more) return { pieces: [], mixed: true };
  // A list with no sign is refused (ruled November 15, 2026): read in the
  // key's direction, a stem that lists its members in the key's order (6.5's
  // "Mg, Ca, Rb, Cs") would be answered by its own list.
  if (!less && !more) return null;
  let pieces = text.split(less ? '<' : '>');
  pieces = pieces.map((piece) => piece.trim());
  if (pieces.some((piece) => !piece)) return null;
  return { pieces: more ? pieces.reverse() : pieces, mixed: false };
}

/** The key's members as formula readings, or null when one does not read one way. */
function orderingKey(answer) {
  const read = orderingPieces(answer);
  if (!read || read.mixed || read.pieces.length < 2) return null;
  const members = read.pieces.map((piece) => readSpecies(piece));
  return members.every((readings) => readings.length) ? members.map((readings) => readings[0]) : null;
}

/** @returns {{ status: 'empty'|'correct'|'incorrect', message?: string }} */
export function checkOrdering(input, answer) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const key = orderingKey(answer);
  if (!key) return { status: 'incorrect' };
  const typed = orderingPieces(input);
  if (!typed) {
    const pieces = prepare(input).trim().split(/\s*,\s*|\s+/).filter(Boolean);
    const listed = !/[<>]/.test(input) && pieces.length >= 2 && pieces.every((piece) => readSpecies(piece).length);
    return { status: 'incorrect', message: listed ? ORDERING_NO_SIGN : ORDERING_UNREAD };
  }
  if (typed.mixed) return { status: 'incorrect', message: ORDERING_MIXED };
  const indices = typed.pieces.map((piece) => {
    const readings = readSpecies(piece);
    return key.findIndex((member) => readings.some((reading) => reading.canon === member.canon));
  });
  if (typed.pieces.length !== key.length || indices.includes(-1) || new Set(indices).size !== indices.length) {
    // A member typed with the wrong capitals, or an ion without its charge,
    // is told so — in sentences that print no member (the formula field's
    // charge sentence gives Ca2+ as its example, a member of 6.5's key).
    const atomsOf = (species) => Object.keys(species.atoms).sort().map((el) => `${el}${species.atoms[el]}`).join(' ');
    for (const piece of typed.pieces) {
      const readings = readSpecies(piece);
      if (key.some((member) => readings.some((reading) => reading.canon === member.canon))) continue;
      if (!readings.length && key.some((member) => flatLetters(member.canon) === flatLetters(piece))) return { status: 'incorrect', message: ORDERING_CAPITALS };
      if (readings.some((reading) => !reading.charge && key.some((member) => member.charge && atomsOf(member) === atomsOf(reading)))) return { status: 'incorrect', message: ORDERING_CHARGE };
    }
    return { status: 'incorrect', message: orderingMembers(key.length) };
  }
  if (indices.every((index, at) => index === at)) return { status: 'correct' };
  if (indices.every((index, at) => index === key.length - 1 - at)) return { status: 'incorrect', message: ORDERING_REVERSED };
  return { status: 'incorrect', message: ORDERING_ORDER };
}

export const ORDERING_NOT_TIED = 'Those members are not equal: put < between every pair, in order.';

/** Every writing of an ordering with its `=` ties broken each way (at most 24), or null when it types no tie. */
function tieExpansions(raw) {
  const text = String(raw ?? '');
  if (!/[=＝]/.test(text)) return null;
  const sign = text.includes('>') && !text.includes('<') ? '>' : '<';
  const groups = text.split(sign).map((piece) => piece.split(/[=＝]/).map((member) => member.trim()));
  if (groups.some((group) => group.some((member) => !member))) return null;
  const permutations = (list) => (list.length <= 1 ? [list]
    : list.flatMap((first, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [first, ...rest])));
  let writings = [[]];
  for (const group of groups) {
    writings = writings.flatMap((head) => permutations(group).map((order) => [...head, ...order]));
    if (writings.length > 24) return null;
  }
  return writings.map((members) => members.join(` ${sign} `));
}

/** An ordering as the field reads it, in the book's print and the direction typed. */
function previewOrdering(input) {
  const text = prepare(input).trim();
  const sign = text.includes('>') && !text.includes('<') ? ' > ' : ' < ';
  const read = orderingPieces(input);
  if (!read || read.mixed || read.pieces.length < 2) return '';
  const members = read.pieces.map((piece) => readSpecies(piece)[0]);
  if (!members.every(Boolean)) return '';
  const shown = members.map((member) => prettySpecies(member));
  return (sign === ' > ' ? shown.reverse() : shown).join(sign);
}

/** Why an ordering KEY cannot be graded, or null (the lint). */
/**
 * Why `member` cannot be an `accept` member of a configuration key, or
 * null: only the key's own configuration written with a noble-gas core, in
 * print — the core alone where its electrons ARE the key's, `[He]` beside
 * `1s²` (7.1: an ion with no valence shell left, printed in full where its
 * siblings print a core), or the core and the rest, `[Xe]4f⁵` beside Sm³⁺'s
 * full configuration (the check for chapters 6–8: the Solution prints every
 * subshell and says the core form is acceptable). With the member a core
 * answer is right and not told to write out every subshell. Anything else
 * a configuration field already folds, or is another answer.
 */
function configurationAcceptProblem(member, answer) {
  const core = /^\[(He|Ne|Ar|Kr|Xe|Rn)\]/.exec(member);
  if (!core) return `a configuration's accept member is only the key's configuration written with a noble-gas core, in brackets ([He] beside 1s², [Xe]4f⁵ beside the full configuration); ${JSON.stringify(member)} is not one — the order of the subshells is already free`;
  if (/^\[/.test(String(answer).trim())) return `the key ${JSON.stringify(answer)} already prints a core, which the field takes with its expansion`;
  const print = configurationKeyProblem(member);
  if (print) return `accept member: ${print}`;
  if (checkConfiguration(member, answer).status !== 'form') return `${JSON.stringify(member)} is not the key's configuration: its electrons are not ${JSON.stringify(answer)}'s`;
  return null;
}

/**
 * Why `member` cannot be an `accept` member of an ordering key, or null:
 * another full ordering of the same members, written in print with " < " —
 * where the page's own data tie two members (7.2: H and P both 2.1 in the
 * electronegativity figure), so both orders are right. The source gate still
 * holds `answer` to the source's order.
 */
function orderingAcceptProblem(member, answer) {
  const own = orderingKeyProblem(member);
  if (own) return `accept member: ${own}`;
  const set = (text) => orderingKey(text).map((entry) => entry.canon).sort().join(' ');
  if (set(member) !== set(answer)) return `the accept member ${JSON.stringify(member)} does not list exactly the key's members`;
  if (orderingKey(member).map((entry) => entry.canon).join(' ') === orderingKey(answer).map((entry) => entry.canon).join(' ')) return `the accept member ${JSON.stringify(member)} is the key itself`;
  return null;
}

function orderingKeyProblem(answer) {
  const text = String(answer ?? '').trim();
  if (/>/.test(text) || !/</.test(text)) return `${JSON.stringify(answer)} is not written in print — members from first to last, separated by " < "`;
  const pieces = text.split('<').map((piece) => piece.trim());
  if (pieces.length < 2 || pieces.some((piece) => !piece) || !/^\S+(?: < \S+)+$/.test(text)) {
    return `${JSON.stringify(answer)} is not written in print — members from first to last, separated by " < "`;
  }
  for (const piece of pieces) {
    const readings = readSpecies(piece);
    if (!readings.length) return `${JSON.stringify(piece)} does not read as a formula or an ion`;
    if (readings.length > 1) return `${JSON.stringify(piece)} reads two ways — write its charge as a superscript (Ca²⁺)`;
  }
  const canons = pieces.map((piece) => readSpecies(piece)[0].canon);
  if (new Set(canons).size !== canons.length) return `${JSON.stringify(answer)} lists a member twice`;
  return null;
}

/**
 * A response without the sentence punctuation typed after it. Every stem
 * ends in a period and the typing guide under the field ends "SO4^2-.", so
 * learners type "MgSe." — and a period is also how a hydrate's dot is typed,
 * so the reader took the last one for a dot with nothing after it and
 * answered "now fix the capitals" to a formula whose capitals were right
 * (found by the rendered-page reading of November 11, 2026). No formula or
 * equation ends in a period, comma, or semicolon, so they are dropped from
 * the end of what was typed; a key is never passed through this.
 */
const withoutClosingPunctuation = (input) => String(input ?? '').replace(/[\s.,;]+$/u, '');

/** Grade a response under a chemistry form. */
export function checkChem(input, answer, { accept = '', form } = {}) {
  const typed = withoutClosingPunctuation(input);
  // A configuration or an ordering takes an `accept` member only in two
  // narrow shapes (chemKeyProblem): the key's configuration written with a core
  // (7.1's Li⁺ and Be²⁺, keyed 1s² as printed, beside sibling ions keyed with
  // a core), and another full ordering of the key's members where the page's
  // data tie (7.2: H and P both 2.1). A member graded correct makes the
  // response correct; otherwise the key's own verdict and message stand.
  if (form === 'configuration' || form === 'ordering') {
    const check = form === 'configuration' ? checkConfiguration : checkOrdering;
    const members = String(accept || '').split('|').map((member) => member.trim()).filter(Boolean);
    const grade = (text) => {
      const verdict = check(text, answer);
      if (verdict.status === 'correct' || verdict.status === 'empty') return verdict;
      return members.some((member) => check(text, member).status === 'correct') ? { status: 'correct' } : verdict;
    };
    // A tie typed with `=` ("H = P < S", 7.2: both 2.1): right when every
    // order of the tied members is right — the page lists the other order
    // in `accept` exactly where its data tie — and otherwise told that the
    // members are not equal, never "use each member once" (audit G10,
    // November 24, 2026).
    const ties = form === 'ordering' ? tieExpansions(typed) : null;
    if (ties) {
      const verdicts = ties.map(grade);
      if (verdicts.every((verdict) => verdict.status === 'correct')) return { status: 'correct' };
      if (verdicts.some((verdict) => verdict.status === 'correct')) return { status: 'incorrect', message: ORDERING_NOT_TIED };
      return verdicts[0];
    }
    return grade(typed);
  }
  if (form === 'quantum-numbers') return checkQuantum(typed, answer);
  if (form === 'rate-law') return checkRateLaw(typed, answer);
  if (form === 'mass-action') return checkMassAction(typed, answer);
  if (form === 'cell') return checkCell(typed, answer);
  if (form === 'condensed') return checkCondensed(typed, answer, { accept });
  if (form === 'nuclear') return checkNuclear(typed, answer, { accept });
  return form === 'equation' ? checkEquation(typed, answer, { accept }) : checkFormula(typed, answer, { accept });
}

/** What the field shows a learner it has read, or '' when it reads nothing yet. */
export function previewChem(rawInput, form) {
  const input = withoutClosingPunctuation(rawInput);
  if (form === 'configuration') return previewConfiguration(input);
  if (form === 'ordering') return previewOrdering(input);
  if (form === 'quantum-numbers') return previewQuantum(input);
  if (form === 'rate-law') return previewRateLaw(input);
  if (form === 'mass-action') return previewMassAction(input);
  if (form === 'cell') return previewCell(input);
  if (form === 'condensed') return previewCondensed(input);
  if (form === 'nuclear') return previewNuclear(input);
  if (form === 'equation') {
    const equation = readEquation(input)[0];
    if (!equation) return '';
    return equation.sides.map((side) => side.map((readings) => prettySpecies(readings[0])).join(' + ')).join(equation.equilibrium ? ' ⇌ ' : ' ⟶ ');
  }
  const readings = readSpecies(input);
  if (readings.length) return prettySpecies(readings[0]);
  // A particle typed alone (`^1_0n`, `beta+`), read by the nuclear reader.
  const [particle] = readNuclearSpecies(input);
  return particle && !ELEMENTS.has(particle.symbol) ? printSpecies(particle) : '';
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/**
 * Why a KEY cannot be graded under its form, or null. The lint calls this: a
 * key is one unambiguous reading (charges written as superscripts), and an
 * equation key is balanced in atoms and charge with coefficients in lowest
 * terms, a fractional one written as the book prints it. `written: false`
 * skips that last rule, for a reader of the SOURCE's print (chemistry-shapes),
 * whose MathML sets ½ as "( 1 )/( 2 )".
 */
export function chemKeyProblem(answer, form, accept = '', { written = true } = {}) {
  if (!CHEM_FORMS.includes(form)) return `answerForm "${form}" is not a text form — use ${CHEM_FORMS.map((f) => `"${f}"`).join(', ').replace(/, (?=[^,]*$)/, ', or ')}`;
  if (form === 'configuration' || form === 'ordering') {
    const own = form === 'configuration' ? configurationKeyProblem(answer) : orderingKeyProblem(answer);
    if (own) return own;
    for (const member of String(accept || '').split('|').map((entry) => entry.trim()).filter(Boolean)) {
      const problem = form === 'configuration' ? configurationAcceptProblem(member, answer) : orderingAcceptProblem(member, answer);
      if (problem) return problem;
    }
    return null;
  }
  if (form === 'rate-law') return rateLawKeyProblem(answer, accept);
  if (form === 'mass-action') return massActionKeyProblem(answer, accept);
  if (form === 'cell') return cellKeyProblem(answer, accept);
  if (form === 'condensed') return condensedKeyProblem(answer, accept);
  if (form === 'nuclear') return nuclearKeyProblem(answer, accept, { written });
  if (form === 'quantum-numbers') {
    if (accept) return 'a set of quantum numbers takes no accept list: mₗ and mₛ are already free';
    return quantumKeyProblem(answer);
  }
  if (form === 'formula') {
    if (isConfiguration(answer)) return `${JSON.stringify(answer)} is an electron configuration — declare answerForm="configuration"`;
    if (isCellSchematic(answer)) return `${JSON.stringify(answer)} is a cell schematic — declare answerForm="cell"`;
    if (/</.test(String(answer)) && orderingKey(answer)) return `${JSON.stringify(answer)} is an ordering — declare answerForm="ordering"`;
    for (const member of [answer, ...String(accept || '').split('|').map((m) => m.trim()).filter(Boolean)]) {
      const readings = readSpecies(member);
      // A particle of the book's table (¹₀n, ⁰₋₁e, ⁰₊₁e, γ): read by check-nuclear.mjs.
      if (!readings.length && isParticleKey(member)) {
        if (written && previewChem(member, 'formula') !== member) return `${JSON.stringify(member)} is not in the book's print, as a key is: write it ${JSON.stringify(previewChem(member, 'formula'))}`;
        continue;
      }
      if (!readings.length) return `${JSON.stringify(member)} does not read as a formula`;
      if (readings.length > 1) return `${JSON.stringify(member)} reads two ways — write its charge as a superscript (SO₄²⁻) or after ^ (SO4^2-)`;
      const [nuclide] = readings;
      if (nuclide.atomic !== null && nuclide.expected !== null && nuclide.atomic !== nuclide.expected) {
        return `${JSON.stringify(member)} prints the atomic number ${nuclide.atomic}, and ${Object.keys(nuclide.atoms)[0]} is element ${nuclide.expected}`;
      }
    }
    return null;
  }
  const own = equationKeyProblem(answer, written);
  if (own) return own;
  const members = acceptMembers(accept);
  const seen = new Set();
  for (const member of members) {
    const problem = equationAcceptProblem(member, answer, written);
    if (problem) return problem;
    const id = statedCanon(readEquation(member)[0]);
    if (seen.has(id)) return `the accept member ${JSON.stringify(member)} is listed twice`;
    seen.add(id);
  }
  return null;
}

/** Why an equation KEY (or an accept member, read as one) cannot be graded, or null. */
function equationKeyProblem(answer, written) {
  const equations = readEquation(answer);
  if (!equations.length) return `${JSON.stringify(answer)} does not read as an equation with one arrow`;
  const equation = equations[0];
  if (equation.sides.some((side) => side.some((readings) => readings.length > 1))) {
    return 'a species reads two ways — write each charge as a superscript (Fe³⁺) or after ^ (Fe^3+)';
  }
  if (!sameTotals(sideTotals(equation.sides[0]), sideTotals(equation.sides[1]))) {
    return 'the equation is not balanced in atoms and charge';
  }
  const coefs = equation.sides.flat().map(([species]) => species.coef);
  if (coefs.every(Number.isInteger) && coefs.reduce(gcd) > 1) return 'the coefficients are not in lowest terms';
  // A fractional coefficient is written ONE way, as the book prints it:
  // the glyph where Unicode has one, else digits around U+2044 (fractionText).
  for (const [printed, value] of written ? keyCoefficients(answer) : []) {
    if (Number.isInteger(value)) continue;
    const wanted = fractionText(value);
    if (printed !== wanted) return `the coefficient ${JSON.stringify(printed)} is written ${JSON.stringify(wanted)} — a fraction in a key is the glyph where Unicode has one (½, ¼, ¾), otherwise its digits around the fraction slash U+2044 (3⁄2), never a slash, a decimal, or a mixed number`;
  }
  return null;
}

/** An equation's species, coefficients, states, and arrow as one string, duplicates on a side added up. */
function statedCanon(equation) {
  const sides = asTyped(equation).sides.map((side) => side.map(([species]) => `${species.coef}${species.canon}(${species.state ?? ''}${species.allotrope ? `,${species.allotrope}` : ''})`).sort().join(' + '));
  return `${sides[0]}${equation.equilibrium ? ' <=> ' : ' -> '}${sides[1]}`;
}

const sameStated = (a, b) => a.canon === b.canon && (a.state ?? null) === (b.state ?? null) && (a.allotrope ?? null) === (b.allotrope ?? null);

/** `X + H⁺ ⟶ Y` (H⁺ with coefficient 1, one other reactant, one product, each once): `{ x, y }`, or null. */
function protonForm(equation) {
  const [left, right] = asTyped(equation).sides.map((side) => side.map(([species]) => species));
  if (left.length !== 2 || right.length !== 1 || [...left, ...right].some((species) => species.coef !== 1)) return null;
  const at = left.findIndex((species) => species.canon === PROTON);
  if (at < 0 || left[1 - at].canon === PROTON) return null;
  return { x: left[1 - at], y: right[0] };
}

/** `X + H₂O ⟶ Y + OH⁻` (each once; with X = H₂O, `2H₂O ⟶ Y + OH⁻`): `{ x, y }`, or null. */
function waterForm(equation) {
  const [left, right] = asTyped(equation).sides.map((side) => side.map(([species]) => species));
  if (right.length !== 2 || right.some((species) => species.coef !== 1)) return null;
  const hydroxide = right.findIndex((species) => species.canon === HYDROXIDE);
  if (hydroxide < 0 || right[1 - hydroxide].canon === HYDROXIDE) return null;
  const y = right[1 - hydroxide];
  if (left.length === 1 && left[0].canon === WATER && left[0].coef === 2) return { x: { ...left[0], coef: 1 }, y };
  if (left.length !== 2 || left.some((species) => species.coef !== 1)) return null;
  const water = left.findIndex((species) => species.canon === WATER);
  if (water < 0) return null;
  return { x: left[1 - water], y };
}

/**
 * Whether `member` is the key's own reaction written another way: on each
 * side every species paired one to one with a key species of the same atoms,
 * charge, and coefficient. What may differ is the arrow, the states, and the
 * formula a substance is written with (December 1, 2026: 15.2's boric acid,
 * `B(OH)₃` for `H₃BO₃`), one of them or several together: until December 24,
 * 2026 a member could change only one, so `B(OH)₃ + H₂O ⇌ B(OH)₄⁻ + H⁺` was
 * refused, and never the states, so a stem that gives none held its learner
 * to the key's (review #75, #78, #105, #360, #421, #531). That the other
 * formula or state is true is the checker's to read; an isomer the module
 * never prints passes here.
 */
function sameReaction(key, member) {
  const [k, m] = [key, member].map((equation) => asTyped(equation).sides.map((side) => side.map(([species]) => species)));
  for (const i of [0, 1]) {
    if (k[i].length !== m[i].length) return false;
    const left = [...m[i]];
    for (const species of k[i]) {
      const same = (other) => other.coef === species.coef
        && sameTotals(sideTotals([[{ ...species, coef: 1 }]]), sideTotals([[{ ...other, coef: 1 }]]));
      let at = left.findIndex((other) => other.canon === species.canon && same(other));
      if (at < 0) {
        at = left.findIndex(same);
        if (at < 0) return false;
      }
      left.splice(at, 1);
    }
  }
  return true;
}

/**
 * Whether `member` is a key that already shows ions, with the same dissolved
 * substances split into ions or left whole otherwise — `2H⁺ + 2Cl⁻` for
 * `2HCl(aq)` beside a product written as ions (15.1, review #370). Nothing is
 * cancelled, so a net ionic equation is not one; and a molecular key takes no
 * such member (its ionic writing is told its form: MOLECULAR_FORM).
 */
function sameDissolved(key, member) {
  if (key.equilibrium !== member.equilibrium) return false;
  if (!key.sides.flat().some(([species]) => species.charge && species.canon !== ELECTRON)) return false;
  const [k, m] = [key, member].map((equation) => equation.sides.map((side, i) => {
    const held = new Map();
    for (const [species] of side) {
      const ions = ionsOf(species, i === 0)?.map(([n, ion]) => [n, ion]) ?? [[1, species.canon]];
      for (const [n, id] of ions) held.set(id, (held.get(id) || 0) + n * species.coef);
    }
    return [...held].map(([id, n]) => `${n}${id}`).sort().join(' + ');
  }));
  return k[0] === m[0] && k[1] === m[1];
}

/**
 * Whether `member` is the key with one ion of its products carried by one
 * more molecule of a neutral reactant — `2HF + BF₃ ⟶ H₂F⁺ + BF₄⁻` beside
 * `HF + BF₃ ⟶ H⁺ + BF₄⁻`, `HF₂⁻` for `F⁻` (15.2, review #422) — as H₃O⁺
 * stands for H⁺ in water.
 */
function solvatedIon(key, member) {
  const [k, m] = [key, member].map((equation) => asTyped(equation).sides.map((side) => side.map(([species]) => species)));
  if (key.equilibrium !== member.equilibrium || k[0].length !== m[0].length || k[1].length !== m[1].length) return false;
  const others = (list, out) => list.filter((species) => species !== out).map((species) => `${species.coef}${species.canon}`).sort().join(' + ');
  return k[0].some((carrier) => {
    const more = m[0].find((species) => species.canon === carrier.canon);
    if (carrier.charge || !more || more.coef !== carrier.coef + 1 || others(k[0], carrier) !== others(m[0], more)) return false;
    return k[1].some((ion) => ion.charge && ion.coef === 1 && m[1].some((held) => held.coef === 1 && others(k[1], ion) === others(m[1], held)
      && sameTotals(sideTotals([[held]]), sideTotals([[ion], [{ ...carrier, coef: 1 }]]))));
  });
}

/** Whether one equation is the H⁺ form and the other the water form of one proton transfer, under either arrow. */
function protonPair(a, b) {
  const pair = (h, w) => Boolean(h && w) && sameStated(h.x, w.x) && sameStated(h.y, w.y);
  return pair(protonForm(a), waterForm(b)) || pair(protonForm(b), waterForm(a));
}

export const EQUATION_ACCEPT_KINDS = 'an equation\'s accept member is only one of these: the key\'s own reaction under the other arrow, with other states, or with a substance written as another formula the module prints for it (B(OH)₃ for H₃BO₃), one or several of these together; the water form of a proton taken from H⁺ or the H⁺ form of one taken from water (X + H⁺ ⟶ Y beside X + H₂O ⟶ Y + OH⁻, under either arrow; with X = H₂O, 2H₂O ⟶ H₃O⁺ + OH⁻); beside a key that shows ions, the same dissolved substances written as their ions or whole (2H⁺ + 2Cl⁻ for 2HCl); or an ion of the products carried by one more molecule of a reactant (H₂F⁺ for H⁺ in liquid HF)';

/**
 * Why `member` cannot be an `accept` member of the equation key `answer`, or
 * null (the narrow ruling, November 30, 2026). The key's own rules apply to
 * the member as written, and it is written in the book's print, as the field
 * prints it back; it is not the same species on both sides, not already
 * graded correct against the key, and it is one of the kinds listed
 * (EQUATION_ACCEPT_KINDS). Another partner (`NH₃ + HCl ⟶ NH₄⁺ + Cl⁻` for
 * `NH₃ + H⁺ ⟶ NH₄⁺`) is another reaction, refused.
 */
function equationAcceptProblem(member, answer, written) {
  const own = equationKeyProblem(member, written);
  if (own) return `the accept member ${JSON.stringify(member)}: ${own}`;
  const printed = previewChem(member, 'equation');
  if (written && printed !== member) return `the accept member ${JSON.stringify(member)} is not in the book's print, as a key is: write it ${JSON.stringify(printed)}`;
  const equation = readEquation(member)[0];
  if (sameBothSides(asTyped(equation))) return `the accept member ${JSON.stringify(member)} has the same species and coefficients on both sides`;
  if (checkEquation(member, answer).status === 'correct') return `the accept member ${JSON.stringify(member)} is already graded correct against the key — H⁺ and H₃O⁺, species order, and state symbols are already free`;
  const key = readEquation(answer)[0];
  if (sameReaction(key, equation) || protonPair(key, equation)) return null;
  if (sameDissolved(key, equation) || solvatedIon(key, equation)) return null;
  return `${EQUATION_ACCEPT_KINDS}; ${JSON.stringify(member)} is none of them`;
}

/** Each species' leading coefficient in a key as printed, with its value: [['½', 0.5], ['4', 4]]. */
function keyCoefficients(answer) {
  const text = String(answer ?? '').normalize('NFC');
  const arrow = text.match(ARROW);
  if (!arrow) return [];
  const at = text.indexOf(arrow[0]);
  return [text.slice(0, at), text.slice(at + arrow[0].length)]
    .flatMap((side) => side.split(/\s+\+\s+/))
    .map((species) => /^\s*((?:\d*[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞⅑⅒])|\d+\s*[\u2044/]\s*\d+|\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)|\d+\.\d+|\.\d+|\d+)/.exec(species))
    .filter(Boolean)
    .map((match) => [match[1], readSpecies(`${match[1]}H`, { equation: true })[0]?.coef ?? NaN]);
}

/** Whether an equation key has a fractional coefficient (its item closes "Type a fraction as 1/2.", lint). */
export function hasFractionalCoefficient(answer) {
  const equation = readEquation(answer)[0];
  return Boolean(equation) && equation.sides.flat().some(([species]) => !Number.isInteger(species.coef));
}

/** The key's canonical spelling, for a gate comparing a page key with a source answer. */
export function chemCanon(text, form) {
  if (form === 'configuration') return configurationCanon(text);
  if (form === 'quantum-numbers') return quantumCanon(text);
  if (form === 'rate-law') return rateLawCanon(text);
  if (form === 'mass-action') return massActionCanon(text);
  if (form === 'cell') return cellCanon(text);
  if (form === 'condensed') return condensedCanon(text);
  if (form === 'nuclear') return nuclearCanon(text);
  if (form === 'ordering') {
    // An ordering printed with > is the same order read from the other end.
    const members = orderingKey(String(text ?? '').replace(/\s*\.\s*$/, ''));
    return members && /[<>]/.test(String(text)) ? members.map((member) => member.canon).join(' < ') : null;
  }
  if (form === 'equation') {
    const equation = readEquation(text)[0];
    if (!equation) return null;
    // The arrow is part of the key: an equilibrium is another equation.
    return equation.sides.map((side) => side.map(([species]) => `${species.coef}${species.canon}`).sort().join(' + ')).join(equation.equilibrium ? ' <=> ' : ' -> ');
  }
  const readings = readSpecies(text);
  // A particle the formula reader does not read (¹₀n, ⁰₋₁e): its nuclear canon.
  if (!readings.length) return nuclideCanon(text);
  if (readings.length !== 1) return null;
  // A printed atomic number is part of what a key prints: `²³₁₁Na` and
  // `²³Na` are one nuclide and two keys.
  const [{ canon, atomic }] = readings;
  return atomic === null ? canon : canon.replace(/^\^(\d+)/, `^$1_${atomic}`);
}
