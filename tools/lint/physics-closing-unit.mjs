/**
 * The unit a Physics closing names (docs/briefs/physics/author.md §4; decided
 * December 24, 2026): one named unit is spelled out ("in meters"), and a
 * quotient or product unit is its symbol ("in m/s", "in N·m"), never its name
 * ("in meters per second", "in newton-meters").
 *
 * Read is the closing alone — each sentence of a `fillin`'s question that
 * opens with "Enter" — so a source stem that says "meters per second squared"
 * keeps its words. "Square meters" and "cubic meters" are powers of one unit
 * and pass.
 *
 * Measured December 24, 2026 on every Physics 1 page: one hit, 1.3's
 * "kilometers per million years (km/My)".
 */
const PREFIX = '(?:kilo|centi|milli|micro|nano|pico|mega|giga)?';
const UNIT = `(?:${PREFIX}(?:meter|gram|second|joule|watt|newton|pascal|hertz|volt|coulomb|mole|liter|electronvolt|calorie|kelvin|radian)s?|feet|foot|inch(?:es)?|miles?|yards?|pounds?|minutes?|hours?|days?|years?|degrees?|revolutions?|atmospheres?)`;
const QUOTIENT = new RegExp(`\\b${UNIT}(?: squared| cubed)? per (?:(?:square|cubic|thousand|million|billion) )?${UNIT}(?: squared| cubed| per ${UNIT})?\\b`, 'i');
const PRODUCT = new RegExp(`\\b${PREFIX}(?:newton|joule|watt|gram|foot|pascal|volt)s?[- ](?:${PREFIX}(?:meter|second|gram)s?|hours?|pounds?)(?: squared| cubed)?(?: per (?:(?:square|cubic) )?${UNIT}(?: squared| cubed)?)?\\b`, 'i');

const sentencesOf = (question) => String(question ?? '').split(/(?<=[.?!][)”’"]?)\s+/);

/** The quotient or product unit a closing spells out, as written, or null. */
export function spelledUnit(question) {
  for (const sentence of sentencesOf(question)) {
    if (!/^\(?Enter\b/.test(sentence)) continue;
    const found = PRODUCT.exec(sentence) ?? QUOTIENT.exec(sentence);
    if (found) return found[0];
  }
  return null;
}

export function closingUnitHits(items) {
  return items.filter((item) => item.kind === 'fillin').flatMap((item) => {
    const written = spelledUnit(item.params.question);
    return written ? [{ index: item.index, message: `fillin (${String(item.params.question).replace(/\s+/g, ' ').slice(0, 40)}…): the closing spells out "${written}" — a quotient or product unit is its symbol in a closing ("in m/s", "in m/s²", "in km/h", "in N·m"); one named unit is spelled out ("in meters")` }] : [];
  });
}
