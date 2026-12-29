/** Production artifact guardrails, including Cloudflare's 20,000-file cap. */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';
import { parseCliArgs } from '../lib/cli.mjs';
import { loadMediaManifests, walkFiles } from '../lib/content.mjs';
import { htmlAttribute, hasFileBackedCssImage, MAIN_CONTENT_RE, openTagRe, openTagSource } from '../lib/html.mjs';
import { NOT_STROKE, ZERO_WIDTH, nameSpans, symbolIndex, unnamedTest } from '../../assets/js/lib/shared/symbol-names.mjs';

let cli;
try {
  cli = parseCliArgs(process.argv.slice(2), { valueFlags: ['data-dir'], positional: { max: 2, name: 'build root' } });
} catch (error) {
  console.error(`audit-build: ${error.message}`);
  console.error('usage: node tools/build/audit-build.mjs [public-root] [media-data-dir | --data-dir <dir>]');
  process.exit(2);
}
const root = cli.positional[0] ?? 'public';
// The media manifest directory: `--data-dir <dir>` or a bare second
// positional argument, so audit-build.test.mjs can point this at a fixture
// manifest without touching the repository's real data/media. Every
// manifest's every variant file is the sole allowlisted exception to the
// "no file-backed images" rule below, and only inside its own
// <figure class="ap-mediafigure">. A malformed manifest allowlists nothing
// for that book — the mediafigure shortcode itself refuses to build against
// one, so that can only ever be a hand-corrupted fixture.
const mediaDataDir = cli.flag('data-dir') ?? cli.positional[1] ?? 'data/media';
const mediaManifests = loadMediaManifests(mediaDataDir);
// "media/<book>/<file>" for every vendored variant across every manifest —
// the ONLY file-backed image paths this audit allows anywhere in the build.
const mediaVariantFiles = new Set();
for (const [book, manifest] of mediaManifests) {
  for (const entry of Object.values(manifest.figures || {})) {
    for (const variant of entry.variants || []) {
      mediaVariantFiles.add(join('media', book, variant.file).split(sep).join('/'));
    }
  }
}
// Cloudflare Pages/Workers static assets: 20,000 files on the Free plan,
// 100,000 on Paid (Wrangler >= 4.34.0; CI pins 4.112.0, so the tooling
// qualifies either way). The repository cannot know which plan the account
// holds, so the budget is the FREE-plan provider limit — the one that cannot
// be wrong by being too generous. The artifact ships 673 files and grows at
// roughly 2.1 per page, so the cap is ~9,200 pages away; this gate is a
// tripwire against a generator that starts emitting per-page assets, not a
// number the corpus is approaching.
const maxFiles = 20_000;
const filesWarnAt = 0.9;
// Size/DOM ratchets. These are regression budgets, not aspirations: each sits
// above the value measured on the completed three-book corpus
// (275 documents, 132.1 MiB total HTML, 1.21 MiB largest page, 30,802 tags on
// the largest lesson, 35.6% sidebar share, 191.9 KiB mean outside
// main#content). If a change trips one, either the change reintroduced a
// duplication bug or the corpus legitimately grew — raise the budget
// consciously in this file, with the new measurement.
//
// The total is budgeted against the PROJECTED corpus rather than today's,
// because Precalculus is scaffolded and will roughly double the page count:
// 62 more sections (73 - 11), and their sidebars grow with the book's own nav
// (aside bytes fit 16001 + 2306 x navEntries within 2% across the three
// finished books, so a complete Precalculus sidebar lands near 207 KiB rather
// than today's 67 KiB). That projects 337 documents / ~182 MiB — which the
// previous 150 MiB budget would have breached at about +23 pages, mid-book,
// on an ordinary authoring commit. The 220 MiB budget set then kept ~21%
// headroom over that finished corpus.
//
// Re-projected 2026-08-31 for Biology 2e, which was about to breach 220 on
// an ordinary chapter commit (75 of 208 sections: 438 documents, 215.1 MiB;
// the 94 biology pages carry a 239.1 KiB mean <aside> — 22.0 of their
// 27.8 MiB — growing ~1.18 KiB per new section link on EVERY biology page,
// with a 64.2 KiB mean outside the aside). That projected ~335 MiB at book
// completion and the cap went to 400.
//
// Re-based September 1, 2026, after sidebar.html stopped rendering the book
// tree twice (one list now serves the phone drawer and the desktop sidebar).
// Measured on the same 464-document corpus (23 biology chapters, 96
// sections): 185.1 MiB total, down from 271.0; the 121 biology pages carry a
// 159.4 KiB mean <aside> (was 299.5) and a 223.9 KiB mean page; the 333 math
// pages a 109.9 KiB aside (was ~182 on Prealgebra). A biology aside now grows
// ~0.63 KiB per new section link, so at completion (256 biology pages, aside
// ~170 KiB, page ~235 KiB) biology holds ~59 MiB; math is finished at
// 158.4 MiB; the biology knowledge-check pages — budgeted at ~47 here,
// settled at 8 (one per unit) on September 3, 2026 — add ~14 MiB at 47 —
// ~231 MiB projected. 280 MiB keeps ~21% headroom over that. The duplication
// gates below (absolute bytes outside main#content) still catch a
// doubled-chrome regression long before this total does.
//
// Re-projected September 1, 2026 at 32 biology chapters (516 documents,
// 206.5 MiB of HTML; NOT the all-files figure the summary line prints, which
// also counts ~59 MiB of vendored WebP). The "~0.63 KiB per link" above was
// wrong: it divided the aside by the DOUBLED link count. Measured growth is
// ~1.12 KiB per book link (159.4 KiB at 119 links -> 217.5 KiB at 171), so a
// biology page is 283.3 KiB mean (aside 217.5) today and, at completion (255
// book links + ~47 knowledge-check links (now 8, one per unit — the
// projection stands, with more headroom), which the math books show DO enter
// the tree), ~430 KiB mean (aside ~364) across ~304 biology pages: ~128 MiB
// of biology + 158.4 MiB math = ~286 MiB projected. 350 MiB keeps ~22%
// headroom over that. The sidebar itself — ~1.1 KiB of markup per link on
// every page of the book — is the thing to shrink if this trips again.
// Measured at completion (September 3, 2026; 47 biology chapters, 600 HTML
// documents): 254.3 MiB of HTML, under the projection; the cap stayed at 350.
//
// Tripped October 31, 2026 on the Anatomy and Physiology chapter 24 commit,
// as the book's scan had predicted (docs/history/anatomy-physiology.md): 940 HTML
// documents, 353.5 MiB. The book's 173 pages (144 sections, 24 landings, 4
// knowledge checks, cover) hold 51 MiB, ~301 KiB mean. Remaining: 28
// sections, 4 landings, 2 knowledge checks (~34 documents), each adding
// ~1.1 KiB of sidebar to every page of the book (~37 KiB per page at
// completion) — ~207 pages × ~340 KiB ≈ 69 MiB for the finished book, so
// ~372 MiB projected at corpus completion. 450 MiB keeps ~21% headroom over
// that, the margin the earlier ratchets kept. The sidebar is still the lever
// if a later book trips this again.
//
// Raised November 2, 2026, deliberately and with a measurement, on the
// Anatomy and Physiology chapter 27 commit (Derek: "up the cap now so we
// have room to grow"): 962 HTML documents, 364.6 MiB of HTML (388 KiB mean;
// the 195 Anatomy and Physiology documents hold 60.9 MiB, 320 KiB mean).
// Chapter 28 and the Unit 6 knowledge check add ~9 documents and ~9 sidebar
// links per book page, ~5 MiB, so ~370 MiB at corpus completion — the ~372
// projected above. 600 MiB leaves ~230 MiB over that: room for one more
// book the size of Anatomy and Physiology (~70 MiB finished, sidebar
// included) with the ~21% margin the earlier ratchets kept still intact
// after it. The sidebar remains the lever if growth outruns this.
//
// Tripped December 28, 2026 on the Physics 1 Chapter 9 commit: 1,366 HTML
// documents, 602.4 MiB. Since the last raise the corpus gained Chemistry
// (157 documents, 67.6 MiB), the three Calculus volumes (160 documents,
// 135.2 MiB; 753 to 1,027 KiB mean, the heaviest pages of the site), and
// nine of Physics 1's seventeen chapters (78 documents, 28.0 MiB, 368 KiB
// mean). Physics 1 finished is ~140 documents at ~450 KiB with its full
// sidebar, ~63 MiB, so ~35 MiB more; Physics 2 and Physics 3, pinned next,
// are each about that size: ~760 MiB projected when the three volumes are
// done. 900 MiB keeps ~18% headroom over that. This is a regression ratchet
// and not a provider limit (the free plan caps files, 20,000, and a file's
// size, 25 MiB: both are checked below and neither is near). The sidebar,
// repeated on every page of a book, is still the lever. Derek confirmed 900
// the same day.
const maxTotalHtmlBytes = 900 * 1024 * 1024;
// The per-page budgets, raised December 14, 2026, deliberately and with a
// measurement, on the Calculus Volume 1 chapter 4 commit (Derek chose the
// raise over trimming the page): Section 4.6, Limits at Infinity and
// Asymptotes, the book's longest section (11,000 words of source, 36
// figures, 1,325 math expressions), is 1.66 MiB and 45,359 elements against
// the 1.5 MiB and 35,000 set before; the next largest page of the corpus is
// 1.42 MiB (Chemistry 13.2). 2.0 MiB and 55,000 keep ~20% over that page. A
// page that trips these is a section to measure, not a number to move again
// without one.
// Raised again December 23, 2026, with a measurement, on the Calculus Volume
// 3 chapter 6 commit: Section 6.6, Surface Integrals, the book's longest
// section (37 figures, 1,092 math expressions, which are 1.90 MiB of the
// page), is 2.02 MiB and 55,073 elements; the next largest page of the
// corpus is 1.72 MiB (Calculus Volume 3, 5.7). The figures hold 52 KiB of
// the page, so there is nothing to trim but mathematics. 2.5 MiB and 66,000
// keep ~20% over that page.
const maxPageBytes = 2.5 * 1024 * 1024;
const maxPageElements = 66_000;
// Duplicated non-content markup, as an ABSOLUTE mean per page.
//
// `maxSidebarShare` below is kept — it is cheap and it matches the historical
// bug it was written for, a sidebar whose CONTENTS were emitted twice inside
// the one <aside> — but it is not the duplication gate, for two measured
// reasons. It is a RATIO, so duplication outside the first <aside> improves
// it: a sidebar emitted twice as sibling <aside> elements moves the score
// from 35.6% to 26.3%, and the same nav duplicated into a sibling <nav> moves
// it to 26.3% too, both of them 47 MiB regressions that score BETTER than the
// baseline. And `document.match(/<aside…/)` is non-global, so it only ever
// sees the first one.
//
// Bytes outside main#content have neither weakness: the metric is absolute,
// so it cannot be diluted by growth, and it counts every byte of chrome
// wherever it sits. All three duplication shapes take it from 191.9 KiB to
// ~368 KiB. 240 KiB was set at ~25% over a 192 KiB mean, when only the math
// books existed and a complete Precalculus projected to ~208 KiB.
//
// Re-based September 1, 2026, twice in one day. Biology's 23rd chapter first
// took the mean to 243.9 KiB, because a biology page's aside listed the WHOLE
// book tree (23 landings + 96 sections = 238 links) twice — the phone drawer
// list and the desktop list — at ~1.26 KiB per link per copy: 323 KiB of
// chrome (aside 299.5) against 219.5 KiB on every other page. The cap went to
// 320 for a few hours. Then layouts/_partials/sidebar.html was changed to
// render ONE list for every width (the drawer's, with its drawer-only rows
// hx:md:hidden and its two wrapper rows flattened by custom.css from md up),
// and the same corpus measured 144.9 KiB mean chrome: biology pages 182.8
// (aside 159.4), math pages 134.8, ~0.63 KiB per book link. The finished book
// (255 links) puts a biology page near 194 KiB and the corpus mean, with the
// eventual biology knowledge-check pages (budgeted at 47; 8 are planned),
// near 161 KiB. 200 KiB is ~24%
// over that projection, while the regression this gate exists for — the tree
// emitted twice again — lands the mean near 266 KiB today and higher as the
// book grows. Re-measure and raise deliberately, never by rounding up in
// advance.
//
// Re-based September 1, 2026 at 32 biology chapters, with the corrected
// growth rate (~1.12 KiB per book link, see maxTotalHtmlBytes): corpus mean
// chrome 168.3 KiB (biology pages 241.1, aside 217.5 at 171 links; math pages
// 131.6, aside 107.0). At completion (~302 links) a biology page carries
// ~388 KiB of chrome and the corpus mean lands near 252 KiB, so 200 would
// have tripped mid-unit-7 on an ordinary chapter commit. 300 KiB is ~19%
// over that projection. The doubled-tree regression signature is ~312 KiB
// on today's corpus (168 + a second copy of every aside) and ~480 at
// completion, so the gate still catches it — with less margin today than
// before, which is why audit-build.test.mjs sizes its fixture aside like a
// real one (~220 KiB). Sidebar SHARE projects to ~50% at completion (35%
// today), so it moves to 0.55; it is not the duplication gate (see above).
const maxSidebarShare = 0.55;
const maxMeanChromeBytes = 300 * 1024;
if (!existsSync(root)) throw new Error(`Built site not found: ${root} (run npm run build first)`);
const built = walkFiles(root);
const bytes = built.reduce((sum, file) => sum + statSync(file).size, 0);
const htmlFiles = built.filter((file) => file.endsWith('.html'));
const htmlDocuments = htmlFiles.map((file) => readFileSync(file, 'utf8'));
// Every built file is read ONCE and tested where it sits. This tool used to
// hold the HTML three times over and then join each set into one string —
// six copies of a 395 MB site — and ran out of heap at Node's default limit
// when Chemistry chapter 3 landed (November 11, 2026). The site is a fifth
// of the way through one book: nothing here may grow with a multiple of it.
const htmlText = new Map(htmlFiles.map((file, index) => [file, htmlDocuments[index]]));
const runtimeFiles = built.filter((file) => /\.(?:html|css|m?js)$/i.test(file));
const runtimeSources = runtimeFiles.map((file) => ({ file, text: htmlText.get(file) ?? readFileSync(file, 'utf8') }));
// Pagefind internally constructs fragment URLs against example.com before
// replacing the origin. That string is library implementation, not site
// configuration; placeholder checks still cover every first-party asset.
const firstParty = ({ file }) => !file.startsWith(join(root, 'pagefind') + '/');
const forbidden = [
  ['FlexSearch', /flexsearch/i, runtimeSources],
  ['placeholder production URL', /https:\/\/example\.com/i, runtimeSources.filter(firstParty)],
];
const problems = forbidden.filter(([, pattern, sources]) => sources.some(({ text }) => pattern.test(text))).map(([label]) => label);

// Inspect authored page output inside main#content. Hextra's pinned light/dark
// navbar logos live outside this element and remain ordinary theme chrome.

const siteOrigin = 'https://athenaeumpopuli.org';
const knownCdnHosts = [
  'ajax.googleapis.com',
  'cdn.jsdelivr.net',
  'cdn.skypack.dev',
  'cdn.tailwindcss.com',
  'cdnjs.cloudflare.com',
  'code.jquery.com',
  'deno.land',
  'esm.run',
  'esm.sh',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'ga.jspm.io',
  'jspm.dev',
  'jsr.io',
  'kit.fontawesome.com',
  'maxcdn.bootstrapcdn.com',
  'stackpath.bootstrapcdn.com',
  'static.cloudflareinsights.com',
  'unpkg.com',
  'use.typekit.net',
];

function parsedRemoteUrl(raw) {
  const value = raw.trim().replace(/^(['"])([\s\S]*)\1$/, '$2').replace(/\\\//g, '/');
  try {
    const url = new URL(value, siteOrigin);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.origin !== siteOrigin
      ? url
      : null;
  } catch {
    return null;
  }
}

function isKnownCdn(url) {
  const host = url.hostname.toLowerCase();
  return host.startsWith('cdn.')
    || host.startsWith('cdnjs.')
    || host.endsWith('.cloudfront.net')
    || host.endsWith('.azureedge.net')
    || host.endsWith('.akamaized.net')
    || knownCdnHosts.some((known) => host === known || host.endsWith(`.${known}`));
}

function decodeJavaScriptEscapes(value) {
  return value
    .replace(/\\x([\da-f]{2})/gi, (_match, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/\\u\{([\da-f]+)\}/gi, (_match, hex) => {
      try { return String.fromCodePoint(Number.parseInt(hex, 16)); } catch { return _match; }
    })
    .replace(/\\u([\da-f]{4})/gi, (_match, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/\\\r?\n/g, '')
    .replace(/\\([\\/'"`])/g, '$1');
}

/**
 * Minimal lexical pass for dependency auditing. It ignores comments and keeps
 * template literals as one string token, so documentation embedded in a
 * library error message (for example, “import https://…”) is not mistaken for
 * executable module syntax.
 */
function javascriptTokens(source) {
  const tokens = [];
  let index = 0;
  const readQuoted = (quote) => {
    let raw = '';
    index += 1;
    while (index < source.length) {
      const char = source[index++];
      if (char === quote) break;
      if (char === '\\' && index < source.length) {
        raw += char + source[index++];
      } else {
        raw += char;
      }
    }
    tokens.push({ type: 'string', value: decodeJavaScriptEscapes(raw) });
  };
  const canStartRegex = () => {
    const previous = tokens.at(-1);
    if (!previous) return true;
    if (previous.type === 'punctuation') return /[([{=,:;!?&|~+\-*%^<>]/.test(previous.value);
    return previous.type === 'identifier'
      && /^(?:return|throw|case|delete|void|typeof|instanceof|in|of|yield|await)$/.test(previous.value);
  };
  const readRegex = () => {
    index += 1;
    let inClass = false;
    while (index < source.length) {
      const char = source[index++];
      if (char === '\\') {
        index += 1;
      } else if (char === '[') {
        inClass = true;
      } else if (char === ']') {
        inClass = false;
      } else if (char === '/' && !inClass) {
        while (/[A-Za-z]/.test(source[index] || '')) index += 1;
        break;
      }
    }
    tokens.push({ type: 'regex', value: '' });
  };
  let scanCode;
  const readTemplate = () => {
    index += 1;
    let raw = '';
    const emit = () => {
      if (raw) tokens.push({ type: 'string', value: decodeJavaScriptEscapes(raw) });
      raw = '';
    };
    while (index < source.length) {
      const char = source[index++];
      if (char === '\\' && index < source.length) {
        raw += char + source[index++];
      } else if (char === '`') {
        emit();
        return;
      } else if (char === '$' && source[index] === '{') {
        emit();
        index += 1;
        scanCode(true);
      } else {
        raw += char;
      }
    }
    emit();
  };
  scanCode = (stopAtTemplateBrace = false) => {
    let braceDepth = 0;
    while (index < source.length) {
      if (/\s/.test(source[index])) { index += 1; continue; }
      if (source.slice(index, index + 2) === '//') {
        const end = source.indexOf('\n', index + 2);
        index = end === -1 ? source.length : end + 1;
        continue;
      }
      if (source.slice(index, index + 2) === '/*') {
        const end = source.indexOf('*/', index + 2);
        index = end === -1 ? source.length : end + 2;
        continue;
      }
      if (source[index] === '}' && stopAtTemplateBrace) {
        if (braceDepth === 0) {
          index += 1;
          return;
        }
        braceDepth -= 1;
        tokens.push({ type: 'punctuation', value: source[index++] });
        continue;
      }
      if (source[index] === '{' && stopAtTemplateBrace) {
        braceDepth += 1;
        tokens.push({ type: 'punctuation', value: source[index++] });
        continue;
      }
      const quote = source[index];
      if (quote === '"' || quote === "'") {
        readQuoted(quote);
        continue;
      }
      if (quote === '`') {
        readTemplate();
        continue;
      }
      if (quote === '/' && canStartRegex()) {
        readRegex();
        continue;
      }
      const identifier = /^[A-Za-z_$][\w$]*/.exec(source.slice(index));
      if (identifier) {
        tokens.push({ type: 'identifier', value: identifier[0] });
        index += identifier[0].length;
        continue;
      }
      tokens.push({ type: 'punctuation', value: source[index++] });
    }
  };
  scanCode();
  return tokens;
}

function hasJavaScriptRemoteDependency(source) {
  const tokens = javascriptTokens(source);
  for (const token of tokens) {
    if (token.type !== 'string') continue;
    const url = parsedRemoteUrl(token.value);
    if (url && isKnownCdn(url)) return true;
  }
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.type !== 'identifier' || (token.value !== 'import' && token.value !== 'from')) continue;
    let next = index + 1;
    if (token.value === 'import' && tokens[next]?.value === '(') next += 1;
    if (tokens[next]?.type === 'string' && parsedRemoteUrl(tokens[next].value)) return true;
  }
  return false;
}

const hasRemoteCss = (source) => {
  const normalized = source.replace(/\\\//g, '/');
  return /(?:@import\s+(?:url\(\s*)?|url\(\s*)["']?\s*(?:https?:)?\/\//i.test(normalized);
};

function hasRemoteHtmlDependency(document) {
  for (const match of document.matchAll(new RegExp(openTagSource('([A-Za-z][\\w:-]*)'), 'g'))) {
    const tag = match[0];
    const name = match[1].toLowerCase();
    let targets = [];
    if (name === 'script' || name === 'iframe' || name === 'embed' || name === 'audio') {
      targets = [htmlAttribute(tag, 'src')];
    } else if (name === 'object') {
      targets = [htmlAttribute(tag, 'data')];
    } else if (name === 'video') {
      targets = [htmlAttribute(tag, 'src'), htmlAttribute(tag, 'poster')];
    } else if (name === 'img' || name === 'source') {
      targets = [htmlAttribute(tag, 'src')];
      const srcset = htmlAttribute(tag, 'srcset');
      if (srcset) targets.push(...srcset.split(',').map((candidate) => candidate.trim().split(/\s+/, 1)[0]));
    } else if (name === 'link') {
      const rel = htmlAttribute(tag, 'rel').toLowerCase().split(/\s+/);
      if (rel.some((value) => [
        'stylesheet',
        'modulepreload',
        'preload',
        'prefetch',
        'preconnect',
        'dns-prefetch',
        'icon',
        'manifest',
      ].includes(value))) {
        targets = [htmlAttribute(tag, 'href')];
      }
    }
    if (targets.some((target) => target && parsedRemoteUrl(target))) return true;
    if (hasRemoteCss(htmlAttribute(tag, 'style'))) return true;
  }
  for (const match of document.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (hasRemoteCss(match[1])) return true;
  }
  for (const match of document.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = htmlAttribute(`<script ${match[1]}>`, 'type').toLowerCase();
    if (type === 'application/ld+json') continue;
    if (hasJavaScriptRemoteDependency(match[2])) return true;
  }
  return false;
}

const emittedJavaScript = runtimeSources.filter(({ file }) => /\.m?js$/i.test(file));
const emittedCss = runtimeSources.filter(({ file }) => /\.css$/i.test(file));
if (
  emittedJavaScript.some(({ text }) => hasJavaScriptRemoteDependency(text))
  || emittedCss.some(({ text }) => hasRemoteCss(text))
  || htmlDocuments.some(hasRemoteHtmlDependency)
) {
  problems.push('CDN dependency');
}

function mainContent(document) {
  const opening = MAIN_CONTENT_RE.exec(document);
  if (!opening) return '';
  const start = opening.index + opening[0].length;
  const end = document.indexOf('</main>', start);
  return end === -1 ? '' : document.slice(start, end);
}
function sameSiteRedirect(document) {
  let canonical = '';
  let refresh = '';
  for (const match of document.matchAll(openTagRe('(?:link|meta)'))) {
    const tag = match[0];
    if (/^<link\b/i.test(tag) && htmlAttribute(tag, 'rel').toLowerCase().split(/\s+/).includes('canonical')) {
      canonical = htmlAttribute(tag, 'href');
    } else if (htmlAttribute(tag, 'http-equiv').toLowerCase() === 'refresh') {
      refresh = htmlAttribute(tag, 'content').match(/^\s*0\s*;\s*url\s*=\s*(.+?)\s*$/i)?.[1] || '';
    }
  }
  if (!canonical || !refresh) return false;
  try {
    const canonicalUrl = new URL(canonical, 'https://athenaeumpopuli.org');
    const refreshUrl = new URL(refresh, 'https://athenaeumpopuli.org');
    return canonicalUrl.origin === 'https://athenaeumpopuli.org'
      && refreshUrl.origin === canonicalUrl.origin
      && refreshUrl.pathname === canonicalUrl.pathname
      && refreshUrl.search === canonicalUrl.search
      && refreshUrl.hash === canonicalUrl.hash;
  } catch {
    return false;
  }
}
function katexCssHref(document) {
  for (const match of document.matchAll(openTagRe('link'))) {
    const rel = htmlAttribute(match[0], 'rel').toLowerCase().split(/\s+/);
    const href = htmlAttribute(match[0], 'href');
    if (rel.includes('stylesheet') && /\/katex\/katex(?:\.min)?\.css(?:[?#]|$)/i.test(href)) return href;
  }
  return '';
}
const mathDocuments = htmlDocuments.filter((document) => /\bkatex-(?:mathml|html)\b/.test(document));
if (mathDocuments.some((document) => !katexCssHref(document))) {
  problems.push('KaTeX stylesheet link missing on a rendered math page');
}
if (mathDocuments.some((document) => {
  const href = katexCssHref(document);
  if (!href || /^(?:[a-z]+:)?\/\//i.test(href)) return false;
  const relativePath = href.split(/[?#]/, 1)[0].replace(/^\/+/, '');
  return !existsSync(join(root, relativePath));
})) {
  problems.push('KaTeX stylesheet link does not resolve to a built file');
}
// KaTeX loads fonts with font-display:swap, and Safari repaints the swapped
// glyphs without re-running layout on KaTeX's absolutely-positioned vlists,
// leaving e.g. a \begin{cases} brace where fallback-font metrics put it until
// a zoom or resize forces a reflow. Every rendered math page must therefore
// preload the faces the corpus uses so first layout sees real metrics — and
// each preload must carry `crossorigin`, or the CORS-mode font fetch cannot
// reuse it and the browser downloads the file twice.
const KATEX_PRELOAD_FACES = [
  'KaTeX_Main-Regular', 'KaTeX_Main-Bold', 'KaTeX_Math-Italic', 'KaTeX_AMS-Regular',
  'KaTeX_Size1-Regular', 'KaTeX_Size2-Regular', 'KaTeX_Size3-Regular', 'KaTeX_Size4-Regular',
];
function fontPreloads(document) {
  const preloads = [];
  for (const match of document.matchAll(openTagRe('link'))) {
    const rel = htmlAttribute(match[0], 'rel').toLowerCase().split(/\s+/);
    if (!rel.includes('preload') || htmlAttribute(match[0], 'as').toLowerCase() !== 'font') continue;
    preloads.push({ href: htmlAttribute(match[0], 'href'), crossorigin: /(?:^|\s)crossorigin\b/i.test(match[0]) });
  }
  return preloads;
}
for (const document of mathDocuments) {
  const preloads = fontPreloads(document);
  if (KATEX_PRELOAD_FACES.some((face) => !preloads.some(({ href }) => href.endsWith(`/${face}.woff2`)))) {
    problems.push('KaTeX font preload links missing on a rendered math page');
    break;
  }
}
// The same two rules hold for every font preload on any page, not only
// KaTeX's: the body face is preloaded from every page head.
if (htmlDocuments.some((document) => fontPreloads(document).some(({ crossorigin }) => !crossorigin))) {
  problems.push('font preload without crossorigin (font fetch cannot reuse it)');
}
if (htmlDocuments.some((document) => fontPreloads(document).some(({ href }) => {
  if (!href || /^(?:[a-z]+:)?\/\//i.test(href)) return false;
  return !existsSync(join(root, href.split(/[?#]/, 1)[0].replace(/^\/+/, '')));
}))) {
  problems.push('font preload does not resolve to a built file');
}
// The upright body face ("AP Body" in assets/css/custom.css) sets nearly every
// word, and the page head preloads it so the first layout already has its
// metrics. The file name carries a version, so read the one the site
// stylesheet names and require that same file in every page that links the
// stylesheet: a renamed font with a stale preload downloads twice.
// A build that emits the site stylesheet must name the face in it: a
// renamed family, or a `src` this reader cannot parse, is reported rather than
// read as "nothing to check". The `src` may lead with `local(…)`.
const siteStylesheets = emittedCss
  .filter(({ file }) => relative(root, file).split(sep).join('/').startsWith('css/compiled/'));
const siteStylesheet = siteStylesheets.map(({ text }) => text).join('\n');
const bodyFaceUrl = [...siteStylesheet.matchAll(/@font-face\s*\{([^}]*)\}/gi)]
  .map((match) => match[1])
  .filter((rule) => /font-family\s*:\s*["']?AP Body["']?\s*(?:;|$)/i.test(rule) && !/font-style\s*:\s*italic/i.test(rule))
  .map((rule) => /(?:^|;)\s*src\s*:[^;]*?url\(\s*["']?([^"')]+)/i.exec(rule)?.[1])
  .find(Boolean);
if (siteStylesheets.length && !bodyFaceUrl) {
  problems.push('no upright "AP Body" @font-face with a url() src in the site stylesheet (css/compiled/) — the body font preload cannot be checked');
} else if (bodyFaceUrl) {
  const linksSiteStylesheet = (document) => [...document.matchAll(openTagRe('link'))].some((match) => (
    htmlAttribute(match[0], 'rel').toLowerCase().split(/\s+/).includes('stylesheet')
    && /\/css\/compiled\//.test(htmlAttribute(match[0], 'href'))
  ));
  if (htmlDocuments.some((document) => linksSiteStylesheet(document)
    && !fontPreloads(document).some(({ href }) => href.split(/[?#]/, 1)[0] === bodyFaceUrl))) {
    problems.push(`body font preload missing or stale (the stylesheet names ${bodyFaceUrl})`);
  }
}
if (mathDocuments.some((document) => {
  const mathml = (document.match(/\bkatex-mathml\b/g) || []).length;
  const visual = (document.match(/\bkatex-html\b/g) || []).length;
  return mathml !== visual;
})) {
  problems.push('KaTeX visual/accessibility render count mismatch');
}
const contentDocuments = htmlDocuments.map((document) => ({
  content: mainContent(document),
  redirect: sameSiteRedirect(document),
}));
if (contentDocuments.some(({ content, redirect }) => !content && !redirect)) {
  problems.push('main#content missing or empty');
}
// Raw TeX outside the article. Headings with inline $...$ math render through
// Hugo's passthrough inside main#content, but the right rail (toc.html) and
// the sidebar's in-page heading list (sidebar.html) print each heading's
// .Title themselves and must route it through the mathtext partial. A page's
// front-matter `title` reaches <title>, breadcrumbs, the pager, JSON-LD, and
// the search index as plain text, so it must be written in Unicode (x²+bx+c),
// never TeX — the <h1> check catches that at the source.
const RAW_TEX_RE = /\$[^$]{1,200}\$/;
function chromeText(document) {
  const content = mainContent(document);
  return (content ? document.replace(content, '') : document)
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]+>/g, ' ');
}
if (htmlDocuments.some((document) => RAW_TEX_RE.test(chromeText(document)))) {
  problems.push('site chrome prints raw TeX (a $...$ run outside main#content: a heading list not routed through the mathtext partial, or a front-matter title written in TeX)');
}
if (htmlDocuments.some((document) => RAW_TEX_RE.test(document.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''))) {
  problems.push('page <h1> prints raw TeX (write the front-matter title in Unicode, e.g. x²+bx+c)');
}
const contentHtml = contentDocuments.map(({ content }) => content).filter(Boolean).join('\n');
// Exercise text (question, hint, answerDisplay, options) renders through the
// mathtext partial, whose markdownify step trims each prose run. Unrepaired,
// that glued every word to the math beside it ("Evaluate$x$when") across the
// corpus. Remainder notation abuts math ("$3$ R$4$", in exercises too), so a
// lone letter passes; body prose is free-form, so only the interactive
// elements are checked.
const EXERCISE_RE = /<(fill-in|multiple-choice|self-check|sort-bins|text-in)\b[\s\S]*?<\/\1>/g;
if ([...contentHtml.matchAll(EXERCISE_RE)].some(([block]) => /[A-Za-z]{2}<span class="?katex"?>/.test(block))) {
  problems.push('exercise text glues a word to inline math (mathtext dropped the space before a $...$ run)');
}
// A dash typed between two math runs of an exercise string ("$P$-$V$ graph",
// "$x$ - $y$") reached markdownify as a prose piece of its own and came back
// an empty bullet list, so the stem printed "the P", a bullet, "V graph"
// (Chemistry 9.2 and Precalculus 8.6, November 17, 2026). The mathtext
// partial now escapes a block marker at the start of such a piece; no
// exercise holds an empty list for any other reason.
if ([...contentHtml.matchAll(EXERCISE_RE)].some(([block]) => /<[uo]l>\s*<li>\s*(?:<\/li>)?\s*<\/[uo]l>/.test(block))) {
  problems.push('exercise text holds an empty list (a dash or other block marker between two $...$ runs was rendered as Markdown; the mathtext partial must leave it as text)');
}
// A rubric checkpoint is a checkbox label rendered as inline Markdown by the
// mathtext partial (layouts/shortcodes/selfcheck.html), so `*E. coli*` is
// italic there as in the model answer. A clause is never a link: the
// shortcode escapes `](`, or the formula `Na[Al(OH)₄](aq)` came out as a link
// to "aq" (Chemistry 18, December 10, 2026). Nor does it print a backslash
// before a dollar sign, as it did while it was plain text.
const CHECKPOINT_RE = /<li class="?ap-selfcheck-checkpoint"?><label><input[^>]*>([\s\S]*?)<\/label>/g;
const checkpointLabels = [...contentHtml.matchAll(CHECKPOINT_RE)].map(([, label]) => label);
const linkedCheckpoint = checkpointLabels.find((label) => /<a\b/i.test(label));
if (linkedCheckpoint) {
  problems.push(`a selfcheck rubric checkpoint renders a link (${linkedCheckpoint.trim().slice(0, 120)}): the shortcode must escape "](" so a bracketed formula with a state symbol stays text`);
}
const escapedCheckpoint = checkpointLabels.find((label) => /\\\$/.test(label));
if (escapedCheckpoint) {
  problems.push(`a selfcheck rubric checkpoint prints a backslash before a dollar sign (${escapedCheckpoint.trim().slice(0, 120)}): the clause is not rendered through the mathtext partial`);
}
// Punctuation typed straight after an inline formula is set with it in one
// `.ap-math-glue` span, or a browser may start the next line with the period
// alone (layouts/_markup/render-passthrough.html). Body math is glued by
// `_partials/glue-math.html`, which a layout must call on the page's content
// — the render hook cannot — so a page type whose template prints
// `.Content` bare ships every formula unglued, and its markers are gone by
// the time the HTML is minified. Each inline formula of main#content is
// found, its end reached by counting <span>s, and the character after it
// read; a formula inside a display block is not inline.
//
// An opening bracket or quote typed straight before the formula is held the
// same way, as plain text at the front of the span: "the volume ($V$)" ended
// a line at "(" with "V)" on the next (Chemistry 9.2's rendered-page
// reading, November 17, 2026).
// The hyphen of "$x$-axis" is held too: at the start of a line it reads as a
// minus sign (Physics 1 §2.3 and §2.4, December 24, 2026).
const PUNCTUATION_AFTER_MATH = /^(?:[.,;:?!)’”-]|&rsquo;|&rdquo;)/;
const OPENER_BEFORE_MATH = /(?:[(\[“‘]|&ldquo;|&lsquo;)+$/;
function ungluedMath(content) {
  const open = /<span class="?katex"?>/g;
  let found;
  while ((found = open.exec(content))) {
    let lead = content.slice(Math.max(0, found.index - 160), found.index);
    const tag = /<span\b|<\/span>/g;
    tag.lastIndex = found.index;
    let depth = 0;
    let end = -1;
    for (let part = tag.exec(content); part; part = tag.exec(content)) {
      depth += part[0] === '</span>' ? -1 : 1;
      if (depth === 0) { end = tag.lastIndex; break; }
    }
    if (end < 0) return null;
    open.lastIndex = end;
    if (/<span class="?katex-display"?>$/.test(lead)) continue;
    let after = content.slice(end, end + 16);
    // A number in scientific notation sits in its own no-wrap span first.
    if (/<span class="?ap-math-keep"?>$/.test(lead)) {
      if (!after.startsWith('</span>')) continue;
      after = after.slice('</span>'.length);
      lead = lead.replace(/<span class="?ap-math-keep"?>$/, '');
    }
    // A label typed before the formula sits in the glue span ahead of it.
    const labelled = /<span class="?ap-math-label"?>[^<]*<\/span>$/.test(lead);
    lead = lead.replace(/<span class="?ap-math-label"?>[^<]*<\/span>$/, '');
    // An opener inside the span sits between the span's tag and the formula;
    // one left outside sits before the tag, where it can still end a line
    // (a label is text, and no line breaks between a bracket and a letter).
    const GLUE_OPEN = /<span class="?ap-math-glue"?>$/;
    const opener = OPENER_BEFORE_MATH.test(lead);
    lead = lead.replace(OPENER_BEFORE_MATH, '');
    const glued = GLUE_OPEN.test(lead);
    const outside = glued && !labelled && OPENER_BEFORE_MATH.test(lead.replace(GLUE_OPEN, ''));
    if (((opener || PUNCTUATION_AFTER_MATH.test(after)) && !glued) || outside) {
      return content.slice(Math.max(0, found.index - 40), found.index).replace(/<[^>]*>/g, '').trim().slice(-30) + ' [formula]' + (PUNCTUATION_AFTER_MATH.test(after) ? after.slice(0, 1) : '');
    }
  }
  return null;
}
const unglued = contentDocuments.map(({ content }) => (content ? ungluedMath(content) : null)).filter(Boolean);
if (unglued.length) {
  problems.push(`punctuation after inline math, or an opening bracket before it, is outside its .ap-math-glue span on ${unglued.length} page(s), so it can start or end a line alone (a layout that prints .Content without the glue-math partial, or a template that renders math around the mathtext partial): "${unglued[0]}"`);
}
// Media elements remain active even when nested in raw <pre>/<code>.
// `<img>` is handled separately below — mediafigure's own well-formed `<img>`
// inside `<figure class="ap-mediafigure">` is the one sanctioned exception —
// so it is deliberately absent from this ban list.
if (/<(?:picture|object|embed)\b|<source\b[^>]*\bsrcset\s*=|<image\b/i.test(contentHtml)) {
  problems.push('file-backed content image markup');
}
// A mediafigure's own <img>, inside its own <figure class="ap-mediafigure">,
// naming a vendored manifest variant with the full accessibility/layout
// contract (alt/width/height/decoding, plus every srcset candidate also a
// vendored variant) is the ONLY <img> this audit allows anywhere in
// main#content. Everything else — an <img> anywhere else, or a malformed one
// inside a mediafigure — still fails as a file-backed image.
//
// Every tag here is matched with the quote-aware `openTagRe`, never
// `<img\b[^>]*>`: an alt is allowed to say "MIC >32 µg/mL" (Micro 14.6
// shipped exactly that), and a `>` inside a quoted attribute does not end the
// tag. The naive form cut that <img> off before `decoding` and reported a
// well-formed figure as malformed.
const mediaFigureRanges = [];
for (const figureMatch of contentHtml.matchAll(new RegExp(`${openTagSource('figure')}[\\s\\S]*?</figure>`, 'gi'))) {
  if (/(?:^|\s)ap-mediafigure(?:\s|$)/.test(htmlAttribute(figureMatch[0], 'class'))) {
    mediaFigureRanges.push([figureMatch.index, figureMatch.index + figureMatch[0].length]);
  }
}
const inMediaFigure = (index) => mediaFigureRanges.some(([start, end]) => index >= start && index < end);
for (const match of contentHtml.matchAll(openTagRe('img'))) {
  if (!inMediaFigure(match.index)) {
    problems.push('file-backed content image markup');
    continue;
  }
  const src = htmlAttribute(match[0], 'src').replace(/^\/+/, '');
  const srcset = htmlAttribute(match[0], 'srcset');
  const srcsetCandidates = srcset ? srcset.split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean) : [];
  const alt = htmlAttribute(match[0], 'alt');
  const width = htmlAttribute(match[0], 'width');
  const height = htmlAttribute(match[0], 'height');
  const decoding = htmlAttribute(match[0], 'decoding');
  const srcOk = mediaVariantFiles.has(src);
  const srcsetOk = srcsetCandidates.every((c) => mediaVariantFiles.has(c.replace(/^\/+/, '')));
  if (!srcOk || !srcsetOk || !alt.trim() || !width.trim() || !height.trim() || !decoding.trim()) {
    problems.push('mediafigure <img> is malformed (src/srcset must each name a vendored manifest variant, and alt/width/height/decoding are all required)');
  }
}
for (const match of contentHtml.matchAll(openTagRe('(?:input|video)'))) {
  if (htmlAttribute(match[0], 'type').toLowerCase() === 'image' || htmlAttribute(match[0], 'poster')) {
    problems.push('file-backed content image markup');
  }
}
for (const match of contentHtml.matchAll(openTagRe('(?:use|feImage)'))) {
  const target = htmlAttribute(match[0], 'href') || htmlAttribute(match[0], 'xlink:href');
  if (target && !target.trim().startsWith('#')) problems.push('external SVG resource');
}
for (const match of contentHtml.matchAll(/<[A-Za-z][\w:-]*\b(?:[^>'"]|"[^"]*"|'[^']*')*>/g)) {
  if (hasFileBackedCssImage(htmlAttribute(match[0], 'style'))) problems.push('file-backed content image URL');
}
for (const match of contentHtml.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
  if (hasFileBackedCssImage(match[1])) problems.push('file-backed content image URL');
}

// Rendered documentation text is inert. Remove it only for URL-like strings,
// after active HTML elements above have already been audited.
const auditableContentHtml = contentHtml
  .replace(/<pre\b[\s\S]*?<\/pre>/gi, '')
  .replace(/<code\b[\s\S]*?<\/code>/gi, '');
if (/data:image\//i.test(auditableContentHtml)) {
  problems.push('file-backed content image markup');
}
if (hasFileBackedCssImage(auditableContentHtml)) problems.push('file-backed content image URL');

const imageAssetPattern = /\.(?:apng|avif|bmp|cur|gif|heic|heif|ico|jfif|jpe?g|jxl|png|svgz?|tiff?|webp)$/i;
const allowedSiteChrome = new Set([
  'android-chrome-192x192.png',
  'android-chrome-512x512.png',
  'apple-touch-icon.png',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'favicon.ico',
  'favicon.svg',
  join('images', 'logo-dark.svg'),
  join('images', 'logo.svg'),
].map((file) => join(root, file)));
// Every vendored media variant file, relative to root, is also allowed —
// it is the same allowlist the content-image ban above checks `<img src>`
// and `srcset` candidates against, applied here to the raw built-file list.
const allowedMediaVariants = new Set([...mediaVariantFiles].map((file) => join(root, file)));
const contentImageAssets = built.filter((file) => imageAssetPattern.test(file)
  && !allowedSiteChrome.has(file) && !allowedMediaVariants.has(file));
if (contentImageAssets.length) {
  problems.push(`${contentImageAssets.length} content image asset(s) remain (only the nine explicit site-chrome icons/logos and vendored media manifest variants are allowed)`);
}
// The same nine are also a floor: favicons.html, site.webmanifest, and the
// navbar reference every one of them unconditionally, so a missing file is a
// shipped 404 (the navbar logo shipped that way once, silently). Every
// manifest variant is the same kind of floor — a mediafigure references it
// by name, so a variant a manifest declares but the build never shipped is a
// broken image on a real page.
const builtSet = new Set(built);
const missingSiteChrome = [...allowedSiteChrome].filter((file) => !builtSet.has(file));
if (missingSiteChrome.length) {
  problems.push(`${missingSiteChrome.length} site-chrome icon/logo file(s) missing (favicons.html and the navbar reference all nine)`);
}
const missingMediaVariants = [...allowedMediaVariants].filter((file) => !builtSet.has(file));
if (missingMediaVariants.length) {
  problems.push(`${missingMediaVariants.length} vendored media manifest variant file(s) missing from the build (declared in a data/media manifest but never shipped)`);
}
// The provider rejects an artifact ABOVE the cap, so the gate draws its line
// where the provider does. The warning is what gives advance notice: a hard
// failure at the wall is a failure discovered on the deploy that needed to
// ship, not on the commit that made it inevitable.
if (built.length > maxFiles) problems.push(`${built.length} files exceeds the ${maxFiles} provider cap`);
else if (built.length >= maxFiles * filesWarnAt) {
  console.warn(`! build audit: ${built.length} files is ${(100 * built.length / maxFiles).toFixed(0)}% of the ${maxFiles} provider cap`);
}
{
  // Any absolute URL inside executable code is a potential runtime fetch the
  // static CDN pattern check cannot see (a dynamically created
  // script.src = "https://…" passed it — sabotage-proven). Scan bundled JS
  // and inline <script> bodies for URL hosts against a small allowlist of
  // known-inert strings; a NEW host is a build failure to be explained, not
  // silently shipped.
  // Host allowances are scoped by BUNDLE PROVENANCE, not global: a global
  // allowlist let first-party code fetch("https://www.npmjs.com/…")
  // (sabotage-proven). The doc-string hosts below appear only inside the
  // engine bundles, whose contents come from the pinned, npm-audited
  // MathLive/Compute Engine dependencies — first-party bundles and inline
  // scripts get the base list only.
  const BASE_INERT_HOSTS = ['www.w3.org', 'athenaeumpopuli.org'];
  const ENGINE_INERT_HOSTS = [
    ...BASE_INERT_HOSTS,
    'esm.run', // MathLive fallback string; fonts/sounds are self-hosted and soundsDirectory is null
    'www.npmjs.com', // package doc strings inside the compute-engine bundle
    'oeis.org', // sequence doc strings inside the compute-engine bundle
  ];
  // Pagefind's own bundle (worker, UI, highlight) is excluded: it is a
  // pinned, npm-audited dependency whose license headers and internal
  // example.com templates are full of URL strings, and the pattern-based CDN
  // check above still covers it.
  const scriptSources = [
    ...built
      .filter((file) => /\.m?js$/i.test(file) && !relative(root, file).split(sep).includes('pagefind'))
      .map((file) => ({
        label: relative(root, file),
        allowed: /(?:^|\/)(?:fillin|graphplot)-engine\./.test(relative(root, file)) ? ENGINE_INERT_HOSTS : BASE_INERT_HOSTS,
        text: readFileSync(file, 'utf8'),
      })),
    ...htmlDocuments.flatMap((document, index) => [...document.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
      // JSON-LD blocks are inert data the browser never executes — the same
      // exemption the CDN dependency check applies. Their schema.org /
      // creativecommons.org URLs are the point, and check-seo.mjs already
      // requires every such block to parse as JSON.
      .filter((match) => htmlAttribute(`<script ${match[1]}>`, 'type').toLowerCase() !== 'application/ld+json')
      .map((match) => ({ label: `inline script (document ${index})`, allowed: BASE_INERT_HOSTS, text: match[2] }))),
  ];
  // Absolute AND protocol-relative forms: on the HTTPS site,
  // src="//host/x.js" loads executable HTTPS code exactly like
  // src="https://host/x.js" (sabotage-proven bypass of the https?-only
  // pattern). JSON-style escaped slashes are normalized first so
  // "\/\/host" cannot slip through, which also collapses the regex-literal
  // text "\/\//i.test(…)" into a harmless triple slash. Protocol-relative
  // matches require a dotted host so "//"-comment prose does not
  // false-positive.
  const offenders = new Map();
  for (const { label, allowed, text } of scriptSources) {
    const allowedSet = new Set(allowed);
    const normalized = text.replace(/\\\//g, '/');
    for (const match of normalized.matchAll(/(?:https?:|[^:\w/])\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)) {
      const host = match[1].toLowerCase();
      if (!allowedSet.has(host)) offenders.set(host, label);
    }
  }
  if (offenders.size) {
    const detail = [...offenders.entries()].sort().map(([host, label]) => `${host} (${label})`).join(', ');
    problems.push(`executable code references unexpected host(s): ${detail}`);
  }
}
{
  // Artifact size/DOM ratchets (see the budget constants at the top).
  const totalHtmlBytes = htmlDocuments.reduce((sum, document) => sum + Buffer.byteLength(document), 0);
  if (totalHtmlBytes > maxTotalHtmlBytes) {
    problems.push(`total HTML ${(totalHtmlBytes / 1048576).toFixed(1)} MiB exceeds the ${(maxTotalHtmlBytes / 1048576).toFixed(0)} MiB budget`);
  }
  let sidebarBytes = 0;
  let chromeBytes = 0;
  let largestPageBytes = 0;
  let largestPageElements = 0;
  for (const [index, document] of htmlDocuments.entries()) {
    largestPageBytes = Math.max(largestPageBytes, Buffer.byteLength(document));
    largestPageElements = Math.max(largestPageElements, (document.match(/<[a-zA-Z]/g) || []).length);
    const aside = document.match(/<aside\b[\s\S]*?<\/aside>/);
    if (aside) sidebarBytes += Buffer.byteLength(aside[0]);
    // Everything the page ships that is not the lesson. Page bytes correlate
    // with main#content at r = 0.99, so what is left is chrome and is
    // essentially independent of how long the lesson is — which is what makes
    // an absolute per-page mean a meaningful budget rather than a proxy for
    // corpus growth.
    chromeBytes += Buffer.byteLength(document)
      - Buffer.byteLength(contentDocuments[index]?.content ?? '');
  }
  if (largestPageBytes > maxPageBytes) {
    problems.push(`largest page ${(largestPageBytes / 1048576).toFixed(2)} MiB exceeds the ${(maxPageBytes / 1048576).toFixed(2)} MiB budget`);
  }
  if (largestPageElements > maxPageElements) {
    problems.push(`largest page has ${largestPageElements} elements, over the ${maxPageElements} budget`);
  }
  const sidebarShare = totalHtmlBytes ? sidebarBytes / totalHtmlBytes : 0;
  if (sidebarShare > maxSidebarShare) {
    problems.push(`sidebars are ${(sidebarShare * 100).toFixed(1)}% of HTML, over the ${(maxSidebarShare * 100).toFixed(0)}% budget (duplicated navigation regression)`);
  }
  const meanChromeBytes = htmlDocuments.length ? chromeBytes / htmlDocuments.length : 0;
  if (meanChromeBytes > maxMeanChromeBytes) {
    problems.push(`${(meanChromeBytes / 1024).toFixed(1)} KiB of markup per page sits outside main#content, over the ${(maxMeanChromeBytes / 1024).toFixed(0)} KiB budget (duplicated chrome regression)`);
  }
}
{
  // A duplicated `id` is invalid HTML and silently breaks the "Permalink for
  // this section" links the theme puts on every heading: both permalinks
  // resolve to the first match, so the second heading becomes unreachable by
  // its own link. It reached production because Hugo's anchor slug drops
  // inline math, so two headings differing only inside `$…$` — "…with Center
  // $(0,0)$" and "…with Center $(h,k)$" — collapsed to one id with no
  // de-duplicating suffix. Minification strips attribute quotes, so both
  // spellings have to be read.
  const duplicates = [];
  for (const [index, document] of htmlDocuments.entries()) {
    const seen = new Set();
    const repeated = new Set();
    for (const match of document.matchAll(/\sid=(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)) {
      const id = match[1] ?? match[2] ?? match[3];
      if (!id) continue;
      if (seen.has(id)) repeated.add(id); else seen.add(id);
    }
    if (repeated.size) {
      duplicates.push(`${relative(root, htmlFiles[index])} (${[...repeated].join(', ')})`);
    }
  }
  if (duplicates.length) {
    problems.push(`duplicate id attribute(s) on ${duplicates.length} page(s): ${duplicates.slice(0, 3).join('; ')}`);
  }
}
{
  // Every interactive component ships exactly one no-JavaScript notice.
  //
  // This is asserted here, over all 275 built documents, rather than in the
  // browser suite: a Playwright run proves it for the one route it loads, and
  // the fact is about the corpus. `<noscript>` children serialize as TEXT in
  // the DOM, so a browser cannot count them from the parsed page at all —
  // only their visibility distinguishes the two modes, which is the half the
  // browser test keeps.
  // `--minify` strips attribute quotes, so the class is matched unquoted too —
  // a quoted-only pattern found zero notices on every page and would have
  // reported the whole corpus as broken (or, with the comparison the other
  // way round, nothing at all).
  const NOSCRIPT_NOTICE = /class=(?:"[^"]*\bap-noscript-notice\b[^"]*"|'[^']*\bap-noscript-notice\b[^']*'|ap-noscript-notice\b)/g;
  const missing = [];
  for (const [index, document] of htmlDocuments.entries()) {
    const components = (document.match(/<(?:fill-in|graph-plot|text-in|sort-bins)\b/g) || []).length;
    const notices = (document.match(NOSCRIPT_NOTICE) || []).length;
    if (components !== notices) {
      missing.push(`${htmlFiles[index]}: ${components} interactive component(s), ${notices} noscript notice(s)`);
    }
  }
  if (missing.length) {
    problems.push(`no-JavaScript notice missing or duplicated on ${missing.length} page(s): ${missing.slice(0, 3).join('; ')}`);
  }
}
const katexCssPath = join(root, 'katex', 'katex.min.css');
if (!existsSync(katexCssPath)) {
  problems.push('vendored KaTeX CSS missing');
} else {
  const katexCss = readFileSync(katexCssPath, 'utf8');
  const hidingRule = /\.katex\s+\.katex-mathml\s*\{([^}]*)\}/.exec(katexCss)?.[1]
    .replace(/\s+/g, '') ?? '';
  const hidesAccessibilityLayer = [
    'clip:rect(1px,1px,1px,1px)',
    'height:1px',
    'overflow:hidden',
    'position:absolute',
    'width:1px',
  ].every((declaration) => hidingRule.includes(declaration));
  if (!hidesAccessibilityLayer) {
    problems.push('KaTeX CSS does not hide the duplicate visual accessibility layer');
  }
}
if (!existsSync(join(root, 'pagefind', 'pagefind.js'))) problems.push('Pagefind browser bundle missing');
// The security/caching header contract ships as a static asset. Existence
// alone proved sabotage-able (an empty _headers passed), so parse the file
// and assert the actual contract BEFORE deploy — the post-deploy smoke test
// only confirms the edge served what this already validated.
{
  const headersPath = join(root, '_headers');
  if (!existsSync(headersPath)) {
    problems.push('_headers file missing from the artifact');
  } else {
    const rules = new Map();
    let currentPath = null;
    for (const line of readFileSync(headersPath, 'utf8').split('\n')) {
      if (!line.trim() || line.trim().startsWith('#')) continue;
      if (!/^\s/.test(line)) {
        currentPath = line.trim();
        if (!rules.has(currentPath)) rules.set(currentPath, new Map());
      } else if (currentPath) {
        const [name, ...rest] = line.trim().split(':');
        rules.get(currentPath).set(name.trim().toLowerCase(), rest.join(':').trim());
      }
    }
    const requireHeader = (path, name, pattern, describe) => {
      const value = rules.get(path)?.get(name.toLowerCase());
      if (value === undefined) problems.push(`_headers: ${path} is missing ${name}`);
      else if (pattern && !pattern.test(value)) problems.push(`_headers: ${path} ${name} is "${value}", expected ${describe || pattern}`);
    };
    // Values are asserted SEMANTICALLY, not just for presence: a syntactic
    // gate accepted max-age=1000 HSTS, unsafe-url referrers, and camera=*
    // permissions (sabotage-proven weak substitutions).
    const hstsStrong = (value) => {
      const maxAge = Number(/max-age=(\d+)/.exec(value)?.[1] ?? 0);
      return maxAge >= 31536000;
    };
    requireHeader('/*', 'Strict-Transport-Security', { test: hstsStrong }, 'max-age of at least one year');
    requireHeader('/*', 'X-Content-Type-Options', /^nosniff$/i);
    // Exactly the canonical value, not merely "not obviously unsafe":
    // SAMEORIGIN would be a silent policy downgrade from DENY.
    requireHeader('/*', 'X-Frame-Options', /^DENY$/i, 'exactly DENY');
    requireHeader('/*', 'Referrer-Policy', /^(no-referrer|same-origin|strict-origin|strict-origin-when-cross-origin)$/i, 'a strict policy (never unsafe-url / origin-when-cross-origin)');
    // Every directive must have an EMPTY allowlist (camera=() blocks;
    // camera=* grants), AND the canonical directive set must be present — a
    // policy containing only accelerometer=() otherwise passed while
    // silently dropping the camera/microphone/geolocation blocks.
    const permissionsCanonical = (value) => {
      if (!/^[a-z-]+=\(\)(?:\s*,\s*[a-z-]+=\(\))*$/i.test(value)) return false;
      const directives = new Set(value.toLowerCase().match(/[a-z-]+(?==\(\))/g) || []);
      return ['camera', 'microphone', 'geolocation'].every((name) => directives.has(name));
    };
    requireHeader('/*', 'Permissions-Policy', { test: permissionsCanonical }, 'directive=() entries including camera, microphone, and geolocation');
    requireHeader('/*', 'Cross-Origin-Opener-Policy', /^same-origin$/i);
    const immutableYear = (value) => /(?:^|\b)immutable\b/.test(value)
      && /\bpublic\b/.test(value)
      && Number(/max-age=(\d+)/.exec(value)?.[1] ?? 0) >= 31536000;
    requireHeader('/js/*', 'Cache-Control', { test: immutableYear }, 'public, immutable, max-age of at least one year');
    requireHeader('/css/compiled/*', 'Cache-Control', { test: immutableYear }, 'public, immutable, max-age of at least one year');

    // Year-long immutable caching is only safe because those URLs change
    // with their content. Couple the two: every asset under an immutable
    // prefix must carry its own sha256 in its filename — a fingerprinting
    // regression would otherwise pin stale JavaScript in browsers for a
    // year. (VERSION and directories are not cached responses.)
    for (const prefix of ['js', join('css', 'compiled')]) {
      for (const file of built.filter((f) => f.startsWith(join(root, prefix) + sep))) {
        const name = file.slice(file.lastIndexOf(sep) + 1);
        if (name === 'VERSION') continue;
        const hash = /\.([0-9a-f]{64})\.[a-z]+$/.exec(name)?.[1];
        if (!hash) {
          problems.push(`immutable-cached asset is not content-hashed: ${relative(root, file)}`);
          continue;
        }
        const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
        if (actual !== hash) problems.push(`content hash mismatch on ${relative(root, file)} (name says ${hash.slice(0, 12)}…, content is ${actual.slice(0, 12)}…)`);
      }
    }
  }
}
{
  // Greek letters and signs, named on the page where a book first prints them.
  //
  // layouts/_partials/utils/symbol-first.html decides, inside Hugo, which
  // page of a book introduces each Greek letter and each sign whose entry
  // in data/math-symbols.json says `box`, and symbol-intro.html prints the
  // box. This is the same question asked of the built pages by other
  // means: each book is walked from its cover along the pager's rel="next"
  // links, what each page prints is read from its HTML, and a page's box
  // must name exactly the letters and signs no earlier page printed, in
  // the order the page prints them. That one comparison refuses a name
  // given twice in a book, a name on a page that does not print the
  // character, a letter a book prints and never names (a layout that
  // prints .Content without the partial), and a name later than the first
  // use.
  //
  // "Prints" is the partial's rule: the page's title and its text with the
  // tags taken away — so no attribute — less the attribution footer's
  // <small>. A letter and its variant shape are one letter; a capital is
  // its own. The cover introduces nothing and what it prints is not
  // counted. A sign KaTeX has no character for is read from what KaTeX
  // prints (nameSpans, the function the pointer's script reads a formula
  // with): its "∈/" is ∉, never ∈.
  //
  // And every character outside ASCII that any page prints is one the
  // library has decided about: a letter or a sign it names, or a kind of
  // character data/math-symbols.json declares `unnamed`, with why. A sign
  // new to the library — the first ∯, a typed ∆ — fails here until it is
  // named or declared, so no page ships a symbol a learner cannot ask the
  // name of by accident.
  const data = (name) => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url), 'utf8'));
  const { symbols, unnamed, instead } = data('math-symbols');
  const typeInstead = new Map(instead.map((twin) => [String.fromCodePoint(parseInt(twin.code, 16)), twin]));
  const names = symbolIndex(data('greek-letters').letters, symbols);
  const isUnnamed = unnamedTest(unnamed);
  const MICRO = String.fromCharCode(0xb5);
  // The μ of `\mu\text{m}`, in KaTeX's MathML and in its HTML: a unit's
  // prefix, as MICRO is in prose. The partial's own pattern
  // (tools/build/symbol-names.test.mjs holds the two equal).
  const MICRO_IN_MATH = /(?:<mi>μ<\/mi>\s*<(?:mtext|mi mathvariant="?normal"?)>|<span class="mord mathnormal(?: mtight)?"[^>]*>μ<\/span><span class="mord (?:text|mathrm)(?: mtight)?"[^>]*>(?:<span class="?mord(?: mtight)?"?[^>]*>)?)\s*(?:m|g|s|L|A|C|F|H|J|K|M|N|T|V|W|Pa|Hz|Sv|Gy|Ci|Wb|mol|rad|eV)\b/g;
  const BOX = /<div class=(?:"ap-symbol-intro"|ap-symbol-intro)[\s>][\s\S]*?<p class=(?:"ap-symbol-intro-tip[\s"]|ap-symbol-intro-tip[\s>])[^>]*>[^<]*<\/p>\s*<\/div>/;
  const BOX_NAME = /<span class=(?:"ap-symbol-intro-name"|ap-symbol-intro-name)>([^<]*)<\/span>/g;
  const NEXT = /<a\b(?=[^>]*\srel=(?:"next"|next)[\s>])[^>]*\shref=(?:"([^"]*)"|([^\s>]+))/;
  const ENTITY = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': String.fromCharCode(0xa0) };
  // The characters a stretch of HTML prints, one each: the letters KaTeX
  // sets double-struck as the characters they stand for, tags and what no
  // reader is shown taken away, its zero-width space left out.
  const printedChars = (html) => {
    let body = html.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, ' ');
    for (const [letter, char] of names.bb) {
      body = body.replaceAll(`<span class="mord mathbb">${letter}</span>`, char);
    }
    const text = body.replace(/<[^>]*>/g, '').replace(/&(?:lt|gt|amp|quot|nbsp|#39);/g, (entity) => ENTITY[entity]);
    return [...text].filter((char) => char !== ZERO_WIDTH);
  };
  const pageOf = new Map(htmlFiles.map((file, index) => [relative(root, file).split(sep).join('/'), index]));
  const read = (index) => {
    const main = mainContent(htmlDocuments[index]);
    const start = main.search(/<div class=(?:"content"|content)>/);
    const pager = main.search(/<div class=(?:"ap-pager[\s"]|ap-pager[\s>])/);
    const body = main.slice(Math.max(0, start), pager === -1 ? main.length : pager);
    const box = BOX.exec(body);
    const introduced = box ? [...box[0].matchAll(BOX_NAME)].map(([, name]) => name.trim()) : [];
    const chars = printedChars(body.replace(BOX, '').replace(/<small>[\s\S]*?<\/small>/g, '').replace(MICRO_IN_MATH, ' '));
    const printed = [];
    for (const { start: at, entry } of nameSpans(chars, names)) {
      // The micro sign of a unit is read as μ under the pointer; it is not
      // the letter's first use.
      if (entry.box && chars[at] !== MICRO && !printed.includes(entry.name)) printed.push(entry.name);
    }
    const next = NEXT.exec(main.slice(pager === -1 ? main.length : pager));
    return { introduced, printed, next: next ? (next[1] ?? next[2]) : '' };
  };
  const wrong = [];
  const walked = new Set();
  // A book's cover is two folders down: <shelf>/<book>/index.html.
  for (const cover of [...pageOf.keys()].filter((file) => file.split('/').length === 3 && file.endsWith('/index.html'))) {
    const book = cover.slice(0, -'index.html'.length);
    const seen = new Set();
    let file = cover;
    while (file && pageOf.has(file) && !walked.has(file)) {
      walked.add(file);
      const { introduced, printed, next } = read(pageOf.get(file));
      const first = file === cover ? [] : printed.filter((name) => !seen.has(name));
      for (const name of first) seen.add(name);
      if (introduced.join(', ') !== first.join(', ')) {
        wrong.push(`${file.slice(0, -'/index.html'.length)} names [${introduced.join(', ')}] where its book first prints [${first.join(', ')}]`);
      }
      const path = next.replace(/^\//, '').replace(/[?#].*$/, '');
      file = path.startsWith(book) ? `${path.replace(/\/$/, '')}/index.html` : '';
    }
  }
  // A box on a page the walk never reached was checked against nothing.
  for (const [file, index] of pageOf) {
    if (!walked.has(file) && BOX.test(htmlDocuments[index])) wrong.push(`${file} names Greek letters or symbols but is on no book's pager chain`);
  }
  if (wrong.length) {
    problems.push(`Greek letters and symbols are not named where a book first prints them on ${wrong.length} page(s) (layouts/_partials/utils/symbol-first.html; a box and the page's own text disagree): ${wrong.slice(0, 3).join('; ')}`);
  }

  // Every character outside ASCII, on every page: named, or declared
  // unnamed. Less the attribution footer, as above: a Changes note quotes
  // the source's own character ("∆ written as Δ") that the page does not
  // print to be read.
  const undecided = new Map();
  for (const [file, index] of pageOf) {
    const chars = printedChars(mainContent(htmlDocuments[index]).replace(/<small>[\s\S]*?<\/small>/g, ''));
    const named = new Set();
    for (const { start: at, length } of nameSpans(chars, names)) {
      for (let offset = 0; offset < length; offset += 1) named.add(at + offset);
    }
    chars.forEach((char, at) => {
      if (char.codePointAt(0) < 0x80 || named.has(at)) return;
      // A \not stroke nameSpans did not take is across a relation with no name.
      const what = char === NOT_STROKE ? `a \\not stroke across ${chars[at + 1] ?? 'nothing'}` : null;
      const twin = typeInstead.get(char);
      if (!what && !twin && isUnnamed(char)) return;
      const label = what ?? `${char} (U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}${twin ? `; type ${twin.type} instead — ${twin.why}` : ''})`;
      if (!undecided.has(label)) undecided.set(label, file.slice(0, -'/index.html'.length) || 'the home page');
    });
  }
  if (undecided.size) {
    problems.push(`${undecided.size} character(s) a page prints are neither named nor declared unnamed (data/math-symbols.json: add the sign to \`symbols\` with its name and how it is read, or its kind to \`unnamed\` with why it needs no name): ${[...undecided].slice(0, 8).map(([label, file]) => `${label} on ${file}`).join('; ')}`);
  }
}
if (problems.length) {
  console.error(`✖ build audit failed: ${problems.join('; ')}`);
  process.exit(1);
}
console.log(`✓ build audit: ${built.length}/${maxFiles} files, ${(bytes / 1024 / 1024).toFixed(1)} MiB, no runtime CDN/FlexSearch references`);
