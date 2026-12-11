/**
 * Chemistry lints the chapter 21 readings asked for (December 11, 2026). The
 * same shape as chemistry-ch20.mjs: each is a function of one page's text and
 * its items (`kind`, `params`, `inner`, `index`, `end`), returning
 * `[{ index, message }]`. `CH21_LINTS` names each; `CH21_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page. A lint named in `CH21_LINTS`
 * and not in `CH21_LINTS_ON` is measured and awaits its sweep (or, for the
 * typing example, the parent's ruling).
 *
 * The first reading — a key a unit or two from the source's print on an item
 * whose stem prints every mass it uses — is the keys gate's
 * (tools/verify/verify-source-keys.mjs `stemPrintsEveryMass`).
 */
import { blankPreservingOffsets } from '../lib/content.mjs';
import { unresolvedReferences } from './chemistry-notation.mjs';

/* ---------------------------------------------------------------------------
 * The chapters of Chemistry 2e, by number, and the topic a reference names.
 * A topic names the chapter whose title shares the most of its words (read
 * without a plural's ending, so "equilibria" is "equilibrium" and "ions" is
 * "ion"), and of two that share as many, the one whose title is more nearly
 * the topic ("solutions": chapter 11, Solutions and Colloids, not chapter
 * 3's Composition of Substances and Solutions); a tie, or no shared word,
 * names none.
 */
export const CHAPTER_TITLES = Object.freeze({
  1: 'Essential Ideas',
  2: 'Atoms, Molecules, and Ions',
  3: 'Composition of Substances and Solutions',
  4: 'Stoichiometry of Chemical Reactions',
  5: 'Thermochemistry',
  6: 'Electronic Structure and Periodic Properties of Elements',
  7: 'Chemical Bonding and Molecular Geometry',
  8: 'Advanced Theories of Covalent Bonding',
  9: 'Gases',
  10: 'Liquids and Solids',
  11: 'Solutions and Colloids',
  12: 'Kinetics',
  13: 'Fundamental Equilibrium Concepts',
  14: 'Acid-Base Equilibria',
  15: 'Equilibria of Other Reaction Classes',
  16: 'Thermodynamics',
  17: 'Electrochemistry',
  18: 'Representative Metals, Metalloids, and Nonmetals',
  19: 'Transition Metals and Coordination Chemistry',
  20: 'Organic Chemistry',
  21: 'Nuclear Chemistry',
});
const STOP = new Set(['and', 'the', 'of', 'on', 'in', 'a', 'an', 'this', 'that', 'text', 'book', 'for', 'to', 'with', 'other', 'its']);
const stems = (words) => new Set(String(words).toLowerCase().split(/[^a-z]+/).filter((word) => word.length >= 3 && !STOP.has(word)).map((word) => word.replace(/i(?:um|a)$/, 'i').replace(/s$/, '')));

/** The chapter number a topic ("atoms, molecules, and ions", "acid-base") names, or null. */
export function chapterNamed(topic) {
  const mine = stems(topic);
  let best = null;
  let tie = false;
  for (const [number, title] of Object.entries(CHAPTER_TITLES)) {
    const theirs = stems(title);
    const shared = [...theirs].filter((stem) => mine.has(stem)).length;
    if (!shared) continue;
    const share = shared / theirs.size;
    if (!best || shared > best.shared || (shared === best.shared && share > best.share)) { best = { number: Number(number), shared, share }; tie = false; } else if (shared === best.shared && share === best.share) tie = true;
  }
  return best && !tie ? best.number : null;
}

// Words that open no topic in "the … chapter": an order, a whole, a part of the text.
const NOT_TOPIC = 'next|previous|preceding|later|earlier|following|last|first|final|whole|same|entire|opening|present|current|other|each|every|rest|end|this|that|text|reference|references|discussion|topic|photograph|figure|conditions|skills|pinned|two|three|four|five|six';
const FUNCTION_WORD = 'of|the|in|on|a|an|and|to|this|that|for|from|with|by|at|as|is|are|its|our|your';
const TOPIC_WORD = `(?!(?:${FUNCTION_WORD})\\b)[A-Za-z]+(?:-[A-Za-z]+)?`;
/** "the nuclear chemistry chapter", "the acid-base chapter": the topic before "chapter" (one to three words). */
export const TOPIC_CHAPTER = new RegExp(`\\bthe\\s+(?!(?:${NOT_TOPIC})\\b)((?:${TOPIC_WORD}\\s+){0,2}${TOPIC_WORD})\\s+chapter\\b(?!s)`, 'gi');
/** "the chapter on atoms, molecules, and ions", "a later chapter covering …": the topic after it. */
const CHAPTER_ON = /\bchapters? (?:on|covering)\s+([^([;:.?!—\n]+)/gi;

/** The prose a reference is read in: no front matter, no code, no alt, title, or longdesc, no footer (it quotes the source). */
const prose = (text) => String(text)
  .replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets)
  .replace(/```[\s\S]*?```|`[^`\n]*`/g, blankPreservingOffsets)
  .replace(/\b(?:alt|longdesc|title|aria-label)="[^"]*"/g, blankPreservingOffsets)
  .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);

/** The rest of a sentence from `at`: to a sentence's end (as `unresolvedReferences` reads it) or the line's end. */
const sentenceFrom = (text, at) => {
  const rest = text.slice(at);
  const end = rest.search(/[.?!](?=["”’)]?(?:\s|$))|\n/);
  return end === -1 ? rest : rest.slice(0, end + 1);
};

/* ---------------------------------------------------------------------------
 * 2. A chapter reference whose link lands in another chapter. Where a page
 * says "the chapter on <topic>" (or "the <topic> chapter") and the link to a
 * section of this book that follows it in the same sentence goes to a
 * chapter other than the one the topic names, the link resolves the
 * reference to the wrong place (21.1's first draft: "the chapter on atoms,
 * molecules, and ions" linked to Section 3.1). Held only where the topic
 * names one chapter (`chapterNamed`) and the linked chapter's title shares
 * none of the topic's words. Page-skeleton rule 9.
 */
export function chapterLinkElsewhere(text) {
  const src = prose(text);
  const hits = [];
  const seen = new Set();
  for (const pattern of [CHAPTER_ON, TOPIC_CHAPTER]) {
    for (const match of src.matchAll(new RegExp(pattern.source, pattern.flags))) {
      if (seen.has(match.index)) continue;
      seen.add(match.index);
      const topic = match[1].replace(/,?\s*(?:of this text|in this text|of this book)\s*$/i, '').replace(/[\s,]+$/, '');
      const named = chapterNamed(topic);
      if (!named) continue;
      // The clause the reference stands in: a semicolon opens another (21.1's
      // Source note, "the source places … in the chapter on atoms, molecules,
      // and ions; it is in [Section 3.1 …](…)", says where the passage is).
      const clause = sentenceFrom(src, match.index + match[0].length).split(';')[0];
      const link = /\]\(\/physical-sciences\/chemistry\/(\d\d)-[^/)]*\/[^)]*\)/.exec(clause);
      if (!link) continue;
      const landed = Number(link[1]);
      if (landed === named) continue;
      if ([...stems(CHAPTER_TITLES[landed] ?? '')].some((stem) => stems(topic).has(stem))) continue;
      hits.push({
        index: match.index,
        named,
        landed,
        message: `"${String(text).slice(match.index, match.index + match[0].length).replace(/\s+/g, ' ').trim()}" names chapter ${named} (${CHAPTER_TITLES[named]}), and the link after it goes to chapter ${landed} (${CHAPTER_TITLES[landed] ?? '?'}) — link the section of chapter ${named} the reference means, or, where the passage meant is in chapter ${landed}, a Source note that says the source places it in another chapter (page-skeleton rule 9)`,
      });
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}

/* ---------------------------------------------------------------------------
 * 3. "the <topic> chapter" with no section after it. `chapterWithoutSection`
 * (chemistry-notation.mjs) reads "the chapter on X" and the earlier / later
 * chapter; the same reference in the other order — 2.5's "you will learn
 * more about radioactivity in the nuclear chemistry chapter" — passed. Read
 * as `unresolvedReferences` reads every reference: a "Section N.M" in the
 * same sentence resolves it.
 */
export function topicChapterWithoutSection(text) {
  return unresolvedReferences(text, TOPIC_CHAPTER).map((hit) => {
    const topic = new RegExp(TOPIC_CHAPTER.source, 'i').exec(hit.written)?.[1] ?? '';
    const named = chapterNamed(topic);
    return {
      index: hit.index,
      named,
      message: `"${hit.written}": a reference to another chapter names the section meant — a link, or "Section N.M Title" in plain text for a page not yet written, in the same sentence${named ? ` (the topic names chapter ${named}, ${CHAPTER_TITLES[named]})` : ''} (playbook page-skeleton rule 9)`,
    };
  });
}

/* ---------------------------------------------------------------------------
 * 4. A typing example that is a species of another item's key on the page.
 * The `nuclide` closing prints an example ("… before the symbol: ^14_6C.");
 * `nuclideClosing` (chemistry-page.mjs) swaps it where the item's OWN key is
 * carbon-14. Where another item of the page keys ¹⁴₆C (21.2's printed 15(b),
 * an equation with ¹⁴₆C a product), every stem that prints the example
 * prints a species of that key. Measured, not on: whether that is a leak or
 * noise is the parent's ruling.
 */
const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const plain = (digits) => [...digits].map((d) => (SUPER.includes(d) ? SUPER.indexOf(d) : SUB.includes(d) ? SUB.indexOf(d) : d)).join('');
const EXAMPLE = /before the symbol: \^(\d+)_(\d+)([A-Z][a-z]?)\.|before the symbol, as in (\d+)([A-Z][a-z]?)\./g;
/** The nuclides a key prints (¹⁴₆C, ¹⁴C, `\ce{^{14}_{6}C}`): `[{ mass, symbol }]`. */
export function nuclidesOf(key) {
  const out = [];
  for (const m of String(key ?? '').matchAll(/([⁰¹²³⁴-⁹]+)[₊₋]?[₀-₉]*([A-Z][a-z]?)/g)) out.push({ mass: plain(m[1]), symbol: m[2] });
  for (const m of String(key ?? '').matchAll(/\^\{?(\d+)\}?(?:_\{?-?\d+\}?)?\s*\{?([A-Z][a-z]?)/g)) out.push({ mass: m[1], symbol: m[2] });
  return out;
}

export function typingExampleIsSiblingKey(text, items) {
  const keyed = items.filter((item) => ['textin', 'fillin', 'multiplechoice'].includes(item.kind))
    .map((item) => ({ item, nuclides: [item.params?.answer, ...String(item.params?.accept ?? '').split('|')].flatMap(nuclidesOf) }));
  const hits = [];
  for (const item of items) {
    for (const example of String(item.params?.question ?? '').matchAll(EXAMPLE)) {
      const mass = example[1] ?? example[4];
      const symbol = example[3] ?? example[5];
      const other = keyed.find((entry) => entry.item !== item && entry.nuclides.some((n) => n.mass === mass && n.symbol === symbol));
      if (!other) continue;
      hits.push({
        index: item.index,
        message: `${item.kind}: its typing example ${example[0].replace(/^.*?(?:: |as in )/, '').replace(/\.$/, '')} is a species of another item's key on this page (${JSON.stringify(String(other.item.params.answer).slice(0, 60))}) — the parent's ruling: give the example another nuclide, or leave it as the closing's fixed words`,
      });
    }
  }
  return hits;
}

export const CH21_LINTS = Object.freeze({
  'chapter-link-elsewhere': chapterLinkElsewhere,
  'topic-chapter-without-section': topicChapterWithoutSection,
  'typing-example-is-sibling-key': typingExampleIsSiblingKey,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 11,
 * 2026 on every Chemistry page:
 *   chapter-link-elsewhere — 0 hits (121 chapter references with a link in
 *     their clause read; 21.1's "atoms, molecules, and ions" → Section 3.1
 *     was fixed by its author first, as a Source note). On.
 *   topic-chapter-without-section — 1 hit, 2.5 The Periodic Table line 109
 *     ("you will learn more about radioactivity in the nuclear chemistry
 *     chapter"), a finished page: it wants "(Section 21.3 Radioactive Decay)"
 *     in plain text, a link once that page is written. Fixed the same day
 *     ("…in the nuclear chemistry chapter, Section 21.3 Radioactive
 *     Decay)"); re-measured at 0 hits. On.
 *   typing-example-is-sibling-key — 4 hits, all 21.2's four missing-species
 *     stems, whose ^14_6C is a species of printed 15(b)'s key; 15(b)'s own
 *     stem prints ¹⁴C, so the example gives away only carbon's atomic
 *     number. Off: the parent's ruling.
 * A lint goes on by adding its name to this list.
 */
export const CH21_LINTS_ON = Object.freeze(['chapter-link-elsewhere', 'topic-chapter-without-section']);
