/**
 * A calculus page has `## Key terms` wherever its module has a `<glossary>`,
 * at least one entry a definition. Volume 2's 5.4 was authored and passed
 * `verify-section` without the section; its checker found it (December 22,
 * 2026). The check is on for the calculus books (docs/subjects/calculus.md,
 * "The CNXML, element by element").
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const map = JSON.parse(readFileSync('data/openstax/source-map.json', 'utf8'));
const sections = map.sections.filter((s) => s.bundle === 'calculus-bundle');

test('every calculus page lists its module\'s glossary as Key terms', () => {
  assert.ok(sections.length > 0, 'the map holds calculus sections');
  const problems = [];
  for (const { localPath, moduleId } of sections) {
    const cnxml = `sources/openstax/osbooks-calculus-bundle/modules/${moduleId}/index.cnxml`;
    if (!existsSync(localPath) || !existsSync(cnxml)) continue;
    const page = readFileSync(localPath, 'utf8');
    if (/^authoring_status:\s*scaffolded/m.test(page) || !/^## Practice$/m.test(page)) continue; // a stub
    const glossary = /<glossary>([\s\S]*?)<\/glossary>/.exec(readFileSync(cnxml, 'utf8'))?.[1] ?? '';
    const defined = (glossary.match(/<definition\b/g) ?? []).length;
    const section = /^## Key terms\n([\s\S]*?)(?=^## |\n<small>)/m.exec(page)?.[1];
    const listed = (section?.match(/^- \*\*/gm) ?? []).length;
    if (defined > 0 && section === undefined) problems.push(`${localPath}: no "## Key terms" (${moduleId} defines ${defined})`);
    // More is allowed: 3.6's glossary runs "trapezoidal rule" into the entry
    // before it, and the page gives it its own (disclosed in its footer).
    else if (listed < defined) problems.push(`${localPath}: ${listed} key term(s), ${moduleId} defines ${defined}`);
  }
  assert.deepEqual(problems, []);
});
