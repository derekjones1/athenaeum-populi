import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { REPO, buildTrial, fragmentSentences, keysPrinted, parseArgs, run, UsageError, wordDiff } from './ruling-try.mjs';

// Real pages: chapter 14 of Chemistry, the two newest.
const CHAPTER = 'content/physical-sciences/chemistry/14-acid-base-equilibria';
const PAGE_1 = `${CHAPTER}/01-bronsted-lowry-acids-and-bases.md`;
const PAGE_2 = `${CHAPTER}/02-ph-and-poh.md`;
const CHECKOUT = path.join(REPO, 'sources/openstax/osbooks-chemistry-bundle/modules/m68804/index.cnxml');
const noSources = !existsSync(CHECKOUT) && 'the pinned Chemistry checkout is absent';

const scratch = mkdtempSync(path.join(tmpdir(), 'ruling-try-test-'));
test.after(() => rmSync(scratch, { recursive: true, force: true }));
let fragments = 0;
const fragment = (text) => {
  const file = path.join(scratch, `fragment-${fragments += 1}.md`);
  writeFileSync(file, text);
  return file;
};
const pageLines = (page) => readFileSync(path.join(REPO, page), 'utf8').split('\n');
/** The fill-in that starts at `line` of a page, as its text (it closes at a `>}}` line). */
function itemAt(page, line) {
  const lines = pageLines(page);
  const end = lines.findIndex((text, index) => index >= line - 1 && /^>\}\}\s*$/.test(text));
  return `${lines.slice(line - 1, end + 1).join('\n')}\n`;
}
/** The line a page's item opens at, found by a phrase of its question (no hard-coded lines). */
function lineOf(page, kind, phrase) {
  const lines = pageLines(page);
  for (let index = 0; index < lines.length; index += 1) {
    if (!new RegExp(`^\\{\\{<\\s*${kind}\\b`).test(lines[index])) continue;
    if (lines.slice(index, index + 3).join(' ').includes(phrase)) return index + 1;
  }
  throw new Error(`no ${kind} with ${phrase} on ${page}`);
}
const tryIt = (args) => run(args, { cwd: REPO });
const lastLine = (text) => text.trim().split('\n').at(-1);

test('a fragment equal to the item it replaces adds nothing', { skip: noSources }, () => {
  const line = lineOf(PAGE_2, 'fillin', 'lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number. Enter the hydronium');
  const { text, status } = tryIt(['--page', PAGE_2, '--fragment', fragment(itemAt(PAGE_2, line)), '--replace', String(line)]);
  assert.equal(status, 0, text);
  assert.match(text, /word diff, the replaced text against the fragment: no word differs\nkeys the added words print: 0 /);
  assert.match(text, /verify-section: 0 added, 0 removed/);
  assert.match(text, /source-keys gate \(m68804, DISCLOSED_DEVIATIONS read\): 0 failure\(s\) added, 0 removed/);
  assert.match(text, /fragment L1 fillin \(sig-figs:1 last-digit:0\): confirmed — paired with fs-/);
  assert.match(text, /source-coverage gate: 0 unit\(s\) no longer covered, 0 newly covered; 0 failure\(s\) added/);
  assert.match(text, /siblings \(fillin answerForm="sig-figs:1 last-digit:0"\): 1 on the page.*\n {2}L\d+: Enter the hydroxide ion concentration in mol\/L\./);
  assert.equal(lastLine(text), 'ruling:try — no new failure');
});

test('a fragment with a wrong key adds a keys-gate failure', { skip: noSources }, () => {
  const line = lineOf(PAGE_2, 'fillin', 'lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number. Enter the hydronium');
  const wrong = itemAt(PAGE_2, line).replace('answer="1\\times10^{-2}"', 'answer="1\\times10^{-3}"');
  assert.ok(wrong.includes('10^{-3}'));
  const { text, status } = tryIt(['--page', PAGE_2, '--fragment', fragment(wrong), '--replace', String(line)]);
  assert.equal(status, 1, text);
  assert.match(text, /verify-section: 0 added/);
  assert.match(text, /source-keys gate \(m68804, DISCLOSED_DEVIATIONS read\): 1 failure\(s\) added/);
  assert.match(text, /fragment L1 fillin \(sig-figs:1 last-digit:0\): FAILS: .*1 × 10\^\{−2\}.* — paired with fs-/);
  assert.equal(lastLine(text), 'ruling:try — 1 new failure(s)');
});

test('a fragment whose form a lint refuses adds that lint', { skip: noSources }, () => {
  const line = lineOf(PAGE_2, 'fillin', 'pure water at 60 °C. Enter the pH.');
  const refused = itemAt(PAGE_2, line).replace('decimal-places:4 last-digit:0', 'sig-figs:5 last-digit:0');
  const { text, status } = tryIt(['--page', PAGE_2, '--fragment', fragment(refused), '--replace', String(line)]);
  assert.equal(status, 1, text);
  assert.match(text, /verify-section: 1 added, 0 removed/);
  assert.match(text, /\+ fragment L1: fillin .*declare `decimal-places:<n> last-digit:<k>`, not `sig-figs:<n>`/);
  // The disclosed correction on that exercise still holds: DISCLOSED_DEVIATIONS is read.
  assert.match(text, /source-keys gate \(m68804, DISCLOSED_DEVIATIONS read\): 0 failure\(s\) added/);
  assert.match(text, /erratum \d+/);
});

test("a ruling that turns a group's only graded items into self-checks reports the practice floor", { skip: noSources }, () => {
  // 14.1's acid and base exercises are the group's twelve graded items
  // (equation fields since November 30, 2026; before, the base six alone).
  const first = lineOf(PAGE_1, 'textin', 'Brønsted-Lowry acid: H₃O⁺.');
  const last = lineOf(PAGE_1, 'textin', 'Brønsted-Lowry base: H₂PO₄⁻.');
  const selfcheck = (role, does) => (formula) => `{{< selfcheck question="Show by suitable net ionic equations that the following species can act as a Brønsted-Lowry ${role}: ${formula}." hint="Recall what a Brønsted-Lowry ${role} does." >}}
A good answer shows by a suitable net ionic equation, balanced in atoms and in charge, that ${formula} can act as a Brønsted-Lowry ${role}, ${does}.
===CHECKS===
balanced in atoms and in charge
${does}
{{< /selfcheck >}}`;
  const selfchecks = [
    ...['H₃O⁺', 'HCl', 'NH₃', 'CH₃CO₂H', 'NH₄⁺', 'HSO₄⁻'].map(selfcheck('acid', 'giving up a proton')),
    ...['H₂O', 'OH⁻', 'NH₃', 'CN⁻', 'S²⁻', 'H₂PO₄⁻'].map(selfcheck('base', 'accepting a proton')),
  ].join('\n\n');
  const { text, status } = tryIt(['--page', PAGE_1, '--fragment', fragment(`${selfchecks}\n`), '--replace', `${first}-${last}`]);
  assert.equal(status, 1, text);
  assert.match(text, /replacing (?:textin L\d+, ){11}textin L\d+$/m);
  assert.match(text, /\+ L\d+: Practice group `### Write equations for acid and base ionization reactions` has no auto-graded exercise/);
  assert.match(text, /source-keys gate \(m68803, DISCLOSED_DEVIATIONS read\): 12 failure\(s\) added/);
  assert.match(text, /siblings \(selfcheck\): \d+ on the page/);
  assert.ok(text.split('\n').length <= 52, `${text.split('\n').length} lines`);
});

test('before the page exists, the fragment is judged against the module', { skip: noSources }, () => {
  const line = lineOf(PAGE_2, 'fillin', 'lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number. Enter the hydronium');
  const item = itemAt(PAGE_2, line);
  const right = tryIt(['--module', 'm68804', '--book', 'physical-sciences/chemistry', '--fragment', fragment(item)]);
  assert.match(right.text, /^ruling:try m68804 /);
  assert.match(right.text, /source-keys gate \(m68804, DISCLOSED_DEVIATIONS read; register and stale entries not judged without the page\): 0 failure\(s\)/);
  assert.match(right.text, /fragment L1 fillin \(sig-figs:1 last-digit:0\): confirmed — paired with (fs-\S+)/);
  assert.match(right.text, /source-coverage: the whole module cannot be judged from a fragment; it covers 0 unit\(s\), and 1 in part/);
  const wrong = tryIt(['--module', 'm68804', '--book', 'physical-sciences/chemistry', '--fragment', fragment(item.replace('10^{-2}"', '10^{-3}"'))]);
  assert.equal(wrong.status, 1);
  assert.match(wrong.text, /source-keys gate .*: 1 failure\(s\)/);
  assert.match(wrong.text, /fragment L1 fillin \(sig-figs:1 last-digit:0\): FAILS: /);
});

test('a key filed in DISCLOSED_DEVIATIONS carries the value it corrects, against the module too', { skip: !existsSync(path.join(REPO, 'sources/openstax/osbooks-university-physics-bundle/modules/m58279/index.cnxml')) && 'the pinned Physics checkout is absent' }, () => {
  // Physics 1's printed 2.61(a): the page keys −12 for a component the source prints as 12.278 (erratum 5465).
  const page = readFileSync(path.join(REPO, 'content/physical-sciences/physics-1/02-vectors/03-algebra-of-vectors.md'), 'utf8');
  const items = [...page.matchAll(/^\{\{< fillin\n[\s\S]*?\n>\}\}$/gm)].map(([item]) => item).filter((item) => item.includes('air traffic controller'));
  const { text } = tryIt(['--module', 'm58279', '--book', 'physical-sciences/physics-1', '--fragment', fragment(items.join('\n\n'))]);
  assert.match(text, /keys against the source on purpose \(erratum 5465\)/);
  assert.match(text, /fs-id1167132465129\(a\) rendered/);
  assert.doesNotMatch(text, /in part:/);
});

test('a run leaves the working tree byte-for-byte unchanged', { skip: noSources }, () => {
  const watched = [
    ...readdirSync(path.join(REPO, CHAPTER)).map((name) => `${CHAPTER}/${name}`),
    'data/verification/source-print-differences.json', 'package.json',
  ];
  const hash = () => watched.map((file) => createHash('sha256').update(readFileSync(path.join(REPO, file))).digest('hex')).join(' ');
  const listing = () => readdirSync(path.join(REPO, CHAPTER)).join(' ');
  const before = [hash(), listing()];
  const line = lineOf(PAGE_2, 'fillin', 'pure water at 60 °C. Enter the pH.');
  tryIt(['--page', PAGE_2, '--fragment', fragment(itemAt(PAGE_2, line)), '--replace', String(line)]);
  tryIt(['--page', PAGE_2, '--fragment', fragment(itemAt(PAGE_2, line))]);
  tryIt(['--page', PAGE_2, '--fragment', fragment(itemAt(PAGE_2, line)), '--after', String(line)]);
  assert.deepEqual([hash(), listing()], before);
});

test('the counts: a wording across the book, and the errata log or its absence', () => {
  const { text, status } = tryIt(['--book', 'physical-sciences/chemistry', '--wording', 'Enter the (hydronium|hydroxide) ion concentration', '--errata', 'zzzz-no-such-word']);
  assert.equal(status, 0, text);
  assert.match(text, /wording \/Enter the \(hydronium\|hydroxide\) ion concentration\/ across content\/physical-sciences\/chemistry: \d+ match\(es\), 2 form\(s\)/);
  assert.match(text, /errata "zzzz-no-such-word": (0 line\(s\) of docs\/openstax-errata\.md|no errata log here)/);
});

const PHYSICS_FILE = 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-a.md';
const NEIGHBORS = [
  '{{< fillin question="How fast is it?" answer="-5.33" accept="-5.3;;-16/3" hint="Draw it." >}}', '',
  '{{< fillin question="Find the acceleration." answer="\\frac{m_2}{m_1+m_2}g" >}}', '',
  '{{< textin question="Name the force." answer="friction" accept="friction force|kinetic friction" >}}', '',
  '{{< multiplechoice question="Is it so?" answer="yes" >}}\nyes\nno\n{{< /multiplechoice >}}', '',
  '{{< fillin question="How many are there?" answer="2" >}}', '', 'The cart is heavy.', '',
].join('\n');
/** The keys the fragment's added words print when it is put after the page's last line, as [key, part, sentence]. */
const printed = (fragmentText) => {
  const trial = buildTrial(NEIGHBORS, fragmentText, { after: String(NEIGHBORS.split('\n').length) });
  return keysPrinted(trial, NEIGHBORS, fragmentText, PHYSICS_FILE).map(({ key, part }) => [key, part]);
};

test('each key and accept member an added sentence prints is listed, numbers and expressions included (December 28, 2026)', () => {
  assert.deepEqual(printed('*Source note:* the source prints 5.33 m/s here.\n'), [['-5.33', 'Source note']], 'a number by its value, its sign aside');
  assert.deepEqual(printed('It moves at 5.3 m/s.\n'), [['-5.3', 'text']], 'an accept member');
  assert.deepEqual(printed('The source has $a = \\frac{m_2g}{m_1 + m_2}$ there.\n'), [['\\frac{m_2}{m_1+m_2}g', 'text']], 'an expression in another writing');
  assert.deepEqual(printed('Kinetic friction acts on it.\n').map(([key]) => key), ['friction', 'kinetic friction']);
  // Not listed: a bare 0 to 4, "yes", "no"; another number; a section's number; a link's address; a sentence the page has.
  assert.deepEqual(printed('*Source note:* yes, 2 of them, no more: 5.35 and 15.33, in [Section 5.33](/a/5.33/).\n\nThe cart is heavy.\n'), []);
});

test('an item of the fragment is read against its own key in its stem and its hint, never in its display', () => {
  const own = (question, hint) => printed(`{{< fillin question="${question}" answer="7.50" answerDisplay="$7.50\\ \\text{m}$" hint="${hint}" >}}\n`);
  assert.deepEqual(own('How far?', 'Draw it.'), []);
  assert.deepEqual(own('It goes 7.5 m. How far?', 'It is 7.50 m.'), [['7.50', 'stem'], ['7.50', 'hint']]);
  // A neighbor's key in that display is listed: it is on the page once the item is answered.
  assert.deepEqual(printed('{{< fillin question="How far?" answer="8" answerDisplay="$1.5(5.33) = 8$" >}}\n'), [['-5.33', 'display']]);
  const parts = fragmentSentences('{{< selfcheck question="Why? Say." >}}\nIt is so.\n===CHECKS===\nit is so\n{{< /selfcheck >}}\n\n{{< mediafigure src="a/b" alt="A cart." caption="The cart." >}}\n\n*Source note:* one. Two.\n');
  assert.deepEqual(parts.map(({ line, part, sentence }) => [line, part, sentence]), [
    [1, 'stem', 'Why?'], [1, 'stem', 'Say.'], [1, 'model answer', 'It is so.'], [1, 'model answer', 'it is so'],
    [7, 'caption', 'The cart.'], [7, 'alt', 'A cart.'], [9, 'Source note', '*Source note:* one.'], [9, 'Source note', 'Two.'],
  ]);
});

test('the word diff names what differs between two texts, and nothing else', () => {
  assert.deepEqual(wordDiff('a b  c\nd', 'a b c d\n'), [], 'white space is no word');
  assert.deepEqual(wordDiff('The block of mass 5 kg slides down the ramp.', 'The block of mass 6 kg slides the ramp. Stop.'),
    ['… block of mass [-5-] {+6+} kg slides down …', '… 5 kg slides [-down-] the ramp.', '… down the ramp. {+Stop.+}']);
  assert.equal(wordDiff('How far does it go?', 'Name the force that acts on the cart.'), null, 'another item altogether');
  assert.deepEqual(wordDiff('', 'new text'), ['{+new text+}']);
});

test('--replace prints the word diff, and the keys the ruling gives away, on a real page', { skip: noSources }, () => {
  const line = lineOf(PAGE_2, 'fillin', '0.21 *M* NaOH. Enter the pOH.');
  const item = itemAt(PAGE_2, line);
  const { text } = tryIt(['--page', PAGE_2, '--fragment', fragment(`${item.replace('Enter the pOH.', 'Type the pOH.')}\n*Source note:* the source prints a pOH of 0.68.\n`), '--replace', String(line)]);
  assert.match(text, /word diff, the replaced text against the fragment: 2 change\(s\), each to be one the ruling names\n {2}… .*\[-Enter-\] \{\+Type\+\} the pOH.*\n {2}… .*\{\+\*Source note:\* the source prints a pOH of 0\.68\.\+\}\n/);
  assert.match(text, /keys the added words print: [1-9]\d* .*\n(?: {2}.*\n)*? {2}fragment L1 fillin "0\.68" — in the Source note at fragment L\d+: /);
});

test('usage errors exit 2', () => {
  assert.equal(tryIt([]).status, 2);
  assert.equal(tryIt(['--page', PAGE_2]).status, 2);
  assert.equal(tryIt(['--page', PAGE_2, '--module', 'm68804', '--fragment', 'x.md']).status, 2);
  assert.equal(tryIt(['--page', PAGE_2, '--fragment', fragment('x\n'), '--replace', '3']).status, 2);
  assert.throws(() => parseArgs(['--bogus', '1']), UsageError);
});

test('buildTrial maps each trial line back to the page or the fragment', () => {
  const page = 'a\n{{< fillin\n  answer="1"\n>}}\n\nb\n';
  const trial = buildTrial(page, 'X\nY\n', { replace: ['2'] });
  assert.equal(trial.text, 'a\nX\nY\n\nb\n');
  assert.deepEqual(trial.origin.map((place) => `${place.from[0]}${place.line}`), ['p1', 'f1', 'f2', 'p5', 'p6', 'p7']);
});

test('a ruled form is read beside the page\'s items of its kind, not only of its exact counts', () => {
  // 14.2 keys its pH and pOH fields at decimal-places:2, :3 and :4; a ruling
  // that keys one at a count the page has nowhere else still shows them.
  const line = lineOf(PAGE_2, 'fillin', '0.21 *M* NaOH. Enter the pOH.');
  const item = itemAt(PAGE_2, line).replace('decimal-places:2 last-digit:0', 'decimal-places:5 last-digit:0').replace('answer="0.68"', 'answer="0.67778"').replace('$0.68$', '$0.67778$');
  const { text } = tryIt(['--page', PAGE_2, '--fragment', fragment(item), '--replace', String(line)]);
  assert.match(text, /siblings \(fillin answerForm="decimal-places:5 last-digit:0"\): 0 on the page \(and \d+ more of the kind decimal-places:<n> last-digit:<n>/);
  assert.match(text, /\n {2}L\d+ \[decimal-places:\d last-digit:\d\]: Enter the pO?H\./);
});
