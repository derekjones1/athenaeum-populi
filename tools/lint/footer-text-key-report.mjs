#!/usr/bin/env node
/**
 * Where a page's footer prints a text item's answer, and where that item is.
 *
 *   node tools/lint/footer-text-key-report.mjs <page or directory>…
 *   node tools/lint/footer-text-key-report.mjs --against <tree before> <page or directory>…
 *
 * The lint (footer-text-key.mjs) says that a footer prints a key. A footer is
 * reworded by naming the item by where it is, so this lists, for each item a
 * footer prints: its line, its place on the page counted here and not by the
 * reader ("item 2 of 3 under the first of four Practice headings"), its
 * question, its key and accept members, and every run of the footer that the
 * grader takes for it, with the words around the run.
 *
 *   node tools/lint/footer-text-key-report.mjs --read <tree before> <page or directory>…
 *
 * `--read` prints, for each page whose footer changed, the `Changes:` clause
 * before and after, cut into its clauses, for the second reader.
 *
 *   node tools/lint/footer-text-key-report.mjs --choices <page or directory>…
 *
 * `--choices` lists the multiple-choice keys in words a footer prints. A
 * lint refuses only the ones a clause states as the item's key
 * (footer-choice-key.mjs); a reader rewords one that gives the key in other
 * words.
 *
 *   node tools/lint/footer-text-key-report.mjs --stated <page or directory>…
 *
 * `--stated` lists every clause that lint's reading takes for a statement of
 * a multiple choice's key, with a note under the item or not: what the lint
 * refuses, with each item's line and its key.
 *
 * `--against` is the check after a rewording: the page must differ from the
 * same path under `<tree before>` (a copy of `content/` taken before the
 * work) in the footer's `Changes:` clause and nowhere else, and must have no
 * hit left. It exits 1 when a page fails either.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { shortcodes, walkFiles } from '../lib/content.mjs';
import { changesClauses, footerOf, statedChoiceKeys } from './footer-choice-key.mjs';
import { footerTextKeyHits } from './footer-text-key.mjs';

export { footerOf };

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const ordinal = (n) => ORDINALS[n - 1] ?? `${n}th`;
const ITEM = /\{\{<\s*(textin|multiplechoice|selfcheck|sortbins|fillin|matching|ordering|graphplot|numeric)\b/g;

/**
 * Where the item that opens at `index` stands: `{ line, section, group,
 * groups, position, of, phrase }`. A `##` heading opens a section and a
 * `###` heading under it a group; items are counted within the group, or
 * within the section when it has no group.
 */
export function placeOf(text, index) {
  const headings = [...text.matchAll(/^(#{2,3}) +(.+)$/gm)].map((m) => ({ index: m.index, depth: m[1].length, title: m[2].trim() }));
  const section = headings.filter((h) => h.depth === 2 && h.index < index).at(-1);
  const sectionEnd = headings.find((h) => h.depth === 2 && h.index > index)?.index ?? text.length;
  const groupsOfSection = section ? headings.filter((h) => h.depth === 3 && h.index > section.index && h.index < sectionEnd) : [];
  const group = groupsOfSection.filter((h) => h.index < index).at(-1);
  const from = (group ?? section)?.index ?? 0;
  const to = group ? (headings.find((h) => h.index > group.index)?.index ?? text.length) : (groupsOfSection[0]?.index ?? sectionEnd);
  const items = [...text.slice(from, to).matchAll(ITEM)].map((m) => ({ index: from + m.index, kind: m[1] }));
  const position = items.findIndex((item) => item.index === index) + 1;
  const sameKind = items.filter((item) => item.kind === 'textin');
  const kindPosition = sameKind.findIndex((item) => item.index === index) + 1;
  const line = text.slice(0, index).split('\n').length;
  const where = group
    ? `under the ${ordinal(groupsOfSection.indexOf(group) + 1)} of ${groupsOfSection.length} headings of "${section.title}" ("${group.title}")`
    : section ? `in "${section.title}", under no sub-heading` : 'before the first heading';
  const phrase = `item ${position} of ${items.length} ${where}; text item ${kindPosition} of ${sameKind.length} there`;
  return { line, section: section?.title ?? '', group: group?.title ?? '', groups: groupsOfSection.length, position, of: items.length, phrase };
}

/** The hits of one page, grouped by item: `[{ place, question, answer, accept, runs: [{ printed, context }] }]`. */
export function report(text) {
  const footer = footerOf(text);
  const byItem = new Map();
  for (const hit of footerTextKeyHits(text)) {
    if (!byItem.has(hit.item.index)) byItem.set(hit.item.index, { item: hit.item, runs: [] });
    const before = text.slice(Math.max(footer.start, hit.index - 70), hit.index).replace(/\s+/g, ' ');
    const after = text.slice(hit.index, Math.min(footer.end, hit.index + hit.printed.length + 70)).replace(/\s+/g, ' ');
    byItem.get(hit.item.index).runs.push({ printed: hit.printed, context: `…${before}⟦${after.slice(0, hit.printed.length + 1)}⟧${after.slice(hit.printed.length + 1)}…` });
  }
  return [...byItem.values()].map(({ item, runs }) => ({
    place: placeOf(text, item.index),
    question: item.params.question ?? '',
    answer: item.params.answer ?? '',
    accept: item.params.accept ?? '',
    runs,
  }));
}

/**
 * The multiple-choice keys in words that the page's footer prints: `[{ line,
 * answer, context }]`. An option's words alone are no fault (lints-leaks.mjs,
 * `footerOptionKey`: the option stands in the page's body). A clause that
 * states them as the key is refused for a life-sciences item with a Source
 * note under it (footer-choice-key.mjs); for every other item the second
 * reader rewords one the footer states as the key ("which the third Review
 * Question keys", "keyed …"), and this is the list to read for them.
 */
export function choiceKeysPrinted(text) {
  const footer = footerOf(text);
  if (!footer) return [];
  const body = text.slice(footer.start, footer.end);
  const from = body.indexOf('Changes:');
  return [...shortcodes(text, 'multiplechoice')].flatMap((item) => {
    const answer = String(item.params.answer ?? '').trim().replace(/\.$/, '');
    if (answer.length < 4 || !/\p{L}/u.test(answer)) return [];
    const at = body.toLowerCase().indexOf(answer.toLowerCase(), Math.max(from, 0));
    if (at < 0 || /\p{L}/u.test(body[at - 1] ?? '') || /\p{L}/u.test(body[at + answer.length] ?? '')) return [];
    return [{
      line: text.slice(0, item.index).split('\n').length,
      answer,
      context: `…${body.slice(Math.max(0, at - 70), at)}⟦${body.slice(at, at + answer.length)}⟧${body.slice(at + answer.length, at + answer.length + 50)}…`.replace(/\s+/g, ' '),
    }];
  });
}

/** What a rewording may not have done to `after`, given the page `before`: a list of sentences, empty when it holds. */
export function rewordingFaults(before, after) {
  if (before === after) return footerTextKeyHits(after).length ? ['the footer was not reworded'] : [];
  const [was, is] = [footerOf(before), footerOf(after)];
  if (!was || !is) return ['the page has no footer'];
  const faults = [];
  if (before.slice(0, was.start) !== after.slice(0, is.start)) faults.push('the page differs above its footer');
  if (before.slice(was.end) !== after.slice(is.end)) faults.push('the page differs below its footer');
  const head = (body) => body.slice(0, body.indexOf('Changes:') + 'Changes:'.length);
  if (!was.body.includes('Changes:') || head(was.body) !== head(is.body)) faults.push('the footer differs before its "Changes:" clause');
  const hits = footerTextKeyHits(after);
  if (hits.length) faults.push(`the footer still prints ${[...new Set(hits.map((hit) => JSON.stringify(hit.printed)))].join(', ')}`);
  return faults;
}

/** The `Changes:` text cut at its semicolons and sentence ends, one clause a line. */
const clauses = (text) => changesClauses(text).map((clause) => clause.text);

/** Both clauses of every page under `targets` whose footer differs from the one under `tree`. */
function read(tree, targets) {
  let pages = 0;
  for (const file of targets.flatMap((target) => walkFiles(target, { filter: (name) => name.endsWith('.md') }))) {
    const earlier = path.join(tree, path.relative(ROOT, path.resolve(file)));
    if (!existsSync(earlier)) continue;
    const [was, is] = [clauses(readFileSync(earlier, 'utf8')), clauses(readFileSync(file, 'utf8'))];
    if (was.join(' ') === is.join(' ')) continue;
    pages += 1;
    const [kept, gone] = [new Set(was), was.filter((clause) => !is.includes(clause))];
    console.log(`\n===== ${file}\n--- before (the clauses that changed)\n${gone.map((clause) => `  - ${clause}`).join('\n')}`);
    console.log(`--- after (the clauses that changed)\n${is.filter((clause) => !kept.has(clause)).map((clause) => `  + ${clause}`).join('\n')}`);
  }
  console.log(`\n${pages} page(s) with a reworded footer`);
  return 0;
}

function main(argv) {
  if (argv[0] === '--read') return read(argv[1], argv.slice(2));
  if (argv[0] === '--choices') {
    let count = 0;
    for (const file of argv.slice(1).flatMap((target) => walkFiles(target, { filter: (name) => name.endsWith('.md') }))) {
      const printed = choiceKeysPrinted(readFileSync(file, 'utf8'));
      if (!printed.length) continue;
      count += printed.length;
      console.log(`\n${file}`);
      for (const { line, answer, context } of printed) console.log(`  line ${line}, multiple choice keyed ${JSON.stringify(answer)}: ${context}`);
    }
    console.log(`\n${count} multiple-choice key(s) printed in a footer`);
    return 0;
  }
  if (argv[0] === '--stated') {
    let count = 0;
    for (const file of argv.slice(1).flatMap((target) => walkFiles(target, { filter: (name) => name.endsWith('.md') }))) {
      const text = readFileSync(file, 'utf8');
      for (const { item, clause, stated } of statedChoiceKeys(text, { noted: false })) {
        count += 1;
        console.log(`${file}:${text.slice(0, item.index).split('\n').length} keyed ${JSON.stringify(item.params.answer)}, stated in ${stated === 'words' ? 'words' : JSON.stringify(stated)}: ${clause}`);
      }
    }
    console.log(`\n${count} clause(s) that state a multiple choice's key`);
    return 0;
  }
  const against = argv[0] === '--against' ? argv[1] : null;
  const targets = against ? argv.slice(2) : argv;
  if (!targets.length) {
    console.error('usage: footer-text-key-report.mjs [--against <tree before> | --read <tree before> | --choices | --stated] <page or directory>…');
    return 2;
  }
  let failed = 0;
  let pages = 0;
  let places = 0;
  for (const file of targets.flatMap((target) => walkFiles(target, { filter: (name) => name.endsWith('.md') }))) {
    const text = readFileSync(file, 'utf8');
    if (against) {
      // `<tree before>` holds `content/…` as the repository does.
      const earlier = path.join(against, path.relative(ROOT, path.resolve(file)));
      if (!existsSync(earlier)) { console.log(`${file}: not in ${against}`); failed += 1; continue; }
      const faults = rewordingFaults(readFileSync(earlier, 'utf8'), text);
      pages += 1;
      if (faults.length) { failed += 1; console.log(`${file}\n${faults.map((fault) => `  ✗ ${fault}`).join('\n')}`); }
      continue;
    }
    const items = report(text);
    if (!items.length) continue;
    pages += 1;
    console.log(`\n${file}`);
    for (const { place, question, answer, accept, runs } of items) {
      places += runs.length;
      console.log(`  line ${place.line}: ${place.phrase}`);
      console.log(`    question: ${question}`);
      console.log(`    answer: ${answer}${accept ? `   accept: ${accept}` : ''}`);
      for (const run of runs) console.log(`    prints ${JSON.stringify(run.printed)}: ${run.context}`);
    }
  }
  console.log(against ? `\n${pages} page(s) checked against ${against}, ${failed} failing` : `\n${places} place(s) on ${pages} page(s)`);
  return failed ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
