/**
 * Every rule of a physical-sciences section page, ruled for the Chapter
 * Review page (`NN-chapter/chapter-review.md`, Physics 1; docs/subjects/
 * physics.md, "The Chapter Review page"). Ruled December 24, 2026.
 *
 * The page is keyed problems under two headings and a table of the
 * chapter's equations. A rule about an item, its math, a figure, a link, a
 * Source note, or the footer runs on it as on a section page. A rule about
 * what the page does not have (objectives, Summary, Key terms, Practice and
 * its floor) does not.
 *
 *   on  — runs on the page; `why` says what it reads there.
 *   off — does not run; `why` says what the page lacks.
 *   own — the page has its own form of the rule, in physics-review.mjs.
 *
 * Two tables, because a rule is scoped to a page in two ways:
 *
 * - REVIEW_NAMED_RULINGS holds every named lint that runs on a Physics page:
 *   those physics-rulings.mjs rules `on`, and those of consistency.mjs. A
 *   name ruled `off` or `own` is skipped on the page by lints-leaks.mjs.
 * - REVIEW_GATE_RULINGS holds every line of tools/lint/ that asks what kind
 *   of page it is reading, by a piece of that line.
 *
 * physics-review-rulings.test.mjs fails when a named lint has no ruling here
 * and when a line that asks the kind of page has none, so a rule added for
 * section pages is decided for this page in the same change.
 */
const ruled = (ruling, why, names) => names.map((name) => [name, Object.freeze({ ruling, why })]);

export const REVIEW_NAMED_RULINGS = Object.freeze(Object.fromEntries([
  ...ruled('on', 'A rule about an item: its stem, closing, unit, hint, or display.', [
    'percent-closing', 'display-unit-spellings', 'minus-in-word', 'redundant-unit-closing', 'italic-species-in-items',
    'repeated-sentence-in-stem', 'direction-options', 'written-ask-over-number-field', 'percent-closing-wording',
    'sub-in-textin-question', 'selfcheck-question-unpunctuated', 'passthrough-delimiter-in-item', 'closing-names-symbol',
    'question-asked-twice', 'repeated-stem', 'number-field-asks-choice', 'hint-names-operation', 'stem-unpunctuated',
    'underlined-item-unnamed', 'choice-opens-with-blank', 'display-sign', 'display-names-quantity', 'answers-vary-first',
    'angle-closing', 'drawn-names-place', 'cloze-hint-reread',
  ]),
  ...ruled('on', 'A rule about a self-check\'s rubric.', [
    'dangling-checkpoint', 'unbalanced-checkpoint', 'overlapping-checkpoints', 'stem-premise-checkpoint', 'rubric-lowercased-symbol',
  ]),
  ...ruled('on', 'A leak rule. The graded block it reads is the page\'s two problem headings (graded-block.mjs).', [
    'cloze-leak-both-ways', 'selfcheck-answers-later-item', 'hint-prints-key-word', 'stem-prints-sibling-key', 'stem-link-prints-key',
    'list-members-key-in-body', 'body-link-appendix-row-key', 'hint-prints-sibling-accept',
  ]),
  ...ruled('on', 'A rule about math or characters, read in the Key equations table and in the items.', [
    'italic-quantity-in-headings', 'function-name-outside-math', 'punctuation-in-inline-math', 'punctuation-in-display-math',
    'gas-constant-unit', 'symbol-given-number-in-math', 'sign-outside-variable-math', 'unbraced-exponent', 'entropy-unit-form',
    'array-subscript-before-hline', 'tilde-outside-math',
  ]),
  ...ruled('on', 'A reference to a section, a chapter, or an appendix is linked here as in a section page\'s stem.', [
    'unlinked-section-reference', 'appendix-link-imperative', 'in-chapter-reference-without-section', 'next-section-reference-without-section',
    'unlinked-section-in-stem', 'chapter-link-elsewhere', 'topic-chapter-without-section', 'section-reference-unlinked',
    'address-with-parenthesis', 'dead-link-undisclosed',
  ]),
  ...ruled('on', 'A rule about a figure or its alt; a problem\'s figure is a mediafigure.', [
    'figure-below-resolves', 'first-figure-not-eager', 'webp-footer-clause', 'image-with-two-alts', 'greek-word-in-alt',
  ]),
  ...ruled('on', 'A rule about a Source note, which a corrected key takes here too.', [
    'source-note-splits-lead-in', 'answer-graded-opening', 'corrected-key-source-value', 'source-note-before-introduced-figure',
    'corrected-key-note-template', 'source-note-before-display',
  ]),
  ...ruled('on', 'A rule about the footer or the frontmatter\'s plain text.', [
    'markup-in-description', 'added-closing-undisclosed', 'footer-quotes-textin-key', 'footer-prints-choice-key', 'stale-unwritten-clause',
  ]),
  ...ruled('on', 'The source prints two of Volume 1\'s Additional Problems in a section as well (Chapter 10 in 12.1, Chapter 16 in 16.4); the page\'s exercises are read from the map\'s `reviews`.', [
    'exercise-in-two-sections',
  ]),
  ...ruled('off', 'The page has no Key terms.', ['key-term-alias-before-dash', 'key-terms-form']),
  ...ruled('off', 'The page has none of the source\'s section headings: its three are its own, held by review-headings.', ['heading-depth-off-source']),
  ...ruled('off', 'It reads a chapter landing only.', ['landing-description-sections']),
  ...ruled('own', 'The description ends "— adapted from <source>, Chapter N." (review-description-ending).', ['description-ending']),
]));

/** Does this named lint run on a Chapter Review page? A name with no ruling runs, and the test beside this file fails. */
export const runsOnReviewPage = (name) => (REVIEW_NAMED_RULINGS[name]?.ruling ?? 'on') === 'on';

/** `file → [[a piece of the line, ruling, why], …]`. */
export const REVIEW_GATE_RULINGS = Object.freeze({
  'chemistry-ch12c.mjs': [
    ['readdirSync(contentRoot)', 'off', 'Lists the numbered sections a reference can name; a Chapter Review page has no section number.'],
    ['readdirSync(path.join(contentRoot, chapter))', 'off', 'The same list of numbered sections.'],
    ['data.source_section', 'off', 'The number of a listed section.'],
    ['attributes.source_section', 'on', 'The page has no section of its own, so every section it names is linked.'],
  ],
  'chemistry-ch14b.mjs': [
    ['isKnowledgeCheckText =', 'off', 'The page is no Knowledge Check.'],
    ['hasPractice =', 'on', 'The page has no Practice heading, so a message says "the items".'],
    ['const PRACTICE_WORDS =', 'on', 'A footer clause about the items is known by "fill-in" or "exercise" too.'],
    ['const practiceRange = gradedBlock', 'on', 'The graded block is the two problem headings.'],
  ],
  'chemistry-ch14c.mjs': [
    ['const end = /^## (?:Summary|Key equations', 'off', 'The page has no body of the source\'s sections above its table.'],
  ],
  'chemistry-ch16.mjs': [
    ['source_section', 'on', 'The page has no section of its own, so every section a stem names is linked.'],
  ],
  'chemistry-ch17.mjs': [
    ['gradedBlock(text)?.[0]', 'on', 'The body is what stands above the first problem heading.'],
  ],
  'chemistry-ch17b.mjs': [
    ['Practice\\b', 'off', 'The atomic-mass note is Chemistry\'s.'],
  ],
  'chemistry-ch18b.mjs': [
    ['_index', 'off', 'Reads a chapter landing; it passes over the landing\'s Chapter Review bullet.'],
  ],
  'chemistry-ch21.mjs': [
    ['gradedBlock(src)', 'on', 'Items are grouped by problem heading.'],
    ['gradedGroupStarts(src)', 'on', 'Items are grouped by problem heading.'],
  ],
  'chemistry-ch21b.mjs': [
    ['const own = sectionOfPage(filename)', 'on', 'The page has no section of its own, so every section it names is linked.'],
  ],
  'chemistry-links.mjs': [
    ['reviewChapterOf(filename) === null', 'on', 'A page with a figure says it was re-encoded.'],
  ],
  'chemistry-page.mjs': [
    ['const section = sectionOfPage(filename)', 'own', 'review-description-ending.'],
    ['reviewChapterOf(filename) === null', 'on', 'The first figure, and only it, is eager.'],
  ],
  'consistency.mjs': [
    ['const chapter = reviewChapterOf(filename)', 'on', 'exercise-in-two-sections, from the map\'s `reviews`.'],
    ['chapter === null ? sectionOfPage(filename)', 'on', 'exercise-in-two-sections, from the map\'s `reviews`.'],
  ],
  'lints-leaks.mjs': [
    ['const practice = /^## Practice', 'off', 'An objective heading\'s period; the page has no `### ` heading (review-headings).'],
    ['gradedBlock(text) ?? [Infinity', 'on', 'The leak rules between neighbouring items.'],
    ['const isChapterReview = reviewChapterOf', 'on', 'What tells the page from a section.'],
    ['sectionOfPage(filename) !== null || isChapterReview', 'on', 'A link goes to the section meant, never to a chapter\'s landing.'],
  ],
  'lints.mjs': [
    ['const isRegularSection =', 'off', 'The numbered section page itself.'],
    ['const isChapterIndex =', 'off', 'The chapter landing itself.'],
    ['const isChapterReview = reviewChapterOf', 'on', 'What tells the page from a section.'],
    ['const isTextbookPage =', 'on', 'The rules a section and this page share.'],
    ['.test(filename) && /^source_chapter', 'off', 'Reads a chapter landing; its last bullet is review-landing-bullet\'s.'],
    ['if (isRegularSection) {', 'off', 'The Practice block: its place, its objective groups, its floor. The page is keyed only, and its headings are review-headings\'.'],
    ["h.title === 'Practice'", 'off', 'The Practice block, as above.'],
    ['if (isChapterReview) practiceRange', 'on', 'The problems run on: the rule of three items in a row is the body\'s.'],
    ["isTextbookPage && !(params.hint || '').trim()", 'on', 'Every item has a hint.'],
    ['isRegularSection && graphplots.length >= 2', 'off', 'It asks for an added graph choice; nothing is added to this page.'],
    ['isTextbookPage || isKnowledgeCheck)', 'on', 'Every self-check has a rubric.'],
    ['isTextbookPage || isKnowledgeCheck || isChapterIndex', 'on', 'The page closes on a real attribution footer.'],
    ['const practiceAt = gradedBlock', 'on', 'The limit legend, group by group.'],
    ['const groupStarts = gradedGroupStarts', 'on', 'The limit legend, group by group.'],
    ['if (!isAppendixPage) {', 'on', 'A Source note follows the figure or table its paragraph introduces.'],
  ],
  'physics-boxes.mjs': [
    ['if (sectionOfPage(filename))', 'off', 'A law set in a callout; review-no-callout refuses every callout. The value of g and the box counts of this file run.'],
  ],
  'validate-content.mjs': [
    ['function checkFront(file', 'on', 'The kinds of page a file\'s frontmatter is held to.'],
    ['if (isChapterReview) {', 'on', '`source_review` here and nowhere else.'],
    ["join(dir, name, '_index.md')", 'off', 'Reads landings.'],
    ['if (isChapterIndex) {', 'off', 'The landing\'s `source_chapter`.'],
    ['source_chapter', 'off', 'The landing\'s and a Knowledge Check\'s; the page\'s own is `source_review`.'],
    ['source_section', 'own', 'The page declares `source_review`, its chapter.'],
    ['if (isNumberedSection) {', 'off', 'The section number and the objectives callout.'],
    ['isNumberedSection: ', 'off', 'The page\'s name has no section number.'],
    ['isChapterIndex: ', 'off', 'The landing itself.'],
    ["e.name !== '_index.md'", 'on', 'The page is one of the chapter\'s pages.'],
    ["join(dir, '_index.md')", 'off', 'Reads landings.'],
    ["join(dir, fdr, '_index.md')", 'off', 'Reads landings.'],
    ["join(dir, endingChapter, '_index.md')", 'off', 'Reads landings.'],
    ['/_index.md: ', 'on', 'The landing lists the page last, as **Chapter Review**.'],
    ['\\d{2}-', 'own', 'The page takes no number: its name, its weight, and its place are held beside the numbered pages\'.'],
  ],
});
