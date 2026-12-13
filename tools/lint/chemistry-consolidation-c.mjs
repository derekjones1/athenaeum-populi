/**
 * Chemistry lints the 18–21 block's consolidation built from the playbook's
 * "Graded items" (docs/subjects/chemistry.md). The same shape as
 * chemistry-ch21b.mjs: each is a function of one page's text, its items, and
 * its filename, returning `[{ index, message }]`. `CONSOLIDATION_C_LINTS`
 * names each; `CONSOLIDATION_C_LINTS_ON` lists the ones lints-leaks.mjs runs
 * on a Chemistry page.
 */

import { LIGANDS } from '../../assets/js/lib/text/check-chem.mjs';

/* ---------------------------------------------------------------------------
 * 1. A formula or equation key that holds a ligand's abbreviation the stem
 * does not print. "Formulas and equations", "A coordination formula is read
 * by the formula grader, with two limits": the stem of an item keyed with an
 * abbreviation prints it, since the feedback sends the learner to "the
 * abbreviation, as the question prints it". The abbreviations are the
 * grader's (`LIGANDS` in check-chem.mjs: en, ox, EDTA), read in the key and
 * in each `accept` member; a stem prints one when it holds the same letters
 * as a word of their own.
 */
// Built from the grader's own table, so an abbreviation added there (py) is
// read here with no second list to keep; each is read in its lowercase too,
// as the grader reads `edta`.
const LIGAND_NAMES = [...new Set(Object.keys(LIGANDS).flatMap((name) => [name, name.toLowerCase()]))];
const LIGAND_ABBREVIATION = new RegExp(`(?<![A-Za-z])(${LIGAND_NAMES.join('|')})(?![a-z])`, 'g');
const printsAbbreviation = (question, abbreviation) =>
  new RegExp(`(?<![A-Za-z])${abbreviation}(?![a-z])`, abbreviation.toLowerCase() === 'edta' ? 'i' : '').test(question);

export function ligandAbbreviationNotInStem(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'textin' || !/^(?:formula|equation)$/.test(String(item.params?.answerForm ?? ''))) continue;
    const keys = [item.params?.answer, ...String(item.params?.accept ?? '').split('|')].filter(Boolean).map(String);
    const question = String(item.params?.question ?? '');
    const missing = new Set();
    for (const key of keys) {
      // Only an abbreviation inside a complex's square brackets is one.
      for (const bracket of key.matchAll(/\[[^\]]*\]/g)) {
        for (const match of bracket[0].matchAll(LIGAND_ABBREVIATION)) {
          if (!printsAbbreviation(question, match[1])) missing.add(match[1]);
        }
      }
    }
    for (const abbreviation of missing) {
      hits.push({
        index: item.index,
        message: `textin: its key writes the ligand as "${abbreviation}" and the stem does not print "${abbreviation}" — the feedback sends the learner to "the abbreviation, as the question prints it", so the stem prints it ("Formulas and equations", "A coordination formula is read by the formula grader")`,
      });
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 2. A hybridization label typed with plain digits or a caret — `sp3`,
 * `sp3d2`, `sp^3`, `sp^{3}d` — anywhere on the page: running text, a
 * `selfcheck` answer, a `textin` question, a hint, a key, math. "Hybridization
 * labels", "A label is upright Unicode everywhere": `sp³d²`. A media `src`
 * (`CNX_Chem_08_02_sp3Geom`), a path, or a word the label is part of is not
 * a label. The italic letter (`*sp*³`) is chemistry-notation.mjs's.
 */
const DIGIT_LABEL = /(?<![A-Za-z0-9_/.\\-])sp(?:\^\{?[23]\}?|[23])(?:d(?:\^\{?2\}?|2)?)?(?![A-Za-z0-9_])/g;

export function hybridizationLabelDigits(text) {
  const hits = [];
  for (const match of String(text).matchAll(DIGIT_LABEL)) {
    hits.push({
      index: match.index,
      message: `"${match[0]}" is a hybridization label typed with digits — write it in upright Unicode superscripts (sp³, sp³d²), in running text, a selfcheck answer, a stem, and a key alike ("Hybridization labels", "A label is upright Unicode everywhere")`,
    });
  }
  return hits;
}

export const CONSOLIDATION_C_LINTS = Object.freeze({
  'ligand-abbreviation-not-in-stem': ligandAbbreviationNotInStem,
  'hybridization-label-digits': hybridizationLabelDigits,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 13,
 * 2026 on every Chemistry page: 0 hits each. A lint goes on by adding its
 * name to this list.
 */
export const CONSOLIDATION_C_LINTS_ON = Object.freeze(['ligand-abbreviation-not-in-stem', 'hybridization-label-digits']);
