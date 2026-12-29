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

## The answer field and the grader

What the fill-in's field and the grader's engine do, for whoever changes
`fill-in.js`, `field-mending.mjs`, or `check-answer.mjs`. What an author does
about it is in `docs/subjects/math.md`, "Standing notes from the closures".

- **Leaving a fraction is the field's line, not a page's.** MathLive keeps the
  caret under the bar after `/`, so `(2,pi/3,2)` typed straight through puts
  `,2)` in the denominator, and `pi/2<=theta<=pi` the whole inequality.
  - While a denominator holds a loose comma, equals sign, or inequality sign
    the fill-in shows "Press the right-arrow key (→) to leave the fraction
    before typing a comma, =, or an inequality sign." under the field, before
    any Check (`assets/js/lib/math/fraction-caret.mjs`; typed in
    `tests/vectors-in-space.spec.mjs`). A + or − typed there has a line of its
    own where the key adds to or subtracts from a fraction over a number: "If
    the + or − comes after the fraction, press the right-arrow key (→) before
    typing it." No stem or typing line says it.
  - An exponent is the same trap and has the same line, "… to leave the
    exponent before typing …": after `e^y` the caret stays raised, so `e^y<=x`
    is `e^{y\le x}` and `e^x=1` is `e^{x=1}` (a one-digit exponent, `x^2=4`,
    leaves by itself). The upper limit of an integral or a sum is no exponent.
    A fraction's line comes first when both hold.
  - A subscript is the third trap and has the third line: after `c_1` the caret
    stays lowered, so `c_1e^5x+c_2e^-2x` typed straight through is
    `c_{1e^5x+c_{2e^{-2x}}}` and `c_1+c_2x` is `c_{1+c_{2x}}`; the right-arrow
    key or a space leaves it (`c_1→e^(5x)→+c_2→e^(-2x)`, the parentheses
    because an exponent takes one digit). While a subscript holds more than an
    index the fill-in shows "Press the right-arrow key (→) to leave the
    subscript before typing the rest of the term."
  - What an index cannot hold: an exponent or a subscript of its own; an equals
    sign or an inequality sign; a function with anything beside it, a fraction,
    or a root; a digit with a letter, a Greek letter, or a parenthesis after it
    (`1e`, `2x`), unless the letter is i, j, k, m, or n; a parenthesis that
    closes one opened outside; a sign of arithmetic after a number alone (`1+`,
    `0+h`) or among anything but digits and those five letters (`p+c`). So
    `a_{n+1}`, `a_{n-1}`, `a_{2n}`, `a_{1,2}`, `f_{xy}`, `r_{\min}`,
    `m_{\tan}`, and `K_{\text{sp}}` bring up nothing, the base of a logarithm
    is not read (the field opens it itself: `logx` is `\log_{x}`), and the
    limits of an integral, a sum, or a limit and the value under an evaluation
    bar are no subscripts. No fill-in key, accepted form, or displayed answer
    brings the line up. It comes before the other two: everything typed after
    the slip is in the subscript, so the retyping starts there.
  - A letter typed after a letter index cannot be told from a label (`y_px` is
    `y_{px}`), and a key with arithmetic on another index letter (`a_{p+1}`)
    needs that letter added to `subscriptHoldsTerm` first.
- **The on-screen keyboard has a subscript key.** A touch device has no `_`,
  and MathLive's own first layout keeps the subscript behind Shift on the
  exponent key and in the long press of x. The site's first layout
  (`assets/js/lib/math/keyboard-layout.mjs`, set once in `fill-in.js`) has the
  key under the exponent key, where MathLive has ∀ (∃ behind Shift; no answer
  on the site holds either), named "subscript" for a screen reader and in its
  tooltip. It lowers a box after what stands before the caret and puts the
  caret in it; the keyboard's right-arrow key leaves the subscript, and the
  line above comes up there as it does for a hardware keyboard. Tapped: c, the
  key, 1, the arrow is `c_1`. The e key of that layout writes the letter `e`,
  not MathLive's `\exponentialE`, on which the exponent key raised nothing (e,
  exponent, x came out `\exponentialE x^{}`). The box the exponent key opens
  keeps every key until the arrow, unlike a typed `^`: e, exponent, 5, x, the
  arrow is `e^{5x}`. The rest of the layout is MathLive's, copied because
  MathLive does not export it; `keyboard-layout.test.mjs` reads the installed
  MathLive's own and fails when the two differ in anything but those two keys,
  so copy the new one after an upgrade. The other three layouts are MathLive's.
  Entered on the keyboard alone, at 390 pixels wide, in
  `tests/on-screen-keyboard.spec.mjs`.
- **A sum is typed in the order it is read, and has a line of its own.** `sum`
  opens `\sum_{▢}^{▢}` with the caret in the UPPER limit (`int` and `prod` the
  same), and the right-arrow key or Tab goes upper, lower, out: `suminfty→n=0→`
  then the term. While a sum's lower limit is empty and the caret is in its
  upper limit the fill-in shows "Type the sum’s upper limit, then press the
  right-arrow key (→) to move to the lower limit." — the fourth line of
  `typingHelp`, and the first in precedence. The order a sum is read in works
  too, because the field sends three keys where they are meant
  (`assets/js/lib/math/field-mending.mjs`): `_` in the empty upper limit goes
  to the lower limit; `^` in the lower limit, or just after the sign, goes to
  the upper limit while that is empty; and the right arrow at the end of the
  upper limit leaves the sign when the lower one is already filled. So
  `sum_n=0→^infty→`, `sum_n=0^infty→`, and `int_0→^2pi→` are what they say. The
  line for a subscript does not read a subscript on nothing (first in the field
  or in a group) or under a capital sigma typed for the sign. The three keys
  read MathLive's model, which is not public; each read is guarded, and
  `tests/field-typing.spec.mjs` types them in Chrome. On the on-screen keyboard
  the sum with its limits is the long press of `+`, and the keyboard's arrow
  fills them, upper first; Shift and `+` is a bare `\sum` that takes no limits.
- **A parenthesis after a decimal is the field's to mend.** MathLive keeps `(`
  a bare character where digits and a decimal point stand before it (its
  repeating decimal, `0.1(3)`) and looks one place too far left, so `0.5cos(`,
  `0.5x(` and `2.5(` got the bare character; and it will not pair a `)` with a
  bare `(` when digits and one more thing stand between them. Together:
  `(0.5cos(8t)+1)` was `\left(0.5\cos\left(8t)+1\right)\right)`, `invalid`. No
  answer on the site is a repeating decimal in parentheses, so
  `field-mending.mjs` takes the bare `(` back as it is written and puts the
  pair there, the caret inside, as after an integer. The recorder mends its
  field the same way (`FillInElement.mendField`), so `keyboard-writings.json`
  records what a learner's field holds.
- **Eight more keys are the field's to mend** (`mendScriptKey` in
  `field-mending.mjs`). A letter, sign or parenthesis after a whole number in a
  function's exponent goes after the function: `sin^2x`, `csc^2(3x)`,
  `sin^-1(x/3)`; MathLive leaves a function's out of its one-digit exponents,
  and `\sin^{2x}` was `invalid`. The `_` of `log_4(…)` is dropped, `log` having
  opened the base, and the base is closed by the letter or parenthesis after
  it. A space straight inside parentheses does nothing (it left them:
  `(x sin x)`). A `)` or `]` typed in a fraction, a root or an exponent that
  ends its parenthesis is typed after it: `(cos(x/2)+1)` was `cos(x/2+1)`, and
  `e^(5x/2)→` did not leave the exponent. A slash after `10e-49` takes `49`
  alone, not scientific notation. `(` in the base that `log` opens is the
  argument's, a common logarithm (`2log(x)+3log(y)`; a base in parentheses is
  `log_(1/3)→`), and a space leaves the base (`4-log y`). A mixed number is
  typed with a space, `1 2/3`. A power goes beside a prime (`x'^2`). An arrow
  where none is needed does no harm: `sin^2→x` and `log4→x` give what they give
  without it. A multi-character exponent with a letter still takes its
  parentheses, on a function too (`sin^(2n)→`).
- **What the field writes round an answer is not part of it.** `[0,6]` comes as
  `\left\lbrack0,6\right\rbrack`, and the parentheses that hold an exponent or
  a numerator together while it is typed stay (`(ln3)/2`, `750e^(0.04t)`,
  `sin^(-1)`). `readKeyboard()` reads the brackets plain and drops parentheses
  round a WHOLE exponent, numerator or denominator. An order of
  differentiation, `f^{(4)}(x)`, keeps its own. Gate:
  `tools/verify/typed-intervals.test.mjs` grades every interval key as typed,
  and with the other bracket.
- **The re-expression lint checks the declared form BEFORE grading a
  candidate span through the engine**, because grading is value-then-form and
  the engine's `simplify()` effectively never returns on a conjugate radical
  quotient.
- **The engine can hang, and the grader routes around it.**
  Measured against the pinned 0.58.0 the engine has two distinct hang sites,
  and `ce.timeLimit` interrupts neither: `isEqual()` never returns once either
  operand keeps a radical-denominator quotient
  ($\tfrac{\sqrt{2}}{\sqrt{x}-\sqrt{3}}$ — against *any* comparand), and
  `simplify()` never returns on some differences of variable-radical
  expressions. `equivalent()` in `assets/js/lib/math/check-answer.mjs` routes both classes
  to bounded numeric sampling (see the guard banner there). A third
  `isEqual()` hang: a negative power over a symbol times a rational with no
  terminating decimal — `(6u)^{-3}`, `(3u)^{-2}`, `\tfrac13u^{-1}`, against
  any comparand; every negative power over a symbol is sampled too.
- **The engine's `isEqual()` guesses on a variable exponent too.**
  `\frac{9^n-8^n}{9^n}` against `1-(\frac{8}{9})^n` gave `correct` and
  `incorrect` from call to call. A pair in which BOTH sides hold a variable in
  an exponent is decided by sampling — unless a base is a negative constant
  (`(-1)^{n+1}`), which is real only at integers and keeps the engine's
  comparison: sampled, it refused `(-1)^{n-1}` for `(-1)^{n+1}`. `-\cos(n\pi)`
  for `(-1)^{n+1}` is `incorrect`; a hint never suggests it.
- **The sampler's own limits**. An expression with a variable in an exponent is
  evaluated unchopped (`.N()` turned a factor under 1e-10 into 0, and
  `6e^{-3x}(2e^x+9)` was `incorrect` against its own expansion); a sample point
  where an exponential is under 1e-10, or where a power passes $e^{\pm5000}$,
  is skipped (`4^{t^4}` never came back). A numeral tower or a long factorial
  (`9^{9^9}`) is read as no number.
- **An unnamed function in a key** (`3x^{2}f(x)+x^{3}f'(x)`). `isEqual()`
  called `f'(x)` equal to it. Each application, `f(…)` or `f'(…)`, is one
  unknown number, equal arguments the same one, and the pair is compared as any
  other: any arrangement is `correct`, any changed term `incorrect`.
- **The engine's `isEqual()` is wrong on a factorial over a letter.** It called
  `\frac{n}{n!}` equal to `n` and `\frac{(-1)^kx^k}{k!}` equal to `(-1)^kx^k`,
  and it floors a fraction under a factorial, so the usual sample points cannot
  read one either. A pair that writes `!` (or a binomial coefficient) over a
  letter is compared at whole-number values of those letters, every other
  letter at the usual points (`agreesAtWholeNumbers`). A key with `n!` needs no
  multiple choice for that reason. A stem that prints the unsimplified
  factorial quotient is still a multiple choice ("The engine evaluates
  factorials and finite sigma sums", in `docs/subjects/math.md`).
- **It guesses on sines and cosines of a large phase too.** It compares at 41
  random points in ±1000 to a tolerance of $10^{-10}$. A phase $kx$ then
  reaches $10^6$, where roundoff is that large, so a true identity in several
  letters came back equal on some calls and unequal on others
  (`\cos(kx-t)+\cos(kx-t+y)` against $2\cos\frac{y}{2}\cos(kx-t+\frac{y}{2})$).
  A pair that holds a sine, cosine, or tangent over a variable is decided at
  the grader's fixed points.
- **Its "equal" is refuted at a fixed point.** That tolerance is absolute, and
  a quotient over a high power is under it at every random point, so a wrong
  response was `correct` on some calls: `-\frac{9}{a^4b^2}` against
  `-\frac{9}{a^5b}`, and that key with `\text{m/s}` typed after it. At the
  grader's last step an "equal" is not taken where both sides have a finite,
  nonzero value at two fixed points and stand apart there
  (`apartAtFixedPoint()`); it decides nothing else. A side the engine gives as
  0 says nothing: it drops a factor under $10^{-10}$, so $b^{17}$ is 0 at
  $b=0.23$ where $b^9\cdot b^8$ is not. A wrong exponent is probed many times
  on any key with a fifth power or higher below the bar.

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

**An engine change is checked by a snapshot before and a compare after; every
existing figure must render byte for byte.** Before touching
`assets/js/lib/math/graph-core.mjs`, run
`npm run figures:snapshot -- <before.json>` (every `apfigure` body,
`mode="graph"` option, and legacy `data-spec` under `content/`, serialized
through `toSvgString`); after it, `npm run figures:compare -- <before.json>`
lists every figure whose SVG changed and exits 1 on any. Pass
`--exclude <path>` to both for a page being edited during the change. A
difference is a regression unless the change was meant to move that figure, and
each intended one is named in the run's report
(`tools/figures/figure-regression.mjs`).
