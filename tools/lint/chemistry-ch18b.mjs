/**
 * Chemistry lints the readings of Sections 18.8 and 18.9 asked for
 * (December 9, 2026; For Derek 7 of that entry, the first two of six). The
 * same shape as chemistry-ch13b.mjs: each is a function of one page's text
 * and its items (`kind`, `params`, `inner`, `index`), returning
 * `[{ index, message }]`. `CH18B_LINTS` names each; `CH18B_LINTS_ON` lists
 * the ones lints-leaks.mjs runs on a Chemistry page. A lint named in
 * `CH18B_LINTS` and not in `CH18B_LINTS_ON` is measured and awaits its sweep.
 */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { blankPreservingOffsets, shortcodes } from '../lib/content.mjs';
import { loadElements } from '../lib/elements.mjs';
import { asPrinted } from './chemistry-ch18.mjs';

const ITEM_KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins', 'mediafigure'];
const CHECKS_SPLIT = /^[ \t]*===CHECKS===[ \t]*$/m;
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const toSub = (n) => (n > 1 ? String(n).replace(/\d/g, (d) => SUB[d]) : '');

/* ---------------------------------------------------------------------------
 * 1. A state symbol the page contradicts (18.8: the source's answer writes
 * PCl₅(l); the body calls phosphorus pentachloride "an off-white solid"; a
 * rubric clause went on checking "PCl₅(l)" until the fix check found it).
 *
 * A TIE is one body sentence that makes a substance the subject of a state
 * word:
 *   - "<subject> is|exists as|occurs as [a|an] [≤4 modifiers] solid|liquid|gas"
 *     ("Phosphorus pentachloride is an off-white solid that …"),
 *   - "<subjects> are [≤4 modifiers] solids|liquids|gases" (each conjunct of
 *     "A, B, and C" a subject),
 *   - "<subject>, a|an [≤4 modifiers] solid|liquid|gas," (an appositive);
 * the modifiers hold no negation and no function word ("is not a gas",
 * "is denser than a liquid" are no tie), and the state word is no modifier
 * itself ("a gas mixture", "a solid solution"). The subject is a formula as
 * the page prints it (PCl₅, $\ce{PCl5}$) whose word before is no preposition,
 * or a NAME that is the subject's whole noun phrase (an article or "pure"
 * before it at most): an element's name (chlorine → Cl and Cl₂; the
 * diatomic elements, P₄, and S₈), a binary covalent name built by the rules
 * of Section 2.6 ("phosphorus pentachloride" → PCl₅, "dinitrogen
 * tetroxide" → N₂O₄), water, ammonia, methane, ozone, or a name the page
 * itself pairs with a formula ("hydrogen peroxide, H₂O₂", "sulfuric acid
 * (H₂SO₄)").
 *
 * A KEY is a species printed with (s), (l), or (g) in a `textin` answer or
 * accept member, any item's `answerDisplay`, a `selfcheck` model answer, or
 * a rubric clause. A key species whose formula (coefficient dropped) is a
 * tie's substance and whose state is not the tie's is a hit. A model answer
 * that names the flaw — a sentence of its prose that names the substance
 * (formula or name) and prints the body's state word, as 18.8's "The
 * source's second equation writes phosphorus pentachloride as a liquid;
 * this section describes it as an off-white solid." — is not a hit; its
 * rubric clause carrying the contradicted symbol is (a clause has no room
 * for the sentence).
 *
 * What it cannot see: a tie outside one sentence ("PCl₅ … It is a solid"),
 * a tie made by a verb other than be/exist/occur ("PCl₅ sublimes", "melts
 * at 167 °C", "the gaseous pentafluoride"), a state word as a modifier
 * ("liquid bromine", "solid PCl₅"), a name it cannot build (ionic and
 * acid names the page does not pair with a formula, allotropes such as
 * "white phosphorus"), a tie in a table, a figure, or another page, a key
 * printed as (aq) against "is a solid" (solubility, not state), and
 * conditions: a body sentence true at room temperature against a key for a
 * melt or a furnace (the measurement's false positives are those).
 */
const STATE_OF = { solid: 's', solids: 's', liquid: 'l', liquids: 'l', gas: 'g', gases: 'g' };
const WORD_OF = { s: 'solid', l: 'liquid', g: 'gas' };
const MODIFIER_STOP = new Set(['not', 'no', 'never', 'than', 'from', 'into', 'to', 'of', 'in', 'with', 'like', 'or', 'as', 'by', 'for', 'the', 'its', 'their', 'at', 'when', 'which', 'that', 'is', 'are']);
const STATE_AS_MODIFIER = /^[\s-]*(?:solution|crystal|phase|mixture|state|fuel|chromatograph|law|constant|electrolyte|sample|form|mass|volume|molecule|particle|reactant|product|stream)/i;
const PREPOSITIONS = new Set(['of', 'in', 'with', 'from', 'to', 'into', 'by', 'for', 'on', 'than', 'as', 'at']);
const DETERMINERS = new Set(['the', 'a', 'an', 'pure', 'both', 'elemental']);
const GENERIC = new Set(['acid', 'base', 'salt', 'oxide', 'compound', 'ion', 'ions', 'gas', 'solid', 'liquid', 'product', 'reactant', 'halide', 'element', 'metal', 'molecule', 'solution', 'mixture', 'water', 'yields', 'gives', 'forms', 'called', 'named', 'and', 'or']);
const DIATOMIC = { hydrogen: 'H₂', nitrogen: 'N₂', oxygen: 'O₂', fluorine: 'F₂', chlorine: 'Cl₂', bromine: 'Br₂', iodine: 'I₂', phosphorus: 'P₄', sulfur: 'S₈' };
const COMMON = { water: ['H₂O'], ammonia: ['NH₃'], methane: ['CH₄'], ozone: ['O₃'] };
const ANION_STEM = { hydr: 'H', bor: 'B', carb: 'C', nitr: 'N', ox: 'O', fluor: 'F', silic: 'Si', phosph: 'P', sulf: 'S', chlor: 'Cl', arsen: 'As', selen: 'Se', brom: 'Br', tellur: 'Te', iod: 'I' };
const PREFIX = { mono: 1, mon: 1, di: 2, tri: 3, tetra: 4, tetr: 4, penta: 5, pent: 5, hexa: 6, hex: 6, hepta: 7, hept: 7, octa: 8, oct: 8, nona: 9, non: 9, deca: 10, dec: 10 };
const PREFIX_RE = '(mono|mon|di|tri|tetra|tetr|penta|pent|hexa|hex|hepta|hept|octa|oct|nona|non|deca|dec)';

let elementNames = null;
function elementsByName() {
  if (!elementNames) elementNames = new Map(loadElements().elements.map((row) => [row.name.toLowerCase(), row.symbol]));
  return elementNames;
}
/** The formulas a name stands for: an element's, a binary covalent name's, a common name's. */
export function formulasOfName(name) {
  const n = String(name).toLowerCase().trim().replace(/\s+/g, ' ');
  const byName = elementsByName();
  if (COMMON[n]) return COMMON[n];
  if (byName.has(n)) return [byName.get(n), DIATOMIC[n]].filter(Boolean);
  const m = new RegExp(`^(?:${PREFIX_RE})?([a-z]+) ${PREFIX_RE}?(${Object.keys(ANION_STEM).join('|')})ide$`).exec(n);
  if (m) {
    let first = m[2];
    let firstCount = m[1] ? PREFIX[m[1]] : 1;
    // "mono" never opens a name; an elided prefix ("tetroxide") leaves the vowel on the stem.
    if (!byName.has(first) && m[1] && byName.has(`${m[1].slice(-1)}${first}`)) { first = `${m[1].slice(-1)}${first}`; firstCount = PREFIX[m[1].slice(0, -1)] ?? firstCount; }
    if (!byName.has(first)) return [];
    const count = m[3] ? PREFIX[m[3]] : 1;
    return [`${byName.get(first)}${toSub(firstCount)}${ANION_STEM[m[4]]}${toSub(count)}`];
  }
  return [];
}

const FORMULA_TOKEN = /^[A-Z(\[][A-Za-z0-9₀-₉()[\]·]*$/u;
// A lone symbol that is also an English word ("I", "In", "As") is never read as a formula.
const WORD_SYMBOLS = new Set(['I', 'In', 'As', 'At', 'He', 'No', 'Be', 'Am', 'Os', 'Pa', 'Po', 'So']);
let symbolSet = null;
const isFormula = (token) => {
  if (!symbolSet) symbolSet = new Set(elementsByName().values());
  if (!FORMULA_TOKEN.test(token) || WORD_SYMBOLS.has(token)) return false;
  if (!/[₀-₉]|^[A-Z][a-z]?$|[A-Z][a-z]?[A-Z(]/u.test(token)) return false;
  return [...token.matchAll(/[A-Z][a-z]?/g)].every((s) => symbolSet.has(s[0]));
};

/** The page's own prose: the front matter, items, figures, tags, the footer, displays, tables, and headings blanked. */
export function bodyProse(text) {
  let s = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  for (const kind of ITEM_KINDS) {
    for (const sc of [...shortcodes(s, kind)]) s = s.slice(0, sc.index) + blankPreservingOffsets(s.slice(sc.index, sc.end)) + s.slice(sc.end);
  }
  return s.replace(/\{\{[<%][\s\S]*?[%>]\}\}/g, blankPreservingOffsets)
    .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets)
    .replace(/\$\$[\s\S]*?\$\$/g, blankPreservingOffsets)
    .replace(/^[ \t]*\|.*$/gm, blankPreservingOffsets)
    .replace(/^#+ .*$/gm, blankPreservingOffsets);
}
// A link is `[text](target)`; a bracketed complex before its state symbol (`Na[Al(OH)₄](s)`) is a formula.
const printed = (text) => asPrinted(String(text).replace(/!?\[([^\]]*)\]\((?!(?:s|l|g|aq|cr|am)\))[^)]*\)/g, '$1')).replace(/\s+/g, ' ');
/** Sentences of a text: `{ index, text }`, `text` as printed. */
function sentences(text) {
  const out = [];
  for (const m of String(text).matchAll(/[^\n]+(?:\n(?!\s*\n)[^\n]+)*/g)) {
    for (const s of m[0].matchAll(/[\s\S]+?(?:[.!?]+(?=\s|$)|$)/g)) {
      if (s[0].trim()) out.push({ index: m.index + s.index, text: printed(s[0]).trim() });
    }
  }
  return out;
}

/** A token with an unbalanced closing parenthesis ("PH₃)" of "phosphine (PH₃)") loses it. */
const balanced = (token) => ((token.match(/\(/g) ?? []).length < (token.match(/\)/g) ?? []).length ? token.replace(/\)$/, '') : token);
/** Name → formulas the page pairs: "hydrogen peroxide, H₂O₂", "sulfuric acid (H₂SO₄)". */
export function pagePairs(text) {
  const pairs = new Map();
  const add = (name, formula) => {
    const words = name.toLowerCase().split(/\s+/).filter(Boolean);
    for (let k = Math.min(3, words.length); k >= 1; k -= 1) {
      const key = words.slice(-k).join(' ');
      if (k === 1 && (GENERIC.has(key) || key.length < 5)) continue;
      if (!pairs.has(key)) pairs.set(key, new Set());
      pairs.get(key).add(formula);
    }
  };
  for (const { text: s } of sentences(String(text).replace(/^---\n[\s\S]*?\n---\n/, ''))) {
    for (const m of s.matchAll(/((?:[a-z][a-z-]*\s+){0,2}[a-z][a-z-]*)(?:,\s+|\s+\()([A-Z][A-Za-z0-9₀-₉()[\]]*)(?=[\s,.;:)])/g)) {
      if (isFormula(balanced(m[2]))) add(m[1], balanced(m[2]));
    }
  }
  return pairs;
}

/** The formulas a sentence's subject names. */
function subjectFormulas(subject, pairs, plural) {
  const conjuncts = plural ? subject.split(/\s*,\s*(?:and\s+)?|\s+and\s+/) : [subject];
  const found = [];
  for (const raw of conjuncts) {
    const words = raw.replace(/\([^)]*\)\s*$/, '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    const last = balanced(words.at(-1).replace(/[,;:]$/, ''));
    if (isFormula(last)) {
      if (!PREPOSITIONS.has((words.at(-2) ?? '').toLowerCase())) found.push({ formulas: [last], said: last });
      continue;
    }
    const lower = words.map((w) => w.toLowerCase().replace(/[,;:]$/, ''));
    for (let k = Math.min(4, lower.length); k >= 1; k -= 1) {
      const name = lower.slice(-k).join(' ');
      const before = lower.at(-k - 1);
      if (before !== undefined && !DETERMINERS.has(before)) continue;
      const formulas = [...(pairs.get(name) ?? []), ...formulasOfName(name)];
      if (formulas.length) { found.push({ formulas: [...new Set(formulas)], said: words.slice(-k).join(' ') }); break; }
    }
  }
  return found;
}

const STATE = '(solids?|liquids?|gas(?:es)?)';
const MODS = '((?:[\\p{L}-]+,?\\s+){0,4}?)';
const TIE_PREDICATE = new RegExp(`\\s(is|are|exists as|exist as|occurs as|occur as)\\s+(?:(?:a|an)\\s+)?${MODS}${STATE}\\b`, 'giu');
const TIE_APPOSITIVE = new RegExp(`(?:^|[\\s(])([^,;:()]*?),\\s+(?:a|an)\\s+${MODS}${STATE}\\b(?=[,.;)])`, 'giu');
const modifiersOk = (mods) => !mods.toLowerCase().split(/[\s,]+/).filter(Boolean).some((w) => MODIFIER_STOP.has(w));

/** Every tie of the page's body: `{ formula, state, said, sentence, index }`. */
export function stateTies(text) {
  const pairs = pagePairs(text);
  const ties = [];
  for (const { index, text: s } of sentences(bodyProse(text))) {
    const found = [];
    // Each predicate of the sentence ("Br₂ is a liquid, and I₂ is a solid"): its subject is the clause
    // before the verb, from the last clause boundary or the previous predicate's end.
    let from = 0;
    for (const p of s.matchAll(TIE_PREDICATE)) {
      const before = s.slice(from, p.index);
      from = p.index + p[0].length;
      if (!modifiersOk(p[2]) || STATE_AS_MODIFIER.test(s.slice(from))) continue;
      const clauses = before.split(/[;:]|,\s+(?:but|while|whereas|so)\s+|\b(?:that|which|who|while|whereas|because|although|when|if)(?:\s+|$)/i);
      // A state under a condition is no tie: "a temperature at which hydrogen chloride is a solid".
      if (clauses.length > 1 && /\b(?:at|in|below|above) which\s+$|\b(?:when|if)\s+$/i.test(before.slice(0, before.length - clauses.at(-1).length))) continue;
      found.push({ subject: clauses.at(-1), plural: /^(?:are|exist|occur)/i.test(p[1]), state: STATE_OF[p[3].toLowerCase()] });
    }
    for (const a of s.matchAll(TIE_APPOSITIVE)) {
      if (modifiersOk(a[2]) && !STATE_AS_MODIFIER.test(s.slice(a.index + a[0].length))) found.push({ subject: a[1], plural: false, state: STATE_OF[a[3].toLowerCase()] });
    }
    for (const { subject, plural, state } of found) {
      for (const { formulas, said } of subjectFormulas(subject, pairs, plural)) {
        for (const formula of formulas) ties.push({ formula, state, said, sentence: s, index });
      }
    }
  }
  return ties;
}

/** Every species printed with a state symbol (s), (l), or (g) in a text: `{ formula, state }`. */
export function statedSpecies(text) {
  const s = printed(text);
  const out = [];
  for (const m of s.matchAll(/\((s|l|g)\)/g)) {
    let at = m.index;
    let depth = 0;
    while (at > 0) {
      const ch = s[at - 1];
      if (ch === ')' || ch === ']') depth += 1;
      else if (ch === '(' || ch === '[') { if (depth === 0) break; depth -= 1; }
      else if (!/[A-Za-z0-9₀-₉⁰-⁹⁺⁻·]/u.test(ch)) break;
      at -= 1;
    }
    const formula = s.slice(at, m.index).replace(/^\d+(?:\/\d+)?/, '');
    if (formula && /^[A-Z([]/.test(formula)) out.push({ formula, state: m[1] });
  }
  return out;
}

/** The texts of an item the rule reads: `{ field, text, at }`, `at` the text's offset when it is known. */
function keyTexts(item, src) {
  const texts = [];
  if (item.kind === 'textin') {
    // A textin key is typed plainly (`4PCl5(l)`): read as mhchem reads it.
    const typed = (key) => (/[{}$]/.test(key) ? key : `\\ce{${key}}`);
    if (item.params.answer) texts.push({ field: 'key', text: typed(item.params.answer) });
    for (const member of String(item.params.accept ?? '').split('|').filter(Boolean)) texts.push({ field: 'accept member', text: typed(member) });
  }
  if (item.params.answerDisplay) texts.push({ field: 'answerDisplay', text: item.params.answerDisplay });
  if (item.kind === 'selfcheck') {
    const [model, checks = ''] = String(item.inner ?? '').split(CHECKS_SPLIT);
    texts.push({ field: 'model answer', text: model });
    const innerAt = src.indexOf(item.inner, item.index);
    const checksAt = innerAt + String(item.inner).length - checks.length;
    let at = checksAt;
    for (const raw of checks.split('\n')) {
      if (raw.trim()) texts.push({ field: 'rubric clause', text: raw.trim(), at: innerAt === -1 ? undefined : at + raw.indexOf(raw.trim()) });
      at += raw.length + 1;
    }
  }
  return texts;
}

/** The model answer names the flaw: one sentence of its prose names the substance and prints the body's state word. */
function namesFlaw(model, tie, pairs) {
  const names = new Set([tie.formula, tie.said.toLowerCase()]);
  for (const [name, formulas] of pairs) if (formulas.has(tie.formula)) names.add(name);
  return sentences(model).some(({ text: s }) => new RegExp(`\\b${WORD_OF[tie.state]}`, 'i').test(s)
    && [...names].some((n) => s.toLowerCase().includes(n.toLowerCase()) || s.includes(n)));
}

const STEM_START = (item) => String(item.params.question ?? '').replace(/\s+/g, ' ').slice(0, 60);
export function contradictedStateSymbol(text, items) {
  const src = String(text);
  const ties = stateTies(src);
  if (!ties.length) return [];
  const pairs = pagePairs(src);
  const hits = [];
  for (const item of items) {
    for (const { field, text: keyText, at } of keyTexts(item, src)) {
      const seen = new Set();
      for (const { formula, state } of statedSpecies(keyText)) {
        const tie = ties.find((t) => t.formula === formula && t.state !== state);
        if (!tie || seen.has(formula + state)) continue;
        seen.add(formula + state);
        if (field === 'model answer' && namesFlaw(keyText, tie, pairs)) continue;
        hits.push({
          index: at ?? item.index,
          message: `${item.kind} ("${STEM_START(item)}…"): the ${field} writes ${formula}(${state}), but the body calls ${tie.said} ${/^[aeiou]/.test(WORD_OF[tie.state]) ? 'an' : 'a'} ${WORD_OF[tie.state]} ("${tie.sentence.slice(0, 90)}") — a key or clause does not check a state the page contradicts: drop the state symbol (playbook, "An equation key keeps the source's state symbols", its one exception), or, in a model answer, name the flaw in a sentence`,
          found: { field, formula, state, tie },
        });
      }
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 2. A geometry field's accept set (18.8's four geometry fields, ruled to
 * accept the adjective and the noun of a shape and no plural). A geometry
 * field is a `textin` with no `answerForm` whose stem closes "Enter the
 * [molecular|electron-pair|…] geometry|structure|shape[ …]." (the
 * `geometry` and `two-geometries` rows). Its key is a shape's name, and its
 * `accept` holds exactly (playbook, "A geometry name's `accept` members"):
 *   - the shape's other form, required — the noun beside the adjective and
 *     the adjective beside the noun (`tetrahedron` / `tetrahedral`,
 *     `octahedron`, `trigonal pyramid`, `trigonal bipyramid`, `square
 *     pyramid`), and `see saw` beside `seesaw`;
 *   - optionally a second name the module prints for the shape (`angular`
 *     beside `bent`; `sawhorse` beside `seesaw`, with its open form `saw
 *     horse`; 7.6's `seesaw shaped`, the module's "seesaw-shaped", the
 *     adjective of the noun), or the module's figure label that joins two
 *     of the shape's names ("Bent or angular", "Sawhorse or seesaw");
 * and nothing else: a plural ("tetrahedrons", "octahedra"), a name with a
 * noun after it ("tetrahedral geometry": no form the module prints), a
 * spelling the grader folds (a capital, a hyphen), or another shape's name
 * is a hit. A key that is no shape name the table knows is a hit too.
 */
const SHAPES = [
  { forms: ['linear'] },
  { forms: ['trigonal planar'] },
  { forms: ['bent', 'angular', 'bent or angular'] },
  { forms: ['tetrahedral', 'tetrahedron'], pairs: [['tetrahedral', 'tetrahedron']] },
  { forms: ['trigonal pyramidal', 'trigonal pyramid'], pairs: [['trigonal pyramidal', 'trigonal pyramid']] },
  { forms: ['trigonal bipyramidal', 'trigonal bipyramid'], pairs: [['trigonal bipyramidal', 'trigonal bipyramid']] },
  { forms: ['seesaw', 'see saw', 'seesaw shaped', 'sawhorse', 'saw horse', 'sawhorse or seesaw'], pairs: [['seesaw', 'see saw'], ['sawhorse', 'saw horse']] },
  { forms: ['t-shaped'] },
  { forms: ['octahedral', 'octahedron'], pairs: [['octahedral', 'octahedron']] },
  { forms: ['square pyramidal', 'square pyramid'], pairs: [['square pyramidal', 'square pyramid']] },
  { forms: ['square planar'] },
];
const PLURAL = /(?:tetrahedr|octahedr)(?:ons|a)$|(?:pyramid|bipyramid|seesaw|sawhorse|saw horse|see saw)s$/;
const GEOMETRY_CLOSING = /\bEnter the (?:[\p{L}-]+ )?(?:geometry|structure|shape)\b[^.]*\.\s*$/u;
const shapeOf = (name) => SHAPES.find((shape) => shape.forms.includes(name));
/** The partners a set of names requires: the other form of each name that has one. */
const partnersOf = (shape, names) => (shape.pairs ?? []).flatMap(([a, b]) => (names.includes(a) && !names.includes(b) ? [b] : names.includes(b) && !names.includes(a) ? [a] : []));
export function isGeometryField(item) {
  return item.kind === 'textin' && !item.params.answerForm && GEOMETRY_CLOSING.test(String(item.params.question ?? ''));
}
/**
 * A plain `textin` keyed with a shape name that has another form
 * (`tetrahedral`, `seesaw`) is a geometry field whatever its closing: the
 * older pair rule of `lints-leaks.mjs` read it so, and this lint took that
 * rule over at chapter 18's close (December 10, 2026).
 */
const PAIRED_NAMES = new Set(SHAPES.flatMap((shape) => (shape.pairs ?? []).flat()));
export function isPairedShapeField(item) {
  return item.kind === 'textin' && !item.params.answerForm && PAIRED_NAMES.has(String(item.params.answer ?? '').trim().toLowerCase());
}
export function geometryAcceptSet(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => isGeometryField(entry) || isPairedShapeField(entry))) {
    const key = String(item.params.answer ?? '').trim();
    const shape = shapeOf(key.toLowerCase());
    const label = `textin ("${STEM_START(item)}…")`;
    if (!shape) {
      hits.push({ index: item.index, message: `${label}: a geometry field keyed "${key}", which is no shape name the table knows — key the module's name of the shape`, found: { key, kind: 'unknown key' } });
      continue;
    }
    const members = String(item.params.accept ?? '').split('|').map((m) => m.trim()).filter(Boolean);
    for (const member of members) {
      const lower = member.toLowerCase();
      let why = null;
      if (member !== lower) why = 'a capital the grader folds';
      else if (PLURAL.test(lower)) why = 'a plural';
      else if (lower === key.toLowerCase()) why = 'the key itself';
      else if (!shape.forms.includes(lower)) why = shapeOf(lower) ? 'another shape\'s name' : SHAPES.some((s) => s.forms.some((f) => lower.startsWith(`${f} `))) ? 'a name with a word after it' : 'no form of the shape';
      if (why) hits.push({ index: item.index, message: `${label}: the geometry key "${key}" accepts "${member}", ${why} — a geometry field accepts the shape's adjective and noun (and a second name the module prints), never a plural or another word`, found: { key, member, kind: why } });
    }
    for (const partner of partnersOf(shape, [key.toLowerCase(), ...members.map((m) => m.toLowerCase())])) {
      hits.push({ index: item.index, message: `${label}: the geometry key "${key}" lacks accept="${partner}" — the shape's other form is the same answer on every page`, found: { key, member: partner, kind: 'missing partner' } });
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 3. A chapter landing's front-matter `description` against its `## Sections`
 * list (18.10: the list had grown by a section and the description had not;
 * the claim pass and the consistency reader both found it). The description
 * paraphrases the titles, so the test is one word: every title of the list
 * shares at least one word of four letters or more with the description,
 * not counting the words three or more of the landing's titles share
 * ("Occurrence", "Preparation", "Properties"). A plural matches its singular.
 */
const SECTION_TITLE = /^- \*\*(.+?)\*\*/gm;
const wordsOf = (phrase) => String(phrase).toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((word) => word.length >= 4).map((word) => word.replace(/(?:ies|es|s)$/, ''));
export function landingDescriptionSections(text, items, filename = '') {
  if (!/(?:^|\/)_index\.md$/.test(String(filename))) return [];
  const src = String(text);
  const description = /^description:\s*(.+)$/m.exec(src);
  const heading = /^## Sections\s*$/m.exec(src);
  if (!description || !heading) return [];
  const list = src.slice(heading.index + heading[0].length).split(/^(?:## |---\s*$)/m)[0];
  const titles = [...list.matchAll(SECTION_TITLE)].map((match) => ({ title: match[1], index: heading.index + heading[0].length + match.index }));
  const counts = new Map();
  for (const { title } of titles) for (const word of new Set(wordsOf(title))) counts.set(word, (counts.get(word) ?? 0) + 1);
  const said = new Set(wordsOf(description[1].replace(/^[^—]*—/, '')));
  const hits = [];
  for (const { title, index } of titles) {
    const own = wordsOf(title).filter((word) => counts.get(word) < 3);
    if (own.length && !own.some((word) => said.has(word))) {
      hits.push({ index, message: `the landing's description names nothing of the section "${title}" — its Sections list has the section; add it to the front-matter description (a landing whose list grows has its description read for the same list)`, found: { title } });
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 4. A clause that says a section's page "is not yet written" (or "not yet
 * on this site") after that page has landed (18.11–18.12: the footers of
 * 17.7 and 18.10 still said so of Section 18.11 while their bodies linked
 * it; the consistency reader found both). The clause names the section as
 * "Section N.M …"; the hit is a named section whose page is on disk.
 */
const UNWRITTEN = /Section (\d+)\.(\d+)\b[^;.\n]{0,220}?\bnot yet (?:written|on (?:this|the) site)/g;
export function sectionPageExists(filename, chapter, section) {
  const marker = `${path.sep}chemistry${path.sep}`;
  const at = String(filename).lastIndexOf(marker);
  if (at < 0) return false;
  const book = String(filename).slice(0, at + marker.length);
  const two = (n) => String(n).padStart(2, '0');
  if (!existsSync(book)) return false;
  const folder = readdirSync(book).find((name) => name.startsWith(`${two(chapter)}-`));
  return Boolean(folder) && readdirSync(path.join(book, folder)).some((name) => name.startsWith(`${two(section)}-`) && name.endsWith('.md'));
}
export function staleUnwrittenClause(text, items, filename = '', exists = sectionPageExists) {
  const hits = [];
  for (const match of String(text).matchAll(UNWRITTEN)) {
    if (!exists(filename, Number(match[1]), Number(match[2]))) continue;
    hits.push({ index: match.index, message: `"Section ${match[1]}.${match[2]} … ${match[0].slice(-24)}": that section's page is on the site now — link the reference where it stands and drop the clause's "not yet" (the run that lands a section re-reads the earlier pages' words for it)`, found: { chapter: Number(match[1]), section: Number(match[2]) } });
  }
  return hits;
}

export const CH18B_LINTS = Object.freeze({
  'contradicted-state-symbol': contradictedStateSymbol,
  'geometry-accept-set': geometryAcceptSet,
  'landing-description-sections': landingDescriptionSections,
  'stale-unwritten-clause': staleUnwrittenClause,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 9,
 * 2026 on all 138 Chemistry pages:
 *   contradicted-state-symbol — 0 hits (35 body ties on 14 pages; 18.8's
 *     model answers name the flaw, and its rubric clause lost the state
 *     symbol before the lint was written; the test holds the clause as the
 *     fix check found it). On as written.
 *   geometry-accept-set — 13 hits, every one the member "tetrahedral
 *     geometry" (7.6 eleven, 8.2 one, Knowledge Check 6–8 one). Derek ruled
 *     the member cut; on once the 13 and 7.6's footer clause were gone.
 *   landing-description-sections — written December 10, 2026 at chapter
 *     18's close and measured on the book's landings: 4 hits (chapters 1,
 *     2, 4, 6 — each description covered the section in other words, and
 *     each now uses one of the title's own). On with the four reworded.
 *   stale-unwritten-clause — written December 10, 2026 and measured on the
 *     book: 0 hits once the two footers the consistency reader found (17.7,
 *     18.10) were corrected; the nine clauses left name sections of chapters
 *     19–21. On as written.
 * A lint goes on by adding its name to this list.
 */
export const CH18B_LINTS_ON = Object.freeze(['contradicted-state-symbol', 'geometry-accept-set', 'landing-description-sections', 'stale-unwritten-clause']);
