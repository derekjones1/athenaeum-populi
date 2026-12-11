// Chemistry 2e chapter 20, the readings' rule for the keys gate (December 10,
// 2026): a drawing self-check under a source answer that hedges ("There are
// several sets of answers; one is:", 20.1's printed 1, fs-idp73372304) takes
// the Sample-answer form. The hedge stands before the solution's "(a)", so
// `keyedUnits` carries it on every part as `answerLead`.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HEDGED_ANSWER_RE, HEDGED_DRAWING_SAMPLE_FORM_ON, hedgedDrawingWithoutSample, judgeKeyedUnit } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68846'));
const hydrocarbons = skip ? [] : keyedUnits(readFileSync(moduleFile('m68846'), 'utf8'));

const figure = '{{< mediafigure src="chemistry/CNX_Chem_20_01_ex1_1a_img" kind="diagram" alt="A Lewis structure: a row of five carbon atoms joined by single bonds." >}}\n{{< /mediafigure >}}';
const drawn = 'A row of five carbon atoms joined by single bonds, with three hydrogen atoms on each end carbon atom and two on each inner one: pentane, C₅H₁₂.';
// 20.1 as its author first wrote it (the checker's finding 1): the sample's own details graded.
const before = `${figure}\n\n${drawn}\n===CHECKS===\na row of five carbon atoms joined by single bonds\nthree hydrogen atoms on each end carbon atom`;
// 20.1 as it prints now: the criteria, then "Sample answer:" and the source's hedge and drawing.
const now = `A good answer draws five carbon atoms bonded together, with only single bonds between carbon atoms, and enough hydrogen atoms that each carbon atom makes four bonds. Sample answer: There are several sets of answers; one is:\n\n${figure}\n\n${drawn}\n===CHECKS===\nfive carbon atoms bonded together\nonly single bonds between carbon atoms`;
const item = (model) => ({ type: 'selfcheck', question: 'Write the Lewis structure of an alkane that contains five carbon atoms.', model, figures: ['CNX_Chem_20_01_ex1_1a_img'] });

test('the source hedges: several sets, answers vary, many possible, other answers possible', () => {
  for (const hedge of ['There are several sets of answers; one is:', 'Answers will vary.', 'There are many possible answers including:', 'Other answers for this exercise are possible']) assert.ok(HEDGED_ANSWER_RE.test(hedge), hedge);
  for (const plain of ['C _5 H _12', 'The several answers given in part (a) are equal.', 'Only one answer is possible.']) assert.ok(!HEDGED_ANSWER_RE.test(plain), plain);
});

test('20.1\'s printed 1: the hedge reaches every part as the answer lead', { skip }, () => {
  const parts = hydrocarbons.filter((unit) => unit.group === 'fs-idp73372304');
  assert.deepEqual(parts.map((unit) => unit.label), ['a', 'b', 'c']);
  for (const unit of parts) assert.equal(unit.answerLead, 'There are several sets of answers; one is:', unit.id);
});

test('a drawing self-check under the hedge is refused outside the Sample-answer form, and passes in it', { skip }, () => {
  assert.ok(HEDGED_DRAWING_SAMPLE_FORM_ON, 'on since December 10, 2026 (0 hits on the book)');
  const unit = hydrocarbons.find((candidate) => candidate.id === 'fs-idp73372304(a)');
  assert.match(hedgedDrawingWithoutSample(item(before), unit, hydrocarbons), /hedges its drawn answer \("There are several sets of answers"\).*Sample-answer form/);
  assert.equal(hedgedDrawingWithoutSample(item(now), unit, hydrocarbons), null);
  const verdict = judgeKeyedUnit(item(before), hydrocarbons);
  assert.equal(verdict?.status, 'key-differs');
  assert.match(verdict.detail, /Sample-answer form/);
  assert.notEqual(judgeKeyedUnit(item(now), hydrocarbons)?.status, 'key-differs');
});

test('a hedge over a part that is not drawn, or a drawing with no hedge, is not this rule', { skip }, () => {
  const unit = hydrocarbons.find((candidate) => candidate.id === 'fs-idp73372304(a)');
  assert.equal(hedgedDrawingWithoutSample({ ...item(before), type: 'textin' }, unit, hydrocarbons), null, 'the formula text-in of the same part');
  const plain = hydrocarbons.find((candidate) => candidate.id === 'fs-idp47819536');
  assert.equal(hedgedDrawingWithoutSample(item(before), plain, hydrocarbons), null, 'an unhedged drawing exercise');
});
