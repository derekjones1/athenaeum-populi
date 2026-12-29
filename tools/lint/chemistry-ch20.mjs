/**
 * Chemistry lints the chapter 20 readings asked for (December 10, 2026). The
 * same shape as chemistry-ch19.mjs: each is a function of one page's text and
 * its items (`kind`, `params`, `inner`, `index`, `end`), returning
 * `[{ index, message }]`. `CH20_LINTS` names each; `CH20_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page. A lint named in `CH20_LINTS`
 * and not in `CH20_LINTS_ON` is measured and awaits its sweep.
 *
 * The third reading — a drawing self-check under a source answer that hedges
 * ("There are several sets of answers; one is:") takes the Sample-answer
 * form — needs the source's words, which a page lint cannot see: it is the
 * keys gate's (tools/verify/verify-source-keys.mjs
 * `hedgedDrawingWithoutSample`).
 */
import { readPlain } from '../lib/rubric-run.mjs';
import { cePrinted } from '../lib/keyed-units.mjs';
import { shapeOf } from '../lib/shape-names.mjs';
import { blankPreservingOffsets, shortcodes } from '../lib/content.mjs';
import { normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { chemCanon } from '../../assets/js/lib/text/check-chem.mjs';
import { isParticleKey } from '../../assets/js/lib/text/check-nuclear.mjs';
import { directlyAboveLeak, numericKey, withoutFormClosing } from './lints-leaks.mjs';

/* ---------------------------------------------------------------------------
 * 1. A rubric checkpoint that lowercases a chemical symbol. A `===CHECKS===`
 * clause is a run of the model answer's words, capitals not compared
 * (playbook "Selfchecks"); only a clause's first ordinary word is
 * lowercased. A formula, a symbol, or a bond written between symbols keeps
 * its print: 20.1's "a ch₃ group …", "in br₂", "five o=c=o molecules", "an
 * existing c–h bond" printed wrong symbols in the rendered checklist
 * (consistency reading of chapter 20, finding 1). Read: the clause's words
 * as printed (`readPlain`, subscripts as digits) against a run of the model
 * answer's that matches without case; a word of that run that is a symbol
 * or formula — element symbols with any counts, "CH3", "Br2", "O", "Cl" —
 * and that the clause prints in another case is a hit. The clause's first
 * word is held only where it is plainly a formula (a digit, or two
 * capitals), since "An existing …" opens a clause as "an existing …". The
 * first word after a part's letter is a first word too: the reply "(b) No"
 * written "(b) no" was read as nobelium (Physics 1 §1.4, December 24, 2026).
 * So is a sentence's first word inside the run, where it is one of the
 * English words that are spelled as symbols (`SPELLED_AS_SYMBOLS`).
 */
const WORD_AS_PRINTED = /[\p{L}\p{N}+−]+/gu;
const wordsAsPrinted = (text) => readPlain(text).match(WORD_AS_PRINTED) ?? [];
/** Per word of `wordsAsPrinted`: `part` after a part's letter, `sentence` after a sentence's end, or null. */
const openingsAsPrinted = (text) => {
  const plain = readPlain(text);
  return [...plain.matchAll(WORD_AS_PRINTED)].map(({ index }) => {
    const before = plain.slice(0, index);
    if (/(?:^|\s)\([a-z]\)[\s“"]*$/.test(before)) return 'part';
    return /(?:^|[.!?:;]["”]?\s+|\n\s*)[“"]?$/.test(before) ? 'sentence' : null;
  });
};
const SPELLED_AS_SYMBOLS = /^(?:No|In|As|At|He|Be|I)$/;
const SYMBOLS = /^(?:[A-Z][a-z]?\d*)+[+−]?$/;
const isSymbolic = (word, first) => SYMBOLS.test(word) && (!first || /\d/.test(word) || (word.match(/[A-Z]/g) ?? []).length >= 2);

/** The words of `clause` whose case a run of `model` contradicts on a symbol: `[{ clause, model }]`, or [] (no run, or a run in the right case). */
export function lowercasedSymbols(clause, model) {
  const mine = wordsAsPrinted(clause);
  const theirs = wordsAsPrinted(model);
  const openings = openingsAsPrinted(model);
  if (!mine.length) return [];
  const lower = (word) => word.toLowerCase();
  let best = null;
  for (let at = 0; at + mine.length <= theirs.length; at += 1) {
    if (!mine.every((word, k) => lower(word) === lower(theirs[at + k]))) continue;
    const slips = mine.flatMap((word, k) => (word !== theirs[at + k] && isSymbolic(theirs[at + k], k === 0 || openings[at + k] === 'part')
      && !(openings[at + k] === 'sentence' && SPELLED_AS_SYMBOLS.test(theirs[at + k])) ? [{ clause: word, model: theirs[at + k] }] : []));
    if (!slips.length) return [];
    if (!best) best = slips;
  }
  return best ?? [];
}

export function rubricLowercasedSymbol(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'selfcheck') continue;
    const [model, rubric] = String(item.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (rubric === undefined) continue;
    for (const clause of rubric.split('\n').map((line) => line.trim()).filter(Boolean)) {
      const slips = lowercasedSymbols(clause, model);
      if (!slips.length) continue;
      const at = item.index + String(text).slice(item.index).indexOf(clause);
      hits.push({ index: at >= item.index ? at : item.index, message: `selfcheck: the rubric clause ${JSON.stringify(clause)} prints ${slips.map((slip) => `"${slip.clause}" for the model answer's "${slip.model}"`).join(', ')} — a clause starts lowercase only at its first ordinary word; a formula, a symbol, or a bond between symbols keeps its case (playbook "Selfchecks")` });
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * The family of an item: the parts of one exercise, read as the
 * consecutive-questions rule of lints.mjs reads them — adjacent items (only
 * blank lines, or a figure, between) with the same lead-in up to its colon,
 * or the same stem up to its closing sentence (a form's typing closing set
 * aside) — and, beside those, adjacent items whose stems share a run of
 * eight or more words: a lead-in the page restates in its own order (20.1's
 * printed 17, "… the isomer of C₈H₁₈ used as the standard of 100 for the
 * gasoline octane rating …" in both parts).
 */
const squeezed = (text) => String(text ?? '').split(/\s+/).filter(Boolean).join(' ');
const leadInOf = (question) => {
  const text = String(question ?? '');
  const colon = text.indexOf(':');
  const lead = colon === -1 ? '' : squeezed(text.slice(0, colon));
  return lead.split(' ').length >= 4 ? lead : '';
};
const sharedStemOf = (question) => {
  const text = withoutFormClosing(squeezed(question));
  const cut = Math.max(text.lastIndexOf('. ', text.length - 2), text.lastIndexOf('? ', text.length - 2));
  const stem = cut === -1 ? '' : text.slice(0, cut + 1);
  return stem.split(' ').length >= 8 ? stem : '';
};
const SHARED_RUN = 8;
/** A stem's first sentence, links read as their text: the run is the exercise's own lead, not an appendix parenthesis two exercises share. */
const firstSentence = (question) => {
  const text = squeezed(String(question ?? '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
  return (/^[\s\S]*?[.?!](?=\s|$)/.exec(text) || [text])[0];
};
function sharesRun(a, b, run = SHARED_RUN) {
  const one = normalizeText(String(a ?? '')).split(' ').filter(Boolean);
  const two = ` ${normalizeText(String(b ?? '')).split(' ').filter(Boolean).join(' ')} `;
  for (let at = 0; at + run <= one.length; at += 1) {
    if (two.includes(` ${one.slice(at, at + run).join(' ')} `)) return true;
  }
  return false;
}
const BETWEEN_PARTS = /^(?:\s|\{\{<\s*mediafigure\b[^]*?\{\{<\s*\/mediafigure\s*>\}\})*$/;
const QUESTION_KINDS = new Set(['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins', 'graphplot']);

/**
 * The families of a page: arrays of two or more items, each in page order,
 * with `how` — 'lead-in' where the consecutive-questions rule links every
 * pair, 'shared-run' where a pair is linked only by a shared run of words.
 */
export function exerciseFamilies(text, items) {
  const src = String(text);
  const asked = items.filter((item) => QUESTION_KINDS.has(item.kind) && item.params?.question);
  const families = [];
  let current = null;
  for (let k = 0; k < asked.length; k += 1) {
    const item = asked[k];
    const prev = asked[k - 1];
    let link = null;
    if (prev && prev.end !== undefined && BETWEEN_PARTS.test(src.slice(prev.end, item.index))) {
      const [p, q] = [prev.params.question, item.params.question];
      if ((leadInOf(q) && leadInOf(q) === leadInOf(p)) || (sharedStemOf(q) && sharedStemOf(q) === sharedStemOf(p))) link = 'lead-in';
      else if (sharesRun(firstSentence(p), firstSentence(q))) link = 'shared-run';
    }
    if (link) {
      current.items.push(item);
      if (link === 'shared-run') current.how = 'shared-run';
    } else {
      if (current && current.items.length > 1) families.push(current);
      current = { items: [item], how: 'lead-in' };
    }
  }
  if (current && current.items.length > 1) families.push(current);
  return families;
}

/* ---------------------------------------------------------------------------
 * 2. A stem that prints a sibling's key. Within one family, a later item's
 * stem does not print an earlier sibling's key — a text-in's or a multiple
 * choice's, a name or formula of four or more characters (a number key is
 * out of scope): 20.1's printed 17(b), "Isooctane, 2,2,4-trimethylpentane,
 * is the isomer …", under 17(a) keyed 2,2,4-trimethylpentane (checker of
 * 20.1). The leak lint reads only the item directly above, and only its
 * stem, hint, and options against the key BELOW; this reads the other way.
 * A key the sibling's own stem already prints is no tell. Read with the leak
 * lint's own normalisation (`directlyAboveLeak`, the grader's spellings).
 *
 * Two items are exempt, each by its page, the earlier part's key, and the words
 * of its own stem (Derek, December 29, 2026): parts (b) and (e) of 15.1's
 * reagent exercise, whose mixtures "SO₄²⁻ and Cl⁻" and "Ba²⁺ and Mg²⁺" are the
 * source's datum. The ion is one of two to be separated, and the stem does not
 * say it is the reagent of part (a), or of part (b).
 */
export const SIBLING_KEY_RULED = Object.freeze([
  { page: 'physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', key: 'SO₄²⁻', stem: 'SO₄²⁻ and Cl⁻. Which of these ions might be used to separate them?' },
  { page: 'physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', key: 'Ba²⁺', stem: 'Ba²⁺ and Mg²⁺. Which of these ions might be used to separate them?' },
]);
/** A character of a chemical token. */
const TOKEN = '[\\p{L}\\p{N}₀-₉⁰¹²³⁴-⁹⁺⁻]';
/**
 * Whether a stem prints `option`. A formula or an ion is a whole chemical
 * token, its charge included: the leak lint's words drop a charge and a
 * capital, so K⁺ was found in the K of $K_\text{sp}$ and 15.1's part (e) was
 * passed as listing part (b)'s options (December 29, 2026). A K after a
 * number is the kelvin. An option in words is read as the leak lint reads it.
 */
export function printsOption(question, option) {
  if (/[A-Z]/.test(option) && !/\s/.test(option) && chemCanon(option, 'formula')) {
    const token = option.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?<!${TOKEN}|\\\\)${option === 'K' ? '(?<!\\d\\s*)' : ''}${token}(?!${TOKEN}|[_^{])`, 'u').test(cePrinted(question ?? ''));
  }
  return Boolean(directlyAboveLeak({ kind: 'textin', params: { question } }, { kind: 'textin', params: { answer: option } }));
}
export function stemPrintsSiblingKey(text, items, filename = '') {
  const ruled = SIBLING_KEY_RULED.filter(({ page }) => String(filename).replace(/\\/g, '/').endsWith(page));
  const hits = [];
  const seen = new Set();
  for (const family of exerciseFamilies(text, items)) {
    for (let later = 1; later < family.items.length; later += 1) {
      const item = family.items[later];
      for (const sibling of family.items.slice(0, later)) {
        if (sibling.kind !== 'textin' && sibling.kind !== 'multiplechoice') continue;
        const key = String(sibling.params.answer ?? '').trim();
        if (key.replace(/\s+/g, '').length < 4 || /^(?:yes|no|true|false)\.?$/i.test(key) || numericKey(normalizeText(key))) continue;
        // A particle of the book's table (⁴₂He, ¹₀n, ⁰₋₁e) printed in a later
        // part's source equation is no tell: it stands in equation after
        // equation (21.2's missing species, keyed ⁴₂He, before two stems
        // whose equations print it).
        if (isParticleKey(key)) continue;
        if (ruled.some((entry) => entry.key === key && squeezed(item.params.question).endsWith(` ${entry.stem}`))) continue;
        const keyed = sibling.kind === 'textin' ? sibling : { kind: 'textin', params: { answer: key } };
        if (directlyAboveLeak({ kind: 'textin', params: { question: sibling.params.question } }, keyed)) continue;
        const leak = directlyAboveLeak({ kind: 'textin', params: { question: item.params.question } }, keyed);
        if (!leak) continue;
        // A choice's key printed beside another of its options is not
        // singled out: 9.6's lettered self-check lists every condition the
        // choice above offers.
        if (sibling.kind === 'multiplechoice') {
          const others = String(sibling.inner ?? '').split('\n').map((option) => option.trim()).filter((option) => option && option !== key);
          if (others.some((option) => printsOption(item.params.question, option))) continue;
        }
        const id = `${item.index} ${leak.member ?? key}`;
        if (seen.has(id)) continue;
        seen.add(id);
        hits.push({ index: item.index, message: `${item.kind}: the stem prints ${JSON.stringify(leak.member ?? key)}, the key of an earlier part of the same exercise (${sibling.kind} "${String(sibling.params.question).slice(0, 50)}…") — the learner reads it before or after answering that part; restate the stem so it does not name the compound the earlier part asks for (playbook "Stems")` });
      }
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 3. A recall hint with no home. "A hint names the section that teaches
 * what the item needs and this page does not" (chemistry.md, page skeleton).
 * 20.3's nine geometry fields hinted "…recall the geometry that number
 * gives" on a page whose body never prints "tetrahedral" — the rule is
 * Section 7.6's (checker of 20.3, finding 2). Read: a `textin` keyed with a
 * molecular shape (any name of `SHAPES`, tools/lib/shape-names.mjs) or a
 * hybridization (sp, sp², sp³, sp³d, sp³d²), on a page whose body
 * (outside every shortcode — items, figures and their alts — and the
 * footer) prints no name of the key's shape, or not the key's
 * hybridization, must carry a hint that names a section ("Section 7.6"). A
 * page that teaches the word sends the learner to its own paragraph, and
 * its hint may say "recall" without a section. Two hints are homed on the
 * page already: one that points into it ("the figure of molecular
 * structures in the body of this section", 7.6's ClF₅ field), and none at
 * all — a Knowledge Check's items carry no hint, under a heading that
 * names the section.
 */
const SUPERSCRIPT_DIGITS = { '²': '2', '³': '3', '¹': '1' };
/** A hybridization written plainly ("sp3d2"), or null: superscripts, `^`, braces, and `<sup>` read as digits. */
export function hybridWord(value) {
  const plain = String(value ?? '').replace(/<\/?sup>/g, '').replace(/[²³¹]/g, (d) => SUPERSCRIPT_DIGITS[d]).replace(/[\^{}$\s]/g, '').toLowerCase();
  return /^sp(?:[23]|3d2?)?$/.test(plain) ? plain : null;
}
/** The hybridizations a text prints, plainly written. */
function hybridsPrinted(text) {
  const plain = String(text).replace(/<\/?sup>/g, '').replace(/[²³¹]/g, (d) => SUPERSCRIPT_DIGITS[d]).replace(/\\(?:text|mathrm)\{([^}]*)\}/g, '$1').replace(/\^\{?([0-9d]+)\}?/g, '$1');
  return new Set([...plain.matchAll(/(?<![\p{L}\p{N}])sp(?:[23](?:d2?)?)?(?![\p{L}\p{N}])/giu)].map((m) => m[0].toLowerCase()));
}
const SECTION_NAMED = /\bSections? \d+\.\d+\b/;
const HOMED_ON_PAGE = /\bthis (?:section|page)\b|\bthe body\b|\b(?:figure|table|drawing|diagram)s?\b[^.;]*\babove\b/i;
/** The page's body: front matter, every shortcode (items, figures and their alts), and the footer blanked; tables, headings, and displays kept — a shape a page's table prints is taught there (7.6's VSEPR table). */
const SHORTCODE_KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins', 'mediafigure'];
function bodyOutsideShortcodes(text) {
  let s = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  for (const kind of SHORTCODE_KINDS) {
    for (const sc of [...shortcodes(s, kind)]) s = s.slice(0, sc.index) + blankPreservingOffsets(s.slice(sc.index, sc.end)) + s.slice(sc.end);
  }
  return s.replace(/\{\{[<%][\s\S]*?[%>]\}\}/g, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
}

export function recallHintWithoutSection(text, items) {
  const candidates = items.filter((item) => item.kind === 'textin' && item.params?.answer);
  if (!candidates.length) return [];
  const prose = bodyOutsideShortcodes(text);
  const folded = ` ${normalizeText(prose)} `;
  let hybrids = null;
  const hits = [];
  for (const item of candidates) {
    const key = String(item.params.answer).trim();
    const shape = shapeOf(key.toLowerCase());
    const hybrid = shape ? null : hybridWord(key);
    if (!shape && !hybrid) continue;
    const printed = shape
      ? shape.forms.some((form) => folded.includes(` ${normalizeText(form)} `))
      : (hybrids ??= hybridsPrinted(prose)).has(hybrid);
    const hint = String(item.params.hint ?? '').trim();
    if (printed || !hint || SECTION_NAMED.test(hint) || HOMED_ON_PAGE.test(hint)) continue;
    hits.push({ index: item.index, message: `textin ("${String(item.params.question ?? '').slice(0, 50)}…"): keyed ${JSON.stringify(key)}, ${shape ? 'a molecular geometry' : 'a hybridization'} this page's own prose never prints, and its hint names no section — a hint names the section that teaches what the item needs and this page does not ("…, from Section 7.6 Molecular Structure and Polarity.", plain text, no link) (chemistry.md, page skeleton)` });
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 4. An ion's drawing without its bracket-and-charge clause. "An ion's
 * drawing has a rubric clause for its brackets and charge, worded from the
 * model answer's own sentence" (chemistry.md, the `drawing` row). 20.4's
 * methyl amine equation drawing said "the methyl ammonium ion, in square
 * brackets with a plus charge outside them" and no clause carried it
 * (checker of 20.4, defect 5 and L4). Read: a `selfcheck` whose model
 * answer holds a figure, and whose own sentences (outside the figure and
 * its alt) name an ion and say its brackets or its charge, has a rubric
 * clause that says them too — "bracket", "charge", "plus sign", "minus
 * sign", or a formula printed with its charge ("PH₄⁺", "Cl⁻"). The alt
 * alone is no signal, nor is a formal charge: 8.2's match-head drawing
 * brackets an ion the model answer says the drawing gets wrong, and speaks
 * only of the formal charges a later part asks.
 */
const ION_SAID = /\bions?\b/i;
const BRACKETS_OR_CHARGE_SAID = /\bbracket|(?<!\bformal )\bcharges?\b/i;
const CLAUSE_SAYS_IT = /\bbracket|\bcharge|[⁺⁻]|\bplus sign\b|\bminus sign\b/i;
export function ionDrawingWithoutBracketClause(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'selfcheck') continue;
    const [model, rubric] = String(item.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (rubric === undefined || !/\{\{<\s*mediafigure\b/.test(model)) continue;
    const said = model.replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\{\{<[\s\S]*?>\}\}/g, ' ');
    if (!ION_SAID.test(said) || !BRACKETS_OR_CHARGE_SAID.test(said)) continue;
    const clauses = rubric.split('\n').map((line) => line.trim()).filter(Boolean);
    if (clauses.some((clause) => CLAUSE_SAYS_IT.test(clause))) continue;
    hits.push({ index: item.index, message: `selfcheck ("${String(item.params.question ?? '').slice(0, 50)}…"): the model answer draws an ion and says its brackets or charge, and no rubric clause does — an ion's drawing has a rubric clause for its brackets and charge, a run of the model answer's own sentence (chemistry.md, the \`drawing\` row)` });
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 5. A Greek-letter macro inside `\ce{…}` directly followed by ` +`. mhchem
 * reads the space as the end of the macro's name and the `+` as a charge on
 * the letter: 21.2's `\ce{^{0}_{-1}e + ^{0}_{+1}e -> \gamma + \gamma}`
 * rendered "γ⁺ γ" (rendered-page reader of 21.2, December 11, 2026). Braced,
 * `{\gamma} + {\gamma}`, the plus is the operator. Read: every `\ce{…}`
 * group of the page (braces balanced), a Greek macro then spaces then `+`.
 */
const GREEK_MACRO = /\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|pi|varpi|rho|varrho|sigma|varsigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?![A-Za-z])\s+\+/g;
/** Every `\ce{…}` group of `text`: `[{ index, body }]`, braces balanced. */
function ceGroups(text) {
  const out = [];
  for (const match of text.matchAll(/\\ce\s*\{/g)) {
    let depth = 1;
    let at = match.index + match[0].length;
    for (; at < text.length && depth; at += 1) {
      if (text[at] === '\\') at += 1;
      else if (text[at] === '{') depth += 1;
      else if (text[at] === '}') depth -= 1;
    }
    out.push({ index: match.index, body: text.slice(match.index + match[0].length, at - 1) });
  }
  return out;
}
export function ceGreekBeforePlus(text) {
  const hits = [];
  for (const { index, body } of ceGroups(text)) {
    for (const m of body.matchAll(GREEK_MACRO)) {
      const macro = m[0].replace(/\s*\+$/, '');
      hits.push({ index, message: `\`\\ce{${body.slice(0, 60)}}\`: "${m[0]}" — mhchem reads the plus after a Greek macro and a space as a charge on the letter (drawn "${macro.slice(1)}⁺"); brace the letter: \`{${macro}} +\`, as in \`{\\gamma} + {\\gamma}\`` });
    }
  }
  return hits;
}

export const CH20_LINTS = Object.freeze({
  'rubric-lowercased-symbol': rubricLowercasedSymbol,
  'stem-prints-sibling-key': stemPrintsSiblingKey,
  'recall-hint-without-section': recallHintWithoutSection,
  'ion-drawing-without-bracket-clause': ionDrawingWithoutBracketClause,
  'ce-greek-before-plus': ceGreekBeforePlus,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 10,
 * 2026 on every Chemistry page:
 *   rubric-lowercased-symbol — 0 hits (20.1's twelve clauses, lines 579–836
 *     of its first draft, were fixed by its author first). On.
 *   stem-prints-sibling-key — 1 hit, 15.1's reagent exercise ("What
 *     reagent might be used to separate the ions …"), whose part (b)
 *     mixture "SO₄²⁻ and Cl⁻" follows (a) keyed SO₄²⁻. Ruled the source's own
 *     datum on December 29, 2026 (`SIBLING_KEY_RULED`), and the lint is on.
 *     Part (e), "Ba²⁺ and Mg²⁺" after (b) keyed Ba²⁺, was a second hit once
 *     an option was read as a whole token (`printsOption`), and is ruled too.
 *     (20.1's printed 17(b), the case that asked for it, was fixed in round 1.)
 * Measured December 11, 2026 on every Chemistry page:
 *   recall-hint-without-section — 6 hits, all in 8.3 Multiple Bonds (sp³
 *     and sp³d fields whose hints named no section); the hints of those
 *     families now name Section 8.2, and the lint is on.
 *   ion-drawing-without-bracket-clause — 1 hit, 7.6's CS₃²⁻ self-check,
 *     whose rubric gained the clause; the lint is on.
 *   ce-greek-before-plus — measured on every content page (all books): 1
 *     hit, 21.2 line 30 (`\gamma + \gamma`, the page in progress: its
 *     author's to fix); no finished page. On.
 * A lint goes on by adding its name to this list.
 */
export const CH20_LINTS_ON = Object.freeze(['rubric-lowercased-symbol', 'stem-prints-sibling-key', 'recall-hint-without-section', 'ion-drawing-without-bracket-clause', 'ce-greek-before-plus']);
