/**
 * Run with:  node --test tools/lib/grader-options.test.mjs
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { REAL_VARIABLE_BOOKS, graderOptionsFor } from './grader-options.mjs';

const repo = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

test('a page of a listed book is graded over every real, however its path is written', () => {
  for (const file of [
    'content/math/calculus-volume-1/03-derivatives/06-the-chain-rule.md',
    '/Users/someone/site/content/math/calculus-volume-1/knowledge-check-01-03.md',
    'math/calculus-volume-1/03-derivatives/06-the-chain-rule.md',
    'content\\math\\calculus-volume-1\\03-derivatives\\06-the-chain-rule.md',
    'content/math/precalculus/03-polynomial-and-rational-functions/08-inverses-and-radical-functions.md',
    'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md',
  ]) assert.deepEqual(graderOptionsFor(file), { variables: 'real' }, file);
});

test('the algebra books keep the nonnegative convention, and so does a path that names no book', () => {
  for (const file of [
    'content/math/elementary-algebra/09-roots-and-radicals/02-simplify-square-roots.md',
    'content/math/intermediate-algebra/08-roots-and-radicals/02-simplify-radical-expressions.md',
    'content/math/prealgebra/05-decimals/07-simplify-and-use-square-roots.md',
    'content/math/calculus-volume-10/x.md',
    'content/physical-sciences/chemistry/01-essential-ideas/01-chemistry-in-context.md',
    '', undefined, 'fixture.md',
  ]) assert.deepEqual(graderOptionsFor(file), {}, String(file));
});

test('every listed book is a book, and every calculus volume is listed', () => {
  assert.ok(REAL_VARIABLE_BOOKS.length > 0);
  for (const book of REAL_VARIABLE_BOOKS) assert.ok(existsSync(repo(`content/${book}/_index.md`)), `data/grader.json lists ${book}, which is not a book under content/`);
  // A new volume is graded by the algebra books' rule until it is listed:
  // `|x|` for `x` beside a radical would be taken on every page of it.
  for (const book of readdirSync(repo('content/math')).filter((name) => /^calculus-volume-\d+$/.test(name))) {
    assert.ok(REAL_VARIABLE_BOOKS.includes(`math/${book}`), `content/math/${book} is not in data/grader.json realVariables`);
  }
  // Physics 1 is calculus-based: a velocity or a component may be below zero
  // (decided December 23, 2026). Chemistry's quantities are not.
  assert.ok(REAL_VARIABLE_BOOKS.includes('physical-sciences/physics-1'));
  assert.ok(!REAL_VARIABLE_BOOKS.includes('physical-sciences/chemistry'));
  // The three books whose square-root sections state the convention stay off the list.
  for (const book of ['math/prealgebra', 'math/elementary-algebra', 'math/intermediate-algebra']) {
    assert.ok(!REAL_VARIABLE_BOOKS.includes(book), `${book} assumes a nonnegative variable under a square root`);
  }
});

test('the page and the tools read one list: the shortcode and the component carry the rule to the grader', () => {
  const shortcode = readFileSync(repo('layouts/shortcodes/fillin.html'), 'utf8');
  assert.match(shortcode, /hugo\.Data\.grader\.realVariables/);
  assert.match(shortcode, /data-variables="real"/);
  assert.match(readFileSync(repo('assets/js/components/math/fill-in.js'), 'utf8'), /variables: this\.dataset\.variables/);
});

test('the fillin shortcode writes the book\'s looked-up value on its measured items, and the field hands it to the grader', () => {
  const { tableExample } = JSON.parse(readFileSync(repo('data/grader.json'), 'utf8'));
  assert.equal(tableExample['physical-sciences/physics-1'], 'a constant from a table of this book');
  assert.equal(tableExample['physical-sciences/chemistry'], undefined, 'Chemistry keeps the grader\'s own atomic mass');
  for (const book of Object.keys(tableExample)) assert.ok(existsSync(repo(`content/${book}/_index.md`)), book);
  const shortcode = readFileSync(repo('layouts/shortcodes/fillin.html'), 'utf8');
  assert.match(shortcode, /range \$book, \$example := hugo\.Data\.grader\.tableExample/);
  assert.match(shortcode, /with \$tableExample \}\}data-table-example="\{\{ \. \}\}"/);
  assert.match(readFileSync(repo('assets/js/components/math/fill-in.js'), 'utf8'), /_describeMiss\([^)]*tableExample: this\.dataset\.tableExample/);
});
