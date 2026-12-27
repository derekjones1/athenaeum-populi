/**
 * The page context an exercise's answer depends on.
 *
 * "The graph above shows y = 2x - 1 … which point is not on the line?" has
 * an answer that lives half in the shortcode and half in the apfigure above
 * it. The answer ledger (tools/verify/answer-ledger.mjs) hashes the shortcode
 * to identify a verified exercise; without this module a reversed shading or
 * a moved intercept in the figure left the dependent question's verdict
 * standing, with the ledger still saying "ok" about an answer that was now
 * wrong. Every question that names a figure, graph, or table on the page is
 * bound here to the nearest such block in the direction it names, so that
 * block's source is part of the exercise's identity and travels with it in a
 * blind-solve packet.
 *
 * Three pieces, all pure:
 *   referencesContext — does the stem, hint, or option list name a figure,
 *                       graph, or table on the page, and in which direction?
 *   figureLikeBlocks  — every block an exercise can depend on, with offsets
 *   dependencyOf      — the block a reference resolves to, or null (which
 *                       the lint reports: a reference to nothing is a defect)
 */
import { blankPreservingOffsets, maskCode, shortcodes } from './content.mjs';

/** What a stem may call the thing it depends on. */
export const CONTEXT_NOUN = '(?:figure|graph|graphs|table|diagram|image|micrograph|photo|photograph|chart|plot|drawing|illustration|number line|scatter ?plot|histogram|tree|sketch|picture|data)';
/** The nouns that name a concrete page object even after a bare "in" or
 * "on": "points on the graph", "on the number line", "on the tree" are how
 * math and phylogeny prose talk about an abstraction, not a figure. */
const PICTURE_NOUN = '(?:figure|table|diagram|image|micrograph|photo|photograph|chart|drawing|illustration|picture|sketch)';

/**
 * Anchored phrases, not word co-occurrence: "which of the following
 * statements is shown to be true" must not bind. Each alternative is a way
 * a stem points at page context — "the graph above", "shown below",
 * "according to the table", "using the same figure".
 */
// The name ends where the picture's name ends: it never runs through a
// "paragraph", "sentence", or "caption", or into a second "the figure of".
// "Look at the figure of the sensory homunculus and the end of the paragraph
// above it" (Anatomy and Physiology 14.2) says "above" of the paragraph; read
// across it, 15.3's "the figure of the pupillary reflex pathways and the last
// sentence of the paragraph just above the figure of the fiber tracts" bound
// the fiber tracts (November 30, 2026).
// …nor through the clause that says where the picture is: "the graph of
// velocity versus time given in the figure above" (Physics 1's printed 3.47
// (a), and 3.31, 3.33, 3.39) names "the figure above", not a picture of
// "velocity versus time given in the figure".
const PICTURE_NAME_ENDS = '\\b(?:paragraph|sentence|caption)s?\\b|\\b(?:the|this) (?:figure|photograph|photo|diagram|chart|graph|image|drawing|illustration|micrograph) of\\b|\\b(?:given|shown|pictured|displayed|drawn|plotted) (?:in|on) (?:the|this) (?:(?:same|following|preceding) )?' + PICTURE_NOUN;
const NAMED_PICTURE_ABOVE = `|(?:the|this) (?:figure|photograph|photo|diagram|chart|graph|image|drawing|illustration|micrograph) of (?:(?!${PICTURE_NAME_ENDS})[^.?!;]){1,90}?,? above\\b`;
export const CONTEXT_PHRASE_RE = new RegExp(
  '\\b(?:'
  + `(?:the|this|that|each|both|these|those) (?:(?:same|two|three|bar|line|following) )?${CONTEXT_NOUN}s? (?:(?:shown|pictured|given|displayed|drawn|plotted) )?(?:above|below)\\b`
  + '|(?:shown|pictured) (?:above|below)\\b'
  + `|(?:above|below) ${CONTEXT_NOUN}s?\\b`
  // (Not "from the data given": the stem's own data, as a hint says it —
  // "Find the concentration of the common ion from the data given (a mass
  // …)", Chemistry 15.1 — bound 20 items to an unrelated table above.)
  + `|(?:using|use|from|refer to|according to|based on) (?:(?:the|this) )?(?:(?:same|following|preceding) )?${CONTEXT_NOUN}s?\\b(?! of| that| in| given)`
  // ("On the table" is furniture: "A quarter is slid horizontally on the
  // table surface" (Physics 1 Section 4.3, December 24, 2026) bound the
  // nearest figure, 77 lines up. No item of the corpus reads its data "on
  // the table"; they say "in the table", or "the table above".)
  + `|(?!on (?:the|this) table\\b)(?:in|on) (?:the|this) (?:(?:same|following|preceding) )?${PICTURE_NOUN}s?\\b(?! of| that| in)`
  + `|(?:the|this) same ${CONTEXT_NOUN}s?\\b`
  // A figure named by what it shows and placed AFTER its item: "the figure
  // of the photons a hydrogen atom absorbs and emits, below" (Chemistry
  // 6.2) — the form the Chemistry playbook gives a figure the source places
  // after its item. "Below" only: the same form with "above" (5.2's
  // calorimeter) would bind 18 finished items anew and strand their ledger
  // records, measured November 15, 2026.
  + `|(?:the|this) ${PICTURE_NOUN} of [^.?!;]{1,90}?,? below\\b`
  // A TABLE named by what it shows, above its item: "the table of specific
  // heats above" (Chemistry 5.1), "the table of formed elements above"
  // (Microbiology 17.3). The `(?! of)` guards above leave these unread, so
  // four items of 5.1 were bound to nothing; and on a page with several
  // tables the name is what says which one (`dependencyOf`).
  + '|(?:the|this) table of [^.?!;,]{1,60}? above\\b'
  // …and a PICTURE named by what it shows, above its item: "the figure of
  // the pH and pOH scales above" (Chemistry 14.2). Read so it binds ONLY to
  // the one picture its words pick out (`namedFigure`); where they pick out
  // none, or cannot tell two apart, the phrase binds as it does unread, so
  // the 18 finished items the "below" note above names keep the binding
  // they have (November 30, 2026).
  + ')',
  'i',
);
// …and with the named picture above read. ON since November 30, 2026: the
// parent read the 27 items it re-bound against their pages, ten of them on
// the wrong picture (a nearest-of-equal guess); `namedFigure` was rebuilt
// to bind the named picture or nothing, and the switch left on. Where the
// name picks out no one picture, the item binds as it does without it.
export const NAMED_PICTURE_ABOVE_ON = true;
// …and with the picture's or table's name between the article and the
// noun, and a direction after it: "Using the World Population Increase graph
// above" (Precalculus 1.2, December 4, 2026) bound nothing. Up to four words
// of name, none a function word, no comma. Read with the named picture above
// (not in the legacy reading), and bound only where the name picks out ONE
// block (`dependencyOf`); otherwise the item binds as the legacy reading
// binds it.
const VERB_NAMED_PHRASE = `|(?:using|use|from|refer to|according to|based on) (?:the|this) (?:(?!(?:the|this|a|an|of|in|on|and|or|to|for|with)\\b)[\\w'’-]+ ){1,4}${CONTEXT_NOUN}s? (?:above|below)\\b`;
const NAMED_PHRASE_RE = new RegExp(CONTEXT_PHRASE_RE.source.replace(/\)$/, `${VERB_NAMED_PHRASE}${NAMED_PICTURE_ABOVE})`), 'i');

/** The kinds of block an exercise can depend on, in the order they are
 * searched for; a graphplot is a KEY the learner draws, never a figure. */
const BLOCK_PATTERNS = [
  ['svg', /<svg\b[\s\S]*?<\/svg>/gi],
  ['table', /(?:^[ \t]*\|[^\n]*(?:\n|$)){2,}/gm],
  ['image', /!\[[^\]]*\]\([^)]*\)/g],
  ['img', /<img\b[^>]*>/gi],
];

/**
 * Every figure-like block in `src`, sorted by offset: `{ kind, index, end,
 * raw }` for closed apfigure / mediafigure shortcodes, inline `<svg>`,
 * Markdown pipe tables, Markdown images, and `<img>` tags. Code and HTML
 * comments are masked first (a fenced example is documentation). A block
 * inside one of `exerciseSpans` belongs to that exercise (a table inside a
 * selfcheck's model answer) and is dropped; of two nested blocks (an image
 * in a table cell) only the outer survives.
 */
export function figureLikeBlocks(source, { exerciseSpans = [] } = {}) {
  const src = maskCode(source).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
  const found = [];
  for (const kind of ['apfigure', 'mediafigure']) {
    for (const sc of shortcodes(src, kind)) {
      if (sc.closed) found.push({ kind, index: sc.index, end: sc.end });
    }
  }
  for (const [kind, re] of BLOCK_PATTERNS) {
    for (const m of src.matchAll(re)) found.push({ kind, index: m.index, end: m.index + m[0].length });
  }
  found.sort((a, b) => a.index - b.index || b.end - a.end);
  const blocks = [];
  let coveredTo = -1;
  for (const block of found) {
    if (block.index < coveredTo) continue; // nested in the previous block
    if (exerciseSpans.some((span) => block.index >= span.index && block.end <= span.end)) continue;
    // A Markdown table's title, where the page prints one: the bold line
    // directly above it ("**Bond Energies (kJ/mol)**"). It is what a
    // reference that names the table is matched against (`dependencyOf`);
    // it is not part of the block, so it is not part of an item's identity.
    const title = block.kind === 'table' ? (/(?:^|\n)\*\*([^\n]+?)\*\*[ \t]*\n\s*$/.exec(src.slice(Math.max(0, block.index - 400), block.index)) || [])[1] : undefined;
    blocks.push({ ...block, raw: src.slice(block.index, block.end), ...(title ? { title } : {}) });
    coveredTo = block.end;
  }
  return blocks;
}

/**
 * The phrase that binds an exercise to page context, with the direction it
 * points, or null. Reads the question, the hint, and — for a multiple
 * choice or selfcheck — the inner text, except a graph-mode multiple
 * choice's inner, which is figure-spec JSON whose `ariaLabel`s describe
 * the options, not the page. "below" wins only when nothing says "above":
 * "the table above lists … the values below" still reads from above.
 */
export function referencesContext({ kind, params = {}, inner = '' }, { legacy = false, namedAbove = NAMED_PICTURE_ABOVE_ON } = {}) {
  const scanInner = (kind === 'multiplechoice' && params.mode !== 'graph') || kind === 'selfcheck';
  const text = [params.question || '', params.hint || '', scanInner ? inner : ''].join(' ');
  // "…from the following data: N₂(g) + 2O₂(g) ⟶ 2NO₂(g) ΔH° = 66.4 kJ; …"
  // (Chemistry 5.3): what follows the colon is the data, in the stem itself.
  // Read as page context it bound the item to a diagram 500 lines up.
  const m = [...text.matchAll(new RegExp((namedAbove && !legacy ? NAMED_PHRASE_RE : CONTEXT_PHRASE_RE).source, 'gi'))]
    .find((match) => !(/\bfollowing\b/i.test(match[0]) && text[match.index + match[0].length] === ':'));
  if (!m) return null;
  // A figure or table named with a describing phrase says its own direction,
  // whatever else the text says ("…, below" beside a hint's "the value of k given above").
  const named = /^(?:the|this) \S+ of .*?(above|below)$/i.exec(m[0]);
  // Otherwise the QUESTION's own direction word decides, and the hint (and
  // the inner text) only when the question has none: "is shown below" in a
  // stem beside "the example above" in its hint bound the figure above
  // (Chemistry 17.2's Example 1 Check Your Learning, December 3, 2026).
  const question = params.question || '';
  const said = /\b(?:above|below)\b/i.test(question) ? question : text;
  const direction = named ? named[1].toLowerCase()
    : /\bbelow\b/i.test(said) && !/\babove\b/i.test(said) ? 'below' : 'above';
  return { phrase: m[0], direction };
}

/**
 * Which blocks a noun can mean. A "photograph" or "micrograph" is never a
 * Markdown table, so a picture noun refuses one — "in the photograph" used
 * to bind to the nearer table and skip the mediafigure it meant. "Data" and
 * "chart" can be a table or a figure, so they take whichever is nearest.
 *
 * A "table" is a Markdown table, or a picture whose description opens by
 * calling it one (the life-sciences table-image rule). It used to take the nearest block of any
 * kind, and "take each specific heat from the table above" bound eight items
 * of Chemistry 5.1 to the photograph of a solar plant that stands between
 * them and the table; 37 items in five books were bound to a picture with
 * the table they meant further up the page (measured November 16, 2026).
 * Where no table lies in the named direction the nearest block still
 * stands — a table printed as an image whose description does not call it
 * one — so the change un-binds nothing.
 */
const PICTURE_KINDS = new Set(['apfigure', 'mediafigure', 'svg', 'image', 'img']);
// The description opens "A table", "A three-column table". A file NAME is
// not read: Microbiology's `…_TaxaTable` is four pictures from one column of
// the Markdown table above it, and the table is what its items read.
const SAYS_TABLE = /\balt="(?:(?:a|an|the)\s+)?(?:[\w-]+\s+){0,2}table\b/i;
/** Is this block a table: a Markdown table, or a picture whose description opens by calling it one? */
export const isTableBlock = (block) => block.kind === 'table'
  || (PICTURE_KINDS.has(block.kind) && SAYS_TABLE.test(block.raw ?? ''));
const ANY_BLOCK = () => true;
const admittedBy = (phrase) => {
  const noun = ((phrase || '').match(new RegExp(CONTEXT_NOUN, 'i')) || [''])[0].toLowerCase();
  if (!noun || /^(data|chart)$/.test(noun)) return { admits: ANY_BLOCK };
  if (noun === 'table') return { admits: isTableBlock, orNearest: true };
  return { admits: (block) => PICTURE_KINDS.has(block.kind) };
};

/**
 * The block a reference resolves to: the nearest one ending before the
 * exercise ("above") or starting after it ("below") that the named noun can
 * mean, or null when there is none in that direction. Exercises are never
 * blocks, so a second "using the same graph" question skips the question
 * before it and binds to the figure both of them read.
 */
export function dependencyOf(exercise, blocks, reference) {
  if (!reference) return null;
  const { admits, orNearest } = admittedBy(reference.phrase);
  const nearest = (allowed) => {
    if (reference.direction === 'below') {
      return blocks.find((block) => block.index >= exercise.end && allowed(block)) ?? null;
    }
    let found = null;
    for (const block of blocks) {
      if (block.end > exercise.index) break;
      if (allowed(block)) found = block;
    }
    return found;
  };
  // "Using the World Population Increase graph above": the name between the
  // article and the noun picks the block, or nothing is bound — never the
  // nearest, which on a page of several pictures or tables is a guess (the
  // first reading bound three tables of Microbiology 15.3 to one).
  const verbNamed = VERB_NAMED.exec(reference.phrase ?? '');
  if (verbNamed) {
    const [, words, noun] = verbNamed;
    const picked = (/^(?:table|data)$/i.test(noun) ? onlyTableNamed(words, exercise, blocks, reference.direction) : null)
      ?? (/^table$/i.test(noun) ? null : namedFigure(words, exercise, blocks, reference.direction));
    return picked ?? dependencyOf(exercise, blocks, referencesContext(exercise, { legacy: true }));
  }
  const name = TABLE_NAMED.exec(reference.phrase ?? '');
  const figureName = FIGURE_NAMED.exec(reference.phrase ?? '');
  if (figureName && reference.direction === 'above') {
    return namedFigure(figureName[1], exercise, blocks, 'above') ?? dependencyOf(exercise, blocks, referencesContext(exercise, { legacy: true }));
  }
  return (name && namedTable(name[1], exercise, blocks, reference.direction))
    ?? (figureName && namedFigure(figureName[1], exercise, blocks, reference.direction))
    ?? nearest(admits) ?? (orNearest ? nearest(ANY_BLOCK) : null);
}

/**
 * "The table of bond energies above" on a page with several tables: the one
 * in that direction whose title and header row share the most words with the
 * name. Chemistry 7.5 prints "Bond Energies (kJ/mol)" and, below it,
 * "Average Bond Lengths and Bond Energies for Some Common Bonds"; both carry
 * the name's two words, so the title with the fewest words the name does not
 * say is the one named. A Markdown table is taken before a picture of it
 * (Microbiology prints the source's picture under its transcription), and
 * the nearest of what is left. Null when no table shares a word: the nearest
 * table then stands.
 *
 * Only the NAME is read, never the rest of the item. An item's other words
 * pick the wrong table as often as the right one (five math items under "the
 * table above" share a stray word with a table far up the page, measured
 * November 16, 2026), and a binding that moved with a reworded hint would
 * re-hash the item.
 */
const TABLE_NAMED = /^(?:the|this) table of (.+?),? (?:above|below)$/i;
const VERB_NAMED = new RegExp(`^(?:using|use|from|refer to|according to|based on) (?:the|this) (.+?) (${CONTEXT_NOUN})s? (?:above|below)$`, 'i');

/**
 * "The figure of the pH and pOH scales above" on a page with several
 * pictures: the ONE picture in that direction the name picks out, or null.
 * Chemistry 14.2's lime-juice items bound to the nearest picture above them,
 * the indicator photograph, where their stem names the chart of the pH and
 * pOH scales further up (solve:emit's packet, November 30, 2026).
 *
 * A picture is described by the name when its description — its alt, its
 * extended description, its caption, and its file name — says every one of
 * the name's words (two at least). One such picture is the one named. Of
 * several, the one whose TITLE (its file name and its alt's opening
 * sentence) says every word, if only one does: "the micrograph of the cells
 * of the epidermis" (Anatomy and Physiology 5.1), where five pictures'
 * captions talk of the cells of the epidermis and one is filed as
 * `505_Cells_of_the_Epidermis`; "the figure of molecular structures"
 * (Chemistry 7.6), where every drawing's caption says "molecular structure"
 * and one alt opens "A table of molecular structures". Otherwise null, and
 * the phrase binds as it does unread.
 *
 * Never the best of several or the nearer of equals: a wrong binding hands
 * the blind solver the wrong picture, which is worse than none. That guess
 * bound 7.6's four items to the nearest drawing whose caption said
 * "molecular structure", 9.5's to nitrogen's speeds where the noble gases'
 * are named, and 9.6's to an exercise's six small graphs where the graph of
 * Z against pressure is named (the parent's reading, November 30, 2026).
 */
const FIGURE_NAMED = /^(?:the|this) (?:figure|photograph|photo|diagram|chart|graph|image|drawing|illustration|micrograph) of (.+?),? (?:above|below)$/i;
function namedFigure(name, exercise, blocks, direction) {
  const wanted = [...nameWords(name)];
  if (wanted.length < 2) return null;
  const saysAll = (text) => {
    const says = nameWords(text);
    return wanted.every((word) => says.has(word));
  };
  const described = blocks.filter((block) => PICTURE_KINDS.has(block.kind)
    && (direction === 'below' ? block.index >= exercise.end : block.end <= exercise.index)
    && saysAll(pictureDescription(block)));
  if (described.length < 2) return described[0] ?? null;
  const titled = described.filter((block) => saysAll(pictureTitle(block)));
  return titled.length === 1 ? titled[0] : null;
}
// A file name's words: `anatomy-physiology/505_Cells_of_the_Epidermis` says
// "cells of the epidermis"; the folder is the book, not the picture.
const fileWords = (raw) => ((/\bsrc="([^"]*)"/.exec(raw) || [])[1] ?? '').split('/').pop().replace(/_/g, ' ');
const pictureDescription = (block) => `${String(block.raw).replace(/\bsrc="[^"]*"/g, ' ')} ${fileWords(block.raw)}`;
const pictureTitle = (block) => {
  const alt = (/\balt="([^"]*)"/.exec(block.raw) || [])[1] ?? '';
  return `${fileWords(block.raw)} ${alt.split(/(?<=[.!?])\s/)[0]}`;
};
const NAME_STOP = new Set(['the', 'and', 'for', 'each', 'its', 'their', 'this', 'that', 'with', 'from', 'some']);
// A hyphenated word is its parts: "the second-period diagrams" names the
// picture whose caption says "in the second period", and "the
// polystyrene-cup calorimeter" the one of "two polystyrene cups". Read as
// one word, neither is in any description, and six items of Chemistry 5.2
// and 8.4 bound nothing; read as parts, those six bind their picture and no
// other item of any book moves (measured December 1, 2026).
const nameWords = (text) => new Set((String(text).toLowerCase().replace(/[’']s\b/g, '').match(/[a-z]{3,}/g) || [])
  .map((word) => word.replace(/ies$/, 'y').replace(/s$/, '')).filter((word) => !NAME_STOP.has(word)));
// The ONE table in that direction whose title and header row say every word
// of the name — a Markdown table before a picture of one — or null.
function onlyTableNamed(name, exercise, blocks, direction) {
  const wanted = [...nameWords(name)];
  if (!wanted.length) return null;
  const saying = blocks.filter((block) => isTableBlock(block)
    && (direction === 'below' ? block.index >= exercise.end : block.end <= exercise.index)
    && wanted.every((word) => nameWords(`${block.title ?? ''} ${block.kind === 'table' ? block.raw.split('\n')[0] : pictureDescription(block)}`).has(word)));
  const markdown = saying.filter((block) => block.kind === 'table');
  if (markdown.length) return markdown.length === 1 ? markdown[0] : null;
  return saying.length === 1 ? saying[0] : null;
}
function namedTable(name, exercise, blocks, direction) {
  const wanted = nameWords(name);
  const tables = blocks.filter((block) => isTableBlock(block)
    && (direction === 'below' ? block.index >= exercise.end : block.end <= exercise.index));
  // Nearest first, so of two equal candidates the nearer is kept.
  if (direction !== 'below') tables.reverse();
  let best = null;
  for (const table of tables) {
    const says = nameWords(`${table.title ?? ''} ${table.raw.split('\n')[0]}`);
    const shared = [...wanted].filter((word) => says.has(word)).length;
    if (!shared) continue;
    const titled = nameWords(table.title ?? table.raw.split('\n')[0]);
    const candidate = { table, shared, markdown: table.kind === 'table' ? 1 : 0, extra: [...titled].filter((word) => !wanted.has(word)).length };
    if (!best
      || candidate.shared > best.shared
      || (candidate.shared === best.shared && candidate.markdown > best.markdown)
      || (candidate.shared === best.shared && candidate.markdown === best.markdown && candidate.extra < best.extra)) best = candidate;
  }
  return best?.table ?? null;
}

/**
 * Does the item name a picture above it by what it shows, in words that
 * single out none (`namedFigure`)? The item then binds as if the name were
 * not read — to nothing, most often — and the blind solver is handed no
 * picture. A lint for the book being written (`lints.mjs`): the name is
 * reworded in words its picture's description says.
 */
export function namedPictureUnbound(exercise, blocks, reference = referencesContext(exercise)) {
  const figureName = reference?.direction === 'above' ? FIGURE_NAMED.exec(reference.phrase ?? '') : null;
  return Boolean(figureName) && !namedFigure(figureName[1], exercise, blocks, 'above');
}

/** The exercise shortcodes a page item can be, for `mediaBindings`. */
const EXERCISE_KINDS = ['multiplechoice', 'fillin', 'textin', 'selfcheck', 'sortbins'];

/**
 * The source image each exercise on a page is bound to, as a Map from
 * `"<kind>:<index>"` to the file stem of the `mediafigure` its stem points at
 * ("the figure above" under `src="chemistry/CNX_Chem_02_04_Question3a_img"`
 * gives `CNX_Chem_02_04_Question3a_img`). An exercise that names no figure,
 * or whose reference resolves to a table or a drawn figure, has no entry.
 *
 * The source gates read this for a lettered part that is ONLY an image
 * ("(a) [structure] (b) [structure]"): every such part's item prints the same
 * words, and the figure it is bound to is what tells the parts apart
 * (tools/lib/keyed-units.mjs `unitScore`).
 */
export function mediaBindings(source) {
  const exercises = EXERCISE_KINDS.flatMap((kind) => [...shortcodes(source, kind)].map((sc) => ({ kind, ...sc })));
  const blocks = figureLikeBlocks(source, { exerciseSpans: exercises });
  const bound = new Map();
  for (const exercise of exercises) {
    const block = dependencyOf(exercise, blocks, referencesContext(exercise));
    if (!block || block.kind !== 'mediafigure') continue;
    const src = /\bsrc="([^"]*)"/.exec(block.raw);
    if (src) bound.set(`${exercise.kind}:${exercise.index}`, src[1].split('/').pop());
  }
  return bound;
}
