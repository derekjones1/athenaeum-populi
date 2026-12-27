/**
 * The name a source image goes by on the site: its manifest key, its on-disk
 * file prefix, and what a page's `src` prints after the book. The vendor
 * (tools/source/vendor-media.mjs) writes files by it, and the source gates
 * (tools/lib/keyed-units.mjs) name an answer's drawings by it, so a page that
 * shows the image is read as showing it.
 */
import path from 'node:path';

/** Drops the extension, folds whitespace to `_`, and folds a parenthesised
 * suffix to a hyphen: m66400 references `media/Figure 28.48ab.png.jpg`, and a
 * space in the stem would split the `srcset` entry (`Figure
 * 28.48ab.png-800.webp 800w` reads as two candidates); Anatomy and
 * Physiology's m45985 references `102_Organ_Systems_of_Body(Page1).jpg`, and
 * Hugo percent-encodes the parentheses in the built URL (`%28Page1%29`) so
 * the build audit cannot match the variant file to the manifest. `…-Page1`
 * still traces to its source file. */
export function stemOf(source) {
  return path.basename(source).replace(/\.[^.]+$/, '').replace(/\s+/g, '_').replace(/\(([^)]*)\)/g, '-$1');
}
