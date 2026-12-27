/**
 * Eleven things MathLive does with keystrokes that the answer field mends as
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
 * 3. The power of a function. `x^2+1` leaves the exponent after one digit, and
 *    MathLive leaves a function's out of that: `sin^2x` was `\sin^{2x}`,
 *    `invalid` with nothing said. The next letter, sign or parenthesis typed
 *    after a whole number in a function's exponent goes after the function:
 *    `sin^2x`, `csc^2(3x)`, `sin^-1(x/3)`. An exponent that opens with
 *    anything else (`sin^(n-1)`, `sin^nx`) is left as it was.
 *
 * 4. The base of a logarithm. `log` opens `\log_{▢}` with the caret in the
 *    base, so the `_` of `log_4` lowered a second subscript inside it:
 *    `\log_{_{4(…)}}`. That `_` is dropped, and once it was typed the base is
 *    closed by the letter or parenthesis after it (`log_4(1/16)`, `log_2x`,
 *    `log_bx`). `log4` and `logx`, with no `_`, are untouched.
 *
 * 5. A space inside parentheses. MathLive reads a space as "leave what holds
 *    the caret", so `(x sin x)` was `\left(x\right)\sin x)`. Straight inside
 *    a pair of fences a space does nothing; in an exponent, a subscript or a
 *    fraction it still leaves.
 *
 * 6. A parenthesis closed from inside a fraction, a root or an exponent.
 *    MathLive then closed the parenthesis outside it: `(cos(x/2)+1)` was
 *    `\left(\cos\left(\frac{x}{2}+1\right)\right)`, and in an exponent it left
 *    the caret in an exponent of the parenthesis that nothing shows, so that
 *    `e^(pi/4)→+1` was `e^{(\frac{\pi}{4})+1}`. The `)` or `]` is typed from
 *    after the fraction, as if the right arrow had come first.
 *
 * 7. A digit, e, a sign, digits and a slash. MathLive takes `10e-49/4` for
 *    scientific notation and puts `10e-49` on top. On this site e is the
 *    number e, and the slash takes the digits: `10e-\frac{49}{4}`.
 *
 * 8. The common logarithm. `(` typed in the base `log` opens is the
 *    argument's: `2log(x)+3log(y)` put everything after the first `log` in
 *    its base. A base in parentheses is typed with its `_`: `log_(1/3)→`.
 *
 * 9. A mixed number. `1 2/3` was `\frac{12}{3}`: MathLive drops the space.
 *    The slash takes the digits typed since the space, `1\frac23`.
 *
 * 10. A power of a primed letter. `x'^2` lost its prime. The exponent is put
 *    beside the prime, `x^{\prime2}`, which the grader reads as (x')^2.
 *
 * 11. The subscript of a name the item gives. The caret stays lowered after
 *    `mu_k`, so `mu_kg` was μ with the kilogram for its subscript and `mu_k*g`
 *    was μ with k·g there. Where the item's key writes a name with a one-letter
 *    subscript (`subscriptNames` in field-settings.mjs), a letter or `*` typed
 *    after that name goes after it, as if the right arrow had come first. Any
 *    other subscript is left as it was: `v_avg` is typed as it reads (Physics
 *    1's Chapter 6 Review, December 27, 2026).
 *
 * The third to the tenth were found when every key of the three Calculus volumes was
 * typed in Chrome, and then the four books before them (December 23, 2026).
 *
 * All but the first read MathLive's model (`field._mathfield.model`), which is
 * not public: every read is guarded, and where the model is not what is
 * expected the key is left to MathLive. tests/field-typing.spec.mjs types them
 * all in Chrome, so an upgrade that moves the model fails there.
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

/** A function's name as the model holds it: `\sin`, `\ln`, `\operatorname{csch}`. */
const FUNCTION_NAME = /^\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)|sinh|cosh|tanh|coth|sech|csch|ln|log|operatorname)$/;
/** What a branch holds, as typed: its atoms' characters, one minus for every dash. */
const written = (branch) => (Array.isArray(branch) ? branch : [])
  .filter((atom) => atom.type !== 'first' && atom.type !== 'placeholder')
  .map((atom) => (/^[-−–]$/.test(atom.value ?? '') ? '-' : atom.value ?? '?')).join('');
/** A key that starts the next thing: a letter, a parenthesis or bar, a sign. Not `/`, `^`, `_` or a digit. */
const STARTS_NEXT = /^[a-zA-Z()[\]|+\-*=<>,]$/;

/**
 * The script a typed key has finished: the atom to stand after before the key
 * is written, or null. `based` is the logarithm whose `_` was typed.
 */
export function scriptLeft(key, atom, based) {
  const name = atom?.parent;
  if (name && atom.parentBranch === 'superscript' && (STARTS_NEXT.test(key) || key === '/')) {
    const [first, prime, ...power] = name.superscript ?? [];
    if (first?.type === 'first' && prime?.command === '\\prime' && power.at(-1) === atom && power.every(({ value }) => /^\d$/.test(value ?? ''))) return name;
  }
  if (!name || !FUNCTION_NAME.test(name.command ?? '') || !STARTS_NEXT.test(key)) return null;
  const branch = name[atom.parentBranch];
  if (!Array.isArray(branch) || branch[branch.length - 1] !== atom) return null;
  if (atom.parentBranch === 'superscript') return /^-?\d+$/.test(written(branch)) ? name : null;
  return atom.parentBranch === 'subscript' && based && based === name && /^[a-zA-Z(|]$/.test(key)
    && /^(?:\d+|[a-zA-Z])$/.test(written(branch)) ? name : null;
}

/**
 * The atom to stand after when `key` cannot belong to the subscript at the
 * caret, or null: `atom` ends the subscript of one of `names` (`\\mu_k`).
 */
export function nameLeft(key, atom, names) {
  if (!names?.length || !/^[a-zA-Z*]$/.test(key) || atom?.parentBranch !== 'subscript') return null;
  const holder = atom.parent;
  const branch = holder?.subscript;
  if (!Array.isArray(branch) || branch[branch.length - 1] !== atom) return null;
  const base = holder.type === 'subsup' ? holder.leftSibling : holder;
  const name = base?.command || base?.value;
  return name && names.includes(`${name}_${written(branch)}`) ? holder : null;
}

/** The prime that is all of the exponent just before the caret, or null: `x'`. */
export function onlyPrime(atom) {
  const branch = atom?.superscript;
  return Array.isArray(branch) && branch.length === 2 && branch[1]?.command === '\\prime' ? branch[1] : null;
}

/** The logarithm whose empty base the caret stands in, or null. */
export const emptyLogBase = (atom) => (atom?.parentBranch === 'subscript' && atom.parent?.command === '\\log'
  && isEmpty(atom.parent.subscript) ? atom.parent : null);

/**
 * The atom to stand after before a `)` or `]` is written: the outermost of the
 * fractions, roots and scripts that end with the caret and end the open
 * parenthesis around them. null where none does, or where something beside
 * the caret is still open.
 */
export function insideOpenFence(atom) {
  if (!atom?.parent || atom.isLastSibling !== true) return null;
  for (let left = atom; left; left = left.leftSibling) {
    if (left.type === 'mopen' || (left.type === 'leftright' && /^[?.]$/.test(left.rightDelim ?? ''))) return null;
  }
  let outer = atom;
  while (outer.parent && outer.parent.type !== 'leftright' && outer.parent.isLastSibling === true) outer = outer.parent;
  return outer !== atom && outer.parent?.type === 'leftright' && outer.parent.rightDelim === '?' ? outer : null;
}

/** How many digits end at `offset` after a digit, an e and a sign (`10e-49`): 0 when that is not what stands there. */
export function digitsAfterE(atomAt, offset) {
  const value = (i) => String(atomAt(i)?.value ?? '');
  let i = offset;
  while (i > 0 && /^\d$/.test(value(i))) i -= 1;
  return i < offset && i > 2 && /^[-+−]$/.test(value(i)) && value(i - 1) === 'e' && /^\d$/.test(value(i - 2)) ? offset - i : 0;
}

/**
 * How many digits stand between the space of `1 2` and the caret, kept on the
 * field from key to key: the space sets it, a digit in its place adds one,
 * anything else ends it.
 */
function fractionDigits(field, key) {
  const mark = field.apWhole;
  const here = field.position;
  const next = mark && here === mark.at + mark.digits;
  field.apWhole = undefined;
  if (key === ' ') field.apWhole = { at: here, digits: 0 };
  else if (next && /^\d$/.test(key)) field.apWhole = { at: mark.at, digits: mark.digits + 1 };
  return key === '/' && next ? mark.digits : 0;
}

/** Mends 3 to 11. True when the key was taken; a script it finished is left and the key goes on to MathLive. */
export function mendScriptKey(field, event) {
  if (event.key === 'Shift') return false;
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing || event.key?.length !== 1) {
    field.apWhole = undefined;
    return false;
  }
  try {
    const whole = fractionDigits(field, event.key);
    const model = field._mathfield?.model;
    if (!model || typeof model.at !== 'function' || typeof model.offsetOf !== 'function') return false;
    const [start, end] = field.selection?.ranges?.[0] ?? [];
    const atom = model.at(Math.max(start ?? field.position, end ?? field.position));
    if (/^[)\]]$/.test(event.key) && start === end) {
      const outer = insideOpenFence(atom);
      const after = outer ? model.offsetOf(outer) : 0;
      if (after > 0) {
        field.position = after;
        return false;
      }
    }
    if (event.key === '/' && start === end) {
      const at = end ?? field.position;
      const isDigit = (i) => /^\d$/.test(model.at(i)?.value ?? '');
      const mixed = whole > 0 && Array.from({ length: whole + 1 }, (_, i) => at - i).every(isDigit) ? whole : 0;
      const digits = mixed || digitsAfterE((i) => model.at(i), at);
      if (digits) field.selection = { ranges: [[(end ?? field.position) - digits, end ?? field.position]], direction: 'forward' };
      if (digits) return false;
    }
    if (event.key === '^' && start === end) {
      const prime = onlyPrime(atom);
      if (prime) field.position = model.offsetOf(prime);
      return Boolean(prime);
    }
    if (event.key === '(') {
      const log = emptyLogBase(atom);
      if (log && log !== field.apLogBase) {
        // The box goes, so that the base is empty and not left to fill.
        field.insert('', { selectionMode: 'after' });
        field.executeCommand('moveAfterParent');
        return false;
      }
    }
    if (start !== end && !(end - start === 1 && atom?.type === 'placeholder')) return false;
    if (event.key === '_') {
      const log = emptyLogBase(atom);
      if (log) field.apLogBase = log;
      return Boolean(log);
    }
    if (event.key === ' ') return start === end && atom?.parent?.type === 'leftright';
    const named = start === end ? nameLeft(event.key, atom, field.apNames) : null;
    if (named) {
      const after = model.offsetOf(named);
      if (after > 0) {
        field.position = after;
        // Or the k typed in the subscript and this g are still read as `kg`.
        field._mathfield.flushInlineShortcutBuffer?.();
      }
      return false;
    }
    const name = scriptLeft(event.key, atom, field.apLogBase);
    const offset = name ? model.offsetOf(name) : 0;
    if (offset > 0) field.position = offset;
    return false;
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

/** Mend one field as it is typed in. Once per field. `names`: the item's own (subscriptNames in field-settings.mjs). */
export function mendField(field, { names = [] } = {}) {
  if (!field || field.apMended) return;
  field.apNames = names;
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
    if (mendLimitKey(field, event) || mendScriptKey(field, event)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { capture: true });
}
