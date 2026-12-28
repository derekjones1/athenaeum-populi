/**
 * The arithmetic a Physics page prints is right. (Gate round 3 of Chapter 9,
 * December 28, 2026: its readings found two examples of Section 9.6 whose
 * numbers do not give the result printed under them, and nothing had checked.)
 *
 * `printedArithmeticHits(text)` reads every chain of equal things in math,
 * inline or displayed (`… = (0.20\ \text{kg})(3.0\ \text{m/s}) = 0.60\ …`),
 * works out each member that is numbers and units alone, and holds each to the
 * one before it. It reads numerals (grouped, powers of ten), + − × · / and
 * juxtaposition, `\frac`, `\sqrt`, powers, brackets, absolute values, sines,
 * cosines, tangents and their inverses, π, percent, degrees, the units below
 * with their prefixes (so "= 455 km" is held to a sum in meters), î, ĵ, k̂,
 * `\cancel`, and an `aligned` set inside a fraction. Two sides of different
 * dimensions, "2 − 4 = −2 m", are held together by their numbers alone.
 *
 * It does NOT read, and passes over in silence: a member with a letter in it;
 * a unit it does not know; °C and °F; a dot or cross product; ±, `\ln`,
 * `\log`; numbers in prose; a result that a sentence or a new display cuts off
 * from its working; a wrong formula rightly worked out; and a wrong unit.
 * A result may differ by half a unit in its last place, and one after
 * `\approx` by one part in twenty.
 *
 * Measured the same day on Physics 1: 417 pairs held together, 0 hits; with
 * each result moved by one unit in its last place, 306 of 307 are seen. The
 * other books are not read: their `=` signs run through limits and cases.
 */
import { mathSpans } from '../lib/content.mjs';

/* ---- units ----------------------------------------------------------------- */

// Dimensions in the order m, kg, s, mol, K, A.
const D = (m = 0, kg = 0, s = 0, mol = 0, K = 0, A = 0) => [m, kg, s, mol, K, A];
const UNITS = {
  m: [1, D(1)], g: [1e-3, D(0, 1)], s: [1, D(0, 0, 1)], N: [1, D(1, 1, -2)], J: [1, D(2, 1, -2)], W: [1, D(2, 1, -3)], Pa: [1, D(-1, 1, -2)], Hz: [1, D(0, 0, -1)],
  mol: [1, D(0, 0, 0, 1)], K: [1, D(0, 0, 0, 0, 1)], A: [1, D(0, 0, 0, 0, 0, 1)], C: [1, D(0, 0, 1, 0, 0, 1)], V: [1, D(2, 1, -3, 0, 0, -1)], T: [1, D(0, 1, -2, 0, 0, -1)],
  L: [1e-3, D(3)], eV: [1.602176634e-19, D(2, 1, -2)], cal: [4.184, D(2, 1, -2)],
};
const PLAIN_UNITS = {
  min: [60, D(0, 0, 1)], h: [3600, D(0, 0, 1)], hr: [3600, D(0, 0, 1)], d: [86400, D(0, 0, 1)], y: [3.15576e7, D(0, 0, 1)], yr: [3.15576e7, D(0, 0, 1)],
  in: [0.0254, D(1)], ft: [0.3048, D(1)], yd: [0.9144, D(1)], mi: [1609.344, D(1)], mile: [1609.344, D(1)], miles: [1609.344, D(1)], mph: [0.44704, D(1, 0, -1)], lb: [4.4482216, D(1, 1, -2)], hp: [745.7, D(2, 1, -3)], atm: [101325, D(-1, 1, -2)], psi: [6894.757, D(-1, 1, -2)],
  u: [1.66053907e-27, D(0, 1)], rad: [1, D()], rev: [2 * Math.PI, D()], t: [1000, D(0, 1)],
};
const PREFIXES = { p: 1e-12, n: 1e-9, μ: 1e-6, µ: 1e-6, m: 1e-3, c: 1e-2, k: 1e3, M: 1e6, G: 1e9, T: 1e12, P: 1e15, E: 1e18, f: 1e-15 };
function unitOf(name) {
  if (Object.hasOwn(PLAIN_UNITS, name)) return PLAIN_UNITS[name];
  if (Object.hasOwn(UNITS, name)) return UNITS[name];
  const base = name.slice(1);
  return Object.hasOwn(PREFIXES, name[0]) && Object.hasOwn(UNITS, base) ? [PREFIXES[name[0]] * UNITS[base][0], UNITS[base][1]] : null;
}

/* ---- quantities: a dimension, and a value on each of 1, î, ĵ, k̂ ------------ */

class Unread extends Error {}
const same = (a, b) => a.every((n, i) => Math.abs(n - b[i]) < 1e-9);
const scalar = (v, dim = D(), ulp = null) => ({ dim, parts: { 1: { v, ulp } } });
const only = (q) => { const names = Object.keys(q.parts); if (names.length !== 1 || names[0] !== '1') throw new Unread('vector'); return q.parts[1].v; };
/** `keep`: the factor is a unit or a power of ten, which leaves the last place where it was. */
function times(a, b, sign = 1) {
  const vector = [a, b].filter((q) => Object.keys(q.parts).some((name) => name !== '1'));
  if (vector.length > 1 || (sign < 0 && vector[0] === b && vector.length)) throw new Unread('vector product');
  const [many, one] = vector[0] === b ? [b, a] : [a, b];
  const by = sign < 0 ? 1 / only(one) : only(one);
  const last = (ulp) => (one.exact && ulp !== null ? Math.abs(ulp * by) : many.exact && one.parts[1].ulp !== null && sign > 0 ? Math.abs(one.parts[1].ulp * only({ parts: { 1: Object.values(many.parts)[0] } })) : null);
  return {
    dim: a.dim.map((n, i) => n + sign * b.dim[i]), exact: Boolean(a.exact && b.exact),
    parts: Object.fromEntries(Object.entries(many.parts).map(([name, { v, ulp }]) => [name, { v: v * by, ulp: last(ulp) }])),
  };
}
function plus(a, b, sign) {
  const zero = (q) => Object.values(q.parts).every(({ v }) => v === 0);
  if (!same(a.dim, b.dim) && !zero(a) && !zero(b)) throw new Unread('sum of two dimensions');
  const parts = { ...a.parts };
  for (const [name, { v, ulp }] of Object.entries(b.parts)) parts[name] = parts[name] && parts[name].v !== 0 ? { v: parts[name].v + sign * v, ulp: null } : { v: sign * v, ulp };
  return { dim: zero(a) ? b.dim : a.dim, parts };
}
const power = (q, n) => ({ dim: q.dim.map((d) => d * n), exact: q.exact, parts: { 1: { v: only(q) ** n, ulp: null } } });

/* ---- reading ---------------------------------------------------------------- */

const NUMERAL = /^(?:\d{1,3}(?:(?:\{,\}|,)\d{3})+|\d+)(?:\.\d*)?|^\.\d+/;
const UNIT_TEXT = /^\\(?:text|mathrm|textrm)\s*\{([^{}]*)\}/;
const clean = (tex) => tex
  .replace(/\\begin\{(?:aligned|gathered|array|split)\}(?:\{[^{}]*\})?|\\end\{(?:aligned|gathered|array|split)\}/g, ' ')
  .replace(/\\\\(?:\s*\[[^\]]*\])?/g, ' ').replace(/&/g, ' ')
  .replace(/\\(?:left|right|big|Big|bigg|Bigg|displaystyle|bigl|bigr|Bigl|Bigr)(?![a-zA-Z])/g, '')
  .replace(/\\(?:q?quad(?![a-zA-Z])|[ ,;:!])|~/g, ' ').replace(/\\[dtc]frac(?![a-zA-Z])/g, '\\frac').replace(/−/g, '-')
  .replace(/\{\s*\\cdot\s*\}/g, '\\cdot ').replace(/\\%/g, '%').replace(/°/g, '^\\circ ');

class Reader {
  constructor(tex, bare = false) { this.bare = bare; this.s = clean(tex); this.i = 0; }
  skip() { while (/\s/.test(this.s[this.i] ?? '')) this.i += 1; }
  rest() { this.skip(); return this.s.slice(this.i); }
  take(re) { const m = re.exec(this.rest()); if (m) this.i += m[0].length; return m; }
  all() { const q = this.sum(); if (this.rest()) throw new Unread(this.rest()); return q; }
  group() {
    if (this.take(/^\{/)) { const q = this.sum(); if (!this.take(/^\}/)) throw new Unread('brace'); return q; }
    const digit = this.take(/^\d/);
    if (digit) return scalar(Number(digit[0]));
    throw new Unread('group');
  }
  sum() {
    let sign = 1;
    let q = null;
    for (;;) {
      const op = this.take(/^[+-]/);
      if (op) sign *= op[0] === '-' ? -1 : 1;
      else if (q) return q;
      const next = this.product();
      const signed = { ...next, parts: Object.fromEntries(Object.entries(next.parts).map(([name, part]) => [name, q ? part : { ...part, v: sign * part.v }])) };
      q = q ? plus(q, next, sign) : signed;
      sign = 1;
      if (!/^[+-]/.test(this.rest())) return q;
    }
  }
  product() {
    let q = this.factor();
    for (;;) {
      if (this.take(/^(?:\\times|\\cdot|·|×|\*)(?![a-zA-Z])/)) q = times(q, this.signedFactor());
      else if (this.take(/^(?:\/|\\div(?![a-zA-Z]))/)) {
        // A unit goes with the numeral it stands after: "90 m/3.6 s".
        const numeral = /^[\d.]/.test(this.rest());
        let under = this.signedFactor();
        while (numeral && UNIT_TEXT.test(this.rest())) under = times(under, this.factor());
        q = times(q, under, -1);
      }
      else if (/^(?:[\d.([{%]|\^\s*\{?\s*\\circ|\\(?:text|mathrm|textrm|frac|sqrt|sin|cos|tan|pi|hat|circ|cancel|lvert)(?![a-zA-Z]))/.test(this.rest())) q = times(q, this.factor());
      else return q;
    }
  }
  signedFactor() { const minus = this.take(/^[+-]/)?.[0] === '-'; const q = this.factor(); return minus ? times(q, { ...scalar(-1), exact: true }) : q; }
  raised(q) {
    if (/^\^\s*\{?\s*\\circ/.test(this.rest())) return q;
    if (!this.take(/^\^/)) return q;
    const n = this.group();
    if (!same(n.dim, D())) throw new Unread('power');
    return power(q, only(n));
  }
  factor() {
    if (this.take(/^\^\s*(?:\{\s*\\circ\s*\}|\\circ)/) || this.take(/^\\circ(?![a-zA-Z])/)) {
      if (/^\\(?:text|mathrm)\s*\{\s*[CF]\s*\}/.test(this.rest())) throw new Unread('temperature');
      return { ...scalar(Math.PI / 180), exact: true };
    }
    if (this.take(/^%/)) return { ...scalar(0.01), exact: true };
    const hat = this.take(/^\\hat\s*\{?\s*(?:\\(?:mathbf|imath|jmath|boldsymbol|text)\s*)?\{?\s*([ijk]|(?<=\\[ij]math\s*)|)\s*\}?\s*\}?/);
    if (hat) { if (!hat[1]) throw new Unread('hat'); return { dim: D(), exact: true, parts: { [hat[1]]: { v: 1, ulp: null } } }; }
    const fn = this.take(/^\\(sin|cos|tan)(?![a-zA-Z])/);
    if (fn) {
      const inverse = this.take(/^\^\s*\{\s*-\s*1\s*\}/);
      const squared = inverse ? null : this.take(/^\^\s*(?:\{\s*(\d)\s*\}|(\d))/);
      const bracket = /^[([{]/.test(this.rest());
      let x = bracket ? this.bracket() : this.factor();
      // ("cos 8π/9": what a bare argument runs on to.)
      for (let on = true; on && !bracket;) {
        on = false;
        if (/^\\pi(?![a-zA-Z])/.test(this.rest())) { x = times(x, this.factor()); on = true; }
        else if (this.take(/^\/(?=\s*\d)/)) { x = times(x, this.factor(), -1); on = true; }
      }
      while (/^(?:\^\s*\{?\s*\\circ|\\circ)/.test(this.rest()) || (!bracket && /^\\text\s*\{\s*rad/.test(this.rest()))) x = times(x, this.factor());
      if (!same(x.dim, D())) throw new Unread('angle');
      const f = inverse ? { sin: Math.asin, cos: Math.acos, tan: Math.atan }[fn[1]] : Math[fn[1]];
      // (Rounded where cos 90° is 6 × 10⁻¹⁷.)
      return scalar((Math.round(f(only(x)) * 1e14) / 1e14) ** Number(squared?.[1] ?? squared?.[2] ?? 1));
    }
    if (this.take(/^\\pi(?![a-zA-Z])/)) return this.raised(scalar(Math.PI));
    if (this.take(/^\\frac(?![a-zA-Z])/)) { const over = this.group(); return this.raised(times(over, this.group(), -1)); }
    if (this.take(/^\\sqrt(?![a-zA-Z])/)) {
      const root = this.take(/^\[\s*(\d)\s*\]/);
      return this.raised(power(this.group(), 1 / Number(root?.[1] ?? 2)));
    }
    if (this.take(/^\\cancel\s*(?=\{)/)) return this.raised(this.bracket());
    if (this.take(/^(?:\\lvert(?![a-zA-Z])|\|)/)) {
      const q = this.sum();
      if (!this.take(/^(?:\\rvert(?![a-zA-Z])|\|)/)) throw new Unread('bar');
      return this.raised({ ...q, parts: { 1: { v: Math.abs(only(q)), ulp: q.parts[1].ulp } } });
    }
    const text = this.take(UNIT_TEXT);
    if (text) return this.unit(text[1]);
    if (/^[([{]/.test(this.rest())) return this.raised(this.bracket());
    const numeral = this.take(NUMERAL);
    if (!numeral) throw new Unread(this.rest().slice(0, 12));
    const digits = numeral[0].replace(/[{},]/g, '');
    if (digits === '10' && /^\^/.test(this.rest()) && !/^\^\s*\{?\s*\\circ/.test(this.rest())) return { ...this.raised(scalar(10)), exact: true };
    const places = digits.includes('.') ? digits.split('.')[1].length : -/0*$/.exec(digits)[0].length;
    return this.raised(scalar(Number(digits), D(), Number(digits) === 0 ? null : 10 ** -places));
  }
  bracket() {
    const open = this.take(/^[([{]/)[0];
    const q = this.sum();
    if (!this.take({ '(': /^\)/, '[': /^\]/, '{': /^\}/ }[open])) throw new Unread('bracket');
    return q;
  }
  unit(words) {
    let q = { ...scalar(1), exact: true };
    let sign = 1;
    const names = words.trim().split(/\s*([/·⋅])\s*|\s+/).filter(Boolean);
    if (!names.length) return q;
    names.forEach((name, at) => {
      if (name === '/') { sign = -1; return; }
      if (name === '·' || name === '⋅') return;
      const written = /^([A-Za-zμµ]+)([²³]?)$/.exec(name);
      const found = written ? unitOf(written[1]) : null;
      if (!found) throw new Unread(`unit ${name}`);
      let one = { ...(this.bare ? scalar(1) : scalar(found[0], found[1])), exact: true };
      if (written[2]) one = { ...power(one, written[2] === '²' ? 2 : 3), exact: true };
      // `\text{m/s}^2` raises the second alone.
      if (at === names.length - 1) one = { ...this.raised(one), exact: true };
      q = { ...times(q, one, sign), exact: true };
    });
    return q;
  }
}
/** The value of a member that is numbers and units alone, or null; `bare`: with every unit read as 1. */
export function valueOf(tex, bare = false) { try { return new Reader(tex, bare).all(); } catch (error) { if (error instanceof Unread) return null; throw error; } }

/* ---- chains ------------------------------------------------------------------ */

/** Split at depth 0 of braces, brackets, and environments. */
function splitTop(tex, separator) {
  const pieces = [];
  let depth = 0;
  let from = 0;
  for (let at = 0; at < tex.length;) {
    const rest = tex.slice(at);
    const environment = /^\\(begin|end)\{[a-z]+\*?\}(?:\{[^{}]*\})?/.exec(rest);
    if (environment) { depth += environment[1] === 'begin' ? 1 : -1; at += environment[0].length; continue; }
    if ('{(['.includes(tex[at])) depth += 1;
    else if ('})]'.includes(tex[at])) depth -= 1;
    const found = depth === 0 ? separator.exec(rest) : null;
    if (found) { pieces.push({ text: tex.slice(from, at), next: found[0] }); at += found[0].length; from = at; continue; }
    at += tex[at] === '\\' ? (/^\\[a-zA-Z]+/.exec(rest)?.[0].length ?? 2) : 1;
  }
  pieces.push({ text: tex.slice(from), next: null });
  return pieces;
}
const ENVIRONMENT = /^\s*\\begin\{(aligned|gathered|align\*?|split|array|cases)\}(?:\{[^{}]*\})?([\s\S]*)\\end\{\1\}\s*[.,;]?\s*$/;
/** The rows of a display: those of its outer `aligned`, or the whole of it. */
export function displayRows(tex) {
  const inner = ENVIRONMENT.exec(tex)?.[2];
  return inner === undefined ? [tex] : splitTop(inner, /^\\\\(?:\s*\[[^\]]*\])?/).map(({ text }) => text);
}
const RELATION = /^(?:=|\\approx(?![a-zA-Z])|\\simeq(?![a-zA-Z])|\\cong(?![a-zA-Z])|\\sim(?![a-zA-Z])|≈|\\equiv(?![a-zA-Z])|\\(?:le|ge|leq|geq|ne|neq|lt|gt|propto)(?![a-zA-Z])|[<>])/;
const BREAK = /^(?:,(?!\d{3})|;|\\(?:Rightarrow|Longrightarrow|rightarrow|to|implies|therefore|qquad)(?![a-zA-Z])|⇒)/;
/** The chains of equal members a span prints: `[{ members, relations }]`. */
export function chainsOf(tex) {
  const chains = [];
  let open = null;
  for (const row of displayRows(tex)) {
    const bare = row.replace(/^\s*(?:&|\\q?quad(?![a-zA-Z])|\\[ ,;:!]|\s)*/, '');
    // A row that opens on a relation, or that has none, goes on with the chain above it.
    const pieces = splitTop(bare, BREAK);
    pieces.forEach(({ text }, at) => {
      const members = splitTop(text.replace(/&/g, ' '), RELATION);
      const goesOn = at === 0 && open && (members[0].text.trim() === '' || members.length === 1);
      if (!goesOn) { open = { members: [''], relations: [] }; chains.push(open); }
      open.members[open.members.length - 1] += ` ${members[0].text}`;
      members.slice(1).forEach((member, index) => { open.relations.push(members[index].next); open.members.push(member.text); });
    });
  }
  return chains;
}

const APPROX = /approx|sim|cong|≈/;
/** Does the member print a relation at its top level? */
export const relationIn = (tex) => splitTop(tex.replace(/&/g, ' '), RELATION).length > 1;
/** The two are one quantity, to the figures of the second. */
export const quantitiesAgree = (a, b) => same(a.dim, b.dim) && agrees(a, b, false);

/** Is `right` what `left` comes to? */
function agrees(left, right, loose) {
  const names = new Set([...Object.keys(left.parts), ...Object.keys(right.parts)]);
  return [...names].every((name) => {
    const [a, b] = [left.parts[name]?.v ?? 0, right.parts[name]?.v ?? 0];
    const last = right.parts[name]?.ulp ?? null;
    const slack = Math.max(last === null ? 0.005 * Math.abs(b) : 0.5001 * last, loose ? 0.05 * Math.abs(b) : 0);
    return Math.abs(a - b) <= slack + 1e-12 * Math.abs(a);
  });
}

const squash = (tex) => tex.replace(/\\\\(?:\s*\[[^\]]*\])?|&/g, ' ').replace(/\s+/g, ' ').trim();
/** What the left side comes to, in the unit of the right: the right's number times the ratio of the two. */
function wrongResult(left, right, comes, said) {
  const names = [...new Set([...Object.keys(comes.parts), ...Object.keys(said.parts)])];
  const off = names.map((name) => {
    const [a, b] = [comes.parts[name]?.v ?? 0, said.parts[name]?.v ?? 0];
    return `${name === '1' ? '' : `${name}: `}${b ? `${Number((a / b).toPrecision(5))} times it` : `${Number(a.toPrecision(5))}`}`;
  });
  return `"${squash(left).slice(0, 160)}" does not come to "${squash(right).slice(0, 60)}" (it comes to ${off.join(', ')}) — a learner who works the printed numbers gets another result; print the numbers that give it, or correct it and say so in a Source note`;
}

export function printedArithmeticHits(text) {
  return mathSpans(String(text), { maskCode: true }).flatMap(({ tex, index }) => chainsOf(tex).flatMap(({ members, relations }) => {
    const hits = [];
    let held = null;
    members.forEach((member, at) => {
      if (at > 0 && !/^(?:=|\\equiv|\\approx|\\simeq|\\cong|\\sim|≈)/.test(relations[at - 1])) held = null;
      const [value, bare] = [valueOf(member), valueOf(member, true)];
      if (!bare) return;
      if (held) {
        const loose = APPROX.test(relations[at - 1]);
        const oneKind = value && held.value && same(held.value.dim, value.dim);
        // Units left out of the one side ("2 − 4 = −2 m"), or "J/mol · K" read
        // as it is typed: then the numbers alone are held together.
        if (!(oneKind ? agrees(held.value, value, loose) : agrees(held.bare, bare, loose))) hits.push({ index, message: wrongResult(held.member, member, oneKind ? held.value : held.bare, oneKind ? value : bare) });
      }
      held = { value, bare, member };
    });
    return hits;
  }));
}
