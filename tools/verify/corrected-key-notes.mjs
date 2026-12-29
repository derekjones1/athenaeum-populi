/**
 * Every corrected key of a life-sciences section page has its Source note
 * under the item and its entry in data/openstax/reconciliation-decisions.json.
 *
 * The rule is docs/subjects/life-sciences.md, "A source key that the module's
 * own text contradicts". On December 29, 2026, 41 `key` entries of
 * DISCLOSED_DEVIATIONS stood on the shelf's section pages; before that day's
 * page work 23 of their items had no note and 25 no decision, and nothing had
 * said so.
 *
 * The source-keys gate runs this (`checkCorpus`, verify-source-keys.mjs), so
 * the item an entry corrects is the item the gate itself read as the entry's
 * exercise and found keyed otherwise (`state.corrected`), never one matched
 * by its first words. For each:
 * (a) the first line that is not blank after the item's closing shortcode
 *     begins `*Source note:*`;
 * (b) `sourceDefectDecisions` holds an entry for the page with the entry's
 *     erratum, or with the exercise among its `sourceElementIds`.
 *
 * A one-word typo takes neither (docs/authoring-playbook.md, "A one-word
 * typo"). Its entry carries `typo: true`, and the flag is proved against the
 * pinned CNXML: the page's keyed option stands at the place the source keys,
 * and differs from the source's option there in one word, punctuation and
 * capitals aside, that is a respelling of the source's (no more than half its
 * letters changed). 34.1's "horse" replaced by "camel" is one word too, and a
 * corrected claim: flagged, it fails. Which misspelling is a claim ("ileum"
 * for "ilium") is not something the letters say, so a flag is still a
 * reader's word that the source meant the page's.
 */
import { shortcodes } from '../lib/content.mjs';
// (A cycle, as source-readings.mjs has: each uses the other inside functions only.)
import { editDistance } from './verify-source-keys.mjs';

export const NOTE_OPENING = '*Source note:*';
export const DECISIONS = 'data/openstax/reconciliation-decisions.json';

const wordsOf = (text) => String(text ?? '').toLowerCase().split(/\s+/).map((word) => word.replace(/[^\p{L}\p{N}]/gu, '')).filter(Boolean);

/** Why the item's key is no one-word typo of the source's keyed option, or null when it is one. */
export function typoFault(item, exercise) {
  const options = item.options ?? [];
  const at = options.indexOf(item.answer);
  if (exercise.keyed === null || exercise.keyed === undefined || at === -1) return 'the source or the page keys no option by its place';
  if (at !== exercise.keyed) return `the page keys option ${at + 1} and the source option ${exercise.keyed + 1}`;
  const [page, source] = [wordsOf(item.answer), wordsOf(exercise.options[at])];
  const changed = page.length === source.length ? page.flatMap((word, index) => (word === source[index] ? [] : [[source[index], word]])) : null;
  if (changed?.length !== 1) return `${JSON.stringify(item.answer)} differs from the source's ${JSON.stringify(exercise.options[at])} in ${changed ? `${changed.length} words` : 'its number of words'}`;
  const [[was, is]] = changed;
  if (editDistance(was, is) > Math.max(was.length, is.length) / 2) return `${JSON.stringify(is)} is another word than the source's ${JSON.stringify(was)}, not its spelling`;
  return null;
}

/** The first line that is not blank after the `type` item that opens on `line` of `markdown`. */
export function lineUnder(markdown, { type, line }) {
  const item = [...shortcodes(markdown, type)].find((one) => markdown.slice(0, one.index).split('\n').length === line);
  return item ? /^\s*([^\n]*)/.exec(markdown.slice(item.end))[1] : '';
}

/**
 * What each corrected key lacks. `corrected`: `[{ deviation, item, exercise,
 * under }]`, one per item keyed against the source under an entry, `under` the
 * line `lineUnder` gives. Returns `{ failures, noted, typos }`: failures as
 * the gate lists them, and the entries of each class.
 */
export function correctedKeyFaults(corrected, decisions) {
  const failures = [];
  const [noted, typos] = [new Set(), new Set()];
  for (const { deviation, item, exercise, under } of corrected) {
    const { page, erratum } = deviation;
    const fail = (detail) => failures.push({ page, line: item.line, detail: `${deviation.exercise} (erratum ${erratum}): ${detail}` });
    if (deviation.typo) {
      typos.add(deviation);
      const fault = typoFault(item, exercise);
      if (fault) fail(`its DISCLOSED_DEVIATIONS entry says \`typo\`, and ${fault} — a one-word typo of the option the source keys is the only key corrected with no note and no decision; take the flag off and write both`);
      continue;
    }
    noted.add(deviation);
    if (!under.startsWith(NOTE_OPENING)) fail(`the page keys another option than the source, and no \`${NOTE_OPENING}\` stands directly under the item (found ${JSON.stringify(under.slice(0, 60))}) — say that the page keys a different option (docs/subjects/life-sciences.md, "Multiple choice"); or, where the page only respells one word of the option the source keys, set \`typo: true\` on the entry and write neither`);
    if (!decisions.some((entry) => entry.localPath === page && (entry.errataEntry === erratum || (entry.sourceElementIds ?? []).includes(deviation.exercise)))) {
      fail(`the corrected key has no entry under \`sourceDefectDecisions\` in ${DECISIONS} (by the page, and the erratum or the exercise)`);
    }
  }
  return { failures, noted: noted.size, typos: typos.size };
}

/** The line a run of the gate prints of them, or null where it read none. */
export const correctedKeyLine = ({ noted, typos }) => (noted + typos
  ? `  · ${noted + typos} corrected key(s) on life-sciences section pages: ${noted} held to a Source note under the item and a decisions entry, ${typos} one-word typo(s) held to the source's spelling`
  : null);
