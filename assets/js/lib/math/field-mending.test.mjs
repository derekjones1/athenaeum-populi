import test from 'node:test';
import assert from 'node:assert/strict';
import { bareAfterDecimal, caretPlace, digitsAfterE, limitMove, emptyLogBase, insideOpenFence, mendDecimalParenthesis, mendLimitKey, mendScriptKey, nameLeft, onlyPrime, scriptLeft } from './field-mending.mjs';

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

/** A function's name with a script: `\sin` and the atoms of its exponent. */
function named(command, branchName, text) {
  const name = { command, type: 'mop' };
  name[branchName] = [{ type: 'first' }, ...letters(text)].map((atom) => Object.assign(atom, { parent: name, parentBranch: branchName }));
  return { name, last: name[branchName].at(-1) };
}

test('a whole number in a function\'s exponent is left by the next letter, parenthesis or sign', () => {
  for (const command of ['\\sin', '\\csc', '\\tanh', '\\ln', '\\operatorname']) {
    for (const exponent of ['2', '10', '-1', '−1']) {
      const { name, last } = named(command, 'superscript', exponent);
      for (const key of ['x', '(', '+', '-', ')', '=']) assert.equal(scriptLeft(key, last), name, `${command}^${exponent} ${key}`);
    }
  }
  const { last } = named('\\sin', 'superscript', '2');
  for (const key of ['3', '/', '^', '_']) assert.equal(scriptLeft(key, last), null, key);
  // Nothing typed yet, a bare minus, a letter, another base, not at the end.
  assert.equal(scriptLeft('-', named('\\sin', 'superscript', '').last), null);
  assert.equal(scriptLeft('1', named('\\sin', 'superscript', '-').last), null);
  assert.equal(scriptLeft('x', named('\\sin', 'superscript', '-').last), null);
  assert.equal(scriptLeft('x', named('\\sin', 'superscript', 'n').last), null);
  assert.equal(scriptLeft('x', named('\\sum', 'superscript', '2').last), null);
  assert.equal(scriptLeft('x', named('\\sin', 'superscript', '12').name.superscript[1]), null);
  assert.equal(scriptLeft('x', undefined), null);
});

test('a logarithm\'s base is closed by what follows only where its _ was typed', () => {
  for (const base of ['4', '10', 'b']) {
    const { name, last } = named('\\log', 'subscript', base);
    assert.equal(scriptLeft('(', last, name), name, base);
    assert.equal(scriptLeft('x', last, name), name, base);
    assert.equal(scriptLeft('(', last), null, 'no _ typed');
    assert.equal(scriptLeft('+', last, name), null);
  }
  const { name } = named('\\log', 'subscript', '');
  assert.equal(emptyLogBase(name.subscript[0]), name);
  assert.equal(emptyLogBase(named('\\log', 'subscript', '4').last), null);
  assert.equal(emptyLogBase(named('\\lim', 'subscript', '').last), null);
});

test('a script key: the _ of a base is taken, a space straight inside fences too, and nothing without a model', () => {
  const at = (atom) => ({ _mathfield: { model: { at: () => atom, offsetOf: () => 7 } }, position: 1, selection: { ranges: [[1, 1]] } });
  const log = at(named('\\log', 'subscript', '').last);
  assert.equal(mendScriptKey(log, { key: '_' }), true);
  const fenced = { type: 'mord', value: 'x', parent: { type: 'leftright' }, parentBranch: 'body' };
  assert.equal(mendScriptKey(at(fenced), { key: ' ' }), true);
  const raised = { type: 'mord', value: 'x', parent: { type: 'mord' }, parentBranch: 'superscript' };
  assert.equal(mendScriptKey(at(raised), { key: ' ' }), false);
  const square = at(named('\\sin', 'superscript', '2').last);
  assert.equal(mendScriptKey(square, { key: 'x', metaKey: true }), false);
  assert.equal(square.position, 1);
  assert.equal(mendScriptKey(square, { key: 'x' }), false, 'the key itself is MathLive\'s');
  assert.equal(square.position, 7, 'after the function');
  assert.equal(mendScriptKey({}, { key: 'x' }), false);
});

test('a ) typed in a fraction, a root or an exponent that ends an open parenthesis is typed after it', () => {
  const inside = (parent, extra = {}) => ({ type: 'mord', value: '2', parent, isLastSibling: true, ...extra });
  const open = { type: 'leftright', rightDelim: '?', isLastSibling: true };
  const fraction = inside(open, { type: 'genfrac' });
  assert.equal(insideOpenFence(inside(fraction)), fraction);
  // sqrt(x/2 in parentheses: out of both.
  const root = inside(open, { type: 'surd' });
  assert.equal(insideOpenFence(inside(inside(root, { type: 'genfrac' }))), root);
  // Straight inside the parenthesis; a closed one; more after the fraction or the caret; none.
  assert.equal(insideOpenFence(inside(open)), null);
  assert.equal(insideOpenFence(inside(inside({ type: 'leftright', rightDelim: ')' }))), null);
  assert.equal(insideOpenFence(inside({ type: 'genfrac', parent: open, isLastSibling: false })), null);
  assert.equal(insideOpenFence(inside(fraction, { isLastSibling: false })), null);
  assert.equal(insideOpenFence(inside({ type: 'genfrac', isLastSibling: true })), null);
  // Something beside the caret is still open: the ) is its.
  assert.equal(insideOpenFence(inside(fraction, { leftSibling: { type: 'mopen', value: '(' } })), null);
  assert.equal(insideOpenFence(inside(fraction, { type: 'leftright', rightDelim: '?' })), null);
  assert.equal(insideOpenFence(undefined), null);
  const field = { _mathfield: { model: { at: () => inside(fraction), offsetOf: () => 9 } }, position: 8, selection: { ranges: [[8, 8]] } };
  assert.equal(mendScriptKey(field, { key: ')' }), false, 'the ) itself is MathLive\'s');
  assert.equal(field.position, 9);
});

test('the digits after a number, e and a sign are the top of the fraction', () => {
  const digits = (text) => { const atoms = [undefined, ...letters(text)]; return digitsAfterE((i) => atoms[i], text.length); };
  assert.equal(digits('10e-49'), 2);
  assert.equal(digits('2e+3'), 1);
  assert.equal(digits('2e−3'), 1);
  for (const text of ['e-49', 'xe-49', '10x-49', '10e-', '49', '10e49', '']) assert.equal(digits(text), 0, text);
});

test('a mixed number: the slash takes the digits typed since the space, and only those', () => {
  /** A field that holds what is typed: digits one place each, a space none. */
  const typedSlash = (keys) => {
    const atoms = [undefined];
    const field = { _mathfield: { model: { at: (i) => atoms[i], offsetOf: () => 0 } }, position: 0, selection: { ranges: [[0, 0]] } };
    for (const key of keys) {
      mendScriptKey(field, { key });
      if (key === '/') return field.selection.ranges[0];
      if (key === 'Backspace') atoms.pop(); else if (/^\S$/.test(key)) atoms.push({ type: 'mord', value: key });
      field.position = atoms.length - 1;
      field.selection = { ranges: [[field.position, field.position]] };
    }
    return undefined;
  };
  assert.deepEqual(typedSlash([...'1 2/']), [1, 2]);
  assert.deepEqual(typedSlash([...'12 13/']), [2, 4]);
  assert.deepEqual(typedSlash([...'12/']), [2, 2]);
  assert.deepEqual(typedSlash(['1', ' ', '2', 'Backspace', '2', '/']), [2, 2], 'a correction ends it');
  assert.deepEqual(typedSlash([...'x 2/']), [2, 2], 'no whole number before the space');
  assert.deepEqual(typedSlash([...'1 /']), [1, 1]);
});

test('a power beside a prime, and the way out of it', () => {
  const base = { type: 'subsup' };
  const atoms = [{ type: 'first' }, { type: 'mord', command: '\\prime' }].map((atom) => Object.assign(atom, { parent: base, parentBranch: 'superscript' }));
  base.superscript = atoms;
  assert.equal(onlyPrime(base), atoms[1]);
  assert.equal(scriptLeft('+', atoms[1]), null, 'no power yet');
  const two = { type: 'mord', value: '2', parent: base, parentBranch: 'superscript' };
  base.superscript = [...atoms, two];
  assert.equal(onlyPrime(base), null);
  for (const key of ['+', '/', 'y', '=']) assert.equal(scriptLeft(key, two), base, key);
  assert.equal(scriptLeft('3', two), null);
  assert.equal(onlyPrime({ type: 'mord', value: 'x' }), null);
});

test('a letter or * after a name the item gives goes after its subscript (Physics 1\'s Chapter 6 Review, 125)', () => {
  const names = ['\\mu_k', 'R_E'];
  /** The last atom of `letters` lowered on `base`; the subscript on the letter's own atom, or on one beside it. */
  const lowered = (base, letters, beside = false) => {
    const letter = { type: 'mord', ...base };
    const holder = beside ? { type: 'subsup', leftSibling: letter } : letter;
    holder.subscript = [{ type: 'first' }, ...[...letters].map((value) => ({ type: 'mord', value }))];
    for (const atom of holder.subscript) Object.assign(atom, { parent: holder, parentBranch: 'subscript' });
    return { holder, last: holder.subscript.at(-1) };
  };
  const mu = { command: '\\mu', value: 'μ' };
  for (const beside of [false, true]) {
    const { holder, last } = lowered(mu, 'k', beside);
    for (const key of ['g', 'F', '*']) assert.equal(nameLeft(key, last, names), holder, key);
    // A sign may be an index's, and a digit, `_`, `^` or `/` is MathLive's.
    for (const key of ['+', '-', '2', '_', '^', '/', ' ']) assert.equal(nameLeft(key, last, names), null, key);
    assert.equal(nameLeft('g', last, []), null);
    assert.equal(nameLeft('g', last, undefined), null);
  }
  const radius = lowered({ value: 'R' }, 'E');
  assert.equal(nameLeft('c', radius.last, names), radius.holder);
  assert.equal(nameLeft('g', lowered(mu, 's').last, names), null, 'another subscript');
  assert.equal(nameLeft('g', lowered({ value: 'v' }, 'k').last, names), null, 'another letter');
  assert.equal(nameLeft('g', lowered(mu, '').last, names), null, 'nothing typed yet');
  assert.equal(nameLeft('g', lowered(mu, 'kk').holder.subscript[1], names), null, 'not at the end');
  assert.equal(nameLeft('g', undefined, names), null);

  // In the field: the caret moves out, and MathLive forgets the k it would read as `kg`.
  const { holder, last } = lowered(mu, 'k');
  let flushed = 0;
  const field = {
    position: 3, selection: { ranges: [[3, 3]] }, apNames: names,
    _mathfield: { model: { at: () => last, offsetOf: (atom) => (atom === holder ? 4 : 0) }, flushInlineShortcutBuffer: () => { flushed += 1; } },
  };
  assert.equal(mendScriptKey(field, { key: 'g' }), false, 'the key goes on to MathLive');
  assert.deepEqual([field.position, flushed], [4, 1]);
});
