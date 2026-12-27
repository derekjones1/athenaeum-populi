// Greek letters and signs, named (data/greek-letters.json,
// data/math-symbols.json): the two files the box on a book's pages, the
// name over a character under the pointer, and the build audit all read.
// Held here: the files' shape, that KaTeX prints each character as the
// files say — from its command, as one character or as the parts the file
// gives — the shared module's pure helpers, and the wiring that puts both
// readers on a page.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { NOT_STROKE, ZERO_WIDTH, howText, nameSpans, placeTip, symbolIndex, unnamedTest } from '../../assets/js/lib/shared/symbol-names.mjs';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const { letters } = JSON.parse(read('data/greek-letters.json'));
const { symbols, unnamed, instead } = JSON.parse(read('data/math-symbols.json'));
const katex = createRequire(import.meta.url)('katex');
const names = symbolIndex(letters, symbols);
const isUnnamed = unnamedTest(unnamed);
const MICRO = String.fromCharCode(0xb5);

const ALPHABET = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'iota', 'kappa', 'lambda', 'mu',
  'nu', 'xi', 'omicron', 'pi', 'rho', 'sigma', 'tau', 'upsilon', 'phi', 'chi', 'psi', 'omega'];
// The capitals TeX has no Greek glyph for: it sets a Latin letter, so a
// formula never prints these characters and the box never draws them.
const LATIN_IN_TEX = ['Α', 'Β', 'Ε', 'Ζ', 'Η', 'Ι', 'Κ', 'Μ', 'Ν', 'Ο', 'Ρ', 'Τ', 'Χ'];
const inGreekBlock = (char) => char.codePointAt(0) >= 0x370 && char.codePointAt(0) <= 0x3ff;
const isAscii = (char) => char.codePointAt(0) < 0x80;

/** The command a letter's character is drawn from: the file's `tex`, or the letter's name. */
function command(letter, char, upper) {
  return letter.tex?.[char] ?? `\\${upper ? letter.name[0].toUpperCase() + letter.name.slice(1) : letter.name}`;
}

/** What KaTeX prints for a command: the characters of its HTML layer (a
 * double-struck letter as the character it stands for), and its MathML text. */
function printed(tex) {
  const html = katex.renderToString(tex, { output: 'htmlAndMathml', throwOnError: true });
  const layer = html.slice(html.indexOf('<span class="katex-html"'));
  const chars = [];
  for (const [, cls, text] of layer.matchAll(/<span class="([^"]*)"[^>]*>([^<]+)<\/span>/g)) {
    const struck = cls.split(' ').includes('mathbb');
    for (const char of text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')) {
      if (char !== ZERO_WIDTH) chars.push((struck && names.bb.get(char)) || char);
    }
  }
  return { chars, mathml: /<semantics>(.*?)<annotation/.exec(html)[1].replace(/<[^>]*>/g, '').trim() };
}

test('the data names the twenty-four letters, in order, each character once', () => {
  assert.deepEqual(letters.map((letter) => letter.name), ALPHABET);
  const seen = new Map();
  for (const letter of letters) {
    assert.ok(Array.isArray(letter.say) && letter.say.length >= 1, `${letter.name} has a pronunciation`);
    for (const say of letter.say) {
      assert.match(say, /^[A-Za-z]+(?:-[A-Za-z]+)*$/, `${letter.name}: "${say}" is a hyphenated respelling`);
      assert.match(say, /[A-Z]{2}/, `${letter.name}: "${say}" marks its stressed syllable in capitals`);
    }
    assert.ok(letter.lower.length >= 1 && letter.upper.length >= 1, `${letter.name} has both cases`);
    for (const char of [...letter.lower, ...letter.upper]) {
      assert.ok(inGreekBlock(char), `${letter.name}: ${char} is in the Greek block`);
      assert.equal(seen.get(char), undefined, `${char} is listed under ${seen.get(char)} and ${letter.name}`);
      seen.set(char, letter.name);
    }
    for (const char of Object.keys(letter.tex || {})) {
      assert.ok([...letter.lower, ...letter.upper].includes(char), `${letter.name}: tex names ${char}, which is not one of its characters`);
    }
    assert.deepEqual(Object.keys(letter).filter((key) => !['name', 'say', 'note', 'lower', 'upper', 'tex'].includes(key)), [], `${letter.name} has no unknown field`);
  }
  // One way to say each letter that has a usual one (Derek, December 13, 2026).
  assert.deepEqual(letters.find((letter) => letter.name === 'xi').say, ['ZYE']);
  assert.deepEqual(letters.find((letter) => letter.name === 'phi').say, ['FYE']);
});

test('KaTeX draws each letter from its command, in both layers', () => {
  const latin = [];
  for (const letter of letters) {
    for (const [chars, upper] of [[letter.lower, false], [letter.upper, true]]) {
      for (const char of chars) {
        const tex = command(letter, char, upper);
        const { chars: glyphs, mathml } = printed(tex);
        if (glyphs.join('') !== char) {
          latin.push(char);
          assert.match(glyphs.join(''), /^[A-Z]$/, `${tex} draws ${glyphs.join('')}, neither ${char} nor a Latin capital`);
          continue;
        }
        // The layer a screen reader hears holds the same character, so it
        // says "theta" and not "mathematical italic small theta".
        assert.equal(mathml, char, `${tex}: the MathML layer holds ${mathml}`);
      }
    }
  }
  assert.deepEqual(latin, LATIN_IN_TEX, 'only the capitals TeX sets in Latin are drawn as another character');
});

test('the data names each sign once: a name, a reading or a note, and nothing a letter or the unnamed list already holds', () => {
  const letterNames = new Set(letters.flatMap((letter) => [letter.name, `capital ${letter.name}`]));
  const byChar = new Map();
  const byName = new Set();
  for (const symbol of symbols) {
    const chars = [...symbol.chars];
    assert.ok(chars.length >= 1, `${symbol.name} has a character`);
    assert.match(symbol.name, /^[A-Za-z][A-Za-z -]*$/, `"${symbol.name}" is a name in plain words`);
    assert.ok(!byName.has(symbol.name) && !letterNames.has(symbol.name), `the name "${symbol.name}" is used once`);
    byName.add(symbol.name);
    for (const char of chars) {
      assert.ok(!isAscii(char) && !inGreekBlock(char), `${symbol.name}: ${char} is a sign, not an ASCII character or a Greek letter`);
      assert.equal(byChar.get(char), undefined, `${char} is listed under ${byChar.get(char)} and ${symbol.name}`);
      byChar.set(char, symbol.name);
    }
    assert.ok(symbol.read === undefined || (Array.isArray(symbol.read) && symbol.read.length >= 1 && symbol.read.every((one) => typeof one === 'string' && one.trim() === one && one)), `${symbol.name}: read is a list of readings`);
    assert.ok(symbol.read || symbol.note, `${symbol.name} has a reading or a note: a name alone tells a learner nothing to say`);
    assert.ok(symbol.box === undefined || symbol.box === true, `${symbol.name}: box is true or absent`);
    // A sign read by its place has no one reading to print above a page.
    if (symbol.box) assert.ok(symbol.read || symbol.name === 'end-of-proof mark', `${symbol.name} is named in the box, so it has one reading`);
    for (const char of Object.keys(symbol.tex || {})) {
      assert.ok(chars.includes(char), `${symbol.name}: tex names ${char}, which is not one of its characters`);
    }
    const composed = ['katex', 'struck', 'bb'].filter((field) => symbol[field] !== undefined);
    assert.ok(composed.length <= 1, `${symbol.name}: KaTeX prints it one way`);
    if (composed.length) {
      assert.equal(chars.length, 1, `${symbol.name}: a sign KaTeX composes has one character`);
      assert.ok(symbol.tex?.[chars[0]], `${symbol.name}: a sign KaTeX composes gives its command`);
    }
    if (symbol.bb) assert.match(symbol.bb, /^[A-Z]$/);
    assert.deepEqual(Object.keys(symbol).filter((key) => !['chars', 'name', 'read', 'note', 'tex', 'box', 'katex', 'struck', 'bb'].includes(key)), [], `${symbol.name} has no unknown field`);
  }
  // The two signs this began with (Derek, December 13, 2026): a typed Σ was
  // "capital sigma" under the pointer and \sum was nothing.
  assert.equal(names.byChar.get('∑').name, 'summation sign');
  assert.equal(names.byChar.get('∑').how, 'read “the sum of” (a large capital sigma)');
  assert.equal(names.byChar.get('∏').how, 'read “the product of” (a large capital pi)');
  assert.ok(names.byChar.get('∑').box && names.byChar.get('∏').box);

  // The unnamed list: every kind says why, and holds no character that has a name.
  for (const kind of unnamed) {
    assert.ok(typeof kind.why === 'string' && kind.why.length > 20, 'an unnamed kind says why it needs no name');
    assert.deepEqual(Object.keys(kind).filter((key) => !['why', 'chars', 'ranges', 'codes', 'script'].includes(key)), []);
    for (const code of kind.codes || []) assert.match(code, /^[0-9A-F]{4,5}$/);
    for (const [from, to] of kind.ranges || []) {
      assert.match(from, /^[0-9A-F]{4,5}$/);
      assert.ok(parseInt(from, 16) <= parseInt(to, 16), `${from}–${to} is a range`);
    }
    for (const char of kind.chars || '') assert.ok(!isAscii(char), `${char} is ASCII and needs no declaring`);
  }
  const listed = unnamedTest(unnamed.map(({ script, ...kind }) => kind));
  for (const char of names.byChar.keys()) {
    assert.ok(!listed(char), `${char} has a name and is also declared unnamed`);
  }
  // A twin the library prints another character for: it has no name and is
  // on no unnamed list, and the audit refuses it before it asks about a
  // script (the angstrom sign is a Latin letter) — and says what to type.
  for (const twin of instead) {
    const char = String.fromCodePoint(parseInt(twin.code, 16));
    assert.ok(!names.byChar.has(char) && !listed(char), `U+${twin.code} is refused, not named or declared`);
    assert.ok(isAscii(twin.type) || names.byChar.has(twin.type), `U+${twin.code}: ${twin.type}, typed in its place, has a name or is ASCII`);
    assert.ok(twin.why.length > 10);
  }
});

test('KaTeX prints each sign as the data says: one character, or the parts the data gives', () => {
  for (const symbol of symbols) {
    for (const [char, tex] of Object.entries(symbol.tex || {})) {
      const { chars, mathml } = printed(tex);
      const html = katex.renderToString(tex, { output: 'html', throwOnError: true }).replace(/<[^>]*>/g, '').replaceAll(ZERO_WIDTH, '');
      const expected = symbol.katex ?? (symbol.struck ? `${NOT_STROKE}${symbol.struck}` : symbol.bb ?? char);
      assert.equal(html.replace(/&lt;/g, '<').replace(/&gt;/g, '>'), expected, `${tex} prints ${JSON.stringify(html)} in its HTML layer`);
      // Read the way the pointer's script and the audit read a formula: one
      // name, this sign's, over every character KaTeX printed for it.
      const spans = nameSpans(chars, names);
      assert.deepEqual(spans.map((span) => [span.start, span.length, span.entry.name]), [[0, chars.length, symbol.name]], `${tex} is read as ${symbol.name}`);
      // A sign drawn as its own character is that character to a screen reader too.
      if (expected === char) assert.equal(mathml, char, `${tex}: the MathML layer holds ${mathml}`);
    }
  }
  // The shorter commands for the same signs print the same characters.
  for (const [tex, char] of [['\\ne', '≠'], ['\\le', '≤'], ['\\ge', '≥'], ['\\rightarrow', '→'], ['\\varnothing', '∅'], ['\\Box', '□'], ['\\wedge', '∧']]) {
    const spans = nameSpans(printed(tex).chars, names);
    const name = names.byChar.get(char)?.name;
    assert.deepEqual(spans.map((span) => span.entry.name), name ? [name] : [], `${tex} is ${name ?? 'unnamed'}`);
  }
});

test('the index reads both files: a name per character, the micro sign as mu, a composed sign from its parts', () => {
  const theta = names.byChar.get('θ');
  assert.deepEqual(theta, { key: 'theta-lower', name: 'theta', how: 'say “THAY-tuh”', kind: 'letter', box: true });
  assert.equal(names.byChar.get('ϑ'), theta, 'a variant shape is the same letter');
  assert.equal(names.byChar.get('Δ').name, 'capital delta');
  assert.equal(names.byChar.get('ε'), names.byChar.get('ϵ'));
  assert.equal(names.byChar.get(MICRO), names.byChar.get('μ'), 'the micro sign of "µm" is read as mu');
  assert.equal(names.byChar.get('a'), undefined);
  assert.equal(names.byChar.get('φ').how, 'say “FYE”');
  assert.equal(names.byChar.get('τ').how, 'say “TOW” (rhymes with “now”)');
  assert.match(names.byChar.get(MICRO).how, /read “micro”/);
  assert.equal(names.byChar.get('→'), names.byChar.get('⟶'), 'a longer arrow is the same arrow');
  assert.equal(names.byChar.get('→').box, false, 'a sign read by its place is named under the pointer only');
  assert.equal(names.byChar.get('≤').box, false, 'so is a sign a school teaches');

  assert.equal(howText({ say: ['A', 'B'] }), 'say “A” or “B”');
  assert.equal(howText({ read: ['is an element of', 'is in'] }), 'read “is an element of” or “is in”');
  assert.equal(howText({ read: ['the sum of'], note: 'a large capital sigma' }), 'read “the sum of” (a large capital sigma)');
  assert.equal(howText({ note: 'the proof ends here' }), 'the proof ends here');
  assert.equal(howText({}), '');

  const read = (text) => nameSpans([...text], names).map((span) => `${span.start}+${span.length} ${span.entry.name}`);
  assert.deepEqual(read('sin θ + 5 µm'), ['4+1 theta', '10+1 mu']);
  assert.deepEqual(read('x∈S'), ['1+1 element sign']);
  assert.deepEqual(read('x∈/S'), ['1+2 not-an-element sign'], 'the ∈ of a \\notin is not "is an element of"');
  assert.deepEqual(read(`a${NOT_STROKE}=b`), ['1+2 not-equal sign']);
  assert.deepEqual(read(`a${NOT_STROKE}≡b`), [], 'a stroke across a relation with no name names nothing, not the relation under it');
  assert.deepEqual(read('f′′′+g′′+h′'), ['1+3 triple prime', '6+2 double prime', '10+1 prime']);
  assert.deepEqual(read('1 A˚'), ['2+2 angstrom sign']);

  const empty = symbolIndex(undefined, undefined);
  assert.equal(empty.byChar.size, 0, 'no data: no names, and the script does nothing');
  assert.deepEqual(nameSpans([...'θ∑'], empty), []);
});

test('a character with no name is declared unnamed by kind, or is undecided', () => {
  for (const char of ['é', 'ø', 'Ṭ', 'ᵢ', '—', '’', '…', '²', '₄', '⁻', '−', '×', '⋅', '∣', '↑', '⎧', '✓', 'ⓐ', NOT_STROKE, String.fromCharCode(0xa0), ZERO_WIDTH]) {
    assert.ok(isUnnamed(char), `U+${char.codePointAt(0).toString(16)} is declared unnamed`);
  }
  // A sign the library has not met is neither: the build audit refuses its page.
  for (const char of ['∯', '⊕', '∆', '℃', '∑', 'θ', '文']) {
    assert.ok(!isUnnamed(char), `${char} is not declared unnamed`);
  }
  assert.equal(unnamedTest(undefined)('é'), false);
});

test('the name is placed over the letter, under it at the top of the window, and inside the side edges', () => {
  const size = { width: 100, height: 20 };
  const viewport = { width: 400, height: 300 };
  assert.deepEqual(placeTip({ left: 190, right: 210, top: 100, bottom: 120 }, size, viewport), { left: 150, top: 74 });
  assert.deepEqual(placeTip({ left: 190, right: 210, top: 10, bottom: 30 }, size, viewport), { left: 150, top: 36 }, 'no room above');
  assert.equal(placeTip({ left: 0, right: 10, top: 100, bottom: 120 }, size, viewport).left, 4, 'left edge');
  assert.equal(placeTip({ left: 390, right: 400, top: 100, bottom: 120 }, size, viewport).left, 296, 'right edge');
  assert.equal(placeTip({ left: 10, right: 20, top: 100, bottom: 120 }, { width: 500, height: 20 }, viewport).left, 4, 'a name wider than the window starts at its left edge');
});

test('both readers are on the page: the layouts call the box, the bundle carries the script and the data', () => {
  for (const name of ['single.html', 'list.html']) {
    assert.match(read(`layouts/docs/${name}`), /\{\{ partial "symbol-intro\.html" \. \}\}\n\s*\{\{ (?:partial "landing-links\.html" \(dict "page" \. "html" \()?partial "glue-math\.html" \.Content\)?\)? \}\}/, `docs/${name} prints the box above the content`);
  }
  assert.match(read('assets/js/main.js'), /^import '\.\/symbol-names\.js';$/m);
  const head = read('layouts/_partials/custom/head-end.html');
  assert.match(head, /"greekLetters" \(index hugo\.Data "greek-letters"\)\.letters/);
  assert.match(head, /"mathSymbols" \(index hugo\.Data "math-symbols"\)\.symbols/);
  assert.match(read('assets/js/symbol-names.js'), /import \{ greekLetters, mathSymbols \} from '@params';/);
  // One walk of a book: the pager's order is the order letters are first met in.
  const order = /partialCached "utils\/reading-order\.html" \$book \$book\.Path/;
  assert.match(read('layouts/_partials/components/pager.html'), order);
  const first = read('layouts/_partials/utils/symbol-first.html');
  assert.match(first, order);
  // What the build audit walks and cuts at.
  const pager = read('layouts/_partials/components/pager.html');
  assert.match(pager, /<div class="ap-pager /);
  assert.match(pager, /rel="prev"/);
  assert.match(pager, /rel="next"/);
  // The box looks at every character outside ASCII, as the script and the
  // audit do, and reads KaTeX's composed signs the way they do.
  assert.ok(first.includes('findRE `[^\\x{00}-\\x{7F}]` $text'));
  assert.ok(first.includes('range $names.composites'));
  assert.ok(first.includes('range $names.bb'));
  assert.ok(first.includes('if and .box (not (index ($s.Get "seen") .key))'));
  // The \not stroke the Hugo index composes a struck sign from is the module's.
  assert.equal(NOT_STROKE.codePointAt(0), 57376);
  assert.ok(read('layouts/_partials/utils/symbol-names.html').includes('printf "%c" 57376'));
  const audit = read('tools/build/audit-build.mjs');
  assert.match(audit, /import \{ NOT_STROKE, ZERO_WIDTH, nameSpans, symbolIndex, unnamedTest \} from '\.\.\/\.\.\/assets\/js\/lib\/shared\/symbol-names\.mjs';/);
  // The μ of `\\mu\\text{m}` is a unit's prefix, by one pattern in both.
  const [, inHugo] = first.match(/\$content = replaceRE `(\(\?:<mi>μ[^`]*)` " " \$content/);
  const [, inAudit] = audit.match(/const MICRO_IN_MATH = \/(.*)\/g;/);
  assert.equal(inAudit.replaceAll('\\/', '/'), inHugo);
  const micro = new RegExp(inHugo, 'g');
  const mathml = (after) => `<mi>μ</mi>${after}`;
  const html = (after) => `<span class="mord mathnormal">μ</span>${after}`;
  for (const unit of [mathml('<mtext>m</mtext>'), mathml('<mi mathvariant="normal">g</mi>'), mathml('<mtext>m/s</mtext>'),
    html('<span class="mord text"><span class="mord">m</span></span>'), html('<span class="mord text"><span class=mord>g</span></span>'),
    html('<span class="mord mathrm">s</span>'), '<span class="mord mathnormal mtight">μ</span><span class="mord text mtight"><span class="mord mtight">m</span></span>']) {
    assert.ok(!unit.replace(micro, ' ').includes('μ'), unit);
  }
  for (const letter of [mathml('<mi>m</mi>'), mathml('<mtext>is the mean</mtext>'), mathml('<mo>=</mo>'), html('<span class="mord mathnormal">m</span>'),
    html('<span class="mord text"><span class="mord">mean</span></span>'), html('<span class="msupsub"><span class="mord text"><span class="mord">s</span></span></span>'), '<p>μ m</p>']) {
    assert.ok(letter.replace(micro, ' ').includes('μ'), letter);
  }
  // The line about pointing is true only with the script: printed hidden.
  assert.match(read('layouts/_partials/symbol-intro.html'), /<p class="ap-symbol-intro-tip hx:print:hidden" hidden>/);
  assert.match(read('assets/js/symbol-names.js'), /querySelectorAll\('\.ap-symbol-intro-tip'\)\) line\.hidden = false/);
});
