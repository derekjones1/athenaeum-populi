import test from 'node:test';
import assert from 'node:assert/strict';
import { keystrokesFor } from './type-keys.mjs';

test('the keystrokes of a key are what a learner presses', () => {
  for (const [latex, keys] of [
    ['[0,\\infty)', '[0,oo)'],
    ['\\sin^{2}x', 'sin^2x'],
    ['\\sin^{-1}(\\frac{x}{3})+C', 'sin^-1(x/3→)+C'],
    ['\\sin^{2n}(x)', 'sin^(2n)→(x)'],
    ['\\log_{4}(16)', 'log_4(16)'],
    ['\\log_{4}0.125', 'log_4→0.125'],
    ['e^{5x/2}+1', 'e^(5x/2→)→+1'],
    ['x^{2}+1', 'x^2+1'],
    ['\\frac{\\ln3}{2}', '(ln3)/2'],
    ['\\frac{2}{3\\cos\\theta-\\sin\\theta}', '2/3costheta-sintheta'],
    ['\\frac{A\\rho H^2}{2}', '(A*rhoH^2)/2'],
    ['4\\pi\\rho\\sqrt{5}', '4pirhosqrt5'],
    ['k\\pi r^{4}', 'k pir^4'],
    ['2\\frac{1}{2}', '2 1/2'],
    ['x\\frac{1}{2}', 'x(1/2→)'],
    ['4-\\log y', '4-log y'],
    ['2\\log(x)+1', '2log(x)+1'],
    ['\\sqrt{2}+1', 'sqrt2→+1'],
    ['\\sum_{n=0}^{\\infty}x^{n}', 'sum_n=0→^oo→x^n'],
    ['30^\\circ', '30deg'],
    ['\\langle 1.7\\times10^{4},1.0\\times10^{4}\\rangle', '<1.7*10^4→,1.0*10^4→>'],
  ]) assert.equal(keystrokesFor(latex), keys, latex);
  assert.equal(keystrokesFor('\\sqrt[4]{\\varepsilon}'), null);
});
