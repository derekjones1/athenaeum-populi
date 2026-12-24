/**
 * A plus sign on every positive signed display (fix pass of December 3,
 * 2026, the 17.3 run's "For Derek" item 2; playbook "Numeric keys",
 * `answerDisplay`). `(text, items) → [{ index, message }]`;
 * `DISPLAY_SIGN_LINTS` names it and `DISPLAY_SIGN_LINTS_ON` says it is on.
 *
 * The display of a signed quantity prints "+" when the value is positive,
 * whatever the source prints; the key stays bare (`answer="24.7"`,
 * `answerDisplay="$+24.7\ \text{J/K}$"`), a zero prints no sign, and a
 * negative display is unchanged. 17.3 printed "+" on every potential while
 * chapter 16 printed it on one ΔS and no ΔG.
 *
 * A quantity is signed when its question asks for one — read from the
 * closing sentence (the last "Enter …" sentence; a stem with none, its last
 * question or imperative): a change of enthalpy, entropy, or free energy,
 * standard or not, of the universe included; an enthalpy, heat, or free
 * energy of formation, combustion, solution, or reaction; "the heat, $q$";
 * any potential; a quantity a closing names by a Δ symbol; an equilibrium
 * table's "change for X in terms of $x$"; and any closing that asks "as a
 * signed number" (oxidation state, formal charge). Not signed: an amount of
 * heat ("Enter the heat in kilojoules." under "how much heat is produced",
 * and every ask tools/lib/heat-ask.mjs reads as an amount), an enthalpy of
 * vaporization, fusion, or sublimation asked as a property, an activation
 * energy, a photon's or an orbit's energy (one is never negative, the other
 * never positive), a heat capacity, an "increase" or "decrease", a "change
 * in torr" asked as "how much will … change" beside a stated size, and a
 * temperature. The `charge` form (`$4+$`) writes its sign after the number
 * and is not read.
 *
 * The reverse is read too: a "+" on a display whose ask is not signed, and
 * a sign on a zero.
 *
 * On a Physics page only the zero is read (December 23, 2026, Physics 1 gate
 * rulings): the book prints a positive component, displacement, velocity, or
 * potential energy with no plus sign and the display follows its print, so
 * neither the "+" demand ("What is $\Delta x$?" asked for one) nor its
 * reverse is made there.
 */
import { subjectOf } from '../lib/books.mjs';
import { heatAsk } from '../lib/heat-ask.mjs';

const sentencesOf = (text) => String(text ?? '').replace(/\s+/g, ' ').split(/(?<=[.?!][)”’"]?)\s+(?=[A-Z(¿$])/).map((sentence) => sentence.trim()).filter(Boolean);
const ASK = /^(?:Enter|Calculate|Determine|Find|Compute|Estimate|What|How|Use|Using)\b|\?$/;
/** The sentence that says what an item asks: the last "Enter …" sentence, else the last question or imperative. */
export function closingOf(question) {
  const sentences = sentencesOf(question);
  return [...sentences].reverse().find((sentence) => /^Enter\b/.test(sentence))
    ?? [...sentences].reverse().find((sentence) => ASK.test(sentence))
    ?? sentences.at(-1) ?? '';
}

const PROPERTY = /\b(?:enthalpy|heat) of (?:vaporization|fusion|sublimation)\b/i;
const SIGNED = [
  /\b(?:enthalpy|entropy|free energy)\b/i,
  /\bheat of (?:formation|combustion|solution|reaction)\b/i,
  /\$q\$/,
  /\bpotential\b/i,
  /\$\\Delta\b/,
  /\bchange for\b.*\bin terms of\b/i,
  /\bas a signed number\b/i,
];
// A relative clause says which value is asked, not what it is: 16.4's
// "Enter the temperature, in kelvin, at which the free energy change is
// zero." asks a temperature.
const RELATIVE = /\s(?:at |in |for |by )?(?:which|where|when|that)\s[\s\S]*$/i;
/** Does this closing ask a signed quantity? */
export function signedAsk(closing) {
  const text = String(closing ?? '').replace(RELATIVE, '');
  if (PROPERTY.test(text)) return false;
  return SIGNED.some((pattern) => pattern.test(text));
}

// The value a display prints: after its last "=" when it names its symbol
// ("$\Delta H^\circ_\text{f} = +143\ \text{kJ/mol}$"), inside its math.
const valueOf = (display) => {
  const tex = String(display ?? '').trim().replace(/^\$+|\$+$/g, '');
  return tex.slice(tex.lastIndexOf('=') + 1).trim();
};
const isNegative = (answer) => /^\s*[-−–]/.test(String(answer ?? ''));
const isZero = (answer) => /^\s*[-−+]?\s*0*(?:\.0*)?\s*$/.test(String(answer ?? '')) && /0/.test(String(answer ?? ''));

export function displaySign(text, items, filename = '') {
  const hits = [];
  const physics = subjectOf(filename) === 'physics';
  for (const item of items.filter((entry) => entry.kind === 'fillin')) {
    const display = item.params.answerDisplay;
    if (display == null) continue;
    const answer = String(item.params.answer ?? '').trim();
    if (!answer) continue;
    const value = valueOf(display);
    const sign = /^\+/.test(value) ? '+' : /^[-−–]/.test(value) ? '-' : '';
    const closing = closingOf(item.params.question);
    const signed = signedAsk(closing) && heatAsk(item.params.question) !== 'amount';
    const label = `fillin (${String(item.params.question ?? '?').replace(/\s+/g, ' ').slice(0, 40)}…)`;
    if (isZero(answer)) {
      if (sign) hits.push({ index: item.index, message: `${label}: its key is zero and its display ${JSON.stringify(display)} prints a sign — a zero prints none (playbook "Numeric keys", \`answerDisplay\`)` });
      continue;
    }
    if (physics) continue;
    if (signed && !isNegative(answer) && sign !== '+') {
      hits.push({ index: item.index, message: `${label}: "${closing.slice(0, 60)}" asks a signed quantity and its key is positive, but the display ${JSON.stringify(display)} prints no "+" — the display of a signed quantity prints "+" when the value is positive, whatever the source prints (playbook "Numeric keys", \`answerDisplay\`)` });
    } else if (!signed && sign === '+') {
      hits.push({ index: item.index, message: `${label}: the display ${JSON.stringify(display)} prints "+" but "${closing.slice(0, 60)}" does not ask a signed quantity — only a signed quantity's display carries a sign (playbook "Numeric keys", \`answerDisplay\`)` });
    }
  }
  return hits;
}

export const DISPLAY_SIGN_LINTS = Object.freeze({ 'display-sign': displaySign });
export const DISPLAY_SIGN_LINTS_ON = Object.freeze(['display-sign']);
