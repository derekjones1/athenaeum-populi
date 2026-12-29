/**
 * Six forms a Physics page is held to. Five were proposed at the end of block 2 and
 * written December 28, 2026 (docs/history/physics.md, "Lints proposed, not
 * written"). The sixth of that list, a bare `(KE)`, is `twoLetterEnergyHits`
 * in physics-ch09.mjs; the seventh, which lists and refuses nothing, is
 * physics-sign-claims.mjs. The other proposals are physics-forms.mjs. The
 * last below was written December 29, 2026.
 *
 *   frictionSubscriptHits  an italic k or s, or a capital, as the subscript of
 *                          μ or of a friction force f, in any math the page
 *                          shows. Not read: an `answer` or `accept`, which is
 *                          typed; a Source note or the footer, which may quote
 *                          the source; f on a page that never says "friction"
 *                          (the frequency of a source is f with an s too)
 *   lawArticleHits         a hint with "conservation of" and no "the". Not
 *                          read: a section's title ("Conservation of Energy")
 *   functionValueHits      `$x$(1.0 s)`: one letter in math, and its argument,
 *                          one number, outside. Not read: a point (a comma),
 *                          a value set off by a space ("$g$ (9.80 m/s²)")
 *   picturePronounHits     "he", "her" … of a person in an alt or a longdesc.
 *                          "He" is read only at the head of a sentence, since
 *                          it is helium's symbol elsewhere; "they" is not read
 *   footerSourceNameHits   "Physics 1" in the attribution's words, where the
 *                          source has its own name. A link's address is not
 *                          read, nor anything after `Changes:`
 *   selfcheckGreekHits     a Greek letter outside math in a self-check's
 *                          question or model answer (physics-inherited.md,
 *                          "Notation"). What is no letter of math is
 *                          `greekLettersOutsideMath`'s to say, as in a choice
 *                          or a fill-in: "γ-ray", "5 Ω", "μm". Not read: a
 *                          rubric clause, which takes the letter itself, the
 *                          hint, and the tag of a shortcode inside the model
 *                          answer (a figure's alt and longdesc)
 *
 * Measured the same day on Physics 1's 78 pages: picturePronounHits 21, all
 * true, in 18 figures; the other four 0. selfcheckGreekHits, December 29: 0.
 * They read Physics alone.
 */
import { mathSpans, SHORTCODE_PARAMS, shortcodeParamSpans, shortcodes } from '../lib/content.mjs';
import { greekLettersOutsideMath } from './chemistry-notation.mjs';

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const blank = (value) => value.replace(/[^\n]/g, ' ');

/* ---- friction's subscript ------------------------------------------------------ */

/** μ or f, then a subscript: an italic k or s in either case, or an upright capital; "k, 1" and "s1" too, a longer word not. */
const FRICTION = /(\\mu|(?<![A-Za-z\\])f)\}*\s*_\s*(?:\{\s*(?:\\(?:text|mathrm)\s*\{\s*[KS](?![A-Za-z])[^{}]*\}|[kKsS](?![A-Za-z]))[^{}]*\}|\\(?:text|mathrm)\s*\{\s*[KS](?![A-Za-z])[^{}]*\}|[kKsS])/g;
export function frictionSubscriptHits(text) {
  const src = String(text)
    .replace(/\b(?:answer|accept)="(?:[^"\\]|\\.)*"/g, blank)
    .replace(/^\*Source note:\*.*$/gm, blank)
    .replace(/<small>[\s\S]*?<\/small>/g, blank);
  const friction = /friction/i.test(src);
  return mathSpans(src, { maskCode: true }).flatMap(({ tex, index }) => [...tex.matchAll(FRICTION)]
    .filter(([, letter]) => letter !== 'f' || friction)
    .map((m) => {
      const kind = /[sS]/.test(m[0].slice(m[0].indexOf('_')).replace(/\\[A-Za-z]+/g, '')) ? 's' : 'k';
      return { index: index + m.index, message: `$${squash(m[0])}$ — friction's subscript is upright and lower case, also where the source prints it italic or as a capital: \`${m[1]}_\\text{${kind}}\`, and the footer says so` };
    }));
}

/* ---- a hint that names a conservation law ---------------------------------------- */

export function lawArticleHits(items) {
  return items.flatMap((item) => {
    const hint = squash(item.params?.hint);
    return [...hint.matchAll(/\b[Cc]onservation of (?![A-Z])/g)]
      .filter((m) => !/\bthe (?:(?:laws?|principles?) of )?$/i.test(hint.slice(0, m.index)))
      .map((m) => ({ index: item.index, message: `${item.kind}: the hint names a conservation law without its article, "${hint.slice(Math.max(0, m.index - 20), m.index + 35)}" — "Write the conservation of momentum for …"` }));
  });
}

/* ---- a function's value ------------------------------------------------------------ */

const ONE_LETTER = /^\s*(?:[A-Za-z]|\\(?:alpha|beta|gamma|delta|theta|phi|varphi|psi|omega|Omega|Phi|tau|rho|lambda|mu)|\\vec\s*\{\s*(?:\\mathbf\s*\{\s*[A-Za-z]\s*\}|[A-Za-z])\s*\})\s*(?:_\s*(?:[A-Za-z0-9]|\\(?:text|mathrm)\s*\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})\s*)?$/;
/** "(1.0 s)", "($1.0$ s)", "(−2)": one number, and what is left of it holds no comma followed by a space, so no second one. */
const ONE_NUMBER = /^\(\s*\$?\s*[−+-]?\s*\d(?:[\d.]|,(?=\d{3})|\{,\}(?=\d{3}))*(?:[^,;()\n]{0,40})\)/;
export function functionValueHits(text) {
  const src = String(text);
  return mathSpans(src, { maskCode: true }).flatMap(({ tex, display, index, length }) => {
    if (display || !ONE_LETTER.test(tex)) return [];
    const argument = ONE_NUMBER.exec(src.slice(index + length, index + length + 80));
    if (!argument) return [];
    return [{ index, message: `"$${tex}$${argument[0]}" leaves the argument of a function outside the math — the whole value is math: \`$x(1.0\\ \\text{s})$\`` }];
  });
}

/* ---- a person in a picture ---------------------------------------------------------- */

/** "He" stands for helium but at the head of a sentence: the start, after a full stop, after "(a)" or a colon. */
const PRONOUN = /\b(?:he|[Ss]he|[Hh]is|[Hh]ers?|[Hh]im|himself|[Hh]erself)\b|(?:^|[.?!:]["”’)]*\s+|\([a-f]\)\s+)He(?=\s+[a-z])/g;
export function picturePronounHits(text) {
  return [...shortcodes(String(text), 'mediafigure')].flatMap((figure) => ['alt', 'longdesc'].flatMap((param) => {
    const said = squash(figure.params[param]);
    const found = [...said.matchAll(PRONOUN)];
    if (!found.length) return [];
    const words = [...new Set(found.map(([word]) => /[A-Za-z]+$/.exec(word)[0]))];
    const { index } = found[0];
    return [{ index: figure.openIndex ?? figure.index, message: `the ${param} calls a person in the picture "${words.join('", "')}" ("…${said.slice(Math.max(0, index - 30), index + 40)}…") — a person takes no pronoun: "the climber", "the rear foot", "with arms stretched out"` }];
  }));
}

/* ---- the source's own name ------------------------------------------------------------ */

export function footerSourceNameHits(text) {
  return [...String(text).matchAll(/<small>([\s\S]*?)<\/small>/g)].flatMap((footer) => {
    const attribution = footer[1].split('Changes:')[0].replace(/\]\([^)\s]*\)/g, blank);
    const said = /\bPhysics\s+1\b(?!\.\d)/.exec(attribution);
    return said ? [{ index: footer.index + '<small>'.length + said.index, message: 'the attribution calls the source "Physics 1", which is this library\'s name for the book — the source keeps its own name, "University Physics Volume 1"' }] : [];
  });
}

/* ---- a Greek letter in a self-check ------------------------------------------------------ */

export function selfcheckGreekHits(text) {
  const src = String(text).replace(/<!--[\s\S]*?-->|```[\s\S]*?```|`[^`\n]*`/g, blank);
  // The model answer is read with the tags of the shortcodes it holds blanked.
  let untagged = src;
  for (const name of Object.keys(SHORTCODE_PARAMS)) {
    for (const { open, openIndex } of shortcodes(src, name)) untagged = untagged.slice(0, openIndex) + blank(open) + untagged.slice(openIndex + open.length);
  }
  return [...shortcodes(src, 'selfcheck')].flatMap(({ open, openIndex, end }) => {
    const { question, hint } = shortcodeParamSpans(open);
    const from = openIndex + open.length;
    const model = untagged.slice(from, end ?? from).split(/^[ \t]*===CHECKS===/m)[0];
    return [['question', question?.raw ?? '', openIndex + (question?.index ?? 0)], ['hint', hint?.raw ?? '', openIndex + (hint?.index ?? 0)], ['model answer', model, from]]
      .flatMap(([part, said, at]) => greekLettersOutsideMath(said, { physics: true })
        .map((hit) => ({ index: at + hit.index, message: `selfcheck: "${hit.written}": the Greek letter ${hit.letter} stands outside math in the ${part} — set it as math, \`${hit.tex}\`; only a rubric clause under ===CHECKS===, an alt, and a longdesc take the letter itself` })));
  });
}

export function physicsFormsBHits(text, items) {
  return [...frictionSubscriptHits(text), ...lawArticleHits(items), ...functionValueHits(text), ...picturePronounHits(text), ...footerSourceNameHits(text), ...selfcheckGreekHits(text)];
}
