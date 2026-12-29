# Physics — rules inherited from Chemistry

This page states, once, every rule Physics 1 takes from five sections of
`docs/subjects/chemistry.md`: "The section page, in order", "Exercises",
"Notation", "Measured quantities", and "Figures". A Physics author or checker
reads it instead of those sections; where it and `docs/subjects/physics.md`
differ, `physics.md` wins. `chemistry.md` stays the original: a rule changed
there is changed here too. The rows under "Shape rows", and "Graph readings",
are not here and are read in `chemistry.md` on demand.

The instances are Chemistry 2e's. A section number in one ("4.2"), a link,
and an appendix letter are that book's (but for the appendix specimens of
"The section page, in order", 9, and a letter called Physics 1's), and a
Physics page names and links its own; a "Check Your Learning" is a Check Your Understanding. Chemistry's
conversion factors are its Appendix C and Physics 1's Appendix B; its
constants are its Appendix D and Physics 1's Appendix C; its periodic table
is its Appendix A and is in Physics 1's Appendix F. Its Appendices E to M
(water, acids and bases, thermodynamic data, equilibrium constants, electrode
potentials, half-lives) have no counterpart in Physics 1. A section in
quotation marks with no file named is on this page.

## The section page, in order

The page is the life-sciences section page (`chemistry-inherited.md`, "The
page") — objectives callout, body with one `##` per CNXML `<section>`, bold
`<term>`s, feature boxes as callouts, `mediafigure`s, Markdown tables, `##
Summary`, `## Key terms`, `## Practice`, the attribution footer — with these
differences:

1. **Feature boxes.** Which boxes are a `callout type="info"`, and which an
   `equationbox` or a `titledbox`, is `physics.md`'s, "Worked examples and
   body claims". The callout's first line is the printed box name in bold,
   then the note's own `<title>` in italics:

   | `<note class>` | First line |
   |---|---|
   | `link-to-learning` | `**Interactive**` (`physics.md`, "Interactive boxes and simulations"; no title; **the link covers the noun phrase that names the destination**, with the source's words that describe it: "a [video of the complex mixture of compounds present in *aqua regia* dissolving it into solution](…)") |
   | `problem-solving` | `**Problem-Solving Strategy.** *Title.*` |

2. **Worked examples.** The form of an example, and of the Check Your
   Understanding after it, is `physics.md`'s, "Decided", 1, with the bold
   run-ins `**Strategy.**`, `**Solution.**`, and `**Significance.**`. Every
   display equation of the solution is transcribed. A "reason" the solution
   gives is a claim to test ("Source defects").
3. **A display equation row fits the column** (44rem, about 60 rendered
   characters). A longer row is broken — the result and any "(round to …)"
   parenthetical on their own aligned row, or the parenthetical moved to
   prose (browser test `tests/browser-check.spec.mjs`: at desktop width; at 390
   px the row scrolls). Which rows are broken for a phone is `physics.md`'s,
   "Stems, closings, and displays".
4. **Tables.** A table's title is a bold line directly above the table; a
   table footnote is a sentence directly below it, marked `*`, `†`, `‡`, `§`
   in the order the notes first appear (written `\*` for the first). The
   source's numbered markers are not kept. A cell the source sets on two
   lines keeps them with `<br>` (9.1).
5. **`## Summary`** is the module's "Key Concepts and Summary" section
   (titled "Summary" in a Physics module), one bullet per source paragraph or
   list item.
6. **`## Key equations`** stands on the Chapter Review page alone
   (`physics.md`, "Decided", 4, and "The Chapter Review page"). A `###`
   heading under `## Practice` drops the objective's closing period (lint
   `practicePeriodHeadings`); the objectives callout keeps the source's
   punctuation.
7. **`## Key terms`** is the module's glossary in its CNXML order, every
   definition ending with a period (lint `lintLeaks`; the footer does not
   disclose the added periods), an alias roman and outside the bold (lint
   `lintLeaks`: an "(also, …)" inside the bold, or set in `*`/`_` emphasis where
   it directly follows the dash; a starred headword's entry, an alias after
   another parenthesis, and an alias in other words are read): `- **solution** —
   (also, homogeneous mixture) combination of …`.
8. **The pooled end matter of the PDF** (Key Terms, Summary, and Exercises
   printed once at the chapter's end) is each module's own in the CNXML, and
   that is where the page takes it from; what only the chapter has is
   `physics.md`'s, "Decided", 4.
9. **Small conventions every page follows.**
   - The frontmatter description ends "— adapted from OpenStax University
     Physics Volume 1, Section N.M." (lint `description-ending`).
   - The page's first figure, and only it, is `eager="true"` (lint
     `first-figure-not-eager`), the first raster where an `apfigure` stands
     before it.
   - A reference to a numbered figure or table in running text becomes a
     describing phrase ("the table of densities of common substances"), and a
     bare parenthetical one — the source's "(Figure 2.16)" — is "(shown in the
     figure below)", or "the photograph", "the table".
   - **A reference to another section is a link to that section's page**: the
     section named by number and title, the absolute site-root path as its
     target, `[Section 5.1 Energy
     Basics](/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/)`,
     in the body, in an example, in a Source note, and in an exercise stem
     alike, with what is meant there named in words beside it ("the table of
     specific heats of common substances in [Section 5.1 Energy Basics](…)").
     The footer says "each reference to another section of this book linked to
     that section's page".
   - A section whose page is not written yet is named the same way in plain
     text, and the run that writes that page links it (a rule of Physics 1's
     own, with no original in `chemistry.md`; lint
     `section-reference-unlinked`: a plain "Section N.M" in a body, a Source
     note, a caption, or a stem, where that section's page is on disk; the
     footer's changes-list and a hint are not read).
   - **A reference to an appendix is a link to the appendix's page** in the
     same places, `[Appendix
     B](/physical-sciences/physics-1/appendices/b-conversion-factors/)`. The
     footer says "the reference to Appendix B linked to its page in this
     book".
   - A hint may name an appendix or a section but takes no link ("Hints").
     **A hint names the section that teaches what the item needs and this page
     does not** — a definition as well as a constant or a table (11.1's
     force-name items need Section 10.1's forces, and the attraction of an ion
     for a polar molecule, which Section 11.2 defines).
   - **A reference to a whole chapter is resolved to the section meant**: the
     source's words stay and the section follows in parentheses as a link —
     "the chapter on thermochemistry ([Section 5.3 Enthalpy](…))" — never a
     link to the chapter's landing page (lint `chapterLandingLinks`; a link
     that names the chapter's opening figure, which is only on the landing, is
     the exception). Where the reference already stands inside a parenthesis,
     the link follows a comma instead of a second parenthesis ("(an exothermic
     change, as discussed in the chapter on thermochemistry, [Section 5.1
     Energy Basics](…))").
   - "Later in this chapter" and its like are resolved the same way, and to
     "(earlier in this section)" where the passage is on the page (lint
     `in-chapter-reference-without-section`: "earlier" or "later in this
     chapter"; `next-section-reference-without-section`: "the next section"; a
     plural is read).

   **Where the content asks the learner to consult what an appendix holds,
   the words are linked to that appendix even where the source links
   nothing.** A stem, an example, or a body sentence that sends the learner
   to a table the page itself does not show — a conversion factor or a
   constant the page's own tables lack — links the phrase that names the
   thing, in the source's words and nothing added: `Consult a [table of
   integrals](/physical-sciences/physics-1/appendices/e-mathematical-formulas/)…`.
   **Where the stem has no words that name the thing, it takes one linked
   parenthesis** after the source's stem, before the closing sentence:
   "(Conversion factors are in [Appendix B](…).)". A hint may also name it,
   never alone. A worked example using an unprinted constant takes the
   parenthesis too (14.6). Every appendix needs its link on each item that
   needs it, since each item is answered on its own. **A link to a table
   appendix opens the table over the page**: the appendices that declare
   `lookup: true` (`physics.md`, "Decided", 6) open from a body link of a
   section page in a dialog with a "Filter rows" field. The stem takes the
   link, in the source's words, and no sentence is added about the dialog or
   the filter. The footer says where the words were linked: "the words “table
   of integrals” linked to Appendix E, the source linking nothing there". A
   link is not a word of the stem: the source gates read the stem without it
   (test `tools/verify/physics-chapter-7-shapes.test.mjs`).
10. **What the page adds to the source's body.** The body is the source's
    text, and four things only are added to it, each named in the footer:
    - a `*Source note:*` paragraph ("Source defects and Source notes");
    - the line on how to type a vector or a dimension, above the first item
      that asks for one (`physics.md`, "Answer shapes");
    - **a sentence the section's own exercises need and nothing on the page
      gives**: a method no example shows, or a datum no table prints (1.6
      keys 161 in.³ to liters and never raises a conversion factor to a
      power, and its table lacks the quart–ounce and gallon–quart relations
      two exercises need: the page adds one sentence on a unit raised to a
      power, illustrated with units no exercise uses, and one that points to
      Appendix C, linked). One or two plain sentences, in the body where the
      method belongs, never in a hint ("a hint is not where a needed number
      lives") and never a sentence that works an item's own numbers;
    - **a worked example of the book's own, brought forward from the section
      that prints it**, where this section's exercises ask for a method its
      own examples never work and a later section's example does: 4.2 asks
      for basic-solution balancing and works none, so Section 17.1's example
      "Balancing Equations for Redox Reactions in Basic Solutions" is placed
      after 4.2's acid example, its equations the source's, its step text
      4.2's, with a Source note saying where it comes from. The later section
      keeps its example when it is authored. Never an example the author
      writes: its answer would be author-derived.

Originals: chemistry.md "The section page, in order".

## Exercises

**Every keyed source exercise reaches the page, one component per lettered
part, in source order within its objective group. The unkeyed exercises are
omitted, and the footer says how many.** What an item is built on is
`physics.md`'s, "Decided", 3. A Check Your Learning's stem includes the
display equations between its paragraphs (a Hess's-law check prints its
reactions as equations).

The component follows the SHAPE of the source's keyed answer. The table names
each Chemistry shape a Physics chapter can meet; what to build for it is its
row under `chemistry.md`, "Shape rows", or the row of that shape under
`physics.md`, "Answer shapes", **read on demand**: the rows the run facts
list for the section ("Reading list"), every row they cite, and the row of
any other shape a keyed answer fits. A row is cited by name: the `number`
row. **A Chemistry row other than `number`, `count`, `closed-set`, `yes-or-no`,
`choice-with-reason`, `name-or-level-per-part`, `two-units`,
`several-quantities`, `quantities-in-one-sentence`, `explanation`, `drawing`,
`graph-reading`, and `sortbins` is used only after the parent rules.**

| Row | The keyed answer is |
|---|---|
| `number` | one measured or computed number |
| `count` | a count ("how many significant figures", "how many protons"), or an exact zero the answer reaches from counts ("ΔS = k ln 4/4 = 0", "0 J/K") |
| `named-notation` | a number in a named notation ("in exponential notation") |
| `closed-set` | one of a closed set the stem or its figure names (physical or chemical; element, compound, or mixture; exact or uncertain; an inch, a foot, a yard, or a mile; Archer W, X, Y, or Z) |
| `direction` | the direction a reaction proceeds or an equilibrium shifts ("proceeds left", "forward", "shift toward the reactants") |
| `judgment-with-number` | a judgment the key supports with a number ("yes; weight = 89.4 kg") |
| `two-units` | a number in each of two units the stem asks ("1310 J; 313 cal"), or one value printed twice ("41,360 J/mol or 41.4 kJ/mol", "37 g (0.27 mol)") |
| `choice-with-reason` | a choice from the stem's set with a reason ("law (states a consistently observed phenomenon…)"; "increased, because…") |
| `two-categories` | a choice that can name two of the stem's categories ("symbolic, microscopic") |
| `prefix-factor` | an SI prefix's factor ("× 10⁻²") |
| `unit-name` | the name of a unit that is one word or a counted word ("meters", "kilograms", "square meters", "cubic meters") or of a prefix ("centi"); its `accept` holds no symbol (`physics.md`, the `prefixed-quantity` row) |
| `compound-unit` | a unit that is a quotient or a product ("meters/second", "kilograms/cubic meter"), or one whose degree sign is the point ("kelvin", never "°K") |
| `ordering` | an ordering ("Rb < Li < N < F", "Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺") |
| `comma-ordering` | an ordering the source prints with commas ("H, C, N, O, F" for "…in order of increasing electronegativity: C, F, H, N, O") |
| `tied-ordering` | an ordering whose members the page's own data tie (7.2: H and P, both 2.1 in the electronegativity figure) |
| `one-sentence-several-parts` | one sentence answering several lettered parts ("(a) is a π bond with a node along the axis connecting the nuclei while (b) and (c) are σ bonds that overlap along the axis.") |
| `yes-or-no` | a yes or no that opens the answer ("No, two of the p orbitals …"; "Yes, fluorine is …") |
| `count-per-label` | one count per label the stem names ("x. 2, y. 2, z. 2" for three orbitals drawn (x), (y), (z)) |
| `count-beside-labels` | a count said beside labels that are no numbers ("n = 4", "The five degenerate 3d orbitals", "15 (5A)") |
| `lettered-choice` | a choice the answer names by its LETTER among the stem's lettered parts ("(a) Mg (b) Si (c) S (d) Both Mg and S (e) Both Si and S" → "Although both (b) and (c) are correct, (e) encompasses both and is the best answer.") |
| `lone-letter` | a lone letter answering a lead-in that asks for THE one part at an extreme ("For which of the following substances is the least energy required …? (a) MgO … (e) MgF₂" → "(d)") |
| `list-members` | members of the stem's unlettered list, named by the answer ("…isoelectronic with Br⁺: Se²⁺, Se, As⁻, Kr, Ga³⁺, Cl⁻?" → "Se, As⁻") |
| `several-at-once` | several of these at once ("calcium, Ca"; "ionic, Ba²⁺, O²⁻"; "molecular C₂H₂, empirical CH"; an equation and a mass) |
| `sorted-list` | a list sorted into the stem's categories by one answer sentence, the stem unlettered ("Ionic: KCl, MgCl₂; Covalent: NCl₃, ICl, PCl₅, CCl₄") |
| `sorted-by-sentences` | a list sorted into the stem's categories by SENTENCES, each opening with its members ("P, I, Cl, and O would form anions because they are nonmetals. Mg, In, Cs, Pb, and Co would form cations because they are metals.") |
| `sortbins` | one of the stem's own categories for each of TEN OR MORE short lettered parts — names or formulas, each sorted into the categories the lead-in lists ("(a) metal, inner transition metal; (b) nonmetal, representative element; …" for ten elements) |
| `sorted-by-letter` | the parts sorted by LETTER under the stem's categories ("ionic: (b), (d), (e), (g), and (i); covalent: (a), (c), (f), (h), (j), and (k)") |
| `names-parts` | an answer that NAMES parts instead of answering each ("Only (b)"; "(a), (b), (c), (d), and (e)") |
| `name-or-level-per-part` | a name or a level for each lettered part where the stem names no set ("ion-dipole forces; dipole-dipole forces; dispersion forces; …" for "Indicate the most important types of intermolecular attractions…"; "high conductivity (solute is an ionic compound …); … nonconductive (…); low conductivity (…)") |
| `amounts-per-part` | amounts answered for each part of another exercise ("0.435 mol Na, 0.217 mol Cl₂, 15.4 g Cl₂") |
| `several-quantities` | two or more quantities ("5371 °F, 3239 K"; a range; a ratio) |
| `sentence-with-symbols` | a sentence or two that hold symbols among their words ("Al will form a cation with a charge of 3+: Al³⁺, an aluminum ion. Carbon will form an anion with a charge of 4−: C⁴⁻, a carbide ion.") |
| `explanation` | an explanation, a list, a description, "answers will vary" |
| `graph-reading` | a value estimated from a graph ("About 12.5 L", "about 17–18 mL", "~18 mL") |
| `quantities-in-one-sentence` | several quantities asked in one sentence with no lettered parts ("What is this pressure in atmospheres, in millimeters of mercury, in kilopascals, and in bar?") |
| `drawing` | a drawing |
| `drawing-and-words` | a drawing and words ("eight electrons: [symbol]"; "[structure] In this case, the Lewis structure is inadequate …") |
| `drawings-and-choice` | drawings for each part and a choice among the parts named in the last part's answer (7.4: "(a) [CO₂] (b) [CO] CO has the strongest carbon-oxygen bond …") |

**Multiple choice stays open.** Where a keyed answer is a choice among things
the stem itself prints — its categories, its lettered parts, the reactants of
its reaction, yes or no to its question — the item is a `multiplechoice` (or,
for ten or more short parts sorted into the stem's categories, one `sortbins`
per classification: the `sortbins` row), auto-graded, and never falls back to
a `selfcheck` because a gate cannot yet read the form: the gate is taught the
form, with a test. The options are the stem's own set, in its order, the key
the source's — never a distractor the author invented. Two rows name their
distractors and are the only exceptions, `compound-unit` and `rate-chain`
(Chemistry's row); an author adds no third. Where the stem names no set, two
rows say where the options come from, and no author takes a set from anywhere
else: `reaction-type` (Chemistry's row; the section's own) and
`name-or-level-per-part` (the exercise's own answers), beside those
`physics.md` names ("Answer shapes", "Several questions in one stem").

**An `accept` member is one of two things.** (What a cloze takes is
`physics.md`'s, "The practice floor and fillers"; what a number, a vector, or
an expression takes, its row and "The figures of a measured key".) It is
**another name or form of the answer that the module itself prints** for the
same thing — a synonym, a second name for a compound or a group, an
abbreviation (never a unit's or a prefix's symbol: `physics.md`, the
`prefixed-quantity` row): 2.5's "oxygen group" beside the key
`chalcogen` — never one the author knows from elsewhere, never one the stem
prints, and never one the module calls out of date. Or it is **the key's own
words spelled another way that the grader does not fold**, which no module
needs to print: a British spelling outside the grader's three element folds
(`metres`, `metres squared` — the grader reads sulph- as sulf-, aluminium and
caesium, and nothing else), an irregular plural or singular, the closed or
open form of a compound word (`oxy acid` beside `oxyacid`), the blank's
phrase with its head noun (`physics.md`, "The practice floor and fillers"), or
another form of the key's own word that completes the stem's sentence as well
(`soy` beside `soybeans`: 1.1). A spelling the grader already reads — capitals,
a hyphen, a regular plural, sulph- — is never a member.

### Stems

- **The source stem stays verbatim.** What an item adds goes after it: "Enter
  the volume in liters." A lettered part's stem is the exercise's lead-in
  followed by that part, the letter dropped, and a lead-in that addresses the
  parts together is restated for the one part and nothing else changed:
  "Classify each of the following changes as physical or chemical:" becomes
  "Classify the following change as physical or chemical: condensation of
  steam". The footer says the lead-ins were restated in the singular. **A
  lead-in with a second sentence ("You may wish to review the chapter on …")
  takes the part in one of two places.** Where its first sentence, restated
  for the one part, ends in "the following" or "the following molecule", the
  part follows that sentence after a colon, before the second sentence (18.3:
  "Write a Lewis structure for the following molecule: H₃BPH₃. You may wish
  to review …"). Where "the following" stands inside the first sentence, the
  part follows the whole lead-in (18.7: "For the following, draw the Lewis
  structure, … and give the hybridization of the nitrogen. You may wish to
  review … NO₂"). A first sentence that names the part's kind in mid-sentence
  ("the following molecule is …") also takes the part after a colon at that
  sentence's end (18.12: "Indicate whether the following molecule is polar or
  nonpolar: XeF₂. You may wish to review …").
- **A closing that carries a unit names its quantity in words, as the page
  names it, never by its symbol alone** — "Enter the standard free energy
  change in kilojoules." — and a symbol may follow its words ("Enter the
  heat, $q$, in kilojoules."; lint `closing-names-symbol`: a closing that opens
  "Enter $…$"); a unitless constant closes "Enter the value of $K_\text{sp}$."
  The order of a closing's parts and the writing of its unit are `physics.md`'s,
  "Stems, closings, and displays". A unit the book itself prints only as a
  symbol (amu) is named by that symbol: "Enter the average atomic mass in amu."
- **A symbol with its value in a stem is the symbol in math and the value and
  unit in prose** (`physics.md`, "Decided", 2). A unit is never inside a
  stem's math span: `$1.00 \times 10^{3}$ kg`, not `$12.0\ \text{kg}$`
  (lint `stemValueUnit`), but for a function's value, which is whole in math
  (`physics.md`, "Stems, closings, and displays").
- **A lettered part that names an earlier part by what it produced** ("(b)
  Perform the calculations outlined.") keeps the source's order, the earlier
  part first, when that part's answer holds no key of the later one (4.3: the
  outline is a chain of steps with no number).
- **A plain-text address in a stem that no longer answers** is printed
  without its scheme; the footer says what it returned and when, and the
  erratum the same.
- **A `multiplechoice` closes with the question it keys, after any
  parenthesis, when it follows a typed field under one shared stem or when
  its stem does not print both of its options**. **The question the closing
  repeats is not printed before it**: where only a parenthesis or an equation
  stands between the source's question and the closing that holds its words,
  the source's sentence is left out and the footer says so (lint
  `question-asked-twice`: an earlier question of four or more words, all of them
  in the closing). A closing that says which of a stem's several asks the item
  keys repeats nothing.
- **"with its sign" is never written** (lint `lintLeaks`).
- **A stem that cannot name its unit without answering** (convert to the SI
  base unit) says "Enter the value without its unit", and the footer says
  which items those are.
- **A key to a place coarser than the data force** — whole dollars — has the
  stem say so: "Enter the cost to the nearest dollar."
- **A part that leans on an earlier part** ("the cube in part (a)", "the
  nail") restates that part's GIVEN data inline, in its own sentence, never
  its answer, nor a datum that answers an earlier part ("Source defects and
  Source notes"): "If a cube with an edge length of 0.843 cm is copper and has
  a mass of 5.34 g, …". No parenthetical sentence and no pointer back: a stem
  that prints the answer of the item above has answered it (lint
  `stem-prints-sibling-key`: an earlier part's keyed name or formula of four
  or more characters, but not a choice's key where the stem prints another of
  its options; any other key is read). A part that points
  back in the source's own words ("at these times") is `physics.md`'s, "Several
  questions in one stem". "The value you measured in the previous item" is only
  for data the learner measured in a simulation. A part that only refers back,
  with no datum to carry ("This lumber can be used as vertical studs…"), keeps
  the source's words (gate: `verify:source-coverage`: a part whose words no
  longer read as the source's).
- **A part named by its letter is named by its position.** The page prints no
  part letters, so "your prediction from (a)", "the molecules drawn in (a)
  and (b)", and a model answer's "the predictions from (a), (b), and (c)"
  become "the previous item", "the two previous items", "the first of the
  three previous items" — in the stem and in the model answer alike, nothing
  else changed, the footer saying so once. **A self-check that shares its
  choice's stem repeats the choice's phrase, which counts from the choice**
  (21.3: both say "the previous item" for the fill-in above the choice).
- **A keyed exercise that says "repeat [another exercise]"** (2.3: "Repeat
  [Exercise 2.25] using an element that has three naturally occurring
  isotopes") points at an unkeyed exercise the page omits. The stem keeps the
  source's words with the number replaced by "the following exercise" or "the
  exercise described below", and the omitted exercise's text is restated
  VERBATIM in the same question — whole, with its letters, where the answer
  is one paragraph; its set-up sentences in a closing parenthesis, "(The
  exercise: …)", where this exercise has parts of its own. The footer
  says the reference was replaced by the omitted exercise's text. A "Repeat
  the preceding problem for …" stem is `physics.md`'s, "Several questions in
  one stem".
- **A datum the source assumes and neither the stem nor the module states**
  (1.6's short ton of 2,000 lb) is added to the stem in parentheses and named
  in the footer; a hint is not where a needed number lives. The fact goes in
  the stem, never in the family's shared hint, where it would tell which
  member needs it ("Hints", "The parts of one exercise are a family"). **An
  added datum and the appendix parenthesis ("The section page, in order", 9)
  are one parenthesis, the datum first**: "(The water forms as a gas. Standard
  entropies are in Appendix G.)".
- **A stem that needs an example, an exercise, or a figure the page does not
  print carries into the stem what the key depends on.** One of another
  section keeps the source's words with the reference named by title and
  section and linked by "The section page, in order", 9 ("the example “Heat
  Flow in an Instant Ice Pack” in [Section 5.2
  Calorimetry](/physical-sciences/chemistry/05-thermochemistry/02-calorimetry/)"),
  then restates in one parenthesis every GIVEN datum the key depends on — never
  the example's result or the exercise's answer. A stem that asks about each
  part of another exercise ("Determine the number of moles and the mass
  requested for each reaction in [Exercise 4.40]"; "…each cell in the previous
  exercise") and is answered part by part is one item per answered part: this
  exercise's lead-in restated for one, then the referenced exercise's part
  VERBATIM — the reaction, the cell, the complex, with its data (the source
  gates match that part) — and the footer says the parts were restated from the
  omitted exercise. A table of another section is named by its describing
  phrase and section, never by a table number. "Table N.M" and "Figure N.M" are
  refused everywhere but the footer and the Source notes (lint
  `sourceNumberReferences`).
- **A cross-reference to an exercise** is read against what the page renders.
  A body reference ("see Exercise 1.42 and Exercise 1.43") names only the
  keyed exercises on the page, by describing them ("see the foam-block
  density-simulation exercise at the end of this section"). A stem's
  reference to an omitted exercise — where the stem neither says "repeat" nor
  asks about each part of that exercise, which have their own bullets above —
  is dropped only after reading that exercise for every datum the key depends
  on — a value, its exactness, a stated figure count — and restating each, in
  that exercise's own words where the reference stood, or in parentheses (1.6's
  cubit exercise needs "(two significant figures)"). The footer says the
  reference was dropped.
- **A display equation inside an exercise stem** is set inline in the
  question, with `\frac`, and ends its sentence with a period before the
  part's text begins (lint `lintLeaks`: an inline equation that runs into the
  next sentence with no punctuation).
- **An item identified only by formatting is also named in words.** A stem
  that asks about "the underlined item" keeps the `<u>` and closes its
  question with the sentence "(The underlined item is “Ni powder”.)", before
  any "Enter …" sentence (lint `underlined-item-unnamed`: the underlined words
  named in a parenthesis of the stem).
- **An item bound to a figure or table** says "the figure above" or "the
  table above", so the answer ledger binds them, directly after the words for
  the data and never after an equation ("the following data, shown in the
  table above, …"). A figure the source places AFTER its item is named by
  what it shows, then "below": "the figure of the photons a hydrogen atom
  absorbs and emits, below" (6.2); the ledger binds that form to the next
  figure after the item. A figure above, named by what it shows ("the figure
  of the pH and pOH scales above"), is named in words its description says —
  alt, caption, or file name — that single it out (lint `namedPictureUnbound`:
  9.5's graph says Xe to He, never "noble gases"). **Where a paragraph names two
  figures, each gets a describing phrase and "above" or "below"**, never a bare
  "the figure below" twice. A parenthesis after the reaction that says which
  table of the page holds its data ("(Standard reduction potentials are in the
  table of selected standard reduction potentials above.)") is not a binding
  phrase, and may follow the equation.
- **A lettered part that is only an image** ("(a) [structure] (b)
  [structure]", 2.4) has no words of its own: its `mediafigure` goes directly
  above its item or items, and each stem is the lead-in restated for one,
  "…of the following compound, shown in the figure above." The source gates
  tell the parts apart by the image each item is bound to.
- **A key whose word is not in the stem's own set** — 2.6 asks "ionic or
  covalent" and answers "molecular" — keeps the stem's set as the options and
  keys the stem's word; the footer names the difference and the inconsistency
  is an erratum. The section's own text must make the two words one (2.6
  calls covalent compounds molecular compounds); where it does not, the
  parent rules (gate: `verify:source-keys` reads the module glossary's
  "(also, …)" pairs; any other pair is a prose key). A yes-or-no stem about
  one word of a pair keeps `yes` and `no` (`physics.md`, "Decided", 2; 9.4 of
  Physics 1: "Is the collision elastic?"); the pair is the options where the
  stem prints both words (8.2 of Physics 1: "conservative or
  non-conservative?"). **An option the stem prints with its second name in
  parentheses** — 2.5's "main-group (representative) element", answered
  "representative element" — is written as the stem writes it and is named by
  either name; so is a `sortbins` bin.
- **A count is asked before the quantity it counts.** A "how many significant
  figures can you justify" item goes first, since the grader's feedback on
  the quantity names the count.
- **Every stem ends with its punctuation.** A part that closes the stem takes
  a period — "…the following molecule? CH₄." — and an added "Enter …"
  sentence comes after it (lint `stem-unpunctuated`: the stem's end, and the
  period before "Enter", "Type", or "Sort"; a bare number to be rounded or
  counted, 1.5, takes none).
- **The closing sentence of a name or symbol item says whose**: "Enter the
  element’s name." and "Enter the element’s symbol.". Where one exercise is
  carried as two sorts under one lead-in (2.5: metal or nonmetal, then the
  further classification), each closes with a sentence that says which —
  "Sort the elements into metals and nonmetals.", "Sort the elements by the
  further classification."
- **A keyed exercise whose answer comes from a linked simulation** is a
  `selfcheck` with the source's answer as the model answer; the link stays in
  the question. That holds where the stem names a set as well (12.2's "Is the
  rate of reaction fast or slow?", keyed "very slow"): what the learner sees
  in a simulation is not graded.
- **A units question whose answer the sibling items' closings print** (12.1:
  "What are the units of this rate?" under two fill-ins that close "… in
  mol/L/s") is not a `multiplechoice`: it stays in the part's `selfcheck`,
  whose model answer carries the value with its unit.

### Numeric keys

- **Compute every numeric key yourself**, by running the arithmetic, before
  comparing with the source's. A source key your computation does not reach,
  allowance included, is a suspected source defect ("Source defects").
- **A key that depends on a table of values is what that table gives**,
  through the module's own rule (an electronegativity comparison from the
  page's figure of electronegativities; a bond energy from its table): where
  the table decides against the source, the page keys the table's answer with
  a Source note and an erratum; where it ties two members, both orders are
  right (an ordering's `accept`: `chemistry.md`, "Shape rows", the
  `tied-ordering` row); where a yes-or-no turns on the tie, the item is a
  `selfcheck` with a Source note.
- **`last-digit` is decided by where the numbers come from**:
  - `0` when every number in the calculation is printed in the stem or exact
    by definition, however many steps it takes: a rounding drill,
    significant-figure arithmetic, a metric-prefix conversion, a
    temperature-scale conversion, a density problem whose density the stem
    prints, a conversion whose every route in the book's table is exact, a
    key its fetched constant cancels from.
  - `1` when the learner fetches a measured value and the stem names no table
    for it (1.3 of Physics 1: 100 km/h in miles per hour), since another
    table prints one more or one fewer digit. A value the stem's parenthesis
    takes from a named table is `0`: `physics.md`, "The figures of a measured
    key".
  - `0` all the same in four cases, each about the STEM: a stem that prints
    the factor itself; an item where `1` would grade a number the stem prints
    as correct, once every common table is seen to give the key (3.3: 4.25 g
    of NH₃ in 0.500 L is 0.499 M, and the stem's own 0.500 typed back must be
    wrong — `verify:replay` refuses the item otherwise); an item where `1`
    would grade a value reachable WITHOUT the stem's data (4.5: the percent
    of gallium from the formula alone, 22.5, beside the data's 22.4); and an
    item where `1` would grade the value ANOTHER datum of the stem gives
    (9.1: a pressure printed in inches of mercury and in millibars that are
    not the same pressure, 101.5 kPa beside 101.4).
  - `2` only when THIS book's own data offer more than one route and the
    routes end more than one unit apart — one of them may be exact — with
    every route computed in the ledger: its conversion table's (1.6:
    Kilimanjaro's 19,565 ft, 5.9632 to 5.9635 km), or the trials of a stem's
    own table (12.3: 7.883, 7.883, 7.865 × 10⁻³, the key the source's). The
    key is one of the routes. `2` is never the way to accept a source's print
    (5.1's waterbed).
- **A numeric key is what this book's own data give: one data set, one right
  answer.** The key is one value. The number the source prints, where it
  differs, is recorded and is never shown to the learner. When it is graded
  right all the same is `physics.md`'s, "The figures of a measured key".
  - **One method, for the author, the checker, the solver, and the gate.**
    Every step is carried unrounded — an earlier part's rounded answer is NOT
    reused in a later part — and only the final result is rounded, to the
    item's declared `sig-figs:<n>`. A constant the page states is used as
    stated (6.022 × 10²³). Keep the script's output.
  - **A worked example never reuses a value it has rounded.** A value that
    answers a question the example asks is printed at its figures (1.31 ×
    10²⁰ molecules); where a LATER step uses it, that step prints it with the
    digits carried — enough that retracing the printed line gives the printed
    result with no tie at the last figure (1.31499 × 10²⁰ × 7 = 9.20 × 10²⁰).
    The result does not change; one Source note directly after the first such
    calculation on the page — "*Source note:* the source rounds the
    intermediate values of this section’s … calculations before it uses them
    again. Here each intermediate value is printed with the digits that are
    carried, and only the result is rounded; the results are the same, except
    where a note below says otherwise." — and a footer clause; which carried
    value takes an erratum is `physics.md`'s, "Worked examples and body
    claims". A carried value is a digit more of a number the example prints,
    or of an appendix constant named in its linked parenthesis. **A value the
    example prints on its way that no question asks keeps the source's
    figures**, more than its data give or fewer (21.3: a decay constant, 1.54
    × 10⁻¹⁰ y⁻¹ from a half-life of two figures); the step that uses it
    prints the digits carried.
  - **The author's rework is not the check.** `last-digit:1` grades a
    neighbouring value as right, so an agreement inside the allowance proves
    nothing.
  - **A step-rounder is told, not accepted** (grader `checkAnswer`): no key or
    token changes for it, and no hint needs a sentence about rounding. The one
    exception, a value beside a rounding edge, is `physics.md`'s, "The
    figures of a measured key".
  - **No width is chosen, and no key has a second value.** `tolerance:<p>%`
    and `worked:<value>` are not tokens: a page that declares either does not
    build (lint `parseAnswerForm`: unknown form).
- **The question's words decide a heat key's sign** (lint
  `heatAsk`: a negative key, or a hint that ends at a negative number). "How
  much heat is produced / released / evolved / given off" asks an amount: a
  positive number. A source key that goes against its own question's words is a
  correction. A hint on a "heat produced" item does not end at a negative
  number.
- **A colour is keyed only to light the eye sees** (lint `colourOutsideVisible`:
  a stem whose light is all outside the range): where a stem states its light
  outside the visible range, the key is the region it falls in, read from the
  page's own spectrum, and a source colour there is a correction with a Source
  note (6.1's cesium line, "red" at 869 nm).
- **"One data set" covers every table of the book, not only the atomic
  masses**: water's specific heat is the section table's 4.184 J/g °C
  wherever a stem gives none (5.2's TNT exercise reaches the source's key
  only with 4.18). A value an appendix prints is the key's datum as printed,
  also where an outside table now gives another: a stale value there is not a
  defect. **Where a section's table and an appendix print one datum to
  different figures** (17.3's table gives Cu²⁺/Cu as +0.34 V, Appendix L and
  the section's own body +0.337): a stem that names a table is worked with
  that table's value; a stem that names none takes the table on its own page,
  and where the page has none, the appendix. Each item that uses such a datum
  names its table in the stem's parenthesis ("(Standard reduction potentials
  are in the table of selected standard reduction potentials above.)"), so
  the other print is not a second right answer, and a source key worked from
  the other table is a corrected key, its item note reading "*Source note:*
  the answer graded for this exercise is worked with this page’s table value
  of $E^\circ$ for the copper half-reaction; the source’s answer was worked
  with another value." — it names the half-reaction, never a value. A section
  table that reprints appendix rows carries the appendix's corrections. **A
  corrected key's Source note names a cause only where the arithmetic shows
  it**: a source key that E°cell rounded first reproduces with either table's
  value takes the rounded-intermediate note, not the table sentence (17.5's
  printed 33).
- **A constant is data like an atomic mass.** A constant the page states that
  Physics 1's Appendix C's value does not round to is replaced on the page by
  that appendix's value at the page's figures, with one Source note where it
  is first stated (6.2: the source's k = 2.179 × 10⁻¹⁸ J; Chemistry's
  Appendix D's 2.1798724 × 10⁻¹⁸ J is 2.180), and every example and key is
  recomputed; $g$ is `physics.md`'s, "The value of $g$". Each key that moves
  is a correction (a `DISCLOSED_DEVIATIONS` key entry, one erratum for the
  constant), and its item note reads "*Source note:* the answer graded for
  this exercise is worked with this book’s value of $k$; the source’s answer
  was worked with another value." — true whether or not the source's print
  still falls inside `last-digit:1` (test
  `tools/verify/verify-source-keys.test.mjs`: that the note is there, not its
  words).
- **Figure counts of a key**: an exact divisor or multiplier keeps every
  figure of the table value (−1387.83 kJ for 3 Mn is 462.610 per mole of Mn,
  six figures; (66.4 + 114.1) ÷ 2 is 90.25, four), a difference has the
  figures its last place gives (110 °C − 100 °C is 10 °C, two figures), also
  where the two enter as 1/T₁ − 1/T₂, but one figure alone in a key only as
  `physics.md`, "The figures of a measured key", (e), allows, and a result
  worked through a logarithm keeps the fewest figures of its data (12.4: 17
  days from 90%). A concentration worked from a pH, a pOH, or a pK has as
  many significant figures as that logarithm has decimal places. **ΔG° = −RT
  ln K is read the same way** (16.4): K has as many figures as ΔG°/RT has
  decimal places (13.679 kJ from 81.68 kJ and 248.95 J/K gives 2.42 × 10⁻³;
  −107.3 kJ gives 6.3 × 10¹⁸), and −RT ln K, worked from a K of one figure,
  is known to one decimal place in the logarithm, so 285.9 kJ less the other
  values is 92, not 90. The rule of the fewest figures stays for a time, a
  rate constant, or an energy worked from a ratio (12.4, 12.5, 10.3).
- **A kelvin temperature has the figures its last place gives**: every key is
  worked with $T_\text{K} = T_{°\text{C}} + 273.15$, exact, and a Celsius
  temperature to the units place gives a kelvin temperature to the units
  place — two figures from −196 °C (77 K). **A stem whose key moves in its
  last figure between 298 K and 298.15 K states the temperature** in the
  added parenthesis ("Stems": **A datum the source assumes**).
- **A whole-number key whose trailing zeros hide its count is written plain,
  and so is its display** (`300` at `sig-figs:2`; `10` at `sig-figs:2`); a
  key of five or more digits, and the count the data give, are
  `physics.md`'s, "The figures of a measured key".
- **A whole-number datum in a stem counts every printed digit, trailing zeros
  included**: 9.5's "500 pounds" is good to the ones place (880 − 500 = 380),
  and a hedged number counts the same ("about 90 minutes" is two). No stem is
  reworded for it. A key the convention does not reach is reported to the
  parent.
- **A worked example converts to kelvin with 273.15 and prints the carried
  value** where a later step uses it (297.15 K, not the source's 297 K),
  under the Source note for rounded intermediates with one clause added for
  the 273 to each of its two sentences: "the source converts the Celsius
  temperature of this example to kelvin by adding 273", and "Here the
  temperature is converted with 273.15 ([Section 1.6 Mathematical Treatment of
  Measurement Results](…))". A result that moves is a correction (9.2's gas thermometer, −33.3
  °C for the source's −33.4).
- Where two routes of this book end one unit apart, how the item is keyed is
  `physics.md`'s, "The figures of a measured key" (the other route's value in
  `accept`).
  - At STP the key is the ideal gas law's: $nRT/P$ with the book's $R$ against
    the standard molar volume, 22.4 L (9.3: 88.1 against 88.0 g/mol). The hint
    names both routes, and the ledger note records both values.
  - The trials of a stem's own table one unit apart are two such routes, the
    key the source's (12.3: 6.1 beside 6.2 × 10⁻²), and so are the small-$x$
    approximation and the exact root (14.7: 2.50 beside 2.51). More than two
    units apart, the stem names the approximation: "Assume that the change in
    concentration is small compared with 0.0325 *M*." Where the approximation
    fails the 5% test the key is the exact root, no sentence is added, and the
    hint names the test, never its verdict.
  - **A key from Appendix G is computed by every route its data offer (the
    free energies of formation, and $\Delta H^\circ - T\Delta S^\circ$)
    before it is ruled, and where the routes disagree in the key's last figure
    the source's key stands if either route gives it** (16.4's printed 51:
    1.04 and 1.00 × 10⁻⁸ against the source's 1.0 × 10⁻⁸).
  - **The same holds for any two routes a page states**: an equilibrium
    constant from a standard cell potential is computed with the page's 0.0592
    V and with $RT/nF$ (the appendix's $R$ and $F$), is keyed to two
    significant figures since the routes part at the second, and the source's
    key stands where either route gives it (17.4's printed 31 (a): 1.8 and 1.7
    × 10⁻¹⁰, the source's 1.7 keyed); where neither does, the key is the route
    of the page's stated constant (17.4's first Check Your Learning: 6.5 ×
    10⁹).
- **A key that is a stem number by the law the item tests** (the total mass
  of products, 200.0 g, from 200.0 g of reactant) stands as a `fillin`; the
  ledger says so.
- **`answerDisplay`**: a count shows the bare digit, also where the source
  prints it with a label ("n = 4", "15 (5A)"); a measured value shows the
  value with its unit, and that unit is the one the closing asks for, written
  the same way (lint `showsAskedUnit`: "Enter … in feet." over a display of
  ft/cubit); a bare power-of-ten factor shows `$10^{-2}$` with no leading ×.
  **Every `answerDisplay` is math** (lint `plainAnswerDisplays`), so the house
  lint groups its digits ("Notation"). A zero's display prints no sign (lint
  `display-sign`), and no display is asked for a "+". What else a display holds
  is `physics.md`'s, "Stems, closings, and displays".

### Added items

- **Fillers.** A group the keyed exercises leave short of the floor is filled
  with glossary-recall `textin`s, summary or body clozes (framed "Complete
  the sentence from the … subsection, on …: “…”", the hint opening "Reread";
  lint `cloze-hint-reread`: the hint's "Reread", the framing read), and
  select-the-term `multiplechoice` items under `chemistry-inherited.md` "Text
  recall and self-checks" and "Leaks and each thing once" — items whose key the
  module's own glossary or sentence fixes. Before adding a filler to an
  objective, ask whether a keyed exercise placed elsewhere serves that objective
  at least as well. Every filler meets these:
  - **One answer fits.** Never blank the last item of an open list ("…to
    medicine and ________"). Run the blank's likely rivals through the text
    grader; what is done with a rival as right as the key is `physics.md`'s,
    "The practice floor and fillers".
  - **Never a word of its own heading.** A `textin` is never keyed to a word
    its objective heading prints: under "Distinguish between mass and weight"
    the keys `mass` and `weight` are answered by elimination (lint `lintLeaks`).
  - **Never one half of a contrast pair the sentence prints.** "Heat is an
    example of an ________ property, and temperature is an example of an
    intensive property" is answered by elimination, and so is a multiple
    choice whose stem names two of its three options. Key a two-category
    objective's filler on a word that is not a category ("directly ________
    to the amount of matter").
  - **Where no cloze is unique, a select-the-term `multiplechoice`** whose
    options are all terms one module sentence or list itself prints, the key
    position varied. It is a question and never opens with a blank ("________
    discovered that…" reads aloud as nothing; lint `choice-opens-with-blank`):
    the stem either quotes the module's sentence after "Which … does the
    following statement describe?" or asks a direct "Which …?" question — one
    form on a page. Under a heading that names its key it stands only if the
    heading names at least one other option too — a heading may narrow the
    choice, never make it (no lint).
  - **A two-option select-the-term item** stands only where the module's
    sentence or list prints exactly two terms of the kind (atomic masses and
    atomic numbers; ionic and covalent bonds); otherwise the options are
    three to five.
  - **Never a working word of the page's own stems.** A glossary recall keyed
    `group` or `period` on the page whose source stems say "the following
    group" and "in the same period as" is answered by the items around it.
- **Beyond the floor: one item for a subsection nothing practises.** A group
  already at the floor takes an added item for one reason only: a headed
  subsection of the body that no source item on the page touches. It gets ONE
  item, a filler under every rule above, its key fixed by the module's own
  glossary, table, or sentence: 2.7's keyed exercises ask nothing about an
  acid, so "Binary Acids" and "Oxyacids" each have one glossary recall
  (`binary acid`, `oxyacid`). The ledger note names the subsection; the
  footer names the items and the reason ("since no keyed exercise or Check
  Your Learning asks …"). Never a second item for a subsection, never one for
  a subsection a source item already reaches, and never to lengthen a group
  for its own sake. An item that only accepts the subsection's term as a
  second answer does not reach it.
- **A long group is divided by `####` sub-headings where its run changes
  kind.** A sub-heading labels the run below it in the page's own words for
  the thing (a body heading, an example's title, the objective's phrase) —
  `#### Temperature conversions`, `#### Balancing half-reactions` — never the
  method and never an answer; it has no closing period, labels at least two
  items, and is not repeated on the page (lint `lintHugo`). The `###` groups are
  still the objectives, one each and in order, and the items keep their source
  order: a sub-heading goes where the source's run changes kind, items are
  not moved to fit one, and a run that returns to an earlier kind is labelled
  as what it is ("More unit conversions"). The group's opening items may
  stand above the first sub-heading. **A sub-heading is never placed inside
  one exercise**: the seam is between exercises, and an exercise's stem
  figure stands under the same sub-heading as all its items. Any group of
  more than about twenty items is read for seams; no count forces one.
- **Order inside a group:** the source's keyed items first, in source order,
  then the added items — except that an added item goes above a keyed
  `selfcheck` whose model answer prints its key (1.3: the "directly
  proportional" cloze sits above the density explanation), and the footer
  says so.
- **A keyed `selfcheck` whose reveal answers a LATER keyed item of the group
  goes after that item**, and the footer says so (4.2: the silver exercise's
  model answer names the type the next exercise's first part asks) (lint
  `selfcheck-answers-later-item`: a key the reveal prints).
- **A Check Your Learning item is not repeated in `## Practice`** — unless a
  keyed exercise of the source repeats it (4.4's Freon-12 exercise), which
  the footer says — and a Practice item is not a Check Your Learning with the
  numbers changed.

### Hints

- **A heading of the same page is a "subsection"** ("see the Lewis Symbols
  subsection above"); "Section" is a numbered page of the book, named by its
  number and title and NOT linked — a hint is plain text ("the value of R in
  kPa L/(mol K) from Section 9.2 Relating Pressure, Volume, Amount, and
  Temperature: The Ideal Gas Law"). A hint that relies on a constant or a
  table only another section prints names that section, and the table by what
  it shows: "the table of common polyatomic ions in Section 2.6 Ionic and
  Molecular Compounds", never "the common polyatomic ions" on a page that
  prints none.

**A hint names the tool — the equation by its name, the table, the rule or
definition to recall, the unit chain of a multi-step conversion — and never
the fact that decides THIS item.** It never performs or dictates the
arithmetic on the item's own numbers, never remarks on this number's digits,
never states the shape of the result. The line is drawn by pairs:

| Allowed | Forbidden |
|---|---|
| "Use the Celsius-to-Fahrenheit equation above." | "Multiply by nine-fifths, then add 32." "Add 273.15." |
| "Use the definition of density." | "Divide the mass by the volume." "Cube the edge length." |
| "Find the factor that relates inches and centimeters in the table of conversion factors, and decide which unit must cancel." | "Multiply by the exact inch–centimeter factor." |
| "Test each zero against the rules for leading, captive, and trailing zeros." | "Every digit here is significant." "Leading zeros become the power of ten." |
| "Find the first digit to be dropped, then apply the rounding rules." | "The digit to be dropped is a final 5." "Keep the number's size with a placeholder zero." |
| "Feet to inches to centimeters to kilometers." (a multi-step route, by units, no numbers) | the same route with its factors |
| "Name the law, and ask what enters or leaves the container." | "Every product stays inside the container." |
| "Reread the subsection on derived units." | "A speed is a distance divided by a time." |

- **No hint on an auto-graded item opens with an arithmetic imperative**
  (multiply, divide, add, subtract, cube, square) **or gives a verdict on the
  number's digits** (lint `lintLeaks`: a hint's opening word, and the verdict on
  digits; `hint-names-operation`: the later clauses it knows); the rest of the
  table is read with the key covered.
- **On a two-option classification** (physical or chemical, exact or
  uncertain) the hint names the question to ask of the case, never one
  category's definition as the place to look — with two options, pointing at
  one is the answer — and never a body example that names the item's own case
  (1.3's body classifies steam and sugar itself). **On any two-option item**
  a hint never says what one option was replaced by, used before, or is
  "instead" — "what Mendeleev's table was arranged by, and what the
  relationship was found to involve instead" marks the wrong option, which is
  the key by elimination.
- **A subsection whose title is another item's typed key is named by
  position** ("the next-to-last subsection of the body"), never by title or
  topic (lint `subsectionHintPrintsKey`: typed keys). **On a choice among the
  page's own subsections** (12.2: which of the section's five factors a case
  shows) the hint names the question to ask and the list the options come from,
  never the subsection the case is printed in — that subsection's title is the
  key.
- A hint never sends the learner to a table that lacks the answer.
- **A hint never points at a body passage that works the item's own
  question**: 3.2's body computes ammonia's percent composition, and printed
  3.33(a) asks it — "the method of the ammonia calculation above" is the
  answer. Name the equation.
- **A choice and the self-check under it are one question**: the
  `multiplechoice` keeps the stem whole but for a closing "Explain your
  answer.", which is the self-check's alone — a button cannot explain, and
  the same words over both items read as one question printed twice. How the
  self-check closes where the source's stem has no such demand is
  `physics.md`'s, "Several questions in one stem". The two items carry ONE
  hint, word for word (lint `choiceSelfcheckStems`). A number field before its
  self-check may drop "Explain your answer." with a footer clause, since its
  closing sentence follows; a number field stops at its part's first question
  (lint `number-field-asks-choice`: a question that a later choice asks) and
  never says "Explain", "Discuss", "Justify", or "Describe", in any case (lint
  `written-ask-over-number-field`), while the self-check after it keeps the stem
  whole.
- Several items may share one hint — and **a shared hint is read, key
  covered, against every item it serves**, the module's own named exceptions
  first ("ask whether a metal is combined with nonmetals" gives covalent for
  (NH₄)₂CO₃, which is ionic). **The parts of one exercise are a family**:
  they carry one hint, and a member of a family whose hint differs is a tell.
  Write one sentence true of all: "Compare each species on the two sides of
  the complete ionic equation, and remove any that appear unchanged on both."
  A part that is a different kind of ask (a net ionic equation among
  molecular ones) is not a tell, and neither is a clause for a condition only
  that part's stem states (17.4's printed 31 (b), at 377 K). Where each part
  asks a number and then a verdict on it, the hints go by the kind of ask and
  are shared across the parts: the number's names its equation, the verdict's
  asks what the sign decides (17.4's printed 29). A hint shared across the
  parts of one exercise may name every table the set needs ("the periodic
  table and the table of common polyatomic ions"); it is never split by which
  part needs which table, since the split tells.
- **A hint that sends the learner to read small print in a RASTER figure** (a
  name or a value in a photograph or a scanned chart) also names the table
  that lists it, in plain words.
- **A hint that sends the learner to a figure is checked against the image,
  not its description**: it stands only where the value can be read off the
  image itself — a scale, marked where the answer falls (6.1's color strip
  has no marks inside it, though its description names a wavelength scale).
  No lint reads a picture.

### Selfchecks

- **A `selfcheck`'s model answer is the source solution with its first letter
  capitalized and a closing period added, and nothing else**, but for the two
  forms below and what other rules order: an answer that is defective or
  incomplete is completed or corrected (below), a part named by its letter is
  named by its position ("Stems"), a drawing takes its sentences
  ("Figures"), and symbols, signs, units, and figures are written as the page
  writes them ("Notation"; `physics.md`, "Stems, closings, and displays" and
  "Worked examples and body claims"). The footer says "capitals and periods added" once. Rubric
  clauses start lowercase. A one-value answer reaches its two rubric clauses
  by splitting the source's own words — the quantity named, and its value with
  its unit. The two forms, each said in the footer:
  - **A bare value or bare symbol** ("0.230 g/mL", "d = 3.3 g/mL") has no
    words to split: the model answer names the quantity in the QUESTION's own
    words ("The density of the foam sample is 0.230 g/mL."), and the rubric
    is that name and the value with its unit, as two clauses.
  - **An "Answers will vary" solution**: the model answer opens with a
    sentence that restates, in the question's own words, what a good answer
    contains, then gives the source's sentence whole — "Answers will vary.
    Sample answer: …" — and the rubric is those criteria, never the sample's
    own details (gate: `verify:source-keys` finds the sample carried whole).
    A hedge that runs into its sample ("There are many possible answers
    including: …", 18.10) stays with the sample, after "Sample answer:".
    **The same form for an answer that is one possible case without the
    words** — a simulation exercise whose solution ends "Other answers for
    this exercise are possible if a different element or isotope is chosen",
    one that opens "Let us use neon as an example": the opening sentence,
    then the added label "Sample answer:" and the part's own segment of the
    source's answer, whole. A sentence the source prints once for the whole
    exercise stays in the part it closes and is not copied into the others
    (gate `verify:source-keys`: each part holds its own segment). The footer
    says the opening sentence and the label are added. **And for a question that
    asks for one of many answers by its own words** — "Identify a molecule with
    …" (7.6), "there may be more than one correct answer" (4.2), "Explain how
    you could …" (1.1): the source's one answer is the sample (gate:
    `verify:source-keys`) — where the source's answer is one of the several,
    not where it prints every one (18.8's Cl₂ and O₂ parts print both
    equations and take no label).
- **The clauses of one rubric do not overlap**: split the model answer's
  words at a seam ("hybridization is introduced" / "to explain the geometry
  of bonding orbitals in valence bond theory"); no clause of three or more
  words lies wholly inside another, and no two take the same three words of
  the answer (lint `overlappingRubricClauses`; lint `overlapping-checkpoints`).
  Sound: parallel clauses, which repeat words the answer prints twice ("the
  value of an extensive property …" / "the value of an intensive property …"),
  and a choice of one or two words its reason repeats ("lesser" / "the
  calculated q would be lesser").
- **Every rubric clause is a run of the model answer's words** (lint
  `isWordRun`): copied, never reworded, and never two runs joined over the words
  between them ("This amount is worthless" from "This amount cannot be weighed
  by ordinary balances and is worthless" is refused). Capitals and punctuation
  are not compared. The model answer is read as it prints: `$m_l$` is "mₗ",
  `$\frac{4}{5}$` is "4/5", and a `mediafigure`'s alt is not read at all. A
  plus or a minus sign IS compared ("δ−" is not "δ+"). Where a whole
  statement is not a run:
  - **a parenthesis in the middle is copied with the clause** ("the
    particle's momentum (mathematical product of mass and velocity) must be
    sufficiently small…");
  - **a sentence the page wrote itself** — the opening sentence of a "Sample
    answer" form, the sentence under a drawing — **is written so each clause
    is a run of it** ("A good answer states the numbers…, states its net
    charge, and states its mass number");
  - **a source sentence that gives one subject two predicates** leaves the
    second clause starting at its verb ("is worthless", 4.4); the subject is
    not supplied again.
- **A model answer that does not answer what the question asks, stops short
  of it, or states something false is completed or corrected**. (An "Explain"
  with no reason in the source's answer is left out of the stem instead:
  `physics.md`, "Several questions in one stem".) The source's
  words stay; only what the defect needs is added or changed, in the book's
  voice, and a false statement is corrected, not left beside its correction.
  The rubric clauses are runs of the new model answer, and **a rubric clause
  never checks what the model answer calls wrong**; a Source note says what
  the source's answer prints or leaves out (it stands inside the model
  answer: `physics.md`, "Worked examples and body claims"); the footer names
  it; an erratum and a `DISCLOSED_DEVIATIONS` `solution` entry follow. **A
  universal in a model answer ("any", "all", "always") that this book's own
  table refutes is narrowed to the word the table supports**, with a Source
  note naming the rows. A defective rubric over a sound model answer is ours:
  it is fixed with no note. No clause holds an HTML tag (lint `lintHugo`); a
  symbol in one is `physics.md`'s, "Lints". **A checkpoint does render Markdown
  emphasis**, as inline Markdown through the `mathtext` partial: a clause may
  keep the italics of the model answer it is copied from, or go without them.

### Source defects and Source notes

- **A Source note beside an item the learner has not yet answered says THAT
  the source's answer differs, never what the corrected fact is** — the
  learner can read it before answering, and the corrected value or name answers
  the item. It may say which part differs, and no more, since the part named is
  all the learner can take from it: "the ending of the name … does not follow
  this section's own naming rules" (Section 19.2), "inexact in one count; the
  model answer says where" (Section 19.3) — never the right ending or the right
  count. Neither a Source note nor the footer repeats a self-check rubric
  clause of three or more words (lint `lintLeaks`).
- **A Source note for an item inside a `followup` sits after the exercise's
  last item and names no species**: beside the hidden follow-up it would tell
  which choice opens it. A note about a model answer stands inside that
  answer (`physics.md`, "Worked examples and body claims").
- **A Source note beside an unanswered item never lets the key be worked
  out**: no source value, no arithmetic, no direction of the error ("the
  product truncated rather than rounded" told the learner to round up). Form:
  "*Source note:* the answer graded here is not the one the source prints for
  the smallest circumference; the source’s value does not follow from the
  stem’s data." The erratum holds the numbers.
  - No other item of the page prints the source's value either — a
    self-check's model answer or checks, a hint, a display (lint
    `corrected-key-source-value`: the entry's `sourcePrint` read as an exact
    token, except where the key is that value rounded to fewer figures and it
    stands as an operand of a computation in a math span, a carried digit).
  - This is the ONE opening for a corrected key ("the answer graded here is
    not the one the source prints"), but for the fixed sentences: "for this
    exercise" opens only the three this page gives word for word — a key worked
    with this book's constant and a key worked with this page's table value
    ("Numeric keys"), and a key widened (below).
  - **After it the note closes with a period, or names one cause after a
    semicolon in one of six sentences** (lint `corrected-key-note-template`;
    the sixth, on an equation, is Chemistry's alone):
    - the form's own, where "the stem" is the data's home — the stem, the
      table, the figure, the example, or an appendix by its link, two joined
      "the stem’s and [Appendix D](…)’s data" (Physics 1's Appendix D) — and
      "value" is "order" or "unit" where the item asks one;
    - "the source’s value is worked from a rounded intermediate result, not
      from the stem’s data carried unrounded.";
    - where the rules of Physics 1's Section 1.6 round another way, "the
      source’s printed answer is not rounded by the significant-figure rules
      of [Section 1.6 Significant Figures](…).";
    - "the source’s value answers a different quantity than the question’s
      words ask for.";
    - "the source’s answer misprints one letter of the name."
  - A cause none of them names is a sentence of its own after the cause-free
    one.
  - A key that differs from the print only in its figures takes no note
    (`physics.md`, "The figures of a measured key").
- **A source key the arithmetic does not reach** is a suspected defect: the
  author transcribes the source key and reports it, and the parent rules.
  Once the CNXML, the PDF, and the computation are compared and the defect is
  confirmed, the page keys the computed value, a Source note follows the
  item, and the parent adds the decisions entry, the `DISCLOSED_DEVIATIONS`
  line, and the erratum (`docs/authoring-playbook.md` §0, rule 4).
- Where a key is corrected because the source's working took another value for
  a factor than this book's table prints, the erratum says "the book's table
  against the source's factor", and does not call it a slip.
- **Every disclosed key deviation of this book carries a "the answer graded
  …" Source note** (test `tools/verify/verify-source-keys.test.mjs`: counts
  them, one note for a vector's components, and takes a note that says the
  source prints another unit, another letter for a vector, or two answers in
  the other order;
  `verify-source-keys.graded-notes.test.mjs`: no such note without its entry).
  **Corrected parts of one exercise that share a reason and stand together take
  ONE note, plural, after the last of them** ("*Source note:* the answers graded
  for the two items above …"), which the test counts for every corrected part of
  that exercise. The note says which items it covers in words a reader of the
  page can follow, never part letters, and parts with different reasons keep a
  note each.
- **A source answer that gives another quantity than the question's words
  ask** (the solid left, for "the amount that dissolves") is not the key: the
  item asks the stem's quantity and is keyed for it, a correction with the
  different-quantity sentence above.
- **A key widened to accept a second answer the page's own data or a
  measurement supports** (6.5: hydrogen; barium) carries the note "*Source
  note:* the answer graded for this exercise is not only the one the source
  prints", naming no element.
- **A self-check whose question presumes what the corrected keys erase**
  (9.6: "Explain the reason(s) for the difference" after two parts both keyed
  46.6 atm) keeps the source's answer whole and adds one sentence saying so,
  disclosed as a `solution` deviation under the keys' erratum, with a Source
  note inside the model answer (`physics.md`, "Worked examples and body
  claims"). An addition to a model answer is run through `verify-source-keys`
  before it is kept, and disclosed, never trimmed to pass.
- **A drawing answer that draws something the law forbids** (9.2: a
  pressure–volume curve that turns upward at its end) ships as the source's
  image with an alt that says what is drawn, and one sentence inside the
  model answer that names the flaw; the Source note on it is `physics.md`'s,
  "Worked examples and body claims" and "Answers that are a drawing".
- The note on a misprint corrected in a stem (`physics.md`, "Stems, closings,
  and displays") follows the item, after the self-check under it, and names
  neither the source's form nor the corrected one; a model answer changed to
  match the corrected stem is a `solution` deviation.
- **A stem datum whose UNIT is a misprint is corrected**, the key with it:
  9.5's balloon printed liquid propane's density as 0.5005 g/L, lighter than
  air, and both keys came out a thousand times too small. The page prints
  g/mL and keys what that gives, with the corrected-key note, an erratum, and
  `DISCLOSED_DEVIATIONS` entries.
- **A stem datum that is physically off in its value is not changed**: the
  stem's words stand and the key follows them. A Source note after the item
  cites a source the parent has opened and closes "The answer graded here
  follows the stem as printed." — it never says what the answer would
  otherwise be. A note that follows a choice item is placed after the
  self-check under it and does not say which option the measured value
  favours. A constant a stem prints that an appendix lists differently stands
  the same way; its note links the appendix and cites nothing else; a key
  that moves with it takes its "the answer graded …" note first.
- **A part that leans on an earlier part restates that part's GIVEN data,
  never its result — and not a datum that answers an earlier part** (9.5's
  balloon: parts (d)–(f) restate the cool air's density and the hot air's
  temperature, and do not state the balloon's pressure, which part (a) asks).
- **A stem's link never leads to a page that prints the item's key**: 9.5's
  "the hot-air balloon shown at the opening of this chapter" is left
  unlinked, because the landing's caption answers part (b); the footer says
  the reference is left unlinked and why, without the caption's words. An
  appendix's own Source note or footer that prints the key counts, and the
  appendix reference is then left unlinked with a footer clause (16.4's
  printed 35(b)).
  - A link to a section that "The section page, in order", 9, requires
    stands, and the footer names the linked section as printing the key (18.2's lithium
    chloride anode item and Section 17.7) (lint `stem-link-prints-key`: a
    number with its unit, a name, a formula, or an equation key against the
    linked page or the section an anchor names; an appendix table's cell is
    the item's design; cleared by that footer clause).
  - A body link to a table appendix whose row prints a fill-in's key, where the
    item's own stem does not link that appendix, stands and is disclosed in a
    footer clause naming the appendix, the row, and the item, no value (21.3's
    Appendix M radium-226 row; lint `body-link-appendix-row-key`).
- **On a page that teaches a rule, every "reason" a worked example gives, and
  every intermediate value it prints, is a claim to test against that rule.**
  1.5 states the round-half-to-even rule and then gives "the retained digit
  is even" as the reason for rounding 31.57 to 32: the result is right and
  the working is not, and it is corrected on the page with a Source note, as
  a wrong key is.
- **A body fact corrected against an outside source**: whether the page
  corrects it or keeps the source's words is `physics.md`'s, "Worked examples
  and body claims". Its note is a `*Source note:*` paragraph, the label alone in italics, that
  says what the source prints and cites the authority, directly after the
  corrected paragraph — or directly after the figure
  or table, when the paragraph introduces one (lint `sourceNotesBeforeFigure`: a
  paragraph that points below, the note, then the figure or table; and lint
  `source-note-before-introduced-figure`: a paragraph that says "shown in the
  figure below" or "shown below", the note, then the figure). A corrected
  Key-terms definition takes its note directly after the list. A note never
  stands between a sentence that runs into a display and that display: it
  follows the display (lint `source-note-before-display`: a paragraph that does
  not close its sentence, the note, then display math; a display that a closed
  sentence introduces, a lead that is a list item, and two notes in a row are
  read).
- **A statement the calendar has overtaken** ("being developed", a company's
  present tense) keeps the source's words; where a source was opened, a
  Source note gives the later fact and its date; where none was, it stands.
- **A data figure that is the source's raster image keeps its cells; a Source
  note directly after the figure lists each cell that differs from the
  measured value, as the figure prints it and as measured, with one threshold
  stated or implied for the whole list**, and the extended description
  transcribes the figure as printed (6.5's electron-affinity and
  ionization-energy figures; a data table printed as an image is one too,
  6.4's configuration table).

### The footer

- It states the census: "N exercises the source keys … carried as M items
  (breakdown)", and how many unkeyed exercises are omitted.
- **It never prints or contains an item's key** (lint `footerKeySpellings`: a
  measured key of three or more figures; `footerExpressionKeyHits`,
  `footerOptionKeyHits`, `footer-quotes-textin-key`, `footer-prints-choice-key`:
  an expression, an option, a typed word, a choice; a number of one or two
  figures is read), a corrected one included. A corrected value is named, not
  given ("the source's key for the smallest circumference is corrected"; "the
  value the source's answer prints for copper(II) oxide"). An added item is
  named by where its sentence is ("a cloze on the Summary sentence that defines
  weight"), never "(blank: gravity)" and never a quoted sentence that contains
  the answer.
- **One phrase per kind of item** (lint `ITEM_KIND_SLIP`: "multiple choices",
  "recall items", and "(textin)"): "multiple-choice items", "fill-ins",
  "text-recall items", "sort-into-bins items", "self-checks" — never "multiple
  choices" or "recall items (textin)". The hyphenated adjective ("a
  multiple-choice stem") is not an item's name.
- It names every departure from the source in one clause each: restated
  lead-ins, a sentence added after a stem, in Practice and under a worked
  example alike (lint `added-closing-undisclosed`: a closing "Enter …" or "Type
  …"), a datum added to a stem, a dropped cross-reference, an alt rewritten
  against a wrong source alt, "capitals and periods added", "unit cancellation
  set with a diagonal strike".
- **A source link whose address no longer lands keeps the source's link and
  words, and one footer clause prints the address without its scheme, what it
  returned, and the date it was checked** (10.6: "that link's short address
  (openstax.org/l/16bragg) does not land: on [the date] it redirected to …, a
  University of Washington page that answered 404 (not found), and the link
  is kept as the source gives it"), with one erratum per module (lint
  `dead-link-undisclosed`: a dead or unreachable row of the book's register,
  whose path and command are `physics.md`'s, "Interactive boxes and
  simulations"). Where the same resource is found at another address the link is
  replaced and the clause names both (2.4). An address that only refuses a
  script (403, 406, 429) is not dead, and a dead address in a link this book
  added is fixed, not disclosed. A row opened in a browser follows the browser:
  its hand-set `"browser"` is `"dead"` where it did not land and `"ok"` where it
  did, whatever a script was answered, and an `"ok"` row asks no clause.
- **Not a departure, and no clause**: identical source keys; which objective
  a keyed exercise is placed under (the page's structure).
- **A body table, figure, or worked example that prints the key of an item
  the page cannot move, above it or below** is disclosed in ONE clause that
  names the items and prints no value: "the table of configurations and bond
  orders above the Practice block prints the keys of the bond-order fill-ins
  of the printed-41 exercise, which remain as the source asks them". A
  general sentence of the body that gives a class its oxidation state ("the
  sulfides, in which sulfur has an oxidation state of 2−", beside an item
  keyed −2 for one sulfide) is none of the three and takes no clause: it
  teaches the rule the item applies (18.8).

Originals: chemistry.md "Exercises", "Stems", "Numeric keys", "Added items",
"Hints", "Selfchecks", "Source defects and Source notes", "The footer".

## Notation

One rule decides every case: **a formula in a sentence is Unicode text; a
formula inside math is `\ce{…}`.**

**In prose** — body text, table cells, captions, alt text, exercise stems,
options, hints — formulas and ions are written with Unicode sub- and
superscripts: `H₂O`, `¹⁴C` (lint `unicodeFormula`: the ASCII spelling, `H2O`).

- A quantity is prose too: `15.00 g`, `75.0 mL`, `128.9 g/mol` — never
  `$15.00\ \text{g}$`, which an exercise string speaks as "15.00g".
- A minus sign is U+2212 (−) wherever it stands — prose, stems, model answers,
  table cells — whatever dash the source typed.
- An expression with a symbol on each side is all math, never half: `$Q_c =
  K_c$`; `$\ln k$`, not "ln $k$" (lint `function-name-outside-math`: "ln" and
  "log"; `sign-outside-variable-math`: a sign). A symbol given a number in
  running text is `physics.md`'s, "Decided", 2.
- Arithmetic stays in math — a fraction, a conversion factor, a chain of
  equalities, a relation between two quantities (`$1\ \text{ppm} = 10^{3}\
  \text{ppb}$`) — and so do display math and an `answerDisplay`.
- **A quotient unit in prose, stems, and closing sentences is written with a
  slash** (m/s, J/mol, kJ/mol); only a bare reciprocal keeps its exponent, as
  its own math span (`$\text{s}^{-1}$`, `$\text{m}^{-1}$`). Body display math
  keeps the source's form, and each change from the source's form is a footer
  clause.
- The unit of the gas constant in prose, hints, stems, and Key terms is
  J/(mol K), its value the one the module prints, and an entropy or molar heat
  capacity is in J/(mol K) in the prose, stems, hints, and table headings of
  section pages and Knowledge Checks (lint `entropy-unit-form`; lint
  `gas-constant-unit`); the appendices keep the source's exponent form, and
  display math keeps the source's mol⁻¹ K⁻¹.
- **"Wave–particle" takes an en dash**, and a source hyphen that stands for a
  dash ("wave-they", "range-wavelengths") is set as the dash the house uses
  elsewhere on the page, with a footer clause (lint `dashHyphens`: a hyphen
  before a clause-opening word — they, it, these, which, but — and one between
  a range's numbers with a unit, "3 kHz-300 GHz"; a dash-hyphen before any
  other word, "range-wavelengths", is the reader's to catch).
- **In items every Greek letter is written one way**: the letter itself in a
  `textin`, a `sortbins` label, or a rubric clause (one with a subscript is
  `physics.md`'s, "Lints"); math (`$\sigma$`, `$\alpha$`) in a
  `multiplechoice` or `fillin` question, option, hint, or key, and in a
  `selfcheck`'s question, hint, and model answer, as in the body (lint
  `greekOutsideMathInGradedItems`: a letter outside math in a choice or a
  fill-in; lint `selfcheckGreekHits`: one in a self-check's question, hint, or
  model answer, its figures' alts aside; a hyphenated prefix, "α-amino acid",
  keeps the letter). A `textin`
  key takes the letter or its name as the module prints the term: the grader
  reads the two as one, so neither is an `accept` member (lint `lintHugo`).
- **American spelling and the curly apostrophe** in prose, alts, and item
  text — "labeled", "color", "gray", "Oxygen’s" (lint
  `britishSpellingAndStraightApostrophes`: "labelled", "colour", "grey";
  `straightApostrophes`). A word the source itself spells otherwise (6.5's
  “silver-grey”) is quoted, in curly quotation marks, in the footer clause that
  names the change. A straight ' stays in front matter, code, math (a prime), a
  link target, an HTML attribute, and a foot or minute mark after a digit; the
  grader reads a typed straight apostrophe as the curly one.
- **Descriptive subscripts are upright**: `$E_\text{f}$`, `$n_\text{i}$`; a
  subscript that is itself a variable stays italic (`\sum_i`) (lint
  `italicDescriptiveSubscripts`: a bare `f` subscript; any other is read).
- **A formula set by hand in math is a lint error**: `\text{H}_2\text{O}`,
  and `\mathrm{H_2O}` — write `\ce{…}`. The lint leaves alone what it cannot
  tell from variables, a bare `H_2O` among them, so those are read on the
  rendered page.
- **Symbols for quantities are ordinary math**: `$K_\text{sp}$`, `$\Delta
  H^\circ_\text{f}$`, `$P_1V_1 = P_2V_2$`, `$d = \frac{m}{V}$` — italic
  whatever the source's markup (1.3 prints d, m, and V upright), and the same
  symbol named in a prose parenthetical is math too: "its mass ($m$)", and in
  a table heading or a caption (lint `italic-quantity-in-headings`). A word
  equation keeps its words upright: `$\text{density} =
  \frac{\text{mass}}{\text{volume}}$`. A numeric exponent is math: `$6.022
  \times 10^{23}$`.
- **A fraction in inline math is `\frac`**, as the source sets it, and
  `\dfrac` is banned across the library (lint `lintHugo`). **The ban is kept on
  watch**: where it makes a question worse or degrades content — digits that
  cannot be told apart, a fraction of fractions that cannot be read, a stem a
  learner would misread — the author reports the item (page, line, the fraction,
  what is lost). Display math (`$$…$$`) sets `\frac` at full size, and so does
  **a multiple choice whose every option is one formula with a stacked
  fraction** (12.1's chains of rate expressions), from the author's plain
  `\frac` (browser test `tests/browser-check.spec.mjs`: on a Chemistry page, by
  the styles both books share).
- **A number in scientific notation never breaks at its ×**: nothing is
  written for it (browser test `tests/browser-check.spec.mjs`). Write no
  no-break spaces; a number and its unit in prose may part at a line end.
- **Digit grouping.** In prose — body text, a stem's words, a table cell —
  digits are grouped exactly as the CNXML prints them: never add or remove a
  comma (the source writes both "1000 mL" and "1,000 mL"). Inside math every
  number of four or more digits is grouped (`$8{,}119$`, an `answerDisplay`
  of `$5{,}371\ \text{°F}$`, `1{,}000\ \text{mL}`), whatever the source
  prints; only a year stays bare. The lint takes a bare 1000–2099 for a year
  except before a unit, with a decimal part, in an `answerDisplay`, or where
  the same item or paragraph prints that value grouped, so any other number in
  that band that is not a year is grouped by hand. A number with a decimal part
  is grouped too, `6{,}894.8` (lint `lintHugo`, on Physics and Chemistry). The
  grader reads a typed `5,371` as 5371.
- **Rows of an `aligned` display that each hold a fraction are separated by
  `\\[6pt]`** (lint `crowdedFractionRows`).
- **A proportionality sign is math, `$\propto$`** (lint `bareProportionality`).
- **A micro prefix inside math is `\mu` before the unit**, `\mu\text{g}`,
  never `\text{µg}` (lint `strictTextProblems`); prose keeps µ (U+00B5).
- **A tilde that means "about" before a math span goes inside the span**,
  `(${\sim}10^{-3}$ mol)` (lint `tilde-outside-math`: `~` or `∼` directly before
  a `$`; a tilde in a span of its own is read).
- **A dollar sign inside math is `\text{\textdollar}`**; `\$` is for prose
  only (lint `lintHugo`).
- **A cancelled unit is `\cancel{\text{…}}`**: `$$4.7\ \cancel{\text{g K}}
  \times \frac{1\ \text{mol K}}{39.098\ \cancel{\text{g K}}} = 0.12\
  \text{mol K}$$`. The footer of a page that uses it says "unit cancellation
  set with a diagonal strike".
- **A `textin` question prints a power of ten in Unicode** (`7.1 × 10⁻¹²`;
  lint `lintHugo`: no `$…$`).

Originals: chemistry.md "Notation".

## Measured quantities

A computed quantity is keyed with the digits its data support (`0.674 M`,
`4.585 × 10²² atoms`), and the digits are part of the answer, so a measured
quantity declares both tokens and is compared at the key's own precision:

```
{{</* fillin
  question="Calculate the molarity of 6.52 g of CoCl₂ (129.8 g/mol) dissolved in an aqueous solution with a total volume of 75.0 mL. Enter the molarity in mol/L."
  answer="0.670"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.670\ \text{mol/L}$"
  hint="Convert the mass to moles and the volume to liters first."
*/>}}
```

(This stem prints its molar mass, so its allowance is `0`; the tables below
grade `0.674`, no item's key, under `last-digit:1`.)

- **`sig-figs:<n>`** (1–9): the answer is written to n significant figures.
- **`last-digit:<k>`** (0–2): the response, rounded to n figures, may differ
  from the key by k units of the nth digit. Which k: "Numeric keys",
  "`last-digit` is decided by where the numbers come from".
  - Both tokens are always declared together, and `sig-figs:1` takes
    `last-digit:0` (lint `measuredKeyProblem`).
- **`stem-value`** beside the pair where the stem prints the value to be
  rounded (1.5); any other stem number typed back is "Not quite" (lint
  `stemValueProblem`; gate `verify:replay`).
- **`decimal-places:<n>`** (1–6) in place of `sig-figs:<n>` for a logarithm
  (a pH, a pOH, a pK), beside its `last-digit:<k>`: the same comparison counted
  from the decimal point, n the figures of the datum it is the logarithm of.
  The key is one plain decimal with n places (`4.74`, `-0.40`);
  `decimal-places:1` takes `last-digit:0` (lint `measuredKeyProblem`). The
  closing names the quantity, not the count: "Enter the pH." A sound level in
  decibels is not ruled by this bullet: it is open until Chapter 17's values
  reading.

- **Nothing else changes how a computed value is compared** (a value read off
  a graph has its own form, `chemistry.md`, "Graph readings"; no width and no
  second value: "Numeric keys", "No width is chosen"). A key worked from this
  book's periodic table, against `0.08644` under `sig-figs:4 last-digit:1`:

  | Typed | Verdict | Why |
  |---|---|---|
  | `0.08643`, `0.08644`, `0.08645` | correct | the key and one unit of its last figure either side |
  | `0.086443` | form | "…now round it to 4 significant figures." |
  | `0.0864` | form | "…now give it to 4 significant figures." |
  | `0.08642` | incorrect | the near-miss sentence below, with its second sentence: what four-figure atomic masses give |
  | `56.104` against `56.108`, five figures | incorrect | the near-miss sentence, up to ten units off at five figures |
  | `85.65` against `85.6`, `sig-figs:3 last-digit:0` | form | "That value is right, and lies exactly halfway between two roundings. Carry one more digit if you can, or round to the even digit, and give it to 3 significant figures." |
  | `175` against `170`, `sig-figs:2 last-digit:0` | incorrect | "That value lies exactly halfway between two roundings. Carry one more digit, then round to 2 significant figures." |
  | `0.08634` | incorrect | "Not quite": a molar mass rounded to 232 |

What the learner sees, against the key `0.674` under `sig-figs:3
last-digit:1`:

| Typed | Verdict | Feedback |
|---|---|---|
| `0.674`, `0.675`, `0.673`, `6.74×10⁻¹`, `6.74e-1`, `6.74 x 10^-1` | correct | The letter x is the times sign a plain keyboard has: between a numeral and a power of ten it is read as one |
| `0.67442` | form | "That value is right — now round it to 3 significant figures." |
| `0.67` | form | "That agrees with the answer as far as it goes — now give it to 3 significant figures." Said of a response written to fewer figures that EQUALS the key rounded to the response's own count of figures |
| `6.52/128.9/0.0750` written as a fraction | form | "…now finish the calculation and enter just the result, to 3 significant figures." |
| `0.674 M`, `0.674 mol/L` | unit | "That value is right — enter it without the unit." |
| `0.676` | incorrect | "Close, but not within rounding of the answer. If you rounded partway through, carry the extra digits through every step and round only the final result. If you looked up a value, such as an atomic mass, use every digit the table prints." Said of a response written to the right count of figures (or a readout that rounds to one) that misses the allowance by one unit of the last figure of a two-figure key, or by up to two of a longer one, or that is within ten units of a key of five or more figures under `last-digit:1` or `2`; never at one figure |
| `0.6`, `0.774` | incorrect | |
| `802` against `-802`; `-265` against `265` | incorrect | "The size is right, but the sign is not. Check whether the value should be positive or negative." Said of a response right but for its sign, inside the item's own allowance (or the readout of such a value); no key or allowance changes, and it names no quantity |
| `1.31` against `1310`; `1310` against `1.31` | incorrect | "The digits are right, but the value is a thousand times off. Check the unit the question asks for." Exactly 10³ or 10⁻³ times a right value (J typed where kJ is asked); never for 10¹, 10², or 10⁶, nor a value merely near |
| `3` against `-3`; `-1` against `1`, under `whole-number` | incorrect | "The size is right, but the sign is not. Check whether the value should be positive or negative." — never against a key of 0 |
| `3-` against `-3`; `4+` against `4`, under `whole-number` — the sign typed after the number | form | "That has its sign after the number. Type the sign first." A sign typed last on another size is plainly incorrect |
| `0.000`, `-0.00` against `0`, under `whole-number` (a zero from a datum of zero or a definition, 17.4) | correct | the page's own 0.000 V; a nonzero key still refuses `2.0` (form) |
| `0 V` against `0`; `6 V` against `6`, under `whole-number` | unit | "That value is right — enter it without the unit." Read as a measured quantity reads its unit; `6.0 V` against `6` is form, `5 V` incorrect |

- **`0.67`** (fewer figures): where the digits the key drops are exactly a 5
  (a tie: the key is itself rounded), either neighbour is `form`: `7.1` and
  `7.2` against `7.15`.
- **`0.67`**: a power of ten one place coarser is no rounding: `10` against
  `7.5` and `1.0` against `0.974` are incorrect.
- **`0.67`**: one figure short is `form` at any count; two or more short only
  from two figures shown (`180.2` against `180.156`). A single figure two or
  more short (`0.7` against `0.674`) is incorrect with nothing said.
- **`0.67`**: a whole number ending in zeros is tried at every count it may
  show under the same rules (`1000` against `1040`, the key to two figures),
  so read at one figure and two or more short it is refused like any other:
  `90` against `89.4`.
- **`0.67`**: at any count, the key's own number with its zeros left off is
  `form`: `8` and `8.0` against `8.00`.
- **`0.676`**: the second sentence ("If you looked up a value …") is added
  only under `last-digit:1` or `2`, where a factor is looked up.
- **`0.676`**: the whole sentence is also said of a response of four or more
  figures written ONE figure short and within two units of what the key
  rounds to there (`123.88` against `123.896`).
- **`1.31`**: the near-miss zone is read first and cannot hold such a value.
  A response a thousand off AND of the wrong sign (`0.802` against `-802`)
  gets the thousand sentence, not the sign sentence.
- **`-802`**: a minus typed as an en dash or U+2212 in sign position — a
  leading sign, an exponent's — is the minus (`–802`, `6.74×10^{–1}`);
  between two numbers (`3–5`) it is no minus (test
  `assets/js/lib/math/check-answer.test.mjs`).

Rules for the key and the stem:

- **The key is one number**, a decimal or `a\times10^{n}`, written to the n
  figures it declares; an answer of two quantities (`5371 °F, 3239 K`) is two
  fill-ins (lint `measuredKeyProblem`).
- **The stem names the unit**, and the key carries none: "Enter the molarity
  in mol/L", "Enter the enthalpy change in kJ/mol". A response with the unit
  after the right number — one letter included — is told to drop it.
- **Count n from the stem's data**: "Numeric keys", "A whole-number datum in
  a stem counts every printed digit". The plain response `400` satisfies
  either count (two figures or three); `4.0 × 10²` shows two figures and
  `4.00 × 10²` three.
- **Either notation is accepted** unless the ask names one: `decimal`
  requires a plain decimal; `scientific-notation` only where the question
  says "scientific" or "exponential", never from how the key is written
  (lint `lintLeaks`) — a calculator's `4.585e22` is then `form`.
- **A percent** is keyed bare with the stem naming it ("Enter the percent
  yield as a number, without the percent sign"); a typed `%` is then a unit.
  A key ending in `\%` declares `percent` (lint `measuredKeyProblem`: a
  `sig-figs` key; `lintHugo`: any key whose question asks for a percent).
- **A count** (significant figures in a number, protons in an atom, a
  reaction order) is not a measured quantity: `whole-number`.
- **A key written as a bare power of ten is an exact factor.** `10^{-2}`
  under `sig-figs:1 last-digit:0` accepts every writing of that number —
  `0.01`, `0.010`, `1.0\times10^{-2}`, the book's `\times10^{-2}` — and
  refuses a value that merely rounds to it (`0.0104`). A MEASURED one-figure
  result is keyed with its coefficient, `1\times10^{3}`, and keeps the count:
  `1.0\times10^{3}` is then `form`.
- **Typing a two-digit exponent works**: in a measured-quantity field every
  digit typed after `^` stays in the exponent.

Originals: chemistry.md "Measured quantities".

## Figures

**A figure is the source's own: every image ships as the source's raster
through `mediafigure`** — but for a graph a graded item reads a value from,
which `physics.md` rules ("Decided", 5) — and only a defect of the drawing is
corrected on it: a wrong, cut-off, or overprinted label, a margin, a line
moved off a letter, a wide row broken in two. Each correction is one recorded
step of `tools/source/media-edit.py`, listed in the book's media manifest, so
that a new download repeats it, and is named in the page's footer; the author
reports the correction a figure needs, and the parent makes it; the alt
describes the corrected image. What needs a new drawing gets a Source note
instead. The rest is under `chemistry-inherited.md` "Figures" — the alt and
`longdesc` policy, and the rule that every claim comes off the artwork.

The manifest guesses `photo` for every image: **set `kind` on every figure**
from the picture — a photograph is a `photo`, a drawing, chart, structure, or
labelled apparatus a `diagram`. A composite with a drawn panel that carries
information of its own (2.7's photograph beside two ball-and-stick models) is
a `diagram`; a composite of photographs is a `photo`.

**Every alt is written from the artwork; the source's alt is never kept as it
stands.**

An image outside any captioned figure takes the answer for its shape:

| The source has | Write |
|---|---|
| a structure or diagram in running text or a worked example | a `mediafigure` where the source places it, **with no caption** (the source prints none), `kind="diagram"`, and an alt read off the artwork |
| an image in an exercise stem | the `mediafigure` directly above the item, the stem saying "the figure above" or "shown above" so the answer ledger binds the two |
| a drawing as the keyed answer ("Write the Lewis structure for…") | a `selfcheck` whose model answer is the `mediafigure` followed by one or two sentences saying what the drawing shows |
| a table printed as an image (the ICE tables of chapters 13–15) | a Markdown table transcribed from the image with every column it prints, the image dropped, and the footer saying so |

- **An image in an exercise stem**: the alt describes what is drawn and never
  states the answer.
- **A drawing as the keyed answer**: the rubric clauses come from the
  sentences after the drawing.
- **A cell that spans rows in a section's table is repeated on each row it
  covers** (21.6's exposure of 1000 rem beside its three effects), as an
  appendix's is (gate `verify:source-tables`: on a row inside the source's
  span the page prints the carried value exactly or leaves the cell blank;
  any other number there, or the value on a row outside the span, fails).
- **A table printed as an image**: a drawing that shares the image is kept as
  a crop (the molecular model beside each of 3.1's calculation tables): a
  manifest entry of its own with a `crop` of the source image (`npm run
  source:media -- --book physics-1 --crops`), which the author reports and the
  parent makes, its alt describing the model alone, and the footer saying the
  table was replaced and the model kept. **A table whose cells are themselves
  drawings stays the source's image**, with an extended description that
  transcribes its cells and the footer saying so (the table of functional
  groups on 20.1: a structure and a ball-and-stick model in every row).

```
{{</* selfcheck question="Write the Lewis structure for arsenic trifluoride, AsF₃." hint="Count the valence electrons first." */>}}
{{</* mediafigure src="chemistry/CNX_Chem_07_03_Question7c_img" kind="diagram" alt="A Lewis structure: an arsenic atom with one lone pair, single-bonded to three fluorine atoms, each with three lone pairs." */>}}
{{</* /mediafigure */>}}

Arsenic is the central atom, single-bonded to three fluorine atoms. Arsenic keeps one lone pair, and each fluorine atom has three lone pairs.
===CHECKS===
arsenic is the central atom
single-bonded to three fluorine atoms
each fluorine atom has three lone pairs
{{</* /selfcheck */>}}
```

A drawing answer is never converted to a multiple choice: the source keys one
structure and prints no wrong ones to offer.

**The source gate holds a drawing answer to its picture**: where a part's
whole answer is an image, the `selfcheck`'s model answer shows that image,
not none and not a neighbouring part's (gate `verify:source-keys`). Where the
answer is a name AND a drawing ("ethanol [structure]", 2.4), the model answer
is the source's words carried whole, then the figure, then the sentence about
the drawing.

Originals: chemistry.md "Figures".
