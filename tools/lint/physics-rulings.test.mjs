import test from 'node:test';
import assert from 'node:assert/strict';
import { chemistryLintRegistries, lintLeaks } from './lints-leaks.mjs';
import { PHYSICS_LINT_RULINGS, runsOnPhysics } from './physics-rulings.mjs';

const CHEMISTRY_PAGE = 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md';
const PHYSICS_PAGE = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';

test('every named Chemistry lint is ruled for Physics, and every ruling names a lint', () => {
  const named = chemistryLintRegistries().flatMap(([lints]) => Object.keys(lints));
  assert.equal(new Set(named).size, named.length, 'a lint name is used by one registry only');
  const unruled = named.filter((name) => !(name in PHYSICS_LINT_RULINGS));
  assert.deepEqual(unruled, [], 'a lint added for Chemistry is ruled for Physics in tools/lint/physics-rulings.mjs: on, off, or adapt');
  const stale = Object.keys(PHYSICS_LINT_RULINGS).filter((name) => !named.includes(name));
  assert.deepEqual(stale, [], 'a ruling names a lint that exists');
  for (const [name, { ruling, why }] of Object.entries(PHYSICS_LINT_RULINGS)) {
    assert.ok(['on', 'off', 'adapt'].includes(ruling), `${name}: ruling is on, off, or adapt`);
    assert.ok(typeof why === 'string' && why.trim().length >= 10, `${name}: the ruling says why`);
  }
});

test('a lint ruled on runs on a Physics page; one ruled off or adapt does not', () => {
  // tilde-outside-math (chemistry-page.mjs) is ruled on.
  assert.equal(runsOnPhysics('tilde-outside-math'), true);
  const tilde = '---\ntitle: x\n---\n\nA speed of (~$10^{3}$ m/s) here.\n';
  const hit = (errors) => errors.filter((error) => /as a relation in the math/.test(error) || /~/.test(error)).length;
  assert.ok(hit(lintLeaks(tilde, CHEMISTRY_PAGE).errors) >= 1, 'Chemistry, as before');
  assert.ok(hit(lintLeaks(tilde, PHYSICS_PAGE).errors) >= 1, 'Physics');
  assert.equal(hit(lintLeaks(tilde, 'content/math/calculus-volume-1/01-functions-and-graphs/01-review-of-functions.md').errors), 0, 'a math page is not read');

  // order-closing (chemistry-ch12.mjs) is ruled off: "order of magnitude" is no reaction order.
  assert.equal(runsOnPhysics('order-closing'), false);
  const order = '---\ntitle: x\n---\n\n{{< fillin question="Roughly how many heartbeats are there in a lifetime? Enter the order of magnitude as a power of ten." answer="9" answerForm="whole-number" answerDisplay="$10^{9}$" hint="Estimate the beats in a minute first." >}}\n';
  assert.equal(lintLeaks(order, PHYSICS_PAGE).errors.filter((error) => /\border\b/i.test(error) && /reaction|overall/i.test(error)).length, 0);

  // A lint awaiting its adaptation does not run.
  for (const [name, { ruling }] of Object.entries(PHYSICS_LINT_RULINGS)) {
    assert.equal(runsOnPhysics(name), ruling === 'on', name);
  }
});
