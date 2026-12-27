/**
 * Every named Chemistry lint, ruled for Physics.
 *
 * The lints in tools/lint/chemistry-*.mjs were written while Chemistry 2e
 * was authored and are dispatched for a Chemistry page only. University
 * Physics Volume 1 is built on the same page, so each was read and ruled on
 * December 23, 2026 (docs/subjects/physics.md, "The gates"):
 *
 *   on    — a rule about the page, its stems, hints, rubrics, footers,
 *           links, or units: it runs on a Physics page.
 *   off   — a rule about chemical notation or Chemistry's own data, with no
 *           counterpart in Physics; `why` says so in a few words.
 *   adapt — applies in substance, but its code names Chemistry or would
 *           refuse sound physics; `why` says what must change. It does NOT
 *           run on Physics until it is adapted and its ruling moved to `on`.
 *           The 33 lints first ruled `adapt` were adapted the same day
 *           (their `why` opens "Adapted"; tests in physics-lints-a.test.mjs
 *           and physics-lints-b.test.mjs), so the state is for a lint a
 *           later Chemistry or Physics run adds.
 *
 * tools/lint/lints-leaks.mjs runs, on a Physics page, the lints ruled `on`
 * that are also on for Chemistry. The test beside this file fails when a
 * lint is added to a Chemistry registry without a ruling here, so a new
 * check is never parked behind the finished book.
 */
export const PHYSICS_LINT_RULINGS = Object.freeze({
  // chemistry-ch12.mjs
  "order-closing": { ruling: "off", why: "Reaction orders are chemical kinetics; no Physics counterpart." },
  "hand-arrow-in-stem": { ruling: "off", why: "It is a rule for writing chemical reactions." },
  "percent-closing": { ruling: "on", why: "House wording of a percent closing; nothing chemical in the code." },
  "display-unit-spellings": { ruling: "on", why: "General unit consistency; it reads d, h, min, s, g, L, all but the last common in Physics." },
  "minus-in-word": { ruling: "on", why: "Form rule on characters; code is general." },
  "redundant-unit-closing": { ruling: "on", why: "General stem rule; units read are minutes, seconds, hours, or any \"How many <unit>\"." },
  "cloze-leak-both-ways": { ruling: "on", why: "General answer-leak rule through directlyAboveLeak; its formula branches need an answerForm and stay inert." },
  // chemistry-ch12c.mjs
  "italic-species-in-items": { ruling: "on", why: "Adapted December 23, 2026: An italic capital in an item is a quantity or labelled point and is math, the mass *M* included; a text-in is not read, since it takes no $ math." },
  "italic-quantity-in-headings": { ruling: "on", why: "Adapted December 23, 2026: Every single italic letter in a table heading or caption is math, including *M*, (*g*), and *x*-component." },
  "function-name-outside-math": { ruling: "on", why: "General math-typesetting rule." },
  "punctuation-in-inline-math": { ruling: "on", why: "General typesetting rule; no chemical content." },
  "punctuation-in-display-math": { ruling: "on", why: "General typesetting rule; no chemical content." },
  "unlinked-section-reference": { ruling: "on", why: "Adapted December 23, 2026: Reads and links the sections of the page's own book." },
  "gas-constant-unit": { ruling: "on", why: "General unit form; nothing depends on Chemistry." },
  // chemistry-ch13.mjs
  "appendix-link-imperative": { ruling: "on", why: "Adapted December 23, 2026: Reads the page's own book's appendix links and that book's bundle for the source's own imperative." },
  "upright-state-symbols-in-stems": { ruling: "off", why: "State symbols of chemical formulas." },
  "upright-state-symbols-in-body": { ruling: "off", why: "State symbols of chemical formulas." },
  "markup-in-description": { ruling: "on", why: "A description is plain text on any book." },
  "repeated-sentence-in-stem": { ruling: "on", why: "General stem rule." },
  "symbol-given-number-in-math": { ruling: "on", why: "Adapted December 23, 2026: One symbol given a number, with or without a unit, leaves the math; equations (including products such as mg = 98 N) and a unitless zero stay all math." },
  "direction-options": { ruling: "on", why: "Adapted December 23, 2026: The options are the directions the stem names, in its order; \"neither\" or \"no change\" only last." },
  // chemistry-ch13b.mjs
  "sign-outside-variable-math": { ruling: "on", why: "Adapted December 23, 2026: Also reads vectors, unit vectors, Greek letters, and the masses *m* and *M*." },
  "dangling-checkpoint": { ruling: "on", why: "Adapted December 23, 2026: A final \"a\" passes after a digit, an operator, or \"acceleration\", and after is/equals only where the model answer sets a as a symbol there." },
  "unbalanced-checkpoint": { ruling: "on", why: "General rubric rule." },
  "overlapping-checkpoints": { ruling: "on", why: "General rubric rule through tools/lib/rubric-run.mjs, which reads Greek, signs, and fractions; \\vec and \\hat reduce to their letters." },
  "source-note-splits-lead-in": { ruling: "on", why: "General page-order rule." },
  "written-ask-over-number-field": { ruling: "on", why: "General stem rule." },
  "stem-premise-checkpoint": { ruling: "on", why: "General rubric rule, already on for the life-sciences books (CH13B_LINTS_LIFE_SCIENCES)." },
  // chemistry-ch14.mjs
  "logarithm-by-sig-figs": { ruling: "off", why: "The closing it reads is only pH/pOH/pK." },
  // chemistry-ch14b.mjs
  "added-closing-undisclosed": { ruling: "on", why: "Adapted December 23, 2026: Footer clauses are read by the names Check Your Understanding, Conceptual Questions, Problems, Additional Problems, Challenge Problems; items under a ## heading of one of those groups are practice; no Draw reading." },
  "selfcheck-answers-later-item": { ruling: "on", why: "General answer-leak rule; its equation branch needs answerForm \"equation\" and is inert." },
  "in-chapter-reference-without-section": { ruling: "on", why: "Adapted December 23, 2026: Logic unchanged; neutral example." },
  "bullet-in-formula": { ruling: "off", why: "Hydrate formulas; no Physics counterpart." },
  "next-section-reference-without-section": { ruling: "on", why: "Adapted December 23, 2026: Logic unchanged; neutral example." },
  // chemistry-ch14c.mjs
  "hint-prints-key-word": { ruling: "on", why: "Adapted December 23, 2026: Logic unchanged; Chemistry example dropped." },
  "percent-closing-wording": { ruling: "on", why: "House wording; useful for percent uncertainty in Chapter 1." },
  "hint-plain-molar-unit": { ruling: "off", why: "Molarity; Physics 1 has no such unit." },
  "generic-species-upright-in-body": { ruling: "off", why: "Unnamed acids and bases; nothing in Physics." },
  "answer-graded-opening": { ruling: "on", why: "Source-note form shared by any book on the skeleton." },
  "heading-depth-off-source": { ruling: "on", why: "Adapted December 23, 2026: Logic unchanged; Chemistry example dropped. Silent on a page until it is in data/openstax/source-map.json." },
  // chemistry-ch15.mjs
  "sub-in-textin-question": { ruling: "on", why: "Adapted December 23, 2026: Logic unchanged; the example is \"Kc\", \"v0\"." },
  "selfcheck-question-unpunctuated": { ruling: "on", why: "General stem rule." },
  "unbraced-exponent": { ruling: "on", why: "General KaTeX rule." },
  "concentration-from-logarithm-exact": { ruling: "off", why: "pH, pOH, and K_w only." },
  // chemistry-ch16.mjs
  "closing-names-symbol": { ruling: "on", why: "A stem-form rule with no Chemistry data in its code." },
  "unlinked-section-in-stem": { ruling: "on", why: "Adapted December 23, 2026: A plain \"Section N.M\" in a stem is a hit only where that page exists in the page's own book, and the message gives that book's path." },
  "entropy-unit-form": { ruling: "on", why: "Adapted December 23, 2026: A unit per mole and per kelvin is written J/(mol K) everywhere but in the page's own book's appendices." },
  "equilibrium-symbol-case": { ruling: "off", why: "Equilibrium constants are Chemistry's own symbols; Physics has none." },
  "key-on-linked-page": { ruling: "off", why: "Code adapted December 23, 2026; Stays off as in Chemistry (not in CH16_LINTS_ON; it reads a number without its unit, and stem-link-prints-key covers most of it); its links now resolve in the page's own book." },
  // chemistry-ch17.mjs
  "figure-below-resolves": { ruling: "on", why: "Adapted December 23, 2026: A \"figure … below\" needs a mediafigure or an apfigure after it; on Physics \"the image is below the axis\" (verb of place + object) is not a pointer." },
  "question-asked-twice": { ruling: "on", why: "A stem rule on words alone." },
  "repeated-stem": { ruling: "on", why: "Adapted December 23, 2026: An apfigure between two identical \"in the graph above\" stems makes two asks." },
  "upright-state-in-textin-stem": { ruling: "off", why: "State symbols are chemical notation." },
  "number-field-asks-choice": { ruling: "on", why: "A rule about parts of one exercise; the code reads sentences only." },
  "section-potential-agrees-with-appendix": { ruling: "off", why: "Reads Chemistry's Appendix L (APPENDIX_L, line 111); Physics has no half-reactions." },
  "half-reaction-display-agrees-with-appendix": { ruling: "off", why: "Chemistry's Appendix L and half-reactions only." },
  "body-equation-balances": { ruling: "off", why: "Reads \\ce reactions only; Physics has none." },
  "hint-names-operation": { ruling: "on", why: "Adapted December 23, 2026: A hint that names the item's arithmetic is refused; \"head to tail\"/\"tip to tail\"/\"tail to tip\" and \"add/subtract the vectors\" are not, unless the phrase prints a number or names magnitudes, lengths, or components. Confirmed as it stands December 23, 2026 (Derek): the bare \"add the components\" is held by the checker, not by this lint." },
  "footer-quotes-textin-key": { ruling: "on", why: "A footer rule on words alone." },
  // chemistry-ch17b.mjs
  "list-members-key-in-body": { ruling: "on", why: "Adapted December 23, 2026: The rule runs with no element names off Chemistry, so N and W are not nitrogen and tungsten." },
  "footer-prints-choice-key": { ruling: "on", why: "A footer rule on words alone." },
  "atomic-mass-note-placement": { ruling: "off", why: "It matches one fixed sentence about atomic masses." },
  "array-subscript-before-hline": { ruling: "on", why: "A TeX layout rule for any book." },
  // chemistry-ch18.mjs
  "spectator-ions-closing": { ruling: "off", why: "Ionic equations only." },
  "stem-link-prints-key": { ruling: "on", why: "Adapted December 23, 2026: A stem's link is followed into the page's own book." },
  "corrected-key-source-value": { ruling: "on", why: "It selects register entries by page path and works for any book." },
  // chemistry-ch18b.mjs
  "contradicted-state-symbol": { ruling: "off", why: "State symbols on formulas only." },
  "geometry-accept-set": { ruling: "off", why: "Its table is molecular shapes." },
  "landing-description-sections": { ruling: "on", why: "It tests only _index.md and the landing form, with no book path." },
  "stale-unwritten-clause": { ruling: "on", why: "Adapted December 23, 2026: \"not yet written\" is checked against the page's own book." },
  // chemistry-ch19.mjs
  "source-note-before-introduced-figure": { ruling: "on", why: "Page order only, with no Chemistry path or words." },
  // chemistry-ch20.mjs
  "rubric-lowercased-symbol": { ruling: "on", why: "The rubric rule covers any capital symbol, and it helps with F, N, or vector A." },
  "stem-prints-sibling-key": { ruling: "on", why: "Reads exercise parts and words; its one nuclear-particle exemption is harmless." },
  "recall-hint-without-section": { ruling: "off", why: "Keys are read against molecular shapes and hybridizations only." },
  "ion-drawing-without-bracket-clause": { ruling: "off", why: "Lewis drawings of ions only." },
  "ce-greek-before-plus": { ruling: "off", why: "\\ce only; inert on Physics." },
  // chemistry-ch21.mjs
  "chapter-link-elsewhere": { ruling: "on", why: "Adapted December 23, 2026: Topics are matched to the page's own book's chapter landings on disk; a link to a chapter with no landing yet is not read." },
  "topic-chapter-without-section": { ruling: "on", why: "Adapted December 23, 2026: The message names a chapter of the page's own book, or none." },
  "typing-example-is-sibling-key": { ruling: "off", why: "Nuclide typing only." },
  "nuclear-step-unnamed": { ruling: "off", why: "answerForm nuclear only." },
  "body-link-appendix-row-key": { ruling: "on", why: "Adapted December 23, 2026: Reads the page's own appendices marked lookup: true (every letter while the profile's lookupLetters is empty), with four-letter and capitalized three-letter row names (Moon, Mars, Sun)." },
  "key-term-alias-before-dash": { ruling: "on", why: "A Key-terms form rule." },
  "hint-prints-sibling-accept": { ruling: "on", why: "A hint rule on words alone." },
  // chemistry-ch21b.mjs
  "half-life-against-appendix-m": { ruling: "off", why: "Nuclides and Chemistry's Appendix M (APPENDIX_M, line 65)." },
  "section-reference-unlinked": { ruling: "on", why: "Adapted December 23, 2026: Reads any profiled book's page against that book's sections." },
  // chemistry-consolidation-a.mjs
  "cloze-hint-reread": { ruling: "on", why: "The filler-cloze form, with no Chemistry in the code." },
  // chemistry-consolidation-b.mjs
  "nuclear-stem-typing-sentence": { ruling: "off", why: "answerForm nuclear only." },
  // chemistry-consolidation-c.mjs
  "ligand-abbreviation-not-in-stem": { ruling: "off", why: "Coordination formulas only." },
  "hybridization-label-digits": { ruling: "off", why: "Hybridization labels only." },
  // chemistry-consolidation-d.mjs
  "address-with-parenthesis": { ruling: "on", why: "Any book's link checker cuts such an address short." },
  // chemistry-display-sign.mjs
  "display-sign": { ruling: "on", why: "Adapted December 23, 2026: Only \"a zero key's display prints no sign\" is held; neither the \"+\" demand nor its reverse is made." },
  // chemistry-links.mjs
  "dead-link-undisclosed": { ruling: "on", why: "Adapted December 23, 2026: Reads the book's own register (missing = empty) and names its own command." },
  "webp-footer-clause": { ruling: "on", why: "Adapted December 23, 2026: Every numbered page with a mediafigure; an apfigure is not counted." },
  // chemistry-source-note.mjs
  "corrected-key-note-template": { ruling: "on", why: "Adapted December 23, 2026: Appendix links A–G and Section 1.6 of Physics 1; off Chemistry the section may also be named in plain text, since the chapter 2 pilot precedes Section 1.6 (section-reference-unlinked asks for the link once it is written). On Physics the note is also refused the words sign, direction, opposite, and reversed after the quantity it names (decided December 23, 2026)." },
  "corrected-key-last-digit": { ruling: "on", why: "Written for this book, December 26, 2026: a corrected key is last-digit:0 with the source's rounded print in accept." },
  "source-note-before-display": { ruling: "on", why: "Page order only." },
  // chemistry-page.mjs
  "nuclide-closing": { ruling: "off", why: "Nuclide keys only." },
  "stem-unpunctuated": { ruling: "on", why: "A stem rule with a unit-aware exception." },
  "description-ending": { ruling: "on", why: "Adapted December 23, 2026: \"— adapted from OpenStax University Physics Volume 1, Section N.M.\"." },
  "first-figure-not-eager": { ruling: "on", why: "Adapted December 23, 2026: Sections and chapter landings; the first raster is eager even after an apfigure." },
  "underlined-item-unnamed": { ruling: "on", why: "An accessibility rule for any stem." },
  "choice-opens-with-blank": { ruling: "on", why: "A stem rule for any book." },
  "tilde-outside-math": { ruling: "on", why: "A typography rule for any book." },
  "key-terms-form": { ruling: "on", why: "The glossary's form is the page's, for both books (December 23, 2026)." },
  "strong-reactant-arrow": { ruling: "off", why: "Acid–base equation keys only." },
});

/** Does this named lint run on a Physics page? */
export const runsOnPhysics = (name) => PHYSICS_LINT_RULINGS[name]?.ruling === 'on';
