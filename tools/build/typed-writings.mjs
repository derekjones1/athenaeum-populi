/**
 * The ways `verify:typed` (typed-keys.mjs) types an electron configuration,
 * an ordering, and a set of quantum numbers — kept here, apart from the
 * browser driver, so a test can read them.
 *
 *   configuration   pass A: each subshell and its count as plain digits, a
 *                   space between subshells — what the stem's closing
 *                   sentence asks ("1s2 2s2 2p6"); a core as typed, "[Kr]".
 *                   --variants: the unspaced writing ("1s22s22p6"), the
 *                   caret writing ("1s^2 2s^2 2p^6"), and the shell order
 *                   ("3d6 4s2" for the key's "4s²3d⁶").
 *   ordering        pass A: the members with `<` between them, each charge
 *                   after ^ ("Si^4+ < Al^3+"). --variants: the same order
 *                   from the other end with `>` and bare charges ("K+ >
 *                   Ca2+"), and the comma writing ("Si4+, Al3+, …"), which the
 *                   grader refuses (an ordering needs < or >): typed so
 *                   the refusal and its message are seen.
 *   quantum-numbers pass A: the four values with a space between them, the
 *                   spin as 1/2 or -1/2 — what the stem's closing sentence
 *                   asks ("4 0 0 1/2"). --variants: the other spin, another
 *                   allowed mₗ (where l > 0), the comma list in parentheses,
 *                   the labelled writing, the spin as a decimal — each right
 *                   — and four expected refusals, typed so each message is
 *                   seen: an l its own n does not allow, an mₗ its own l
 *                   does not allow, a possible set of another shell, and
 *                   one of the key's shell in another subshell.
 *   rate-law        pass A: the key as the field's guide says, "rate = " and
 *                   each concentration in brackets with its order after ^,
 *                   subscripts as plain numbers, a charge after its ion
 *                   ("rate = k[NO]^2[Cl2]"). --variants: the factors reversed
 *                   with no "rate =" and each order a plain number straight
 *                   after its bracket ("k[Cl2][NO]2") — right.
 *   mass-action     pass A: the key as the field's guide says, its left side
 *                   kept, subscripts as plain numbers, each power after ^
 *                   and a fraction in parentheses ("[F] =
 *                   (k1[F2]/k-1)^(1/2)"). --variants: the right side alone,
 *                   a whole power as a plain number straight after its
 *                   bracket and a fraction as a decimal
 *                   ("(k1[F2]/k-1)^0.5", "[NH3]2/([N2][H2]3)") — right.
 *   cell            pass A: the key as the stem's closing says, | and ||,
 *                   each charge after ^, the states kept ("Mg(s) |
 *                   Mg^2+(aq) || Ni^2+(aq) | Ni(s)"). --variants: no spaces,
 *                   no states, bare charges, the species of each phase in
 *                   reverse order ("Pt|Cu2+,Cu+||Au3+|Au") — right; and "1 M"
 *                   before the first solute, which the grader refuses (a
 *                   concentration is form): typed so its message is seen.
 */
import { readNuclear, readNuclearSpecies } from '../../assets/js/lib/text/check-nuclear.mjs';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const LETTERS = 'spdf';
const plainSup = (run) => [...run].map((c) => (c === '⁺' ? '+' : c === '⁻' ? '-' : SUP.indexOf(c))).join('');

/** A configuration key's subshells: `{ core, subshells: [[label, count]] }`. */
function subshellsOf(key) {
  const core = /^\[([A-Z][a-z])\]/.exec(key)?.[1] ?? null;
  const subshells = [...key.matchAll(/(\d[spdf])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].map((m) => [m[1], plainSup(m[2])]);
  return { core, subshells };
}

/** `[{ typed, kind }]` for a configuration key, pass A (`variants` false) or B. */
export function configurationWritings(key, { variants = false } = {}) {
  const { core, subshells } = subshellsOf(key);
  const head = core ? `[${core}] ` : '';
  const spaced = (list, caret = '') => head + list.map(([label, count]) => `${label}${caret}${count}`).join(' ');
  if (!variants) return [{ typed: spaced(subshells), kind: 'spaced' }];
  const shellOrder = [...subshells].sort(([a], [b]) => (Number(a[0]) * 10 + LETTERS.indexOf(a[1])) - (Number(b[0]) * 10 + LETTERS.indexOf(b[1])));
  return [
    { typed: (core ? `[${core}]` : '') + subshells.map(([label, count]) => `${label}${count}`).join(''), kind: 'unspaced' },
    { typed: spaced(subshells, '^'), kind: 'caret' },
    { typed: spaced(shellOrder), kind: 'shell-order' },
  ];
}

/** `[{ typed, kind }]` for an ordering key, pass A or B. */
export function orderingWritings(key, { variants = false } = {}) {
  const members = key.split('<').map((member) => member.trim());
  const ascii = (member, caret) => member.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (run) => `${caret ? '^' : ''}${plainSup(run)}`);
  if (!variants) return [{ typed: members.map((member) => ascii(member, true)).join(' < '), kind: 'less-than' }];
  return [
    { typed: [...members].reverse().map((member) => ascii(member, false)).join(' > '), kind: 'greater-than' },
    { typed: members.map((member) => ascii(member, false)).join(', '), kind: 'comma-list' },
  ];
}

/** `[{ typed, kind }]` for a quantum-number key ("4 0 0 +1/2"), pass A or B; a kind that starts "wrong-" is an expected refusal. */
export function quantumWritings(key, { variants = false } = {}) {
  const [n, l, ml, ms] = key.replace(/−/g, '-').split(' ');
  const ascii = (value) => value.replace(/^\+/, '');
  const set = (...values) => values.map(ascii).join(' ');
  if (!variants) return [{ typed: set(n, l, ml, ms), kind: 'spaced' }];
  const N = Number(n);
  const L = Number(l);
  const other = ms.startsWith('-') ? '1/2' : '-1/2';
  const out = [{ typed: set(n, l, ml, other), kind: 'other-spin' }];
  if (L > 0) out.push({ typed: set(n, l, String(Number(ml) === L ? -L : L), ms), kind: 'other-ml' });
  out.push(
    { typed: `(${[n, l, ml, ms].map(ascii).join(', ')})`, kind: 'comma-list' },
    { typed: `n = ${n}, l = ${l}, ml = ${ascii(ml)}, ms = ${ascii(ms)}`, kind: 'labelled' },
    { typed: set(n, l, ml, ms.startsWith('-') ? '-0.5' : '0.5'), kind: 'decimal-spin' },
    { typed: set(n, n, '0', ms), kind: 'wrong-l-for-n' },
    { typed: set(n, l, String(L + 1), ms), kind: 'wrong-ml-for-l' },
    { typed: set(String(N + 1), l, ml, ms), kind: 'wrong-shell' },
  );
  if (N >= 2) out.push({ typed: set(n, String(L === 0 ? 1 : 0), '0', ms), kind: 'wrong-subshell' });
  return out;
}

/**
 * A change in an ICE table keyed as an expression in x (`-2x`, `x`,
 * `\frac{4}{3}x`, `-\frac{1}{4}x`; 13.4), as `{ keys, variant }` for a plain
 * fill-in's MathLive field, or null for any other key. Pass A types the
 * coefficient, then x — a fraction as "4x/3", which the field's "/" sets as
 * the fraction 4x over 3; --variants types the fraction in parentheses before
 * x, "(4/3)x", and a whole coefficient with "*", "2*x".
 */
export function changeInXWritings(key) {
  const match = /^(-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d*))x$/.exec(String(key ?? '').replace(/−/g, '-').replace(/\\[td]frac/g, '\\frac'));
  if (!match) return null;
  const [, sign, top, bottom, whole] = match;
  if (top) return { keys: `${sign}${top === '1' ? '' : top}x/${bottom}`, variant: { keys: `${sign}(${top}/${bottom})x`, kind: 'fraction-before-x' } };
  return { keys: `${sign}${whole}x`, variant: whole ? { keys: `${sign}${whole}*x`, kind: 'times-sign' } : null };
}

/** A charge key ("4", "-3") as typed number first ("4+", "3-") and sign first ("+4", "-3"). */
export function chargeWritings(answer) {
  const value = Number(String(answer).replace(/−/g, '-'));
  const sign = value < 0 ? '-' : '+';
  return { numberFirst: `${Math.abs(value)}${sign}`, signFirst: `${sign}${Math.abs(value)}` };
}

/** `[{ typed, kind }]` for a mass-action key ("[F] = (k₁[F₂]/k₋₁)¹⁄²", "Kc = [NH₃]²/([N₂][H₂]³)"), pass A or B. */
export function massActionWritings(key, { variants = false } = {}) {
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const plain = (text, power) => {
    let out = '';
    let depth = 0;
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      if (c === '[') depth += 1;
      if (c === ']') depth -= 1;
      if (SUB.includes(c)) { out += SUB.indexOf(c); continue; }
      if (c === '₋') { out += '-'; continue; }
      const run = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+(?:⁄[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/.exec(text.slice(i));
      if (!run) { out += c; continue; }
      i += run[0].length - 1;
      // Inside a bracket a superscript is a charge; outside, a power.
      out += depth > 0 ? `^${plainSup(run[0])}` : power(run[0].split('⁄').map(plainSup), text[i - run[0].length]);
    }
    return out;
  };
  if (!variants) return [{ typed: plain(String(key), ([top, bottom]) => (bottom ? `^(${top}/${bottom})` : `^${top}`)), kind: 'guide' }];
  const right = String(key).replace(/^[^=]*=\s*/, '');
  const decimal = ([top, bottom], before) => {
    if (!bottom) return before === ']' && /^\d+$/.test(top) ? top : `^${top}`;
    const value = Number(top) / Number(bottom);
    return Number.isInteger(value * 1000) ? `^${value}` : `^(${top}/${bottom})`;
  };
  return [{ typed: plain(right, decimal), kind: 'right-side-plain-powers' }];
}

/** `[{ typed, kind }]` for a rate-law key ("rate = k[NO]²[Cl₂]"), pass A or B. */
export function rateLawWritings(key, { variants = false } = {}) {
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const factors = [...String(key).matchAll(/\[([^\]]+)\]([⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g)].map(([, inner, order]) => ({
    inner: inner.replace(/[₀-₉]/g, (c) => SUB.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (run) => `^${plainSup(run)}`),
    order: plainSup(order),
  }));
  if (!variants) return [{ typed: `rate = k${factors.map((f) => `[${f.inner}]${f.order ? `^${f.order}` : ''}`).join('')}`, kind: 'guide' }];
  return [{ typed: `k${[...factors].reverse().map((f) => `[${f.inner}]${f.order}`).join('')}`, kind: 'reversed-plain-order' }];
}

/** `[{ typed, kind }]` for a cell-schematic key ("Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)"), pass A or B. */
export function cellWritings(key, { variants = false } = {}) {
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const plainSpecies = (text) => text.replace(/[₀-₉]/g, (c) => SUB.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (run) => `^${plainSup(run)}`);
  const halves = String(key).split(' ‖ ').map((half) => half.split(' | ').map((phase) => phase.split(', ')));
  const write = (list, species, phaseJoin, lineJoin, doubleJoin) => list.map((half) => half.map((phase) => phase.map(species).join(phaseJoin)).join(lineJoin)).join(doubleJoin);
  const guide = write(halves, plainSpecies, ', ', ' | ', ' || ');
  if (!variants) return [{ typed: guide, kind: 'closing' }];
  const bare = (text) => plainSpecies(text.replace(/\((?:s|l|g|aq)\)$/, '')).replace(/\^/g, '');
  const reversed = halves.map((half) => half.map((phase) => [...phase].reverse()));
  // "1 M" before the first species that is an ion (a solute): the first in its half-cell otherwise.
  let concentrated = false;
  const marked = halves.map((half) => half.map((phase) => phase.map((species) => {
    if (concentrated || !/[⁺⁻]/.test(species)) return species;
    concentrated = true;
    return `1 M ${species}`;
  })));
  // H₃O⁺ typed for the key's H⁺ (December 3, 2026: one hydrogen ion, as in the equation form).
  const holdsProton = halves.flat(2).some((species) => /^H⁺(?:\((?:s|l|g|aq)\))?$/.test(species));
  const hydronium = halves.map((half) => half.map((phase) => phase.map((species) => species.replace(/^H⁺(?=\(|$)/, 'H₃O⁺'))));
  return [
    { typed: write(reversed, bare, ',', '|', '||'), kind: 'bare-reversed-in-phase' },
    { typed: write(marked, plainSpecies, ', ', ' | ', ' || '), kind: 'wrong-concentration' },
    ...(holdsProton ? [{ typed: write(hydronium, plainSpecies, ', ', ' | ', ' || '), kind: 'hydronium-for-proton' }] : []),
  ];
}

/**
 * A condensed structural formula's key (`answerForm="condensed"`, chapter
 * 20: "CH₃CH=CHCH₃", "CH≡CCH₂CH₃", "CH₃CH(OH)CH₃"), typed two ways:
 *   guide    pass A — as the field's guide says: subscripts as plain digits,
 *            = for a double bond and # for a triple ("CH3CH=CHCH3").
 *   variant  --variants — another writing of the one structure: a key with
 *            a bond drawn typed with its bonds left out, which the hydrogens
 *            decide ("CH3CHCHCH3"); a key with none typed with a single bond
 *            between the atoms of its main chain ("CH3-CH(OH)-CH3"). Both
 *            are right.
 */
export function condensedWritings(key) {
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const guide = String(key).replace(/[₀-₉]/g, (c) => SUB.indexOf(c)).replace(/≡/g, '#').replace(/\s+/g, '');
  if (/[=#]/.test(guide)) return { guide, variant: guide.replace(/[=#]/g, ''), variantKind: 'bonds-left-out' };
  let depth = 0;
  let variant = '';
  let chain = false;
  for (let at = 0; at < guide.length; at += 1) {
    const c = guide[at];
    if (c === '(') depth += 1;
    if (c === ')') depth -= 1;
    const atom = depth === 0 && /[A-Z]/.test(c) && c !== 'H';
    // Between two atoms of the main chain: never after the hydrogens or the
    // groups written before the first atom (HOCH2…, (CH3)3C…).
    // (…and before a halogen, whose one bond is single: "(CH3)3C-Cl".)
    if (atom && chain && (/[\dH)]/.test(guide[at - 1]) || /^(?:Cl|Br|F|I)(?![a-z])/.test(guide.slice(at)))) variant += '-';
    if (atom) chain = true;
    variant += c;
  }
  return { guide, variant, variantKind: 'single-bonds-typed' };
}

/**
 * A nuclear equation's key (`answerForm="nuclear"`, chapter 21:
 * "²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n"), or one nuclide or particle keyed in a
 * formula item ("¹₀n", 21.2's missing species), typed two ways:
 *   guide    pass A — as the field's guide says: each species ^A_Z then its
 *            symbol, the arrow -> ("^27_13Al + ^4_2He -> ^30_15P + ^1_0n").
 *   variant  --variants — a second ordinary writing: the atomic number
 *            first ("_13^27Al"), the proton as p ("^1_1p"), the alpha
 *            particle as the word ("alpha"), a beta particle or positron as
 *            the word with its sign ("beta", "beta+"), and, in an equation
 *            whose key prints no γ product, "+ gamma" among the products
 *            (free). Both are right.
 */
export function nuclearWritings(key) {
  const reading = readNuclear(key).readings[0];
  const sides = reading ? reading.sides : [readNuclearSpecies(key)];
  const signed = (z) => (z > 0 ? `+${z}` : String(z));
  const guideOf = (species) => `${species.coef > 1 ? species.coef : ''}^${species.a}_${species.symbol === 'e' || species.symbol === 'β' ? signed(species.z) : species.z}${species.symbol}`;
  const variantOf = (species) => {
    const coef = species.coef > 1 ? species.coef : '';
    if (species.a === 4 && species.z === 2) return `${coef}alpha`;
    if (species.a === 0 && Math.abs(species.z) === 1) return `${coef}beta${species.z > 0 ? '+' : ''}`;
    const symbol = species.a === 1 && species.z === 1 ? 'p' : species.symbol;
    return `${coef}_${species.symbol === 'e' ? signed(species.z) : species.z}^${species.a}${symbol}`;
  };
  const write = (of) => sides.map((side) => side.map(of).join(' + ')).join(' -> ');
  // An equation whose key prints no γ product: the variant adds one, free
  // (the parent's γ ruling, chapter 21).
  if (reading && !reading.sides[1].some((species) => species.symbol === 'γ')) {
    return { guide: write(guideOf), variant: `${write(variantOf)} + gamma`, variantKind: 'atomic-first-particle-words-plus-gamma' };
  }
  return { guide: write(guideOf), variant: write(variantOf), variantKind: 'atomic-first-particle-words' };
}
