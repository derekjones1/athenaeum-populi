// The `sourcePrint` field of DISCLOSED_DEVIATIONS (Chemistry): the value the
// source prints where the page keys another, which the content lint
// `corrected-key-source-value` (tools/lint/chemistry-ch18.mjs) reads. Every
// Chemistry `key` entry carries one or is listed below with its reason, so a
// new entry cannot arrive without the decision; each differs from the
// entry's `key`; and each is printed in the pinned module's own solution for
// its exercise. That last test is skipped by name where the bundle is not
// checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISCLOSED_DEVIATIONS } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { bundleSourceDirectory, loadSourceLock } from '../lib/openstax-source.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHEMISTRY = 'content/physical-sciences/chemistry/';
const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.page.startsWith(CHEMISTRY) && entry.kind === 'key');
const name = (entry) => `${entry.page.slice(CHEMISTRY.length)} ${entry.exercise}${entry.key === undefined ? '' : ` key ${entry.key}`}`;

// The entries whose source prints no numeral or formula for the item.
const WITHOUT = new Map([
  ['20-organic-chemistry/02-alcohols-and-ethers.md fs-idm20515632(e)', 'a name: the source prints "l,2,3-trihydroxypropane"'],
  ['07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md fs-idp67177072(e)', 'a word: the source prints "trigonal bypyramidal"'],
  ['07-chemical-bonding-and-molecular-geometry/02-covalent-bonding.md fs-idm28148800(e)', 'a series of symbols ("Ba, H, As, N, O"), not one value or formula'],
  ['09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md fs-idp10418864#check(a)', 'a range read from a graph ("about 17–18 mL"), not one value'],
  ['12-kinetics/06-reaction-mechanisms.md fs-idm20987200(c)', 'a unit ("mol² L⁻² min⁻¹"), not a numeral or formula'],
  ['14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md fs-idp3008704(a) key 0.0092', 'the source\'s value is the key; only its label "[HClO⁻]" is misprinted'],
  ['15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md fs-idp14499248(a) key 0.031', 'the source\'s value is the key; only its label "[Ti⁺]" is misprinted'],
  ['15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md fs-idp14499248(d) key 0.051', 'the source\'s value is the key; only its label "[C₂)₄²⁻]" is misprinted'],
  ['15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md fs-idp12990000(a) key decreases', 'a word: the source prints "increase"'],
  ['15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md fs-idp12990000(b) key increases', 'a word: the source prints "decrease"'],
  ['15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md fs-idp12990000(d) key increases', 'a word: the source prints "decrease"'],
  ['15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md fs-idp12990000(e) key no effect', 'a word: the source prints "increase"'],
  ['19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md fs-idp39161552(b)', 'a name: the source prints "tetraaminecopper(II) ion"'],
  ['19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md fs-idp39161552(c)', 'a name: the source prints "tetraaminedibromocobalt(III) sulfate"'],
  ['19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md fs-idp39161552(d)', 'a name: the source prints "tetraamineplatinum(II) tetrachloroplatinate(II)"'],
  ['19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md fs-idp39161552(f)', 'a name: the source prints "diaminedibromopalladium(II)"'],
  ['19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md fs-idp39161552(h)', 'a name: the source prints "diaminedichlorozinc(II)"'],
  ['20-organic-chemistry/02-alcohols-and-ethers.md fs-idm48177328#check', 'a name: the source prints "isopropylmethyl ether"'],
  ['20-organic-chemistry/02-alcohols-and-ethers.md fs-idm20515632(c)', 'a name: the source prints "ethanediol", which the item accepts'],
  ['21-nuclear-chemistry/01-nuclear-structure-and-stability.md fs-idm96451808(c)', 'a yes or no: the source answers by listing the parts that are yes, "(a), (b), (c), (d), and (e)"'],
]);

// A print folded for comparison: markup, sub- and superscripts (a signed
// subscript's sign included), spaces, and the dashes the source writes for a
// minus all to one spelling.
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const folded = (text) => String(text)
  .replace(/\\times/g, '×').replace(/\^\{([^{}]*)\}/g, '$1').replace(/[\^_{}\\]/g, '')
  .replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c))).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => String(SUP.indexOf(c)))
  .replace(/[⁺₊]/g, '+').replace(/[⁻₋–-]/g, '−').replace(/\s+/g, ' ');
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Whether `print` stands whole in `text`, both folded and spaces optional: no digit or point beside a numeral, no letter, digit, or charge beside a formula. */
function printedIn(print, text) {
  const needle = folded(print).replace(/ /g, '');
  const hay = folded(text);
  const numeral = /^[−\d]/.test(needle);
  const re = new RegExp([...needle].map(escapeRe).join(' ?'), 'g');
  for (const m of hay.matchAll(re)) {
    const before = hay[m.index - 1] ?? '';
    const after = hay.slice(m.index + m[0].length);
    if (numeral ? !/[\d.]/.test(before) && !/^(?:\d|\.\d)/.test(after) : !/[A-Za-z\d]/.test(before) && !/^[a-z\d+−]/.test(after)) return true;
  }
  return false;
}

test('every Chemistry key entry carries a sourcePrint or is listed with its reason', () => {
  const missing = entries.filter((entry) => entry.sourcePrint === undefined).map(name);
  assert.deepEqual(missing.filter((key) => !WITHOUT.has(key)), [], 'add a sourcePrint from the pinned solution, or list the entry here with why');
  assert.deepEqual([...WITHOUT.keys()].filter((key) => !missing.includes(key)), [], 'a listed entry that carries a sourcePrint (or no longer exists)');
  for (const entry of entries.filter((e) => e.sourcePrint !== undefined)) {
    assert.equal(typeof entry.sourcePrint, 'string', name(entry));
    assert.ok(!/[-–]/.test(entry.sourcePrint), `${name(entry)}: write the minus as U+2212`);
  }
  assert.ok(entries.filter((entry) => entry.sourcePrint !== undefined).length >= 161);
});

test('a sourcePrint differs from the key it supersedes', () => {
  for (const entry of entries.filter((e) => e.sourcePrint !== undefined && e.key !== undefined)) {
    assert.notEqual(folded(entry.sourcePrint), folded(entry.key), name(entry));
  }
  assert.ok(!printedIn('0.031', '0.0313') && !printedIn('0.031', '10.031') && printedIn('0.031', 'K_p = 0.031'), 'a whole numeral token');
  assert.ok(printedIn('5.9 × 10⁻⁷', '5.9 × 10^{−7} mol') && printedIn('−66.4', '–66.4 kJ') && printedIn('BF₄', '+ BF 4') && !printedIn('BF₄', 'BF₄⁻'));
  assert.ok(printedIn('¹₀n ⟶ ¹₁p + ⁰₊₁e', '^{1}_{0} n ⟶^{1}_{1} p +^{0}_{+1} e') && printedIn('⁸₅B ⟶ ⁸₄Be + ⁰₋₁e', '^{8}_{5} B ⟶^{8}_{4} B e +^{0}_{-1} e') && !printedIn('⁰₋₁e', '^{0}_{+1} e'), 'a nuclide\'s signed subscript read as its sign');
});

const lock = loadSourceLock(root);
const map = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-map.json'), 'utf8')).sections;
const sectionOf = (page) => map.find((section) => section.localPath === page);
const absent = [...new Set(entries.map((entry) => sectionOf(entry.page)?.bundle).filter(Boolean))]
  .filter((bundle) => !existsSync(bundleSourceDirectory(root, lock, bundle)));

test('every sourcePrint is printed in the pinned solution of its exercise', {
  skip: absent.length > 0 && `run npm run source:fetch first (not checked out: ${absent.join(', ')})`,
}, () => {
  const cache = new Map();
  for (const entry of entries.filter((e) => e.sourcePrint !== undefined)) {
    const section = sectionOf(entry.page);
    assert.ok(section, `${name(entry)}: the page is mapped`);
    if (!cache.has(entry.page)) {
      cache.set(entry.page, keyedUnits(readFileSync(path.join(bundleSourceDirectory(root, lock, section.bundle), 'modules', section.moduleId, 'index.cnxml'), 'utf8')));
    }
    const units = cache.get(entry.page);
    const own = units.filter((unit) => unit.id === entry.exercise);
    const solution = (own.length ? own : units.filter((unit) => unit.group === entry.exercise)).map((unit) => unit.answer).join(' ; ');
    assert.ok(solution, `${name(entry)}: the exercise has a solution in the pinned module`);
    assert.ok(printedIn(entry.sourcePrint, solution), `${name(entry)}: sourcePrint ${JSON.stringify(entry.sourcePrint)} is not printed in the pinned solution “${solution.slice(0, 160)}”`);
  }
});
