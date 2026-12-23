import test from 'node:test';
import assert from 'node:assert/strict';
import { bareAfterDecimal, caretPlace, limitMove, mendDecimalParenthesis, mendLimitKey } from './field-mending.mjs';

/** `atomAt` over a list of atoms, the first at offset 1. */
const over = (atoms) => (i) => atoms[i - 1] ?? '';

test('a bare ( is MathLive\'s for the decimal before it: digits and a point, from two places back', () => {
  for (const atoms of [
    ['0', '.', '5', '\\cos', '('],
    ['0', '.', '1', '\\cos', '('],
    ['0', '.', '0', '5', '1', '\\cos', '('],
    ['(', '0', '.', '5', '\\sin', '('],
    ['0', '.', '5', 'x', '('],
    ['2', '.', '5', '('],
    ['0', ',', '5', 't', '('],
    ['0', '{,}', '5', 't', '('],
    ['.', '5', '\\cos', '('],
  ]) assert.equal(bareAfterDecimal(over(atoms), atoms.length), true, atoms.join(' '));
  for (const atoms of [
    ['2', '\\cos', '('],
    ['\\cos', '('],
    ['('],
    ['x', '('],
    ['0', '.', '5', 'x', 'y', '('],
    ['0', '.', '5', '+', '\\cos', '('],
    ['1', '2', '\\cos', '('],
    // Not a parenthesis at the caret: nothing to mend.
    ['0', '.', '5', '\\cos'],
    ['0', '.', '5', '\\cos', ''],
    ['0', '.', '5', '\\cos', '['],
  ]) assert.equal(bareAfterDecimal(over(atoms), atoms.length), false, atoms.join(' '));
});

/** A field as far as the mend reads and writes one. */
function fakeField(atoms, { selection } = {}) {
  const calls = [];
  const field = {
    atoms: [...atoms],
    position: atoms.length,
    selection: selection ?? { ranges: [[atoms.length, atoms.length]] },
    getValue(start, end) { return this.atoms.slice(start, end).join(''); },
    executeCommand(command) {
      calls.push(command);
      if (command === 'deleteBackward') { this.atoms.pop(); this.position -= 1; }
    },
    insert(latex, options) {
      calls.push(['insert', latex, options.selectionMode]);
      // The pair is two places: inside it, and after it.
      this.atoms.push('', '\\left(\\right)');
      this.position += 2;
    },
  };
  return { field, calls };
}

test('the bare ( is taken back and the pair put there, the caret inside it', () => {
  const { field, calls } = fakeField(['0', '.', '5', '\\cos', '(']);
  assert.equal(mendDecimalParenthesis(field), true);
  assert.deepEqual(calls, ['deleteBackward', ['insert', '\\left(\\right?', 'after']]);
  assert.equal(field.position, 5, 'one place back from after the pair');

  const integer = fakeField(['2', '\\cos', '(']);
  assert.equal(mendDecimalParenthesis(integer.field), false);
  assert.deepEqual(integer.calls, []);

  const selected = fakeField(['0', '.', '5', '\\cos', '('], { selection: { ranges: [[3, 5]] } });
  assert.equal(mendDecimalParenthesis(selected.field), false, 'a selection is left alone');
});

/** A sum as MathLive's model holds one: two branches, each a `first` atom and then its content. */
function sum({ upper = [], lower = [], command = '\\sum' } = {}) {
  const sign = { command, type: 'extensible-symbol' };
  const branch = (name, content) => [{ type: 'first' }, ...(content.length ? content : [{ type: 'placeholder' }])]
    .map((atom) => Object.assign(atom, { parent: sign, parentBranch: name }));
  sign.superscript = branch('superscript', upper);
  sign.subscript = branch('subscript', lower);
  return sign;
}
const letters = (text) => [...text].map((value) => ({ type: 'mord', value }));

test('_ in a sum\'s empty upper limit goes to the lower limit', () => {
  const sign = sum();
  assert.deepEqual(limitMove('_', sign.superscript[1]), { select: sign.subscript[1] });
  assert.deepEqual(limitMove('_', sign.superscript[0]), { select: sign.subscript[1] });
  for (const command of ['\\prod', '\\int']) {
    const other = sum({ command });
    assert.deepEqual(limitMove('_', other.superscript[1]), { select: other.subscript[1] }, command);
  }
  // An upper limit begun, a lower limit filled, another sign, no sign: the key is MathLive's.
  const begun = sum({ upper: letters('n') });
  assert.equal(limitMove('_', begun.superscript[1]), null);
  const filled = sum({ lower: letters('n=0') });
  assert.equal(limitMove('_', filled.superscript[1]), null);
  const limit = sum({ command: '\\lim' });
  assert.equal(limitMove('_', limit.superscript[1]), null);
  assert.equal(limitMove('_', { type: 'mord', value: 'c', parent: { command: undefined } }), null);
  assert.equal(limitMove('_', undefined), null);
});

test('^ in the lower limit, or just after the sign, goes to the empty upper limit', () => {
  const sign = sum({ lower: letters('n=0') });
  assert.deepEqual(limitMove('^', sign.subscript[3]), { select: sign.superscript[1] });
  assert.deepEqual(limitMove('^', sign), { select: sign.superscript[1] });
  // An upper limit that has something: an exponent is an exponent.
  const whole = sum({ lower: letters('n=0'), upper: letters('k') });
  assert.equal(limitMove('^', whole.subscript[3]), null);
  assert.equal(limitMove('^', whole), null);
  // Just after a sign with nothing under it yet: MathLive's.
  assert.equal(limitMove('^', sum()), null);
  assert.equal(limitMove('^', { type: 'mord', value: 'x' }), null);
});

test('the right arrow at the end of a filled upper limit leaves the sign when the lower one is filled', () => {
  const sign = sum({ lower: letters('n=0'), upper: letters('k') });
  assert.deepEqual(limitMove('ArrowRight', sign.superscript[1]), { after: sign });
  // The order the field suggests: the lower limit empty, the arrow goes to it.
  const upperFirst = sum({ upper: letters('k') });
  assert.equal(limitMove('ArrowRight', upperFirst.superscript[1]), null);
  // Not at the end of the upper limit; in the lower one; both empty.
  const long = sum({ lower: letters('n=0'), upper: letters('2k') });
  assert.equal(limitMove('ArrowRight', long.superscript[1]), null);
  assert.equal(limitMove('ArrowRight', sign.subscript[3]), null);
  assert.equal(limitMove('ArrowRight', sum().superscript[1]), null);
});

test('a key is taken only where the model can be read, and never with a modifier', () => {
  const sign = sum();
  const atoms = [null, sign.superscript[0], sign.superscript[1], sign.subscript[0], sign.subscript[1], sign];
  const model = { at: (i) => atoms[i], offsetOf: (atom) => atoms.indexOf(atom) };
  const field = { _mathfield: { model }, position: 2, selection: { ranges: [[1, 2]] } };
  assert.equal(mendLimitKey(field, { key: '_' }), true);
  assert.deepEqual(field.selection, { ranges: [[3, 4]], direction: 'forward' });

  const again = { _mathfield: { model }, position: 2, selection: { ranges: [[1, 2]] } };
  assert.equal(mendLimitKey(again, { key: '_', ctrlKey: true }), false);
  assert.equal(mendLimitKey(again, { key: 'x' }), false);
  assert.equal(mendLimitKey(again, { key: 'ArrowRight', shiftKey: true }), false);
  assert.equal(mendLimitKey({ position: 2, selection: { ranges: [[2, 2]] } }, { key: '_' }), false, 'no model');
  assert.equal(mendLimitKey({ _mathfield: { model: {} }, position: 2 }, { key: '_' }), false, 'a model of another shape');
  assert.equal(mendLimitKey({ _mathfield: { model: { at() { throw new Error('moved'); }, offsetOf() {} } }, position: 2, selection: { ranges: [[2, 2]] } }, { key: '_' }), false);
});

test('the caret is in a sum\'s upper limit, elsewhere, or not known', () => {
  const sign = sum();
  const at = (atom) => ({ _mathfield: { model: { at: () => atom } }, position: 1 });
  assert.equal(caretPlace(at(sign.superscript[1])), 'upper-limit');
  assert.equal(caretPlace(at(sign.subscript[1])), 'elsewhere');
  assert.equal(caretPlace(at(sign)), 'elsewhere');
  assert.equal(caretPlace(at(sum({ command: '\\int' }).superscript[1])), 'elsewhere');
  assert.equal(caretPlace({}), undefined);
  assert.equal(caretPlace(at(undefined)), undefined);
});
