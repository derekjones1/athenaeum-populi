/**
 * The on-screen keyboard's first layout, with a key for a subscript.
 *
 * MathLive's own numeric layout has the subscript only behind Shift on the
 * exponent key and in the long-press variants of x, where nobody finds it,
 * and a touch device has no `_` to type: Calculus Volume 3 chapter 7 asks
 * some thirty answers with `c_1` and `c_2` in them (December 23, 2026).
 * The key stands under the exponent key, where MathLive has ∀ (with ∃ behind
 * Shift) — no answer on the site holds either. It lowers a box after what
 * stands before the caret and puts the caret in it; the keyboard's
 * right-arrow key leaves the subscript, as the hardware one does
 * (fraction-caret.mjs has the line for a caret left there).
 *
 * The e key is the other change (E_KEY below). The rest is MathLive
 * 0.110.0's layout, key for key: MathLive does not export it, so it is copied
 * here, and keyboard-layout.test.mjs reads the installed MathLive's own and
 * fails when the two differ in anything but those two keys. After an upgrade, copy the new one. This module imports nothing:
 * fill-in.js is in the bundle every page loads.
 */

/** The key's accessible name and its tooltip; MathLive would otherwise name it by its LaTeX. */
export const SUBSCRIPT_KEY_NAME = 'subscript';

export const SUBSCRIPT_KEY = Object.freeze({
  latex: '#@_{#?}',
  class: 'hide-shift',
  tooltip: SUBSCRIPT_KEY_NAME,
});

/**
 * MathLive's e key writes `\\exponentialE`, and the exponent key tapped after
 * it raises nothing: the box hangs on an empty place and what is tapped next
 * stands on the line (e, exponent, x came out `\\exponentialE x^{}`; typed in
 * Chrome, December 23, 2026, MathLive's own layout the same). The key here
 * writes the letter, as a hardware keyboard does and as the e of the letters
 * layout does, and the exponent goes on it. Shift and the long press are
 * MathLive's.
 */
export const E_KEY = Object.freeze({
  latex: "\\exponentialE",
  insert: 'e',
  shift: "\\ln",
  variants: Object.freeze(["\\exp", "\\times 10^{#?}", "\\ln", "\\log_{10}", "\\log", "\\lg", "\\operatorname{lb}"]),
});

/** What MathLive has in that place. */
export const REPLACED_KEY_LATEX = '\\forall';

export const NUMERIC_LAYOUT = {
  label: "123",
  labelClass: "MLK__tex-math",
  tooltip: "keyboard.tooltip.numeric",
  rows: [
    [
      {"latex":"x","shift":"y","variants":["y","z","t","r","x^2","x^n","x^{#?}","x_n","x_i","x_{#?}",{"latex":"f(#?)","class":"small"},{"latex":"g(#?)","class":"small"}]},
      {"latex":"n","shift":"a","variants":["i","j","p","k","a","u"]},
      "[separator-5]",
      "[7]",
      "[8]",
      "[9]",
      "[/]",
      "[separator-5]",
      E_KEY,
      {"latex":"\\imaginaryI","variants":["\\Re","\\Im","\\imaginaryJ","\\Vert #0 \\Vert"]},
      {"latex":"\\pi","shift":"\\sin","variants":["\\prod",{"latex":"\\theta","aside":"theta"},{"latex":"\\rho","aside":"rho"},{"latex":"\\tau","aside":"tau"},"\\sin","\\cos","\\tan"]},
    ],
    [
      {"label":"<","latex":"<","class":"hide-shift","shift":{"latex":"\\le","label":"≤"}},
      {"label":">","latex":">","class":"hide-shift","shift":{"latex":"\\ge","label":"≥"}},
      "[separator-5]",
      "[4]",
      "[5]",
      "[6]",
      "[*]",
      "[separator-5]",
      {"class":"hide-shift","latex":"#@^2}","shift":"#@^{\\prime}}"},
      {"latex":"#@^{#0}}","class":"hide-shift","shift":"#@_{#?}"},
      {"class":"hide-shift","latex":"\\sqrt{#0}","shift":{"latex":"\\sqrt[#0]{#?}}"}},
    ],
    [
      "[(]",
      "[)]",
      "[separator-5]",
      "[1]",
      "[2]",
      "[3]",
      "[-]",
      "[separator-5]",
      {"latex":"\\int^{\\infty}_{0}\\!#?\\,\\mathrm{d}x","class":"small hide-shift","shift":"\\int","variants":[{"latex":"\\int_{#?}^{#?}","class":"small"},{"latex":"\\int","class":"small"},{"latex":"\\iint","class":"small"},{"latex":"\\iiint","class":"small"},{"latex":"\\oint","class":"small"},"\\mathrm{d}x",{"latex":"\\dfrac{\\mathrm{d}}{\\mathrm{d} x}","class":"small"},{"latex":"\\frac{\\partial}{\\partial x}","class":"small"},"\\partial"]},
      SUBSCRIPT_KEY,
      {"label":"[backspace]","width":1},
    ],
    [
      {"label":"[shift]","width":2},
      "[separator-5]",
      "[0]",
      "[.]",
      "[=]",
      "[+]",
      "[separator-5]",
      "[left]",
      "[right]",
      {"label":"[action]","width":1},
    ],
  ],
};

/** The site's layouts, for `mathVirtualKeyboard.layouts`: MathLive's four, the first with the subscript key and the e that takes an exponent. */
export const KEYBOARD_LAYOUTS = [NUMERIC_LAYOUT, 'symbols', 'alphabetic', 'greek'];
