# Current architecture

Athenaeum Populi is a statically generated Hugo site. This document records
the production architecture.

## Rendering and content

- Hugo extended 0.164.0 builds Markdown content under `content/`.
- Hextra 0.12.3 is vendored under `themes/hextra/`; builds do not fetch the
  theme as a remote module.
- Textbook content is plain Markdown with Hugo shortcodes. React, JSX, MDX,
  Nextra metadata, and a server-side application runtime are not part of the
  authoring or delivery path.
- **The Node gates typeset math through `tools/lib/katex.mjs`**, which loads
  the mhchem extension that Hugo's KaTeX ships (`\ce{…}`, `\pu{…}`), never by
  importing `katex` directly (`tools/lib/katex.test.mjs`).
- Hugo renders passthrough math at build time with its embedded KaTeX engine.
  Dollars are the only delimiters: `$…$` inline, `$$…$$` display. `\[…\]` and
  `\(…\)` print as brackets, and a lint refuses TeX between them.
  The vendored KaTeX 0.16.22 assets must remain version-matched to Hugo's
  generated markup. Math pages preload the KaTeX font faces the corpus uses
  (with `crossorigin`, or the CORS-mode font fetch double-downloads) so the
  first layout has real font metrics; the build audit enforces the preload
  set. Separately, WebKit (observed Safari 26.5, zoom-dependent) computes the
  baseline of KaTeX's `vlist-t2` inline-tables at the table bottom, dropping
  a `\begin{cases}` brace a full depth below its rows and floating tall
  determinant blocks ~a row above their `D =`. The head-bundle shim
  `assets/js/head/katex-webkit-baseline.js` fixes this by measurement, not
  UA-sniffing: it probes each `vlist-t2` against a temporary baseline strut
  and corrects only elements that measure wrong (re-probing on resize/zoom
  and font arrival, undoing itself when the engine state is healthy). The
  browser suite pins both halves: shim shipped, inert on a healthy engine,
  and every display block's rows on the math axis. **Punctuation typed
  straight after an inline formula is set with it** in one no-wrap
  `.ap-math-glue` span, because a browser may break a line between an
  inline-block and the text after it, and every piece of a KaTeX formula is
  one: "…is $x$." could put the period alone on the next line (29,589
  formulas in the library are followed by punctuation). The passthrough
  render hook cannot see the text after its span, so it marks each inline
  formula with two comments, and `layouts/_partials/glue-math.html` —
  called on the page's whole content by `layouts/docs/single.html` and
  `list.html`, copies of the vendored theme's templates with that one
  change — moves formula and punctuation into the span and removes the
  marks; the `mathtext` partial, which does see the next piece of a
  shortcode's text, glues in place. Inside a no-wrap box a long formula
  would lose the breaks KaTeX allows after its operators, so every inline
  formula carries a `<wbr>` between its pieces, hidden everywhere and shown
  only inside the glue span (`assets/css/custom.css`). A no-wrap wrapper
  with wrapping restored on the formula inside it does not work in Chrome:
  the break after an inline-block is decided by the inline-block's own
  parent. The build audit refuses a page on which punctuation follows an
  inline formula outside its span (a layout that prints `.Content` bare);
  `documentation.test.mjs` holds the two layout copies to the theme; the
  browser suite measures the lines at a phone and a desktop width. Checked
  in Chrome only — no other engine is installed here. A display equation wider
  than the article scrolls horizontally rather than painting over the rail,
  and `assets/js/scrollable-regions.js` makes exactly the blocks that
  overflow keyboard-focusable — display equations and prose tables, which
  the theme also styles as horizontal scrollers (a scrollable region a
  keyboard user cannot reach fails WCAG 2.1.1).
- The site's text is set in two self-hosted faces cut from Inter 4.1 (SIL
  Open Font License 1.1, `static/fonts/OFL.txt`) by
  `tools/build/gen-body-font.py`, and named in the one font stack every
  rule inherits, `--hx-font-sans` in `assets/css/custom.css`. "AP Body"
  (upright and italic, weight 400–700, optical size kept) has Inter's tailed
  `l` and seriffed `I` as its default letters, so CaI₂ cannot be read as
  "Cal₂", and leaves out Inter's contextual alternates, which would draw a
  typed `->` as an arrow. "AP SupSub" leads the stack, limited by
  `unicode-range` to the Unicode superscripts and subscripts, and draws them
  at a real `<sup>`/`<sub>`'s size and position with line metrics that
  cannot make a line taller. A metric-matched local Arial ("AP Body
  Fallback") holds the layout while the web font loads, and every page
  preloads the upright file; the build audit checks that the preload names
  the file the stylesheet does. The subset is whole Unicode blocks plus a
  short list of single characters from the pinned release only
  (`data/fonts/ap-body.json` records it), and
  `tools/build/body-font-coverage.test.mjs` fails on any character content
  prints outside math that neither face draws and its commented allowlist
  does not name. Characters Inter lacks (⇌, ⟨ ⟩, ⓐ and a few operators) are
  drawn by "AP Body Fallback", then the system font.
  Math figures and KaTeX set their own fonts.
- Static diagrams are accessible inline SVG. New figures are authored as
  graph-core spec JSON in the `apfigure` shortcode and rendered in the
  browser by the `<ap-figure>` component (measured text metrics plus a
  viewBox fit pass, so labels cannot clip); every figure is spec-first
  or a `data-pictorial` hand SVG, and both forms are lint-validated. Interactive practice uses the `fillin`, `multiplechoice`,
  `graphplot`, `textin`, `selfcheck`, and `sortbins` shortcodes; graph-mode
  multiplechoice options are authored as the same spec JSON and render
  through `<ap-figure>`. A `followup` wrapper (`followup.html`,
  `follow-up.js`) keeps the items it holds hidden until the item before it
  is answered correctly — the one piece of state that passes between two
  items, carried by the `ap-item-correct` event
  (`assets/js/lib/shared/item-events.mjs`); nothing is stored. A boxed
  equation is the `equationbox` shortcode (`equationbox.html`,
  `.ap-equation-box` in `custom.css`): the info callout's ground with no
  icon, holding display equations only. A boxed law or definition with a
  title is the `titledbox` shortcode (`titledbox.html`, `.ap-titled-box`,
  drawn by the same rules): the title in bold as a paragraph, then the body.

- **Greek letters and signs are named.** A learner who cannot say θ, or
  does not know that ∑ is read "the sum of", cannot read the line aloud,
  ask about it, or search for it. Two things answer that, from two files:
  `data/greek-letters.json` (each letter's characters, name, respelled
  pronunciation, and the TeX command KaTeX draws it from) and
  `data/math-symbols.json` (each sign of mathematics and the sciences: its
  characters, name, how it is read, and its command). First, the page on
  which a book first prints a letter or a sign names it in a box above the
  page's text — "θ theta, say “THAY-tuh”", "∑ summation sign, read “the sum
  of”" — and "first" is per book, in the pager's reading order, so Calculus
  Volume 2 names θ again for the reader who starts there. Every letter is
  named there; a sign is when its entry says `box`: a sign with one reading
  a learner must be told (∑, ∂, ∈, ℏ), not a sign a school teaches (≤, ±)
  or one read by its place (→ is "approaches" in a limit and "yields" in a
  reaction). `layouts/_partials/utils/symbol-first.html` decides the page
  (the title and the rendered text count; an attribute, and so a key, does
  not, nor does the attribution footer; ε and ϵ are one letter, a capital
  is its own; a μ standing before an upright unit in a formula is the micro
  prefix, not a first use of the letter; the cover introduces nothing) and
  `_partials/symbol-intro.html` prints the box, called by the two `docs`
  layouts just above the content — their second change from the theme's
  templates. No page of `content/` is edited and no exercise's hash moves.
  The pager and this walk read one order, `utils/reading-order.html`.
  Second, a pointer resting on any Greek letter or named sign — in a
  formula, a sentence, a table, a figure's label — or a tap on one, shows
  the same name over it (`assets/js/symbol-names.js`), the signs of the
  second kind included. No markup carries that either: the script asks
  which character is under the pointer, reading the glyphs of the one
  formula or element there, because KaTeX's invisible struts win the hit
  test over the glyph beside them. KaTeX has no character for some signs —
  it prints ≠ as a stroke across an equals sign, ∉ as ∈ and a slash, Å as
  an A under a ring, ℝ as a double-struck R — and a sign's entry says so
  (`struck`, `katex`, `bb`); one function, `nameSpans` in
  `assets/js/lib/shared/symbol-names.mjs`, reads a run of printed
  characters for the script and for the build audit, so the ∈ of a ∉ is
  never named "is an element of". The micro sign of "µm" is read as μ,
  whose note says a unit's μ is read "micro". The name is seen, not
  announced: a screen reader already reads θ as "theta" from the MathML.
  The build audit walks every book along its pager's `rel="next"` links and
  refuses a box that does not name exactly what its book first prints on
  that page. It also refuses any character outside ASCII that a page
  prints and the library has not decided about: one that is neither named
  nor of a kind `data/math-symbols.json` declares `unnamed` with its reason
  (an accented Latin letter, a dash, a raised digit, arithmetic, a piece of
  a tall brace), so a sign new to the library is named before it ships;
  for a twin of a character the library prints (the increment sign ∆ for
  Δ) its message says what to type. `tools/build/symbol-names.test.mjs`
  holds both data files to the pinned KaTeX; the browser suite rests a
  pointer on letters and signs in each kind of place.

## Browser runtime

The browser runtime is vanilla JavaScript and Web Components under
`assets/js/`. The shared entry point registers the lightweight components.
MathLive 0.110.0 and `@cortex-js/compute-engine` 0.58.0 are excluded from the
shared bundle and loaded when a page containing a fill-in exercise initializes.
Graphing logic is likewise split from the shared bundle and loaded only on
pages containing an interactive GraphPlot or a spec-first `<ap-figure>`
static figure, which share the same lazy geometry engine.

There is no account system, application server, analytics pipeline,
advertising, or learner-data store.

## OpenStax source provenance

Every book is reviewed Markdown, not generated output, apart from what a tool
writes and nobody edits by hand: a Calculus section, or a chapter's block of a
Knowledge Check, that a lower volume also holds (`node
tools/source/calculus-shared.mjs`) and the tables of a reference
page (`node tools/source/appendix-draft.mjs`). A committed lock and
section map under `data/openstax/` (`source-lock.json`, `source-map.json`)
connect each page to a stable CNXML module in the official OpenStax source
repository. The upstream checkout is a sparse, ignored cache under
`sources/openstax/`.

`npm run source:verify` validates the committed mapping without network
access. After `npm run source:fetch`, `npm run source:check` performs a
report-only comparison and `npm run source:history` distinguishes inferred
PDF-era content from later upstream changes. None of these commands writes to
`content/`; upstream changes require explicit review and the normal content
verification gates. See `docs/source/openstax-source-workflow.md`.

The lock is bundle-keyed and each book carries its own `contentPath`, so the
pipeline is not specific to `content/math` (Biology 2e:
`contentPath: "content/life-health-sciences/biology"`), and
`build-map`/`verify-map` state each book's local/upstream counts on every
run rather than omitting a book that has few or no pages yet. Each book's
summary in the map also carries its `contentPath` and, for a collection
that nests units, a `units` list (index, title, chapter numbers) that
`verify-map` checks structurally and that `layouts/_partials/sidebar.html`
reads — matched to the book by `contentPath` — to nest the book's chapters
under "Unit N: <title>" labels, so the sidebar's hierarchy for Biology is
unit → chapter → section without the URL or directory layout changing.

That sidebar renders one list for every width. Upstream Hextra emits two —
a phone-drawer list (the top-level menu entries, with the current book's
tree expanded beneath its shelf) hidden from md up, and a desktop list (the
book tree alone) hidden below md — so every page shipped its book tree
twice, which drove both `audit-build` budgets. The override keeps
only the drawer list: the rows only the drawer shows (the other shelves,
Home, About, the in-page heading list under the active item) carry
`hx:md:hidden`, and the two rows that wrap the tree — the shelf entry and
the book's own "Overview" row — carry `.ap-sidebar-shell`, which
`assets/css/custom.css` hides and un-indents from md up (48rem, the
breakpoint the theme's own `sidebar.css` and `menu.js` use for the drawer),
so the desktop reader sees exactly the tree the second list used to draw.
The theme's `sidebar.js` needs no change: collapsible buttons still sit in
their `<li>`, and its scroll-to-active already picks the first active item
with a visible box. `audit-build`'s mean-chrome budget (300 KiB) is the
gate against the tree coming back twice, and the browser suite pins the
shape (the unit nesting on a biology page, the first chapter as the first
visible link, one sidebar contact link).

## Media and text-answer components

The math books forbid file-backed images outright (content lint and build
audit). An image-dependent subject needs a sanctioned path, and it is one
narrow path rather than an exception: `npm run source:media`
(`tools/source/vendor-media.mjs`) reads each figure a chapter's modules
reference straight from the pinned checkout's commit (`git show`, so the
blobless clone fetches only those blobs), resizes to ≤800/≤1600 px without
upscaling, encodes WebP into `static/media/<book>/`, and records
dimensions, variants, source SHA-256, alt, caption, and a photo/diagram kind
in `data/media/<book>.json`. That manifest is the contract: the
`mediafigure` shortcode resolves `src="<book>/<stem>"` against it for
width/height/srcset and fails the build on an unvendored stem; the content
lint requires every `src` to be in it; and `audit-build` treats the
manifest as both the allowlist for `/media/**` and a floor (a listed file
missing from the build fails). Every other embedding form stays banned. On
the dark theme a diagram sits on a white plate and a photo is left alone,
driven by the manifest's kind and overridable per figure.

Three components serve prose subjects beside the math ones: `<text-in>`
(`layouts/shortcodes/textin.html`, `assets/js/components/text/text-in.js`),
a plain text field graded by `assets/js/lib/text/check-text.mjs` —
normalized exact match against the key plus an author-listed `accept` list,
deliberately without fuzzy tolerance (one answer besides right and wrong: a
classical name of the keyed compound, "ferrous chloride" for iron(II)
chloride, is told it is an older name — `older-names.mjs`, read by the
component's `gradeText` and by no gate); `<self-check>`
(`selfcheck.html`, `self-check.js`), a written response with a model
answer and rubric revealed by a native `<details>` and a self-mark that
writes only a live region, functional without JavaScript; and `<sort-bins>`
(`sortbins.html`, `sort-bins.js`), a categorize-into-bins exercise graded by
`assets/js/lib/text/check-sortbins.mjs` as the label→bin mapping, with
partial credit and no drag — click-to-pick-up, "Place here" per bin. All
three follow the fill-in's accessibility contract (named control before it is interactive, `role=status`
feedback, focus retained on success, honest no-JS state) and are covered by
the browser suite. Hextra's blue info callout fails AA for muted figure
captions and its own links; `assets/css/custom.css` fixes that ground only.

Headings may carry inline `$...$` math; Hugo's passthrough renders it in
the article, but the "On this page" rail (`toc.html`) and the sidebar's
in-page heading list (`sidebar.html`) print each heading's `.Title`
themselves, so both route it through the `mathtext` partial. A page's
front-matter `title` is plain text wherever it appears (`<title>`,
breadcrumb, pager, JSON-LD, the search index) and is written in Unicode
(`x²+bx+c`); `audit-build` fails any page whose chrome or `<h1>` prints a
raw `$...$` run, and `check-seo` fails a `<title>` that does.

The sticky navbar has two shapes. At the top of a page it is Hextra's full
bar — logo, title, the six shelves (flat from xl up, one "Library"
dropdown between md and xl), Home, About, search. Once the reader scrolls
into the article, `assets/js/navbar-compact.js` (imported by the components
bundle) marks `<html>` `ap-nav-compact` and `custom.css` takes the bar
away: what remains is a 3rem cluster pinned to the top-right corner — the
logo, the search box, and a "Scroll to top" button
(`layouts/_partials/navbar.html`, a site override of the theme partial that
adds only that button), plus the hamburger below md — sized and padded like
the "On this page" rail column, so from xl up it sits above that rail, over
space the article never uses, with the logo on the rail heading's left
edge. Scrolling back to the top — by hand or with the button — restores the
full bar; that button is the site's only scroll-to-top control (the theme's
rail button is dropped in the `toc.html` override, since a second,
opacity-hidden copy added a duplicate stop for keyboard and screen-reader
users). The sticky container keeps its 4rem in-flow height in both states
so the article never jumps at the threshold:
only the painted backdrop shrinks to the cluster, the rest of the
container's box passes pointer events through, the left sidebar rises to
the viewport top, and the rail's sticky offset moves up to meet the
cluster. Folded controls are `display: none`, so they leave the tab order
rather than lingering invisibly. The browser suite asserts both shapes and
axe-scans the compact cluster in both themes.

The "On this page" rail is one element at every width. Hextra renders it
only from xl (80rem) up — `hx:hidden hx:xl:block` — so phones and tablets
never had a heading list except the copy the phone drawer prints under the
active page. The `toc.html` override keeps the same `<nav>` in the DOM
below xl and `custom.css` ("On this page drawer") makes it a right-hand
off-canvas panel there: fixed beneath the navbar, the rail column's width,
slid in by the same transform, layer, and easing as the theme's own phone
drawer, `visibility: hidden` while closed. The navbar override adds the
button that opens it (`.ap-nav-toc`, hidden from xl up; the compact
cluster widens by one button where it is present), and
`assets/js/toc-drawer.js` holds the state and the accessibility contract
`menu.js` set for the left drawer: closed, the panel is inert and
aria-hidden; open, main, footer, and the left sidebar are inert behind a
click-to-close scrim, Tab cycles through the button and the panel's links,
Escape and any heading link close it, and the two drawers never overlap.
`assets/js/figure-enlarge.js` is the third piece of chrome that takes the
page over, and the first to use a native modal `<dialog>` (inert page,
focus containment, Escape and focus return come from the browser): the
viewer behind the "Enlarge figure" link that `mediafigure.html` puts under
every raster figure shown smaller than its file. The link is a real link to
the largest variant, so the feature degrades to "open the image"; the
dialog and its `<img>` exist only at runtime, which is why the build
audit's one-image-per-figure rule is unchanged. The same dialog shows a
book's **reference figure**: a book names one in its `_index.md`
(`reference:` — a label, the figure's page, its media stem, an alt), and
`toc.html` then prints a control for it in the rail's sticky bottom block on
every page of the book but the figure's own
(`layouts/_partials/utils/reference-figure.html`). Chemistry's is the
periodic table. The control is a real link to the page; with the script it
opens the figure in place, as does a link to that page in a section's body
(not on a landing page or among the appendices, where such a link is
navigation), and the dialog then carries a link to the page, where the
figure's content is also a text table.
`assets/js/reference-lookup.js` is the same idea for a **table appendix**:
a book's appendix page declares `lookup: true`, `toc.html` prints the
book's lookup pages as JSON on every section page
(`layouts/_partials/utils/reference-lookups.html`), and a body link to one
of them fetches the page and shows its content — heading and attribution
footer left behind — in a second modal `<dialog>` with a row filter
(`assets/js/lib/shared/lookup-filter.mjs`), the heading row sticky inside
the dialog's own scroller. Each appendix is fetched once per page view and
keeps its filter and scroll between openings. The link is a real link, so
no JavaScript, a modified click, or a failed fetch all mean "go to the
appendix".
`utils/toc-drawer.html` decides, for the button and the scrim alike,
whether a page has a heading list at all — a landing page with
`toc: false` gets neither. The browser suite drives the drawer at phone
and tablet widths, checks the hand-back to the inline rail past xl, and
axe-scans the open panel in both themes.

## Search

Pagefind 1.5.2 builds one global index from the completed `public/` tree.
Search is site-wide, not partitioned by book. The post-build checks verify
that the generated bundle loads and that representative content is indexed.

## Verification

`npm test` is the repository-wide checked-source gate; `npm run build`
creates a clean Hugo production build and the Pagefind index;
`npm run check:build` verifies the built artifact (routes, links, search
coverage and exclusions, the SEO surface, generated assets, the 20,000-file
ceiling); and `npm run ci` composes them with the replay gate and the
Playwright suites —
the GitHub workflow runs exactly that script, so the pipeline is encoded
once. What each gate contains is `package.json`'s `test`, `check:build`, and
`ci` scripts; this document
keeps only the two facts that are architectural:

- The gates that read the pinned CNXML (`AGENTS.md` "Commands", under `npm
  test`, names them) skip a bundle whose gitignored checkout is absent and say
  so. `npm test` itself never fetches upstream and stays offline; CI fetches
  the pinned checkouts as a step before the pipeline runs (cached on the lock
  file's hash) and sets `ATHENAEUM_REQUIRE_SOURCES=1`, so there they run
  strict instead of skipping. Without a fetched checkout — a fresh clone, or a
  local machine that skipped `npm run source:fetch` — the comparison is a
  no-op (the ledger and replay gates, which run everywhere regardless, still
  hold every key to its recorded verdict).
- The browser suites never measure a dev server: Playwright builds `public/`
  and serves it through `npm run serve:public` on its own port, 1319 — not
  the 1315 that command defaults to, where a session leaves a server up for
  screenshots and review (`playwright.config.mjs`) — and every spec
  refuses a page carrying a livereload script or unloaded stylesheets. Set
  `PLAYWRIGHT_SKIP_BUILD=1` when a current build already exists, or
  `BASE_URL` to test a deployment. `npm run test:e2e` drives the grader
  end-to-end through a real MathLive field (`tests/browser-check.spec.mjs`,
  light scheme only — its checks are colour-scheme-independent),
  `npm run test:a11y` runs axe-core against representative pages and graded
  component states in both schemes (`tests/accessibility.spec.mjs`),
  `tests/figures.spec.mjs` renders every page carrying a spec-first figure
  in both schemes and fails on any label outside its fitted viewBox, and
  `npm run test:browser` runs every suite in one server startup.
- The specs pick exercises by authored attributes (`data-answer`,
  `data-answer-form`, `data-question`, `data-config`), never by position, so
  a content edit can pull a fixture out from under them.
  `tools/build/browser-fixtures.test.mjs` (in `npm test`) resolves every such
  locator against the page's markdown and replays each typed text-in answer
  through `checkText`, so a re-keyed or reworded exercise fails in seconds
  instead of on the deploy run. When it fails, re-point the locator at the
  exercise as it now reads.

## Deployment

`wrangler.jsonc` publishes `public/` as static assets to the existing
production Cloudflare Worker named `athenaeum-populi`. GitHub Actions verifies
pull requests without deploying. A push to `main`, or an explicitly enabled
manual production run, can deploy only after the verification job succeeds.
There is no staging Worker. `.github/workflows/ci.yml` is the promotion
record: the verification job it runs is the gate, and a rollback is a redeploy
of the last passing commit.

## Change boundaries

The pinned Hugo, Hextra, KaTeX, MathLive, compute-engine, Pagefind, and Wrangler
versions are part of the tested architecture. Upgrade them deliberately and
as a coordinated change. Preserve stable published URLs, accessibility,
open-license attribution, global search behavior, and production-only
deployment safeguards.
