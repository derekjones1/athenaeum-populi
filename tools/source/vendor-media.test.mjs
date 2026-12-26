import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { crc32, deflateSync } from 'node:zlib';
import { assignStems, cropProblem, editDigest, editProblem, encodeFigure, encodeVariant, extractModuleImages, figureIsCurrent, kindOf, pamHasTransparency, parseArgs, plainXmlText, scaleFields, stemOf, variantHeight, variantWidths } from './vendor-media.mjs';

test('variantWidths never upscales and dedupes', () => {
  assert.deepEqual(variantWidths(430), [430]);
  assert.deepEqual(variantWidths(800), [800]);
  assert.deepEqual(variantWidths(1200), [800, 1200]);
  assert.deepEqual(variantWidths(1600), [800, 1600]);
  assert.deepEqual(variantWidths(3000), [800, 1600]);
});

test('extractModuleImages pairs each image with its media alt and innermost figure caption', () => {
  const xml = `
<document>
<figure id="fig-1">
  <media id="m1" alt="Photo A depicts algae. Photo B depicts fossils.">
    <image mime-type="image/jpg" src="../../media/Figure_01_01_01-3978.jpg"/>
  </media>
  <caption>Formerly called blue-green algae, these &amp; those (credit a: modification of work by X)</caption>
</figure>
<figure id="fig-2">
  <figure id="fig-2a">
    <media id="m2a" alt="Inner alt"><image src="../../media/Inner.png" width="300"/></media>
    <caption>inner caption</caption>
  </figure>
  <caption>outer caption</caption>
</figure>
<note class="visual-connection"><media id="m3" alt="Bare media"><image src="../../media/Bare.png"/></media></note>
<media id="m4" alt="not vendored"><image src="http://example.test/x.png"/></media>
</document>`;
  const images = extractModuleImages('m66427', xml);
  assert.deepEqual(images, [
    { module: 'm66427', source: 'media/Figure_01_01_01-3978.jpg', alt: 'Photo A depicts algae. Photo B depicts fossils.', caption: 'Formerly called blue-green algae, these & those (credit a: modification of work by X)' },
    { module: 'm66427', source: 'media/Inner.png', alt: 'Inner alt', caption: 'inner caption' },
    { module: 'm66427', source: 'media/Bare.png', alt: 'Bare media', caption: '' },
  ]);
});

test('extractModuleImages records the source scale class and nothing else from class', () => {
  // Chemistry 2e m68690: the rebar cylinder is `class="scaled-down"`; the
  // page drew it at the full column until the rendered-page reading.
  const xml = `
<figure id="f1"><media id="a" class="scaled-down" alt="A"><image src="../../media/A.jpg"/></media></figure>
<figure id="f2"><media id="b" alt="B" class="span-all scaled-down-30"><image src="../../media/B.jpg"/></media></figure>
<figure id="f3"><media id="c" class="span-all" alt="C"><image src="../../media/C.jpg"/></media></figure>
<figure id="f4" class="scaled-down"><media id="d" alt="D"><image src="../../media/D.jpg"/></media></figure>
<figure id="f5" class="scaled-down"><media id="e" class="scaled-down-30" alt="E"><image src="../../media/E.jpg"/></media></figure>`;
  assert.deepEqual(extractModuleImages('m68690', xml), [
    { module: 'm68690', source: 'media/A.jpg', alt: 'A', caption: '', scale: 'scaled-down' },
    { module: 'm68690', source: 'media/B.jpg', alt: 'B', caption: '', scale: 'scaled-down-30' },
    { module: 'm68690', source: 'media/C.jpg', alt: 'C', caption: '' },
    // Chapter 2 (m68693): the class on the <figure>, as 352 of the book's
    // figures carry it; the <media>'s own class wins where both are set.
    { module: 'm68690', source: 'media/D.jpg', alt: 'D', caption: '', scale: 'scaled-down' },
    { module: 'm68690', source: 'media/E.jpg', alt: 'E', caption: '', scale: 'scaled-down-30' },
  ]);
});

test('stemOf drops the extension only', () => {
  assert.equal(stemOf('media/Figure_01_01_09new.png'), 'Figure_01_01_09new');
  assert.equal(stemOf('media/Figure_01_01_01-3978.jpg'), 'Figure_01_01_01-3978');
});

test('stemOf folds whitespace so the stem survives inside a srcset entry', () => {
  // m66400's `Figure 28.48ab.png.jpg`: only the last extension is dropped,
  // and the space becomes `_` (a space would split the srcset candidate).
  assert.equal(stemOf('media/Figure 28.48ab.png.jpg'), 'Figure_28.48ab.png');
});

test('stemOf folds a parenthesised suffix to a hyphen so Hugo does not percent-encode the URL', () => {
  assert.equal(stemOf('media/102_Organ_Systems_of_Body(Page1).jpg'), '102_Organ_Systems_of_Body-Page1');
});

test('plainXmlText strips tags and decodes entities', () => {
  assert.equal(plainXmlText('<emphasis effect="italics">Homo</emphasis> sapiens &amp; co'), 'Homo sapiens & co');
});

test('parseArgs requires a book and at least one chapter or module', () => {
  assert.throws(() => parseArgs(['--chapter', '1']), /--book/);
  assert.throws(() => parseArgs(['--book', 'biology']), /at least one/);
  assert.throws(() => parseArgs(['--book', 'biology', '--chapter', 'x']), /positive integer/);
  assert.deepEqual(parseArgs(['--book', 'biology', '--chapter', '1', '--module', 'm1', '--dry-run']),
    { book: 'biology', chapters: [1], modules: ['m1'], dryRun: true, refreshTransparency: false, crops: false, edits: false });
});

test('kindOf reads photo from a JPEG source and diagram from anything else', () => {
  assert.equal(kindOf('media/Figure_01_01_01-3978.jpg'), 'photo');
  assert.equal(kindOf('media/Figure_01_01_04.JPEG'), 'photo');
  assert.equal(kindOf('media/Figure_01_01_03.png'), 'diagram');
  assert.equal(kindOf('media/Figure_01_02_17abcd.gif'), 'diagram');
});

test('assignStems keeps a bare stem unless two different files share it', () => {
  const images = [
    { module: 'm1', source: 'media/Figure_01_01_01.jpg' },
    { module: 'm2', source: 'media/Figure_01_01_01.jpg' }, // same file, second module
    { module: 'm3', source: 'media/Figure_B23_03_07.jpg' },
    { module: 'm3', source: 'media/Figure_B23_03_07.png' },
  ];
  const seen = assignStems(images);
  assert.deepEqual([...seen.keys()], ['Figure_01_01_01', 'Figure_B23_03_07-jpg', 'Figure_B23_03_07-png']);
  assert.equal(seen.get('Figure_01_01_01').module, 'm1');
  assert.equal(seen.get('Figure_B23_03_07-png').source, 'media/Figure_B23_03_07.png');
});

function pam(depth, bytes) {
  const header = `P7\nWIDTH 2\nHEIGHT 1\nDEPTH ${depth}\nMAXVAL 255\nTUPLTYPE ${depth === 4 ? 'RGB_ALPHA' : 'RGB'}\nENDHDR\n`;
  return Buffer.concat([Buffer.from(header, 'latin1'), Buffer.from(bytes)]);
}

test('pamHasTransparency reads the alpha channel, and an RGB image is opaque', () => {
  assert.equal(pamHasTransparency(pam(4, [0, 0, 0, 255, 9, 9, 9, 255])), false);
  // Black ink at partial alpha — the shape of a panel letter on a transparent background.
  assert.equal(pamHasTransparency(pam(4, [0, 0, 0, 255, 0, 0, 0, 136])), true);
  assert.equal(pamHasTransparency(pam(3, [0, 0, 0, 9, 9, 9])), false);
  assert.throws(() => pamHasTransparency(pam(4, [0, 0, 0])), /expected 8/);
  assert.throws(() => pamHasTransparency(Buffer.from('P6\n2 1\n255\n')), /not a PAM/);
});

test('parseArgs takes --refresh-transparency on its own', () => {
  assert.equal(parseArgs(['--book', 'biology', '--refresh-transparency']).refreshTransparency, true);
  assert.throws(() => parseArgs(['--book', 'biology', '--refresh-transparency', '--chapter', '1']), /whole manifest/);
});

test('every vendored figure records whether its file is transparent', () => {
  // The dark theme plates a transparent figure whatever its kind (mediafigure
  // shortcode); an entry without the field would silently lose the plate and
  // its black labels with it.
  for (const name of readdirSync('data/media').filter((n) => n.endsWith('.json'))) {
    const manifest = JSON.parse(readFileSync(`data/media/${name}`, 'utf8'));
    const missing = Object.entries(manifest.figures).filter(([, e]) => typeof e.transparent !== 'boolean').map(([stem]) => stem);
    assert.deepEqual(missing, [], `data/media/${name}: run vendor-media --book ${name.replace(/\.json$/, '')} --refresh-transparency`);
  }
});

test('parseArgs takes --crops on its own', () => {
  assert.equal(parseArgs(['--book', 'chemistry', '--crops']).crops, true);
  assert.throws(() => parseArgs(['--book', 'chemistry', '--crops', '--chapter', '3']), /whole manifest/);
});

test('a crop names a vendored image and a rectangle inside it', () => {
  const figures = {
    table: { source: 'media/table.jpg', sourceSha256: 'abc', width: 1300, height: 319 },
    drawn: { generated: true, width: 1566, height: 1212 },
    model: { crop: { from: 'table', rect: [829, 47, 332, 225] } },
  };
  assert.equal(cropProblem('model', figures.model, figures), null);
  const problem = (crop) => cropProblem('model', { crop }, figures);
  assert.match(problem({ from: 'missing', rect: [0, 0, 10, 10] }), /is not a figure of this manifest/);
  assert.match(problem({ from: 'drawn', rect: [0, 0, 10, 10] }), /is not a vendored source image/);
  assert.match(problem({ from: 'model', rect: [0, 0, 10, 10] }), /is not a vendored source image/, 'a crop of a crop');
  assert.match(problem({ from: 'table', rect: [829, 47, 332] }), /\[x, y, width, height\]/);
  assert.match(problem({ from: 'table', rect: [829, 47.5, 332, 225] }), /whole pixels/);
  assert.match(problem({ from: 'table', rect: [1000, 47, 332, 225] }), /does not lie inside table \(1300×319\)/);
  assert.match(problem({ from: 'table', rect: [0, 100, 332, 225] }), /does not lie inside/);
  assert.match(problem({ from: 'table', rect: [0, 0, 0, 10] }), /does not lie inside/);
});

test('every crop in a manifest is sound, is cut from the image it names, and ships the file it lists', () => {
  // Chemistry 3.1 (November 13, 2026): six molecular models, each cut from
  // an image whose other half is a calculation table the page now types.
  let crops = 0;
  for (const name of readdirSync('data/media').filter((n) => n.endsWith('.json'))) {
    const book = name.replace(/\.json$/, '');
    const { figures } = JSON.parse(readFileSync(`data/media/${name}`, 'utf8'));
    for (const [stem, entry] of Object.entries(figures).filter(([, e]) => e.crop)) {
      crops += 1;
      assert.equal(cropProblem(stem, entry, figures), null);
      const source = figures[entry.crop.from];
      const [, , width, height] = entry.crop.rect;
      assert.equal(entry.sourceSha256, source.sourceSha256, `${stem}: cut from the image ${entry.crop.from} is vendored from — run vendor-media --book ${book} --crops`);
      assert.deepEqual([entry.source, entry.module, entry.width, entry.height], [source.source, source.module, width, height], stem);
      assert.deepEqual(entry.variants, [{ width, height, file: `${stem}-${width}.webp` }], stem);
      assert.ok(existsSync(`static/media/${book}/${entry.variants[0].file}`), `${stem}: its file is vendored`);
    }
  }
  assert.ok(crops >= 6, 'the six models of Chemistry 3.1 are read');
});

// The table of particles on Chemistry 21.2 is a table printed as an image
// that the source marks `scaled-down` (December 11, 2026). The manifest
// entry says `unscaled` with its reason, and a re-run must not put the
// class back.
test('an entry marked unscaled by hand keeps no scale through a re-run; any other takes the source class', () => {
  assert.deepEqual(scaleFields({ unscaled: 'a table printed as an image' }, { scale: 'scaled-down' }), { unscaled: 'a table printed as an image' });
  assert.deepEqual(scaleFields({ scale: 'scaled-down-30' }, { scale: 'scaled-down' }), { scale: 'scaled-down' });
  assert.deepEqual(scaleFields(undefined, { scale: 'scaled-down' }), { scale: 'scaled-down' });
  assert.deepEqual(scaleFields({ scale: 'scaled-down' }, {}), {});
  assert.throws(() => scaleFields({ unscaled: '' }, { scale: 'scaled-down' }), /non-empty string/);
  assert.throws(() => scaleFields({ unscaled: true }, {}), /non-empty string/);
});

test('variantHeight keeps the proportion to the nearest pixel', () => {
  assert.equal(variantHeight({ width: 971, height: 381 }, 800), 314);
  assert.equal(variantHeight({ width: 894, height: 500 }, 800), 447);
  assert.equal(variantHeight({ width: 971, height: 381 }, 971), 381);
  assert.equal(variantHeight({ width: 5000, height: 1 }, 800), 1);
});

/** A white 8-bit gray PNG of the given size. */
function whitePng(width, height) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([length, body, crc]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 0, 0, 0, 0], 8);
  const row = Buffer.alloc(width + 1, 255);
  row[0] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(Array(height).fill(row)))), chunk('IEND', Buffer.alloc(0))]);
}
const encoders = ['sips', 'cwebp', 'dwebp'].every((name) => spawnSync('which', [name]).status === 0);

test('a resized white picture is white to its first and last rows', { skip: !encoders && 'sips, cwebp and dwebp encode on the authoring machine only' }, () => {
  const work = mkdtempSync(path.join(tmpdir(), 'vendor-media-test-'));
  try {
    // 313.9 rows, rounded up (the figure that was seen); 347.9; 447.4, rounded down.
    for (const [width, height] of [[971, 381], [975, 424], [894, 500]]) {
      const source = path.join(work, 'white.png');
      writeFileSync(source, whitePng(width, height));
      const out = path.join(work, 'white.webp');
      encodeVariant(source, { width, height }, 800, path.join(work, 'resized.png'), out);
      const pgm = path.join(work, 'white.ppm');
      execFileSync('dwebp', ['-quiet', '-ppm', out, '-o', pgm]);
      const bytes = readFileSync(pgm);
      const rows = variantHeight({ width, height }, 800);
      const header = `P6\n800 ${rows}\n255\n`;
      assert.equal(bytes.subarray(0, header.length).toString(), header);
      const pixels = bytes.subarray(header.length);
      const darkest = (from, to) => pixels.subarray(from, to).reduce((least, value) => Math.min(least, value), 255);
      assert.ok(darkest(0, 2400) >= 253, `${width}×${height}: first row ${darkest(0, 2400)}`);
      assert.ok(darkest(pixels.length - 2400) >= 253, `${width}×${height}: last row ${darkest(pixels.length - 2400)}`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('parseArgs takes --edits on its own', () => {
  assert.equal(parseArgs(['--book', 'chemistry', '--edits']).edits, true);
  assert.throws(() => parseArgs(['--book', 'chemistry', '--edits', '--chapter', '5']), /whole manifest/);
});

test('a size set by hand holds through a re-run, and says why', () => {
  const shownAs = { scale: 'scaled-down-30', why: 'one ion' };
  assert.deepEqual(scaleFields({ shownAs, scale: 'scaled-down' }, { scale: 'scaled-down' }), { shownAs, scale: 'scaled-down-30' });
  assert.throws(() => scaleFields({ shownAs: { scale: 'scaled-down-30' } }, {}), /shownAs/);
  assert.throws(() => scaleFields({ shownAs: { scale: 'half', why: 'x' } }, {}), /shownAs/);
});

test('an edit says why and holds only the steps the tool knows', () => {
  const problem = (edit, more = {}) => editProblem('fig', { source: 'media/fig.png', edit, ...more });
  assert.equal(problem({ why: 'a wrong label', retouch: [{ fill: [1, 2, 3, 4] }, { text: 'chloride', at: [5, 6], size: 25 }] }), null);
  assert.equal(problem({ why: 'no margin', pad: [15, 15, 15, 15] }), null);
  assert.match(problem({ pad: [1, 1, 1, 1] }), /edit\.why/);
  assert.match(problem({ why: 'x' }), /changes nothing/);
  assert.match(problem({ why: 'x', trim: [1, 2] }), /edit\.trim/);
  assert.match(problem({ why: 'x', pad: [-1, 0, 0, 0] }), /edit\.pad/);
  assert.match(problem({ why: 'x', rotate: 90 }), /no step "rotate"/);
  assert.match(problem({ why: 'x', retouch: [{ blur: [1, 2, 3, 4] }] }), /is one of/);
  assert.match(problem({ why: 'x', retouch: [{ fill: [1, 2, 3] }] }), /wrong numbers/);
  assert.match(problem({ why: 'x', pad: [1, 1, 1, 1] }, { crop: {} }), /only a vendored/);
});

test('a figure is current only while its source image, its edit and its files all stand', () => {
  const edit = { why: 'x', pad: [1, 1, 1, 1] };
  const entry = { sourceSha256: 'a', edit, editSha256: editDigest(edit), variants: [] };
  assert.equal(figureIsCurrent(entry, 'a', '/'), true);
  assert.equal(figureIsCurrent(entry, 'b', '/'), false);
  assert.equal(figureIsCurrent({ ...entry, edit: { ...edit, pad: [2, 1, 1, 1] } }, 'a', '/'), false);
  assert.equal(figureIsCurrent({ ...entry, edit: undefined }, 'a', '/'), false, 'an edit taken away is undone');
  assert.equal(figureIsCurrent({ ...entry, variants: [{ file: 'no-such-file.webp' }] }, 'a', '/'), false);
});

test('a crop of an edited figure is measured on the source image', () => {
  const figures = { fig: { source: 'media/fig.png', sourceSha256: 'a', module: 'm1', width: 50, height: 50, sourceWidth: 100, sourceHeight: 100 } };
  assert.equal(cropProblem('part', { crop: { from: 'fig', rect: [60, 60, 40, 40] } }, figures), null);
  assert.match(cropProblem('part', { crop: { from: 'fig', rect: [60, 60, 41, 40] } }, figures), /100×100/);
});

test('every edit in a manifest is sound, and its files were made with it', () => {
  const root = path.resolve(import.meta.dirname, '../..');
  for (const name of readdirSync(path.join(root, 'data/media')).filter((file) => file.endsWith('.json'))) {
    const { figures } = JSON.parse(readFileSync(path.join(root, 'data/media', name), 'utf8'));
    for (const [stem, entry] of Object.entries(figures)) {
      if (!entry.edit && !entry.editSha256) continue;
      assert.equal(editProblem(stem, entry), null);
      assert.ok(figureIsCurrent(entry, entry.sourceSha256, path.join(root, 'static/media', name.replace(/\.json$/, ''))), `${name}: ${stem} — run vendor-media.mjs --edits`);
      const { trim = [0, 0, 0, 0], pad = [0, 0, 0, 0] } = entry.edit;
      assert.equal(entry.width, entry.sourceWidth + pad[1] + pad[3] - trim[1] - trim[3], stem);
      assert.equal(entry.height, entry.sourceHeight + pad[0] + pad[2] - trim[0] - trim[2], stem);
    }
  }
});

const pillow = encoders && spawnSync('python3', ['-c', 'import PIL, numpy']).status === 0;
test('an edit is applied to the source image and drops the file it replaces', { skip: !pillow && 'the edits are made on the authoring machine only' }, () => {
  const work = mkdtempSync(path.join(tmpdir(), 'edit-test-'));
  try {
    const sourceFile = path.join(work, 'fig.png');
    execFileSync('python3', ['-c', `
from PIL import Image, ImageDraw
im = Image.new('RGB', (100, 60), 'white')
ImageDraw.Draw(im).rectangle([40, 20, 59, 39], fill='black')
im.save(${JSON.stringify(sourceFile)})`]);
    writeFileSync(path.join(work, 'fig-100.webp'), '');
    const edit = { why: 'a test', pad: [0, 10, 0, 10], retouch: [{ fill: [38, 18, 24, 24] }] };
    const made = encodeFigure({ stem: 'fig', sourceFile, edit, previous: [{ file: 'fig-100.webp' }], outDir: work, work });
    assert.deepEqual([made.width, made.height, made.sourceWidth, made.sourceHeight], [120, 60, 100, 60]);
    assert.equal(made.transparent, false);
    assert.equal(made.editSha256, editDigest(edit));
    assert.deepEqual(made.variants.map((v) => v.file), ['fig-120.webp']);
    assert.ok(!existsSync(path.join(work, 'fig-100.webp')));
    const darkest = execFileSync('python3', ['-c', `
from PIL import Image
print(Image.open(${JSON.stringify(path.join(work, 'fig-120.webp'))}).convert('L').getextrema()[0])`]);
    assert.ok(Number(darkest) > 245, `the mark is gone (darkest pixel ${darkest})`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
