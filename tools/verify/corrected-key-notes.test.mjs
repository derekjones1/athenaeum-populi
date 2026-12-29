import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DECISIONS, correctedKeyFaults, correctedKeyLine, lineUnder, typoFault } from './corrected-key-notes.mjs';
import { DISCLOSED_DEVIATIONS, checkCorpus, gateState, isLifeSciencesPage, judgeSectionPage } from './verify-source-keys.mjs';
import { bundleSourceDirectory, itemPages, loadSourceLock } from '../lib/openstax-source.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PAGE = 'content/life-health-sciences/biology/34-animal-nutrition-and-the-digestive-system/01-digestive-systems.md';
const STEM = 'Which of the following animals is a ruminant that has a stomach of four chambers?';
const CNXML = `<document xmlns="http://cnx.rice.edu/cnxml"><content><exercise id="e1"><problem><para>${STEM}</para><list><item>pig</item><item>rabbit</item><item>human</item><item>horse</item></list></problem><solution><para>D</para></solution></exercise></content></document>`;
const NOTE = '*Source note:* The source keys the question above to "horse," an option this page does not print; the page keys a different option.';
const page = (answer, options, under) => `## Practice\n\n{{< multiplechoice question="${STEM}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n\n${under}\n`;
const CAMEL = page('camel', ['pig', 'rabbit', 'human', 'camel'], NOTE);
const entry = (own = {}) => ({ page: PAGE, exercise: 'e1', kind: 'key', erratum: 244, reason: 'the section excludes the horse', ...own });
const decision = (own = {}) => ({ localPath: PAGE, errataEntry: 244, sourceElementIds: ['e1'], ...own });
/** The faults the gate's own reading of one page gives. */
function faults(markdown, deviation, decisions, localPath = PAGE) {
  const state = gateState(repositoryRoot, [deviation]);
  judgeSectionPage(state, { localPath, moduleId: 'm1', book: 'biology', bundle: 'biology-bundle' }, markdown, CNXML);
  assert.deepEqual(state.failures, [], 'the entry excuses the item');
  return correctedKeyFaults(state.corrected, decisions).failures.map((failure) => `${failure.line} ${failure.detail}`);
}

test('a corrected key has a Source note directly under its item, and a decisions entry', () => {
  assert.deepEqual(faults(CAMEL, entry(), [decision()]), []);
  const unnoted = faults(page('camel', ['pig', 'rabbit', 'human', 'camel'], `A paragraph.\n\n${NOTE}`), entry(), [decision()]);
  assert.equal(unnoted.length, 1);
  assert.match(unnoted[0], /^3 e1 \(erratum 244\): .*no `\*Source note:\*` stands directly under the item \(found "A paragraph\."\)/);
  const undecided = faults(CAMEL, entry(), [decision({ localPath: 'content/another.md' }), decision({ errataEntry: 1, sourceElementIds: ['e2'] })]);
  assert.equal(undecided.length, 1);
  assert.match(undecided[0], /no entry under `sourceDefectDecisions`/);
  assert.deepEqual(faults(CAMEL, entry(), [decision({ sourceElementIds: [] })]), [], 'by its erratum');
  assert.deepEqual(faults(CAMEL, entry(), [decision({ errataEntry: 9 })]), [], 'or by its exercise');
});

test('a one-word typo is exempt only by its flag, and the flag is proved against the source', () => {
  const HORSES = page('horses', ['pig', 'rabbit', 'human', 'horses'], 'A paragraph.');
  assert.deepEqual(faults(HORSES, entry({ typo: true }), []), []);
  assert.equal(faults(HORSES, entry(), []).length, 2, 'unflagged, it owes both');
  assert.match(faults(CAMEL, entry({ typo: true }), [decision()])[0], /"camel" is another word than the source's "horse"/, 'a corrected claim of one word (34.1)');
  assert.match(faults(page('human', ['pig', 'rabbit', 'human', 'horse'], NOTE), entry({ typo: true }), [decision()])[0], /the page keys option 3 and the source option 4/);
  const source = { keyed: 0, options: ['Trypanosoma brucei rhodanese', 'x'] };
  const keyed = (answer) => typoFault({ answer, options: [answer, 'x'] }, source);
  assert.equal(keyed('Trypanosoma brucei rhodesiense'), null);
  assert.equal(keyed('Trypanosoma brucei, rhodesiense.'), null, 'punctuation aside');
  assert.match(keyed('Trypanosoma bruceii rhodesiense'), /in 2 words/);
  assert.match(keyed('Trypanosoma brucei'), /its number of words/);
  assert.match(keyed('Trypanosoma, brucei rhodanese'), /in 0 words/);
});

test('only a life-sciences page is read, and the line under an item is its own', () => {
  assert.deepEqual(faults(CAMEL.replace(NOTE, ''), entry({ page: 'content/math/prealgebra/a.md' }), [], 'content/math/prealgebra/a.md'), []);
  assert.equal(lineUnder(CAMEL, { type: 'multiplechoice', line: 3 }), NOTE);
  assert.equal(lineUnder('{{< multiplechoice >}}\na\n{{< /multiplechoice >}}', { type: 'multiplechoice', line: 1 }), '');
  assert.equal(correctedKeyLine({ noted: 0, typos: 0 }), null);
  assert.match(correctedKeyLine({ noted: 36, typos: 5 }), /41 corrected key\(s\) .*: 36 held .*, 5 one-word typo/);
  for (const flagged of DISCLOSED_DEVIATIONS.filter((one) => one.typo !== undefined)) {
    assert.ok(flagged.typo === true && flagged.kind === 'key' && isLifeSciencesPage(flagged.page), `${flagged.exercise}: \`typo\` is read on a life-sciences key entry only`);
  }
});

/* ---- the shelf, where its sources are checked out ------------------------- */

const lock = loadSourceLock(repositoryRoot);
const owed = DISCLOSED_DEVIATIONS.filter((one) => one.kind === 'key' && isLifeSciencesPage(one.page));
const sections = itemPages(JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8')));
const absent = [...new Set(sections.filter((section) => owed.some((one) => one.page === section.localPath)).map((section) => section.bundle))]
  .filter((bundle) => !existsSync(bundleSourceDirectory(repositoryRoot, lock, bundle)));

test('every corrected key of the shelf is read by the gate, and the gate itself reports what one lacks', {
  skip: absent.length > 0 && !process.env.ATHENAEUM_REQUIRE_SOURCES && `run npm run source:fetch first (not checked out: ${absent.join(', ')})`,
}, () => {
  const { failures, correctedKeys } = checkCorpus(repositoryRoot, { contentRoot: 'content/life-health-sciences' });
  assert.deepEqual(failures, []);
  assert.equal(correctedKeys.noted + correctedKeys.typos, owed.length);
  assert.equal(correctedKeys.typos, owed.filter((one) => one.typo).length);
  assert.ok(owed.length >= 41, `the entries are read (${owed.length})`);
  const horse = owed.find((one) => one.erratum === 244);
  const flagged = checkCorpus(repositoryRoot, { contentRoot: horse.page, deviations: DISCLOSED_DEVIATIONS.map((one) => (one === horse ? { ...one, typo: true } : one)) });
  assert.match(flagged.failures.map((failure) => failure.detail).join('\n'), /"camel" is another word than the source's "horse"/, 'the gate lists it');
  // 21.2's "microphages" is a typo that has its note and its entry all the same: it passes flagged or not.
  const macrophages = owed.find((one) => one.erratum === 2528);
  assert.equal(macrophages.typo, undefined);
  assert.deepEqual(checkCorpus(repositoryRoot, { contentRoot: macrophages.page, deviations: DISCLOSED_DEVIATIONS.map((one) => (one === macrophages ? { ...one, typo: true } : one)) }).failures, []);
  assert.ok(JSON.parse(readFileSync(path.join(repositoryRoot, DECISIONS), 'utf8')).sourceDefectDecisions.length > 1000, 'the decisions are where the gate reads them');
});
