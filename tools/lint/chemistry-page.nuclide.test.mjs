// The `nuclide` row's closing sentence (chemistry-page.mjs, lint 8).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { shortcodes } from '../lib/content.mjs';
import { PAGE_LINTS, PAGE_LINTS_ON } from './chemistry-page.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const item = (answer, question, extra = {}) => ({ kind: 'textin', index: 0, params: { answer, question, answerForm: 'formula', ...extra } });
const BOTH = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
const MASS = 'Type the mass number before the symbol, as in 14C.';

test('a nuclide key\'s stem ends with the sentence that says how its numbers are typed', () => {
  const run = PAGE_LINTS['nuclide-closing'];
  assert.ok(run, 'nuclide-closing is a lint');
  const lead = 'Write a symbol for the following neutral isotope: the alkali metal with 11 protons and a mass number of 23.';
  // Sound: each key under its own sentence.
  assert.deepEqual(run('', [item('²³₁₁Na', `${lead} ${BOTH}`)]), []);
  assert.deepEqual(run('', [item('¹³³Cs⁺', `Write the symbol for the following ion. ${MASS}`)]), []);
  // Carbon-14 keyed: another nuclide is the example.
  assert.deepEqual(run('', [item('¹⁴₆C', `${lead} Type the mass number, then the atomic number after an underscore, before the symbol: ^23_11Na.`)]), []);
  assert.deepEqual(run('', [item('¹⁴C', `${lead} Type the mass number before the symbol, as in 23Na.`)]), []);
  // Hits: no sentence, the other key's sentence, the sentence not last, the example the key.
  assert.equal(run('', [item('²³₁₁Na', lead)]).length, 1, 'no closing');
  assert.equal(run('', [item('²³₁₁Na', `${lead} ${MASS}`)]).length, 1, 'both numbers keyed under the mass-number sentence');
  assert.equal(run('', [item('¹³³Cs⁺', `${lead} ${BOTH}`)]).length, 1, 'a mass number alone under the two-number sentence');
  assert.equal(run('', [item('²³₁₁Na', `${BOTH} ${lead}`)]).length, 1, 'the sentence is not the stem\'s end');
  assert.equal(run('', [item('¹⁴₆C', `${lead} ${BOTH}`)]).length, 1, 'the example is the key');
  assert.equal(run('', [item('¹⁴C', `${lead} ${MASS}`)]).length, 1, 'the example is the key');
  assert.equal(run('', [item('²³₁₁Na', `${lead} Type the mass number, then the atomic number after an underscore, before the symbol: ^129_54Xe.`)]).length, 1, 'another example where carbon-14 is not the answer');
  assert.match(run('', [item('²³₁₁Na', lead)])[0].message, /\^14_6C\./);
  // Not read: a formula with no mass number, another form, another kind.
  assert.deepEqual(run('', [item('Na⁺', lead)]), []);
  assert.deepEqual(run('', [item('²³₁₁Na', lead, { answerForm: 'equation' })]), []);
  assert.deepEqual(run('', [{ ...item('²³₁₁Na', lead), kind: 'selfcheck' }]), []);
});

test('nuclide-closing is on for a Chemistry page', () => {
  assert.ok(PAGE_LINTS_ON.includes('nuclide-closing'));
  const page = '---\ntitle: T\n---\n\n## Practice\n\n{{< textin\n  question="Write the symbol of the isotope with 11 protons and 12 neutrons."\n  answer="²³₁₁Na"\n  answerForm="formula"\n  hint="Add the protons and neutrons."\n>}}\n';
  const errors = lintLeaks(page, 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/05-the-periodic-table.md').errors;
  assert.ok(errors.some((error) => error.includes('Type the mass number, then the atomic number after an underscore')), 'lintLeaks runs it');
});

test('every nuclide key of the book closes with its sentence (the sweep: 0 hits)', () => {
  const walk = (dir) => readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith('.md') ? [full] : [];
  });
  let keys = 0;
  for (const file of walk(path.join(repositoryRoot, 'content/physical-sciences/chemistry'))) {
    const text = readFileSync(file, 'utf8');
    const items = [...shortcodes(text, 'textin')].map((sc) => ({ kind: 'textin', ...sc }));
    keys += items.filter((entry) => entry.params.answerForm === 'formula' && /^[⁰¹²³⁴-⁹]/.test(String(entry.params.answer ?? ''))).length;
    assert.deepEqual(PAGE_LINTS['nuclide-closing'](text, items), [], path.relative(repositoryRoot, file));
  }
  assert.ok(keys >= 8, `the book's nuclide keys are read (${keys})`);
});
