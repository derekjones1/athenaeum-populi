/**
 * check-condensed — a CONDENSED STRUCTURAL FORMULA read by its connections
 * (Chemistry 2e chapter 20, Organic Chemistry; December 10, 2026).
 *
 * `answerForm="formula"` compares how a formula is written, symbol for
 * symbol: it took CH₃CH(OH)CH₃ only as keyed, held "(CH3)2CHOH" open as a
 * form error, did the same for the isomer CH3CH2CH2OH, and could not read
 * "CH2=CH2" at all. This module reads the typed text into the molecule's
 * graph — each atom other than hydrogen, the hydrogens on it, and each bond
 * with its order — and compares graphs, so every writing of one molecule is
 * one answer and an isomer is another.
 *
 * WHAT IT READS
 *
 *   a chain, atom by atom, each atom's hydrogens after it — or, at the left
 *   end, before it: CH3CH2OH, HOCH2CH2OH, CH3OCH3
 *   a branch in parentheses after its atom, with or without a count:
 *   CH3CH(OH)CH3, CH3CH(CH3)CH2CH3, CH3C(CH3)2CH3, CH3OC(CH3)3
 *   a counted group before its atom, and a repeated chain unit:
 *   (CH3)3CCl, (CH3)2CHOH, CH3(CH2)4CH3
 *   bonds typed: = double, ≡ or # triple; a typed single bond (- or –) is
 *   read and ignored: CH2=CH2, CH≡CCH2CH3
 *   bonds left out: the hydrogens decide them (CH2CH2 is ethene)
 *   a carbonyl and its relatives, read by valence: CH3C(O)OH, CH3COOH,
 *   CH3CO2H, CH3CHO, CH3COCH3, CH3COOCH2CH3, CH3CONH2, (CH3)3N
 *   an acid or an ester from its other end: HO2CCH3, CH3CH2OOCCH3 — two
 *   oxygens before a carbon, the second its =O (`carbonylAhead`)
 *   subscripts as Unicode, after _, or as plain digits; spaces ignored
 *
 * HOW
 *
 * Each atom after the first in a chain is bonded to the atom before it; it
 * either carries the chain on (CH3CH2OH) or — an atom other than carbon —
 * hangs from it, the chain going on from the same atom (the first O of
 * CH3COOH, the O of CH3COCH3). At the left end such an atom may hang from
 * the atom after it (HOOCCH3). A
 * counted atom (Br2, O2) is that many atoms on the one before; the chain
 * may go on from the last of them (CH3CO2CH3). A group in parentheses after
 * an atom is a branch on it, or that many repeats of a chain unit. Every way
 * the text allows is tried, and each is kept only where every atom's bonds
 * close: C 4, N 3, O 2, S 2, a halogen 1. The structure is a tree, so once
 * the skeleton is fixed the hydrogens decide every bond order left out; a
 * text whose skeletons close more than one way is read as each.
 *
 * Not read: rings (a benzene ring is a drawing), charges, stereochemistry.
 */

import { ELEMENTS } from './check-chem.mjs';

/** The bonds each element makes in a neutral organic molecule. */
export const VALENCE = Object.freeze({ C: 4, N: 3, O: 2, S: 2, F: 1, Cl: 1, Br: 1, I: 1, B: 3, P: 3, Si: 4 });

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
const BOND_ORDER = { '-': 1, '=': 2, '#': 3 };

/** The typed text in one spelling: digits for subscripts, `#` for ≡, `-` for every dash, no spaces, braces, or underscores. */
export function condensedText(raw) {
  return String(raw ?? '').normalize('NFC')
    .replace(/[₀-₉]/g, (c) => String(SUBSCRIPTS.indexOf(c)))
    .replace(/≡/g, '#')
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/\\(?:ce|text|mathrm)\b|[{}$_\s]/g, '');
}

/** Tokens of a condensed formula, or null when a character is none of them. */
function tokenize(text) {
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (/[A-Z]/.test(c)) {
      const two = text.slice(i, i + 2);
      const symbol = /^[A-Z][a-z]$/.test(two) && ELEMENTS.has(two) ? two : c;
      if (!ELEMENTS.has(symbol)) return null;
      i += symbol.length;
      const count = /^\d+/.exec(text.slice(i));
      if (count) {
        if (!Number(count[0])) return null;
        i += count[0].length;
      }
      tokens.push({ kind: 'atom', el: symbol, n: count ? Number(count[0]) : 1 });
    } else if (c === '(' || c === ')') {
      tokens.push({ kind: c });
      i += 1;
      if (c === ')') {
        const count = /^\d+/.exec(text.slice(i));
        if (count) {
          if (!Number(count[0])) return null;
          tokens[tokens.length - 1].n = Number(count[0]);
          i += count[0].length;
        } else {
          tokens[tokens.length - 1].n = 1;
        }
      }
    } else if (c in BOND_ORDER) {
      tokens.push({ kind: 'bond', order: BOND_ORDER[c] });
      i += 1;
    } else {
      return null;
    }
  }
  return tokens;
}

/**
 * The syntax tree: a sequence of units, each `{ atom: { el, n, h, lead }, bond }`
 * or `{ group: [units], n, bond }`. Hydrogens after an atom are its own;
 * hydrogens before the first atom of a sequence are that atom's (`lead`).
 * Null when the text is no such sequence.
 */
function parse(tokens) {
  let at = 0;
  const sequence = (closing) => {
    const units = [];
    let lead = 0;
    let bond = null;
    while (at < tokens.length) {
      const token = tokens[at];
      if (token.kind === ')') {
        if (!closing) return null;
        break;
      }
      if (token.kind === 'bond') {
        if (bond !== null) return null;
        bond = token.order;
        at += 1;
        continue;
      }
      if (token.kind === '(') {
        at += 1;
        const inner = sequence(true);
        if (!inner || !inner.length || tokens[at]?.kind !== ')') return null;
        const { n } = tokens[at];
        at += 1;
        if (lead) return null;
        units.push({ group: inner, n, bond });
        bond = null;
        continue;
      }
      // An atom.
      at += 1;
      if (token.el === 'H') {
        const last = units[units.length - 1];
        if (bond !== null) return null;
        if (!units.length) {
          lead += token.n;
        } else if (last.atom) {
          last.atom.h += token.n;
        } else {
          // A hydrogen after a branch is its atom's ("CH3C(O)H", the
          // aldehyde): the branches after an atom are skipped back over,
          // a counted group (a repeated unit, "(CH2)4") never.
          let owner = units.length - 1;
          while (owner >= 0 && units[owner].group && (units[owner].n ?? 1) === 1) owner -= 1;
          if (owner < 0 || !units[owner].atom || owner === units.length - 1) return null;
          units[owner].atom.h += token.n;
        }
        continue;
      }
      units.push({ atom: { el: token.el, n: token.n, h: 0, lead }, bond });
      lead = 0;
      bond = null;
    }
    if (lead || bond !== null) return null;
    return units;
  };
  const units = sequence(false);
  if (!units || at !== tokens.length || !units.length) return null;
  return units;
}

/** A structure under construction: atoms `{ el, h }` and bonds `{ a, b, order }` (order null until the hydrogens decide it). */
const clone = (state) => ({ atoms: state.atoms.map((atom) => ({ ...atom })), bonds: state.bonds.map((bond) => ({ ...bond })) });

function addAtom(state, el, h) {
  state.atoms.push({ el, h });
  return state.atoms.length - 1;
}

/**
 * Every way a sequence can be built onto `state`: `[{ state, first, cur }]`,
 * `first` the sequence's first atom (or, for a sequence that opens with
 * groups before its atom, that atom), `cur` the atom the chain goes on from.
 * `anchor` is the atom the sequence's first atom bonds to, with `anchorBond`.
 */
function build(units, state, anchor, anchorBond, limit, prune = true) {
  let ways = [{ state, first: null, cur: null, pending: [] }];
  for (const unit of units) {
    let next = [];
    for (const way of ways) {
      if (next.length > limit) break;
      if (unit.atom) {
        const { el, n, h, lead } = unit.atom;
        if (way.cur === null) {
          if (n > 1) continue;
          if (anchor === null && unit.bond !== null) continue;
          // At the left end an atom other than carbon may hang from the atom
          // after it, as a group written before its atom does: HOOCCH3 is
          // HO–C(=O)–CH3. (A carbon so read gave CH3CH2COOH a second structure.)
          if (anchor === null && el !== 'C') next.push({ ...way, pending: [...way.pending, { atom: { el, h: h + lead } }] });
          const s = clone(way.state);
          const a = addAtom(s, el, h + lead);
          if (anchor !== null) s.bonds.push({ a: anchor, b: a, order: unit.bond ?? anchorBond });
          // Groups written before their atom ("(CH3)3CCl") bond to it.
          let sets = [{ state: s }];
          for (const { group, n: copies, atom } of way.pending) {
            const grown = [];
            for (const set of sets) {
              if (atom) {
                const t = clone(set.state);
                t.bonds.push({ a, b: addAtom(t, atom.el, atom.h), order: null });
                grown.push({ state: t });
                continue;
              }
              for (const built of buildCopies(group, set.state, a, copies, limit, null, prune)) grown.push({ state: built.state });
            }
            sets = grown;
          }
          for (const set of sets) next.push({ state: set.state, first: a, cur: a, pending: [] });
          continue;
        }
        if (lead) continue;
        if (n === 1) {
          const s = clone(way.state);
          const a = addAtom(s, el, h);
          s.bonds.push({ a: way.cur, b: a, order: unit.bond });
          // On along the chain, or — an atom other than carbon — hanging
          // from the atom before (the O of CH3COCH3, the Cl of CH3CHClCH3).
          // A carbon written in the chain carries it on; a carbon that hangs
          // is written as a branch, in parentheses.
          next.push({ ...way, state: s, cur: a });
          if (el !== 'C') next.push({ ...way, state: clone(s) });
        } else {
          // Br2, O2: that many atoms on the one before, the hydrogens after
          // the count on the last; the chain may go on from the last.
          if (unit.bond !== null) continue;
          const s = clone(way.state);
          let a = null;
          for (let copy = 0; copy < n; copy += 1) {
            a = addAtom(s, el, copy === n - 1 ? h : 0);
            s.bonds.push({ a: way.cur, b: a, order: null });
          }
          next.push({ ...way, state: s });
          next.push({ ...way, state: clone(s), cur: a });
        }
        continue;
      }
      // A group.
      if (way.cur === null) {
        if (anchor !== null || unit.bond !== null) continue;
        next.push({ ...way, pending: [...way.pending, { group: unit.group, n: unit.n }] });
        continue;
      }
      // A branch: each copy on the current atom, the chain going on from it.
      for (const built of buildCopies(unit.group, way.state, way.cur, unit.n, limit, unit.bond, prune)) {
        next.push({ ...way, state: built.state });
      }
      // A repeated chain unit: the copies one after another.
      let chains = [{ state: way.state, cur: way.cur }];
      for (let copy = 0; copy < unit.n; copy += 1) {
        const grown = [];
        for (const chain of chains) {
          for (const built of build(unit.group, chain.state, chain.cur, copy === 0 ? unit.bond : null, limit, prune)) {
            grown.push({ state: built.state, cur: built.cur });
          }
        }
        chains = grown;
      }
      for (const chain of chains) next.push({ ...way, state: chain.state, cur: chain.cur });
    }
    if (prune) next = next.filter((way) => withinValence(way.state));
    ways = next;
    if (!ways.length) return [];
  }
  return ways.filter((way) => way.cur !== null && !way.pending.length);
}

/** No atom yet holds more bonds and hydrogens than its valence (a bond left out counted as one). */
function withinValence(state) {
  const held = state.atoms.map((atom) => atom.h);
  for (const bond of state.bonds) {
    if (bond.a >= 0) held[bond.a] += bond.order ?? 1;
    held[bond.b] += bond.order ?? 1;
  }
  return state.atoms.every((atom, index) => VALENCE[atom.el] !== undefined && held[index] <= VALENCE[atom.el]);
}

/** `copies` copies of a group, each bonded to `anchor` (the same reading for every copy). */
function buildCopies(group, state, anchor, copies, limit, bond = null, prune = true) {
  // Built on its own, the group's first atom bonded to a stand-in (-1) for
  // the anchor, so a bond typed at the group's start (`C(=O)OH`) is kept.
  const readings = build(group, { atoms: [], bonds: [] }, -1, bond, limit, prune);
  const out = [];
  for (const reading of readings) {
    const s = clone(state);
    for (let copy = 0; copy < copies; copy += 1) {
      const offset = s.atoms.length;
      for (const atom of reading.state.atoms) s.atoms.push({ ...atom });
      for (const b of reading.state.bonds) s.bonds.push({ a: b.a === -1 ? anchor : b.a + offset, b: b.b + offset, order: b.order });
    }
    out.push({ state: s });
  }
  return out;
}

/**
 * Close the structure's valences: each bond left out is given the order the
 * hydrogens decide (a tree, peeled from its leaves), and the structure is
 * kept only where every atom's bonds and hydrogens make its valence.
 */
function closeValences(state) {
  const { atoms } = state;
  const bonds = state.bonds.map((bond) => ({ ...bond }));
  if (atoms.some((atom) => !VALENCE[atom.el])) return null;
  const open = (index) => bonds.filter((bond) => (bond.a === index || bond.b === index) && bond.order === null);
  const used = (index) => atoms[index].h + bonds.reduce((sum, bond) => sum + ((bond.a === index || bond.b === index) && bond.order !== null ? bond.order : 0), 0);
  for (let changed = true; changed;) {
    changed = false;
    for (let index = 0; index < atoms.length; index += 1) {
      const left = open(index);
      if (left.length !== 1) continue;
      const order = VALENCE[atoms[index].el] - used(index);
      if (order < 1 || order > 3) return null;
      left[0].order = order;
      changed = true;
    }
  }
  if (bonds.some((bond) => bond.order === null)) return null;
  for (let index = 0; index < atoms.length; index += 1) {
    if (used(index) !== VALENCE[atoms[index].el]) return null;
  }
  return { atoms, bonds };
}

/** A tree's canonical string: rooted at each atom in turn, children sorted; the least. */
export function graphCanon(graph) {
  const { atoms, bonds } = graph;
  const near = atoms.map(() => []);
  for (const bond of bonds) {
    near[bond.a].push([bond.b, bond.order]);
    near[bond.b].push([bond.a, bond.order]);
  }
  const label = (index) => `${atoms[index].el}${atoms[index].h ? `H${atoms[index].h}` : ''}`;
  const rooted = (index, from) => {
    const children = near[index].filter(([other]) => other !== from).map(([other, order]) => `${'-=#'[order - 1]}${rooted(other, index)}`).sort();
    return `${label(index)}${children.length ? `(${children.join(',')})` : ''}`;
  };
  return atoms.map((_, index) => rooted(index, -1)).sort()[0];
}

/** A structure's atoms, hydrogens counted: `{ C: 2, H: 6, O: 1 }`. */
function atomsOf(graph) {
  const atoms = {};
  for (const atom of graph.atoms) {
    atoms[atom.el] = (atoms[atom.el] || 0) + 1;
    if (atom.h) atoms.H = (atoms.H || 0) + atom.h;
  }
  return atoms;
}

const WAY_LIMIT = 4096;

/**
 * The other readings of a sequence that writes two oxygens and then a carbon:
 * `…O–O–C…` (a peroxide), read already, and `…O–C(=O)…`, an acid or an ester
 * written from its oxygen's end (`HO2CCH3`, `CH3CH2OOCCH3`; review #602,
 * December 24, 2026). The hydrogens decide which closes. Each such place is
 * read so or left as typed.
 */
function carbonylAhead(units) {
  const plain = (unit) => unit?.atom && unit.bond === null;
  const isO = (unit, n) => plain(unit) && unit.atom.el === 'O' && unit.atom.n === n && unit.atom.h === 0;
  let variants = [[]];
  for (let i = 0; i < units.length; i += 1) {
    const pair = isO(units[i], 1) && isO(units[i + 1], 1) ? 2 : isO(units[i], 2) ? 1 : 0;
    const carbon = pair ? units[i + pair] : null;
    if (!plain(carbon) || carbon.atom.el !== 'C' || carbon.atom.n !== 1) {
      variants = variants.map((list) => [...list, units[i]]);
      continue;
    }
    const ester = [
      { atom: { ...units[i].atom, n: 1 }, bond: null },
      carbon,
      { group: [{ atom: { el: 'O', n: 1, h: 0, lead: 0 }, bond: null }], n: 1, bond: 2 },
    ];
    const typed = units.slice(i, i + pair + 1);
    variants = variants.length > 8 ? variants.map((list) => [...list, ...typed]) : variants.flatMap((list) => [[...list, ...typed], [...list, ...ester]]);
    i += pair;
  }
  return variants.filter((list) => list.length !== units.length || list.some((unit, i) => unit !== units[i]));
}

/**
 * Read a condensed structural formula: `{ status, graphs, atoms, printed }`.
 *   status 'read'      one structure (`graphs` holds its canonical string)
 *          'ambiguous' more than one structure closes its valences
 *          'valence'   it reads as a skeleton, but no reading closes every
 *                      atom's bonds (CH3CH3CH3)
 *          'unread'    it is not a condensed formula (C3H8O, a charge, a ring)
 * `atoms` is the composition of the first skeleton read (for 'valence',
 * the atoms as typed; null for 'unread').
 */
export function readCondensed(raw) {
  const text = condensedText(raw);
  const printed = printCondensed(text);
  const tokens = text ? tokenize(text) : null;
  const units = tokens && parse(tokens);
  if (!units) return { status: 'unread', graphs: [], atoms: null, printed };
  const ways = [units, ...carbonylAhead(units)].flatMap((list) => build(list, { atoms: [], bonds: [] }, null, null, WAY_LIMIT));
  const graphs = new Map();
  for (const way of ways) {
    const closed = closeValences(way.state);
    if (closed) graphs.set(graphCanon(closed), closed);
  }
  if (!graphs.size) {
    // A skeleton of atoms that make bonds, whose bonds do not close (CH3CH3CH3);
    // a text no skeleton reads (C3H8O, a salt of calcium) is unread.
    const skeletons = build(units, { atoms: [], bonds: [] }, null, null, 64, false);
    const bonding = skeletons.filter((way) => way.state.atoms.every((atom) => VALENCE[atom.el] !== undefined));
    if (!bonding.length) return { status: 'unread', graphs: [], atoms: null, printed };
    return { status: 'valence', graphs: [], atoms: atomsOf(bonding[0].state), printed };
  }
  const [first] = graphs.values();
  return { status: graphs.size === 1 ? 'read' : 'ambiguous', graphs: [...graphs.keys()], atoms: atomsOf(first), printed };
}

/** The canonical string of the one structure a text reads as, or null. */
export function condensedCanon(raw) {
  const reading = readCondensed(raw);
  return reading.status === 'read' ? reading.graphs[0] : null;
}

/** What was read, in print: subscripts, = and ≡; a typed single bond dropped. */
export function printCondensed(text) {
  return condensedText(text)
    .replace(/-/g, '')
    .replace(/#/g, '≡')
    .replace(/([A-Za-z)])(\d+)/g, (_, before, digits) => `${before}${[...digits].map((d) => SUBSCRIPTS[d]).join('')}`);
}

/** Sorted atom counts as one comparable string. */
export const compositionOf = (atoms) => Object.keys(atoms ?? {}).sort().map((el) => `${el}${atoms[el]}`).join(' ');

// The messages, in the house voice of the formula form's. None names an atom,
// a bond's place, or the answer. The example in the condensed sentence is
// chosen, as an ion's charge message chooses its pair, to be none of the
// item's keys (`condensedExample`).
export const CONDENSED_EXAMPLES = Object.freeze(['CH3CH2CH2Cl', 'CH3CH2CH2Br', 'CH3CHFCH3']);
export const CONDENSED_FORM_MESSAGE = 'That has the right atoms — now write it as a condensed structural formula, one carbon at a time, each followed by the hydrogens on it, as in <example>.';
export const CONDENSED_ISOMER_MESSAGE = 'Those are the right atoms, joined another way: that is an isomer of the answer, a different compound.';
export const CONDENSED_BONDS_MESSAGE = 'That reads as more than one structure: put each branch in parentheses after its atom, and type each double bond as = and each triple bond as #.';
export const CONDENSED_VALENCE_MESSAGE = 'In that structure an atom has too many or too few bonds: each carbon makes four, nitrogen three, oxygen two, and hydrogen or a halogen one.';
export const CONDENSED_CAPITALS_MESSAGE = 'Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter.';
export const CONDENSED_UNREAD_MESSAGE = 'That does not read as a condensed structural formula. Type each carbon followed by its hydrogens, a branch in parentheses after its carbon, a double bond as = and a triple bond as #.';

/** The condensed sentence with an example that is none of the keys' structures and has none of their compositions. */
export function condensedFormMessage(keyReadings) {
  const example = CONDENSED_EXAMPLES.find((candidate) => {
    const reading = readCondensed(candidate);
    return keyReadings.every((key) => !key.graphs.some((graph) => reading.graphs.includes(graph)) && compositionOf(key.atoms) !== compositionOf(reading.atoms));
  }) ?? CONDENSED_EXAMPLES[CONDENSED_EXAMPLES.length - 1];
  return CONDENSED_FORM_MESSAGE.replace('<example>', example);
}

const flatLetters = (text) => condensedText(text).replace(/[-=#()\d]/g, '').toLowerCase();

/**
 * Grade a typed condensed formula against a key and its `accept` members
 * (each another key: the formula of a second substance the module prints).
 * @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }}
 */
export function checkCondensed(input, answer, { accept = '' } = {}) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const keys = [answer, ...String(accept || '').split('|')].map((member) => member.trim()).filter(Boolean);
  const keyReadings = keys.map(readCondensed).filter((reading) => reading.status === 'read');
  if (!keyReadings.length) return { status: 'incorrect' };
  const keyGraphs = new Set(keyReadings.flatMap((key) => key.graphs));
  const keyAtoms = new Set(keyReadings.map((key) => compositionOf(key.atoms)));
  const typed = readCondensed(input);
  if (typed.status === 'read' && keyGraphs.has(typed.graphs[0])) return { status: 'correct' };
  if (typed.status === 'ambiguous' && typed.graphs.some((graph) => keyGraphs.has(graph))) return { status: 'form', message: CONDENSED_BONDS_MESSAGE };
  if (typed.status === 'unread' && keys.some((member) => flatLetters(member) === flatLetters(input)) && condensedText(input) !== condensedText(answer)) {
    return { status: 'form', message: CONDENSED_CAPITALS_MESSAGE };
  }
  // The key's atoms in a writing that is no structure: a molecular formula
  // (C3H8O), C2H5OH, a skeleton whose bonds do not close.
  const composition = typed.atoms ? compositionOf(typed.atoms) : moleculeComposition(input);
  if (typed.status !== 'read' && typed.status !== 'ambiguous' && composition && keyAtoms.has(composition)) {
    return { status: 'form', message: condensedFormMessage(keyReadings) };
  }
  if ((typed.status === 'read' || typed.status === 'ambiguous') && keyAtoms.has(compositionOf(typed.atoms))) {
    return { status: 'incorrect', message: CONDENSED_ISOMER_MESSAGE };
  }
  if (typed.status === 'valence') return { status: 'incorrect', message: CONDENSED_VALENCE_MESSAGE };
  if (typed.status === 'unread' && !composition) return { status: 'incorrect', message: CONDENSED_UNREAD_MESSAGE };
  return { status: 'incorrect' };
}

/** The atoms of a text read as an ordinary molecular formula (C3H8O, C2H5OH), or null. */
function moleculeComposition(input) {
  const text = condensedText(input);
  if (!/^(?:[A-Z][a-z]?\d*|\(|\)\d*)+$/.test(text)) return null;
  const atoms = {};
  const tokens = text.match(/[A-Z][a-z]?\d*|\(|\)\d*/g);
  const groups = [];
  for (const token of tokens) {
    if (token === '(') {
      groups.push({});
      continue;
    }
    if (token.startsWith(')')) {
      const group = groups.pop();
      if (!group) return null;
      const times = Number(token.slice(1) || 1);
      const into = groups[groups.length - 1] ?? atoms;
      for (const [el, n] of Object.entries(group)) into[el] = (into[el] || 0) + n * times;
      continue;
    }
    const [, el, n] = /^([A-Z][a-z]?)(\d*)$/.exec(token);
    if (!ELEMENTS.has(el)) return null;
    const into = groups[groups.length - 1] ?? atoms;
    into[el] = (into[el] || 0) + Number(n || 1);
  }
  if (groups.length) return null;
  return compositionOf(atoms);
}

/** Why a condensed KEY (or an accept member) cannot be graded, or null. */
export function condensedKeyProblem(answer, accept = '') {
  for (const member of [answer, ...String(accept || '').split('|').map((entry) => entry.trim()).filter(Boolean)]) {
    const reading = readCondensed(member);
    if (reading.status === 'unread') return `${JSON.stringify(member)} does not read as a condensed structural formula`;
    if (reading.status === 'valence') return `${JSON.stringify(member)} does not close every atom's bonds (C 4, N 3, O 2, a halogen 1)`;
    if (reading.status === 'ambiguous') return `${JSON.stringify(member)} reads as more than one structure — type its double and triple bonds`;
  }
  const graphs = [answer, ...String(accept || '').split('|').map((entry) => entry.trim()).filter(Boolean)].map(condensedCanon);
  if (new Set(graphs).size !== graphs.length) return 'an accept member is the key\'s own structure, already graded correct';
  return null;
}

/** What the field shows a learner it has read, or '' when it reads nothing yet. */
export function previewCondensed(input) {
  const reading = readCondensed(input);
  return reading.status === 'unread' ? '' : reading.printed;
}
