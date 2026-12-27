import assert from 'node:assert/strict';
import test from 'node:test';
import { fieldSettings, holdsXi } from './field-settings.mjs';

const R = String.raw;
const defaults = { xi: R`\xi`, pi: R`\pi`, int: R`\int` };

test('xi is x and i in the field, unless the item has a ξ', () => {
  assert.equal('xi' in fieldSettings({ answer: R`\langle x,y\rangle` }, defaults).inlineShortcuts, false);
  for (const item of [{ answer: R`2\xi` }, { answer: '2', accept: 'ξ' }, { answer: '2', question: R`Find $\xi.$` }]) {
    assert.equal(fieldSettings(item, defaults).inlineShortcuts.xi, R`\xi`);
  }
  assert.equal(holdsXi(R`\xinot`, undefined, 'xi'), false);
  assert.equal(defaults.xi, R`\xi`, 'the defaults are not changed');
});

test("the page's own shortcuts are added to MathLive's", () => {
  const { inlineShortcuts } = fieldSettings({ answer: 'x' }, defaults);
  assert.equal(inlineShortcuts.pi, R`\pi`);
  assert.equal(inlineShortcuts.sint, R`\sin t`);
  assert.equal(inlineShortcuts.csch, R`\operatorname{csch}`);
});

test('3e-2 is three times e less two where the key writes e', () => {
  const template = (answer) => fieldSettings({ answer }).scientificNotationTemplate;
  for (const answer of [R`3e-2+\frac{1}{2}\sin(1)`, 'ye^x', R`\frac{e}{2}`]) assert.equal(template(answer), null);
  for (const answer of [R`6.777\times10^{8}`, R`\sec\theta`, R`5\text{ meters}`, '']) assert.equal(template(answer), R`#1\times10^{#2}`);
});

test('a measured quantity keeps its exponent open', () => {
  assert.equal(fieldSettings({ answer: '1', form: 'sig-figs:4 scientific-notation' }).smartSuperscript, false);
  assert.equal(fieldSettings({ answer: '1', form: 'decimal' }).smartSuperscript, true);
  assert.equal(fieldSettings({ answer: '1' }).smartSuperscript, true);
});

test('a field that asks a dimension has no shortcut spelled in its letters (Physics 1 §1.4)', () => {
  const defaults = { lt: '<', 'lt=': R`\leq`, gt: '>', mm: R`\operatorname{mm}`, '-lt': R`\prec`, theta: R`\theta`, '*': R`\cdot` };
  const dimension = fieldSettings({ answer: 'LT^{-1}', question: 'Enter the dimension of $v$ as a product of powers of L, M, and T.' }, defaults).inlineShortcuts;
  for (const name of ['lt', 'lt=', 'gt', 'mm', '-lt']) assert.equal(name in dimension, false, name);
  for (const name of ['theta', '*']) assert.equal(dimension[name], defaults[name], name);
  assert.equal(fieldSettings({ answer: 'x<3', question: 'Solve.' }, defaults).inlineShortcuts.lt, '<');
});

test('`mi` is m times i where a vector\'s components hold m, and the mile elsewhere (Physics 1\'s Chapter 5 Review, 107(a))', () => {
  const defaults = { mi: R`\operatorname{mi}`, mm: R`\operatorname{mm}` };
  const has = (answer) => 'mi' in fieldSettings({ answer }, defaults).inlineShortcuts;
  assert.equal(has(R`\langle \frac{5.00}{m},\frac{3.00}{m}\rangle`), false);
  for (const answer of [R`\langle 3.0,-4.0\rangle`, R`\langle \sum t,\min t\rangle`, '3', 'mg', undefined]) assert.equal(has(answer), true, answer);
});
