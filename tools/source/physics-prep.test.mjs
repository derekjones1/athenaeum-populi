import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { keyedUnits } from '../lib/keyed-units.mjs';

// physics-prep.py is driven as a subprocess: against a throwaway fixture
// bundle (PHYS_BUNDLE), as its Chemistry sibling is, and against the pinned
// checkout, where one is materialized.

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(HERE, 'physics-prep.py');
const PINNED = path.join(HERE, '..', '..', 'sources', 'openstax', 'osbooks-university-physics-bundle');
const CHAPTER_2 = ['m58276', 'm58277', 'm58278', 'm58279', 'm58280'];
const skip = CHAPTER_2.every((id) => existsSync(path.join(PINNED, 'modules', id, 'index.cnxml')))
  ? false : 'the pinned University Physics checkout is not materialized';

const run = (bundle, ...args) => execFileSync('python3', [SCRIPT, ...args], {
  encoding: 'utf8', env: { ...process.env, PHYS_BUNDLE: bundle }, maxBuffer: 32 * 1024 * 1024,
});
const cnxml = (id) => readFileSync(path.join(PINNED, 'modules', id, 'index.cnxml'), 'utf8');

/** Exercises and keyed ones in one section class, counted in the raw text. */
function rawCount(xml, cls) {
  const from = xml.indexOf(`class="${cls}"`);
  if (from === -1) return [0, 0];
  const section = xml.slice(from, xml.indexOf('</section>', from));
  return [(section.match(/<exercise\b/g) ?? []).length, (section.match(/<solution\b/g) ?? []).length];
}

/* The fixture: two sections, so that the pooled numbering differs from the source order. */
const exercise = (id, stem, key) => `<exercise id="${id}"><problem><para>${stem}</para></problem>${key ? `<solution><para>${key}</para></solution>` : ''}</exercise>`;
const module = (title, content) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><title>${title}</title><metadata/><content>${content}</content></document>`;
const VECTOR = '<m:math><m:mover><m:mi>A</m:mi><m:mo>→</m:mo></m:mover><m:mo>=</m:mo><m:mn>2</m:mn><m:mover><m:mi>i</m:mi><m:mo>^</m:mo></m:mover></m:math>';
const FIXTURE = {
  m1: module('Introduction', '<para>Hello.</para>'),
  m2: module('First', `<para id="p1">Some words before.</para>
<note class="check-understanding" id="n1">${exercise('y1', 'How far?', VECTOR)}</note>
<section class="review-conceptual-questions"><title>Conceptual Questions</title>${exercise('q1', 'Why?', 'because')}</section>
<section class="review-problems"><title>Problems</title>${exercise('p31', '(a) Find it. (b) Find the other. (c) Compare.', 'a. 1 m; b. 2 m')}</section>`),
  m3: module('Second', `<section class="review-conceptual-questions"><title>Conceptual Questions</title>${exercise('q2', 'How?')}</section>
<section class="review-problems"><title>Problems</title>${exercise('p42', 'Slipped key', '3 m')}</section>
<section class="review-additional-problems"><title>Additional Problems</title>${exercise('a5', 'More', '<media alt="A graph."><image src="../../media/graph.jpg"/></media>')}${exercise('a6', 'Repeat the preceding problem on the Moon.')}</section>`),
};
const COLLECTION = `<col:collection xmlns:col="http://cnx.rice.edu/collxml" xmlns:md="http://cnx.rice.edu/mdml"><col:content><col:module document="m0"/>
<col:subcollection><md:title>Mechanics</md:title><col:content><col:subcollection><md:title>Vectors</md:title><col:content>${Object.keys(FIXTURE).map((id) => `<col:module document="${id}"/>`).join('')}</col:content></col:subcollection></col:content></col:subcollection></col:content></col:collection>`;

test('exercises are numbered as the book prints them, and a keyed even number and an unanswered part are noted', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'physics-prep-'));
  try {
    mkdirSync(path.join(bundle, 'collections'), { recursive: true });
    writeFileSync(path.join(bundle, 'collections', 'university-physics-volume-1.collection.xml'), COLLECTION, 'utf8');
    for (const [id, xml] of Object.entries(FIXTURE)) {
      mkdirSync(path.join(bundle, 'modules', id), { recursive: true });
      writeFileSync(path.join(bundle, 'modules', id, 'index.cnxml'), xml, 'utf8');
    }
    const first = run(bundle, 'keys', 'm2');
    assert.match(first, /\[1\] CQ \| KEYED \| exercise id q1/);
    assert.match(first, /\[3\] P \| KEYED \| exercise id p31/, 'Problems follow both sections\' Conceptual Questions');
    assert.match(first, /NOTE 1\.3 \(P\): 3 lettered parts in the stem, 2 in the answer/);
    assert.match(first, /ANSWER \(source key\): ⟦math: vec\(A\) = 2 hat\(i\)⟧/);
    assert.match(first, /POSITION: .*after the paragraph “Some words before\.”/);
    const second = run(bundle, 'keys', 'm3');
    assert.match(second, /NOTE 1\.4 \(P\): printed number 4 is even but the exercise is keyed/);
    assert.match(second, /- graph \| AP 1\.5, ANSWER \(the keyed answer is a drawing\)/);
    assert.match(run(bundle, 'inventory', '1'), /keyed ⇔ odd: 1 exceptions/);
    const review = run(bundle, 'review', '1');
    assert.match(review, /numbered sections in the source: 2; the page's weight: 3\nheld in m3 \(1\.2 Second\): review-additional-problems\n/);
    assert.match(review, /## KEY EQUATIONS [^\n]*\n\(none\)/, 'a chapter with no table says so');
    assert.match(review, /## CHALLENGE PROBLEMS: 0, keyed 0, unkeyed 0/);
    assert.match(review, /WHOSE ANSWER HOLDS A DRAWING\n - \[5\] AP KEYED/);
    assert.match(review, /LEAN ON ANOTHER ONE[^\n]*\n - \[6\] AP unkeyed: “preceding problem”/);
    assert.doesNotMatch(review, /Slipped key|Why\?/, 'no exercise of a section');
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});

test('chapter 2 is m58276 to m58280, and keyed ⇔ odd holds in it', { skip }, () => {
  const out = run(PINNED, 'inventory', '2');
  assert.deepEqual([...out.matchAll(/^2\.\d+ (m\d+) /gm)].map((match) => match[1]), CHAPTER_2);
  assert.match(out, /keyed ⇔ odd: holds for every numbered exercise of the chapter/);
  assert.equal((out.match(/## CHAPTER-LEVEL/g) ?? []).length, 1);
  assert.match(out, /## CHAPTER-LEVEL[^\n]*\n {4}held in m58280/);
});

test('chapter 9 breaks keyed ⇔ odd from printed 83 on, as the PDF\'s Answer Key does (84, 114)', { skip: skip || (existsSync(path.join(PINNED, 'modules', 'm58324')) ? false : 'chapter 9 is not materialized') }, () => {
  const out = run(PINNED, 'inventory', '9');
  assert.match(out, /keyed ⇔ odd: 36 exceptions/);
  assert.match(out, /NOTE 9\.83 \(AP\): printed number 83 is odd but the exercise is unkeyed/);
});

test('keys m58277 reports 2.1\'s examples, Check Your Understanding, and exercises as the raw CNXML holds them', { skip }, () => {
  const out = run(PINNED, 'keys', 'm58277');
  const xml = cnxml('m58277');
  const [questions, questionsKeyed] = rawCount(xml, 'review-conceptual-questions');
  const [problems, problemsKeyed] = rawCount(xml, 'review-problems');
  assert.deepEqual([questions, questionsKeyed, problems, problemsKeyed], [14, 7, 12, 6]);
  assert.match(out, /## COUNTS: examples 2, Check Your Understanding 3 \(keyed 3\), CQ 14 \(keyed 7\), P 12 \(keyed 6\), unkeyed 13\n/);
  assert.equal((out.match(/^ - Example 2\.\d+ \|/gm) ?? []).length, 2);
  assert.equal((out.match(/^ - Check Your Understanding 2\.\d+ \| KEYED/gm) ?? []).length, 3);
  // The printed numbers, read off the PDF: 2.1's Problems open at 25.
  assert.match(out, /\[25\] P \| KEYED[^\n]*\n {3}PROBLEM: A scuba diver makes a slow descent/);
});

test('the chapter-level sets are reported only for m58280', { skip }, () => {
  for (const id of CHAPTER_2) {
    const out = run(PINNED, 'keys', id);
    assert.equal(out.includes('## CHAPTER-LEVEL'), id === 'm58280', id);
    if (id !== 'm58280') continue;
    const xml = cnxml(id);
    for (const [heading, cls] of [['ADDITIONAL PROBLEMS', 'review-additional-problems'], ['CHALLENGE PROBLEMS', 'review-challenge']]) {
      const [total, keyed] = rawCount(xml, cls);
      assert.ok(total > 0);
      assert.ok(out.includes(`### ${heading}: ${total}, keyed ${keyed}, unkeyed ${total - keyed}`), heading);
    }
    const section = out.slice(out.indexOf('## EXERCISES'), out.indexOf('## CHAPTER-LEVEL'));
    assert.doesNotMatch(section, /\] (?:AP|CH) \|/, 'no chapter-level exercise is listed as the section\'s');
  }
});

test('a keyed unit is what the gates say it is, on every module of chapter 2', { skip }, () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'physics-prep-'));
  try {
    const json = path.join(directory, 'chapter.json');
    run(PINNED, 'inventory', '2', '--json', json);
    for (const info of Object.values(JSON.parse(readFileSync(json, 'utf8')))) {
      const theirs = new Map(keyedUnits(cnxml(info.module)).map((unit) => [unit.group, unit.keyed]));
      const ours = new Map([...info.items, ...(info.chapter_items ?? [])].map((item) => [item.id, item.keyed]));
      assert.deepEqual([...ours].sort(), [...theirs].sort(), info.module);
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('review prints the chapter-level sets of a chapter, whichever modules hold them', { skip }, () => {
  const out = run(PINNED, 'review', '2');
  assert.match(out, /numbered sections in the source: 4; the page's weight: 5\nheld in m58280 /);
  assert.equal((out.match(/^ {5}\| /gm) ?? []).length, 31, 'every Key Equations row');
  assert.match(out, /\[79\] AP \| KEYED[^\n]*\n {3}PROBLEM: A skater glides/);
  assert.match(out, /\[79\] AP KEYED: 3\n/);
  assert.match(out, /COUNTS FOR THE FOOTER: key equations 31; keyed exercises 11 \(Additional Problems 9, Challenge Problems 2\); omitted, with no printed answer, 10 \(Additional Problems 8, Challenge Problems 2\)/);
  assert.doesNotMatch(out, /\] (?:CQ|P) \|/, 'no exercise of a section');
});

test('review takes Chapter 1\'s equation from one module and its problems from the next, and Chapter 8 has no Challenge set', {
  skip: skip || (['m58274', 'm58275', 'm58661'].every((id) => existsSync(path.join(PINNED, 'modules', id))) ? false : 'chapters 1 and 8 are not materialized'),
}, () => {
  const first = run(PINNED, 'review', '1');
  assert.match(first, /held in m58274 [^\n]*: key-equations\nheld in m58275 [^\n]*: review-additional-problems, review-challenge\n/);
  assert.match(first, /COUNTS FOR THE FOOTER: key equations 1; keyed exercises 5 /);
  assert.match(run(PINNED, 'review', '8'), /## CHALLENGE PROBLEMS: 0, keyed 0, unkeyed 0/);
});
