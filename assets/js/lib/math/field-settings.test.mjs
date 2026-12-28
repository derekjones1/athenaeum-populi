import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fieldSettings, holdsXi, subscriptNames } from './field-settings.mjs';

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

// Physics 1's Chapter 6 Review, Problem 125 (December 27, 2026).
test('the names a letter typed next cannot belong to: one-letter subscripts, where the key writes one', () => {
  const question = R`…the blocks is $\mu_\text{k}$. If $M$ = 1.0 kg, find $a$ in terms of $F$, $\mu_\text{k}$, and $g$.`;
  assert.deepEqual(fieldSettings({ answer: R`\frac{F}{4}-\mu_k g`, question }).names, [R`\mu_k`]);
  for (const writing of [R`\mu_k g`, R`\mu_{k}g`, R`\mu_{\text{k}}g`, R`\mu_\text{k}g`, R`\mu_\mathrm{k}g`]) assert.deepEqual(subscriptNames({ answer: writing }), [R`\mu_k`], writing);
  // A name of the stem's is left as the key's is, and tells nothing apart.
  assert.deepEqual(subscriptNames({ answer: R`\mu_k g`, question: R`$\mu_\text{s}$ and $\mu_\text{k}$` }), [R`\mu_k`, R`\mu_s`]);
  assert.deepEqual(subscriptNames({ answer: '3', question }), [], 'the key writes none');
  // A longer subscript of the item starts with it: the learner may be going on.
  assert.deepEqual(subscriptNames({ answer: 'a_n=a_{n-1}+9' }), []);
  assert.deepEqual(subscriptNames({ answer: 'v_a', question: R`$v_{\text{avg}}$` }), []);
  // Digits, labels, and what is no name.
  for (const answer of ['v_0t', R`v_{\text{avg}}`, R`\log_b(4)`, R`\int_a^b x`, R`\lim_{n}`, '', undefined]) assert.deepEqual(subscriptNames({ answer }), [], answer);
});

test('`mu` is μ after a letter too where the key writes μ', () => {
  const own = { after: 'nothing+digit', value: R`\mu` };
  assert.equal(fieldSettings({ answer: R`\frac{F}{4}-\mu_k g` }, { mu: own }).inlineShortcuts.mu, R`\mu`);
  for (const answer of ['mu', R`\multimap`, undefined]) assert.equal(fieldSettings({ answer }, { mu: own }).inlineShortcuts.mu, own, answer);
  // The kilogram stays a shortcut there.
  assert.equal(fieldSettings({ answer: R`\mu_k g` }, { kg: 'kg' }).inlineShortcuts.kg, 'kg');
});

test('every Greek letter of the key is made after a letter too, `btau` as `mu` was', () => {
  const own = (name) => ({ after: 'nothing+digit', value: `\\${name}` });
  const defaults = Object.fromEntries(['tau', 'rho', 'phi', 'omega', 'eta'].map((name) => [name, own(name)]));
  const made = (answer) => fieldSettings({ answer }, defaults).inlineShortcuts;
  assert.equal(made(R`\frac{m^{2}g}{b}\left(1-e^{-b\tau/m}\right)`).tau, R`\tau`);
  assert.equal(made(R`\frac{A\rho H^2}{2}`).rho, R`\rho`);
  assert.equal(made(R`\rho\cos\varphi=6`).phi, R`\phi`, 'the letter MathLive writes, not the key’s');
  // A letter the key does not hold keeps MathLive's own condition, and so does one inside another's name.
  for (const [answer, name] of [[R`b\tau`, 'rho'], ['btau', 'tau'], [R`b\beta\theta`, 'eta'], [undefined, 'tau']]) assert.deepEqual(made(answer)[name], own(name), `${name} of ${answer}`);
});

test('a Greek letter of the key is the macro MathLive itself writes for its name, for every letter', () => {
  const source = readFileSync(new URL('../../../../node_modules/mathlive/mathlive.mjs', import.meta.url), 'utf8');
  const table = /\bINLINE_SHORTCUTS = (\{\n[\s\S]*?\n\});/.exec(source)?.[1];
  assert.ok(table, 'MathLive’s own table of shortcuts');
  const own = new Function(`return ${table}`)();
  const names = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'kappa', 'lambda', 'mu', 'nu', 'rho', 'sigma', 'tau', 'phi', 'chi', 'psi', 'omega'];
  for (const name of names) {
    const macro = own[name].value ?? own[name];
    assert.equal(typeof macro, 'string', name);
    for (const written of [`\\${name}`, `\\var${name}`]) assert.equal(fieldSettings({ answer: `b${written} x` }, own).inlineShortcuts[name], macro, written);
  }
  assert.equal(own.phi.value, R`\phi`);
});

test('`gt` is g times t where the key multiplies them, and the relation everywhere else', () => {
  const made = (answer) => fieldSettings({ answer }, { gt: '>' }).inlineShortcuts.gt;
  for (const answer of [R`h-\frac{m_1gt^{2}}{2(m_1+m_2)}`, 'v_0-gt', R`\frac{1}{2}t^2g`]) assert.equal(made(answer), undefined, answer);
  for (const answer of ['x>3', R`t>g`, R`t\geq g`, R`\sin t`, R`\text{gt}`, '4', undefined]) assert.equal(made(answer), '>', answer);
});
