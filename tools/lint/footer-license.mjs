/**
 * A page's attribution footer names its own book's license.
 *
 * data/openstax/source-lock.json gives, for every pinned bundle, the license
 * its source is published under and that license's address. The footer rule
 * in lints.mjs asked only for SOME `creativecommons.org/licenses/` link, so
 * the Physics specimen said "CC BY 4.0" for a CC BY-NC-SA 4.0 book and
 * passed every lint (December 23, 2026). Here the first license the
 * attribution links — "licensed under [CC BY-NC-SA 4.0](…)" — must be the
 * lock's, by name and by address, on every page of every pinned book: a
 * section, a chapter landing, a Knowledge Check, a Chapter Review, an
 * appendix. A footer with no license link at all is the older rule's to
 * report ("not an attribution footer").
 *
 * Measured December 23, 2026 on the whole of content/ before it was turned
 * on: 0 hits in 1,266 footers (two Precalculus
 * footers wrap the link's text over a line, which is read as one space).
 */
import { readFileSync } from 'node:fs';
import { bookKeyOf } from '../lib/content.mjs';

const LOCK = new URL('../../data/openstax/source-lock.json', import.meta.url);

/** "CC-BY-NC-SA-4.0" (SPDX) as a footer prints it: "CC BY-NC-SA 4.0". */
export const printedLicense = (spdx) => String(spdx).replace(/^CC-/, 'CC ').replace(/-(\d+(?:\.\d+)*)$/, ' $1');

/** Every pinned book's license: Map "shelf/book" → `{ name, url }`. */
export function licensesOf(lock) {
  const out = new Map();
  for (const bundle of Object.values(lock.bundles)) {
    for (const book of Object.values(bundle.books)) {
      out.set(book.contentPath.replace(/^content\//, ''), { name: printedLicense(bundle.license.spdx), url: bundle.license.url });
    }
  }
  return out;
}

let pinned = null;
const pinnedLicenses = () => (pinned ??= licensesOf(JSON.parse(readFileSync(LOCK, 'utf8'))));

/** `(text, filename) → [{ index, message }]`; `licenses` lets a test give another lock. */
export function footerLicense(text, filename = '', licenses = pinnedLicenses()) {
  const license = licenses.get(bookKeyOf(filename));
  const footer = [...String(text).matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1);
  if (!license || !footer) return [];
  const link = /\[([^\]]*)\]\((https?:\/\/creativecommons\.org\/licenses\/[^)\s]*)\)/.exec(footer[1]);
  if (!link) return [];
  const name = link[1].replace(/\s+/g, ' ').trim();
  if (name === license.name && link[2] === license.url) return [];
  return [{
    index: footer.index + '<small>'.length + link.index,
    message: `the attribution footer gives the license as [${name}](${link[2]}), and this page's book is licensed under [${license.name}](${license.url}) (data/openstax/source-lock.json)`,
  }];
}
