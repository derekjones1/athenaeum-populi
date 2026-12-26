#!/usr/bin/env node
/**
 * vendor-media — copy the raster figures a book's modules reference out of
 * the pinned OpenStax checkout into `static/media/<book>/`, re-encoded once
 * as WebP at bounded widths, and record every one in `data/media/<book>.json`.
 *
 *   node tools/source/vendor-media.mjs --book biology --chapter 1 [--chapter 2 …]
 *   node tools/source/vendor-media.mjs --book biology --module m66427
 *   … [--dry-run]
 *
 * The manifest is the contract the rest of the pipeline reads:
 *   - the `mediafigure` shortcode resolves `src="<book>/<stem>"` against it
 *     (width/height/srcset) and fails the build on a stem it does not hold;
 *   - the content lint requires every `mediafigure` src to be in it;
 *   - the build audit allows exactly the files it lists under /media/** —
 *     nothing else file-backed ships (the math prohibition is unchanged).
 *
 * Source images are never committed. The sparse checkout (`source:fetch`)
 * deliberately excludes `media/`; this tool reads each blob straight from the
 * pinned commit with `git show <commit>:media/<file>`, which a blobless clone
 * fetches on demand — only the referenced files are ever downloaded.
 *
 * Encoding is local-only and macOS-shaped on purpose: `sips` resizes and
 * `cwebp` (Homebrew) encodes, both present on the authoring machine, and the
 * outputs are committed, so CI needs neither. The tool refuses to run without
 * them rather than degrade. Widths: ≤800 px and ≤1600 px variants, never
 * upscaled — a 430 px diagram ships once at 430 px, a 3000 px photo ships at
 * 800 and 1600. Idempotent: an entry whose source SHA-256 and files are all
 * present is skipped.
 *
 * Each entry also records `transparent`: whether the largest variant has any
 * pixel with alpha below 255 (decoded with `dwebp`, from the same Homebrew
 * package as `cwebp`). The shortcode backs a transparent figure with a light
 * plate on the dark theme whatever its `kind`, because black labels printed
 * on a transparent background vanish against the dark page — 39 photo-kind
 * figures lost their panel letters and labels that way (September 26, 2026).
 *
 * An entry also records `scale` when the source `<media>` carries
 * `class="scaled-down"` or `scaled-down-30` (Chemistry 2e marks 281 small
 * drawings so): the shortcode passes it on and the stylesheet holds the
 * figure to that share of the column, as print does. A re-run refreshes the
 * field on an entry that is otherwise current.
 *
 * One exception is set by hand: an entry with `"unscaled": "<why>"` carries
 * no `scale`, and a re-run keeps it so. It is for a table printed as an
 * image, whose cells are read as text: the table of particles on Chemistry
 * 21.2 (975 px native) stood at 488 px with its words under the body text.
 * Nothing is written on the page, so no item's ledger identity moves.
 *
 *   node tools/source/vendor-media.mjs --book biology --refresh-transparency
 *
 * recomputes the field for every entry already in the manifest from the
 * vendored files alone (no source checkout, no re-encode).
 *
 * A CROP is part of a source image shipped as a figure of its own. Chemistry
 * 3.1 prints six calculation tables as images, each with a molecular model
 * in a cell beside it; the tables are typed as Markdown (their atomic masses
 * are no longer the book's), and each model is kept as a crop. An author
 * adds the entry by hand —
 *
 *   "CNX_Chem_03_01_chloroform-model": {
 *     "crop": { "from": "CNX_Chem_03_01_chloroform", "rect": [829, 47, 332, 225] },
 *     "kind": "diagram", "alt": "", "caption": "…"
 *   }
 *
 * (`rect` is x, y, width, height in the SOURCE image's pixels) — and
 *
 *   node tools/source/vendor-media.mjs --book chemistry --crops
 *
 * reads the source image of `from` out of the pinned commit, cuts the
 * rectangle, encodes it once at its own size, and fills in the entry's
 * `source`, `sourceSha256`, `module`, `width`, `height`, `variants`, and
 * `transparent`. Idempotent like the rest. The entry named by `from` stays
 * in the manifest: it is where the crop's source and module are read from.
 *
 * An EDIT is a small, recorded correction of a source image (December 24,
 * 2026: a review of Chemistry listed some 60 drawings with a wrong label, a
 * mark on top of another, baked-in blank bands, or no margin). An author adds
 * it to the entry by hand —
 *
 *   "edit": {
 *     "why": "the label reads \"chlorine anion\"; Cl⁻ is chloride",
 *     "pad": [15, 15, 15, 15], "trim": [0, 302, 0, 303],
 *     "retouch": [{ "fill": [480, 66, 96, 26] }, { "text": "chloride", … }]
 *   }
 *
 * — and
 *
 *   node tools/source/vendor-media.mjs --book chemistry --edits
 *
 * reads the source image out of the pinned commit, applies the edit
 * (tools/source/media-edit.py, which documents every step; it needs
 * python3 with Pillow and NumPy, and macOS's Arial), and encodes the result
 * as any other image. `sourceWidth`/`sourceHeight` keep the source's size,
 * `editSha256` the edit the files were made with, so a re-run (this one or a
 * chapter's) redoes only what changed. An edit is for a wrong or unreadable
 * label or mark and for margins; a drawing whose geometry is wrong keeps its
 * art and gets a Source note. The page's footer says what was changed.
 *
 * A figure whose source class gives the wrong size on the page is held to
 * another by hand: `"shownAs": { "scale": "scaled-down-30", "why": "…" }`.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  bundleSourceDirectory, decodeXmlEntities, loadSourceLock, parseCollectionXml,
} from '../lib/openstax-source.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const TARGET_WIDTHS = Object.freeze([800, 1600]);
export const WEBP_QUALITY = 82;

export function parseArgs(argv) {
  const options = { book: null, chapters: [], modules: [], dryRun: false, refreshTransparency: false, crops: false, edits: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--book') options.book = argv[++i];
    else if (arg === '--chapter') options.chapters.push(Number(argv[++i]));
    else if (arg === '--module') options.modules.push(argv[++i]);
    else if (arg === '--refresh-transparency') options.refreshTransparency = true;
    else if (arg === '--crops') options.crops = true;
    else if (arg === '--edits') options.edits = true;
    else throw new Error(`unknown option ${JSON.stringify(arg)}`);
  }
  if (!options.book) throw new Error('--book <key> is required');
  if (options.chapters.some((n) => !Number.isInteger(n) || n < 1)) throw new Error('--chapter takes a positive integer');
  if (options.refreshTransparency) {
    if (options.chapters.length || options.modules.length) throw new Error('--refresh-transparency works on the whole manifest; drop --chapter/--module');
    return options;
  }
  if (options.crops) {
    if (options.chapters.length || options.modules.length) throw new Error('--crops works on the whole manifest; drop --chapter/--module');
    return options;
  }
  if (options.edits) {
    if (options.chapters.length || options.modules.length) throw new Error('--edits works on the whole manifest; drop --chapter/--module');
    return options;
  }
  if (!options.chapters.length && !options.modules.length) throw new Error('name at least one --chapter or --module');
  return options;
}

/** Plain text of a CNXML fragment: tags dropped, entities decoded, whitespace collapsed. */
export function plainXmlText(fragment) {
  return decodeXmlEntities(String(fragment || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

/**
 * Every `<image src="../../media/…">` in a module, with the alt of its
 * enclosing `<media>` and the caption of its innermost enclosing `<figure>`.
 * Pure text scan (the module XML is well-formed but the lib's parser keeps no
 * offsets), so it is unit-testable on a fragment.
 */
export function extractModuleImages(moduleId, xml) {
  const figures = [];
  const stack = [];
  const scaleOf = (attributes) => ((attributes.match(/\bclass="([^"]*)"/) || [])[1] || '')
    .split(/\s+/).find((name) => /^scaled-down(-\d+)?$/.test(name)) || null;
  for (const m of xml.matchAll(/<(\/?)figure\b([^>]*)>/g)) {
    if (m[1] === '/') {
      const open = stack.pop();
      if (open !== undefined) figures.push({ start: open.start, end: m.index + m[0].length, scale: open.scale });
    } else {
      stack.push({ start: m.index, scale: scaleOf(m[2]) });
    }
  }
  const images = [];
  for (const media of xml.matchAll(/<media\b([^>]*)>([\s\S]*?)<\/media>/g)) {
    const alt = plainXmlText((media[1].match(/\balt="([^"]*)"/) || [])[1] || '');
    // Chemistry 2e sizes a small drawing with `class="scaled-down"` (about
    // half the text width) or `scaled-down-30`; the shortcode keeps it. The
    // class sits on the `<media>` or on the `<figure>` around it — 352 of
    // the book's figures carry it there, and until chapter 2's checker
    // noticed, only the `<media>` was read.
    const ownScale = scaleOf(media[1]);
    for (const image of media[2].matchAll(/<image\b[^>]*\bsrc="([^"]+)"[^>]*>/g)) {
      const src = image[1].replace(/^(\.\.\/)+/, '');
      if (!src.startsWith('media/')) continue;
      const enclosing = figures
        .filter((f) => f.start <= media.index && media.index < f.end)
        .sort((a, b) => (a.end - a.start) - (b.end - b.start))[0];
      let caption = '';
      if (enclosing) {
        const block = xml.slice(enclosing.start, enclosing.end);
        const captions = [...block.matchAll(/<caption\b[^>]*>([\s\S]*?)<\/caption>/g)];
        if (captions.length) caption = plainXmlText(captions[captions.length - 1][1]);
      }
      const scale = ownScale || enclosing?.scale || null;
      images.push({ module: moduleId, source: src, alt, caption, ...(scale ? { scale } : {}) });
    }
  }
  return images;
}

/**
 * The `scale` an entry carries: the source's class, unless the entry is
 * marked `unscaled` by hand (a non-empty reason). Returns the two fields to
 * spread into the entry; an absent field is deleted by the caller.
 */
export function scaleFields(existing, image) {
  const why = existing?.unscaled;
  if (why !== undefined) {
    if (typeof why !== 'string' || !why.trim()) throw new Error('a manifest entry\'s "unscaled" is the reason it is shown at full size: a non-empty string');
    return { unscaled: why };
  }
  const shown = existing?.shownAs;
  if (shown !== undefined) {
    if (!/^scaled-down(-30)?$/.test(shown?.scale || '') || typeof shown.why !== 'string' || !shown.why.trim()) {
      throw new Error('a manifest entry\'s "shownAs" is { "scale": "scaled-down" or "scaled-down-30", "why": the reason }');
    }
    return { shownAs: shown, scale: shown.scale };
  }
  return image.scale ? { scale: image.scale } : {};
}

/** Photos (JPEG sources) sit on the dark theme as they are; diagrams (PNG/GIF/SVG,
 * drawn for white paper) get a light plate. The manifest records the guess so
 * the shortcode can act on it, and an author can override it per figure. */
export function kindOf(source) {
  return /\.jpe?g$/i.test(source) ? 'photo' : 'diagram';
}

/** The manifest key and on-disk file prefix. Drops the extension, folds
 * whitespace to `_`, and folds a parenthesised suffix to a hyphen: m66400
 * references `media/Figure 28.48ab.png.jpg`, and a space in the stem would
 * split the `srcset` entry (`Figure 28.48ab.png-800.webp 800w` reads as two
 * candidates); Anatomy and Physiology's m45985 references
 * `102_Organ_Systems_of_Body(Page1).jpg`, and Hugo percent-encodes the
 * parentheses in the built URL (`%28Page1%29`) so the build audit cannot
 * match the variant file to the manifest. `…-Page1` still traces to its
 * source file. */
export function stemOf(source) {
  return path.basename(source).replace(/\.[^.]+$/, '').replace(/\s+/g, '_').replace(/\(([^)]*)\)/g, '-$1');
}

/** Key every referenced image by a stem unique within the run. Two different
 * source files can share a bare stem (m66555 references both
 * Figure_B23_03_07.jpg and Figure_B23_03_07.png, two unrelated figures); such a
 * stem gets its lower-cased extension appended (`Figure_B23_03_07-jpg`,
 * `Figure_B23_03_07-png`) so both survive in the manifest and on disk. A stem
 * referenced from one file only keeps its bare form, however many modules
 * reference it. */
export function assignStems(images) {
  const sourcesByStem = new Map();
  for (const image of images) {
    const stem = stemOf(image.source);
    if (!sourcesByStem.has(stem)) sourcesByStem.set(stem, new Set());
    sourcesByStem.get(stem).add(image.source);
  }
  const seen = new Map();
  for (const image of images) {
    const bare = stemOf(image.source);
    const stem = sourcesByStem.get(bare).size > 1
      ? `${bare}-${path.extname(image.source).slice(1).toLowerCase()}`
      : bare;
    const prior = seen.get(stem);
    if (prior && prior.source !== image.source) {
      throw new Error(`two different files share the stem ${stem}: ${prior.source} and ${image.source}`);
    }
    if (!prior) seen.set(stem, image);
  }
  return seen;
}

/** Variant widths for a source of width W: ≤800 and ≤1600, never upscaled, deduped. */
export function variantWidths(sourceWidth) {
  return [...new Set(TARGET_WIDTHS.map((w) => Math.min(w, sourceWidth)))].sort((a, b) => a - b);
}

/** The height of a variant `targetWidth` wide: the source's proportion, to the nearest pixel. */
export function variantHeight({ width, height }, targetWidth) {
  return Math.max(1, Math.round((height * targetWidth) / width));
}

/**
 * One variant: sips resamples (or, at native width, just converts) to PNG;
 * cwebp encodes. Going through PNG keeps cwebp's input uniform (it does not
 * read GIF) and costs nothing at these sizes.
 *
 * Both sides are given. `--resampleWidth` alone keeps the proportion exactly,
 * so a height of 313.9 is drawn into 314 rows with a sliver of nothing above
 * and below, and the first and last rows come out darker than the picture:
 * gray lines at 243 on the white of University Physics Figure 2.8 (FishTrip,
 * 971 × 381; December 23, 2026). It shows only where the height is rounded
 * up. Files vendored before that day were not encoded again.
 */
export function encodeVariant(sourceFile, size, targetWidth, resized, out) {
  execFileSync('sips', ['--resampleHeightWidth', String(variantHeight(size, targetWidth)), String(targetWidth), '-s', 'format', 'png', sourceFile, '--out', resized], { stdio: 'ignore' });
  execFileSync('cwebp', ['-quiet', '-q', String(WEBP_QUALITY), resized, '-o', out], { stdio: 'ignore' });
}

/** Whether a decoded PAM image (`dwebp -pam`) has any pixel with alpha below
 * 255. A PAM without an alpha channel (DEPTH 3) is opaque by construction. */
export function pamHasTransparency(buffer) {
  const end = buffer.indexOf('ENDHDR\n');
  if (buffer.subarray(0, 3).toString('latin1') !== 'P7\n' || end < 0) throw new Error('not a PAM image');
  const header = buffer.subarray(0, end).toString('latin1');
  const field = (name) => Number((header.match(new RegExp(`^${name} (\\d+)$`, 'm')) || [])[1]);
  const [width, height, depth, maxval] = ['WIDTH', 'HEIGHT', 'DEPTH', 'MAXVAL'].map(field);
  if (!width || !height || !depth || maxval !== 255) throw new Error(`unsupported PAM header: ${JSON.stringify(header)}`);
  const pixels = buffer.subarray(end + 'ENDHDR\n'.length);
  if (pixels.length !== width * height * depth) throw new Error(`PAM data is ${pixels.length} bytes, expected ${width * height * depth}`);
  if (depth !== 4) return false;
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 255) return true;
  return false;
}

/** Decode a vendored WebP and report whether it has transparent pixels. */
export function webpHasTransparency(file) {
  return pamHasTransparency(execFileSync('dwebp', ['-quiet', '-pam', file, '-o', '-'], { maxBuffer: 512 * 1024 * 1024 }));
}

/** The variant the shortcode serves as `src` — the widest. */
function largestVariant(entry) {
  return [...entry.variants].sort((a, b) => a.width - b.width).at(-1);
}

function refreshTransparency(bookKey) {
  requireBinary('dwebp');
  const manifestPath = path.join(repositoryRoot, 'data/media', `${bookKey}.json`);
  if (!existsSync(manifestPath)) throw new Error(`no manifest ${path.relative(repositoryRoot, manifestPath)}`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const outDir = path.join(repositoryRoot, 'static/media', bookKey);
  let transparent = 0;
  for (const entry of Object.values(manifest.figures)) {
    // A figure a tool draws (Chemistry's periodic table, an SVG written by
    // tools/figures/periodic-table.mjs) is not a vendored WebP: its entry is
    // that tool's, and it paints its own background.
    if (entry.generated) continue;
    entry.transparent = webpHasTransparency(path.join(outDir, largestVariant(entry).file));
    if (entry.transparent) transparent += 1;
  }
  writeManifest(manifestPath, manifest);
  console.log(`✓ ${Object.keys(manifest.figures).length} figure(s), ${transparent} transparent → ${path.relative(repositoryRoot, manifestPath)}`);
}

/**
 * What is wrong with a crop entry, as a sentence, or null. `figures` is the
 * manifest's map; the rectangle must lie inside the source image the entry
 * names, and that image must be a vendored one (not a crop, not a drawing).
 */
export function cropProblem(stem, entry, figures) {
  const { from, rect } = entry.crop || {};
  const source = figures[from];
  if (!source) return `${stem}: crop.from ${JSON.stringify(from)} is not a figure of this manifest`;
  if (source.crop || source.generated || !source.source) return `${stem}: crop.from ${JSON.stringify(from)} is not a vendored source image`;
  if (!Array.isArray(rect) || rect.length !== 4 || !rect.every((n) => Number.isInteger(n) && n >= 0)) {
    return `${stem}: crop.rect is [x, y, width, height] in whole pixels of the source image`;
  }
  const [x, y, width, height] = rect;
  const [sourceWidth, sourceHeight] = [source.sourceWidth ?? source.width, source.sourceHeight ?? source.height];
  if (width < 1 || height < 1 || x + width > sourceWidth || y + height > sourceHeight) {
    return `${stem}: crop.rect ${JSON.stringify(rect)} does not lie inside ${from} (${sourceWidth}×${sourceHeight})`;
  }
  if (width > TARGET_WIDTHS.at(-1)) return `${stem}: a crop ${width}px wide is no detail of a figure — vendor the image itself`;
  return null;
}

const MARKS = ['fill', 'fillLine', 'move', 'grid', 'text', 'line', 'dot'];

/** What is wrong with an entry's `edit`, as a sentence, or null. */
export function editProblem(stem, entry) {
  const { edit } = entry;
  if (entry.crop || entry.generated || !entry.source) return `${stem}: only a vendored source image takes an edit`;
  if (typeof edit?.why !== 'string' || !edit.why.trim()) return `${stem}: edit.why says what was wrong with the source image`;
  const unknown = Object.keys(edit).filter((key) => !['why', 'pad', 'trim', 'background', 'retouch'].includes(key));
  if (unknown.length) return `${stem}: edit has no step ${JSON.stringify(unknown[0])}`;
  for (const side of ['pad', 'trim']) {
    if (edit[side] === undefined) continue;
    if (!Array.isArray(edit[side]) || edit[side].length !== 4 || !edit[side].every((n) => Number.isInteger(n) && n >= 0)) {
      return `${stem}: edit.${side} is [top, right, bottom, left] in whole pixels`;
    }
  }
  if (!edit.pad && !edit.trim && !edit.retouch?.length) return `${stem}: edit changes nothing`;
  for (const mark of edit.retouch ?? []) {
    const kinds = MARKS.filter((kind) => mark[kind] !== undefined);
    if (kinds.length !== 1) return `${stem}: a retouch mark is one of ${MARKS.join(', ')}: ${JSON.stringify(mark)}`;
    const numbers = [kinds[0] === 'text' ? mark.at : kinds[0] === 'grid' ? mark.grid?.size : mark[kinds[0]]].flat();
    const length = { fill: 4, fillLine: 4, move: 4, grid: 2, text: 2, dot: 2 }[kinds[0]];
    if (!numbers.every(Number.isFinite) || (length ? numbers.length !== length : numbers.length < 4 || numbers.length % 2)) {
      return `${stem}: retouch ${kinds[0]} has the wrong numbers: ${JSON.stringify(mark)}`;
    }
  }
  return null;
}

/** The fingerprint of an edit: the files are current while it stands. */
export function editDigest(edit) {
  return edit ? createHash('sha256').update(JSON.stringify(edit)).digest('hex') : undefined;
}

/**
 * Encode one source image at its bounded widths, through its `edit` where the
 * entry carries one. Returns the entry's fields that follow from the files;
 * a variant the entry listed before and no longer has is deleted.
 */
export function encodeFigure({ stem, sourceFile, edit, previous = [], outDir, work }) {
  const source = sipsDimensions(sourceFile);
  let input = sourceFile;
  if (edit) {
    const flat = path.join(work, `${stem}-source.png`);
    input = path.join(work, `${stem}-edited.png`);
    execFileSync('sips', ['-s', 'format', 'png', sourceFile, '--out', flat], { stdio: 'ignore' });
    execFileSync('python3', [path.join(repositoryRoot, 'tools/source/media-edit.py'), flat, input], { input: JSON.stringify(edit), stdio: ['pipe', 'ignore', 'inherit'] });
  }
  const { width, height } = edit ? sipsDimensions(input) : source;
  const variants = [];
  for (const targetWidth of variantWidths(width)) {
    const file = `${stem}-${targetWidth}.webp`;
    encodeVariant(input, { width, height }, targetWidth, path.join(work, `${stem}-${targetWidth}.png`), path.join(outDir, file));
    const dims = sipsDimensions(path.join(outDir, file));
    variants.push({ width: dims.width, height: dims.height, file });
  }
  for (const { file } of previous) {
    if (!variants.some((v) => v.file === file)) rmSync(path.join(outDir, file), { force: true });
  }
  return {
    width,
    height,
    ...(edit ? { sourceWidth: source.width, sourceHeight: source.height, edit, editSha256: editDigest(edit) } : {}),
    variants,
    transparent: webpHasTransparency(path.join(outDir, variants.at(-1).file)),
  };
}

/** Whether an entry's files are the ones its source image and its edit give. */
export function figureIsCurrent(entry, sourceSha256, outDir) {
  return Boolean(entry) && entry.sourceSha256 === sourceSha256 && entry.editSha256 === editDigest(entry.edit)
    && Array.isArray(entry.variants) && entry.variants.every((v) => existsSync(path.join(outDir, v.file)));
}

/** Make the files of every entry that carries an `edit`, or whose edit was taken away. */
function vendorEdits(bookKey) {
  const lock = loadSourceLock(repositoryRoot);
  const book = lock.books.get(bookKey);
  if (!book) throw new Error(`book ${JSON.stringify(bookKey)} is not in the source lock`);
  const bundle = lock.bundles[book.bundleKey];
  const sourceDirectory = bundleSourceDirectory(repositoryRoot, lock, book.bundleKey);
  const manifestPath = path.join(repositoryRoot, 'data/media', `${bookKey}.json`);
  if (!existsSync(manifestPath)) throw new Error(`no manifest ${path.relative(repositoryRoot, manifestPath)}`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const outDir = path.join(repositoryRoot, 'static/media', bookKey);
  const edited = Object.entries(manifest.figures).filter(([, entry]) => entry.edit || entry.editSha256);
  for (const [stem, entry] of edited) {
    const problem = entry.edit && editProblem(stem, entry);
    if (problem) throw new Error(problem);
  }
  for (const name of ['sips', 'cwebp', 'dwebp', 'python3']) requireBinary(name);
  const work = mkdtempSync(path.join(tmpdir(), 'vendor-media-'));
  let made = 0;
  try {
    for (const [stem, entry] of edited) {
      if (figureIsCurrent(entry, entry.sourceSha256, outDir)) continue;
      const blob = execFileSync('git', ['-C', sourceDirectory, 'show', `${bundle.commit}:${entry.source}`], { maxBuffer: 256 * 1024 * 1024 });
      if (createHash('sha256').update(blob).digest('hex') !== entry.sourceSha256) throw new Error(`${stem}: ${entry.source} at the pinned commit is not the image it was vendored from — re-vendor it first`);
      const sourceFile = path.join(work, path.basename(entry.source));
      writeFileSync(sourceFile, blob);
      const { source, sourceSha256, module, kind, alt, caption, scale } = entry;
      manifest.figures[stem] = {
        source, sourceSha256, module, kind,
        ...encodeFigure({ stem, sourceFile, edit: entry.edit, previous: entry.variants, outDir, work }),
        alt, caption, ...scaleFields(entry, { scale }),
      };
      made += 1;
      console.log(`  edited ${stem} (${manifest.figures[stem].width}×${manifest.figures[stem].height})`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  writeManifest(manifestPath, manifest);
  console.log(`✓ ${made} edited figure(s) made, ${edited.length - made} already current → ${path.relative(repositoryRoot, manifestPath)}`);
}

/** Cut every `crop` entry of a book's manifest out of its source image. */
function vendorCrops(bookKey) {
  const lock = loadSourceLock(repositoryRoot);
  const book = lock.books.get(bookKey);
  if (!book) throw new Error(`book ${JSON.stringify(bookKey)} is not in the source lock`);
  const bundle = lock.bundles[book.bundleKey];
  const sourceDirectory = bundleSourceDirectory(repositoryRoot, lock, book.bundleKey);
  const manifestPath = path.join(repositoryRoot, 'data/media', `${bookKey}.json`);
  if (!existsSync(manifestPath)) throw new Error(`no manifest ${path.relative(repositoryRoot, manifestPath)}`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const outDir = path.join(repositoryRoot, 'static/media', bookKey);
  const crops = Object.entries(manifest.figures).filter(([, entry]) => entry.crop);
  for (const [stem, entry] of crops) {
    const problem = cropProblem(stem, entry, manifest.figures);
    if (problem) throw new Error(problem);
  }
  requireBinary('sips');
  requireBinary('cwebp');
  requireBinary('dwebp');
  const work = mkdtempSync(path.join(tmpdir(), 'vendor-media-'));
  let cut = 0;
  let skipped = 0;
  try {
    for (const [stem, entry] of crops) {
      const source = manifest.figures[entry.crop.from];
      const [x, y, width, height] = entry.crop.rect;
      const file = `${stem}-${width}.webp`;
      const current = entry.sourceSha256 === source.sourceSha256 && entry.width === width && entry.height === height
        && entry.variants?.length === 1 && entry.variants[0].file === file && existsSync(path.join(outDir, file));
      if (current) { skipped += 1; continue; }
      const blob = execFileSync('git', ['-C', sourceDirectory, 'show', `${bundle.commit}:${source.source}`], { maxBuffer: 256 * 1024 * 1024 });
      const sourceSha256 = createHash('sha256').update(blob).digest('hex');
      if (sourceSha256 !== source.sourceSha256) throw new Error(`${stem}: ${source.source} at the pinned commit is not the image ${entry.crop.from} was vendored from — re-vendor it first`);
      const sourceFile = path.join(work, path.basename(source.source));
      writeFileSync(sourceFile, blob);
      const png = path.join(work, `${stem}.png`);
      execFileSync('sips', ['-s', 'format', 'png', sourceFile, '--out', png], { stdio: 'ignore' });
      execFileSync('cwebp', ['-quiet', '-q', String(WEBP_QUALITY), '-crop', String(x), String(y), String(width), String(height), png, '-o', path.join(outDir, file)], { stdio: 'ignore' });
      const dims = sipsDimensions(path.join(outDir, file));
      if (dims.width !== width || dims.height !== height) throw new Error(`${stem}: the crop came out ${dims.width}×${dims.height}, not ${width}×${height}`);
      manifest.figures[stem] = {
        crop: entry.crop,
        source: source.source,
        sourceSha256,
        module: source.module,
        kind: entry.kind || 'diagram',
        width,
        height,
        variants: [{ width, height, file }],
        transparent: webpHasTransparency(path.join(outDir, file)),
        alt: entry.alt || '',
        caption: entry.caption || '',
        ...scaleFields(entry, {}),
      };
      cut += 1;
      console.log(`  cut ${stem} (${width}×${height} at ${x},${y} of ${entry.crop.from})`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  writeManifest(manifestPath, manifest);
  console.log(`✓ ${cut} crop(s) cut, ${skipped} already current → ${path.relative(repositoryRoot, manifestPath)}`);
}

function requireBinary(name) {
  const found = spawnSync('which', [name], { encoding: 'utf8' });
  if (found.status !== 0) {
    throw new Error(`${name} is not installed — vendor-media encodes locally (sips + cwebp); install it (brew install webp) before vendoring`);
  }
}

function sipsDimensions(file) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  const width = Number((out.match(/pixelWidth:\s*(\d+)/) || [])[1]);
  const height = Number((out.match(/pixelHeight:\s*(\d+)/) || [])[1]);
  if (!width || !height) throw new Error(`could not read dimensions of ${file}: ${out}`);
  return { width, height };
}

export function readManifest(manifestPath, { book, bundle, commit }) {
  if (existsSync(manifestPath)) return JSON.parse(readFileSync(manifestPath, 'utf8'));
  return { schemaVersion: 1, book, bundle, commit, figures: {} };
}

export function writeManifest(manifestPath, manifest) {
  const ordered = {
    ...manifest,
    figures: Object.fromEntries(Object.keys(manifest.figures).sort().map((k) => [k, manifest.figures[k]])),
  };
  mkdirSync(path.dirname(manifestPath), { recursive: true });
  writeFileSync(manifestPath, `${JSON.stringify(ordered, null, 2)}\n`);
}

function main(argv) {
  const options = parseArgs(argv);
  if (options.refreshTransparency) {
    refreshTransparency(options.book);
    return;
  }
  if (options.crops) {
    vendorCrops(options.book);
    return;
  }
  if (options.edits) {
    vendorEdits(options.book);
    return;
  }
  const lock = loadSourceLock(repositoryRoot);
  const book = lock.books.get(options.book);
  if (!book) throw new Error(`book ${JSON.stringify(options.book)} is not in the source lock`);
  const bundle = lock.bundles[book.bundleKey];
  const sourceDirectory = bundleSourceDirectory(repositoryRoot, lock, book.bundleKey);
  const collectionPath = path.join(sourceDirectory, book.collectionPath);
  if (!existsSync(collectionPath)) throw new Error(`${book.collectionPath} is not checked out — run npm run source:fetch -- --bundle ${book.bundleKey}`);
  const collection = parseCollectionXml(readFileSync(collectionPath, 'utf8'));

  const moduleIds = [...options.modules];
  for (const chapterNumber of options.chapters) {
    const chapter = collection.chapters[chapterNumber - 1];
    if (!chapter) throw new Error(`${options.book} has no upstream chapter ${chapterNumber}`);
    moduleIds.push(...chapter.moduleIds);
  }

  const images = [];
  for (const moduleId of [...new Set(moduleIds)]) {
    const modulePath = path.join(sourceDirectory, 'modules', moduleId, 'index.cnxml');
    if (!existsSync(modulePath)) throw new Error(`modules/${moduleId}/index.cnxml is not checked out`);
    images.push(...extractModuleImages(moduleId, readFileSync(modulePath, 'utf8')));
  }

  const manifestPath = path.join(repositoryRoot, 'data/media', `${options.book}.json`);
  const manifest = readManifest(manifestPath, { book: options.book, bundle: book.bundleKey, commit: bundle.commit });
  const outDir = path.join(repositoryRoot, 'static/media', options.book);
  const seen = assignStems(images);
  console.log(`${seen.size} image(s) referenced by ${new Set(images.map((i) => i.module)).size} module(s)`);
  if (options.dryRun) {
    for (const [stem, image] of seen) console.log(`  ${stem}  ←  ${image.source}  (${image.module})`);
    return;
  }

  requireBinary('sips');
  requireBinary('cwebp');
  requireBinary('dwebp');
  mkdirSync(outDir, { recursive: true });
  const work = mkdtempSync(path.join(tmpdir(), 'vendor-media-'));
  let vendored = 0;
  let skipped = 0;
  try {
    for (const [stem, image] of seen) {
      const blob = execFileSync('git', ['-C', sourceDirectory, 'show', `${bundle.commit}:${image.source}`], { maxBuffer: 256 * 1024 * 1024 });
      const sourceSha256 = createHash('sha256').update(blob).digest('hex');
      const existing = manifest.figures[stem];
      const problem = existing?.edit && editProblem(stem, existing);
      if (problem) throw new Error(problem);
      if (existing?.edit && existing.sourceSha256 !== sourceSha256) throw new Error(`${stem}: the source image changed under its edit — look at the new one, then redo the edit or drop it`);
      if (figureIsCurrent(existing, sourceSha256, outDir)) {
        if (typeof existing.transparent !== 'boolean') existing.transparent = webpHasTransparency(path.join(outDir, largestVariant(existing).file));
        delete existing.scale;
        Object.assign(existing, scaleFields(existing, image));
        skipped += 1;
        continue;
      }
      const sourceFile = path.join(work, path.basename(image.source));
      writeFileSync(sourceFile, blob);
      const made = encodeFigure({ stem, sourceFile, edit: existing?.edit, previous: existing?.variants, outDir, work });
      manifest.figures[stem] = {
        source: image.source,
        sourceSha256,
        module: image.module,
        kind: kindOf(image.source),
        ...made,
        alt: image.alt,
        caption: image.caption,
        ...scaleFields(existing, image),
      };
      vendored += 1;
      console.log(`  vendored ${stem} (${made.width}×${made.height} → ${made.variants.map((v) => v.width).join('/')})`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  writeManifest(manifestPath, manifest);
  console.log(`✓ ${vendored} vendored, ${skipped} already current → ${path.relative(repositoryRoot, manifestPath)}`);
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`vendor-media: ${error.message}`);
    process.exit(1);
  }
}
