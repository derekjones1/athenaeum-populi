import { createHash } from 'node:crypto';
import {
  existsSync,
  readFileSync,
  readdirSync,
} from 'node:fs';
import path from 'node:path';
import { CHAPTER_REVIEW_FILE } from './books.mjs';
import { mathSpans, parseFrontmatter, shortcodeParams, walkMarkdown } from './content.mjs';

// Re-exported because `validate-content` and the source audit both read local
// frontmatter through this module; the implementation now lives with the other
// content primitives so the structure validator and this audit cannot drift.
export { parseFrontmatter };

// Every `<section class>` a pinned OpenStax module uses for something other
// than instructional prose. The math bundles and Biology 2e use the first
// eight; Microbiology puts its objectives in a `learning-objectives` section
// (its `<md:abstract/>` is empty — see `parseModuleXml`) and adds four
// end-matter exercise classes of its own; Anatomy and Physiology 2e adds
// `interactive-exercise` (Interactive Link Questions) and `references` (a
// citation list some sections end with); Chemistry 2e adds `exercises` (its
// end-of-section set) and `key-equations`; University Physics adds the four
// `review-…` classes of its chapter review (conceptual questions, problems,
// additional problems, challenge problems). A class missing here surfaces as a
// `heading-needs-review` on every section of the book, so keep this list the
// union of every bundle's classes, not the current bundle's.
const EXCLUDED_CORE_SECTION_CLASSES = new Set([
  'key-concepts',
  'section-exercises',
  'writing',
  'summary',
  'multiple-choice',
  'critical-thinking',
  'visual-exercise',
  'free-response',
  'learning-objectives',
  'fill-in-the-blank',
  'true-false',
  'matching',
  'short-answer',
  'interactive-exercise',
  'references',
  'exercises',
  'key-equations',
  'review-conceptual-questions',
  'review-problems',
  'review-additional-problems',
  'review-challenge',
]);

/**
 * The `<section class>`es that belong to a CHAPTER, not to the module that
 * holds them: University Physics keeps each chapter's Additional and
 * Challenge Problems in its last module, and the chapter's Chapter Review
 * page carries them (docs/subjects/physics.md, "The Chapter Review page").
 * Re-exported by keyed-units.mjs, where the gates that read units take it.
 */
export const CHAPTER_LEVEL_CLASSES = Object.freeze(['review-additional-problems', 'review-challenge']);

/** The `<section class>` of a table of key equations: one per section in Chemistry 2e, one per chapter in University Physics. */
export const KEY_EQUATIONS_CLASS = 'key-equations';

const MATCH_STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'each', 'for', 'from',
  'in', 'is', 'it', 'of', 'on', 'or', 'that', 'the', 'their', 'this', 'to',
  'use', 'using', 'with', 'you', 'your',
]);

export function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function decodeXmlEntities(value) {
  return value
    .replace(/&#x([\da-f]+);/gi, (_, digits) => String.fromCodePoint(Number.parseInt(digits, 16)))
    .replace(/&#(\d+);/g, (_, digits) => String.fromCodePoint(Number.parseInt(digits, 10)))
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&amp;', '&')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&copy;', '©');
}

function findTagEnd(xml, start) {
  let quote = null;
  for (let index = start; index < xml.length; index++) {
    const character = xml[index];
    if (quote) {
      if (character === quote) quote = null;
    } else if (character === '"' || character === "'") {
      quote = character;
    } else if (character === '>') {
      return index;
    }
  }
  throw new Error(`unterminated XML tag starting at byte ${start - 1}`);
}

function parseAttributes(source) {
  const attributes = {};
  const nameMatch = source.match(/^\s*([^\s/>]+)/);
  if (!nameMatch) return { name: '', attributes };
  const name = nameMatch[1];
  let index = nameMatch[0].length;

  while (index < source.length) {
    while (/\s/.test(source[index] || '')) index++;
    if (index >= source.length || source[index] === '/') break;
    const attributeMatch = source.slice(index).match(/^([^\s=/>]+)/);
    if (!attributeMatch) break;
    const attributeName = attributeMatch[1];
    index += attributeMatch[0].length;
    while (/\s/.test(source[index] || '')) index++;
    if (source[index] !== '=') {
      attributes[attributeName] = '';
      continue;
    }
    index++;
    while (/\s/.test(source[index] || '')) index++;
    const quote = source[index];
    if (quote !== '"' && quote !== "'") {
      throw new Error(`unquoted XML attribute ${attributeName}`);
    }
    const end = source.indexOf(quote, index + 1);
    if (end === -1) throw new Error(`unterminated XML attribute ${attributeName}`);
    attributes[attributeName] = decodeXmlEntities(source.slice(index + 1, end));
    index = end + 1;
  }

  return { name, attributes };
}

/**
 * Parse the deliberately conservative XML used by OpenStax collections and
 * CNXML modules. The parser keeps namespace prefixes on element/attribute
 * names and does not perform DTD expansion or network access.
 */
export function parseXml(xml) {
  const document = { name: '#document', attributes: {}, children: [] };
  const stack = [document];
  let index = 0;

  while (index < xml.length) {
    const opening = xml.indexOf('<', index);
    if (opening === -1) {
      const tail = decodeXmlEntities(xml.slice(index));
      if (tail) stack.at(-1).children.push(tail);
      break;
    }
    if (opening > index) {
      const text = decodeXmlEntities(xml.slice(index, opening));
      if (text) stack.at(-1).children.push(text);
    }

    if (xml.startsWith('<!--', opening)) {
      const end = xml.indexOf('-->', opening + 4);
      if (end === -1) throw new Error(`unterminated XML comment at byte ${opening}`);
      index = end + 3;
      continue;
    }
    if (xml.startsWith('<![CDATA[', opening)) {
      const end = xml.indexOf(']]>', opening + 9);
      if (end === -1) throw new Error(`unterminated CDATA at byte ${opening}`);
      stack.at(-1).children.push(xml.slice(opening + 9, end));
      index = end + 3;
      continue;
    }
    if (xml.startsWith('<?', opening)) {
      const end = xml.indexOf('?>', opening + 2);
      if (end === -1) throw new Error(`unterminated XML processing instruction at byte ${opening}`);
      index = end + 2;
      continue;
    }
    if (xml.startsWith('<!', opening)) {
      const end = findTagEnd(xml, opening + 2);
      index = end + 1;
      continue;
    }

    const end = findTagEnd(xml, opening + 1);
    const tag = xml.slice(opening + 1, end);
    if (tag.startsWith('/')) {
      const closingName = tag.slice(1).trim();
      const current = stack.pop();
      if (!current || current.name !== closingName) {
        throw new Error(`mismatched XML closing tag </${closingName}> at byte ${opening}; expected </${current?.name || '?'}>`);
      }
    } else {
      const selfClosing = /\/\s*$/.test(tag);
      const source = selfClosing ? tag.replace(/\/\s*$/, '') : tag;
      const { name, attributes } = parseAttributes(source);
      if (!name) throw new Error(`empty XML element at byte ${opening}`);
      const element = { name, attributes, children: [] };
      stack.at(-1).children.push(element);
      if (!selfClosing) stack.push(element);
    }
    index = end + 1;
  }

  if (stack.length !== 1) {
    throw new Error(`unclosed XML element <${stack.at(-1).name}>`);
  }
  return document;
}

export function localName(nodeOrName) {
  const name = typeof nodeOrName === 'string' ? nodeOrName : nodeOrName?.name || '';
  return name.includes(':') ? name.slice(name.lastIndexOf(':') + 1) : name;
}

export function elementChildren(node, wantedName = null) {
  return (node?.children || []).filter((child) => (
    typeof child !== 'string' && (wantedName == null || localName(child) === wantedName)
  ));
}

export function firstElement(node, wantedName) {
  return elementChildren(node, wantedName)[0] || null;
}

export function textContent(node) {
  if (typeof node === 'string') return node;
  return (node?.children || []).map(textContent).join(' ');
}

export function descendants(node, predicate, { prune = () => false } = {}) {
  const matches = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') return;
    if (predicate(candidate)) matches.push(candidate);
    if (prune(candidate)) return;
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return matches;
}

export function normalizeText(value) {
  return decodeXmlEntities(String(value || ''))
    // A Unicode sub/superscript digit (CO₂, G₀, 10⁻⁷) becomes its own token,
    // the way a source <sub>/<sup> element does once its tags are stripped,
    // so a page heading "Acetyl CoA to CO₂" matches the source's "CO<sub>2</sub>".
    .replace(/[\u2080-\u2089\u2070\u00B9\u00B2\u00B3\u2074-\u2079]/g, (digit) => ` ${digit.normalize('NFKC')}`)
    // The source writes the increment operator (U+2206 ∆) where the page
    // writes the Greek capital delta (U+0394 Δ); the two are the same "ΔG".
    .replace(/\u2206/g, '\u0394')
    // Anatomy and Physiology writes a doubled plus for a divalent cation
    // (`Ca<sup>++</sup>`, which prints "Ca ++" once its tags are stripped)
    // where the house form is the Unicode "Ca²⁺"; both read as "ca 2+", so a
    // keyed option "calcium (Ca++)" matches the page's "calcium (Ca²⁺)".
    .replace(/\s*\+\+(?=\s|\)|$)/g, ' 2+')
    .normalize('NFKC')
    .toLocaleLowerCase('en-US')
    .replace(/[−–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    // The prime family: U+2032 and the source's U+02B9 (a modifier LETTER,
    // which the letter filter below would otherwise keep) both read as the
    // typewriter apostrophe, so "5ʹ end" and "5′ end" are one key.
    .replace(/[′ʹʼ]/g, "'")
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Preserve mathematical operators while normalizing prose/TeX for source
 * revision triage. This is deliberately stricter than normalizeText: a sign
 * change such as −3/5 → +3/5 must remain visible. */
export function normalizeSemanticText(value) {
  let normalized = decodeXmlEntities(String(value || '')).normalize('NFKC');
  let previous;
  do {
    previous = normalized;
    normalized = normalized.replace(
      /\\(?:tfrac|dfrac|cfrac|frac)\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,
      '($1)/($2)',
    );
  } while (normalized !== previous);
  normalized = normalized
    .replace(/\\(?:leq|le)\b/g, '≤')
    .replace(/\\(?:geq|ge)\b/g, '≥')
    .replace(/\\(?:neq|ne)\b/g, '≠')
    .replace(/\\(?:cdot|times)\b/g, '*')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\(?:left|right)\b/g, '')
    .replace(/\\[A-Za-z]+\*?/g, ' ')
    .replace(/[{}]/g, ' ')
    .toLocaleLowerCase('en-US')
    .replace(/[−–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[\u200b\u2060]/g, '')
    .replace(/[^\p{L}\p{N}+\-*\/^<>=≤≥≠().]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*([+\-*\/^<>=≤≥≠()])\s*/g, '$1');
  return normalized;
}

function significantTokens(value) {
  return normalizeText(value)
    .split(' ')
    .map((token) => ({
      solving: 'solve',
      graphing: 'graph',
      factoring: 'factor',
      dividing: 'divide',
      finding: 'find',
      evaluating: 'evaluate',
    })[token] || token)
    .map((token) => {
      if (token.length > 4 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
      if (token.length > 4 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
      return token;
    })
    .filter((token) => token && (!MATCH_STOPWORDS.has(token) || /^\d+$/.test(token)));
}

export function tokenSimilarity(left, right) {
  const a = new Set(significantTokens(left));
  const b = new Set(significantTokens(right));
  if (!a.size && !b.size) return 1;
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const token of a) if (b.has(token)) intersection++;
  return intersection / (a.size + b.size - intersection);
}

export function phraseCoverage(needle, haystack) {
  const normalizedNeedle = normalizeText(needle);
  const normalizedHaystack = normalizeText(haystack);
  if (!normalizedNeedle) return 1;
  if (normalizedHaystack.includes(normalizedNeedle)) return 1;
  // MathML sometimes represents an italic word as adjacent one-letter <mi>
  // nodes (for example r-i-s-e). Those letters are formatting noise for prose
  // objective matching, while numbers remain meaningful.
  const useful = (token) => token && (!/^\p{L}$/u.test(token) || /^\d$/u.test(token));
  const needleTokens = new Set(normalizedNeedle.split(' ').filter(useful));
  const haystackTokens = new Set(normalizedHaystack.split(' ').filter(useful));
  let found = 0;
  for (const token of needleTokens) if (haystackTokens.has(token)) found++;
  return needleTokens.size ? found / needleTokens.size : 1;
}

function shingleCoverage(source, local, width = 5) {
  const sourceTokens = normalizeText(source).split(' ').filter(Boolean);
  const localTokens = normalizeText(local).split(' ').filter(Boolean);
  if (sourceTokens.length < width) return phraseCoverage(source, local);
  const sourceShingles = new Set();
  const localShingles = new Set();
  for (let index = 0; index <= sourceTokens.length - width; index++) {
    sourceShingles.add(sourceTokens.slice(index, index + width).join(' '));
  }
  for (let index = 0; index <= localTokens.length - width; index++) {
    localShingles.add(localTokens.slice(index, index + width).join(' '));
  }
  let found = 0;
  for (const shingle of sourceShingles) if (localShingles.has(shingle)) found++;
  return sourceShingles.size ? found / sourceShingles.size : 1;
}

function directText(node, childName) {
  const child = firstElement(node, childName);
  return child ? normalizeWhitespace(textContent(child)) : '';
}

export function normalizeWhitespace(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

/**
 * Parse an OpenStax collection. Most collections are flat: every top-level
 * `<subcollection>` under `<content>` is a chapter (its own `<content>` holds
 * `<module>` children directly). Some collections (e.g. Biology 2e) nest one
 * more level: a top-level `<subcollection>` is a *unit* whose `<content>`
 * holds chapter `<subcollection>` elements instead of modules directly. This
 * parser handles both shapes: a subcollection is a chapter exactly when its
 * own `<content>` has direct `<module>` children; otherwise it is treated as
 * a unit and its nested chapter subcollections are read instead. Chapters are
 * numbered 1-based in document order across every unit.
 *
 * A collection may also carry top-level `<module>` elements outside any
 * subcollection — a preface before the first chapter, appendices after the
 * last — collected as `frontMatterModuleIds` / `backMatterModuleIds`.
 */
export function parseCollectionXml(xml) {
  const document = parseXml(xml);
  const collection = firstElement(document, 'collection');
  if (!collection) throw new Error('collection XML has no <collection> root');
  const metadata = firstElement(collection, 'metadata');
  const content = firstElement(collection, 'content');
  if (!metadata || !content) throw new Error('collection XML needs metadata and content');

  const chapters = [];
  const frontMatterModuleIds = [];
  const backMatterModuleIds = [];
  let unitIndex = 0;

  const addChapter = (subcollection, unit) => {
    const chapterContent = firstElement(subcollection, 'content');
    const moduleIds = elementChildren(chapterContent, 'module').map((module) => module.attributes.document);
    if (moduleIds.some((moduleId) => !moduleId)) {
      throw new Error(`collection chapter ${chapters.length + 1} contains a module without a document id`);
    }
    chapters.push({
      chapter: chapters.length + 1,
      title: directText(subcollection, 'title'),
      unit,
      moduleIds,
      introModuleId: moduleIds[0] || null,
      sectionModuleIds: moduleIds.slice(1),
    });
  };

  for (const child of elementChildren(content)) {
    const name = localName(child);
    if (name === 'module') {
      const moduleId = child.attributes.document;
      if (!moduleId) throw new Error('collection XML contains a top-level module without a document id');
      (chapters.length ? backMatterModuleIds : frontMatterModuleIds).push(moduleId);
      continue;
    }
    if (name !== 'subcollection') continue;
    const childContent = firstElement(child, 'content');
    const directModuleIds = elementChildren(childContent, 'module');
    if (directModuleIds.length > 0) {
      addChapter(child, null);
      continue;
    }
    unitIndex += 1;
    const unit = { index: unitIndex, title: directText(child, 'title') };
    for (const nested of elementChildren(childContent, 'subcollection')) addChapter(nested, unit);
  }

  return {
    title: directText(metadata, 'title'),
    slug: directText(metadata, 'slug'),
    uuid: directText(metadata, 'uuid'),
    license: directText(metadata, 'license'),
    chapters,
    frontMatterModuleIds,
    backMatterModuleIds,
  };
}

function isExcludedCoreSection(section) {
  const className = section.attributes.class || '';
  if (EXCLUDED_CORE_SECTION_CLASSES.has(className)) return true;
  const title = normalizeText(directText(section, 'title'));
  return title === 'self check'
    || /^chapter(?: \d+)? review exercises$/.test(title)
    || /^(?:chapter(?: \d+)? )?practice test$/.test(title);
}

function coreInstructionalSections(content) {
  return elementChildren(content, 'section').filter((section) => !isExcludedCoreSection(section));
}

function countWithin(nodes, wantedName, options = {}) {
  return nodes.reduce((count, node) => count + descendants(
    node,
    (candidate) => localName(candidate) === wantedName,
    options,
  ).length, 0);
}

// A source practice prompt inside the instructional text: the algebra books'
// and Precalculus's `note.try`, the Calculus volumes' `note.checkpoint`, and
// University Physics's `note.check-understanding` (December 23, 2026).
const TRY_NOTE_CLASSES = new Set(['try', 'checkpoint', 'check-understanding']);
const isTryNote = (node) => localName(node) === 'note' && TRY_NOTE_CLASSES.has(node.attributes.class);

function instructionalTextFromSections(sections) {
  const strings = [];
  const visit = (node) => {
    if (typeof node === 'string') {
      strings.push(node);
      return;
    }
    if (isTryNote(node)) return;
    for (const child of node.children || []) visit(child);
  };
  for (const section of sections) visit(section);
  return normalizeWhitespace(strings.join(' '));
}

function mathMlText(node) {
  if (typeof node === 'string') return node;
  const name = localName(node);
  const children = elementChildren(node);
  if (name === 'mfrac' && children.length >= 2) {
    return `(${mathMlText(children[0])})/(${mathMlText(children[1])})`;
  }
  if (name === 'msup' && children.length >= 2) {
    return `(${mathMlText(children[0])})^(${mathMlText(children[1])})`;
  }
  if (name === 'msub' && children.length >= 2) {
    return `(${mathMlText(children[0])})_(${mathMlText(children[1])})`;
  }
  if (name === 'msubsup' && children.length >= 3) {
    return `(${mathMlText(children[0])})_(${mathMlText(children[1])})^(${mathMlText(children[2])})`;
  }
  if (name === 'msqrt') return `sqrt(${(node.children || []).map(mathMlText).join('')})`;
  if (name === 'mroot' && children.length >= 2) {
    return `root(${mathMlText(children[1])},${mathMlText(children[0])})`;
  }
  if (name === 'mfenced') {
    return `${node.attributes.open || '('}${(node.children || []).map(mathMlText).join('')}${node.attributes.close || ')'}`;
  }
  if (['mi', 'mn', 'mo', 'mtext'].includes(name)) {
    return (node.children || []).map(mathMlText).join('');
  }
  return (node.children || []).map(mathMlText).join('');
}

function semanticTextContent(node) {
  if (typeof node === 'string') return node;
  if (localName(node) === 'math') return mathMlText(node);
  if (localName(node) === 'media' && node.attributes.alt) return node.attributes.alt;
  return (node?.children || []).map(semanticTextContent).join(' ');
}

export function parseModuleXml(xml) {
  const parsed = parseXml(xml);
  const document = firstElement(parsed, 'document');
  if (!document) throw new Error('CNXML has no <document> root');
  const metadata = firstElement(document, 'metadata');
  const content = firstElement(document, 'content');
  if (!metadata || !content) throw new Error('CNXML needs metadata and content');
  // Objectives live in `<md:abstract>` (math bundles, Biology 2e) or, when
  // that element is empty, in the first `<section class="learning-objectives">`
  // of the content (Microbiology). Either way they are the list items.
  const abstract = firstElement(metadata, 'abstract');
  let objectives = abstract
    ? descendants(abstract, (node) => localName(node) === 'item').map((item) => normalizeWhitespace(textContent(item)))
    : [];
  if (!objectives.length) {
    const objectiveSection = elementChildren(content, 'section')
      .find((section) => section.attributes.class === 'learning-objectives');
    if (objectiveSection) {
      objectives = descendants(objectiveSection, (node) => localName(node) === 'item')
        .map((item) => normalizeWhitespace(textContent(item)));
    }
  }
  const sections = coreInstructionalSections(content);
  const tryNotes = sections.flatMap((section) => descendants(
    section,
    (node) => isTryNote(node),
  ));
  const tries = tryNotes.map((note) => {
    const problem = descendants(note, (node) => localName(node) === 'problem')[0];
    const solution = descendants(note, (node) => localName(node) === 'solution')[0];
    return {
      id: note.attributes.id || '',
      problem: normalizeWhitespace(semanticTextContent(problem || note)),
      solution: normalizeWhitespace(semanticTextContent(solution || '')),
      problemMath: problem
        ? descendants(problem, (node) => localName(node) === 'math')
          .map((math) => normalizeSemanticText(mathMlText(math)))
        : [],
      solutionMath: solution
        ? descendants(solution, (node) => localName(node) === 'math')
          .map((math) => normalizeSemanticText(mathMlText(math)))
        : [],
    };
  });

  return {
    moduleId: directText(metadata, 'content-id'),
    uuid: directText(metadata, 'uuid'),
    title: directText(document, 'title'),
    objectives,
    coreHeadings: sections.map((section) => directText(section, 'title')).filter(Boolean),
    instructionalText: instructionalTextFromSections(sections),
    tries,
    counts: {
      examples: countWithin(sections, 'example'),
      figures: countWithin(sections, 'figure'),
      tables: countWithin(sections, 'table'),
      terms: countWithin(sections, 'term'),
      tries: tries.length,
    },
  };
}

function localInteractions(body) {
  const matches = [];
  // fillin/multiplechoice/graphplot are math shortcodes (MathLive input,
  // graded values). textin is their word counterpart — a short-text answer,
  // still expressed as a self-closing shortcode with the same question/answer
  // param shape, so it shares this pass.
  for (const match of body.matchAll(/\{\{<\s*(fillin|multiplechoice|graphplot|textin)\b([\s\S]*?)>\}\}/g)) {
    const params = shortcodeParams(match[2]);
    matches.push({
      index: match.index,
      type: match[1],
      question: params.question || '',
      answer: params.answerDisplay || params.answer || '',
    });
  }
  // sortbins is paired; its JSON inner (bins, items, assignments) is both
  // the exercise body and the key, so it stands in for the answer.
  for (const match of body.matchAll(/\{\{<\s*sortbins\b([\s\S]*?)>\}\}([\s\S]*?)\{\{<\s*\/sortbins\s*>\}\}/g)) {
    const params = shortcodeParams(match[1]);
    matches.push({
      index: match.index,
      type: 'sortbins',
      question: params.question || '',
      answer: normalizeWhitespace(match[2]),
    });
  }
  // selfcheck is paired and has no answer param at all — its inner Markdown
  // content (the model answer a learner reveals) stands in for the answer.
  for (const match of body.matchAll(/\{\{<\s*selfcheck\b([\s\S]*?)>\}\}([\s\S]*?)\{\{<\s*\/selfcheck\s*>\}\}/g)) {
    const params = shortcodeParams(match[1]);
    matches.push({
      index: match.index,
      type: 'selfcheck',
      question: params.question || '',
      answer: normalizeWhitespace(match[2]),
    });
  }
  matches.sort((left, right) => left.index - right.index);
  return matches.map(({ type, question, answer }) => ({
    type,
    question,
    answer,
    semanticQuestion: normalizeSemanticText(question),
    semanticAnswer: normalizeSemanticText(answer),
    // Through the shared extractor, which shields `\$`. Scanning raw meant an
    // authored money amount opened a span, so every later span in the same
    // string was sliced at the wrong delimiter and compared as garbage.
    questionMath: mathSpans(question, { allowNewlines: true }).map((span) => normalizeSemanticText(span.tex)),
    answerMath: mathSpans(answer, { allowNewlines: true }).map((span) => normalizeSemanticText(span.tex)),
  }));
}

const GREEK_MACROS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η',
  theta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ',
  sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ',
  Psi: 'Ψ', Omega: 'Ω',
};

function markdownPlainText(markdown) {
  return decodeXmlEntities(markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, ' $1 ')
    .replace(/\{\{<\/?[^>]+>\}\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\(?:tfrac|frac|dfrac|cfrac)\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 over $2 ')
    .replace(/\\text\{([^{}]*)\}/g, ' $1 ')
    // A named function or operator IS a word of the objective ("Analyze the
    // graph of y=tan x"): keep its name before the macro sweep below erases
    // it, or the objective can never be located in a page that sets it in
    // KaTeX — precalculus 6.2's two tan objectives audited at 75–80% for a
    // year on exactly this.
    .replace(/\\(sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp)\b/g, ' $1 ')
    // A Greek letter or a degree sign set in KaTeX IS a character of the
    // heading: the source prints "E° and ΔG°" where the page writes
    // `$E^\circ$ and $\Delta G^\circ$`, and the macro sweep below would leave
    // "E^ and G^" (Chemistry 17.4's heading audited at 33% on exactly this).
    .replace(/\^\s*\{?\s*\\circ\s*\}?/g, '°')
    .replace(/\\([A-Za-z]+)(?![A-Za-z])\s*/g, (macro, name) => (GREEK_MACROS[name] ? `${GREEK_MACROS[name]} ` : macro))
    .replace(/\\[A-Za-z]+\*?/g, ' ')
    .replace(/[`*_~#$|>{}\[\]()]/g, ' '));
}

/**
 * Parse the section-opening objectives callout: the sentinel line
 * `**By the end of this section, you will be able to:**` followed by a
 * Markdown list, one item per objective, inside a `{{< callout >}}`.
 *
 * Returns null when the callout is absent, else the raw item texts (trimmed,
 * empty items dropped). This is the ONE parser for that construct — the
 * content lint, the structure validator, and the source audit all key off it,
 * so a grammar change lands in every diagnosis at once instead of drifting
 * across three private copies.
 */
export function parseObjectivesCallout(body) {
  const block = body.match(
    /\*\*By the end of this section, you will be able to:\*\*([\s\S]*?)\{\{<\s*\/callout\s*>\}\}/,
  );
  if (!block) return null;
  return [...block[1].matchAll(/^[ \t]*[-*] +(.+?)[ \t]*$/gm)]
    .map((match) => match[1].trim())
    .filter(Boolean);
}

export function parseLocalSection(markdown) {
  const { attributes, body } = parseFrontmatter(markdown);
  const headings = [...body.matchAll(/^#{2,6}\s+(.+?)\s*$/gm)]
    .map((match) => markdownPlainText(match[1]).trim())
    .filter(Boolean)
    .filter((heading) => normalizeText(heading) !== 'key terms');
  const interactions = localInteractions(body);
  const plainText = normalizeWhitespace(markdownPlainText(body));
  // The opening callout states the section's objectives as a Markdown list.
  // The count is what the audit compares against the CNXML abstract: wording
  // is allowed to differ (imperative vs gerund, KaTeX vs flattened MathML),
  // but a local list that silently merges two source objectives into one is a
  // fidelity defect — it is how section 1.1 lost "write whole numbers".
  const objectives = (parseObjectivesCallout(body) ?? [])
    .map((item) => markdownPlainText(item).trim())
    .filter(Boolean);
  return {
    title: attributes.title || '',
    sourceSection: attributes.source_section || '',
    sourceAppendix: attributes.source_appendix || '',
    headings,
    objectives,
    interactions,
    plainText,
    semanticText: normalizeSemanticText(body.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')),
    counts: {
      fillins: (body.match(/\{\{<\s*fillin\b/g) || []).length,
      multipleChoice: (body.match(/\{\{<\s*multiplechoice\b/g) || []).length,
      graphPlots: (body.match(/\{\{<\s*graphplot\b/g) || []).length,
      inlineSvgs: (body.match(/<svg\b/g) || []).length,
      sortbins: (body.match(/\{\{<\s*sortbins\b/g) || []).length,
      markdownTables: (body.match(/^\|.*\|\s*$/gm) || []).length,
    },
  };
}

const AUTHORING_STATUSES = new Set(['complete', 'in-progress', 'scaffolded']);
const MODULE_SCOPES = new Set(['bundle', 'mapped-collections']);

/**
 * Load the bundle-keyed source lock. Each bundle is one upstream OpenStax
 * publishing repository pinned at one reviewed commit; each book belongs to
 * exactly one bundle. Books may be `complete` (every upstream numbered section
 * is authored locally) or still `in-progress`/`scaffolded`.
 */
export function loadSourceLock(repositoryRoot) {
  const lockPath = path.join(repositoryRoot, 'data/openstax/source-lock.json');
  const relativeLock = path.relative(repositoryRoot, lockPath).split(path.sep).join('/');
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
  if (lock.schemaVersion !== 2) {
    throw new Error(`${relativeLock} has unsupported schemaVersion ${JSON.stringify(lock.schemaVersion)}; expected 2`);
  }
  const bundleKeys = Object.keys(lock.bundles || {});
  if (!bundleKeys.length) throw new Error(`${relativeLock} declares no source bundles`);

  const books = new Map();
  for (const bundleKey of bundleKeys) {
    const bundle = lock.bundles[bundleKey];
    for (const field of ['repository', 'gitUrl', 'branch', 'sourceDir']) {
      if (!bundle[field]) throw new Error(`${relativeLock}: bundle ${bundleKey} is missing ${field}`);
    }
    if (!/^[0-9a-f]{40}$/.test(bundle.commit || '')) {
      throw new Error(`${relativeLock}: bundle ${bundleKey} has an invalid pinned commit`);
    }
    if (!MODULE_SCOPES.has(bundle.moduleScope)) {
      throw new Error(`${relativeLock}: bundle ${bundleKey} needs moduleScope ${[...MODULE_SCOPES].join(' or ')}`);
    }
    const bookKeys = Object.keys(bundle.books || {});
    if (!bookKeys.length) throw new Error(`${relativeLock}: bundle ${bundleKey} maps no books`);
    for (const bookKey of bookKeys) {
      if (books.has(bookKey)) {
        throw new Error(`${relativeLock}: book ${bookKey} is declared in more than one bundle`);
      }
      const book = bundle.books[bookKey];
      for (const field of ['sourceSlug', 'collectionId', 'collectionPath', 'contentPath']) {
        if (!book[field]) throw new Error(`${relativeLock}: ${bundleKey}/${bookKey} is missing ${field}`);
      }
      if (book.contentPath.startsWith('/') || book.contentPath.endsWith('/')) {
        throw new Error(`${relativeLock}: ${bundleKey}/${bookKey} contentPath must not have a leading or trailing slash`);
      }
      if (!book.contentPath.startsWith('content/')) {
        throw new Error(`${relativeLock}: ${bundleKey}/${bookKey} contentPath must start with "content/"`);
      }
      if (!/^[0-9a-f]{40}$/.test(book.authoredBaselineCommit || '')) {
        throw new Error(`${relativeLock}: ${bundleKey}/${bookKey} has an invalid authoredBaselineCommit`);
      }
      if (!AUTHORING_STATUSES.has(book.authoringStatus)) {
        throw new Error(
          `${relativeLock}: ${bundleKey}/${bookKey} needs authoringStatus ${[...AUTHORING_STATUSES].join(', ')}`,
        );
      }
      books.set(bookKey, { ...book, book: bookKey, bundleKey });
    }
  }
  return { ...lock, bundleKeys, books };
}

export function bundleSourceDirectory(repositoryRoot, lock, bundleKey, overrides = {}) {
  const bundle = lock.bundles[bundleKey];
  if (!bundle) throw new Error(`unknown source bundle: ${bundleKey}`);
  return path.resolve(repositoryRoot, overrides[bundleKey] || bundle.sourceDir);
}

export function resolveSourceDirectories(repositoryRoot, lock, { bundles = lock.bundleKeys, overrides = {} } = {}) {
  const resolved = {};
  for (const bundleKey of bundles) {
    resolved[bundleKey] = bundleSourceDirectory(repositoryRoot, lock, bundleKey, overrides);
  }
  return resolved;
}

/** Every module referenced by a collection, including its preface and any
 * appendices. Used to scope a sparse checkout to one book inside a bundle that
 * also ships books this project does not use. */
export function collectionModuleIds(collectionXml) {
  return [...new Set(
    [...collectionXml.matchAll(/<[\w.-]*:?module\b[^>]*\bdocument="([^"]+)"/g)].map((match) => match[1]),
  )].sort();
}

function loadCollections(lock, sourceDirectories) {
  const collections = new Map();
  for (const [bookKey, config] of lock.books) {
    const sourceRoot = sourceDirectories[config.bundleKey];
    if (!sourceRoot) continue;
    const collectionPath = path.join(sourceRoot, config.collectionPath);
    if (!existsSync(collectionPath)) throw new Error(`missing OpenStax collection: ${collectionPath}`);
    const collection = parseCollectionXml(readFileSync(collectionPath, 'utf8'));
    if (collection.slug !== config.sourceSlug) {
      throw new Error(`${config.collectionPath} slug ${JSON.stringify(collection.slug)} does not match lock ${JSON.stringify(config.sourceSlug)}`);
    }
    collections.set(bookKey, { ...config, collection, sourceRoot });
  }
  return collections;
}

/** Authored chapter landings for a book, whether or not any section pages
 * inside them exist yet. A scaffolded book is exactly this: chapter landings
 * with no numbered sections. `book` is the lock's book config (it carries
 * `contentPath`, the book's own content root — no longer assumed to be
 * `content/math/<bookKey>`). */
export function localChapterIndexes(repositoryRoot, book) {
  const bookRoot = path.join(repositoryRoot, book.contentPath);
  if (!existsSync(bookRoot)) return [];
  return readdirSync(bookRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
    .map((entry) => {
      const localPath = `${book.contentPath}/${entry.name}/_index.md`;
      const absolute = path.join(repositoryRoot, localPath);
      const attributes = existsSync(absolute)
        ? parseFrontmatter(readFileSync(absolute, 'utf8')).attributes
        : {};
      return {
        directory: entry.name,
        localPath,
        title: attributes.title || '',
        authoringStatus: attributes.authoring_status || null,
        sourceChapter: attributes.source_chapter === undefined ? null : Number(attributes.source_chapter),
      };
    })
    .sort((left, right) => left.directory.localeCompare(right.directory));
}

/** The directory, under a book's content root, that holds its appendix pages. */
export const APPENDIX_DIRECTORY = 'appendices';

/**
 * A book's appendix pages: `<contentPath>/appendices/<letter>-<slug>.md`, each
 * declaring `source_appendix: "<LETTER>"`. Appendix A is the collection's
 * first back-matter module, B its second, and so on — the letters are the
 * book's own, printed in its running heads. Returns
 * `{ localPath, letter, title }[]` in letter order; a page whose file letter
 * and frontmatter letter disagree is reported in `errors`.
 */
export function localAppendixPages(repositoryRoot, book, errors = []) {
  const directory = path.join(repositoryRoot, book.contentPath, APPENDIX_DIRECTORY);
  if (!existsSync(directory)) return [];
  const pages = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md') || entry.name === '_index.md') continue;
    const localPath = `${book.contentPath}/${APPENDIX_DIRECTORY}/${entry.name}`;
    const { attributes } = parseFrontmatter(readFileSync(path.join(directory, entry.name), 'utf8'));
    const fileLetter = entry.name.match(/^([a-z])-/)?.[1]?.toUpperCase() ?? null;
    const letter = String(attributes.source_appendix || '');
    if (!fileLetter || !/^[A-Z]$/.test(letter) || letter !== fileLetter) {
      errors.push(`${localPath}: an appendix page is named <letter>-<slug>.md and declares the same letter as source_appendix: "${fileLetter ?? 'A'}"`);
      continue;
    }
    pages.push({ localPath, letter, title: attributes.title || '' });
  }
  return pages.sort((left, right) => left.letter.localeCompare(right.letter));
}

/**
 * The Chapter Review pages of a book: `<contentPath>/NN-<slug>/chapter-review.md`,
 * each declaring `source_review: "N"`, N the folder's number. Returns
 * `{ localPath, chapter, title }[]` in chapter order. A page whose
 * frontmatter disagrees with its folder, one that also claims a section or
 * an appendix, and a `source_review` on any other page are reported in
 * `errors`.
 */
export function localReviewPages(repositoryRoot, book, errors = []) {
  const bookRoot = path.join(repositoryRoot, book.contentPath);
  if (!existsSync(bookRoot)) return [];
  const pages = [];
  for (const absolutePath of [...walkMarkdown(bookRoot)].sort()) {
    const localPath = path.relative(repositoryRoot, absolutePath).split(path.sep).join('/');
    const inside = localPath.slice(book.contentPath.length + 1);
    const folder = inside.match(/^(\d{2})-[^/]+\/([^/]+)$/);
    const isReview = path.basename(absolutePath) === CHAPTER_REVIEW_FILE;
    const { attributes } = parseFrontmatter(readFileSync(absolutePath, 'utf8'));
    if (!isReview) {
      if (attributes.source_review !== undefined) errors.push(`${localPath}: source_review belongs only to a chapter's ${CHAPTER_REVIEW_FILE}`);
      continue;
    }
    if (!folder) {
      errors.push(`${localPath}: a Chapter Review page stands in its chapter's folder, NN-<chapter-slug>/${CHAPTER_REVIEW_FILE}`);
      continue;
    }
    const chapter = Number(folder[1]);
    if (String(attributes.source_review ?? '') !== String(chapter)) {
      errors.push(`${localPath}: source_review ${JSON.stringify(attributes.source_review ?? null)} does not match its folder — declare source_review: "${chapter}"`);
      continue;
    }
    if (attributes.source_section || attributes.source_appendix) {
      errors.push(`${localPath}: a Chapter Review page declares source_review and no source_section or source_appendix`);
      continue;
    }
    pages.push({ localPath, chapter, title: attributes.title || '' });
  }
  return pages.sort((left, right) => left.chapter - right.chapter);
}

/**
 * Which exercises of its module a mapped page carries: `'chapter'` for a
 * Chapter Review page (the chapter-level classes and no other), `'section'`
 * for every other page (its own classes and never those). A review entry is
 * told by its `sourceChapter`.
 */
export const pageScope = (entry) => (entry?.sourceChapter === undefined ? 'section' : 'chapter');

/** Every mapped page that carries items: the section pages, then the Chapter Review pages, each of these with a `sourceSection` that names it in a message. */
export const itemPages = (map) => [
  ...(map.sections || []),
  ...(map.reviews || []).map((entry) => ({ ...entry, sourceSection: `Chapter ${entry.sourceChapter} Review` })),
];

/**
 * A module's CNXML with only what a page of the given scope transcribes: for
 * a section page the chapter-level sections taken out, for a Chapter Review
 * page `<content>` holding them alone. A module with no such section is
 * returned as it is to a section page. For a reading that walks the whole
 * module (a stem's exercise, a table, a sentence); units are chosen by class
 * (`keyedUnits`, `scope`), since a stem may point outside its scope.
 */
export function scopedModuleXml(xml, scope = 'section') {
  const spans = [];
  let depth = 0;
  let open = null;
  for (const tag of xml.matchAll(/<section\b([^>]*)>|<\/section>/g)) {
    if (tag[0].startsWith('</')) {
      depth -= 1;
      if (open && depth === open.depth) { spans.push([open.index, tag.index + tag[0].length]); open = null; }
      continue;
    }
    if (tag[1].endsWith('/')) continue;
    if (!open && CHAPTER_LEVEL_CLASSES.includes(/\bclass="([^"]*)"/.exec(tag[1])?.[1])) open = { index: tag.index, depth };
    depth += 1;
  }
  if (scope === 'chapter') {
    return xml.replace(/(<content\b[^>]*>)[\s\S]*(<\/content>)[\s\S]*(<\/document>)/, (whole, start, end, close) => `${start}${spans.map(([from, to]) => xml.slice(from, to)).join('\n')}${end}${close}`);
  }
  return spans.reduceRight((text, [from, to]) => text.slice(0, from) + text.slice(to), xml);
}

/** What a Chapter Review page transcribes of one module, as text: its chapter-level sections and its key-equations table. For telling a change to them from a change to the rest of the module, which `parseModuleXml` reads without them. */
export function chapterLevelText(xml) {
  const held = [...CHAPTER_LEVEL_CLASSES, KEY_EQUATIONS_CLASS];
  return descendants(parseXml(xml), (node) => localName(node) === 'section' && held.includes(node.attributes?.class))
    .map((node) => normalizeWhitespace(textContent(node))).join('\n');
}

/**
 * Where a source chapter keeps its chapter-level material, found by class:
 * `{ moduleId, keyEquationsModuleId }`, or null for a chapter with none.
 * `moduleId` holds its Additional and Challenge Problems;
 * `keyEquationsModuleId` holds its one key-equations table, null where the
 * chapter prints none. Chapter 1 of University Physics Volume 1 keeps the
 * two in different modules. `readModule` takes a module id and returns its
 * CNXML, or null. Two modules that both hold problems, or both a table, are
 * an error: a review page is bound to one of each.
 */
export function chapterReviewModules(moduleIds, readModule) {
  const holds = (xml, classes) => classes.some((name) => new RegExp(`<section\\b[^>]*\\bclass="${name}"`).test(xml));
  const problems = [];
  const equations = [];
  for (const moduleId of moduleIds) {
    const xml = readModule(moduleId);
    if (!xml) continue;
    if (holds(xml, CHAPTER_LEVEL_CLASSES)) problems.push(moduleId);
    if (holds(xml, [KEY_EQUATIONS_CLASS])) equations.push(moduleId);
  }
  if (!problems.length) return null;
  if (problems.length > 1) throw new Error(`chapter-level problems stand in more than one module: ${problems.join(', ')}`);
  if (equations.length > 1) throw new Error(`key-equations tables stand in more than one module: ${equations.join(', ')}`);
  return { moduleId: problems[0], keyEquationsModuleId: equations[0] ?? null };
}

export function buildSourceMap(repositoryRoot, sourceDirectories, lock = loadSourceLock(repositoryRoot)) {
  const collections = loadCollections(lock, sourceDirectories);
  const entries = [];
  const appendixEntries = [];
  const reviewEntries = [];
  const upstreamReviews = new Map();
  const errors = [];
  const chapterLocalCounts = new Map();

  for (const [book, config] of collections) {
    const contentRoot = path.join(repositoryRoot, config.contentPath);
    if (!existsSync(contentRoot)) continue;
    for (const absolutePath of [...walkMarkdown(contentRoot)].sort()) {
      const relativePath = path.relative(repositoryRoot, absolutePath).split(path.sep).join('/');
      const markdown = readFileSync(absolutePath, 'utf8');
      const local = parseLocalSection(markdown);
      if (!local.sourceSection) continue;
      const sectionMatch = local.sourceSection.match(/^(\d+)\.(\d+)$/);
      if (!sectionMatch) {
        errors.push(`${relativePath}: invalid source_section ${JSON.stringify(local.sourceSection)}`);
        continue;
      }
      const chapterNumber = Number(sectionMatch[1]);
      const sectionNumber = Number(sectionMatch[2]);
      const chapter = config.collection.chapters[chapterNumber - 1];
      if (!chapter) {
        errors.push(`${relativePath}: upstream collection has no chapter ${chapterNumber}`);
        continue;
      }
      const moduleId = chapter.sectionModuleIds[sectionNumber - 1];
      if (!moduleId) {
        errors.push(`${relativePath}: upstream chapter ${chapterNumber} has no section ${sectionNumber}`);
        continue;
      }
      const modulePath = path.join(config.sourceRoot, 'modules', moduleId, 'index.cnxml');
      if (!existsSync(modulePath)) {
        errors.push(`${relativePath}: missing modules/${moduleId}/index.cnxml`);
        continue;
      }
      const moduleXml = readFileSync(modulePath, 'utf8');
      const module = parseModuleXml(moduleXml);
      if (module.moduleId !== moduleId) {
        errors.push(`${relativePath}: ${modulePath} identifies itself as ${module.moduleId}, expected ${moduleId}`);
      }
      entries.push({
        localPath: relativePath,
        bundle: config.bundleKey,
        book,
        sourceSection: local.sourceSection,
        moduleId,
        sourceTitle: module.title,
        moduleSha256: sha256(moduleXml),
      });
      const chapterKey = `${book}:${chapterNumber}`;
      chapterLocalCounts.set(chapterKey, (chapterLocalCounts.get(chapterKey) || 0) + 1);
    }
  }

  // Appendix pages. A book either maps none of its appendices (every book
  // before Chemistry 2e) or all of them: they are one reference shelf, and a
  // chapter that points at "Appendix G" must find it.
  for (const [book, config] of collections) {
    const upstream = config.collection.backMatterModuleIds;
    const pages = localAppendixPages(repositoryRoot, config, errors);
    for (const page of pages) {
      const moduleId = upstream[page.letter.charCodeAt(0) - 65];
      if (!moduleId) {
        errors.push(`${page.localPath}: upstream collection has no appendix ${page.letter} (${upstream.length} back-matter modules)`);
        continue;
      }
      const modulePath = path.join(config.sourceRoot, 'modules', moduleId, 'index.cnxml');
      if (!existsSync(modulePath)) {
        errors.push(`${page.localPath}: missing modules/${moduleId}/index.cnxml`);
        continue;
      }
      const moduleXml = readFileSync(modulePath, 'utf8');
      const module = parseModuleXml(moduleXml);
      appendixEntries.push({
        localPath: page.localPath,
        bundle: config.bundleKey,
        book,
        sourceAppendix: page.letter,
        moduleId,
        sourceTitle: module.title,
        moduleSha256: sha256(moduleXml),
      });
    }
    if (pages.length && pages.length !== upstream.length) {
      errors.push(`${book}: ${pages.length} local appendix pages but ${upstream.length} upstream appendices — a book maps all of its appendices or none`);
    }
  }

  // Chapter Review pages. A review page shares its module with the section
  // page of the chapter's last section, so the two lists are kept apart and
  // each is held to one page per module on its own.
  for (const [book, config] of collections) {
    const readModule = (moduleId) => {
      const modulePath = path.join(config.sourceRoot, 'modules', moduleId, 'index.cnxml');
      return existsSync(modulePath) ? readFileSync(modulePath, 'utf8') : null;
    };
    const material = new Map();
    for (const chapter of config.collection.chapters) {
      try {
        const modules = chapterReviewModules(chapter.moduleIds, readModule);
        if (modules) material.set(chapter.chapter, modules);
      } catch (error) {
        errors.push(`${book} chapter ${chapter.chapter}: ${error.message}`);
      }
    }
    if (material.size) upstreamReviews.set(book, material.size);
    for (const page of localReviewPages(repositoryRoot, config, errors)) {
      const modules = material.get(page.chapter);
      if (!modules) {
        errors.push(`${page.localPath}: upstream chapter ${page.chapter} has no chapter-level material (no Additional or Challenge Problems), so it has no Chapter Review page`);
        continue;
      }
      const moduleXml = readModule(modules.moduleId);
      const elsewhere = modules.keyEquationsModuleId && modules.keyEquationsModuleId !== modules.moduleId ? modules.keyEquationsModuleId : null;
      reviewEntries.push({
        localPath: page.localPath,
        bundle: config.bundleKey,
        book,
        sourceChapter: String(page.chapter),
        moduleId: modules.moduleId,
        sourceTitle: config.collection.chapters[page.chapter - 1].title,
        moduleSha256: sha256(moduleXml),
        ...(elsewhere ? { keyEquationsModuleId: elsewhere, keyEquationsModuleSha256: sha256(readModule(elsewhere)) } : {}),
      });
    }
  }

  const books = {};
  for (const [bookKey, config] of collections) {
    const { collection } = config;
    const mappedAppendices = appendixEntries.filter((entry) => entry.book === bookKey).length;
    const upstreamSections = collection.chapters.reduce((sum, chapter) => sum + chapter.sectionModuleIds.length, 0);
    const mappedSections = entries.filter((entry) => entry.book === bookKey).length;
    const mappedReviews = reviewEntries.filter((entry) => entry.book === bookKey).length;
    const chapterIndexes = localChapterIndexes(repositoryRoot, config);
    const complete = config.authoringStatus === 'complete';

    for (const chapterIndex of chapterIndexes) {
      if (!Number.isInteger(chapterIndex.sourceChapter)) {
        errors.push(`${chapterIndex.localPath}: chapter landing needs a numeric source_chapter`);
        continue;
      }
      if (!collection.chapters[chapterIndex.sourceChapter - 1]) {
        errors.push(`${chapterIndex.localPath}: upstream collection has no chapter ${chapterIndex.sourceChapter}`);
      }
      // `authoring_status` exempts an empty chapter landing from the section
      // lints. It must disappear as soon as the chapter has section pages, so
      // an unwritten chapter can never be mistaken for a finished one.
      const authoredHere = chapterLocalCounts.get(`${bookKey}:${chapterIndex.sourceChapter}`) || 0;
      if (chapterIndex.authoringStatus && authoredHere) {
        errors.push(`${chapterIndex.localPath}: chapter has ${authoredHere} authored section(s); remove authoring_status`);
      }
      if (!chapterIndex.authoringStatus && !authoredHere) {
        errors.push(`${chapterIndex.localPath}: chapter landing has no authored sections; declare authoring_status: scaffolded`);
      }
      if (complete && chapterIndex.authoringStatus) {
        errors.push(`${chapterIndex.localPath}: ${bookKey} is complete, so no chapter landing may declare authoring_status`);
      }
    }
    if (complete && chapterIndexes.length !== collection.chapters.length) {
      errors.push(
        `${bookKey}: ${chapterIndexes.length} local chapter landings but ${collection.chapters.length} upstream chapters`,
      );
    }
    if (complete && upstreamReviews.has(bookKey) && mappedReviews !== upstreamReviews.get(bookKey)) {
      errors.push(`${bookKey}: ${mappedReviews} Chapter Review pages but ${upstreamReviews.get(bookKey)} upstream chapters with chapter-level material`);
    }
    if (complete && !mappedSections) {
      errors.push(`${bookKey}: authoringStatus is complete but no local numbered sections are mapped`);
    }

    for (const chapter of collection.chapters) {
      const localCount = chapterLocalCounts.get(`${bookKey}:${chapter.chapter}`) || 0;
      if (complete && localCount !== chapter.sectionModuleIds.length) {
        errors.push(
          `${bookKey} chapter ${chapter.chapter}: ${localCount} local numbered sections but ${chapter.sectionModuleIds.length} upstream section modules`,
        );
      }
      if (!complete && localCount > chapter.sectionModuleIds.length) {
        errors.push(
          `${bookKey} chapter ${chapter.chapter}: ${localCount} local numbered sections exceed ${chapter.sectionModuleIds.length} upstream section modules`,
        );
      }
    }

    // The unit → chapter grouping is source structure, so it travels with the
    // map: a book whose collection nests units (Biology 2e's eight) records
    // each unit's index, title, and 1-based chapter numbers, and the sidebar
    // reads this list to nest the book's chapters under their unit. A flat
    // collection records no `units` key at all.
    const units = [];
    for (const chapter of collection.chapters) {
      if (!chapter.unit) continue;
      let unit = units.find((entry) => entry.index === chapter.unit.index);
      if (!unit) {
        unit = { index: chapter.unit.index, title: chapter.unit.title, chapters: [] };
        units.push(unit);
      }
      unit.chapters.push(chapter.chapter);
    }

    books[bookKey] = {
      bundle: config.bundleKey,
      contentPath: config.contentPath,
      authoringStatus: config.authoringStatus,
      upstreamChapters: collection.chapters.length,
      upstreamSections,
      localChapters: chapterIndexes.length,
      mappedSections,
      // Recorded only for a book that maps its appendices, so a book whose
      // appendices are deliberately unmapped does not read as 0/3 behind.
      ...(mappedAppendices ? { upstreamAppendices: collection.backMatterModuleIds.length, mappedAppendices } : {}),
      // Recorded only for a book whose source has chapter-level material,
      // from the first pin on: a book being written reads as 0/17, not as
      // a book with no such page.
      ...(upstreamReviews.has(bookKey) ? { upstreamReviews: upstreamReviews.get(bookKey), mappedReviews } : {}),
      ...(units.length ? { units } : {}),
    };
  }

  entries.sort((left, right) => left.localPath.localeCompare(right.localPath));
  appendixEntries.sort((left, right) => left.localPath.localeCompare(right.localPath));
  reviewEntries.sort((left, right) => left.localPath.localeCompare(right.localPath));
  const reviewIds = new Set();
  for (const entry of reviewEntries) {
    const key = `${entry.book}:${entry.moduleId}`;
    if (reviewIds.has(key)) errors.push(`duplicate upstream module mapping among Chapter Review pages: ${entry.book} ${entry.moduleId}`);
    reviewIds.add(key);
  }
  const ids = new Set();
  for (const entry of [...entries, ...appendixEntries]) {
    // One page per module in a BOOK: two books of a bundle may share a
    // module (Calculus Volume 1's Chapters 5 and 6 are Volume 2's 1 and 2).
    const key = `${entry.book}:${entry.moduleId}`;
    if (ids.has(key)) errors.push(`duplicate upstream module mapping: ${entry.book} ${entry.moduleId}`);
    ids.add(key);
  }

  const bundles = {};
  for (const bundleKey of Object.keys(sourceDirectories)) {
    bundles[bundleKey] = {
      repository: lock.bundles[bundleKey].repository,
      commit: lock.bundles[bundleKey].commit,
    };
  }

  return {
    map: {
      schemaVersion: 2,
      sourceLock: 'data/openstax/source-lock.json',
      bundles,
      books,
      sections: entries,
      appendices: appendixEntries,
      reviews: reviewEntries,
    },
    errors,
    collections,
  };
}

/**
 * One human-readable line per book, used by both `build-map` and `verify-map`
 * so a book with zero mapped sections is stated, never silently absent from
 * the output — an unmapped book must never look like a clean run.
 */
export function formatBookSummaryLine(bookKey, summary) {
  return `${bookKey}: ${summary.authoringStatus} — `
    + `${summary.localChapters}/${summary.upstreamChapters} chapters, `
    + `${summary.mappedSections}/${summary.upstreamSections} sections mapped`
    + (summary.mappedAppendices === undefined ? '' : `, ${summary.mappedAppendices}/${summary.upstreamAppendices} appendices`)
    + (summary.upstreamReviews === undefined ? '' : `, ${summary.mappedReviews}/${summary.upstreamReviews} chapter reviews`);
}

/** "n/a" rather than "0/0" when the audited scope's modules carry zero
 * `note.try` elements at all (e.g. a non-math book) — 0/0 could read as a
 * hidden failure instead of the true absence of the construct. */
export function formatTriesCoverage(likely, total) {
  return total ? `${likely}/${total}` : 'n/a';
}

export function verifyCommittedSourceMap(repositoryRoot, lock = loadSourceLock(repositoryRoot)) {
  const mapPath = path.join(repositoryRoot, 'data/openstax/source-map.json');
  if (!existsSync(mapPath)) return { errors: ['data/openstax/source-map.json is missing'], map: null };
  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  const errors = [];
  if (map.schemaVersion !== 2) errors.push('source map schemaVersion must be 2');

  const mappedBundleKeys = Object.keys(map.bundles || {}).sort();
  const lockBundleKeys = [...lock.bundleKeys].sort();
  if (JSON.stringify(mappedBundleKeys) !== JSON.stringify(lockBundleKeys)) {
    errors.push(`source map bundles ${JSON.stringify(mappedBundleKeys)} do not match lock ${JSON.stringify(lockBundleKeys)}`);
  }
  for (const bundleKey of lockBundleKeys) {
    const mapped = (map.bundles || {})[bundleKey];
    if (!mapped) continue;
    if (mapped.commit !== lock.bundles[bundleKey].commit) {
      errors.push(`source map commit ${mapped.commit} for ${bundleKey} does not match lock ${lock.bundles[bundleKey].commit}`);
    }
    if (mapped.repository !== lock.bundles[bundleKey].repository) {
      errors.push(`source map repository for ${bundleKey} does not match the source lock`);
    }
  }

  const expected = new Map();
  for (const [book, config] of lock.books) {
    const contentRoot = path.join(repositoryRoot, config.contentPath);
    if (!existsSync(contentRoot)) continue;
    for (const absolutePath of [...walkMarkdown(contentRoot)].sort()) {
      const relativePath = path.relative(repositoryRoot, absolutePath).split(path.sep).join('/');
      const local = parseLocalSection(readFileSync(absolutePath, 'utf8'));
      if (local.sourceSection) expected.set(relativePath, { book, sourceSection: local.sourceSection, title: local.title });
    }
  }
  const actual = new Map();
  for (const entry of map.sections || []) {
    if (actual.has(entry.localPath)) errors.push(`duplicate local path in source map: ${entry.localPath}`);
    actual.set(entry.localPath, entry);
    if (!/^[a-z]\d+$/i.test(entry.moduleId || '')) errors.push(`${entry.localPath}: invalid module id ${entry.moduleId}`);
    if (!/^[0-9a-f]{64}$/.test(entry.moduleSha256 || '')) errors.push(`${entry.localPath}: invalid module SHA-256`);
    const bookConfig = lock.books.get(entry.book);
    if (!bookConfig) errors.push(`${entry.localPath}: mapped book ${entry.book} is not in the source lock`);
    else if (entry.bundle !== bookConfig.bundleKey) {
      errors.push(`${entry.localPath}: mapped bundle ${entry.bundle} should be ${bookConfig.bundleKey}`);
    }
  }
  for (const [localPath, section] of expected) {
    const entry = actual.get(localPath);
    if (!entry) {
      errors.push(`${localPath}: missing from source map`);
      continue;
    }
    if (entry.book !== section.book) errors.push(`${localPath}: mapped book ${entry.book} should be ${section.book}`);
    if (entry.sourceSection !== section.sourceSection) {
      errors.push(`${localPath}: mapped source section ${entry.sourceSection} should be ${section.sourceSection}`);
    }
    if (tokenSimilarity(section.title, entry.sourceTitle) < 0.45) {
      errors.push(`${localPath}: local title and mapped source title are unexpectedly different`);
    }
  }
  for (const localPath of actual.keys()) {
    if (!expected.has(localPath)) errors.push(`${localPath}: stale source-map entry (no local numbered section)`);
  }

  // Appendix pages: the same three-way agreement — page, frontmatter, map.
  const expectedAppendices = new Map();
  for (const [book, config] of lock.books) {
    for (const page of localAppendixPages(repositoryRoot, config, errors)) {
      expectedAppendices.set(page.localPath, { book, ...page });
    }
  }
  const actualAppendices = new Map();
  for (const entry of map.appendices || []) {
    if (actualAppendices.has(entry.localPath)) errors.push(`duplicate local path in source map: ${entry.localPath}`);
    actualAppendices.set(entry.localPath, entry);
    if (!/^[a-z]\d+$/i.test(entry.moduleId || '')) errors.push(`${entry.localPath}: invalid module id ${entry.moduleId}`);
    if (!/^[0-9a-f]{64}$/.test(entry.moduleSha256 || '')) errors.push(`${entry.localPath}: invalid module SHA-256`);
    const bookConfig = lock.books.get(entry.book);
    if (!bookConfig) errors.push(`${entry.localPath}: mapped book ${entry.book} is not in the source lock`);
    else if (entry.bundle !== bookConfig.bundleKey) {
      errors.push(`${entry.localPath}: mapped bundle ${entry.bundle} should be ${bookConfig.bundleKey}`);
    }
  }
  for (const [localPath, page] of expectedAppendices) {
    const entry = actualAppendices.get(localPath);
    if (!entry) {
      errors.push(`${localPath}: missing from source map (run build-map)`);
      continue;
    }
    if (entry.book !== page.book) errors.push(`${localPath}: mapped book ${entry.book} should be ${page.book}`);
    if (entry.sourceAppendix !== page.letter) {
      errors.push(`${localPath}: mapped appendix ${entry.sourceAppendix} should be ${page.letter}`);
    }
    // The page's "Appendix F:" is the site's label: beside a one-word title
    // ("Chemistry") it outweighed the title it introduces.
    if (tokenSimilarity(page.title.replace(/^Appendix [A-Z]:\s*/, ''), entry.sourceTitle) < 0.45) {
      errors.push(`${localPath}: local title and mapped source title are unexpectedly different`);
    }
  }
  for (const localPath of actualAppendices.keys()) {
    if (!expectedAppendices.has(localPath)) errors.push(`${localPath}: stale source-map entry (no local appendix page)`);
  }

  // Chapter Review pages: page, frontmatter, map, and — since the module is
  // also a section page's — the hash its other entry records.
  const expectedReviews = new Map();
  for (const [book, config] of lock.books) {
    for (const page of localReviewPages(repositoryRoot, config, errors)) expectedReviews.set(page.localPath, { book, ...page });
  }
  const actualReviews = new Map();
  const reviewModules = new Set();
  const recordedHashes = new Map([...actual.values(), ...actualAppendices.values()].map((entry) => [`${entry.book}:${entry.moduleId}`, entry.moduleSha256]));
  if (!Array.isArray(map.reviews)) errors.push('source map has no reviews list (run build-map)');
  for (const entry of map.reviews || []) {
    if (actualReviews.has(entry.localPath)) errors.push(`duplicate local path in source map: ${entry.localPath}`);
    actualReviews.set(entry.localPath, entry);
    const moduleKey = `${entry.book}:${entry.moduleId}`;
    if (reviewModules.has(moduleKey)) errors.push(`duplicate mapped module id among Chapter Review pages: ${entry.book} ${entry.moduleId}`);
    reviewModules.add(moduleKey);
    const modules = [[entry.moduleId, entry.moduleSha256]];
    if (entry.keyEquationsModuleId !== undefined || entry.keyEquationsModuleSha256 !== undefined) {
      modules.push([entry.keyEquationsModuleId, entry.keyEquationsModuleSha256]);
      if (entry.keyEquationsModuleId === entry.moduleId) errors.push(`${entry.localPath}: keyEquationsModuleId is recorded only where it differs from moduleId`);
    }
    for (const [moduleId, hash] of modules) {
      if (!/^[a-z]\d+$/i.test(moduleId || '')) errors.push(`${entry.localPath}: invalid module id ${moduleId}`);
      if (!/^[0-9a-f]{64}$/.test(hash || '')) errors.push(`${entry.localPath}: invalid module SHA-256`);
      const recorded = recordedHashes.get(`${entry.book}:${moduleId}`);
      if (recorded !== undefined && recorded !== hash) {
        errors.push(`${entry.localPath}: the hash recorded for ${moduleId} is not the one its section page records (run build-map)`);
      }
    }
    const bookConfig = lock.books.get(entry.book);
    if (!bookConfig) errors.push(`${entry.localPath}: mapped book ${entry.book} is not in the source lock`);
    else if (entry.bundle !== bookConfig.bundleKey) {
      errors.push(`${entry.localPath}: mapped bundle ${entry.bundle} should be ${bookConfig.bundleKey}`);
    }
  }
  for (const [localPath, page] of expectedReviews) {
    const entry = actualReviews.get(localPath);
    if (!entry) {
      errors.push(`${localPath}: missing from source map (run build-map)`);
      continue;
    }
    if (entry.book !== page.book) errors.push(`${localPath}: mapped book ${entry.book} should be ${page.book}`);
    if (entry.sourceChapter !== String(page.chapter)) {
      errors.push(`${localPath}: mapped source chapter ${entry.sourceChapter} should be ${page.chapter}`);
    }
  }
  for (const localPath of actualReviews.keys()) {
    if (!expectedReviews.has(localPath)) errors.push(`${localPath}: stale source-map entry (no local Chapter Review page)`);
  }

  const moduleIds = new Set();
  for (const entry of [...actual.values(), ...actualAppendices.values()]) {
    const key = `${entry.book}:${entry.moduleId}`;
    if (moduleIds.has(key)) errors.push(`duplicate mapped module id: ${entry.book} ${entry.moduleId}`);
    moduleIds.add(key);
  }

  const mappedBooks = Object.keys(map.books || {}).sort();
  const lockBooks = [...lock.books.keys()].sort();
  if (JSON.stringify(mappedBooks) !== JSON.stringify(lockBooks)) {
    errors.push(`source map books ${JSON.stringify(mappedBooks)} do not match lock ${JSON.stringify(lockBooks)}`);
  }
  for (const bookKey of lockBooks) {
    const summary = (map.books || {})[bookKey];
    if (!summary) continue;
    const config = lock.books.get(bookKey);
    if (summary.bundle !== config.bundleKey) errors.push(`source map book ${bookKey} is attributed to bundle ${summary.bundle}`);
    if (summary.contentPath !== config.contentPath) {
      errors.push(`source map book ${bookKey} records contentPath ${summary.contentPath}, lock says ${config.contentPath}`);
    }
    // The cover's `authoring_status` is a copy of the lock's `authoringStatus`
    // (the cover is what the site and validate-content read; the lock is what
    // the audit reads). A complete book's cover carries no such key; any other
    // status must match the lock word for word, so the two cannot drift.
    const coverPath = path.join(repositoryRoot, config.contentPath, '_index.md');
    if (existsSync(coverPath)) {
      const coverStatus = parseFrontmatter(readFileSync(coverPath, 'utf8')).attributes.authoring_status ?? null;
      const expectedStatus = config.authoringStatus === 'complete' ? null : config.authoringStatus;
      if (coverStatus !== expectedStatus) {
        errors.push(`${config.contentPath}/_index.md: cover authoring_status ${JSON.stringify(coverStatus)} `
          + `does not match the source lock's ${JSON.stringify(config.authoringStatus)} for ${bookKey}`
          + (expectedStatus === null ? ' (a complete book declares none)' : ''));
      }
    }
    // Units are generated from the pinned collection, so offline the check is
    // structural: every chapter 1..upstreamChapters in exactly one unit, units
    // numbered 1..n in order, every unit titled. A book whose collection has
    // no units carries no key.
    if (summary.units !== undefined) {
      const seen = new Map();
      if (!Array.isArray(summary.units) || !summary.units.length) {
        errors.push(`source map book ${bookKey} records an empty units list`);
      } else {
        summary.units.forEach((unit, position) => {
          if (unit.index !== position + 1) errors.push(`source map book ${bookKey} unit ${unit.index} is out of order`);
          if (!unit.title || !unit.title.trim()) errors.push(`source map book ${bookKey} unit ${unit.index} has no title`);
          for (const chapter of unit.chapters || []) {
            if (seen.has(chapter)) errors.push(`source map book ${bookKey} lists chapter ${chapter} in units ${seen.get(chapter)} and ${unit.index}`);
            seen.set(chapter, unit.index);
          }
        });
        for (let chapter = 1; chapter <= summary.upstreamChapters; chapter += 1) {
          if (!seen.has(chapter)) errors.push(`source map book ${bookKey} chapter ${chapter} belongs to no unit`);
        }
        for (const chapter of seen.keys()) {
          if (chapter < 1 || chapter > summary.upstreamChapters) errors.push(`source map book ${bookKey} unit lists chapter ${chapter}, beyond ${summary.upstreamChapters}`);
        }
      }
    }
    if (summary.authoringStatus !== config.authoringStatus) {
      errors.push(`source map book ${bookKey} records authoringStatus ${summary.authoringStatus}, lock says ${config.authoringStatus}`);
    }
    const counted = [...actual.values()].filter((entry) => entry.book === bookKey).length;
    if (summary.mappedSections !== counted) {
      errors.push(`source map book ${bookKey} claims ${summary.mappedSections} mapped sections but lists ${counted}`);
    }
    if (config.authoringStatus === 'complete' && summary.mappedSections !== summary.upstreamSections) {
      errors.push(`source map book ${bookKey} is complete but maps ${summary.mappedSections} of ${summary.upstreamSections} upstream sections`);
    }
    const countedAppendices = [...actualAppendices.values()].filter((entry) => entry.book === bookKey).length;
    if ((summary.mappedAppendices ?? 0) !== countedAppendices) {
      errors.push(`source map book ${bookKey} claims ${summary.mappedAppendices ?? 0} mapped appendices but lists ${countedAppendices}`);
    }
    if (summary.mappedAppendices !== undefined && summary.mappedAppendices !== summary.upstreamAppendices) {
      errors.push(`source map book ${bookKey} maps ${summary.mappedAppendices} of ${summary.upstreamAppendices} appendices — all or none`);
    }
    const countedReviews = [...actualReviews.values()].filter((entry) => entry.book === bookKey).length;
    if ((summary.mappedReviews ?? 0) !== countedReviews) {
      errors.push(`source map book ${bookKey} claims ${summary.mappedReviews ?? 0} mapped Chapter Review pages but lists ${countedReviews}`);
    }
    if ((summary.mappedReviews === undefined) !== (summary.upstreamReviews === undefined)) {
      errors.push(`source map book ${bookKey} records only one of upstreamReviews and mappedReviews`);
    }
    if ((summary.mappedReviews ?? 0) > (summary.upstreamReviews ?? 0)) {
      errors.push(`source map book ${bookKey} maps ${summary.mappedReviews ?? 0} Chapter Review pages of ${summary.upstreamReviews ?? 0} upstream`);
    }
    if (config.authoringStatus === 'complete' && (summary.mappedReviews ?? 0) !== (summary.upstreamReviews ?? 0)) {
      errors.push(`source map book ${bookKey} is complete but maps ${summary.mappedReviews ?? 0} of ${summary.upstreamReviews ?? 0} Chapter Review pages`);
    }
  }

  return { errors, map, expectedCount: expected.size, actualCount: actual.size };
}

// The source prints a delta joined to its symbol in one module ("E° and
// ΔG°", 17.4) and apart in another ("Predicting the Sign of Δ S", 16.2);
// a heading is compared with the delta as a token of its own on both sides.
const splitDelta = (heading) => String(heading).replace(/([\u0394\u2206])(?=\p{L})/gu, '$1 ');

export function matchHeadings(sourceHeadings, localHeadings) {
  return sourceHeadings.map((sourceHeading) => {
    let best = { heading: '', score: 0 };
    for (const localHeading of localHeadings) {
      const score = tokenSimilarity(splitDelta(sourceHeading), splitDelta(localHeading));
      if (score > best.score) best = { heading: localHeading, score };
    }
    return { sourceHeading, localHeading: best.heading, score: best.score };
  });
}

function tryMatchScore(sourceProblem, localQuestion) {
  const sourceTokens = new Set(significantTokens(sourceProblem));
  const localTokens = new Set(significantTokens(markdownPlainText(localQuestion)));
  if (!sourceTokens.size || !localTokens.size) return 0;
  let intersection = 0;
  for (const token of sourceTokens) if (localTokens.has(token)) intersection++;
  const denominator = Math.min(sourceTokens.size, localTokens.size);
  const containment = denominator ? intersection / denominator : 0;
  const specificity = Math.min(1, intersection / 4);
  return containment * specificity;
}

function matchTries(sourceTries, localInteractionsList) {
  return sourceTries.map((sourceTry) => {
    let best = { index: -1, question: '', score: 0 };
    localInteractionsList.forEach((interaction, index) => {
      const score = tryMatchScore(sourceTry.problem, interaction.question);
      if (score > best.score) best = { index, question: interaction.question, score };
    });
    return { sourceTryId: sourceTry.id, sourceProblem: sourceTry.problem, ...best };
  });
}

export function auditExistingMath(
  repositoryRoot,
  sourceDirectories,
  lock = loadSourceLock(repositoryRoot),
) {
  const committed = verifyCommittedSourceMap(repositoryRoot, lock);
  if (committed.errors.length) {
    return { structuralErrors: committed.errors, sections: [], books: [], summary: null };
  }
  const current = buildSourceMap(repositoryRoot, sourceDirectories, lock);
  if (current.errors.length) {
    return { structuralErrors: current.errors, sections: [], books: [], summary: null };
  }
  const auditedBundles = new Set(Object.keys(sourceDirectories));
  const baselineByPath = new Map(committed.map.sections.map((entry) => [entry.localPath, entry]));
  const decisionsPath = path.join(repositoryRoot, 'data/openstax/reconciliation-decisions.json');
  const decisions = existsSync(decisionsPath)
    ? JSON.parse(readFileSync(decisionsPath, 'utf8'))
    : { targetCommits: {}, metadataDecisions: [] };
  for (const bundleKey of auditedBundles) {
    const target = (decisions.targetCommits || {})[bundleKey];
    if (target && target !== lock.bundles[bundleKey].commit) {
      return {
        structuralErrors: [
          `reconciliation decisions target ${target} for ${bundleKey} does not match source lock ${lock.bundles[bundleKey].commit}`,
        ],
        sections: [],
        books: [],
        summary: null,
      };
    }
  }
  const decisionsByPath = new Map();
  for (const decision of decisions.metadataDecisions || []) {
    const list = decisionsByPath.get(decision.localPath) || [];
    list.push(decision);
    decisionsByPath.set(decision.localPath, list);
  }
  const sections = [];

  for (const entry of current.map.sections) {
    if (!auditedBundles.has(entry.bundle)) continue;
    const baseline = baselineByPath.get(entry.localPath);
    const markdown = readFileSync(path.join(repositoryRoot, entry.localPath), 'utf8');
    const local = parseLocalSection(markdown);
    const moduleXml = readFileSync(
      path.join(sourceDirectories[entry.bundle], 'modules', entry.moduleId, 'index.cnxml'),
      'utf8',
    );
    const source = parseModuleXml(moduleXml);
    const titleScore = tokenSimilarity(source.title, local.title);
    const objectiveMatches = source.objectives.map((objective) => ({
      objective,
      coverage: phraseCoverage(objective, local.plainText),
    }));
    const headingMatches = matchHeadings(source.coreHeadings, local.headings);
    const tryMatches = matchTries(source.tries, local.interactions);
    const detectedFlags = [];

    if (!baseline) detectedFlags.push('missing-baseline');
    else {
      if (baseline.moduleId !== entry.moduleId) detectedFlags.push('upstream-module-remapped');
      if (baseline.moduleSha256 !== entry.moduleSha256) detectedFlags.push('upstream-module-changed');
    }
    if (titleScore < 0.75) detectedFlags.push('title-needs-review');
    if (objectiveMatches.some((match) => match.coverage < 0.82)) detectedFlags.push('objective-needs-review');
    // The local objectives list must enumerate the same objectives the source
    // does. A short list means the callout condensed two objectives into one
    // phrase, which then hides an objective from the Practice block's
    // per-objective coverage rule. Guarded so a section that also fails the
    // phrase-coverage check above doesn't emit the flag twice in the audit.
    if (local.objectives.length !== source.objectives.length
      && !detectedFlags.includes('objective-needs-review')) {
      detectedFlags.push('objective-needs-review');
    }
    if (headingMatches.some((match) => match.score < 0.60)) detectedFlags.push('heading-needs-review');
    const adjudications = (decisionsByPath.get(entry.localPath) || []).filter((decision) => {
      if (decision.moduleId !== entry.moduleId) return false;
      return (decision.covers || []).some((flag) => detectedFlags.includes(flag));
    });
    const coveredFlags = new Set(adjudications.flatMap((decision) => decision.covers || []));
    const reviewFlags = detectedFlags.filter((flag) => !coveredFlags.has(flag));

    sections.push({
      ...entry,
      localTitle: local.title,
      titleScore,
      objectives: {
        matched: objectiveMatches.filter((match) => match.coverage >= 0.82).length,
        total: objectiveMatches.length,
        details: objectiveMatches,
      },
      headings: {
        matched: headingMatches.filter((match) => match.score >= 0.60).length,
        total: headingMatches.length,
        details: headingMatches,
      },
      proseTraceability: shingleCoverage(source.instructionalText, local.plainText),
      sourceCounts: source.counts,
      localCounts: {
        ...local.counts,
        interactions: local.interactions.length,
      },
      tryMatches: {
        likely: tryMatches.filter((match) => match.score >= 0.55).length,
        total: tryMatches.length,
        details: tryMatches,
      },
      detectedFlags,
      adjudications,
      reviewFlags,
      status: reviewFlags.length
        ? 'needs-review'
        : detectedFlags.length
          ? 'adaptation-adjudicated'
          : 'metadata-matched',
    });
  }

  // A review page has no objectives, headings, or instructional prose to
  // locate; what an audit can say of it is that its module has changed.
  const reviewBaselines = new Map((committed.map.reviews || []).map((entry) => [entry.localPath, entry]));
  const reviews = current.map.reviews.filter((entry) => auditedBundles.has(entry.bundle)).map((entry) => {
    const baseline = reviewBaselines.get(entry.localPath);
    const reviewFlags = [];
    if (!baseline) reviewFlags.push('missing-baseline');
    else if (baseline.moduleId !== entry.moduleId || baseline.keyEquationsModuleId !== entry.keyEquationsModuleId) reviewFlags.push('upstream-module-remapped');
    else if (baseline.moduleSha256 !== entry.moduleSha256 || baseline.keyEquationsModuleSha256 !== entry.keyEquationsModuleSha256) reviewFlags.push('upstream-module-changed');
    return { ...entry, reviewFlags };
  });

  const books = Object.entries(current.map.books)
    .filter(([, summary]) => auditedBundles.has(summary.bundle))
    .map(([book, summary]) => ({ book, ...summary }))
    .sort((left, right) => left.book.localeCompare(right.book));

  const summary = {
    sections: sections.length,
    metadataMatched: sections.filter((section) => section.status === 'metadata-matched').length,
    adaptationsAdjudicated: sections.filter((section) => section.status === 'adaptation-adjudicated').length,
    needsReview: sections.filter((section) => section.status === 'needs-review').length,
    changedUpstream: sections.filter((section) => section.reviewFlags.includes('upstream-module-changed')).length,
    mappedBooks: books.filter((book) => book.mappedSections > 0).length,
    scaffoldedBooks: books.filter((book) => book.authoringStatus !== 'complete').map((book) => book.book),
    objectivesMatched: sections.reduce((sum, section) => sum + section.objectives.matched, 0),
    objectivesTotal: sections.reduce((sum, section) => sum + section.objectives.total, 0),
    headingsMatched: sections.reduce((sum, section) => sum + section.headings.matched, 0),
    headingsTotal: sections.reduce((sum, section) => sum + section.headings.total, 0),
    sourceTriesLikelyMatched: sections.reduce((sum, section) => sum + section.tryMatches.likely, 0),
    sourceTriesTotal: sections.reduce((sum, section) => sum + section.tryMatches.total, 0),
    localInteractions: sections.reduce((sum, section) => sum + section.localCounts.interactions, 0),
  };

  return { structuralErrors: [], sections, reviews, books, summary };
}

/**
 * Another module's CNXML, by id, from the pinned bundles of this checkout
 * (null where none holds it): `keyedUnits`'s reader for a stem that points
 * at an exercise of another module (20.4's printed 61 and 63).
 */
const LINKED_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const linkedModules = new Map();
export function linkedModule(id) {
  if (!/^m\d+$/.test(String(id ?? ''))) return null;
  if (!linkedModules.has(id)) {
    let found = null;
    try {
      const lock = loadSourceLock(LINKED_ROOT);
      for (const bundleKey of lock.bundleKeys ?? Object.keys(lock.bundles)) {
        const file = path.join(bundleSourceDirectory(LINKED_ROOT, lock, bundleKey), 'modules', id, 'index.cnxml');
        if (existsSync(file)) { found = readFileSync(file, 'utf8'); break; }
      }
    } catch { found = null; }
    linkedModules.set(id, found);
  }
  return linkedModules.get(id);
}
