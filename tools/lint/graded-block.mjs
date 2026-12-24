/**
 * Where a page's graded block stands.
 *
 * A section page closes on `## Practice`. A Chapter Review page (Physics 1,
 * docs/subjects/physics.md, "The Chapter Review page") has no such heading:
 * its problems stand under `## Additional problems` and `## Challenge
 * problems`. Every rule that reads the graded block (a key printed by the
 * item above, a reveal that answers the next item, a run of more than three
 * items) takes the block from here, so both page types are read.
 *
 * The two problem headings are matched whatever their capitals, so a heading
 * the page's own lint refuses ("## Additional Problems") does not also turn
 * the leak rules off. No page of any other book has either heading
 * (December 24, 2026).
 */
const PRACTICE = /^## Practice[ \t]*$/m;
const REVIEW_HEADING = /^## (?:Additional|Challenge) problems[ \t]*$/i;

/**
 * `[start, end]`: the offset of the block's first heading and the offset of
 * the next `## ` heading outside the block, or the end of the text; null
 * where the text has no graded block.
 */
export function gradedBlock(text) {
  const src = String(text);
  const practice = PRACTICE.exec(src);
  if (practice) {
    const after = practice.index + practice[0].length;
    const next = /^## /m.exec(src.slice(after));
    return [practice.index, next ? after + next.index : src.length];
  }
  const headings = [...src.matchAll(/^## [^\n]*$/gm)];
  const first = headings.findIndex((heading) => REVIEW_HEADING.test(heading[0]));
  if (first === -1) return null;
  const next = headings.slice(first).find((heading) => !REVIEW_HEADING.test(heading[0]));
  return [headings[first].index, next ? next.index : src.length];
}

/**
 * The offsets the block's groups start at: each `### ` heading of a Practice
 * block, or each problem heading of a Chapter Review page.
 */
export function gradedGroupStarts(text) {
  const block = gradedBlock(text);
  if (!block) return [];
  const inside = String(text).slice(block[0], block[1]);
  return [...inside.matchAll(/^#{2,3} [^\n]*$/gm)]
    .filter((heading) => heading[0].startsWith('### ') || REVIEW_HEADING.test(heading[0]))
    .map((heading) => block[0] + heading.index);
}
