// Chemistry 2e chapter 20, the second run's gate probe (Sections 20.3 and
// 20.4, December 10, 2026; docs/briefs/chemistry/run.md §1 step 6a), each
// finding a gate's own defect, read against the pinned CNXML:
//   - a word ADDED inside a carried sentence of a model answer (20.3's
//     printed 43, "a carbonyl group" where the source prints "a group") is a
//     change a `solution` deviation discloses, never invisible;
//   - a lettered answer under an unlettered stem, the letters a figure's
//     (20.3's Example 1 Check Your Learning): each choice is held to the
//     segment of the letter its question names;
//   - "the end carbons are …" and "all are … except the right-most two
//     carbons, which are …" (20.3's printed 47(b), (e)): each geometry field
//     held to the atoms its closing names;
//   - two stems that are one text but for the exercise of ANOTHER module each
//     points at (20.4's printed 61 and 63): each item paired with its own
//     unit by the reaction it restates, by both gates, and a hybridization
//     field closing "before/after the reaction" held to that side.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { figureLetterClause, judgeKeyedUnit, labelledValues, linkedModule, swappedWords } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { keyedUnits, unitFor } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !['m68846', 'm68848', 'm68849'].every((id) => existsSync(moduleFile(id)));
const xml = (id) => readFileSync(moduleFile(id), 'utf8');
const carbonyl = skip ? [] : keyedUnits(xml('m68848'));
const amines = skip ? [] : keyedUnits(xml('m68849'), { linked: linkedModule });
const textin = (question, answer) => ({ type: 'textin', question, answer, accept: '' });
const choice = (question, answer) => ({ type: 'multiplechoice', question, answer, options: ['oxidized', 'reduced'] });

test('a content word added inside a carried sentence is a change; one added at the end, or near no carried words, is not', () => {
  const source = 'A ketone contains a group bonded to two additional carbon atoms; thus, a minimum of three carbon atoms are needed.';
  assert.deepEqual(swappedWords('A ketone contains a carbonyl group bonded to two additional carbon atoms; thus, a minimum of three carbon atoms are needed.', source), [['', 'carbonyl']]);
  assert.deepEqual(swappedWords(source, source), []);
  assert.deepEqual(swappedWords(`${source} Indeed`, source), [], 'a word added at the end is no insertion inside the sentence');
  assert.deepEqual(swappedWords('A ketone contains the group', 'A ketone contains group'), [], 'a function word, and fewer than three carried words after it');
});

test('20.3\'s printed 43: the completed model answer carries its insertion for the deviation', { skip }, () => {
  const question = 'Explain why it is not possible to prepare a ketone that contains only two carbon atoms.';
  const said = 'A ketone contains a group bonded to two additional carbon atoms; thus, a minimum of three carbon atoms are needed.';
  const completed = judgeKeyedUnit({ type: 'selfcheck', question, model: said.replace('a group', 'a carbonyl group'), figures: [] }, carbonyl);
  assert.deepEqual([completed.exercise.id, completed.swaps], ['fs-idp71829088', [['', 'carbonyl']]]);
  assert.equal(judgeKeyedUnit({ type: 'selfcheck', question, model: said, figures: [] }, carbonyl).swaps, undefined);
});

test('20.3\'s Example 1 Check Your Learning: each choice is held to its molecule\'s letter in the figure', { skip }, () => {
  const ask = (letter) => `Indicate whether the marked carbon atom in molecule (${letter}) of the figure of three molecules above is oxidized or reduced relative to the marked carbon atom in ethanol, shown in the figure of ethanol above. There is no need to calculate oxidation states in this case; instead, just compare the types of atoms bonded to the marked carbon atoms.`;
  const keys = { a: 'reduced', b: 'oxidized', c: 'oxidized' };
  for (const [letter, key] of Object.entries(keys)) {
    assert.equal(judgeKeyedUnit(choice(ask(letter), key), carbonyl).status, 'confirmed', letter);
    assert.equal(judgeKeyedUnit(choice(ask(letter), key === 'reduced' ? 'oxidized' : 'reduced'), carbonyl).status, 'key-differs', letter);
  }
  const unit = carbonyl.find((entry) => entry.id === 'fs-idm15460912#check');
  assert.equal(figureLetterClause(unit, ask('b')), 'oxidized (one bond to hydrogen atom replaced by one bond to oxygen atom)');
  assert.equal(figureLetterClause(unit, 'Is the marked carbon atom oxidized or reduced?'), null, 'no letter named');
  assert.equal(figureLetterClause({ ...unit, label: 'a' }, ask('b')), null, 'a unit that is itself a part');
});

test('20.3\'s printed 47: each geometry field is held to the carbon atoms its closing names', { skip }, () => {
  assert.deepEqual(labelledValues('the end carbons are tetrahedral and the central carbon is trigonal planar').map((entry) => entry.label), ['end carbons', 'central carbon']);
  assert.deepEqual(labelledValues('all are tetrahedral except the right-most two carbons, which are trigonal planar'),
    [{ label: 'right most two carbons', value: 'trigonal planar' }, { label: 'other carbons', value: 'tetrahedral' }]);
  const lead = 'Write a condensed structural formula, such as CH₃CH₃, and describe the molecular geometry at each carbon atom:';
  const cases = [
    ['acetone. Enter the molecular geometry at the end carbon atoms.', 'tetrahedral', 'trigonal planar'],
    ['acetone. Enter the molecular geometry at the central carbon atom.', 'trigonal planar', 'tetrahedral'],
    ['3-methyl-1-hexene. Enter the molecular geometry at the two carbon atoms of the double bond.', 'trigonal planar', 'tetrahedral'],
    ['3-methyl-1-hexene. Enter the molecular geometry at the other carbon atoms.', 'tetrahedral', 'trigonal planar'],
    ['acetic acid. Enter the molecular geometry at the methyl carbon atom.', 'tetrahedral', 'trigonal planar'],
  ];
  for (const [part, right, wrong] of cases) {
    assert.equal(judgeKeyedUnit(textin(`${lead} ${part}`, right), carbonyl).status, 'confirmed', part);
    assert.equal(judgeKeyedUnit(textin(`${lead} ${part}`, wrong), carbonyl).status, 'key-differs', part);
  }
});

const restated61 = (reaction, side) => `Identify any carbon atoms that change hybridization and the change in hybridization during the following reaction: ${reaction}. Enter the hybridization of the carbon atoms that change, ${side} the reaction. Type any superscript as an ordinary number.`;

test('20.4\'s printed 61 and 63: one text but for the exercise each points at, each paired by the reaction it restates', { skip }, () => {
  const [sixtyOne, sixtyThree] = ['fs-idp39423488', 'fs-idp10362640'].map((id) => amines.find((unit) => unit.id === id));
  assert.deepEqual([sixtyOne.refersTo, sixtyOne.refersModule, sixtyThree.refersTo, sixtyThree.refersModule], ['fs-idp49893888', 'm68846', 'fs-idp40990752', 'm68848']);
  assert.equal(keyedUnits(xml('m68849')).find((unit) => unit.id === 'fs-idp39423488').refersTo, undefined, 'no reader, no reference');
  assert.equal(unitFor(restated61('2-butene reacts with chlorine', 'before'), amines).id, sixtyOne.id);
  assert.equal(unitFor(restated61('benzene burns in air', 'after'), amines).id, sixtyOne.id);
  assert.equal(unitFor(restated61('propionic acid is poured onto solid calcium carbonate', 'before'), amines).id, sixtyThree.id);
});

test('a hybridization field closing "before" or "after the reaction" is held to that side of its own reaction', { skip }, () => {
  const cases = [
    ['2-butene reacts with chlorine', 'before', 'sp²', 'sp³'],
    ['2-butene reacts with chlorine', 'after', 'sp³', 'sp²'],
    ['benzene burns in air', 'before', 'sp²', 'sp'],
    ['benzene burns in air', 'after', 'sp', 'sp²'],
    ['propionic acid is poured onto solid calcium carbonate', 'before', 'sp²', 'sp'],
    ['propionic acid is poured onto solid calcium carbonate', 'after', 'sp', 'sp²'],
  ];
  for (const [reaction, side, right, wrong] of cases) {
    assert.equal(judgeKeyedUnit(textin(restated61(reaction, side), right), amines).status, 'confirmed', `${reaction} ${side}`);
    assert.equal(judgeKeyedUnit(textin(restated61(reaction, side), wrong), amines).status, 'key-differs', `${reaction} ${side}`);
  }
});

test('the coverage gate pairs 61 and 63 each with the item that restates its reactions', { skip }, () => {
  const lead = 'Identify any carbon atoms that change hybridization and the change in hybridization during the following reactions:';
  const page = [
    '---', 'title: "t"', '---', '', '## Practice', '', '### t', '',
    `{{< selfcheck question="${lead} 1-butanol reacts with acetic acid, and propionic acid is poured onto solid calcium carbonate." hint="h" >}}`,
    'The carbon in CO₃²⁻, initially at sp², changes hybridization to sp in CO₂.', '===CHECKS===', 'changes hybridization to sp in CO₂', '{{< /selfcheck >}}', '',
    `{{< selfcheck question="${lead} 2-butene reacts with chlorine, and benzene burns in air." hint="h" >}}`,
    'CH₃CH=CHCH₃ (sp²) + Cl₂ ⟶ CH₃CH(Cl)CH(Cl)CH₃ (sp³); 2C₆H₆ (sp²) + 15O₂ ⟶ 12CO₂ (sp) + 6H₂O.', '===CHECKS===', 'CH₃CH=CHCH₃ (sp²)', '{{< /selfcheck >}}', '',
  ].join('\n');
  const rows = coverage(page, sourceExercises(xml('m68849')), { keyedOnly: true });
  const line = (id) => rows.find((row) => row.id === id)?.line;
  assert.ok(line('fs-idp10362640') < line('fs-idp39423488'), JSON.stringify(rows.filter((row) => row.line).map((row) => [row.id, row.line])));
});

test('20.4\'s printed 57: six fields held to the labels its answer image prints (IMAGE_LABELS), a wrong key refused', { skip }, async () => {
  const { IMAGE_LABELS } = await import('../lib/image-labels.mjs');
  for (const [id, entry] of Object.entries(IMAGE_LABELS)) {
    const unit = keyedUnits(xml(entry.module)).find((candidate) => candidate.id === id);
    assert.ok(unit, `${id} is a keyed unit of ${entry.module}`);
    assert.equal(unit.answer.trim(), '', `${id}'s answer is only an image — an entry on a unit with answer text is stale`);
    assert.ok(unit.answerMedia.some((file) => file.includes(entry.image)), `${id}'s answer image is ${entry.image}`);
  }
  const stem = 'Draw Lewis structures for pyridine and its conjugate acid, the pyridinium ion, C₅H₅NH⁺. What are the hybridizations, electron domain geometries, and molecular geometries about the nitrogen atoms in pyridine and in the pyridinium ion?';
  const field = (closing, answer, accept = '') => ({ type: 'textin', question: `${stem} ${closing}`, answer, accept });
  const superscript = ' Type any superscript as an ordinary number.';
  for (const species of ['pyridine', 'the pyridinium ion']) {
    const molecular = species === 'pyridine' ? ['bent', 'nonlinear', 'trigonal planar'] : ['trigonal planar', '', 'bent'];
    const cases = [
      [`Enter the hybridization of the nitrogen atom in ${species}.${superscript}`, 'sp²', '', 'sp³'],
      [`Enter the electron domain geometry about the nitrogen atom in ${species}.`, 'trigonal planar', '', 'tetrahedral'],
      [`Enter the molecular geometry about the nitrogen atom in ${species}.`, ...molecular],
    ];
    for (const [closing, right, accept, wrong] of cases) {
      const verdict = judgeKeyedUnit(field(closing, right, accept), amines);
      assert.deepEqual([verdict.exercise.id, verdict.status], ['fs-idm49015296', 'confirmed'], closing);
      // The gate's note names the record, not the alt, for these (20.4's checker, L5).
      assert.equal(verdict.labelled.record, 'IMAGE_LABELS', closing);
      assert.equal(judgeKeyedUnit(field(closing, wrong), amines).status, 'key-differs', `${closing} keyed ${wrong}`);
    }
  }
  assert.equal(judgeKeyedUnit(field('Enter the molecular geometry about the nitrogen atom in pyridine.', 'bent', 'linear'), amines).status, 'key-differs', 'an accept member the image does not print');
  assert.match(judgeKeyedUnit(field('Enter the bond angle about the nitrogen atom in pyridine.', 'bent'), amines).detail, /names no kind of label/);
});

test('20.4\'s printed 57: an accept member the image does not print is taken when the lint\'s shape table names it for the key\'s shape, and refused for another shape', { skip }, async () => {
  const { sameShape, SHAPES } = await import('../lib/shape-names.mjs');
  assert.ok(SHAPES.some((shape) => shape.forms.includes('angular') && shape.forms.includes('bent')), 'the one table gives angular for the bent shape');
  assert.equal(sameShape('bent', 'angular'), true);
  assert.equal(sameShape('bent', 'linear'), false);
  const stem = 'Draw Lewis structures for pyridine and its conjugate acid, the pyridinium ion, C₅H₅NH⁺. What are the hybridizations, electron domain geometries, and molecular geometries about the nitrogen atoms in pyridine and in the pyridinium ion?';
  const molecular = (species, answer, accept) => ({ type: 'textin', question: `${stem} Enter the molecular geometry about the nitrogen atom in ${species}.`, answer, accept });
  // Taken: a printed key with the same shape's other names, printed or not.
  for (const accept of ['angular', 'nonlinear|angular', 'nonlinear|angular|bent or angular']) {
    const verdict = judgeKeyedUnit(molecular('pyridine', 'bent', accept), amines);
    assert.deepEqual([verdict.exercise?.id, verdict.status], ['fs-idm49015296', 'confirmed'], `bent accept="${accept}"`);
  }
  // Refused: another shape's name, a name of no shape, a same-shape name on
  // a key the image does not print, and a same-shape name for the other species.
  const refused = [
    ['pyridine', 'bent', 'nonlinear|linear'],
    ['pyridine', 'bent', 'linear'],
    ['pyridine', 'bent', 'nonlinear|trigonal planar'],
    ['pyridine', 'bent', 'kinked'],
    ['pyridine', 'angular', 'bent'],
    ['the pyridinium ion', 'trigonal planar', 'angular'],
  ];
  for (const [species, answer, accept] of refused) {
    const verdict = judgeKeyedUnit(molecular(species, answer, accept), amines);
    assert.equal(verdict.status, 'key-differs', `${species}: ${answer} accept="${accept}"`);
    assert.match(verdict.detail, /IMAGE_LABELS/);
  }
  // A hybridization label takes no shape name.
  const hybrid = { type: 'textin', question: `${stem} Enter the hybridization of the nitrogen atom in pyridine. Type any superscript as an ordinary number.`, answer: 'sp²', accept: 'angular' };
  assert.equal(judgeKeyedUnit(hybrid, amines).status, 'key-differs');
});
