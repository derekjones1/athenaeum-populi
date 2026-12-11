/**
 * organic-names — an organic compound's name in either locant placement
 * (Chemistry 2e chapter 20; December 10, 2026).
 *
 * The book writes the locant of a double bond, a triple bond, or a
 * principal group before the parent name — "4-methyl-1-pentene",
 * "2-propanol", "1,3-butadiene" — and keys it so. IUPAC's 2013
 * recommendations place it before the suffix it locates — "4-methylpent-1-ene",
 * "propan-2-ol", "buta-1,3-diene" — and that is the same name, correct. Until
 * this module the word grader marked it wrong. Here each writing is turned
 * into the other, in either direction, and check-text grades the other
 * writing of a key (and of each `accept` member) as the key.
 *
 * Only a name of this pattern is read: an optional prefix (substituents,
 * cis/trans/E/Z), the locants, a parent of one to twelve carbons, and one
 * suffix — -ene/-yne with an optional multiplier, or -ol/-one/-amine with an
 * optional multiplier on the saturated parent. A name with no suffix to
 * locate ("2,2-dibromobutane", "2-methylbutane") has one writing and is left
 * alone, as is every other name. The rest is the word grader's: a space for
 * a hyphen and capitals stay free; another locant, a locant left out,
 * cis/trans left out or exchanged, and a space inside the name stay wrong.
 *
 * A parent the book writes with no locant for its one suffix — "propene",
 * "ethanol", "2-methylpropene", "trans-1-chloropropene" — has the locant 1
 * left out, and the name that writes it, in either placement, is the same
 * name: "1-propene", "prop-1-ene", "ethan-1-ol", "trans-1-chloroprop-1-ene"
 * (gate, December 10, 2026). Only the locant 1 is added: "ethan-2-ol" stays
 * wrong. Not for a ketone ("propanone" is propan-2-one; the locant 1 names an
 * aldehyde), a multiplied suffix ("ethanediol": which carbons is the
 * author's, in `accept`), or a ring ("cyclohexene"). The converse is not
 * read: a key that prints the locant ("1-butyne") does not take the name
 * without it ("butyne").
 *
 * An ether's common name of two different alkyl groups — "butyl ethyl
 * ether", "isopropylmethyl ether" — takes the groups in either order, written
 * apart or run together (gate, December 10, 2026; `etherWritings`). A name of
 * one group twice ("diethyl ether") has one writing.
 */

const STEM = '(undec|dodec|meth|eth|prop|but|pent|hex|hept|oct|non|dec)';
const LOCANTS = '(\\d+(?:,\\d+)*)';
const MULTIPLIERS = { 2: 'di', 3: 'tri', 4: 'tetra' };
const MULTIPLIER = '(di|tri|tetra)';
// A stereo descriptor stays joined to what follows by its hyphen.
const STEREO_END = /(?:^|[-,])(?:cis|trans|[ez]|\([ez]\))$/;
const STEREO_WORD = /^(?:cis|trans|[ez]|\([ez]\))$/;

// The book's placement: [prefix-]L-<stem><tail>.
const OLD_FORM = new RegExp(`^(?:(.+?)-)?${LOCANTS}-${STEM}(?:(a${MULTIPLIER})?(ene|yne)|an(?:e(${MULTIPLIER.slice(1, -1)}))?(ol|one|amine)|ane${MULTIPLIER}(ol|one|amine))$`);
// IUPAC 2013's: [prefix]<stem>[a|an|ane]-L-[mult]<suffix>.
const NEW_FORM = new RegExp(`^(.*?)${STEM}(a|an|ane)?-${LOCANTS}-${MULTIPLIER}?(ene|yne|ol|one|amine)$`);

/** One spelling to work in: lowercase, every dash a hyphen, no spaces at the ends. */
const plain = (name) => String(name ?? '').normalize('NFC').toLowerCase().replace(/[‐‑‒–—−]/g, '-').trim();

/** `{ prefix, stem, locants, multiplier, suffix }` of a name in either placement, or null. */
export function organicNameParts(name) {
  const text = plain(name);
  if (!text || /\s/.test(text)) return null;
  const old = OLD_FORM.exec(text);
  if (old) {
    const [, prefix = '', locants, stem, , unsatMult, unsat, satMult1, pg1, satMult2, pg2] = old;
    const multiplier = unsatMult ?? satMult1 ?? satMult2 ?? '';
    const suffix = unsat ?? pg1 ?? pg2;
    return checked({ prefix, stem, locants, multiplier, suffix });
  }
  const fresh = NEW_FORM.exec(text);
  if (fresh) {
    const [, before, stem, link = '', locants, multiplier = '', suffix] = fresh;
    const unsaturated = suffix === 'ene' || suffix === 'yne';
    // The link the suffix takes: but-1-ene, buta-1,3-diene, propan-2-ol, ethane-1,2-diol.
    const wanted = unsaturated ? (multiplier ? 'a' : '') : (multiplier ? 'ane' : 'an');
    if (link !== wanted) return null;
    let prefix = before;
    if (prefix.endsWith('-')) {
      prefix = prefix.slice(0, -1);
      if (!STEREO_END.test(prefix)) return null;
    } else if (STEREO_WORD.test(prefix.replace(/^.*[-,]/, ''))) {
      // "transbut-2-ene": a descriptor is joined by its hyphen.
      return null;
    }
    return checked({ prefix, stem, locants, multiplier, suffix });
  }
  return null;
}

/** The parts, kept only when the locants number what the multiplier says. */
function checked(parts) {
  const count = parts.locants.split(',').length;
  if ((MULTIPLIERS[count] ?? (count === 1 ? '' : null)) !== parts.multiplier) return null;
  return parts;
}

/** The name in the book's placement: "4-methyl-1-pentene", "2-propanol", "1,3-butadiene". */
function oldWriting({ prefix, stem, locants, multiplier, suffix }) {
  const unsaturated = suffix === 'ene' || suffix === 'yne';
  const parent = unsaturated ? `${stem}${multiplier ? `a${multiplier}` : ''}${suffix}` : `${stem}an${multiplier ? `e${multiplier}` : ''}${suffix}`;
  return `${prefix ? `${prefix}-` : ''}${locants}-${parent}`;
}

/** The name in IUPAC 2013's placement: "4-methylpent-1-ene", "propan-2-ol", "buta-1,3-diene". */
function newWriting({ prefix, stem, locants, multiplier, suffix }) {
  const unsaturated = suffix === 'ene' || suffix === 'yne';
  const link = unsaturated ? (multiplier ? 'a' : '') : (multiplier ? 'ane' : 'an');
  const joint = !prefix ? '' : STEREO_END.test(prefix) ? `${prefix}-` : prefix;
  return `${joint}${stem}${link}-${locants}-${multiplier}${suffix}`;
}

// A parent with one suffix and no locant: [prefix]<stem><ene|yne|anol|anamine>.
const BARE_FORM = new RegExp(`^(.*?)${STEM}(?:(ene|yne)|an(ol|amine))$`);

/** The two writings of a locant-free parent with the locant 1 written, or []. */
function locantOneWritings(text) {
  const bare = BARE_FORM.exec(text);
  if (!bare) return [];
  const [, prefix, stem, unsat, pg] = bare;
  // The prefix is a substituent joined to the parent ("2-methyl", "1-chloro",
  // "hydroxy", "(…)"), or a stereo descriptor and its hyphen; a ring
  // ("cyclo") or a longer stem's first letters ("hexa" of hexadecene) is not.
  if (prefix && !/(?:yl|o|y|\))$/.test(prefix) && !(prefix.endsWith('-') && STEREO_END.test(prefix.slice(0, -1)))) return [];
  if (/cyclo$/.test(prefix)) return [];
  const suffix = unsat ?? pg;
  const parts = { prefix: prefix.replace(/-$/, ''), stem, locants: '1', multiplier: '', suffix };
  return [oldWriting(parts), newWriting(parts)];
}

// An alkyl group as the book's ether names write it: methyl … decyl, with
// iso, neo, n-, sec-, or tert- before it ("isopropyl", "sec-butyl").
const ALKYL = `(?:iso|neo|n-|sec-|tert-)?${STEM.replace('(', '(?:')}yl`;
// A common ether name: two alkyl groups, apart or run together, and "ether".
const ETHER_FORM = new RegExp(`^(${ALKYL}) ?(${ALKYL}) ether$`);

/**
 * The other writings of an ether's common name of two DIFFERENT groups:
 * "butyl ethyl ether" is also "ethyl butyl ether", and either is also
 * written run together, "butylethyl ether" (gate, December 10, 2026: 20.2's
 * body teaches no order for the two groups, and both orders are names in
 * use). An unbranched group of three or more carbon atoms is also written
 * with "n-", as 20.1's figure of the alkyl groups labels it: "n-butyl ethyl
 * ether" (blind solve, December 10, 2026). A name of one group twice
 * ("diethyl ether") is not this form, and a different group, or the IUPAC
 * alkoxy name, stays wrong.
 */
function etherWritings(text) {
  const ether = ETHER_FORM.exec(text.replace(/\s+/g, ' '));
  if (!ether || ether[1] === ether[2]) return [];
  // A group's writings: "butyl" and "n-butyl"; methyl and ethyl have no "n-".
  const forms = (group) => {
    const bare = group.replace(/^n-/, '');
    if (/^(?:iso|neo|sec-|tert-)/.test(bare) || /^(?:meth|eth)yl$/.test(bare)) return [group];
    return [bare, `n-${bare}`];
  };
  const writings = new Set();
  for (const [first, second] of [[ether[1], ether[2]], [ether[2], ether[1]]]) {
    for (const one of forms(first)) {
      for (const two of forms(second)) {
        writings.add(`${one} ${two} ether`);
        // Run together only where no hyphenated prefix falls mid-word.
        if (!/-/.test(two)) writings.add(`${one}${two} ether`);
      }
    }
  }
  writings.delete(text);
  return [...writings];
}

/**
 * The other writings of an organic name: the other placement's, as a
 * one-member list; for a locant-free parent, the two writings with the locant
 * 1; for an ether's common name of two groups, the other order and the other
 * spacing (`etherWritings`); or [] when the name is not of these patterns.
 */
export function organicNameWritings(name) {
  const text = plain(name);
  if (!text) return [];
  if (/ ether$/.test(text)) return etherWritings(text);
  if (/\s/.test(text)) return [];
  const parts = organicNameParts(text);
  if (!parts) return locantOneWritings(text);
  return [oldWriting(parts), newWriting(parts)].filter((writing) => writing !== text);
}

/** Is the text an organic compound's name — this pattern, or any name built on an alkane's stem and an organic ending? */
export function isOrganicName(name) {
  const text = plain(name);
  if (organicNameParts(text)) return true;
  // The stem opens a word or follows a locant or a substituent ("2-methyl",
  // "chloro", "di"), so "lethal" is not read as "eth" + "al".
  return new RegExp(`(?:^|[\\s\\d,(-]|yl|o|y|di|tri)${STEM}(?:a|an|ane)?(?:-${LOCANTS}-)?${MULTIPLIER}?(?:ane|ene|yne|ol|one|al|amine|oic acid|yl ether)\\b`).test(text)
    && !/\(\s*[ivx]+\s*\)/.test(text);
}
