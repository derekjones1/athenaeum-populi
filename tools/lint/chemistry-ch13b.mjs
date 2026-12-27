/**
 * Chemistry lints the readings of Sections 13.3 and 13.4 asked for
 * (November 29, 2026). The same shape as chemistry-ch13.mjs: each is a
 * function of one page's text and its items (`kind`, `params`, `inner`,
 * `index`), returning `[{ index, message }]`. `CH13B_LINTS` names each;
 * `CH13B_LINTS_ON` lists the ones lints-leaks.mjs runs on a Chemistry page.
 * A lint named in `CH13B_LINTS` and not in `CH13B_LINTS_ON` is measured and
 * awaits its sweep.
 *
 * A rubric checkpoint (a line under `===CHECKS===`) is a checkbox label set
 * as plain text — no `$` math (lints.mjs) — so lint 1 does not read it, and
 * lints 2–4 read nothing else.
 */
import { subjectOf } from '../lib/books.mjs';
import { blankPreservingOffsets, mathSpans, shortcodes } from '../lib/content.mjs';
import { readPlain, readWords } from '../lib/rubric-run.mjs';

const blankRange = (s, from, to) => s.slice(0, from) + blankPreservingOffsets(s.slice(from, to)) + s.slice(to);
const CHECKS_BLOCK = /^[ \t]*===CHECKS===[ \t]*\n([\s\S]*?)(?=^[ \t]*\{\{<\s*\/selfcheck\s*>\}\})/gm;

/** Every rubric checkpoint of the page: `{ index, line, group }`, `group` the offset of its `===CHECKS===` line. */
export function checkpointLines(text) {
  const src = String(text);
  const lines = [];
  for (const block of src.matchAll(CHECKS_BLOCK)) {
    let at = block.index + block[0].length - block[1].length;
    for (const raw of block[1].split('\n')) {
      const line = raw.trim();
      if (line) lines.push({ index: at + raw.indexOf(line), line, group: block.index });
      at += raw.length + 1;
    }
  }
  return lines;
}

/*
 * 1. A coefficient or a sign is inside the math of its variable (13.4's
 * drafts wrote "2$x$" and "−2*x*" three times on one page): a digit or a
 * sign (+, −, or a hyphen-minus after a space, "(", "[", or "=") directly
 * before an inline `$x$` (one letter, a subscript allowed) or an italic
 * `*x*` is written `$2x$`, `$-2x$`. Read: body prose, every item's stem,
 * hint, and model answer. Not read: the front matter, code, the footer, and
 * rubric checkpoints (plain text: "2x" is their form). Not caught: a
 * hyphen of a compound word ("base-$e$", "$x$-$y$", "a 3.20-*M* solution")
 * and the italic units *M* and *m* after a number ("0.250 *M*").
 *
 * On a Physics page (December 23, 2026, Physics 1 gate rulings) `*M*` and
 * `*m*` are masses, so "2*m*" is refused, and a variable is also a Greek
 * letter, a vector, or a unit vector: "−$\vec{\mathbf{A}}$" and
 * "5.0$\hat{\mathbf{i}}$" are `$-\vec{\mathbf{A}}$`, `$5.0\hat{\mathbf{i}}$`.
 * "+$x$-direction" is `$+x$-direction`.
 */
const VARIABLE_TEX = /^[A-Za-z](?:_(?:\{[^{}]*\}|[A-Za-z0-9]))?$/;
/** A braced group, one level of braces inside it allowed: `{\mathbf{A}}`, `{\text{net}}`. */
export const TEX_GROUP = String.raw`\{(?:[^{}]|\{[^{}]*\})*\}`;
/** A lower-case or capital Greek letter as TeX writes it. */
export const GREEK_TEX = String.raw`\\(?:var)?(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?![A-Za-z])`;
/** A letter under an accent or in a face: `\vec{\mathbf{A}}`, `\hat{\mathbf{i}}`, `\vec A`, `\mathbf{F}`. */
export const ACCENTED_TEX = String.raw`\\(?:vec|hat|bar|overline|overrightarrow|dot|ddot|tilde|mathbf|boldsymbol)(?![A-Za-z])\s*(?:${TEX_GROUP}|[A-Za-z])`;
const PHYSICS_VARIABLE_TEX = new RegExp(`^(?:[A-Za-z]|${GREEK_TEX}|${ACCENTED_TEX})(?:_(?:${TEX_GROUP}|\\\\[A-Za-z]+(?:${TEX_GROUP})?|[A-Za-z0-9]))?$`);
const SIGN_BEFORE = /(?:\d|[+−]|(?:^|(?<=[\s(=[]))-)$/;
const ITALIC_VARIABLE = /(\d|[+−]|(?:^|(?<=[\s(=[]))-)\*(?!\*)([A-LN-Za-ln-z])\*(?!\*)/g;
const PHYSICS_ITALIC_VARIABLE = new RegExp(ITALIC_VARIABLE.source.replace('A-LN-Za-ln-z', 'A-Za-z'), 'g');
const readableText = (text) => {
  let out = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  out = out.replace(/`[^`\n]*`/g, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  return out.replace(CHECKS_BLOCK, blankPreservingOffsets);
};
export function signOutsideVariableMath(text, items, filename = '') {
  const physics = subjectOf(filename) === 'physics';
  const variable = physics ? PHYSICS_VARIABLE_TEX : VARIABLE_TEX;
  const src = readableText(text);
  const hits = [];
  const spans = mathSpans(src, { allowNewlines: true });
  for (const span of spans) {
    if (span.display || !variable.test(span.tex.trim())) continue;
    const sign = SIGN_BEFORE.exec(src.slice(Math.max(0, span.index - 2), span.index));
    if (!sign) continue;
    const mark = sign[0].slice(-1);
    const digit = /\d/.test(mark);
    const coefficient = digit ? /[\d.]*\d$/.exec(src.slice(0, span.index))[0] : mark === '+' ? '+' : '-';
    const at = span.index - (digit ? coefficient.length : 1);
    hits.push({ index: at, message: `"${src.slice(at, span.index + span.length)}" sets the ${digit ? 'coefficient' : 'sign'} outside the math of its variable — write \`$${coefficient}${span.tex.trim()}$\` (one span; a minus is "-" inside math)` });
  }
  let blanked = src;
  for (const span of spans) blanked = blankRange(blanked, span.index, span.index + span.length);
  for (const m of blanked.matchAll(physics ? PHYSICS_ITALIC_VARIABLE : ITALIC_VARIABLE)) {
    const digit = /\d/.test(m[1]);
    const coefficient = digit ? /[\d.]*\d$/.exec(blanked.slice(0, m.index + 1))[0] : m[1] === '+' ? '+' : '-';
    const at = m.index + 1 - (digit ? coefficient.length : 1);
    hits.push({ index: at, message: `"${src.slice(at, m.index + m[0].length)}" sets a ${/\d/.test(m[1]) ? 'coefficient' : 'sign'} before an italic variable in prose — a term of an expression is math: \`$${coefficient}${m[2]}$\`` });
  }
  return hits.sort((a, b) => a.index - b.index);
}

/*
 * 2. A rubric clause ends before its point (13.4: "the three make
 * [C]²/([A][B]²) equal to"): a checkpoint whose last word, closing
 * punctuation aside, is one of the words a clause cannot end on, in lower
 * case (a capital "A" is a species: "an excess of A").
 *
 * On a Physics page a final "a" may be the acceleration (December 23, 2026,
 * Physics 1 gate rulings): it is after a digit or an operator ("v² = 2a",
 * "F = m·a") or after the word "acceleration". After "is" or "equals" it is
 * read in the model answer the clause is cut from: the symbol where the
 * answer sets it as one ("the slope is $a$", "is *a*"), the article where it
 * goes on ("the path is a parabola").
 */
const DANGLING = new Set(['to', 'of', 'the', 'a', 'an', 'than', 'that', 'is', 'are', 'for', 'with', 'and', 'or']);
const ACCELERATION_BEFORE = /(?:[\d⁰-⁹₀-₉=+−\-·×*/(<>≈]|\bacceleration)\s*$/i;
const SYMBOL_A_AFTER_VERB = /\b(?:is|equals)\s+(?:\*a\*|\$a(?![A-Za-z])[^$]*\$)/;
/** Is the "a" that ends this checkpoint the acceleration? */
function endsOnAcceleration(src, { line, group }) {
  const before = line.replace(/a[\s.,;:]*$/, '');
  if (ACCELERATION_BEFORE.test(before)) return true;
  return /\b(?:is|equals)\s+$/.test(before) && SYMBOL_A_AFTER_VERB.test(src.slice(src.lastIndexOf('>}}', group), group));
}
export function danglingCheckpoint(text, items, filename = '') {
  const physics = subjectOf(filename) === 'physics';
  return checkpointLines(text).flatMap(({ index, line, group }) => {
    // Case kept: "an excess of A" ends on the species A, not the article.
    const last = /([\p{L}]+)[\s.,;:]*$/u.exec(line)?.[1];
    if (physics && last === 'a' && endsOnAcceleration(String(text), { line, group })) return [];
    return last && DANGLING.has(last) ? [{ index, message: `checkpoint "${line}" ends on "${last}" — a clause ends on its point: copy the run of the model answer's words through the thing it names` }] : [];
  });
}

/*
 * 3. A rubric checkpoint's parentheses and brackets balance (13.3 had a
 * stray ")"): each "(" and "[" closed, in order, on the same line.
 */
const CLOSERS = { ')': '(', ']': '[' };
export function unbalancedCheckpoint(text) {
  return checkpointLines(text).flatMap(({ index, line }) => {
    const stack = [];
    let bad = null;
    for (const ch of line) {
      if (ch === '(' || ch === '[') stack.push(ch);
      else if (CLOSERS[ch]) { if (stack.pop() !== CLOSERS[ch]) { bad = `a stray "${ch}"`; break; } }
    }
    if (!bad && stack.length) bad = `an unclosed "${stack.at(-1)}"`;
    return bad ? [{ index, message: `checkpoint "${line}" has ${bad} — copy the clause with its parentheses and brackets whole, or end it before them` }] : [];
  });
}

/*
 * 4. Two checkpoints of one self-check overlap: they take the same words of
 * the model answer. A checkpoint is a run of the model answer's words
 * (`tools/lib/rubric-run.mjs`), so each has its place — or places — in it,
 * and two overlap when, wherever each is placed, three or more words are in
 * both ("the ions … in the beef lower the freezing point" / "lower the
 * freezing point of the beef below −1 °C", 11.4: one "lower the freezing
 * point" ticks two boxes). Derek's ruling, November 29, 2026: parallel
 * clauses are sound. Parallel clauses are two runs — "the value of an
 * extensive property …" / "the value of an intensive property …" repeat
 * words the model answer also prints twice — so they are never an overlap
 * here, whatever their lengths (measured on the book: of the 66 pairs that
 * share four words, 62 differ in length or in more than three words, and
 * one is an overlap). One or two shared words are a choice its reason
 * repeats, or a step that starts where the last one ended ("mol HCl ⟶ mol
 * GaCl₃" / "mol GaCl₃ ⟶ mass GaCl₃"), and pass. A checkpoint that is no
 * run of the model answer has no place and is the rubric-run lint's.
 */
const SHARED_WORDS = 3;
/** Every place `clause` stands in `model` as a run of whole words: `[first, end)` word indexes. */
export function placesIn(clause, model) {
  const needle = readWords(clause).join('');
  if (!needle) return [];
  const starts = new Map();
  const ends = new Map();
  let stream = '';
  readWords(model).forEach((word, at) => {
    starts.set(stream.length, at);
    stream += word;
    ends.set(stream.length, at + 1);
  });
  const places = [];
  for (let at = stream.indexOf(needle); at !== -1; at = stream.indexOf(needle, at + 1)) {
    if (starts.has(at) && ends.has(at + needle.length)) places.push([starts.get(at), ends.get(at + needle.length)]);
  }
  return places;
}
export function overlappingCheckpoints(text) {
  const hits = [];
  for (const sc of shortcodes(String(text), 'selfcheck')) {
    const [model, tail] = String(sc.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (!tail) continue;
    const words = readWords(model);
    const clauses = tail.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => ({ line, places: placesIn(line, model) }));
    for (let i = 0; i < clauses.length; i += 1) {
      for (let j = i + 1; j < clauses.length; j += 1) {
        let least = null;
        for (const [a0, a1] of clauses[i].places) {
          for (const [b0, b1] of clauses[j].places) {
            const from = Math.max(a0, b0), to = Math.min(a1, b1);
            if (least === null || to - from < least.to - least.from) least = { from, to };
          }
        }
        if (least === null || least.to - least.from < SHARED_WORDS) continue;
        hits.push({ index: sc.index, message: `selfcheck: the rubric clauses ${JSON.stringify(clauses[i].line)} and ${JSON.stringify(clauses[j].line)} both take the model answer's words "${words.slice(least.from, least.to).join(' ')}" — the same words tick two boxes; cut the two at a seam so each clause is its own run of the answer (parallel clauses, which repeat words the answer prints twice, are not this)` });
      }
    }
  }
  return hits;
}

/*
 * 5. A Source note between a lead-in and what it introduces (13.3's Haber
 * note stood between "…:" and its bulleted list): a paragraph opening
 * `*Source note:*` whose previous non-blank block ends with ":" and whose
 * next non-blank block is a list item, a table row, or a `$$` display. The
 * note goes after the list, table, or display.
 */
export function sourceNoteSplitsLeadIn(text) {
  const src = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  const blocks = [];
  const re = /(?:^|\n)((?:[ \t]*\S[^\n]*(?:\n|$))+)/g;
  for (const m of src.matchAll(re)) blocks.push({ index: m.index + m[0].length - m[1].length, body: m[1].trim() });
  const hits = [];
  for (let i = 1; i < blocks.length - 1; i += 1) {
    if (!/^\*Source note:\*/.test(blocks[i].body)) continue;
    if (!blocks[i - 1].body.endsWith(':')) continue;
    if (!/^(?:[-*+]\s|\d+[.)]\s|\||\$\$)/.test(blocks[i + 1].body)) continue;
    hits.push({ index: blocks[i].index, message: `a Source note stands between the lead-in "…${blocks[i - 1].body.slice(-40)}" and the ${/^\|/.test(blocks[i + 1].body) ? 'table' : /^\$\$/.test(blocks[i + 1].body) ? 'display' : 'list'} it introduces — move the note after the ${/^\|/.test(blocks[i + 1].body) ? 'table' : /^\$\$/.test(blocks[i + 1].body) ? 'display' : 'list'}` });
  }
  return hits;
}

/*
 * 6. A written ask over a number field: a `fillin` whose stem tells the
 * learner to "Explain", "Discuss", or "Justify" asks for words the field
 * cannot take (5.2's metal: "(Note: … Explain how you can confidently
 * determine the identity of the metal)"; 10.6's nickel: "… simple cubic
 * structure? Explain."). The fill-in's stem stops before the ask, with a
 * footer clause, and the self-check beside it prints the part whole. Read
 * in any case, "Describe" too (December 2, 2026, the 16.3–16.4 readings),
 * as an imperative: the verb opening a sentence, a parenthesis, or a clause
 * after "and", "or", "then", or a comma — "Describe what…", "and discuss
 * the…" — never "described", "description", "can you justify", or "To
 * describe" (an infinitive). "Compare" is not read:
 * the source answers 9.1's "Compare that pressure in psi to …" with the two
 * numbers alone, and they are its two fill-ins.
 */
const FILLIN = /\{\{<\s*fillin\b[\s\S]*?>\}\}/g;
// The verb as an imperative, in any case: opening a sentence, a parenthesis,
// or a clause ("…, and discuss the…", "then justify"), never "can you
// justify" or "To describe to a European" (1.6's lumber, an infinitive).
const WRITTEN_ASK = /(?:^|[.?!:;(—–"“]\s*|,\s*|\b(?:and|or|then)\s+)(explain|discuss|justify|describe)\b/i;
export function writtenAskOverNumberField(text) {
  const hits = [];
  for (const m of String(text).matchAll(FILLIN)) {
    const question = /\bquestion="((?:[^"\\]|\\.)*)"/.exec(m[0]);
    const ask = question && WRITTEN_ASK.exec(question[1]);
    if (ask) hits.push({ index: m.index, message: `a fill-in's stem says "${ask[1]}" over a number field — end the stem before the written ask (footer clause) and leave the ask to the self-check beside it` });
  }
  return hits;
}

/*
 * 7. A rubric clause that only restates the stem's premise (18.7: the stem
 * "Although PF₅ and AsF₅ are stable, nitrogen does not form NF₅ molecules.
 * Explain this difference …" over the clause "nitrogen cannot form a NF₅
 * molecule"): ticking it checks nothing the learner was not told. A clause
 * is that when its content words — lowercased, stop words dropped, plurals
 * and tenses folded, every negation ("not", "cannot", "without", "n't") one
 * word "not" — all stand in ONE premise of the stem, and it has two or more
 * words besides "not". A premise is
 *   - a sentence of the stem ending "." (or unended) that opens with no
 *     imperative, nor any clause of it after a comma, a semicolon, or a
 *     colon ("Explain", "…, use the simulator", "Pick" …: a task, whose
 *     words a sample-answer criterion repeats), and no question word
 *     ("What …: NaCl.");
 *   - the words after "how" or "why" in a sentence that asks or tells how or
 *     why ("How would you free the diamond without harming it?", "Explain how
 *     a molecule … can be nonpolar"), "how many", "how much", and "how …
 *     compare / differ / relate" aside: what the question takes as given;
 * a stem's link text and labels "(a)" are not read, and a sentence that
 * prints a reaction arrow is not a premise (an equation's clause repeats it);
 * and never a sentence that prints "or" or "whether" (its alternatives are a
 * choice the clause may make: "HClO₄ or HBrO₄?" → "HClO₄ is the stronger
 * acid"; "K₂O or Na₂O."). An equation or an operator the stem does not print
 * is something the clause adds (`addsFormula`). A premise that prints "not" is matched only by a
 * clause that does (a clause denying the premise is an answer). Measured
 * December 9, 2026 (the 18.7 reading); see CH13B_LINTS_ON.
 */
const PREMISE_STOP = new Set(('a an the of to in on at by for with and but is are was were be been being it its this that these those as from into than then so do does did done has have had '
  + 'can could will would should may might must which who whom whose what when where why how there their they them he she his her we our you your i if each one any both either also only such other very usually ultimately '
  + 'don doesn didn won isn aren wasn weren hasn haven couldn wouldn shouldn').split(' '));
// "never" is its own word, not "not": "they could never be identical" answers
// a stem's "Could they ever be?" beside its "… not identical?" (Biology 15.2).
const NEGATIONS = new Set(['not', 'no', 'cannot', 'without', 'nor', 't']);
const IMPERATIVES = new Set(('identify explain select write draw use open visit predict state indicate compute calculate determine outline complete describe compare sketch give name list read '
  + 'repeat click drag pick change estimate consider discuss justify show find prepare classify balance rank arrange label place match trace check assume suppose imagine look '
  + 'define convert propose defend observe set leave test provide distinguish summarize evaluate relate contrast apply choose decide express interpret plot graph design answer '
  + 'suggest recall think enter type assign examine refer note see').split(' '));
const QUESTION_OPENERS = new Set(['what', 'which', 'who', 'whom', 'whose', 'where', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'could', 'will', 'would', 'should', 'has', 'have', 'true', 'in']);
const foldWord = (w) => (NEGATIONS.has(w) ? 'not' : w.normalize('NFKC').replace(/ies$/, 'y').replace(/(?:ing|ed|es|s)$/, '').replace(/e$/, ''));
/** A text's content words as `stemPremiseCheckpoint` compares them. */
export function premiseWords(text) {
  return (String(text).toLowerCase().match(/[\p{L}\p{N}+−]+/gu) ?? []).filter((w) => NEGATIONS.has(w) || !PREMISE_STOP.has(w)).map(foldWord).filter(Boolean);
}
/** The premises of a stem (plain text): each a list of its words. */
export function stemPremises(question) {
  const premises = [];
  // A sentence ends at ".", "?", or "!" before a space: "1.00 g/mL" and "10.0 s" end none.
  for (const m of String(question).matchAll(/[\s\S]+?(?:[.?!]+(?=\s|$)|$)/g)) {
    const sentence = m[0].trim().replace(/^\(?[a-z0-9]{1,3}\)\s*/i, '');
    if (!sentence || /\b(?:or|whether)\b/i.test(sentence) || /[⟶→⇌⇀↽]/.test(sentence)) continue;
    const words = sentence.toLowerCase().match(/[\p{L}\p{N}+−]+/gu) ?? [];
    const opens = sentence.split(/[,;:—]|\band\b/).map((part) => part.trim().toLowerCase().replace(/^(?:(?:now|then|next|first|finally|also)\s+)+/, '').match(/^[\p{L}]+/u)?.[0]);
    const asks = sentence.endsWith('?') || QUESTION_OPENERS.has(words[0]) || opens.some((w) => IMPERATIVES.has(w));
    const how = words.findIndex((w, i) => (w === 'how' && !['many', 'much'].includes(words[i + 1])) || w === 'why');
    // "How does the block's mass compare to …?" takes nothing as given: it asks the comparison.
    if (how !== -1 && !words.slice(how + 1).some((w) => /^(?:compar|differ|relat)/.test(w))) premises.push(premiseWords(words.slice(how + 1).join(' ')));
    else if (!asks) premises.push(premiseWords(sentence));
  }
  return premises;
}
/*
 * "List the knowns in this problem." (Physics 1 Section 3.4, Problems 53 and
 * 55; December 24, 2026) asks for the stem's own data, each under its symbol:
 * "a = 2.40 m/s²" is the answer there, and the words the comparison reads
 * ("a" the article dropped, 2.40, m, s²) are the stem's by construction. A
 * clause that is nothing but symbols with their values passes under such an
 * ask; a clause in words, and any clause under another ask, is read as before.
 */
const KNOWNS_ASK = /\b(?:list|identify|state|name|give|write(?: down)?) (?:all )?(?:of )?the knowns?\b/i;
const SYMBOL_VALUE = /^[\p{L}Δ][\p{L}\p{N}₀-₉ₐ-ₜ′]{0,3} = [+−-]?\d[\d,.]*(?: ?× ?10[⁻⁰¹²³⁴-⁹]+)?(?: ?(?:°|%|[\p{L}Ωμ°][\p{L}Ωμ·/²³⁻¹⁴]*))?$/u;
const isSymbolValue = (line) => line.split(/, (?:and )?| and /).every((part) => SYMBOL_VALUE.test(part.trim()));
/*
 * An equation is not a bag of its letters (Physics 1's Knowledge Check of
 * chapters 1–4, December 26, 2026): over the stem's "v(t) = ∫a(t) dt + C₁"
 * the clause "v(t) = at + C₁" is the result asked for, and the words the
 * comparison reads ("at" a stop word, "∫" no letter) are the stem's. A clause
 * that prints an equation restates the stem only where the stem prints that
 * equation, its sides either way round; one that prints an operator (∫, ∑, ∏,
 * √, ∂, ∇) only where the stem prints the operator. An equation is compared by its
 * characters, spaces, brackets, and multiplication signs aside. A symbol
 * with its value ("a = 2.40 m/s²") is a datum and is read by its words as
 * before, and so is an "=" with a word on either side ("P = pressure").
 */
const TEX_OPERATORS = { int: '∫', sum: '∑', prod: '∏', sqrt: '√', partial: '∂', nabla: '∇' };
const OPERATORS = /[∫∑∏√∂∇]/gu;
const formulaText = (text) => readPlain(String(text).replace(/\\(int|sum|prod|sqrt|partial|nabla)(?![A-Za-z])/g, (whole, name) => `${TEX_OPERATORS[name]} `)).replace(/(?<=[\s\d(=+/])[-–]|^[-–]/g, '−');
const FUNCTION_WORD = /^(?:sin|cos|tan|cot|sec|csc|log|ln|exp|lim)$/;
const PROSE_WORD = /^(?:[a-z]{3,}|an|as|at|be|by|do|if|in|is|it|no|of|on|or|so|to|up|we)$/i;
/** Whether a word beside an "=" is prose: not "mgh", nor "at" in "v = at + C₁", nor "a" before anything but a word ("a constant"). */
function isProse(tokens, at) {
  const bare = (token) => String(token ?? '').replace(/[()[\]]|[,;:.?!]+$/g, '');
  const word = bare(tokens[at]);
  if (/^a$/i.test(word)) return PROSE_WORD.test(bare(tokens[at + 1])) && !FUNCTION_WORD.test(bare(tokens[at + 1]));
  if (!PROSE_WORD.test(word) || FUNCTION_WORD.test(word) || /^[b-df-hj-np-tv-xz]{2,4}$/i.test(word)) return false;
  return !(/^(?:at|do|is|no|of|to|up)$/.test(word) && (at === 0 ? tokens.opens : /[=+−/×·∫]$/.test(tokens[at - 1])));
}
/** The words of a side of an equation nearest its "=" (`step` 1 to the right of it, −1 to the left), to the first word of prose. */
function equationSide(words, step) {
  const tokens = Object.assign([...words], { opens: step > 0 });
  const ends = (token) => /[,;:.?!]$/.test(token ?? '');
  const side = [];
  for (let at = step > 0 ? 0 : tokens.length - 1; at >= 0 && at < tokens.length; at += step) {
    if (isProse(tokens, at)) break;
    // The label of a list, "…, (c) C = A/B", is no factor of the left side; "f (x) =" is.
    if (step < 0 && side.length && /^\([a-z]\)$/.test(tokens[at]) && (at === 0 || ends(tokens[at - 1]) || isProse(tokens, at - 1))) break;
    side.push(tokens[at]);
    if (ends(tokens[step > 0 ? at : at - 1])) break;
  }
  return (step > 0 ? side : side.reverse()).join(' ').replace(/[,;:.?!]+$/, '');
}
const VALUE = /^[+−±]? ?\d[\d.,]*(?: ?× ?10[+−]?\d+)?(?:[°%]| .*)?$/u;
/** The equations a text prints, each the list of its sides; one whose side is prose is left out. */
function printedEquations(text) {
  const chains = [];
  for (const run of formulaText(text).split(/(?<=[.?!;])\s+/)) {
    const pieces = run.split('=').map((piece) => piece.trim().split(/\s+/).filter(Boolean));
    let chain = [];
    for (let at = 0; at + 1 < pieces.length; at += 1) {
      const left = equationSide(pieces[at], -1);
      const right = equationSide(pieces[at + 1], 1);
      if (!left || !right) { chain = []; continue; }
      // (A side between two "=" is read whole or it ends the chain.)
      if (!chain.length || chain.at(-1) !== left) chains.push(chain = [left]);
      chain.push(right);
    }
  }
  return chains;
}
/** A unit after a bracketed vector or sum, "(4.0î + 3.0ĵ) m/s", which a clause may leave out. */
const BRACKET_UNIT = /\)\s+(?:[kcmμn]?(?:m|s|g|N|J|W|Pa|V|A|K|C|T)|h|min|rad|mol|L)(?:\s*[/·⋅]\s*(?:[kcmμn]?[msgN]|h|min))?\d?$/u;
const bareSide = (side) => side.trim().replace(BRACKET_UNIT, ')').replace(/[\s()[\]{}·×*]/g, '');
const isValueSide = (side) => VALUE.test(side) && !/ [+−/] |[∫∑∏√]/.test(side);
/** Whether a clause prints an equation or an operator the stem does not. */
export function addsFormula(clause, stem) {
  const operators = (text) => formulaText(text).match(OPERATORS) ?? [];
  const known = new Set(operators(stem));
  if (operators(clause).some((operator) => !known.has(operator))) return true;
  const printed = printedEquations(stem).map((chain) => new Set(chain.map(bareSide)));
  return printedEquations(clause).filter((chain) => !chain.slice(1).every(isValueSide))
    .some((chain) => !printed.some((sides) => chain.every((side) => sides.has(bareSide(side)))));
}
export function stemPremiseCheckpoint(text) {
  const hits = [];
  for (const sc of shortcodes(String(text), 'selfcheck')) {
    const [, tail] = String(sc.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (!tail) continue;
    // A link's text names another page, not a premise: "(STP is defined in [Section 9.2 …](…).)".
    const stem = String(sc.params.question ?? '').replace(/\[[^\]]*\]\([^)]*\)/g, ' ');
    const premises = stemPremises(readPlain(stem)).map((words) => new Set(words));
    const knowns = KNOWNS_ASK.test(String(sc.params.question ?? ''));
    for (const line of tail.split('\n').map((l) => l.trim()).filter(Boolean)) {
      if (knowns && isSymbolValue(line)) continue;
      const words = premiseWords(readPlain(line));
      if (words.filter((w) => w !== 'not').length < 2) continue;
      const premise = premises.find((p) => words.every((w) => p.has(w)) && p.has('not') === words.includes('not'));
      if (premise && !addsFormula(line, stem)) hits.push({ index: sc.index, message: `selfcheck: checkpoint "${line}" only restates what the stem already tells the learner — a clause is something the answer adds: cut it, or take a run of the model answer that gives the reason, the choice, or the value asked for` });
    }
  }
  return hits;
}

export const CH13B_LINTS = Object.freeze({
  'sign-outside-variable-math': signOutsideVariableMath,
  'dangling-checkpoint': danglingCheckpoint,
  'unbalanced-checkpoint': unbalancedCheckpoint,
  'overlapping-checkpoints': overlappingCheckpoints,
  'source-note-splits-lead-in': sourceNoteSplitsLeadIn,
  'written-ask-over-number-field': writtenAskOverNumberField,
  'stem-premise-checkpoint': stemPremiseCheckpoint,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured November 29,
 * 2026 on the whole book: sign-outside-variable-math, dangling-checkpoint,
 * unbalanced-checkpoint, and source-note-splits-lead-in silent (13.3's and
 * 13.4's drafts already corrected), so on. overlapping-checkpoints went on
 * the same day, after Derek's ruling on parallel clauses: read by place in
 * the model answer it found two rubrics (10.6's silicon density, 11.4's
 * beef), both recut. written-ask-over-number-field went on November 30,
 * 2026, silent after 5.2's and 10.6's stems were cut; widened December 2,
 * 2026 to any case and "describe", read as an imperative, and silent (the
 * five lowercase uses on disk, 1.6's "can you justify" and "To describe",
 * are no imperative). stem-premise-checkpoint went on for Chemistry on
 * December 9, 2026 with its four hits fixed (1.2's rusting nail, 7.5's
 * hydroxylamine, 7.6's nonpolar molecule, 18.3's diamond). The same rule
 * measured on the life-sciences books that day: 8 in Anatomy and
 * Physiology, 10 in Biology, 3 in Microbiology, fixed the same day and on
 * (CH13B_LINTS_LIFE_SCIENCES).
 */
export const CH13B_LINTS_ON = Object.freeze(['stem-premise-checkpoint', 'sign-outside-variable-math', 'dangling-checkpoint', 'unbalanced-checkpoint', 'overlapping-checkpoints', 'source-note-splits-lead-in', 'written-ask-over-number-field']);

/**
 * The lints of this file lints-leaks.mjs runs on a life-sciences page
 * (Biology, Anatomy and Physiology, Microbiology). stem-premise-checkpoint
 * went on there on December 9, 2026, with its 21 clauses fixed (Biology 10,
 * Anatomy and Physiology 8, Microbiology 3): 0 hits.
 */
export const CH13B_LINTS_LIFE_SCIENCES = Object.freeze(['stem-premise-checkpoint']);
