import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// chemistry-prep.py is driven as a subprocess against a throwaway fixture
// bundle (CHEM_BUNDLE points it away from sources/openstax), as its
// Anatomy and Physiology sibling is.

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'chemistry-prep.py');

const example = (id, heading) => `<example id="${id}">
<para id="${id}-p"><title>An Example</title>A 4.25-L flask contains 3.46 mol CO<sub>2</sub> at 229 °C. Calculate the pressure:</para>
<para id="${id}-s"><title>Solution</title>Worked.</para>
<para id="${id}-c"><title>${heading}</title>
A 560-mL flask contains 21.3 g N<sub>2</sub> at 145 °C. Calculate the pressure of N<sub>2</sub>:</para>
<para id="${id}-a">(a) from the ideal gas law</para>
<para id="${id}-b">(b) from the van der Waals equation</para>
<note id="${id}-n">
<title>Answer:</title>
<para id="${id}-k">(a) 46.562 atm; (b) 46.594 atm</para>
</note>
</example>`;

const MODULE = `<document>
<title>Non-Ideal Gas Behavior</title>
<metadata><md:abstract><list><item>Describe the van der Waals equation</item></list></md:abstract></metadata>
<content>
${example('ex1', 'Check your Learning')}
${example('ex2', 'Check Your Learning')}
<section class="exercises"><title>Exercises</title></section>
</content>
</document>`;

test('keys reads a Check Your Learning whatever the capitals of its title (9.6 prints "Check your Learning")', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'chemistry-prep-'));
  try {
    mkdirSync(path.join(bundle, 'modules', 'm00001'), { recursive: true });
    writeFileSync(path.join(bundle, 'modules', 'm00001', 'index.cnxml'), MODULE, 'utf8');
    const out = execFileSync('python3', [SCRIPT, 'keys', 'm00001'], { encoding: 'utf8', env: { ...process.env, CHEM_BUNDLE: bundle } });
    const checks = out.match(/CHECK YOUR LEARNING:/g) ?? [];
    assert.equal(checks.length, 2, 'both examples\' Check Your Learning are read, the lower-case title included');
    assert.doesNotMatch(out, /no Check Your Learning \/ Answer pair found/);
    assert.match(out, /ANSWER \(source key\): \(a\) 46\.562 atm; \(b\) 46\.594 atm/);
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});

// December 1, 2026: 14.3's Example 5 titles its Check Your Learning "Check
// Your Learning." — with a period — and every reader missed the unit.
test('keys reads a Check Your Learning whose title ends with a period (14.3\'s Example 5)', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'chemistry-prep-'));
  try {
    mkdirSync(path.join(bundle, 'modules', 'm00001'), { recursive: true });
    writeFileSync(path.join(bundle, 'modules', 'm00001', 'index.cnxml'), MODULE.replace('Check your Learning', 'Check Your Learning.'), 'utf8');
    const out = execFileSync('python3', [SCRIPT, 'keys', 'm00001'], { encoding: 'utf8', env: { ...process.env, CHEM_BUNDLE: bundle } });
    assert.equal((out.match(/CHECK YOUR LEARNING:/g) ?? []).length, 2, 'the titled-with-a-period one is read');
    assert.doesNotMatch(out, /no Check Your Learning \/ Answer pair found/);
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});

// December 2, 2026: 16.2's "Predicting the Sign of Δ<emphasis>S</emphasis>"
// (and 16.4's "What’s “Free” about ΔG?") hold markup, and the inventory's
// headings list, reading a title as [^<]*, dropped them whole.
test('inventory and keys list a section title that holds markup (16.2\'s "Predicting the Sign of ΔS")', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'chemistry-prep-'));
  try {
    mkdirSync(path.join(bundle, 'modules', 'm00001'), { recursive: true });
    mkdirSync(path.join(bundle, 'collections'), { recursive: true });
    writeFileSync(path.join(bundle, 'collections', 'chemistry-2e.collection.xml'),
      '<col:collection><col:content><col:subcollection><md:title>Thermodynamics</md:title><col:module document="m00001"/></col:subcollection></col:content></col:collection>', 'utf8');
    writeFileSync(path.join(bundle, 'modules', 'm00001', 'index.cnxml'), MODULE.replace('<section class="exercises">',
      '<section id="s1"><title>Entropy and Microstates</title></section>\n<section id="s2">\n<title>Predicting the Sign of Δ<emphasis effect="italics">S</emphasis></title></section>\n<section class="exercises">'), 'utf8');
    const env = { ...process.env, CHEM_BUNDLE: bundle };
    const inventory = execFileSync('python3', [SCRIPT, 'inventory', '1'], { encoding: 'utf8', env });
    assert.match(inventory, /headings: \['Entropy and Microstates', 'Predicting the Sign of ΔS', 'Exercises'\]/);
    const keys = execFileSync('python3', [SCRIPT, 'keys', 'm00001'], { encoding: 'utf8', env });
    assert.match(keys, / - Predicting the Sign of ΔS \| id="s2"/);
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});

test('keys reads a module whose objectives block is empty (19.1\'s `<md:abstract/>`)', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'chemistry-prep-'));
  try {
    mkdirSync(path.join(bundle, 'modules', 'm00001'), { recursive: true });
    const bare = MODULE.replace(/<md:abstract>[\s\S]*?<\/md:abstract>/, '<md:abstract/>');
    assert.notEqual(bare, MODULE, 'the fixture has an abstract to empty');
    writeFileSync(path.join(bundle, 'modules', 'm00001', 'index.cnxml'), bare, 'utf8');
    const out = execFileSync('python3', [SCRIPT, 'keys', 'm00001'], { encoding: 'utf8', env: { ...process.env, CHEM_BUNDLE: bundle } });
    assert.match(out, /## OBJECTIVES \(md:abstract\)\n \(none: the module has no objectives\)/);
    assert.match(out, /## COUNTS/);
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});
