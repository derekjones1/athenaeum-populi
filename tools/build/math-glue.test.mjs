/**
 * What is held on one line with an inline formula
 * (layouts/_partials/math-glue-patterns.html), read from real Hugo output: a
 * site of one page, with the project's own hook and partials, whose body and
 * whose item text (`mathtext.html`) print the same sentence.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const hugo = { skip: spawnSync('hugo', ['version']).status !== 0 && 'Hugo is not installed here' };

/** Each sentence as the body and as an item's text render it: `{ body, item }`, a formula written `[M]`, a glue span `{…}`. */
function rendered(sentences) {
  const site = mkdtempSync(path.join(tmpdir(), 'math-glue-'));
  try {
    for (const directory of ['layouts/_partials', 'layouts/_markup']) cpSync(path.join(root, directory), path.join(site, directory), { recursive: true });
    mkdirSync(path.join(site, 'data/chemistry'), { recursive: true });
    cpSync(path.join(root, 'data/chemistry/elements.json'), path.join(site, 'data/chemistry/elements.json'));
    mkdirSync(path.join(site, 'content'));
    writeFileSync(path.join(site, 'hugo.toml'), `disableKinds = ["taxonomy", "term", "home", "section", "sitemap", "robotsTXT", "404"]\n${/\[markup\][\s\S]*?(?=\n# --- |\n\[params\])/.exec(readFileSync(path.join(root, 'hugo.toml'), 'utf8'))[0]}\n`);
    writeFileSync(path.join(site, 'layouts/page.html'), '<body>{{ partial "glue-math.html" .Content }}{{ range .Params.items }}<q>{{ partial "mathtext.html" . }}</q>{{ end }}</body>');
    writeFileSync(path.join(site, 'content/p.md'), `${JSON.stringify({ title: 'p', items: sentences }, null, 2)}\n\n${sentences.join('\n\n')}\n`);
    execFileSync('hugo', ['--source', site, '--quiet', '--cacheDir', path.join(site, 'cache')]);
    const html = readFileSync(path.join(site, 'public/p/index.html'), 'utf8');
    const read = (tag) => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))].map(([, inner]) => {
      // The formula's own markup out, then the glue spans' tags to braces.
      let text = inner.replace(/<span class="katex[^"]*">(?:(?!<span class="katex-html")[\s\S])*?<\/math><\/span><span class="katex-html"[^>]*>/g, '\u0001');
      while (text.includes('\u0001')) {
        const from = text.indexOf('\u0001');
        let depth = 2; // .katex and .katex-html are open
        let at = from + 1;
        for (const tagAt of text.slice(at).matchAll(/<(\/?)span\b[^>]*>/g)) {
          depth += tagAt[1] ? -1 : 1;
          if (!depth) { at += tagAt.index + tagAt[0].length; break; }
        }
        text = `${text.slice(0, from)}[M]${text.slice(at)}`;
      }
      const open = [];
      return text.replace(/<(\/?)(\w+)([^>]*)>/g, (_, close, name, rest) => {
        if (close) return open.pop() ? '}' : '';
        if (name === 'wbr') return '';
        open.push(/ap-math-glue/.test(rest));
        return open.at(-1) ? '{' : '';
      }).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|\u00a0/g, ' ').trim();
    });
    return { body: read('p'), item: read('q') };
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
}

const HELD = [
  ['It is larger for $|x|$ < 1), and then positive.', '{[M] < 1),}'],
  ['Read it where $x$ > 0.5 m of the start.', '{[M] > 0.5 m}'],
  ['The path is $x$ ≤ 4.88 m, and then flat.', '{[M] ≤ 4.88 m,}'],
  ['The path is $x$ ≥ 4.88 m, and then flat.', '{[M] ≥ 4.88 m,}'],
  ['The assumption $x$ ≪ 0.25 always holds.', '{[M] ≪ 0.25}'],
  ['At $x$ = ±6 cm the spring is still.', '{[M] = ±6 cm}'],
  // What was held before.
  ['The change is $q$ = −74.8 kJ; it is negative.', '{[M] = −74.8 kJ;}'],
  ['Find $q$ = ? for it.', '{[M] = ?}'],
];
const FREE = [
  ['Both $x$ < the limit and more.', '[M] < the'],
  ['Compare $x$ with the rest.', '[M] with'],
  ['Here $x$ ≥ $y$ always.', '[M] ≥ [M]'],
];

test('a value stays on the line of its symbol, whatever the relation between them, in the body and in an item', hugo, () => {
  const sentences = [...HELD, ...FREE].map(([sentence]) => sentence);
  const { body, item } = rendered(sentences);
  assert.equal(body.length, sentences.length);
  assert.equal(item.length, sentences.length);
  [...HELD, ...FREE].forEach(([sentence, want], at) => {
    assert.ok(body[at].includes(want), `body: ${sentence} → ${body[at]}`);
    assert.ok(item[at].includes(want), `item: ${sentence} → ${item[at]}`);
  });
  for (const [at] of FREE.entries()) assert.doesNotMatch(body[HELD.length + at] + item[HELD.length + at], /[{}]/, FREE[at][0]);
});
