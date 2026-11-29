/**
 * Chemistry lints the readings of Sections 12.7, 13.1, and 13.2 asked for
 * (November 29, 2026): the consistency reading's findings 2, 3, 6, and 8 and
 * the 12.7 checker's lesson on a repeated sentence. The same shape as
 * chemistry-ch12c.mjs: each is a function of one page's text and its items
 * (`kind`, `params`, `inner`, `index`), returning `[{ index, message }]`.
 * `CH13_LINTS` names each; `CH13_LINTS_ON` lists the ones lints-leaks.mjs
 * runs on a Chemistry page. Finding 6 (a 1000–2099 number with a decimal
 * part is no year) extends the house digit-grouping lint instead
 * (`decimalBand` in lints.mjs).
 */
import { blankPreservingOffsets, mathSpans, parseFrontmatter, shortcodes } from '../lib/content.mjs';

const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;
/** `s` with every math span (inline and display) blanked, offsets kept: `\ce{…}` is always inside one. */
const blankMath = (s) => {
  let out = String(s);
  for (const span of mathSpans(out, { allowNewlines: true })) out = out.slice(0, span.index) + blankPreservingOffsets(out.slice(span.index, span.index + span.length)) + out.slice(span.index + span.length);
  return out;
};
const STEM_KINDS = ['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins', 'graphplot'];

/*
 * 1. An appendix link in a stem is in the source's words or one parenthesis
 * (finding 2; playbook page-skeleton rule 9). Measured on the book: the link
 * text is a phrase of the source's sentence ("Using the [periodic
 * table](…)", "1.00 [pound](…)", "Using the data in [Appendix G](…)", "may
 * be found in [Appendix G](…)", "(See [Appendix E](…).)"), or the link is
 * "[Appendix X]" in an added parenthesis "(Standard enthalpies of formation
 * are in [Appendix G](…).)", "(Planck's constant and the speed of light are
 * in [Appendix D](…), the electron volt is in [Appendix C](…), …)". Refused:
 * a link "[Appendix X]" whose clause — from the last "(", ".", "?", "!",
 * ";", or ":" before it — opens with an imperative the item added ("Use the
 * value of $R$ in [Appendix D](…)", "; use the standard enthalpies of
 * formation in [Appendix G](…)", "Look up …"). "See" is the source's own
 * form and stays; "Using" is a participle, not an imperative.
 */
const APPENDIX_LINK = /\[(Appendix [A-Z])\]\(\/physical-sciences\/chemistry\/appendices\/[^)]*\)/g;
const IMPERATIVE = /^(?:use|look\s+up|look|find|consult|refer\s+to|take|get|obtain|check)\b/i;
export function appendixLinkImperative(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => STEM_KINDS.includes(entry.kind))) {
    const q = String(item.params.question ?? '');
    for (const m of q.matchAll(APPENDIX_LINK)) {
      const before = q.slice(0, m.index);
      const start = Math.max(...['(', '.', '?', '!', ';', ':'].map((mark) => before.lastIndexOf(mark))) + 1;
      const clause = before.slice(start).trim();
      if (IMPERATIVE.test(clause)) hits.push({ index: item.index, message: `${labelOf(item)}: its stem sends the learner to ${m[1]} with an added imperative ("${clause.slice(0, 40)} [${m[1]}]") — link the source's own words, or add one parenthesis naming the thing: "(The gas constant is in [${m[1]}](…).)" (playbook page-skeleton rule 9)` });
    }
  }
  return hits;
}

/*
 * 2. A state symbol in a prose stem is italic (finding 3; playbook
 * "Notation", state symbols): a parenthesized g, l, s, or aq directly after
 * a Unicode formula — "NO(g)", "Cl₂(g)", "Mg(OH)₂(s)", "E⁺(g)" — outside
 * math (so outside `\ce{…}`) in the question of a fill-in, multiple choice,
 * or self-check is `NO(*g*)`. A `textin` stem is exempt (it renders no
 * italics), and an alt or longdesc is never read. `uprightStateSymbolsInBody`
 * reads the body prose the same way (items, shortcode tags, the footer, the
 * frontmatter, code, and math blanked).
 */
const UPRIGHT_STATE = /(?<![\p{L}\d*])((?:[A-Z][a-z]?|[₀-₉⁰-⁹⁺⁻]|\((?:[A-Z][a-z]?[₀-₉]*)+\)[₀-₉]*)+)\((g|l|s|aq)\)/gu;
const uprightStates = (s) => [...blankMath(s).matchAll(UPRIGHT_STATE)];
const stateFix = (m) => `${m[1]}(*${m[2]}*)`;
export function uprightStateSymbolsInStems(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => ['fillin', 'multiplechoice', 'selfcheck'].includes(entry.kind))) {
    const found = uprightStates(item.params.question ?? '');
    if (found.length) hits.push({ index: item.index, message: `${labelOf(item)}: its stem sets the state symbol${found.length > 1 ? 's' : ''} of ${found.map((m) => m[0]).join(', ')} upright — a state symbol in prose is italic, ${stateFix(found[0])} (playbook "Notation"; a \`textin\` stem stays upright)` });
  }
  return hits;
}
const bodyProse = (text) => {
  let out = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  for (const kind of STEM_KINDS) for (const sc of shortcodes(out, kind)) out = out.slice(0, sc.index) + blankPreservingOffsets(out.slice(sc.index, sc.end)) + out.slice(sc.end);
  return blankMath(out.replace(/\{\{<[\s\S]*?>\}\}/g, blankPreservingOffsets).replace(/`[^`\n]*`/g, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets));
};
export function uprightStateSymbolsInBody(text) {
  return [...bodyProse(text).matchAll(UPRIGHT_STATE)]
    .map((m) => ({ index: m.index, message: `"${m[0]}" sets its state symbol upright in prose — write ${stateFix(m)} (playbook "Notation": italic in prose, upright inside \\ce{…})` }));
}

/*
 * 4. A front-matter `description` is plain text (finding 8): it is read in
 * search results and link previews, so no `_`, `$`, or `\` — "Kc and KP",
 * not "K_c and K_P".
 */
export function markupInDescription(text) {
  const description = parseFrontmatter(String(text)).attributes.description;
  if (description == null) return [];
  const marks = [...new Set(String(description).match(/[_$\\]/g) ?? [])];
  if (!marks.length) return [];
  const at = String(text).search(/^description:/m);
  return [{ index: Math.max(0, at), message: `the front-matter description carries ${marks.map((mark) => `"${mark}"`).join(', ')} — a description is plain text (search, link previews): write "Kc" or the quantity's name, never math or an underscore` }];
}

/*
 * 5. No sentence of an item's question is repeated back to back (the 12.7
 * checker's lesson): repeating a stem whole and adding a closing that names
 * the ask doubles the stem's last sentence when that sentence is the ask.
 * Sentences end at ".", "?", or "!" and a space; compared after trimming.
 */
export function repeatedSentenceInStem(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => STEM_KINDS.includes(entry.kind))) {
    const sentences = String(item.params.question ?? '').split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter(Boolean);
    for (let i = 1; i < sentences.length; i += 1) {
      if (sentences[i] === sentences[i - 1]) hits.push({ index: item.index, message: `${labelOf(item)}: its stem says "${sentences[i].slice(0, 60)}" twice in a row — the closing repeats the source's ask; drop one` });
    }
  }
  return hits;
}

export const CH13_LINTS = Object.freeze({
  'appendix-link-imperative': appendixLinkImperative,
  'upright-state-symbols-in-stems': uprightStateSymbolsInStems,
  'upright-state-symbols-in-body': uprightStateSymbolsInBody,
  'markup-in-description': markupInDescription,
  'repeated-sentence-in-stem': repeatedSentenceInStem,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured November 29,
 * 2026 on the whole book, every hit a true violation, swept the same day
 * after the 12.7–13.2 blind solve: appendix-link-imperative 1 (9.5),
 * upright-state-symbols-in-stems 5 items (4.2 four self-checks, 6.5 one
 * multiple choice), upright-state-symbols-in-body 5 (Appendix G's table);
 * the other two silent.
 */
export const CH13_LINTS_ON = Object.freeze(['appendix-link-imperative', 'upright-state-symbols-in-stems', 'upright-state-symbols-in-body', 'markup-in-description', 'repeated-sentence-in-stem']);
