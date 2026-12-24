import test from 'node:test';
import assert from 'node:assert/strict';
import { extractExercises } from './answer-ledger.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';

/**
 * Every interval key with a square bracket on the math shelf, written as the
 * answer field emits it: `[0,6]` comes as `\left\lbrack0,6\right\rbrack`.
 * On December 23, 2026 the Calculus completion audit found 123 of the 124
 * refused under their own form, and no key had been tried in that writing.
 * The other closing bracket is refused, so the reading stays strict.
 */
const FIELD = { '(': '\\left(', '[': '\\left\\lbrack ', ')': '\\right)', ']': '\\right\\rbrack ' };
const OTHER = { ')': ']', ']': ')' };
const typed = (part, close = part.at(-1)) => `${FIELD[part[0]]}${part.slice(1, -1)}${FIELD[close]}`;

test('every square-bracket interval of the math shelf is right as it is typed, and wrong with the other bracket', () => {
  let count = 0;
  for (const { kind, params, path, line } of extractExercises('content/math')) {
    if (kind !== 'fillin') continue;
    const parts = params.answer.replace(/\\left|\\right/g, '').split('\\cup').map((part) => part.trim());
    if (!parts.every((part) => /^[[(].*,.*[\])]$/.test(part)) || !parts.some((part) => /^\[|\]$/.test(part))) continue;
    count += 1;
    const options = {
      ...(params.answerForm ? { form: params.answerForm } : {}), ...(params.answerMode ? { mode: params.answerMode } : {}),
      ...(params.accept ? { accept: params.accept } : {}), question: params.question, ...graderOptionsFor(path),
    };
    const verdict = (writing) => { const result = checkAnswer(writing, params.answer, options); return result?.status ?? result; };
    assert.equal(verdict(parts.map((part) => typed(part)).join('\\cup ')), 'correct', `${path}:${line} ${params.answer}`);
    const last = parts.at(-1);
    assert.notEqual(verdict([...parts.slice(0, -1).map((part) => typed(part)), typed(last, OTHER[last.at(-1)])].join('\\cup ')), 'correct', `${path}:${line} ${params.answer}, other bracket`);
  }
  assert.ok(count > 100, `${count} intervals read`);
});
