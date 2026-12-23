import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { E_KEY, KEYBOARD_LAYOUTS, NUMERIC_LAYOUT, REPLACED_KEY_LATEX, SUBSCRIPT_KEY, SUBSCRIPT_KEY_NAME } from './keyboard-layout.mjs';

/** The installed MathLive's own numeric layout, read out of its source: it is not exported. */
function mathliveNumeric() {
  const src = readFileSync(fileURLToPath(new URL('../../../../node_modules/mathlive/mathlive.mjs', import.meta.url)), 'utf8');
  const start = src.indexOf('{', src.indexOf('"numeric": {', src.indexOf('var LAYOUTS = {')));
  let depth = 0;
  let quote = null;
  for (let i = start; i < src.length; i += 1) {
    const ch = src[i];
    if (quote) {
      if (ch === '\\') i += 1;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      // eslint-disable-next-line no-new-func
      if (!depth) return new Function(`return (${src.slice(start, i + 1)});`)();
    }
  }
  throw new Error('no numeric layout in MathLive');
}

test('the first layout is MathLive\'s numeric one with the subscript key where ∀ was and an e key that writes the letter, and nothing else changed', () => {
  const theirs = mathliveNumeric();
  let replaced = 0;
  let lettered = 0;
  theirs.rows = theirs.rows.map((row) => row.map((key) => {
    if (key?.latex === E_KEY.latex) {
      lettered += 1;
      // The same key, writing the letter.
      return { ...key, insert: 'e' };
    }
    if (key?.latex !== REPLACED_KEY_LATEX) return key;
    replaced += 1;
    return { ...SUBSCRIPT_KEY };
  }));
  assert.equal(replaced, 1, 'MathLive has one ∀ key in its numeric layout');
  assert.equal(lettered, 1, 'and one e key');
  assert.deepEqual(NUMERIC_LAYOUT, theirs);
});

test('the subscript key stands under the exponent key, in a row no longer than before', () => {
  const column = (row, latex) => row.findIndex((key) => key?.latex === latex);
  const exponent = NUMERIC_LAYOUT.rows.findIndex((row) => column(row, '#@^{#0}}') !== -1);
  const subscript = NUMERIC_LAYOUT.rows.findIndex((row) => row.includes(SUBSCRIPT_KEY));
  assert.equal(subscript, exponent + 1);
  assert.equal(NUMERIC_LAYOUT.rows[subscript].indexOf(SUBSCRIPT_KEY), column(NUMERIC_LAYOUT.rows[exponent], '#@^{#0}}'));
  assert.deepEqual(NUMERIC_LAYOUT.rows.map((row) => row.length), mathliveNumeric().rows.map((row) => row.length));
});

test('the key lowers a box after what stands before the caret, and has a name', () => {
  // `#@` is what stands before the caret, `#?` the box the caret goes to.
  assert.equal(SUBSCRIPT_KEY.latex, '#@_{#?}');
  assert.equal(SUBSCRIPT_KEY.tooltip, SUBSCRIPT_KEY_NAME);
  assert.match(SUBSCRIPT_KEY_NAME, /^[a-z]+$/);
});

test('the other three layouts are MathLive\'s own, in its order', () => {
  assert.deepEqual(KEYBOARD_LAYOUTS, [NUMERIC_LAYOUT, 'symbols', 'alphabetic', 'greek']);
});

test('the e key shows MathLive\'s e and writes the letter a keyboard types', () => {
  assert.equal(E_KEY.latex, '\\exponentialE');
  assert.equal(E_KEY.insert, 'e');
  assert.equal(NUMERIC_LAYOUT.rows[0].filter((key) => key === E_KEY).length, 1);
});
