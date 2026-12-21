import test from 'node:test';
import assert from 'node:assert/strict';
import { strayDollarHits } from './stray-dollar.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const page = (body) => ['---', 'title: "A $ in the title is frontmatter"', '---', '', body, ''].join('\n');

test('a paragraph with an odd count of unescaped $ is a stray', () => {
  // Calculus Volume 1, Chapter 5's footer (December 20, 2026).
  const footer = '<small>Adapted from OpenStax. Parts are not asked;$ exercises with several asks are split, $x$ kept.</small>';
  const hits = strayDollarHits(page(footer));
  assert.equal(hits.length, 1);
  assert.match(hits[0].excerpt, /^<small>Adapted from OpenStax/);
  assert.equal(hits[0].count, 3);
  // The error is reported on the scoped book, and not elsewhere.
  const stray = (filename) => lintLeaks(page(footer), filename).errors.filter((e) => /unescaped "\$", an odd number/.test(e)).length;
  assert.equal(stray('content/math/calculus-volume-1/05-integration/01-x.md'), 1);
  assert.equal(stray('content/life-health-sciences/biology/01-x/01-y.md'), 0);
});

test('closed spans, money, code, display blocks, comments, and tags are no stray', () => {
  const body = [
    'Let $u=x^2$ and $du=2x\\,dx$, which costs \\$5.',
    '',
    'A span may cross a line: $a +',
    'b$ in one paragraph.',
    '',
    '$$\\int_a^b f(x)\\,dx$$',
    '',
    'Code `$` and a fence:',
    '```',
    'echo $HOME',
    '```',
    '',
    '<!-- a $ in a comment -->',
    '{{< fillin question="Find $x$." answer="2" >}}',
    'Inner prose with $y$.',
    '{{< /fillin >}}',
    '{{< apfigure kind="graph" >}}',
    '{"ariaLabel":"costs $3"}',
    '{{< /apfigure >}}',
  ].join('\n');
  assert.deepEqual(strayDollarHits(page(body)), []);
});

test('a span left open in a paragraph is a stray even when the next paragraph opens one', () => {
  // Two paragraphs of one $ each: each is odd on its own, though the page's count is even.
  assert.equal(strayDollarHits(page('Opens $x here.\n\nAnd $y here.')).length, 2);
  // A tag ends a paragraph as a blank line does.
  assert.equal(strayDollarHits(page('Opens $x here.\n{{< callout >}}\nAnd $y here.\n{{< /callout >}}')).length, 2);
});

test('question=, hint=, and answerDisplay= values are read on their own', () => {
  const hits = strayDollarHits(page('{{< textin question="Find $x." hint="Use $y$." answer="2" >}}'));
  assert.deepEqual(hits.map((h) => h.param), ['textin question']);
  assert.deepEqual(strayDollarHits(page('{{< fillin question="Pay \\$5 for $x$." answerDisplay="$2$" answer="2" >}}')), []);
});
