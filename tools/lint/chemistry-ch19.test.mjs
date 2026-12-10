// The lints the chapter 19 lessons asked for (chemistry-ch19.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CH19_LINTS, CH19_LINTS_ON, rubricEmphasis, sourceNoteBeforeIntroducedFigure } from './chemistry-ch19.mjs';
import { shortcodes } from '../lib/content.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const itemsOf = (text) => ['fillin', 'multiplechoice', 'textin', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (rule, text) => rule(text, itemsOf(text));
const selfcheck = (model, ...checks) => `{{< selfcheck question="Draw the cis isomer of [Co(NH₃)₄Cl₂]⁺." hint="h" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const figure = '{{< mediafigure src="chemistry/CNX_Chem_19_02_NaCl" kind="diagram" alt="A drawing." >}}\nCaption.\n{{< /mediafigure >}}\n';

test('a rubric clause holds no Markdown emphasis (19.1, 19.2)', () => {
  const hits = run(rubricEmphasis, selfcheck('The *cis* isomer has the two chlorides adjacent.', 'the two chloride ligands are *cis* to each other', 'NaCl(*s*) precipitates', 'the **trans** isomer is not drawn', 'the _cis_ form'));
  assert.equal(hits.length, 4, 'an italic word, an italic state symbol, bold, and underscores');
  assert.match(hits[0].message, /rubric clause "the two chloride ligands are \*cis\* to each other" holds Markdown emphasis/);
  assert.deepEqual(run(rubricEmphasis, selfcheck('The *cis* isomer has the two chlorides adjacent.', 'the two chloride ligands are cis to each other', 'NaCl(s) precipitates', 'the rate is $k[\\ce{A}]^2 * 2$', 'K_sp of $\\ce{AgCl}$ is small', '2 × 3 = 6 and 4 * 5 = 20')), [], 'the model answer may carry emphasis; plain clauses, math, an underscore inside a word, and a lone asterisk are no emphasis');
  assert.deepEqual(run(rubricEmphasis, '{{< selfcheck question="q" hint="h" >}}\nThe *cis* isomer.\n{{< /selfcheck >}}\n'), [], 'no rubric');
});

test('a Source note does not stand between a paragraph that introduces a figure and the figure (19.2)', () => {
  const intro = 'The ion pair forms the ionic formula unit NaCl (shown in the figure below). Transition metals do not bond this way.\n\n';
  const note = '*Source note:* the source prints the structure from PubChem.\n\n';
  const hits = sourceNoteBeforeIntroducedFigure(`${intro}${note}${figure}`);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /Source note stands between the paragraph that introduces the figure below and the figure/);
  assert.equal(sourceNoteBeforeIntroducedFigure(`Examples are shown below.\n\n${note}${figure}`).length, 1, '"shown below"');
  assert.deepEqual(sourceNoteBeforeIntroducedFigure(`${intro}${figure}\n${note}`), [], 'the note after the figure, as 19.2 now prints it');
  assert.deepEqual(sourceNoteBeforeIntroducedFigure(`The dip noted above stands.\n\n${note}${figure}`), [], 'a paragraph that introduces no figure below');
  assert.deepEqual(sourceNoteBeforeIntroducedFigure(`{{< selfcheck question="Using the value of k given below." hint="h" >}}\nx\n{{< /selfcheck >}}\n\n${note}${figure}`), [], 'an item, not a paragraph, before the note');
  assert.deepEqual(sourceNoteBeforeIntroducedFigure(`${intro}${note}More prose.\n\n${figure}`), [], 'a note followed by prose, not a figure');
});

test('the lints are registered, and each is measured on every Chemistry page', () => {
  assert.deepEqual(Object.keys(CH19_LINTS), ['rubric-emphasis', 'source-note-before-introduced-figure']);
  for (const name of CH19_LINTS_ON) assert.ok(CH19_LINTS[name], name);
  // rubric-emphasis is off: 13.3 and 13.4 carry one clause each (Derek's to fix).
  assert.ok(!CH19_LINTS_ON.includes('rubric-emphasis'), 'off-by-list until 13.3:254 and 13.4:568 are fixed');
  assert.ok(CH19_LINTS_ON.includes('source-note-before-introduced-figure'), 'on since December 10, 2026');
  const page = `---\ntitle: X\n---\n\nThe unit NaCl is shown in the figure below.\n\n*Source note:* the source's drawing is PubChem's.\n\n${figure}`;
  const { errors } = lintLeaks(page, 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md');
  assert.ok(errors.some((e) => /Source note stands between/.test(e)), 'on: lints-leaks.mjs runs it');
});

test('the finished book: the off lint\'s hits are the two the lessons named, the on lint has none', () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const book = path.join(here, '..', '..', 'content', 'physical-sciences', 'chemistry');
  const files = [];
  const walk = (dir) => { for (const name of readdirSync(dir)) { const p = path.join(dir, name); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.md')) files.push(p); } };
  walk(book);
  const found = { 'rubric-emphasis': [], 'source-note-before-introduced-figure': [] };
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const name of Object.keys(found)) {
      for (const hit of CH19_LINTS[name](text, itemsOf(text), file)) found[name].push(`${path.relative(book, file)}:${text.slice(0, hit.index).split('\n').length}`);
    }
  }
  assert.deepEqual(found['source-note-before-introduced-figure'], []);
  assert.deepEqual(found['rubric-emphasis'].sort(), [
    '13-fundamental-equilibrium-concepts/03-shifting-equilibria-le-chateliers-principle.md:254',
    '13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md:568',
  ]);
});
