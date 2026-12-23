/**
 * Two things MathLive does with keystrokes that the answer field mends as
 * they happen (December 23, 2026, typed for Calculus Volume 3 chapter 7).
 * fill-in.js hands each field to `mendField`; tools/build/keyboard-writings.mjs
 * does the same for the field it records. This module imports nothing.
 *
 * 1. A parenthesis after a decimal. MathLive keeps `(` a bare character where
 *    it sees digits and a decimal point before it — its writing of a repeating
 *    decimal, `0.1(3)` — and it looks one place too far left, so `0.1cos(`,
 *    `0.5x(` and `2.5(` all get the bare character, where `2cos(` gets a pair
 *    that closes itself. A bare `(` is paired again by its `)`, except where
 *    digits and one more thing stand between them (`(8t)`), which MathLive
 *    takes for the repeating digits. Both together left `0.5cos(8t)` with two
 *    bare characters, and inside another parenthesis the next `)` closed the
 *    outer one: `(0.5cos(8t)+1)` was `\left(0.5\cos\left(8t)+1\right)\right)`,
 *    which nothing reads. No answer on the site is a repeating decimal written
 *    with parentheses, so the bare `(` is taken back and the pair put in its
 *    place, the caret inside, as after an integer.
 *
 * 2. The limits of a sum in the order they are read. `sum` opens
 *    `\sum_{▢}^{▢}` with the caret in the UPPER limit (`int` and `prod` the
 *    same), and the right-arrow key goes upper, lower, out. Typed as it is
 *    read and as LaTeX writes it, `sum_n=0→^infty→`, the `_` lowered a
 *    subscript inside the upper limit and everything after went wrong. Three
 *    keys are sent where they are meant:
 *      `_` with the caret in the empty upper limit, the lower one empty too,
 *          goes to the lower limit;
 *      `^` in the lower limit, or just after the whole sign, with the upper
 *          limit empty, goes to the upper limit;
 *      the right arrow at the end of the upper limit, with the lower one
 *          already filled, leaves the sign instead of entering the lower limit.
 *    The order the field itself suggests, `suminfty→n=0→`, is untouched: there
 *    the lower limit is empty when the arrow is pressed.
 *
 * The second reads MathLive's model (`field._mathfield.model`), which is not
 * public: every read is guarded, and where the model is not what is expected
 * the key is left to MathLive. tests/field-typing.spec.mjs types both in
 * Chrome, so an upgrade that moves the model fails there.
 */

/** The signs that carry a limit under and over them and open with both boxes. */
const LIMITED = new Set(['\\sum', '\\prod', '\\int']);

/**
 * Was the `(` at offset `position` kept bare for the decimal before it?
 * `atomAt(i)` is the LaTeX of the one atom ending at offset i. MathLive's own
 * walk: from two places before the parenthesis, back over digits, to a
 * decimal point.
 */
export function bareAfterDecimal(atomAt, position) {
  if (position < 2 || atomAt(position) !== '(') return false;
  for (let i = position - 2; i >= 1; i -= 1) {
    const atom = atomAt(i);
    if (/^\d$/.test(atom)) continue;
    return atom === '.' || atom === ',' || atom === '{,}';
  }
  return false;
}

/** Take back the bare `(` MathLive just wrote after a decimal, and put the pair there. */
export function mendDecimalParenthesis(field) {
  const { position } = field;
  const [start, end] = field.selection?.ranges?.[0] ?? [position, position];
  if (start !== end) return false;
  if (!bareAfterDecimal((i) => field.getValue(i - 1, i, 'latex'), position)) return false;
  field.executeCommand('deleteBackward');
  field.insert('\\left(\\right?', { format: 'latex', selectionMode: 'after', focus: true });
  field.position -= 1;
  return true;
}

/** Is this branch of a limit still its empty box? */
const isEmpty = (branch) => Array.isArray(branch) && branch.every((atom) => atom.type === 'first' || atom.type === 'placeholder');
const box = (branch) => branch.find((atom) => atom.type === 'placeholder');

/**
 * Where a key typed at a sum's limits should take the caret instead of being
 * typed: `{ select: atom }` for an empty box to stand in, `{ after: atom }`
 * for a place after an atom, or null to leave the key to MathLive.
 * `atom` is the model's atom at the caret.
 */
export function limitMove(key, atom) {
  if (!atom) return null;
  const sign = atom.parent;
  const inLimit = sign && LIMITED.has(sign.command);
  if (key === '_') {
    if (inLimit && atom.parentBranch === 'superscript' && isEmpty(sign.superscript) && isEmpty(sign.subscript) && box(sign.subscript)) {
      return { select: box(sign.subscript) };
    }
    return null;
  }
  if (key === '^') {
    if (inLimit && atom.parentBranch === 'subscript' && isEmpty(sign.superscript) && box(sign.superscript)) return { select: box(sign.superscript) };
    if (LIMITED.has(atom.command) && isEmpty(atom.superscript) && box(atom.superscript) && !isEmpty(atom.subscript)) return { select: box(atom.superscript) };
    return null;
  }
  if (key === 'ArrowRight') {
    if (inLimit && atom.parentBranch === 'superscript' && !isEmpty(sign.superscript) && !isEmpty(sign.subscript)
      && sign.superscript[sign.superscript.length - 1] === atom) return { after: sign };
    return null;
  }
  return null;
}

/** Send `_`, `^` or the right arrow where it is meant at a sum's limits; true when the key was taken. */
export function mendLimitKey(field, event) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return false;
  if (event.key !== '_' && event.key !== '^' && !(event.key === 'ArrowRight' && !event.shiftKey)) return false;
  try {
    const model = field._mathfield?.model;
    if (!model || typeof model.at !== 'function' || typeof model.offsetOf !== 'function') return false;
    const [start, end] = field.selection?.ranges?.[0] ?? [];
    // The caret, or the one empty box the caret stands in.
    const atom = model.at(Math.max(start ?? field.position, end ?? field.position));
    if (start !== end && !(end - start === 1 && atom?.type === 'placeholder')) return false;
    const move = limitMove(event.key, atom);
    if (!move) return false;
    if (move.select) {
      const offset = model.offsetOf(move.select);
      if (!(offset > 0)) return false;
      field.selection = { ranges: [[offset - 1, offset]], direction: 'forward' };
    } else {
      const offset = model.offsetOf(move.after);
      if (!(offset > 0)) return false;
      field.position = offset;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Where the caret is, for the line about a sum's limits (fraction-caret.mjs):
 * 'upper-limit' in the upper limit of a sum, 'elsewhere' anywhere else, and
 * undefined where the model cannot be read.
 */
export function caretPlace(field) {
  try {
    const model = field._mathfield?.model;
    if (!model || typeof model.at !== 'function') return undefined;
    const atom = model.at(field.position);
    if (!atom) return undefined;
    return atom.parentBranch === 'superscript' && atom.parent?.command === '\\sum' ? 'upper-limit' : 'elsewhere';
  } catch {
    return undefined;
  }
}

/** Mend one field as it is typed in. Once per field. */
export function mendField(field) {
  if (!field || field.apMended) return;
  field.apMended = true;
  // MathLive announces a typed character before it writes it (`beforeinput`)
  // and moves the caret as it writes it (`selection-change`); its `input`
  // comes later, after the next keys of a fast typist. So the `(` is looked
  // for at the first caret move after it was announced, and at no other: an
  // arrow key that lands after a bare parenthesis mends nothing.
  let announced = false;
  let mending = false;
  field.addEventListener('beforeinput', (event) => {
    if (!mending) announced = event.data === '(';
  });
  field.addEventListener('selection-change', () => {
    if (mending || !announced) return;
    announced = false;
    mending = true;
    try { mendDecimalParenthesis(field); } catch { /* the bare character stays */ } finally { mending = false; }
  });
  // Capture: before MathLive's own listener inside the field.
  field.addEventListener('keydown', (event) => {
    if (mendLimitKey(field, event)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { capture: true });
}
