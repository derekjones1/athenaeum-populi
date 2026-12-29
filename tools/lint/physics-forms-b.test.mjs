/** Five forms proposed at the end of Physics block 2, and the Greek letter of a self-check (physics-forms-b.mjs), and the list of sign claims (physics-sign-claims.mjs). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { footerSourceNameHits, frictionSubscriptHits, functionValueHits, lawArticleHits, physicsFormsBHits, picturePronounHits, selfcheckGreekHits } from './physics-forms-b.mjs';
import { twoLetterEnergyHits } from './physics-ch09.mjs';
import { signClaims } from './physics-sign-claims.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const raw = String.raw;
const PAGE = 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';

test('a bare KE or PE is refused in brackets too (proposal 1)', () => {
  for (const wrong of [raw`$W = \Delta(KE)$`, raw`$$E = (KE + PE)$$`, raw`$E = \left(PE\right)$`, raw`$[KE]$`, raw`$2KE+U$`]) assert.ok(twoLetterEnergyHits(wrong).length >= 1, wrong);
  assert.equal(twoLetterEnergyHits(raw`$$E = (KE + PE)$$`).length, 2);
  for (const right of [raw`$W = \Delta(K)$`, raw`$(v_\text{PE})$`, raw`$(v_{x,PE})$`, raw`$\overline{PE}$`, raw`$(E_\text{KE})$`, 'the energy (KE) of the source']) assert.equal(twoLetterEnergyHits(right).length, 0, right);
});

test('friction’s subscript is upright and lower case (6.2)', () => {
  const page = (math) => `The friction force:\n\n${math}\n`;
  for (const [wrong, form] of [
    [raw`$$f_k = \mu_kN$$`, 'k'], [raw`$f_s$`, 's'], [raw`$\mu_{s}$`, 's'], [raw`$\mu_S$`, 's'], [raw`$\mu_\text{K}$`, 'k'],
    [raw`$f_{\text{S}}$`, 's'], [raw`$f_\mathrm{K}$`, 'k'], [raw`$\vec{\mathbf{f}}_k$`, 'k'], [raw`$\mu_{k,1}$`, 'k'],
  ]) {
    const hits = frictionSubscriptHits(page(wrong));
    assert.equal(hits.length, wrong.startsWith('$$') ? 2 : 1, wrong);
    assert.ok(hits.at(-1).message.includes(`_\\text{${form}}`), hits.at(-1).message);
  }
  for (const right of [raw`$$f_\text{k} = \mu_\text{k}N$$`, raw`$\mu_{\text{s}}$`, raw`$\mu_0$`, raw`$\mu_\text{B}$`, raw`$f_\text{Sun}$`, raw`$\frac{k_s}{2}$`, raw`$f_\text{s}$`]) assert.equal(frictionSubscriptHits(page(right)).length, 0, right);
});

test('a typed key, a note on the source, and a source’s frequency are not friction’s subscript', () => {
  assert.equal(frictionSubscriptHits(raw`{{< fillin question="Find the friction in terms of $\mu_\text{k}$." answer="\frac{F}{4}-\mu_k g" accept="$\mu_k$" hint="h" >}}`).length, 0);
  assert.equal(frictionSubscriptHits(raw`{{< fillin question="Find the friction." answer="\mu_k g" answerDisplay="$\mu_k g$" hint="Use $f_k$." >}}`).length, 2, 'the display and the hint are shown');
  assert.equal(frictionSubscriptHits(raw`Friction.

*Source note:* the source prints $f_K$ here.

<small>Changes: $\mu_K$ is written $\mu_\text{k}$.</small>`).length, 0);
  assert.equal(frictionSubscriptHits(raw`The observed frequency is $f_s$.`).length, 0);
});

test('a hint names a conservation law with its article (9.3)', () => {
  const at = (hint) => lawArticleHits([{ kind: 'fillin', index: 0, params: { hint } }]);
  for (const wrong of ['Write conservation of momentum for the two carts.', 'Conservation of energy gives the speed.', 'Use the equation of conservation of energy.']) {
    assert.equal(at(wrong).length, 1, wrong);
    assert.match(at(wrong)[0].message, /Write the conservation of momentum for/);
  }
  for (const right of [
    'Write the conservation of momentum and the conservation of kinetic energy.', 'The conservation of energy gives the speed.', 'Use the law of conservation of energy.',
    'Use the conservation of energy, from Section 8.3 Conservation of Energy.', 'By Section 9.3 Conservation of Linear Momentum, the total is the same.', '',
  ]) assert.equal(at(right).length, 0, right);
  assert.equal(lawArticleHits([{ kind: 'sortbins', index: 0, params: {} }]).length, 0);
});

test('a function’s value is whole in math (3.1)', () => {
  for (const wrong of ['$x$(1.0 s)', '$v$($2.0$ s)', raw`$\vec{\mathbf{r}}$(0 s)`, '$v_x$(−1.5 s)', '$x$(1,200 s)', raw`$\theta$(2.0 s)`, '$x$(0)']) {
    assert.equal(functionValueHits(`The position ${wrong} is here.`).length, 1, wrong);
  }
  for (const right of [raw`$x(1.0\ \text{s})$`, '$b$(6.0, 1.6)', '$b$(300.0 m, 200.0 m, 100.0 m)', raw`$P_1$(2.500 m, $\pi/6$)`, '$A$(1,200 m, 3.0 m)', '$g$ (9.80 m/s²)', '$x$(see above)', raw`$2x$(1.0 s)`]) {
    assert.equal(functionValueHits(`The position ${right} is here.`).length, 0, right);
  }
});

test('a person in a picture takes no pronoun (9.1)', () => {
  const figure = (alt, longdesc = '') => `{{< mediafigure src="p/x" kind="diagram" alt="${alt}"${longdesc ? ` longdesc="${longdesc}"` : ''} >}}\nShe is in the caption.\n{{< /mediafigure >}}\n`;
  for (const wrong of ['A player with the ball at his feet.', 'A portrait. He has gray hair.', '(a) He runs.', 'He runs.', 'Beside her is a cart.', 'Two arrows start where she stands.', 'The cart is hers.']) {
    assert.equal(picturePronounHits(figure(wrong)).length, 1, wrong);
  }
  assert.equal(picturePronounHits(figure('A swimmer.', 'An arrow at her feet; another at her hand.')).length, 1, 'one report for one description');
  assert.match(picturePronounHits(figure('A swimmer.', 'An arrow at her feet.'))[0].message, /^the longdesc .*"her"/);
  for (const right of ['A player runs with the ball close in front.', 'Gases: H, N, O, F, Cl, He, Ne, Ar.', 'The mark on this arrow.', 'There the others stand; they hold a rope.']) {
    assert.equal(picturePronounHits(figure(right)).length, 0, right);
  }
});

test('the attribution keeps the source’s own name', () => {
  const footer = (name, before = '', changes = '') => `<small>This section is adapted from [${name}, Section 9.4: Types of Collisions](https://openstax.org/books/physics-1/pages/9-4) by its authors.${before} Changes: none.${changes}</small>`;
  assert.equal(footerSourceNameHits(footer('Physics 1')).length, 1);
  assert.equal(footerSourceNameHits(footer('University Physics Volume 1', ' Physics 1 is free.')).length, 1);
  assert.equal(footerSourceNameHits(footer('University Physics Volume 1')).length, 0);
  assert.equal(footerSourceNameHits(footer('University Physics Volume 1', '', ' A link goes to Physics 1.')).length, 0);
  assert.equal(footerSourceNameHits('This library calls it Physics 1.').length, 0);
});

test('a self-check sets a Greek letter as math in its question, its hint, and its model answer; a clause takes the letter (December 29, 2026)', () => {
  const selfcheck = (question, model, clause = 'the angle θ grows', hint = 'Look at the angle.') => `Text.\n\n{{< selfcheck question="${question}" hint="${hint}" >}}\n${model}\n===CHECKS===\n${clause}\n{{< /selfcheck >}}\n`;
  const said = (...parts) => selfcheckGreekHits(selfcheck(...parts)).map(({ message }) => message);
  const MATH = raw`The angle $\theta$ grows.`;
  assert.deepEqual(said(MATH, MATH), [], 'as math in both; the clause is not read');
  assert.deepEqual(said(MATH, MATH, 'the angle θ grows', raw`Look at $\theta$.`), [], 'as math in the hint');
  assert.equal(said(MATH, MATH, 'the angle θ grows', 'Look at θ.').length, 1, 'the hint is read');
  assert.match(said(MATH, MATH, 'the angle θ grows', 'Look at θ.')[0], /the Greek letter θ stands outside math in the hint — set it as math, `\$\\theta\$`/);
  const hinted = selfcheck(MATH, MATH, 'the angle θ grows', 'Look at θ.');
  assert.equal(hinted.slice(selfcheckGreekHits(hinted)[0].index)[0], 'θ', 'the hit is at the hint’s letter');
  assert.equal(said('Why does θ grow?', MATH).length, 1);
  assert.match(said('Why does θ grow?', MATH)[0], /the Greek letter θ stands outside math in the question — set it as math, `\$\\theta\$`/);
  assert.match(said(MATH, 'The angle θ grows.')[0], /in the model answer/);
  assert.equal(said('Why do θ and Δx grow?', 'Both μ and ω do.').length, 4);
  const text = selfcheck(MATH, 'One line.\n\nThe angle θ grows.');
  assert.equal(text.slice(selfcheckGreekHits(text)[0].index)[0], 'θ', 'the hit is at its letter');
  const figure = '{{< mediafigure src="p/x" kind="diagram" alt="An arrow at an angle labeled θ." longdesc="The angle θ is small." >}}\n@\n{{< /mediafigure >}}';
  assert.deepEqual(said(MATH, figure.replace('@', MATH)), [], 'an alt and a longdesc (5.6)');
  assert.equal(said(MATH, figure.replace('@', 'The angle θ.')).length, 1, 'a caption inside the model answer is text');
  assert.deepEqual(said('How far does a γ-ray go at 50 µm/s?', 'Through a 5 Ω and a $3$ kΩ resistor.'), [], 'a prefix of a name, a unit');
  assert.deepEqual(selfcheckGreekHits('The angle θ grows.\n\n{{< textin question="Name θ." answer="phase" hint="θ" >}}\n'), [], 'no self-check');
});

test('the list of sign claims holds each claim, its line, and its words, and never fails', () => {
  const page = 'Speed is always positive.\n\nThe kinetic energy can never be\nnegative, and a magnitude is always a positive scalar.\n\nIt is never\nnegative. It is positive.\n';
  assert.deepEqual(signClaims(page).map(({ line, claim }) => [line, claim]), [[1, 'always positive'], [3, 'never be negative'], [4, 'always a positive'], [6, 'never negative']]);
  assert.equal(signClaims(page)[0].context, 'Speed is ⟦always positive⟧.');
  assert.deepEqual(signClaims('The speed is not negative, and never positive.'), []);
  const tool = fileURLToPath(new URL('./physics-sign-claims.mjs', import.meta.url));
  const live = fileURLToPath(new URL('../../content/physical-sciences/physics-1/07-work-and-kinetic-energy/02-kinetic-energy.md', import.meta.url));
  const run = spawnSync(process.execPath, [tool, live], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /line \d+: .*⟦always positive⟧/);
  assert.equal(spawnSync(process.execPath, [tool], { encoding: 'utf8' }).status, 2, 'no page named');
});

test('the six are on for Physics, and for no other book', () => {
  const page = raw`The friction force is $f_k$, and $x$(1.0 s) is the place.

{{< mediafigure src="p/x" kind="diagram" alt="A player with the ball at his feet." >}}
{{< /mediafigure >}}

{{< fillin question="Find it." answer="2" answerForm="whole-number" answerDisplay="$2$" hint="Write conservation of momentum." >}}

{{< selfcheck question="Why does θ grow?" hint="Look." >}}
The force grows.
===CHECKS===
the force grows
{{< /selfcheck >}}

<small>Adapted from [Physics 1](https://openstax.org/x). Changes: none.</small>
`;
  const ours = /friction's subscript|without its article|argument of a function|takes no pronoun|calls the source "Physics 1"|the Greek letter θ stands outside math in the question/;
  const run = (file) => lintLeaks(page, file).errors.filter((error) => ours.test(error)).length;
  assert.equal(run(PAGE), 6);
  assert.equal(run(CHEMISTRY), 0);
  assert.equal(physicsFormsBHits('Text.', []).length, 0);
});
