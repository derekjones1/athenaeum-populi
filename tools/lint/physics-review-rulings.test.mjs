import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { chemistryLintRegistries, lintLeaks } from './lints-leaks.mjs';
import { CONSISTENCY_LINTS } from './consistency.mjs';
import { runsOnPhysics } from './physics-rulings.mjs';
import { REVIEW_GATE_RULINGS, REVIEW_NAMED_RULINGS, runsOnReviewPage } from './physics-review-rulings.mjs';

const RULINGS = ['on', 'off', 'own'];
const REVIEW = 'content/physical-sciences/physics-1/02-vectors/chapter-review.md';
const SECTION = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';

test('every named lint that runs on a Physics page is ruled for the Chapter Review page', () => {
  const named = [
    ...chemistryLintRegistries().flatMap(([lints]) => Object.keys(lints)).filter(runsOnPhysics),
    ...Object.keys(CONSISTENCY_LINTS),
  ];
  assert.deepEqual(named.filter((name) => !(name in REVIEW_NAMED_RULINGS)), [], 'rule it in tools/lint/physics-review-rulings.mjs: on, off, or own');
  assert.deepEqual(Object.keys(REVIEW_NAMED_RULINGS).filter((name) => !named.includes(name)), [], 'a ruling names a lint that runs on Physics');
  for (const [name, { ruling, why }] of Object.entries(REVIEW_NAMED_RULINGS)) {
    assert.ok(RULINGS.includes(ruling), name);
    assert.ok(why.trim().length >= 20, `${name}: the ruling says why`);
  }
});

test('a name ruled off or own is skipped on the page; one ruled on runs', () => {
  const hits = (text, page, pattern) => lintLeaks(text, page).errors.filter((error) => pattern.test(error)).length;
  const terms = '---\ntitle: x\n---\n\n## Key terms\n\n**scalar quantity**\n: a number with a unit\n';
  assert.equal(runsOnReviewPage('key-terms-form'), false);
  assert.ok(hits(terms, SECTION, /Key terms: /) > 0);
  assert.equal(hits(terms, REVIEW, /Key terms: /), 0);
  const tilde = '---\ntitle: x\n---\n\nA speed of (~$10^{3}$ m/s) here.\n';
  assert.ok(hits(tilde, REVIEW, /~/) > 0, 'tilde-outside-math is ruled on');
});

/* A line of a lint that asks what kind of page it reads. Comments, imports,
 * and message text are not read; a tests file, this page's own lints, and
 * graded-block.mjs, which is the answer, are not either. */
const GATE = /sectionOfPage\(|reviewChapterOf\(|isChapterLanding\(|isRegularSection|isTextbookPage|isNumberedSection|isChapterIndex\b|isAppendixPage\)|isChapterReview\)|isKnowledgeCheckText =|source_section|source_chapter\b|_index|gradedBlock|gradedGroupStarts|## Practice|=== 'Practice'|\+Practice|Practice\\b|Key equations|\\d\{2\}-|\\d\\d-/;
/** `[{ line, code }]`: a file's lines with its comments blanked. */
function codeLines(source) {
  const blank = (match) => match.replace(/[^\n]/g, ' ');
  return source
    .replace(/^[ \t]*\/\*[\s\S]*?\*\//gm, blank)
    .replace(/^[ \t]*\/\/[^\n]*$/gm, blank)
    .replace(/^(?:import|export) [^;]*? from '[^']*';$/gm, blank)
    .split('\n').map((code, i) => ({ line: i + 1, code }));
}
/** A gate named only in the words of a message is no gate. */
const asksThePage = (code) => GATE.test(code.replace(/`(?:[^`\\]|\\[\s\S])*`|'(?:[^'\\\n]|\\.)* (?:[^'\\\n]|\\.)*'/g, (said) => (/_index\.md: |\\\\d/.test(said) ? said : "''")));

function gates() {
  const directory = new URL('./', import.meta.url);
  const out = {};
  for (const file of readdirSync(directory).sort()) {
    if (!file.endsWith('.mjs') || file.endsWith('.test.mjs') || /^(?:physics-review|physics-review-rulings|physics-rulings|graded-block|lint-all)\.mjs$/.test(file)) continue;
    const lines = codeLines(readFileSync(new URL(file, directory), 'utf8')).filter(({ code }) => asksThePage(code));
    if (lines.length) out[file] = lines;
  }
  return out;
}

test('every line of a lint that asks the kind of page is ruled for the Chapter Review page', () => {
  const found = gates();
  const unruled = Object.entries(found).flatMap(([file, lines]) => lines
    .filter(({ code }) => !(REVIEW_GATE_RULINGS[file] ?? []).some(([piece]) => code.includes(piece)))
    .map(({ line, code }) => `${file}:${line} ${code.trim().slice(0, 150)}`));
  assert.deepEqual(unruled, [], 'rule it in tools/lint/physics-review-rulings.mjs');
  const stale = Object.entries(REVIEW_GATE_RULINGS).flatMap(([file, rows]) => rows
    .filter(([piece]) => !(found[file] ?? []).some(({ code }) => code.includes(piece))).map(([piece]) => `${file}: ${piece}`));
  assert.deepEqual(stale, [], 'a ruling names a line that exists');
  for (const [file, rows] of Object.entries(REVIEW_GATE_RULINGS)) {
    for (const [piece, ruling, why] of rows) {
      assert.ok(RULINGS.includes(ruling), `${file}: ${piece}`);
      assert.ok(why.trim().length >= 15, `${file}: ${piece}`);
    }
  }
});

test('the scan reads a gate and passes over a comment, an import, and a message', () => {
  const read = (source) => codeLines(source).filter(({ code }) => asksThePage(code)).map(({ line }) => line);
  assert.deepEqual(read("  if (sectionOfPage(filename)) run();\n"), [1]);
  assert.deepEqual(read("const x = /^## Practice$/m.exec(text);\n"), [1]);
  assert.deepEqual(read("// `## Practice`\n/* sectionOfPage(x) */\nimport { sectionOfPage } from './x.mjs';\nerr(0, `section has no \\`## Practice\\` block`);\n"), []);
});
