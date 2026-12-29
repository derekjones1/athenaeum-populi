import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bookProfileOf } from '../lib/books.mjs';
import { lintHugo } from './lints.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { LANDING_BULLET, REVIEW_LINTS, VECTOR_TYPING_LINE, landingBullet, reviewLead, sourceReviewSets } from './physics-review.mjs';

const PAGE = 'content/physical-sciences/physics-1/02-vectors/chapter-review.md';
const SECTION = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const LANDING = 'content/physical-sciences/physics-1/02-vectors/_index.md';
const sound = readFileSync(fileURLToPath(new URL('../fixtures/physics-review-specimen.md', import.meta.url)), 'utf8');
/** The messages one lint gives on a text, its items read as lintLeaks reads them. */
const run = (name, text, filename = PAGE, options) => REVIEW_LINTS[name](text, itemsOf(text), filename, options).map((hit) => hit.message);
const itemsOf = (text) => [...text.matchAll(/\{\{< (fillin|selfcheck|multiplechoice|textin|sortbins)\b([\s\S]*?)>\}\}/g)]
  .map((m) => ({ kind: m[1], index: m.index, params: Object.fromEntries([...m[2].matchAll(/(\w+)="((?:[^"\\]|\\.)*)"/g)].map((p) => [p[1], p[2]])) }));
const swap = (from, to, text = sound) => { const out = text.replace(from, () => to); assert.notEqual(out, text); return out; };

test('the sound page passes every lint, and no lint reads another page or a fragment', () => {
  for (const name of Object.keys(REVIEW_LINTS)) {
    assert.deepEqual(run(name, sound), [], name);
    if (name !== 'review-landing-bullet') assert.deepEqual(run(name, 'Text.\n\n### Heading\n', PAGE), [], `${name}: a fragment`);
    assert.deepEqual(run(name, sound.replace('## Key equations', '## Summary'), SECTION), [], `${name}: a section page`);
  }
});

test('review-title, review-source, review-description-ending: the frontmatter names the chapter of the folder', () => {
  const three = PAGE.replace('02-vectors', '03-motion-along-a-straight-line');
  for (const name of ['review-title', 'review-source', 'review-description-ending']) assert.equal(run(name, sound, three).length, 1, name);
  assert.equal(run('review-source', swap('source_review: "2"', 'source_review: 2')).length, 1, 'quoted');
  assert.equal(run('review-source', swap('source_review: "2"', "source_review: '2'")).length, 0);
});

test('review-weight: one past the source\'s numbered sections; silent without the collection', () => {
  const count = () => 4;
  assert.deepEqual(run('review-weight', sound, PAGE, { count }), []);
  assert.match(run('review-weight', swap('weight: 5', 'weight: 3'), PAGE, { count })[0], /has 4 numbered sections, so .* weight is 5/);
  assert.deepEqual(run('review-weight', swap('weight: 5', 'weight: 3'), PAGE, { count: () => null }), []);
});

test('review-lead: one paragraph, the page\'s own', () => {
  assert.equal(run('review-lead', swap(reviewLead(2), reviewLead(3))).length, 1);
  assert.equal(run('review-lead', swap(reviewLead(2), `${reviewLead(2)}\n\nMore words.`)).length, 1);
  assert.equal(run('review-lead', swap(`${reviewLead(2)}\n`, '')).length, 1);
  assert.equal(run('review-lead', swap(reviewLead(2), reviewLead(2).replace(' and the problems', '\nand the problems'))).length, 0, 'a wrapped line');
});

test('review-headings: the three, in order, each once, each with its material', () => {
  const problems = /## Challenge problems[\s\S]*?(?=---\n\n<small>)/.exec(sound)[0];
  assert.deepEqual(run('review-headings', swap(problems, '')), [], 'a chapter with no Challenge set (Chapter 8)');
  assert.match(run('review-headings', swap(problems, '## Challenge problems\n\n'))[0], /holds no exercise/);
  assert.match(run('review-headings', swap('## Challenge problems', '## Additional problems'))[0], /repeated or out of order/);
  assert.match(run('review-headings', swap('## Key equations', '## Practice'))[0], /no Summary, Key terms, or Practice/);
  assert.match(run('review-headings', `${sound}\n#### Deeper\n`)[0], /headings only/);
});

test('review-key-equations: one table and a Source note, one formula to a cell', () => {
  const row = '| Commutative law | $\\vec{\\mathbf{A}} + \\vec{\\mathbf{B}} = \\vec{\\mathbf{B}} + \\vec{\\mathbf{A}}$ |';
  const swapRow = (to) => run('review-key-equations', swap(row, to));
  assert.match(swapRow('| Commutative law | $a$ and $b$ |')[0], /not one inline formula/);
  assert.match(swapRow('| Commutative law | $$a$$ |')[0], /not one inline formula/);
  assert.match(swapRow('|  | $a$ |')[0], /has no name/);
  assert.match(swapRow('|  | $a$ |')[0], /stay one cell, never rows of their own: `\$\\begin\{cases\} … \\end\{cases\}\$` where it draws a brace, `\$\\begin\{aligned\}/, 'the message says the rule (physics.md, "The Chapter Review page"), not a split');
  assert.deepEqual(swapRow('| Commutative law | $\\begin{cases} a = b \\\\ c = d \\end{cases}$ |'), [], 'a stacked cell set as one is sound');
  assert.match(swapRow(`${row}\n\nA sentence.`).join('\n'), /one table and nothing else/);
  assert.deepEqual(swapRow('| Commutative law | $a = b \\quad \\text{(constant } a\\text{)}$ |'), []);
  assert.deepEqual(run('review-key-equations', swap('\n## Additional problems', '\n*Source note:* the source prints the limit of the acceleration wrongly.\n\n## Additional problems')), []);
  const table = /\| Name \|[\s\S]*?\n\n/.exec(sound)[0];
  assert.match(run('review-key-equations', swap(table, ''))[0], /holds no table/);
  assert.match(run('review-key-equations', swap(table, '| Name | Equation |\n|---|---|\n\n'))[0], /has no rows/);
  assert.match(run('review-key-equations', swap('|---|---|\n', '')).join('\n'), /no `\| --- \| --- \|` row/);
});

test('review-items-placed, review-no-callout: items under the problem headings, nothing boxed', () => {
  const item = '{{< fillin question="Find it." answer="2" hint="Look." >}}\n\n';
  assert.equal(run('review-items-placed', swap('## Key equations', `${item}## Key equations`)).length, 1);
  assert.equal(run('review-items-placed', swap('## Challenge problems', `${item}## Challenge problems`)).length, 0);
  assert.equal(run('review-no-callout', swap('## Challenge problems', '## Challenge problems\n\n{{< callout type="warning" >}}\nx\n{{< /callout >}}')).length, 1);
});

test('review-footer: the source\'s chapter, its key-equations page, its authors, the free original', () => {
  const chapters = [{ number: 2, title: "Newton's Vectors" }];
  assert.match(run('review-footer', sound, PAGE, { chapters })[0], /the chapter is "Newton's Vectors"/);
  assert.deepEqual(run('review-footer', swap('Chapter 2: Vectors]', 'Chapter 2: Newton’s Vectors]'), PAGE, { chapters }), [], 'the page\'s apostrophe');
  assert.deepEqual(run('review-footer', sound, PAGE, { chapters: [] }), [], 'a chapter not on disk is not compared');
  assert.equal(run('review-footer', swap('Samuel J. Ling, ', '')).length, 1);
  assert.equal(run('review-footer', swap('Access the original for free at', 'Read it at')).length, 1);
});

test('vector-typing-line: once, word for word, directly above the first vector item', () => {
  const vector = '{{< fillin question="Find the vector. Enter it." answer="\\langle 1.0,2.0\\rangle" answerForm="sig-figs:2 last-digit:0" hint="Look." >}}';
  const at = '## Challenge problems\n';
  assert.match(run('vector-typing-line', swap(at, `${at}\n${vector}\n`))[0], /no typing line directly above it/);
  assert.deepEqual(run('vector-typing-line', swap(at, `${at}\n${VECTOR_TYPING_LINE}\n\n${vector}\n\n${vector}\n`)), []);
  assert.match(run('vector-typing-line', swap(at, `${at}\n${VECTOR_TYPING_LINE}\n\nText.\n\n${vector}\n`)).join('\n'), /directly above/);
  assert.match(run('vector-typing-line', swap(at, `${at}\n${VECTOR_TYPING_LINE}\n\n${vector}\n\n${VECTOR_TYPING_LINE}\n\n${vector}\n`)).join('\n'), /stands once/);
  assert.match(run('vector-typing-line', swap(at, `${at}\n${VECTOR_TYPING_LINE.replace('No hats', 'Hats')}\n\n${vector}\n`))[0], /word for word/);
});

test('vector-typing-line: a numbered Physics section is held to it too, and no other book', () => {
  const page = readFileSync(new URL('../../content/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector.md', import.meta.url), 'utf8');
  const section = 'content/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector.md';
  assert.deepEqual(run('vector-typing-line', page, section), [], 'Section 2.2 as it stands');
  const without = page.replace(`${VECTOR_TYPING_LINE}\n`, () => '');
  assert.notEqual(without, page, 'Section 2.2 carries the line');
  assert.match(run('vector-typing-line', without, section)[0], /no typing line directly above it/);
  assert.deepEqual(run('vector-typing-line', without, 'content/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane.md'), [], 'a Calculus page is not this rule\'s');
});

test('vector-typing-line: a Physics Knowledge Check carries the line once, under the heading of its first vector item', () => {
  const CHECK = 'content/physical-sciences/physics-1/knowledge-check-01-04.md';
  const vector = '{{< fillin question="Find the vector. Enter it." answer="\\langle 1.0,2.0\\rangle" answerForm="sig-figs:2 last-digit:0" >}}';
  const number = '{{< fillin question="Find the length. Enter it in meters." answer="5.0" answerForm="sig-figs:2 last-digit:0" >}}';
  const check = (...blocks) => ['---\ntitle: "Knowledge Check: Chapters 1–4"\n---', '## Chapter 2: Vectors', '### 2.1 Scalars and Vectors', number, '### 2.2 Coordinate Systems', ...blocks].join('\n\n');
  const said = (...blocks) => run('vector-typing-line', check(...blocks), CHECK).join('\n');
  assert.equal(said(VECTOR_TYPING_LINE, vector, vector), '');
  assert.equal(said(number), '', 'a check with no vector item carries none');
  assert.match(said(vector), /no typing line directly above it/);
  assert.match(said(VECTOR_TYPING_LINE, number), /stands on a page with no vector item/);
  assert.match(said(VECTOR_TYPING_LINE, number, vector), /directly above/, 'above the item, not only its section');
  assert.match(said(VECTOR_TYPING_LINE, vector, '### 2.3 Algebra of Vectors', VECTOR_TYPING_LINE, vector), /stands once/);
  assert.match(run('vector-typing-line', check(VECTOR_TYPING_LINE, '### 2.3 Algebra of Vectors', vector), CHECK).join('\n'), /directly above/, 'a heading between them');
  assert.ok(lintLeaks(check(vector), CHECK).errors.some((error) => /no typing line/.test(error)), 'through npm run lint');
  assert.deepEqual(run('vector-typing-line', check(vector), 'content/math/calculus-volume-3/knowledge-check-01-04.md'), []);
});

test('review-landing-bullet: word for word, and last', () => {
  const landing = (...bullets) => `---\ntitle: Vectors\n---\n\n## Sections\n\n${bullets.join('\n')}\n\n---\n\n<small>x</small>\n`;
  const section = '- **Scalars and Vectors** — what each is.';
  assert.deepEqual(run('review-landing-bullet', landing(section, LANDING_BULLET), LANDING), []);
  assert.deepEqual(run('review-landing-bullet', landing(section), LANDING), [], 'a chapter with no page yet');
  assert.match(run('review-landing-bullet', landing(LANDING_BULLET, section), LANDING)[0], /is the last of/);
  assert.match(run('review-landing-bullet', landing(section, '- **Chapter Review** — more problems.'), LANDING)[0], /word for word/);
  assert.match(run('review-landing-bullet', landing(section, LANDING_BULLET.replace('Chapter Review', 'Chapter 2 Review')), LANDING)[0], /word for word/);
  // The landing's description rule passes over the bullet, which names no topic.
  const errors = lintLeaks(`---\ntitle: Vectors\ndescription: Scalars and vectors.\nsource_chapter: "2"\n---\n\n## Sections\n\n${section}\n${LANDING_BULLET}\n`, LANDING).errors;
  assert.deepEqual(errors.filter((error) => /Chapter Review/.test(error)), []);
});

test('review-landing-bullet: it names the sets the source chapter keys (Chapter 8 has no Challenge Problems)', () => {
  const EIGHT = 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/_index.md';
  const landing = (bullet) => `---\ntitle: Energy\n---\n\n## Sections\n\n${bullet}\n`;
  const BOTH = ['review-additional-problems', 'review-challenge'];
  const ONE = '- **Chapter Review** — the chapter’s key equations and its Additional Problems.';
  assert.equal(landingBullet(BOTH), LANDING_BULLET);
  assert.equal(LANDING_BULLET, '- **Chapter Review** — the chapter’s key equations and its Additional and Challenge Problems.');
  assert.equal(landingBullet(['review-additional-problems']), ONE);
  const said = (bullet, held, file = EIGHT) => run('review-landing-bullet', landing(bullet), file, { sets: () => held });
  assert.deepEqual(said(ONE, ['review-additional-problems']), []);
  assert.match(said(LANDING_BULLET, ['review-additional-problems'])[0], /word for word, `- \*\*Chapter Review\*\* — the chapter’s key equations and its Additional Problems\.`/);
  assert.match(said(ONE, BOTH)[0], /Additional and Challenge Problems/);
  assert.deepEqual(said(LANDING_BULLET, BOTH), []);
  // With the checkout absent nothing says which: either wording, and no third.
  assert.deepEqual([said(ONE, null), said(LANDING_BULLET, null)], [[], []]);
  assert.match(said('- **Chapter Review** — more problems.', null)[0], /word for word/);
});

test('the sets a chapter keys are read from the pinned source', { skip: !existsSync(new URL('../../sources/openstax/osbooks-university-physics-bundle/modules', import.meta.url)) && !process.env.ATHENAEUM_REQUIRE_SOURCES && 'run npm run source:fetch first' }, () => {
  const book = bookProfileOf(LANDING);
  assert.deepEqual(sourceReviewSets(book, 8), ['review-additional-problems']);
  for (const chapter of [1, 2, 7, 17]) assert.deepEqual(sourceReviewSets(book, chapter), ['review-additional-problems', 'review-challenge'], `Chapter ${chapter}`);
});

test('the leak rules read the problem headings as they read Practice', () => {
  // A reveal that prints the key of the text-in after it.
  const page = (title) => `---\ntitle: x\n---\n\n## ${title}\n\n{{< selfcheck question="Why is it zero?" hint="Look at the ends." >}}\nThe skater’s displacement is zero because he ends where he began.\n===CHECKS===\nends where he began\n{{< /selfcheck >}}\n\n{{< textin question="The straight line from start to end is the ____." answer="displacement" hint="Reread the opening." >}}\n`;
  const said = (title, filename) => lintLeaks(page(title), filename).errors.map((error) => error.replace(/^L\d+: /, '')).filter((error) => /displacement/.test(error));
  assert.ok(said('Practice', SECTION).length > 0, 'the leak is one');
  assert.deepEqual(said('Additional problems', PAGE), said('Practice', SECTION));
});

test('the section rules that read the kind of page read this one', () => {
  const errors = (text) => [...lintHugo(text, PAGE, { loadPracticeIndex: () => new Map() }).errors, ...lintLeaks(text, PAGE).errors];
  const under = (item, footer = '') => {
    const page = swap('## Challenge problems\n', `## Challenge problems\n\n${item}\n`);
    return errors(footer ? swap('Changes: ', `Changes: ${footer}; `, page) : page);
  };
  const reports = (item, pattern, footer) => assert.ok(under(item, footer).some((error) => pattern.test(error)), `${pattern}\n${under(item, footer).join('\n')}`);
  const hint = / hint/;
  reports('{{< fillin question="Find the mass in kilograms." answer="2" >}}', hint);
  reports('{{< textin question="The skater’s path is a ____." answer="circle" >}}', hint);
  reports('{{< selfcheck question="Why is that so?" >}}\nBecause it is a sum.\n===CHECKS===\nnames the sum\n{{< /selfcheck >}}', hint);
  reports('{{< multiplechoice question="Is force a vector?" answer="1" >}}\nyes\nno\n{{< /multiplechoice >}}', hint);
  reports('{{< selfcheck question="Why is that so?" hint="Look at the sum." >}}\nBecause it is a sum.\n{{< /selfcheck >}}', /rubric|checkpoint/i);
  reports('{{< fillin question="Use the method of [the chapter on vectors](/physical-sciences/physics-1/02-vectors/). Find the mass in kilograms." answer="2" hint="Look." >}}', /landing/);
  const figure = (eager) => `{{< mediafigure src="/media/physics-1/x.webp" alt="A graph of speed." width="800" height="600"${eager} >}}`;
  reports(figure(''), /first figure is not eager/);
  reports(figure(' eager="true"'), /footer does not say "re-encoded as WebP"/);
  assert.ok(!under(figure(' eager="true"'), 'its figure re-encoded as WebP, with alt text written from the artwork').some((error) => /first figure|footer does not say "re-encoded/.test(error)));
});
