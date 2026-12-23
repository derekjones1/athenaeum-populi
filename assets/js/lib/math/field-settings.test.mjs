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
