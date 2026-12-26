/**
 * check-mass — grading for a typed MASS-ACTION EXPRESSION
 * (`answerForm="mass-action"`; Chemistry 2e from Section 12.6 on, approved
 * November 29, 2026).
 *
 * A mass-action expression is concentrations, partial pressures, and
 * constants multiplied, divided, and raised to powers, with nothing added:
 * the concentration of an intermediate from a fast first step,
 * `[F] = (k₁[F₂]/k₋₁)¹⁄²` (12.6), and from chapter 13 on an equilibrium
 * constant or a reaction quotient, `Kc = [NH₃]²/([N₂][H₂]³)`,
 * `KP = P(NH₃)²/(P(N₂)P(H₂)³)`. The key is the expression in print, in
 * Unicode, with its left side.
 *
 * What is compared is the expression's VALUE as a product of powers — each
 * symbol with its net exponent — so every algebraic writing of it is one
 * answer: `(k1[F2]/k-1)^(1/2)`, `sqrt(k1[F2]/k-1)`, `(k1/k-1)^0.5 [F2]^0.5`.
 *
 *   correct    the key's symbols with the key's net powers: the factors in
 *              any order and any grouping; a power after `^`, as a
 *              superscript, in braces or parentheses, as a fraction or a
 *              decimal; a root as `sqrt( )` or `√( )`; `*`, `·`, or `×`
 *              between factors; a formula in any writing the formula field
 *              reads; the left side, its letter without the subscript
 *              (`K =` for `Kc =`), a word for it, or none
 *   form       the right expression written another way: a concentration
 *              without its square brackets; a symbol written twice; the
 *              right relation not solved for the left side (`[F]² =
 *              k₁[F₂]/k₋₁`); a formula's capitals; another constant's or
 *              quotient's symbol on the left (`Qp =` or `Kc =` for `Qc =`)
 *   incorrect  anything else — with a sentence only where it says nothing
 *              about the answer: no expression at all, a sum. A wrong
 *              power, an inverted quotient, a missing or added symbol gets
 *              NO sentence.
 *
 * HOW IT IS READ. Factors written side by side bind before a slash, as the
 * book's stacked fraction reads when it is typed on one line:
 * `[NH3]^2/[N2][H2]^3` is [NH₃]² over [N₂][H₂]³, and the field reads back
 * "[NH₃]²/([N₂][H₂]³)" so the learner sees it. A written `*` does not:
 * `a/b*c` is (a/b)c. A RESPONSE with a slash is also read strictly left to
 * right, and is right when either reading is the key (checkMassAction); a
 * KEY must read one way (the lint). A rate constant's subscript follows it, signed or not:
 * `k1`, `k_1`, `k-1`, `k_{-1}`, `k₋₁` — nothing is subtracted in this form,
 * so `k-1` can only be k₋₁. `K` and `Q` with an optional subscript (`Kc`,
 * `K_c`, `KP`, `Ksp`, `Qc`) are constants; a partial pressure is `P(NH3)`
 * or `P_NH3`. A bare capital `R` or `T` — one no small letter or digit
 * follows, outside square brackets — is the gas constant or the
 * temperature, a symbol with a power like any other (`KP = Kc(RT)⁻¹`,
 * 13.2): `Kc/(RT)`, `Kc(RT)^-1`, and `Kc R^-1 T^-1` are one answer. Before
 * chapter 13 a bare `R` or `T` read as no formula, and the response did not
 * read; in square brackets (`[R]`, a general species) it is a species still.
 * Where the right side holds a `K` or a `Q`, the left side is a quantity and
 * not a label: `Kc = Kc(RT)⁻¹` is not `KP = Kc(RT)⁻¹`, and `Kc = KP(RT)` is
 * that relation solved for the other constant.
 *
 * Nothing here names a symbol or a power of the key.
 */
import { prettySpecies } from './check-chem.mjs';
import { RATE_BRACKETS, RATE_CAPITALS, RATE_COEFFICIENT_INSIDE, coefficientInside, RATE_LETTER_CAPITALS, readFactor } from './check-rate.mjs';

export const MASS_UNREAD = 'That does not read as an expression. Type it as in [X]^2[Y]/[Z].';
export const MASS_SUM = 'This expression is a product or a quotient — each concentration or constant raised to a power — with nothing added or subtracted.';
export const MASS_BRACKETS = RATE_BRACKETS;
export const MASS_TWICE = 'Write each concentration and each constant once, with its power as its exponent.';
export const MASS_SOLVE = 'That relation is right — now solve it for the quantity the question asks for, alone on the left side.';
// The right expression under the symbol of another quantity — "Qp =" or
// "Kc =" for Qc (review #431, December 24, 2026: both were correct, and
// telling Q from K and Qc from QP is what 13.2 teaches).
export const MASS_LEFT_SIDE = 'The right side is right. The symbol on the left is not the one the question asks for: Q is a reaction quotient and K an equilibrium constant, and the subscript says which one.';
export const MASS_CAPITALS = RATE_CAPITALS;
export const MASS_LETTER_CAPITALS = RATE_LETTER_CAPITALS;
export const MASS_CAPITAL_K = 'Write a rate constant as a small k, not a capital K.';

const SUPERS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const GLYPHS = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4' };
const NUMBER = /^(?:\d+(?:\.\d+)?|\.\d+)(?:\s*(?:[eE]\s*[-+]?\d+|[×*·]\s*10\s*\^\s*\(?\s*[-+]?\d+\s*\)?))?/;

/** A typed power as a number: `2`, `-1`, `1/2`, `0.5`, `½`, `¹⁄²`; NaN when it does not read. */
function powerValue(raw) {
  const text = [...String(raw)].map((c) => {
    if (SUPERS.includes(c)) return SUPERS.indexOf(c);
    if (SUBS.includes(c)) return SUBS.indexOf(c);
    return { '⁻': '-', '⁺': '+', '⁄': '/' }[c] ?? GLYPHS[c] ?? c;
  }).join('').replace(/\s+/g, '');
  if (!/^[-+]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/\d+)?$/.test(text)) return NaN;
  const [top, bottom] = text.split('/');
  const value = Number(top) / (bottom === undefined ? 1 : Number(bottom));
  return Number.isFinite(value) ? value : NaN;
}

/** A power in the book's print: `²`, `⁻¹`, `¹⁄²`. */
function powerText(value) {
  const sup = (n) => [...String(Math.abs(n))].map((c) => SUPERS[Number(c)]).join('');
  for (let bottom = 1; bottom <= 12; bottom += 1) {
    const top = Math.round(value * bottom);
    if (Math.abs(top / bottom - value) < 1e-9) return `${top < 0 ? '⁻' : ''}${sup(top)}${bottom === 1 ? '' : `⁄${sup(bottom)}`}`;
  }
  return `^${value}`;
}

const prepare = (raw) => String(raw ?? '').normalize('NFC')
  .replace(/[‐‑‒–—−]/g, '-')
  .replace(/\\(?:left|right|displaystyle|text|mathrm|mathit|ce)(?![A-Za-z])/g, '')
  .replace(/\\[,;!: ]/g, ' ')
  .replace(/\$/g, '')
  .replace(/\\cdot(?![A-Za-z])|\\times(?![A-Za-z])/g, '*')
  .replace(/\\sqrt(?![A-Za-z])/g, 'sqrt')
  .trim();

/**
 * Parse one side: `{ node, flags, symbols }`. A node is
 * `{ type: 'sym', id, fold, shown, bracket }`, `{ type: 'num', value, shown }`,
 * `{ type: 'mul', items }`, `{ type: 'div', top, bottom }`,
 * `{ type: 'pow', base, power }`, or `{ type: 'sqrt', inner }`.
 */
function parseSide(source, { loose = false } = {}) {
  const t = source;
  let i = 0;
  const flags = { junk: false, sum: false };
  const symbols = [];
  const skip = () => { while (i < t.length && /\s/.test(t[i])) i += 1; };
  const matching = (open, close, from) => {
    let depth = 0;
    for (let j = from; j < t.length; j += 1) {
      if (t[j] === open) depth += 1;
      else if (t[j] === close) { depth -= 1; if (!depth) return j; }
    }
    return -1;
  };
  const symbol = (entry) => { symbols.push(entry); return { type: 'sym', ...entry }; };
  const species = (inner, bracket, kind = '') => {
    if (bracket === 'square' && coefficientInside(inner)) flags.inside = true;
    const factor = readFactor(inner);
    // Letters in square brackets that read as no formula ("[f2]") stay a
    // symbol, so the right expression but for its capitals can be told so.
    const unread = Boolean(factor) && factor.id === null && bracket === 'square' && /^[A-Za-z0-9₀-₉+\-⁺⁻^_]+$/.test(String(inner).trim());
    if (!factor || (factor.id === null && !unread)) { flags.junk = true; return null; }
    if (unread) {
      // A general species the book writes with letters that are no element's
      // (HA, A⁻, HB⁺ in an acid's or a base's expression) is a symbol of its
      // own, read by its letters, counts, and charge.
      const spelled = String(inner).trim().normalize('NFKC').replace(/[−–]/g, '-').replace(/[\s_^{}]/g, '');
      const general = /^[A-Z][A-Za-z0-9]*[+-]?\d*[+-]?$/.test(spelled);
      const charge = /(\d*[+-]|[+-]\d*)$/.exec(spelled)?.[0] ?? '';
      const body = spelled.slice(0, spelled.length - charge.length);
      const shown = `[${body.replace(/\d/g, (d) => SUBS[Number(d)])}${[...charge].map((c) => (c === '+' ? '⁺' : c === '-' ? '⁻' : SUPERS[Number(c)])).join('')}]`;
      return symbol({ id: `${general ? '' : '!'}${kind}[${spelled}]`, fold: `${kind}[${factor.letters}]`, bracket, shown, unread: !general });
    }
    const shown = typeof factor.shown === 'string' ? factor.shown : prettySpecies(factor.shown);
    return symbol({
      id: `${kind}[${factor.id}]`, fold: `${kind}[${factor.letters}]`, letter: Boolean(factor.letter), bracket,
      shown: kind ? `P(${shown})` : `[${shown}]`,
    });
  };
  const takePower = (afterBracket) => {
    skip();
    let rest = t.slice(i);
    if (rest[0] === '^') {
      i += 1;
      skip();
      rest = t.slice(i);
      const group = /^[{(]\s*([^{}()]*)\s*[})]/.exec(rest);
      if (group) { i += group[0].length; return powerValue(group[1]); }
      const plain = /^[-+]?\s*(?:[½⅓⅔¼¾]|(?:\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*\d+)?)/.exec(rest);
      if (plain) { i += plain[0].length; return powerValue(plain[0]); }
      return NaN;
    }
    const sup = /^[⁺⁻]?[⁰¹²³⁴-⁹]+(?:[⁄/][⁰¹²³⁴-⁹₀-₉]+)?/.exec(rest);
    if (sup) { i += sup[0].length; return powerValue(sup[0]); }
    // A plain number straight after a square bracket, as a keyboard writes a subscript.
    const plain = afterBracket ? /^\d+(?:\.\d+)?/.exec(rest) : null;
    if (plain) { i += plain[0].length; return powerValue(plain[0]); }
    return null;
  };
  let quotient;
  const atom = () => {
    skip();
    const rest = t.slice(i);
    const c = rest[0];
    if (c === '[') {
      const close = matching('[', ']', i);
      if (close < 0) { flags.junk = true; i = t.length; return null; }
      const node = species(t.slice(i + 1, close), 'square');
      i = close + 1;
      return node && { ...node, afterBracket: true };
    }
    if (c === '(' || c === '{') {
      i += 1;
      const inner = quotient(c === '(' ? ')' : '}');
      skip();
      if (t[i] !== (c === '(' ? ')' : '}')) { flags.junk = true; return inner; }
      i += 1;
      // A product in parentheses stays one factor in print: Kc(RT), not KcRT.
      return inner && inner.type === 'mul' ? { ...inner, group: true } : inner;
    }
    const root = /^(?:sqrt|√)\s*/.exec(rest);
    if (root) {
      i += root[0].length;
      const inner = atom();
      return inner && { type: 'sqrt', inner };
    }
    if (/^\\[dt]?frac(?![A-Za-z])/.test(rest)) {
      i += /^\\[dt]?frac/.exec(rest)[0].length;
      const top = atom();
      const bottom = atom();
      return top && bottom ? { type: 'div', top, bottom } : null;
    }
    // A rate constant and its subscript: k, k1, k_1, k-1, k_{-1}, k₋₁.
    const constant = /^k(?![a-z])(?:\s*_\s*\{\s*([-₋]?\s*[0-9₀-₉]+)\s*\}|\s*_\s*([-₋]?[0-9₀-₉]+)|([-₋]?[0-9₀-₉]+))?/.exec(rest);
    if (constant) {
      i += constant[0].length;
      const index = [...(constant[1] ?? constant[2] ?? constant[3] ?? '')].map((d) => (d === '₋' ? '-' : SUBS.includes(d) ? SUBS.indexOf(d) : d)).join('').replace(/\s+/g, '');
      const shown = `k${[...index].map((d) => (d === '-' ? '₋' : SUBS[Number(d)])).join('')}`;
      return symbol({ id: `k${index}`, fold: `k${index}`, shown, bracket: 'square' });
    }
    // A rate constant typed with a capital: K1, K_-1.
    const capital = /^K(?:\s*_\s*\{\s*([-₋]?\s*[0-9₀-₉]+)\s*\}|\s*_\s*([-₋]?[0-9₀-₉]+)|([-₋]?[0-9₀-₉]+))/.exec(rest);
    if (capital) {
      i += capital[0].length;
      const index = [...(capital[1] ?? capital[2] ?? capital[3])].map((d) => (d === '₋' ? '-' : SUBS.includes(d) ? SUBS.indexOf(d) : d)).join('').replace(/\s+/g, '');
      return symbol({ id: `K#${index}`, fold: `k${index}`, shown: `K${[...index].map((d) => (d === '-' ? '₋' : SUBS[Number(d)])).join('')}`, bracket: 'square', capitalK: true });
    }
    // An equilibrium constant or a reaction quotient: K, Kc, K_c, KP, Ksp, Q, Qc.
    const named = /^([KQ])(?:\s*_\s*\{\s*([A-Za-z]{1,3})\s*\}|\s*_\s*([A-Za-z]{1,3})|([a-z]{1,3}|P)(?![a-z]|[A-QS-Z]))?(?![a-z])/.exec(rest);
    if (named) {
      i += named[0].length;
      const index = named[2] ?? named[3] ?? named[4] ?? '';
      const id = `${named[1]}:${index.toLowerCase()}`;
      return symbol({ id, fold: id, shown: `${named[1]}${index}`, bracket: 'square', named: true });
    }
    // A partial pressure: P(NH3), P_NH3, P_{NH3}.
    const pressure = /^[Pp]\s*(?:_\s*)?(?=[({])|^[Pp]\s*_\s*(?=[A-Z])/.exec(rest);
    if (pressure) {
      i += pressure[0].length;
      if (t[i] === '(' || t[i] === '{') {
        const close = matching(t[i], t[i] === '(' ? ')' : '}', i);
        if (close < 0) { flags.junk = true; i = t.length; return null; }
        const node = species(t.slice(i + 1, close), 'square', 'P');
        i = close + 1;
        return node;
      }
      const run = /^[A-Za-z0-9₀-₉]+/.exec(t.slice(i));
      i += run[0].length;
      return species(run[0], 'square', 'P');
    }
    const number = NUMBER.exec(rest);
    if (number) {
      i += number[0].length;
      const value = Number(number[0].replace(/\s+/g, '').replace(/[×*·]10\^\(?([-+]?\d+)\)?/, 'e$1'));
      return { type: 'num', value, shown: number[0].replace(/\s+/g, '') };
    }
    // The gas constant and the temperature (13.2's KP = Kc(RT)⁻¹): a bare
    // capital R or T that no small letter or digit follows ("Ra", "Ti", "T2"
    // are not these).
    const gas = /^[RT](?![a-z0-9₀-₉])/.exec(rest);
    if (gas) {
      i += 1;
      return symbol({ id: gas[0], fold: gas[0], shown: gas[0], bracket: 'square', constant: true });
    }
    // A formula with no bracket at all ("k1 F2 / k-1").
    const bare = /^[A-Z][A-Za-z0-9₀-₉]*/.exec(rest);
    if (bare) {
      i += bare[0].length;
      const node = species(bare[0], 'none');
      return node && { ...node, afterBracket: true };
    }
    return null;
  };
  const power = () => {
    let node = atom();
    if (!node) return null;
    for (;;) {
      const afterBracket = node.afterBracket === true;
      const value = takePower(afterBracket);
      if (value === null) break;
      if (!(value === value)) { flags.junk = true; break; }
      node = { type: 'pow', base: node, power: value };
    }
    return node;
  };
  const startsAtom = () => { skip(); return i < t.length && /[[({A-Za-z0-9.√\\]/.test(t[i]); };
  const juxtaposed = () => {
    const items = [];
    while (startsAtom()) {
      const at = i;
      const node = power();
      if (!node) { if (i === at) break; continue; }
      if (node.type === 'mul' && !node.group) items.push(...node.items); else items.push(node);
    }
    if (!items.length) return null;
    return items.length === 1 ? items[0] : { type: 'mul', items };
  };
  quotient = (closer) => {
    let left = juxtaposed();
    for (;;) {
      skip();
      const c = t[i];
      if (c === undefined || c === closer) break;
      if (c === '/' || c === '*' || c === '·' || c === '×' || c === '+' || c === '-') {
        i += 1;
        if (c === '+' || c === '-') flags.sum = true;
        // Read loosely, a slash divides by the one factor after it.
        const right = c === '/' && loose ? power() : juxtaposed();
        if (!right) { flags.junk = true; break; }
        if (!left) { flags.junk = true; left = right; continue; }
        if (c === '/') left = { type: 'div', top: left, bottom: right };
        else left = { type: 'mul', items: [...(left.type === 'mul' ? left.items : [left]), ...(right.type === 'mul' ? right.items : [right])] };
        continue;
      }
      const next = loose && left ? juxtaposed() : null;
      if (next) { left = { type: 'mul', items: [...(left.type === 'mul' ? left.items : [left]), ...(next.type === 'mul' ? next.items : [next])] }; continue; }
      flags.junk = true;
      break;
    }
    return left;
  };
  const node = quotient();
  skip();
  if (i < t.length || !node) flags.junk = true;
  return { node, flags, symbols };
}

/** A word that labels the left side and is no quantity: `Kc`, `K`, `Q`, `rate`. */
const isLabel = (side) => side.symbols.length === 0
  || (side.node?.type === 'sym' && side.node.named === true);

/**
 * Read a typed or printed expression: `{ left, right, sum, junk, symbols }`,
 * each side `{ node, label, text }` (`left` null when there is no `=`), or
 * null when the text holds an arrow or more than one equals sign.
 */
export function readMassAction(raw, { loose = false } = {}) {
  const text = prepare(raw);
  if (!text) return null;
  if (/<=>|<->|->|=>|⟶|→|⇌/.test(text)) return null;
  const sides = text.split('=');
  if (sides.length > 2) return null;
  const right = parseSide(sides[sides.length - 1].trim(), { loose });
  let left = null;
  if (sides.length === 2) {
    const words = sides[0].trim();
    // A plain word that is no formula and no constant ("rate", "x") is a label.
    const word = /^[A-Za-z]+$/.test(words) && !/^k$/.test(words) && !/^[KQ]/.test(words) && readFactor(words)?.id == null;
    const side = word ? { node: null, flags: { junk: false, sum: false }, symbols: [] } : parseSide(words, { loose });
    if (!words) return null;
    // Where the right side holds a K or a Q (KP = Kc(RT)⁻¹), a constant on
    // the left is the quantity asked, not a label for the expression.
    const relation = right.symbols.some((entry) => entry.named);
    left = { ...side, label: word || (isLabel(side) && !relation), text: words.replace(/[\s_{}]/g, '') };
  }
  const symbols = [...(left && !left.label ? left.symbols : []), ...right.symbols];
  return {
    left,
    right,
    symbols,
    junk: right.flags.junk || Boolean(left && !left.label && left.flags.junk) || Boolean(left && left.label && left.symbols.length > 1),
    sum: right.flags.sum || Boolean(left && left.flags.sum),
    inside: Boolean(right.flags.inside || left?.flags.inside),
  };
}

/** A node as a product of powers: `{ coefficient, powers: Map(id → power) }`, ids by `by` (`id` or `fold`). */
function monomial(node, by = 'id') {
  const out = { coefficient: 1, powers: new Map() };
  const walk = (n, scale) => {
    if (!n) return;
    if (n.type === 'sym') out.powers.set(n[by], (out.powers.get(n[by]) ?? 0) + scale);
    else if (n.type === 'num') out.coefficient *= n.value ** scale;
    else if (n.type === 'mul') n.items.forEach((item) => walk(item, scale));
    else if (n.type === 'div') { walk(n.top, scale); walk(n.bottom, -scale); } else if (n.type === 'pow') walk(n.base, scale * n.power);
    else if (n.type === 'sqrt') walk(n.inner, scale / 2);
  };
  walk(node, 1);
  for (const [id, value] of out.powers) if (Math.abs(value) < 1e-9) out.powers.delete(id);
  return out;
}
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
/** Whether `a` is `b` raised to `power`. */
function samePowers(a, b, power = 1) {
  if (a.powers.size !== b.powers.size || !near(a.coefficient, b.coefficient ** power)) return false;
  for (const [id, value] of b.powers) if (!a.powers.has(id) || !near(a.powers.get(id), value * power)) return false;
  return true;
}
/** `a` over `b`, as one product of powers. */
function ratio(a, b) {
  const out = { coefficient: a.coefficient / b.coefficient, powers: new Map(a.powers) };
  for (const [id, value] of b.powers) {
    const net = (out.powers.get(id) ?? 0) - value;
    if (Math.abs(net) < 1e-9) out.powers.delete(id); else out.powers.set(id, net);
  }
  return out;
}
/** Whether `a` is some nonzero power of `b`: the same relation, solved for something else. */
function somePower(a, b) {
  const [first] = b.powers.keys();
  if (first === undefined || !a.powers.has(first)) return false;
  const power = a.powers.get(first) / b.powers.get(first);
  return Math.abs(power) > 1e-9 && samePowers(a, b, power);
}

/** How a reading stands against the key under one naming of the symbols: 'same', 'unsolved', or null. */
function standing(read, key, by) {
  const side = (part) => monomial(part.node, by);
  const right = side(read.right);
  const keyRight = side(key.right);
  const quantity = read.left && !read.left.label;
  if (!quantity) return samePowers(right, keyRight) ? 'same' : null;
  const left = side(read.left);
  // The key's left side as a quantity: its own symbol, even where it is a label (Kc).
  const keyLeft = key.left.node ? side(key.left) : null;
  if (!keyLeft) return null;
  if ((samePowers(left, keyLeft) && samePowers(right, keyRight)) || (samePowers(left, keyRight) && samePowers(right, keyLeft))) return 'same';
  return somePower(ratio(right, left), ratio(keyRight, keyLeft)) ? 'unsolved' : null;
}

const readable = (read) => Boolean(read) && !read.junk && Boolean(read.right.node) && read.symbols.length > 0;
const hasRoot = (node) => Boolean(node) && (node.type === 'sqrt' || [node.inner, node.base, node.top, node.bottom, ...(node.items ?? [])].some(hasRoot));

/**
 * @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }}
 *
 * A slash typed on one line is read both ways — `a/bc` as a over bc, the
 * stacked fraction typed flat, and as (a/b)c, left to right — and the
 * response is right when either reading is the key: `(k1/k-1 [F2])^(1/2)`
 * and `[NH3]^2/[N2][H2]^3` are each what their writer meant.
 */
export function checkMassAction(input, answer) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  const tight = gradeReading(input, answer, false);
  if (tight.status === 'correct' || !String(input).includes('/')) return tight;
  const loose = gradeReading(input, answer, true);
  const rank = (verdict) => (verdict.status === 'correct' ? 3 : verdict.status === 'form' ? 2 : verdict.message ? 0 : 1);
  return rank(loose) > rank(tight) ? loose : tight;
}

/**
 * Whether the response labels the expression with a constant or a quotient
 * other than the key's: another letter (K for Q), or its letter with another
 * subscript. The bare letter, and Keq, name no other quantity, and agree.
 */
function otherLabel(read, key) {
  const typed = read.left?.label && read.left.node?.type === 'sym' && read.left.node.named ? read.left.node.id : null;
  const asked = key.left?.label && key.left.node?.type === 'sym' && key.left.node.named ? key.left.node.id : null;
  if (!typed || !asked || typed === asked) return false;
  const [letter] = asked.split(':');
  return typed !== `${letter}:` && typed !== `${letter}:eq`;
}

function gradeReading(input, answer, loose) {
  const key = readMassAction(answer);
  if (!readable(key) || !key.left || key.sum) return { status: 'incorrect' };
  const read = readMassAction(input, { loose });
  if (!readable(read)) return { status: 'incorrect', message: MASS_UNREAD };
  if (read.sum) return { status: 'incorrect', message: MASS_SUM };
  if (read.inside) return { status: 'incorrect', message: RATE_COEFFICIENT_INSIDE };
  const stands = standing(read, key, 'id');
  const once = new Set(read.symbols.map((entry) => entry.id)).size === read.symbols.length;
  const bracketed = read.symbols.every((entry) => entry.bracket === 'square');
  if (stands) {
    if (!bracketed) return { status: 'form', message: MASS_BRACKETS };
    if (stands === 'unsolved') return { status: 'form', message: MASS_SOLVE };
    if (!once) return { status: 'form', message: MASS_TWICE };
    if (otherLabel(read, key)) return { status: 'form', message: MASS_LEFT_SIDE };
    return { status: 'correct' };
  }
  // The right expression but for a formula's capitals: told only where the rest is right.
  if (bracketed && once && standing(read, key, 'fold') === 'same') {
    const keyIds = new Set(key.symbols.map((entry) => entry.id));
    const off = read.symbols.filter((entry) => !keyIds.has(entry.id));
    if (off.every((entry) => entry.capitalK)) return { status: 'form', message: MASS_CAPITAL_K };
    if (off.some((entry) => entry.capitalK)) return { status: 'incorrect' };
    // Of an unnamed species' letter ([a] for [A]) the element sentence is wrong: it is no symbol.
    return { status: 'form', message: off.every((entry) => /^\[[a-z]\]$/.test(entry.fold)) ? MASS_LETTER_CAPITALS : MASS_CAPITALS };
  }
  return { status: 'incorrect' };
}

/** A node in the book's print. */
function print(node) {
  if (node.type === 'sym' || node.type === 'num') return node.shown;
  if (node.type === 'mul') {
    return node.items.map((item, at) => `${at > 0 && item.type === 'num' && node.items[at - 1].type === 'num' ? '·' : ''}${item.type === 'div' || item.group ? `(${print(item)})` : print(item)}`).join('');
  }
  if (node.type === 'div') {
    const top = node.top.type === 'div' ? `(${print(node.top)})` : print(node.top);
    const bottom = node.bottom.type === 'div' || node.bottom.type === 'mul' ? `(${print(node.bottom)})` : print(node.bottom);
    return `${top}/${bottom}`;
  }
  if (node.type === 'sqrt') return `√(${print(node.inner)})`;
  const base = node.base.type === 'sym' || node.base.type === 'num' ? print(node.base) : `(${print(node.base)})`;
  return `${base}${powerText(node.power)}`;
}

/** What the field shows it has read, in the book's print, or ''. */
export function previewMassAction(input) {
  const read = readMassAction(input);
  if (!readable(read) || read.sum || read.symbols.some((entry) => entry.unread)) return '';
  const left = !read.left ? '' : `${read.left.node && !read.left.flags.junk ? print(read.left.node) : read.left.text} = `;
  return `${left}${print(read.right.node)}`;
}

const powersText = (product) => [...(near(product.coefficient, 1) ? [] : [String(product.coefficient)]),
  ...[...product.powers].map(([id, value]) => `${id}^${Math.round(value * 1e6) / 1e6}`).sort()].join(' ');

const loosely = (text) => {
  const read = readMassAction(text, { loose: true });
  return readable(read) && !read.sum && read.left?.node ? `${powersText(monomial(read.left.node))} = ${powersText(monomial(read.right.node))}` : null;
};

/** The expression's canonical spelling — `[F] = [F2]^0.5 k-1^-0.5 k1^0.5` — or null. Reads the source's print too. */
export function massActionCanon(text) {
  const read = readMassAction(String(text ?? '').replace(/\s*[.;,]\s*$/, ''));
  if (!readable(read) || read.sum) return null;
  const left = !read.left ? '' : `${read.left.node && !read.left.flags.junk ? powersText(monomial(read.left.node)) : 'label'} = `;
  return `${left}${powersText(monomial(read.right.node))}`;
}

/** Why a mass-action KEY cannot be graded, or null (the lint, through chemKeyProblem). */
export function massActionKeyProblem(answer, accept = '') {
  if (String(accept ?? '').trim()) return 'a mass-action expression takes no accept list: the order and grouping of the factors, the writing of each power, and the left side are already free';
  const text = String(answer ?? '');
  const read = readMassAction(text);
  if (!readable(read) || read.sum) return `${JSON.stringify(answer)} does not read as a mass-action expression — concentrations, pressures, and constants multiplied, divided, and raised to powers, as in Kc = [NH₃]²/([N₂][H₂]³)`;
  if (!read.left || !read.left.node || read.left.flags.junk || read.left.node.type !== 'sym') return `${JSON.stringify(answer)} has no left side that is one quantity — a key is solved for what the question asks, as in [F] = … or Kc = …`;
  if (read.symbols.some((entry) => entry.bracket !== 'square')) return `${JSON.stringify(answer)} writes a concentration without its square brackets`;
  const ids = [...read.right.symbols, ...read.left.symbols].map((entry) => entry.id);
  if (new Set(ids).size !== ids.length) return `${JSON.stringify(answer)} writes a symbol twice — each concentration and constant stands once, with its net power`;
  if (read.symbols.some((entry) => entry.unread || entry.capitalK)) return `${JSON.stringify(answer)} holds a symbol that does not read — a formula in square brackets, a rate constant as a small k`;
  if (hasRoot(read.right.node)) return `${JSON.stringify(answer)} writes a root — the book prints it as a power: ( )¹⁄²`;
  if (massActionCanon(text) !== loosely(text)) return `${JSON.stringify(answer)} reads two ways — put the denominator in parentheses`;
  const printed = `${print(read.left.node)} = ${print(read.right.node)}`;
  if (printed !== text.normalize('NFC')) return `${JSON.stringify(answer)} is not written in print — subscripts, charges, and powers as Unicode, a quotient with one slash and its denominator in parentheses, a root as the power ¹⁄²: ${JSON.stringify(printed)}`;
  return null;
}
