# Chemistry — subject playbook

This file records the source, the page skeleton,
the exercise rules, the notation and grading rules the engine enforces, and
the figure rules. Every rule here is operative as written and is stated
once. The book is complete (December 13, 2026: 21 chapters, 114 sections,
13 appendices, 7 Knowledge Checks; the completion audit is in
`docs/history/chemistry.md`), so these rules govern edits and re-reviews of
its pages (`docs/re-review/README.md`) and are the template for the next
physical-sciences book. "What is still open" lists what no gate holds yet.

`docs/authoring-playbook.md` is the shared core. Chemistry's prose, key
terms, feature boxes, and figures are shaped like the life-sciences books',
and its fill-ins follow the math books' answer shapes with the
measured-quantity tokens described here. **What it takes from those three
playbooks is stated once in `docs/subjects/chemistry-inherited.md`, which
an author and a checker read in their place**; where a rule below differs,
this file wins. **A rule changed in "The section page, in order", "Exercises",
"Notation", "Measured quantities", or "Figures" is changed in
`docs/subjects/physics-inherited.md` too**, which states them for Physics.

## Source and authority

- **Pinned source:** `openstax/osbooks-chemistry-bundle` at the commit in
  `data/openstax/source-lock.json` (bundle `chemistry-bundle`, book
  `chemistry`, collection `chemistry-2e`, `col26069`). The checkout is
  scoped to the Chemistry 2e collection
  (`moduleScope: "mapped-collections"`, 149 modules);
  `npm run source:fetch -- --bundle chemistry-bundle` materializes it.
- **Visual authority:** `sources/Physical Science/chemistry-2e_-_WEB.pdf`
  (generated 2026-04-20). The baseline is the last upstream commit before
  that date, `7d41ed00`.
- **The pin postdates the PDF.** Where the PDF and the CNXML disagree in a
  module the commits since `7d41ed00` touch, run
  `git diff 7d41ed00 HEAD -- modules/<id>` in the checkout before logging an
  erratum: the difference may be a correction the PDF predates.
- **Structure:** flat — 21 chapters, no units, 114 numbered sections
  (chapter 18 has 12). Each chapter's first module becomes the chapter
  `_index.md`. The 13 appendices (`m68859`–`m68871`: the periodic table,
  Essential Mathematics, and eleven data tables) are authored as reference
  pages and mapped ("Appendices"). The preface (`m68662`) is not mapped.
- **What the source keys:** only the odd-numbered end-of-section
  exercises, as in the printed book, and every Check Your Learning; none
  is multiple choice. About a third of the keyed answers are one number
  with a unit; the rest are sentences, lettered multi-part answers,
  formulas, names, and 65 drawings. Objectives are in `md:abstract`.
- **License:** the pinned `LICENSE` and the collection metadata say
  **CC BY-NC-SA 4.0**. Senior contributing authors for the footer: Paul
  Flowers, Klaus Theopold, Richard Langley, William R. Robinson.

## Where the files go

`content/physical-sciences/chemistry/NN-chapter-slug/NN-section-slug.md`,
with `NN` the upstream chapter and section numbers. The cover lists chapters
as plain bullets — the source has no units and none are invented. The lock's
`authoringStatus` is `complete` and the cover carries no `authoring_status`. The appendices are
`content/physical-sciences/chemistry/appendices/<letter>-<slug>.md`
("Appendices").

## The section page, in order

The page is the life-sciences section page (`chemistry-inherited.md`,
"The page") — objectives
callout, body with one `##` per CNXML `<section>`, bold `<term>`s, feature
boxes as callouts, `mediafigure`s, Markdown tables, `## Summary`,
`## Key terms`, `## Practice`, the attribution footer — with these
differences:

1. **Feature boxes.** Every feature box is a `callout type="info"`. The
   callout's first line is the printed box name in bold, then the note's
   own `<title>` in italics:

   | `<note class>` | First line |
   |---|---|
   | `link-to-learning` | `**Link to Learning**` (no title; **the link covers the noun phrase that names the destination**, with the source's words that describe it: "a [video of the complex mixture of compounds present in *aqua regia* dissolving it into solution](…)") |
   | `everyday-life` | `**Chemistry in Everyday Life.** *Title.*` |
   | `sciences-interconnect` | `**How Sciences Interconnect.** *Title.*` |
   | `chemist-portrait` | `**Portrait of a Chemist.** *Title.*` |

2. **Worked examples.** A source `<example>` is prose in the body, at its
   source position, in the math books' form: `**Example.** *Its title.*`
   and the problem; `**Solution.**` and the worked solution, every display
   equation transcribed; then its Check Your Learning as the interactive
   item or items the answer's shape calls for (below), directly after the
   solution with no "Check Your Learning" label. The source's printed
   `Answer:` is the key of that item and is not printed as prose. A
   "reason" the solution gives is a claim to test ("Source defects").
3. **A display equation row fits the column** (44rem, about 60 rendered
   characters). A longer row is broken — the result and any "(round to …)"
   parenthetical on their own aligned row, or the parenthetical moved to
   prose (browser test).
4. **Tables.** A table's title is a bold line directly above the table; a
   table footnote is a sentence directly below it, marked `*`, `†`, `‡`,
   `§` in the order the notes first appear (written `\*` for the first).
   The source's numbered markers are not kept. A cell the source sets on
   two lines keeps them with `<br>` (9.1).
5. **`## Summary`** is the module's "Key Concepts and Summary" section, one
   bullet per source paragraph.
6. **`## Key equations`** — the module's `key-equations` section, one
   equation per bullet set as inline math, between `## Summary` and
   `## Key terms`, only where the module has one. An equation is written in
   the form the body gives it, wherever the source's key-equations table
   differs from the body's equation: where 1.6's list lets a unit stand in
   for a quantity (`T_K = °C + 273.15`), the page writes the body's
   $T_\text{K} = T_{°\text{C}} + 273.15$, the footer says so, and the
   difference is an erratum. A `###` heading under `## Practice` drops the
   objective's closing period (lint); the objectives callout keeps the
   source's punctuation.
7. **`## Key terms`** is the module's glossary in its CNXML order, every
   definition ending with a period (lint; the footer does not disclose the
   added periods), an alias roman and outside the bold (lint: an
   "(also, …)" inside the bold, or set in `*`/`_` emphasis where it
   directly follows the dash; a starred headword's entry, an alias after
   another parenthesis, and an alias in other words are read):
   `- **solution** — (also, homogeneous mixture) combination of …`.
8. **The pooled end matter of the PDF** (Key Terms, Key Equations, Summary,
   and Exercises printed once at the chapter's end) is each module's own in
   the CNXML, and that is where the page takes it from.
9. **Small conventions every page follows.**
   - The frontmatter description ends "— adapted from OpenStax Chemistry 2e,
     Section N.M." and the page's first figure, and only it, is `eager="true"`
     (lint); a reference to a numbered figure or table in running text becomes
     a describing phrase ("the table of densities of common substances"), and
     a bare parenthetical one — the source's "(Figure 2.16)" — is "(shown in
     the figure below)", or "the photograph", "the table".
   - **A reference to another section is a link to that section's page**: the
     section named by number and title, the absolute site-root path as its
     target,
     `[Section 5.1 Energy Basics](/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/)`,
     in the body, in an example, in a Source note, and in an exercise stem
     alike, with what is meant there named in words beside it ("the table of
     specific heats of common substances in [Section 5.1 Energy Basics](…)")
     (lint
     `section-reference-unlinked`: a plain "Section N.M" in a body, a Source
     note, a caption, or a stem, where that section's page is on disk; the
     footer's changes-list and a hint are not read). The footer says "each
     reference to another section of this book linked to that section's page".
   - **A reference to an appendix is a link to the appendix's page** in the
     same places,
     `[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)`.
     The footer says "the references to Appendix G linked to its page in this
     book". A hint may name an appendix or a section but takes no link
     ("Hints").
   - **A hint names the section that teaches what the item needs and this page
     does not** — a definition as well as a constant or a table (11.1's
     force-name items need Section 10.1's forces, and the attraction of an ion
     for a polar molecule, which Section 11.2 defines).
   - **A reference to a whole chapter is resolved to the section meant**: the
     source's words stay and the section follows in parentheses as a link —
     "the chapter on thermochemistry ([Section 5.3 Enthalpy](…))" — never a
     link to the chapter's landing page (lint; a link that names the chapter's
     opening figure, which is only on the landing, is the exception). Where
     the reference already stands inside a parenthesis, the link follows a
     comma instead of a second parenthesis ("(an exothermic change, as
     discussed in the chapter on thermochemistry, [Section 5.1 Energy
     Basics](…))"). "Later in this chapter" and its like are resolved the same
     way, and to "(earlier in this section)" where the passage is on the page
     (lint).
   - **Where the content asks the learner to consult what an appendix holds,
     the words are linked to that appendix even where the source links
     nothing.** A stem, an example, or a body sentence that sends the learner
     to a table the page itself does not show — "Using the periodic table,
     predict…" on 2.6, which shows none (Appendix A); a formation enthalpy, a
     solubility product, an ionization constant, a reduction potential, a
     half-life the item needs and does not print (G, J, H and I, L, M); a
     conversion factor or a constant the page's own tables lack (C, D) — links
     the phrase that names the thing, in the source's words and nothing added:
     `Using the [periodic table](/physical-sciences/chemistry/appendices/a-the-periodic-table/), predict…`.
   - **Where the stem has no words that name the thing, it takes one linked
     parenthesis** after the source's stem, before the closing sentence:
     "(Standard enthalpies of formation are in [Appendix G](…).)". A hint may
     also name it, never alone. A worked example using an unprinted constant
     takes the parenthesis too (14.6).
   - **The periodic table is on every page of the book, so no sentence is
     added for it**: the page rail carries a "Periodic table" control that
     opens the table in the figure viewer without leaving the page, and a link
     to Appendix A in a section's body or stems opens the same viewer. So
     where a stem names no table — 2.3's "the ion with 54 electrons, 53
     protons, and 74 neutrons" needs an element for an atomic number and says
     nothing of where to find it — the stem stays the source's words, and so
     does every item whose data are atomic masses (a molar mass, a percent
     composition), however many there are. An added "Use the periodic table."
     does not build (lint). **Every other appendix still needs its link on
     each item that needs it**, since each item is answered on its own and
     only the periodic table is at hand. A page that shows the table itself
     (2.5 prints the periodic table) links the words all the same wherever a
     stem says them.
   - **A link to a table appendix opens the table over the page**: Appendices
     C–M declare `lookup: true`, and on a section page a body link to one of
     them opens it in a dialog with a "Filter rows" field ("Appendices"
     below). The stem takes the link, in the source's words, and no sentence
     is added about the dialog or the filter. Appendix B is prose and stays a
     page the reader goes to. The footer says where the words were linked:
     "the words “periodic table” linked to Appendix A …, the source linking
     nothing there". A link is not a word of the stem: the source gates read
     the stem without it (test).
10. **What the page adds to the source's body.** The body is the source's
    text, and three things only are added to it, each named in the footer:
    - a `*Source note:*` paragraph ("Source defects and Source notes");
    - **a sentence the section's own exercises need and nothing on the
      page gives**: a method no example shows, or a datum no table prints
      (1.6 keys 161 in.³ to liters and never raises a conversion factor to
      a power, and its table lacks the quart–ounce and gallon–quart
      relations two exercises need: the page adds one sentence on a unit
      raised to a power, illustrated with units no exercise uses, and one
      that points to Appendix C, linked). One or two plain
      sentences, in the body where the method belongs, never in a hint ("a
      hint is not where a needed number lives") and never a sentence that
      works an item's own numbers;
    - **a worked example of the book's own, brought forward from the
      section that prints it**, where this section's exercises ask for a
      method its own examples never work and a later section's example
      does: 4.2 asks for basic-solution balancing and works none, so
      Section 17.1's example "Balancing Equations for Redox Reactions in
      Basic Solutions" is placed after 4.2's acid example, its equations
      the source's, its step text 4.2's, with a Source note saying where it
      comes from. The later section keeps its example when it is authored.
      Never an example the author writes: its answer would be
      author-derived.

## Exercises

**Every keyed source exercise reaches the page, one component per lettered
part, in source order within its objective group. The unkeyed exercises are
omitted, and the footer says how many.** An item is built on those keys and
on the module's glossary and summary, never on an answer the author derived.
An example may end with more than one Check Your Learning, each with its own
Answer note (5.2's copper example); each is a keyed unit the page
carries, the first `<example id>#check`, the second `#check2`. A Check Your
Learning's stem includes the display equations between its paragraphs (a
Hess's-law check prints its reactions as equations).

The component follows the SHAPE of the source's keyed answer. The table
names each shape the book has met; what to build for it is its row under
"Shape rows", **read on demand**: the rows the run facts list for the
section ("Reading list") — or, on a re-review, which has no run facts, the
rows `node tools/source/chemistry-shapes.mjs <chapter> --rows <N.M>` prints
for it — every row they cite, and the row of any other
shape a keyed answer fits. A row is cited by name: the `name` row.

| Row | The keyed answer is |
|---|---|
| `number` | one measured or computed number |
| `count` | a count ("how many significant figures", "how many protons"), or an exact zero the answer reaches from counts ("ΔS = k ln 4/4 = 0", "0 J/K") |
| `named-notation` | a number in a named notation ("in exponential notation") |
| `closed-set` | one of a closed set the stem or its figure names (physical or chemical; element, compound, or mixture; exact or uncertain; an inch, a foot, a yard, or a mile; Archer W, X, Y, or Z) |
| `direction` | the direction a reaction proceeds or an equilibrium shifts ("proceeds left", "forward", "shift toward the reactants") |
| `judgment-with-number` | a judgment the key supports with a number ("yes; weight = 89.4 kg") |
| `thermochemical` | a thermochemical equation and its ΔH ("For the reaction H₂(g) + Cl₂(g) ⟶ 2HCl(g) ΔH° = −184.6 kJ") under a stem that asks a number ("What is the enthalpy change …?") |
| `two-units` | a number in each of two units the stem asks ("1310 J; 313 cal"), or one value printed twice ("41,360 J/mol or 41.4 kJ/mol", "37 g (0.27 mol)") |
| `choice-with-reason` | a choice from the stem's set with a reason ("law (states a consistently observed phenomenon…)"; "increased, because…") |
| `two-categories` | a choice that can name two of the stem's categories ("symbolic, microscopic") |
| `prefix-factor` | an SI prefix's factor ("× 10⁻²") |
| `unit-name` | the name of a unit that is one word or a counted word ("meters", "kilograms", "square meters", "cubic meters") or of a prefix ("centi") |
| `compound-unit` | a unit that is a quotient or a product ("meters/second", "kilograms/cubic meter"), or one whose degree sign is the point ("kelvin", never "°K") |
| `name` | the name of a compound or an ion ("chromium(III) oxide", "the selenide ion") |
| `formula` | a formula or an ion's symbol ("Mn₃(PO₄)₂", "FeCl₃·2H₂O", "Se²⁻", "¹⁴C") |
| `condensed` | a condensed structural formula ("CH₃CH(OH)CH₃", "CH₂=CH₂"), alone or beside the words that answer the rest of the part |
| `nuclear` | a nuclear equation, every nuclide with both numbers ("²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n"), or a decay series of them |
| `equation` | a balanced equation, a half-reaction, a net ionic equation |
| `configuration` | an electron configuration ("1s²2s²2p⁶3s²3p²", "[Kr]5s²4d¹⁰") |
| `atom-and-ion-configurations` | an atom's configuration and its ion's, or two ions', in one answer ("1s²2s²2p⁶3s²3p¹; Al³⁺: 1s²2s²2p⁶"; "…4p⁵; …4p⁶" for Br and its ion, unlabelled; "K⁺: [Ar], Mg²⁺: [Ne]") |
| `core-configuration` | an ion's configuration printed as a bare noble-gas core ("K⁺: [Ar]") |
| `ordering` | an ordering ("Rb < Li < N < F", "Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺") |
| `comma-ordering` | an ordering the source prints with commas ("H, C, N, O, F" for "…in order of increasing electronegativity: C, F, H, N, O") |
| `tied-ordering` | an ordering whose members the page's own data tie (7.2: H and P, both 2.1 in the electronegativity figure) |
| `quantum-numbers` | a set of quantum numbers for ONE orbital or electron ("4 0 0 ½"; one per label, "x. 4 0 0 ½, y. 2 1 0 ½, z. 3 2 0 ½") |
| `subshell` | a subshell ("2 p", "4 d") |
| `hybridization` | a hybridization ("sp³d", "The selenium atom is sp³d hybridized.") |
| `bond-order` | a bond order, or one per species ("H₂ bond order = 1, H₂⁺ bond order = 0.5, …"; "N₂ has a bond order of 3") |
| `strongest-bond` | bond orders of a group and its member with "the strongest bond" ("…, strongest bond is O₂²⁺") |
| `probability` | a probability counted from microstates, printed as a fraction ("The probability for all the particles to be on one side is 1/32") |
| `one-sentence-several-parts` | one sentence answering several lettered parts ("(a) is a π bond with a node along the axis connecting the nuclei while (b) and (c) are σ bonds that overlap along the axis.") |
| `values-by-atom` | values sorted by atom, each segment opening with its symbol ("P atoms, trigonal pyramidal; S atoms, bent, with two lone pairs; Cl atoms, trigonal pyramidal") |
| `yes-or-no` | a yes or no that opens the answer ("No, two of the p orbitals …"; "Yes, fluorine is …") |
| `count-per-label` | one count per label the stem names ("x. 2, y. 2, z. 2" for three orbitals drawn (x), (y), (z)) |
| `count-beside-labels` | a count said beside labels that are no numbers ("n = 4", "The five degenerate 3d orbitals", "15 (5A)") |
| `lettered-choice` | a choice the answer names by its LETTER among the stem's lettered parts ("(a) Mg (b) Si (c) S (d) Both Mg and S (e) Both Si and S" → "Although both (b) and (c) are correct, (e) encompasses both and is the best answer.") |
| `lone-letter` | a lone letter answering a lead-in that asks for THE one part at an extreme ("For which of the following substances is the least energy required …? (a) MgO … (e) MgF₂" → "(d)") |
| `list-members` | members of the stem's unlettered list, named by the answer ("…isoelectronic with Br⁺: Se²⁺, Se, As⁻, Kr, Ga³⁺, Cl⁻?" → "Se, As⁻") |
| `formulas-with-or` | two formulas after an "or" ("Ne or He") |
| `formula-and-quantity` | a formula and the symbol of a quantity the module abbreviates ("O, IE₁") |
| `ions-by-charge` | two ions the stem tells apart by their charges ("Which ion with a +1 charge … Which ion with a –2 charge …?" → "Rb⁺, Se²⁻") |
| `several-at-once` | several of these at once ("calcium, Ca"; "ionic, Ba²⁺, O²⁻"; "molecular C₂H₂, empirical CH"; an equation and a mass) |
| `particle-counts` | counts of particles ("47 protons, 47 electrons, 62 neutrons") |
| `nuclide` | a nuclide symbol with its mass number, with or without the atomic number ("¹³³Cs⁺", "²³₁₁Na"), or a particle ("¹₀n", "⁰₋₁e"): the species a nuclear equation's stem leaves out |
| `sorted-list` | a list sorted into the stem's categories by one answer sentence, the stem unlettered ("Ionic: KCl, MgCl₂; Covalent: NCl₃, ICl, PCl₅, CCl₄") |
| `sorted-by-sentences` | a list sorted into the stem's categories by SENTENCES, each opening with its members ("P, I, Cl, and O would form anions because they are nonmetals. Mg, In, Cs, Pb, and Co would form cations because they are metals.") |
| `sortbins` | one of the stem's own categories for each of TEN OR MORE short lettered parts — names or formulas, each sorted into the categories the lead-in lists ("(a) metal, inner transition metal; (b) nonmetal, representative element; …" for ten elements) |
| `sorted-by-letter` | the parts sorted by LETTER under the stem's categories ("ionic: (b), (d), (e), (g), and (i); covalent: (a), (c), (f), (h), (j), and (k)") |
| `names-parts` | an answer that NAMES parts instead of answering each ("Only (b)"; "(a), (b), (c), (d), and (e)") |
| `parts-by-formula` | parts named by FORMULA in a sentence of the answer ("All of these molecules and ions contain polar bonds. Only ClF₅, ClO₂⁻, PCl₃, SeF₄, and PH₂⁻ have dipole moments.") |
| `role` | an answer by role for a reaction the stem prints ("Oxidized: Sn²⁺; reduced: H₂O₂; oxidizing agent: H₂O₂; reducing agent: Sn²⁺") |
| `marked-atoms` | an answer that tells atoms of one element apart by MARKING a symbol inside the formula (underlined in the source: "C̲H₃CCH tetrahedral, CH₃C̲C̲H linear") |
| `charge` | a charge ("4+", "P³⁻") |
| `oxidation-state` | an oxidation state, or one per element of a compound ("H +1, P +5, O −2"; "N, +5") |
| `formal-charge` | a formal charge per element ("H: 0, Cl: 0"; "P: 0, Cl 0"; "C −1, O +1"; "N: 0; all three Cl atoms: 0") |
| `oxidation-states-and-formal-charges` | oxidation states AND formal charges in one answer, each list after its heading ("Oxidation states P +1, S −1⅓, Cl +5, O –2. Formal charges: P 0; S 0; Cl +2: O –1", 8.2) |
| `several-equations` | several equations in one answer ("(complete) … (net)"; an equation for each of three metals; molecular, complete ionic, and net ionic) |
| `reaction-type` | a type of reaction, or a mode of decay, where the stem names no set ("oxidation-reduction (addition)"; "β decay") |
| `name-or-level-per-part` | a name or a level for each lettered part where the stem names no set ("ion-dipole forces; dipole-dipole forces; dispersion forces; …" for "Indicate the most important types of intermolecular attractions…"; "high conductivity (solute is an ionic compound …); … nonconductive (…); low conductivity (…)") |
| `open-equation` | an equation the stem itself says may have more than one correct answer, or one that leaves a reactant to the learner ("an appropriate acid"), or two steps with a chained arrow; not a proton transfer a closing can pin ("…can act as a Brønsted-Lowry acid": `equation`) |
| `amounts-per-part` | amounts answered for each part of another exercise ("0.435 mol Na, 0.217 mol Cl₂, 15.4 g Cl₂") |
| `several-quantities` | two or more quantities ("5371 °F, 3239 K"; a range; a ratio) |
| `sentence-with-symbols` | a sentence or two that hold symbols among their words ("Al will form a cation with a charge of 3+: Al³⁺, an aluminum ion. Carbon will form an anion with a charge of 4−: C⁴⁻, a carbide ion.") |
| `explanation` | an explanation, a list, a description, "answers will vary" |
| `rate-chain` | a chain of rate expressions the stem asks the learner to write ("rate = +½ Δ[ClF₃]/Δt = −Δ[Cl₂]/Δt = −⅓ Δ[F₂]/Δt", 12.1) |
| `rate-law` | a rate law, alone or followed by its rate constant and its order(s) ("rate = k[NOCl]²; k = 8.0 × 10⁻⁸ L/mol/h; second order", 12.3) |
| `mass-action` | concentrations, pressures, and constants multiplied, divided, and raised to powers, with a left side ("[F] = (k₁[F₂]/k₋₁)¹⁄²", 12.6; an equilibrium-constant expression) |
| `change-in-x` | a row of changes in an ICE table, an expression in x per blank ("−2x, +2x" for "2SO₃(g) ⇌ 2SO₂(g) + O₂(g), change ___ ___ +x", 13.4) |
| `graph-reading` | a value estimated from a graph ("About 12.5 L", "about 17–18 mL", "~18 mL") |
| `quantities-in-one-sentence` | several quantities asked in one sentence with no lettered parts ("What is this pressure in atmospheres, in millimeters of mercury, in kilopascals, and in bar?") |
| `drawing` | a drawing |
| `labelled-drawing` | a drawing labelled with the part's own formula ("SeF₆: [structure]") |
| `drawing-and-words` | a drawing and words ("eight electrons: [symbol]"; "[structure] In this case, the Lewis structure is inadequate …") |
| `drawings-and-choice` | drawings for each part and a choice among the parts named in the last part's answer (7.4: "(a) [CO₂] (b) [CO] CO has the strongest carbon-oxygen bond …") |
| `geometry` | a geometry asked alone ("predict the molecular geometry", "Predict the shape", "Describe the geometry about …") |
| `two-geometries` | two values named in one answer ("electron-pair geometry: octahedral, molecular structure: square pyramidal"; "The electron-pair geometry is trigonal bipyramidal. The molecular structure is linear."; "Both the electron geometry and the molecular structure are octahedral.") |
| `bold-marked-part` | a part told apart from its siblings only by bold type inside a formula ("**C**H₃CCH tetrahedral, CH₃**CC**H linear") |

**Multiple choice stays open.** Where a keyed answer is a choice among
things the stem itself prints — its categories, its lettered parts, the
reactants of its reaction, yes or no to its question — the item is a
`multiplechoice` (or, for ten or more short parts sorted into the stem's
categories, one `sortbins` per classification: the `sortbins` row),
auto-graded, and never falls back to a `selfcheck` because a gate cannot yet
read the form: the gate is taught the form, with a test (`run.md` §1 step
6a). The options are the stem's own set, in its order, the key the source's
— never a distractor the author invented. Two rows name their distractors
and are the only exceptions, `compound-unit` and `rate-chain`; an author
adds no third. Where the stem names no set, two rows say where the options
come from, and no author takes a set from anywhere else: `reaction-type`
(the section's own) and `name-or-level-per-part` (the exercise's own
answers).

**An `accept` member is one of two things.** (This is a text answer's. A
number's, an ordering's, and an equation's `accept` have their own rules:
"Numeric keys", "Electron configurations and orderings", "Formulas and
equations".) It is **another name or form
of the answer that the module itself prints** for the same thing — a
synonym, a second name for a compound or a group, an abbreviation, a unit's
symbol: 2.5's "oxygen group" beside the key
`chalcogen` — never one the author
knows from elsewhere, never one the stem prints, and never one the module
calls out of date (the `name` row); a second FORMULA for a substance has
its own rule ("Formulas and equations", "A second formula for one
substance"). Or it is **the key's own words spelled
another way that the grader does not fold**, which no module needs to
print: a British spelling outside the grader's three element folds
(`metres`, `metres squared` — the grader reads sulph- as sulf-, aluminium
and caesium, and nothing else), an irregular plural or singular, the closed
or open form of a compound word (`oxy acid` beside `oxyacid`), the blank's
phrase with its head noun ("Added items"), or another form of the key's own
word that completes the stem's sentence as well (`soy` beside `soybeans`:
1.1). A spelling the grader already
reads — capitals, a hyphen, a regular plural, sulph- — is never a member.
**A third kind, added
on re-review**: a correct standard name or phrasing a learner would type
that the module does not print, when a reference the fixer opened prints it
for the same thing (IUPAC's "oxoacid" beside `oxyacid`) or the page or a
sibling page prints it ("angular" beside `bent`). The
re-review standard (`docs/re-review/README.md`, "Accept lists") governs a
finished page; an author still lists only the first two kinds.

### Stems

- **The source stem stays verbatim.** What an item adds goes after it: "Enter
  the volume in liters." (One exception: the phrase that opens a cell
  schematic's stem, "Cell schematics".) A lettered part's stem is the
  exercise's lead-in followed by that part, the letter dropped, and a lead-in
  that addresses the parts together is restated for the one part and nothing
  else changed: "Classify each of the following changes as physical or
  chemical:" becomes "Classify the following change as physical or chemical:
  condensation of steam". The footer says the lead-ins were restated in the
  singular. **A lead-in with a second sentence ("You may wish to review the
  chapter on …") takes the part in one of two places.** Where its first
  sentence, restated for the one part, ends in "the following" or "the
  following molecule", the part follows that sentence after a colon, before
  the second sentence (18.3: "Write a Lewis structure for the following
  molecule: H₃BPH₃. You may wish to review …"). Where "the following" stands
  inside the first sentence, the part follows the whole lead-in (18.7: "For
  the following, draw the Lewis structure, … and give the hybridization of the
  nitrogen. You may wish to review … NO₂"). A first sentence that names the
  part's kind in mid-sentence ("the following molecule is …") also takes the
  part after a colon at that sentence's end (18.12: "Indicate whether the
  following molecule is polar or nonpolar: XeF₂. You may wish to review …").
- **"Enter the … in …" is added only where the source stem leaves the unit
  open**; a unitless constant closes "Enter the value of $K_\text{sp}$."
  **A closing that carries a unit names its quantity in words, as the page
  names it, never by its symbol alone** — "Enter the standard free energy
  change in kilojoules." — and a symbol may follow its words ("Enter the
  heat, $q$, in kilojoules."; lint: a closing that opens "Enter $…$"). One named unit is spelled out ("grams", "liters", "kelvin",
  "degrees Celsius"); a quotient or product unit is its symbol ("g/mL",
  "m/s", "kJ/mol", "mol/L/s"). A unit the book itself prints only as a
  symbol (amu) is named by that symbol: "Enter the average atomic mass in
  amu."
- **In a `fillin` or `multiplechoice` stem a reaction is `$\ce{…}$`**,
  whether the source set it as MathML or as text with subscripts, and a
  `selfcheck` that shares the stem takes the same form; a `textin` stem
  stays Unicode (it cannot hold math), a condition over its arrow written
  after the reaction, "(in sunlight)" (gate). **One too long for the item's card
  is split after its arrow into two math spans**, `$\ce{… ->}$ $\ce{…}$`
  (browser test; the source gates read either form). **A cell schematic
  in a `fillin` or `multiplechoice` stem is math too**,
  `$\ce{Cu(s) \mid\ Cu^2+(aq) \parallel\ Au^3+(aq) \mid\ Au(s)}$`, as in
  the body; the `textin` that shares the stem keeps the typed bars (17.3
  printed 23).
- **A symbol with its value in a stem is the symbol in math and the value
  and unit in prose**, the minus sign U+2212: `$\Delta H^\circ$ = −314 kJ`,
  `($d$ = 0.7134 g/mL)` — the form of all running text ("Notation"). A unit
  is never inside a stem's math span: `$1.00 \times 10^{3}$ kg`, not
  `$12.0\ \text{kg}$` or `$\Delta H = -314\ \text{kJ}$` (lint). A
  Hess's-law stem reads "…from the following information:
  `$\ce{Sb(s) + 3/2Cl2(g) -> SbCl3(s)}$ $\Delta H^\circ$ = −314 kJ;
  $\ce{SbCl3(s) + Cl2(g) -> SbCl5(s)}$ $\Delta H^\circ$ = −80 kJ`." — each
  reaction and its ΔH, a semicolon between the pairs. Body display math
  keeps the Notation table's `\ce{…} \qquad \Delta H = -92.2\ \text{kJ}`.
- **A lettered part that names an earlier part by what it produced**
  ("(b) Perform the calculations outlined.") keeps the source's order, the
  earlier part first, when that part's answer holds no key of the later
  one (4.3: the outline is a chain of steps with no number).
- **A plain-text address in a stem that no longer answers** is printed
  without its scheme; the footer
  says what it returned and when, and the erratum the same.
- **A `multiplechoice` closes with the question it keys, after any
  parenthesis, when it follows a typed field under one shared stem or when
  its stem does not print both of its options**: "Is the reaction
  spontaneous?" prints one, and closes "Is the reaction spontaneous or
  nonspontaneous?" (16.4). **The question the closing repeats is not
  printed before it**: where only a parenthesis or an equation stands
  between the source's question and the closing that holds its words, the
  source's sentence is left out and the footer says so (lint). A closing
  that says which of a stem's several asks the item keys repeats nothing.
- **"with its sign" is never written** (lint).
- **A stem that cannot name its unit without answering** (convert to the SI
  base unit) says "Enter the value without its unit", and the footer says
  which items those are.
- **A key to a place coarser than the data force** — whole dollars — has
  the stem say so: "Enter the cost to the nearest dollar." A source key
  with more figures than the rules give is a source defect (below).
- **A part that leans on an earlier part** ("the cube in part (a)", "the
  nail") restates that part's GIVEN data inline, in its own sentence, never
  its answer: "If a cube with an edge length of 0.843 cm is copper and has a
  mass of 5.34 g, …". No parenthetical sentence and no pointer back: a stem
  that prints the answer of the item above has answered it (lint
  `stem-prints-sibling-key`: an earlier part's keyed name or formula of four
  or more characters, but not a choice's key where the stem prints another of
  its options; any other key is read). "The value you
  measured in the previous item" is only for data the learner measured in a
  simulation. A part that only refers back, with no datum to carry ("This
  lumber can be used as vertical studs…"), keeps the source's words
  (gate: `verify:source-coverage`).
- **A part named by its letter is named by its position.** The page prints
  no part letters, so "your prediction from (a)", "the molecules drawn in
  (a) and (b)", and a model answer's "the predictions from (a), (b), and
  (c)" become "the previous item", "the two previous items", "the first of
  the three previous items" — in the stem and in the model answer alike,
  nothing else changed, the footer saying so once. **A self-check that
  shares its choice's stem repeats the choice's phrase, which counts from
  the choice** (21.3: both say "the previous item" for the fill-in above
  the choice).
- **A keyed exercise that says "repeat [another exercise]"** (2.3: "Repeat
  [Exercise 2.25] using an element that has three naturally occurring
  isotopes") points at an unkeyed exercise the page omits. The stem keeps
  the source's words with the number replaced by "the following exercise"
  or "the exercise described below", and the omitted exercise's text is
  restated VERBATIM in the same question — whole, with its letters, where
  the answer is one paragraph; its set-up sentences in a closing
  parenthesis, "(The exercise: …)", where this exercise has parts of its
  own (gate). The footer says the reference
  was replaced by the omitted exercise's text.
- **A datum the source assumes and neither the stem nor the module states**
  (1.6's short ton of 2,000 lb) is added to the stem in parentheses and
  named in the footer; a hint is not where a needed number lives. **A
  name the page's printed rules cannot reach gets the missing fact in the
  stem, in the form the source itself uses for it, and the footer
  discloses it**: Section 19.2 prints ferrate, plumbate, and stannate and
  never copper's Latin stem, so its K₃[CuCl₅] item adds "(note that
  *cuprum* is Latin for “copper”)" in the form of the source's own "(note
  that *aurum* is Latin for “gold”)". The fact goes in the stem, never in
  the family's shared hint, where it would tell which member needs it
  ("Hints", "The parts of one exercise are a family"). **An
  added datum and the appendix parenthesis ("The section page, in order", 9) are one
  parenthesis, the datum first**: "(The water forms as a gas. Standard
  entropies are in Appendix G.)".
- **A stem that needs an example, an exercise, or a figure the page does
  not print carries into the stem what the key depends on.** One of
  another section keeps the source's words with the reference named by
  title and section and linked by "The section page, in order", 9 ("the example “Heat Flow in an
  Instant Ice Pack” in [Section 5.2 Calorimetry](/physical-sciences/chemistry/05-thermochemistry/02-calorimetry/)"),
  then restates in one parenthesis every GIVEN datum the key depends on —
  never the example's result or the exercise's answer (gate). A stem that
  asks about each part of another exercise ("Determine the number of
  moles and the mass requested for each reaction in [Exercise 4.40]";
  "…each cell in the previous exercise") and is answered part by part is
  one item per answered part: this exercise's lead-in restated for one,
  then the referenced exercise's part VERBATIM — the reaction, the cell,
  the complex, with its data (the source gates match that part) — and the
  footer says the parts were restated from the omitted exercise. A table
  of another section is named by its describing phrase and section, never
  by a table number. "Table N.M" and "Figure N.M" are refused everywhere
  but the footer and the Source notes (lint).
- **A reaction inline in BODY text too long for a phone's line is split
  after its arrow into two math spans**, as a stem's is (browser test), and
  **no period, comma, or semicolon stands inside `\ce{…}` or ends an
  inline math span** (lint).
- **A cross-reference to an exercise** is read against what the page
  renders. A body reference ("see Exercise 1.42 and Exercise 1.43") names
  only the keyed exercises on the page, by describing them ("see the
  foam-block density-simulation exercise at the end of this section"). A
  stem's reference to an omitted exercise it only borrows data from is
  dropped, and only after reading that exercise for every datum the key
  depends on — a value, its exactness, a stated figure count — and restating
  each in parentheses (1.6's cubit exercise needs "(two significant
  figures)"). The footer says the reference was dropped. A stem that says to
  repeat the exercise, one that asks about each of its parts, and one that
  names an exercise of another section follow the rules above (**A keyed
  exercise that says "repeat [another exercise]"**; **A stem that needs an
  example, an exercise, or a figure the page does not print**).
- **A display equation inside an exercise stem** is set inline in the
  question, with `\frac`, and ends its sentence with a period before the
  part's text begins (lint).
- **An item identified only by formatting is also named in words.** A stem
  that asks about "the underlined item" keeps the `<u>` and closes its question with the
  sentence "(The underlined item is “Ni powder”.)", before any "Enter …" sentence (lint: the underlined
  words named in a parenthesis of the stem).
- **An item bound to a figure or table** says "the figure above" or "the
  table above", so the answer ledger binds them, directly after the words
  for the data and never after an equation ("the following data, shown in
  the table above, …"). A figure the source places
  AFTER its item is named by what it shows, then "below": "the figure of the
  photons a hydrogen atom absorbs and emits, below" (6.2); the ledger binds
  that form to the next figure after the item. A figure above, named by
  what it shows ("the figure of the pH and pOH scales above"), is named in
  words its description says — alt, caption, or file name — that single it
  out (a lint: 9.5's graph says Xe to He, never "noble gases"). **Where a
  paragraph names two figures, each gets a describing phrase and "above"
  or "below"**, never a bare "the figure below" twice. A parenthesis
  after the reaction that says which table of the page holds its data
  ("(Standard reduction potentials are in the table of selected standard
  reduction potentials above.)") is not a binding phrase, and may follow
  the equation.
- **A lettered part that is only an image** ("(a) [structure] (b)
  [structure]", 2.4) has no words of its own: its `mediafigure` goes
  directly above its item or items, and each stem is the lead-in restated
  for one, "…of the following compound, shown in the figure above." The
  source gates tell the parts apart by the image each item is bound to;
  `chemistry-shapes` lists every such part under Notes.
- **A key whose word is not in the stem's own set** — 2.6 asks "ionic or
  covalent" and answers "molecular" — keeps the stem's set as the options
  and keys the stem's word; the footer names the difference and the
  inconsistency is an erratum. The section's own text must make the two
  words one (2.6 calls covalent compounds molecular compounds); where it
  does not, the parent rules (gate: `verify:source-keys` reads the module
  glossary's "(also, …)" pairs; any other pair is a prose key). **A
  yes-or-no stem about one word of a pair the section defines takes the
  pair as its options and keys the source's "no" or "not …" as the pair's
  other word** — "Is the reaction spontaneous?" keys "nonspontaneous" —
  while a yes-or-no question about a stated condition, answered "no", may
  stay `yes`/`no` (16.4's Example 6). **An
  option the stem prints with its second name in parentheses** — 2.5's
  "main-group (representative) element", answered "representative
  element" — is written as the stem writes it and is named by either
  name; so is a `sortbins` bin.
- **A count is asked before the quantity it counts.** A "how many
  significant figures can you justify" item goes first, since the grader's
  feedback on the quantity names the count.
- **Every stem ends with its punctuation.** A part that closes the stem
  takes a period — "…the following molecule? CH₄." — and an added "Enter
  …" sentence comes after it (lint: the stem's end, and the period
  before "Enter", "Type", or "Sort"; a bare number to be rounded or
  counted, 1.5, takes none).
- **The closing sentence of a name or symbol item says whose**: "Enter the
  element’s name." and "Enter the element’s symbol." for an element;
  "Enter the ion’s symbol.", "Enter the ion’s name.", "Enter the symbol of
  the cation." for an ion. Where one exercise is carried as two sorts under
  one lead-in (2.5: metal or nonmetal, then the further classification),
  each closes with a sentence that says which — "Sort the elements into
  metals and nonmetals.", "Sort the elements by the further
  classification." A classification followed by formula items (2.6) needs
  none: its options say which.
- **A keyed exercise whose answer comes from a linked simulation** is a
  `selfcheck` with the source's answer as the model answer; the link stays
  in the question. That holds where the stem names a set as well (12.2's
  "Is the rate of reaction fast or slow?", keyed "very slow"): what the
  learner sees in a simulation is not graded.
- **A units question whose answer the sibling items' closings print**
  (12.1: "What are the units of this rate?" under two fill-ins that close
  "… in mol/L/s") is not a `multiplechoice`: it stays in the part's
  `selfcheck`, whose model answer carries the value with its unit.

### Numeric keys

- **Compute every numeric key yourself**, by running the arithmetic, before
  comparing with the source's. A source key your computation does not
  reach, allowance included, is a suspected source defect ("Source
  defects").
- **A key that depends on a table of values is what that table gives**,
  through the module's own rule (an electronegativity comparison from the
  page's figure of electronegativities; a bond energy from its table): where
  the table decides against the source, the page keys the table's answer
  with a Source note and an erratum; where it ties two members, both orders
  are right (an ordering's `accept`, "Electron configurations and
  orderings"); where a yes-or-no turns on the tie, the item is a `selfcheck`
  with a Source note.
- **`last-digit` is decided by where the numbers come from**, and two kinds
  of route are decided first, whether or not every number is in the stem: two
  routes of the book's own data, and, inside a stem, the trials of its table
  or an approximation beside the exact root. They take `1` one unit apart
  ("Where two routes of this book end one unit apart", below), `2` as its
  bullet says. A value reached without the stem's data (4.5), or from a
  second datum that does not state the same quantity (9.1), is no such route:
  it is `0`, by the last two of the four cases below.
  - `0` when every number in the calculation is printed in the stem or
    exact by definition, however many steps it takes: a rounding drill,
    significant-figure arithmetic, a metric-prefix conversion, a
    temperature-scale conversion, a density problem whose density the stem
    prints, a conversion whose every route in the book's table is exact, a
    key its fetched constant cancels from (12.5: A from two rate
    constants).
  - `1` when the learner fetches a measured value from a table — a
    conversion factor, a molar mass, a constant, an atomic mass, a
    section's table of specific heats, Appendix G, Appendix C's measured
    factors — whether or not the stem names the table, since another table
    prints one more or one fewer digit. A value fetched from the page's own
    table takes `1` even where a neighbouring row's value is then graded
    right (9.3's oxygen collected over water, 0.538 L, where 0.537 is what
    the next row gives); a rate constant a worked example reads off a figure
    is fetched the same way (12.4's ammonia on tungsten).
  - `0` all the same in four cases, each about the STEM: a stem that prints
    the factor itself; an item where `1` would grade a number the stem
    prints as correct, once every common table is seen to give the key
    (3.3: 4.25 g of NH₃ in 0.500 L is 0.499 M, and the stem's own 0.500
    typed back must be wrong — `verify:replay` refuses the item otherwise);
    an item where `1` would grade a value reachable WITHOUT the stem's data
    (4.5: the percent of gallium from the formula alone, 22.5, beside the
    data's 22.4); and an item where `1` would grade the value ANOTHER datum
    of the stem gives (9.1: a pressure printed in inches of mercury and in
    millibars that are not the same pressure, 101.5 kPa beside 101.4).
  - `2` only when THIS book's own data offer more than one route and the
    routes end more than one unit apart — one of them may be exact — with
    every route computed in the ledger: its conversion table's (1.6:
    Kilimanjaro's 19,565 ft, 5.9632 to 5.9635 km), or the trials of a
    stem's own table (12.3: 7.883, 7.883, 7.865 × 10⁻³, the key the
    source's). The key is one of the routes. `2` is never the way
    to accept a source's print (5.1's waterbed).
- **A numeric key is what this book's own data give: one data set, one
  right answer.** The book's periodic table is
  `data/chemistry/elements.json` — IUPAC's abridged standard atomic weights
  (CIAAW 2024: five significant figures,
  fewer where an element's isotopic composition varies) — and Appendix A's
  figure and its table of the elements are both drawn from that file. The
  key is one value. The number the source prints, where it differs, is
  recorded and is never shown to the learner; it is graded right only when
  it falls inside the item's ordinary `last-digit` allowance.
  - **One method, for the author, the checker, the solver, and the gate.**
    Take each atomic mass from the table exactly as printed, trailing zeros
    included (H is 1.0080). A formula, molecular, or molar mass: each
    element's subtotal is count × mass and keeps the mass's decimal places;
    the sum is rounded to the place of its least precise subtotal. Compute
    it with the tool, never by hand: `node tools/verify/molar-mass.mjs
    "Ca(NO3)2"` prints the sum and its terms, and `--table` prints the
    calculation as a Markdown table. That rounded molar mass is then used,
    every later step is carried unrounded — an earlier part's rounded
    answer is NOT reused in a later part — and only the final result is
    rounded, to the item's declared `sig-figs:<n>`. A constant the page
    states is used as stated (6.022 × 10²³). Keep the script's output.
  - **A formula, molecular, or molar mass asked for itself** is
    `sig-figs:<n> last-digit:1`, n the figures of the tool's sum (18.015
    → 5; 123.896 → 6), keyed to that sum exactly, with no register row or
    deviation entry to excuse it (gate: verify:source-keys,
    `table-differs`; `node tools/verify/molar-mass.mjs --page <page>`
    prints ✓ for each one it reads).
  - **Any other fill-in whose key depends on an atomic mass** keeps the
    count of figures its stem's data support and takes `last-digit:1`.
    Where a stem gives no number of its own (the mass of carbon in a mole
    of C₅H₁₂), every digit of the answer is the table's, and so is the
    count: 60.055, not 60.05.
  - **Where the key stands a unit or two of its last place from the
    source's print, the gate reads a data difference** (gate:
    verify:source-keys, `data-differs`): the item carries
    `last-digit:1` or `2`, and the source's number is within 0.1 percent of
    its print plus one unit of the last place, and never more than two
    units, counted at the coarser of the two last places. Every such item
    is a row of `data/verification/source-print-differences.json`. A page
    with at least one row carries ONE paragraph, and a page with none
    carries none (gate): "*Source note:* the source’s answer key for some
    exercises of this section was worked from atomic masses other than the
    ones in this book’s periodic table, or from a value rounded partway
    through. The answers here are worked from this book’s table (Appendix
    A), and only the final result is rounded, so some differ from the
    source’s in their last digits." It sits directly under `## Practice`, before the
    first objective heading — or directly after the item, when the page's
    only such key is a Check Your Learning in the body (4.5). This is not a
    correction of the source: no `DISCLOSED_DEVIATIONS` line, and one
    erratum per module records the source's out-of-date masses. **A
    self-check's model answer has no row**: a mass replaced in its
    derivation takes a `solution` entry and a Source note after the item
    (gate: verify:source-keys; 11.4's HgCl₂, 271.49 for 271.496).
  - **A row is not an attribution, and a correction is something else.**
    A unit or two of the last figure, inside the gate's bound above, on an
    item that fetches a mass is a row, whatever mix of older masses and a step
    rounded on the way produced the source's print. A key is a CORRECTION — a
    `DISCLOSED_DEVIATIONS` key entry, an erratum, an item-level Source note
    ("Source defects") — when it is outside that bound (more than two units
    from the source's print, or further than 0.1 percent of it plus one unit),
    or when no
    atomic mass enters the item at all (3.3's dilution, below). **A
    difference no atomic mass causes, a value fetched from any other table
    included, is a correction, never a row** (`verify:source-keys` refuses
    it; 5.3's ammonium nitrate, whose source key divides a heat it had rounded).
  - **The body's worked examples are recomputed from the table**: every
    molar mass an example prints is the tool's rounded sum (58.319 for
    Mg(OH)₂, not 58.3, whatever figures the example's data have) and every
    number downstream of it follows; the final result keeps the count of
    figures the source's result shows. Directly after the first
    calculation that changed, one paragraph: where a result moved,
    "*Source note:* the source works this section’s examples with atomic
    masses rounded to four figures. Here they are worked with the masses
    this book’s periodic table prints (Appendix A), so some results differ
    from the source’s in their last digits."; where only the printed molar
    masses moved, "*Source note:* the molar masses in this section’s
    examples are computed from this book’s periodic table (Appendix A), so
    they differ in their last digits from the ones the source prints; the
    examples’ results are the same." — closing ", except where a note below
    says otherwise." where a result moved for another reason. The
    footer says so in one clause.
    Data an example or a stem GIVES is never changed.
  - **A worked example never reuses a value it has rounded.** A value that
    answers a question the example asks is printed at its figures (1.31 ×
    10²⁰ molecules); where a LATER step uses it, that step prints it with
    the digits carried — enough that retracing the printed line gives the
    printed result with no tie at the last figure (1.31499 × 10²⁰ × 7 =
    9.20 × 10²⁰). The result does not change; one Source note directly
    after the first such calculation on the page — "*Source note:* the
    source rounds the intermediate values of this section’s …
    calculations before it uses them again. Here each intermediate
    value is printed with the digits that are carried, and only the result
    is rounded; the results are the same, except where a note below says
    otherwise." — a footer clause, and one
    erratum per module. A carried value is a digit more of a number the
    example prints, or of an appendix constant named in its linked
    parenthesis (15.3's p$K_\text{a}$, 4.745). **A value the example
    prints on its way that no question asks keeps the source's figures**,
    more than its data give or fewer (21.3: a decay constant, 1.54 ×
    10⁻¹⁰ y⁻¹ from a half-life of two figures); the step that uses it
    prints the digits carried.
  - **A molar mass a stem states for a named compound** prints the table's
    value at the stem's own count of figures, with an item-level Source
    note, when the table gives another (3.4: ethanol 46.07 where the
    source prints 46.06): a stem never states a datum the book's own table
    contradicts. **A stated value that is simply wrong is replaced the
    same way, and the key is then what the printed value gives** (3.3's
    Check Your Learning: CoCl₂ 128.9 g/mol becomes 129.8, and the key
    moves four units with it) — a correction, so a `DISCLOSED_DEVIATIONS`
    key entry, the item's "the answer graded …" Source note, and the
    erratum.
  - **A nuclide's molar mass that a key needs and the stem does not give
    is stated in the stem, in a parenthesis after the question, never in
    a hint** (21.6's thorium-229: "(The molar mass of thorium-229 is 229
    g/mol.)", the mass number; a learner who fetches the element's 232.04
    from the periodic table is otherwise graded wrong). The footer says
    the datum was added, and the key's figures count it.
  - **The author's rework is not the check.** `last-digit:1` grades a
    neighbouring value as right, so an agreement inside the allowance
    proves nothing: every mass-dependent number on the page is recomputed
    by someone who has not read the author's notes (`checker.md`,
    `solve.md`).
  - **No allowance is widened for rounding at each step**: a response that
    rounds each step and lands a unit away is graded by the item's own
    `last-digit`. **A step-rounder is told,
    not accepted** (grader): no key or token
    changes for it, and no hint needs a sentence about rounding.
  - **A key the source's own rounded stem misses is a corrected key.**
    Printed 3.59 dilutes 0.1718 L of 0.3556 M propanol to 0.1222 M and
    answers 0.5000 L; the stem's numbers return 0.4999. The page keys 0.4999
    with `accept="0.5000"` (the next rule), `sig-figs:4
    last-digit:0` (every number is in the stem), with an item-level Source
    note, an erratum, and a `DISCLOSED_DEVIATIONS` entry. A tie rounded the
    other way is decided by the book's own rounding rule, Section 1.5's
    round-half-to-even (3.51(d), exactly
    5.85 × 10⁻⁷: the rule decides the KEY, with the Source note of "Source
    defects" in 1.6's wording, and the tie rounded half up is the item's
    `accept` under `last-digit:0` — the item tests molarity, not
    rounding; a rounding drill of 1.5 takes no `accept`).
  - **A key the source's own arithmetic misrounds** — every number in the
    stem, the unrounded result one unit from the printed answer (4.5's
    oxalic acid Check Your Learning, 0.264733 printed as 0.2648) — is a
    source defect: the page keys the computed value with a Source note,
    under `last-digit:0`, **and the source's print, rounded to the key's
    figures, is the item's `accept` where it stands ONE unit of the last
    figure away** (`answer="0.2647" accept="0.2648"`), so that the source's
    printed value is still right (gate: verify:source-keys,
    `correctedAcceptFault`: a `sig-figs` or `decimal-places` key; a print
    that is the key at other figures, 350 for 349, is `form` as typed and
    takes no `accept`). Never `last-digit:1` for this: it also passes
    the neighbour on the far side, 0.2646, which nothing vouches for. A print two or more units away has no
    `accept` (15.3's pH of 7.63, printed 7.66). **This is the form of every
    corrected key whose numbers are all in the stem**; a corrected key that
    uses a fetched value keeps the `last-digit:1` its data give it
    ("`last-digit` is decided by where the numbers come from"), and no lint
    can tell the two apart, so the checker reads each one.
    A slip of arithmetic or of copying in a worked example (3.2's 8.624 for
    the 8.641 of the line above) is corrected the same way.
  - **No width is chosen, and no key has a second value.**
    `tolerance:<p>%` and `worked:<value>` are not tokens: a page that
    declares either does not build (grader: unknown form).
- **The question's words decide a heat key's sign** (lint:
  `tools/lib/heat-ask.mjs`). "How much heat is produced / released /
  evolved / given off" asks an amount: a positive number. "q", "ΔH",
  "enthalpy change", "enthalpy of solution / combustion / formation", and
  "heat of combustion / formation" ask a signed quantity; "heat involved"
  is signed too, and its item closes "Enter the heat, $q$, in
  kilojoules." A source key that goes against its own question's words is
  a correction (5.3: −54.04 under "produced"). A hint on a "heat produced"
  item does not end at a negative number, and one that writes a relation
  with a negative side ($q_\text{rxn} = -q_\text{soln}$) closes "the heat
  produced is the size of …".
- **A colour is keyed only to light the eye sees** (lint): where a stem
  states its light outside the visible range, the key is the region it
  falls in, read from the page's own spectrum, and a source colour there is
  a correction with a Source note (6.1's cesium line, "red" at 869 nm).
- **"One data set" covers every table of the book, not only the atomic
  masses**: water's specific heat is the section table's 4.184 J/g °C
  wherever a stem gives none (5.2's TNT exercise reaches the source's key
  only with 4.18). A value Appendices E through M print is the key's datum
  as printed, also where an outside table now gives another: a stale value
  there is not a defect ("Appendices").
  - $K_\text{w}$ is the exception: the chapters’ 1.0 × 10⁻¹⁴ at 25 °C
    (p$K_\text{w}$ = 14.00) stands over Appendix E’s 0.991 × 10⁻¹⁴, with no
    note, and a key worked from it takes `last-digit:1`.
  - **Where a section's table and an appendix print one datum to different
    figures** (17.3's table gives Cu²⁺/Cu as +0.34 V, Appendix L and the
    section's own body +0.337): a stem that names a table is worked with that
    table's value; a stem that names none takes the table on its own page, and
    where the page has none, the appendix. Each item that uses such a datum
    names its table in the stem's parenthesis ("(Standard reduction potentials
    are in the table of selected standard reduction potentials above.)"), so
    the other print is not a second right answer, and a source key worked from
    the other table is a corrected key, its item note reading "*Source note:*
    the answer graded for this exercise is worked with this page’s table value
    of $E^\circ$ for the copper half-reaction; the source’s answer was worked
    with another value." — it names the half-reaction, never a value.
  - A section table that reprints appendix rows carries the appendix's
    corrections (lint `section-potential-agrees-with-appendix`), and so does a
    body display that prints a couple's potential (the same lint) — the
    appendix's values, the cell potential computed from them, one Source note
    after the display.
  - **A corrected key's Source note names a cause only where the arithmetic
    shows it**: a source key that E°cell rounded first reproduces with either
    table's value takes the rounded-intermediate note, not the table sentence
    (17.5's printed 33).
- **A constant is data like an atomic mass.** A constant the page states
  that Appendix D's value does not round to is replaced on the page by
  Appendix D's value at the page's figures, with one Source note where it
  is first stated (6.2: the source's k = 2.179 × 10⁻¹⁸ J; Appendix D's
  2.1798724 × 10⁻¹⁸ J is 2.180), and every example and key is recomputed.
  Each key that moves is a correction (a `DISCLOSED_DEVIATIONS` key entry,
  one erratum for the constant), and its item note reads "*Source note:*
  the answer graded for this exercise is worked with this book’s value of
  $k$; the source’s answer was worked with another value." — true whether
  or not the source's print still falls inside `last-digit:1` (test).
- **Figure counts of a key**: an exact divisor or multiplier keeps every
  figure of the table value (−1387.83 kJ for 3 Mn is 462.610 per mole of
  Mn, six figures; (66.4 + 114.1) ÷ 2 is 90.25, four), a difference
  has the figures its last place gives (110 °C − 100 °C is 10 °C, two
  figures; 0.010 *M* − 0.0028 *M* is 0.007 *M*, one), also where the two enter as 1/T₁ − 1/T₂ (12.5:
  37 °C − 30 °C, one figure), and a result worked through a logarithm keeps
  the fewest figures of its data (12.4: 17 days from 90%), but for the
  logarithms the next sentences name. The 14.00 of pH + pOH = 14.00 has two
  decimal places, and a pH or pOH worked from it has at most two (14.2: 14.00
  − 3.587 is 10.41). A concentration worked from a pH, a pOH, or a pK has as
  many significant figures as that logarithm has decimal places. **ΔG° = −RT
  ln K is read the same way** (16.4): K has as many figures as ΔG°/RT has
  decimal places (13.679 kJ from 81.68 kJ and 248.95 J/K gives 2.42 × 10⁻³;
  −107.3 kJ gives 6.3 × 10¹⁸), and −RT ln K, worked from a K of one figure, is
  known to one decimal place in the logarithm, so 285.9 kJ less the other
  values is 92, not 90. The rule of the fewest figures stays for a time, a
  rate constant, or an energy worked from a ratio (12.4, 12.5, 10.3). **A cell
  potential from the Nernst equation is a sum**: it keeps the decimal places
  of its standard potential (17.4: 1.4996 V, known to two places, less
  0.0652 V is 1.43 V, from concentrations of two figures).
- **Water's normal freezing and boiling points are exact**: 0 °C and
  100 °C add no uncertainty, so a boiling or freezing point of an aqueous
  solution keeps the decimal places of its temperature change (0.512
  °C/*m* × 0.95990 *m* = 0.491 °C gives 100.491 °C), and a change measured
  from 0 °C has the stem temperature's figures (a solution that freezes at
  −1.94 °C is depressed by 1.94 °C). Another solvent's table value limits
  a result to its own last place (benzene's 80.1 °C + 0.83 °C is
  80.9 °C).
- **A kelvin temperature has the figures its last place gives**: every key
  is worked with $T_\text{K} = T_{°\text{C}} + 273.15$, exact, and a
  Celsius temperature to the units place gives a kelvin temperature to the
  units place — two figures from −196 °C (77 K). **A stem whose key moves
  in its last figure between 298 K and 298.15 K states the temperature** in
  the added parenthesis ("Stems": **A datum the source assumes**).
- **A whole-number key whose trailing zeros hide its count is written
  plain, and so is its display** (`300` at `sig-figs:2`; `10` at
  `sig-figs:2`), **up to four digits; a key of five or more digits before its
  point is in powers of ten, and so is its display** (`3.52\times10^{4}` at
  `sig-figs:3`, `$3.52 \times 10^{4}\ \text{Pa}$`; either typing is
  `correct` under either key; lint `plainLongKey`); the declared count is
  the one the stem's data give, each whole-number datum counted to its last
  printed digit (the next rule): 349 bar from a 180-L tank is three, where
  the source prints 350 bar. The source's print never sets the count, the
  data do, and a print the data's count does not reach is a correction
  with the standing figures note ("Source defects"; lint: word for word).
- **A whole-number datum in a stem counts every printed digit, trailing
  zeros included**: 9.5's
  "500 pounds" is good to the ones place (880 − 500 = 380), and a hedged
  number counts the same ("about 90 minutes" is two). No stem is
  reworded for it. Chapter 1 is outside the rule. **Elsewhere the
  rule has no exceptions: a key or
  a worked example's result that reads a trailing zero as not significant
  is corrected**, a key with the standing figures note, an erratum, and a
  `DISCLOSED_DEVIATIONS` line, an example as the next rules say. A key the
  convention does not reach is reported to the parent.
- **A worked example converts to kelvin with 273.15 and prints the carried
  value** where a later step uses it (297.15 K, not the source's 297 K),
  under the Source note for rounded intermediates with one clause added
  for the 273 to each of its two sentences: "the source converts the Celsius
  temperature of this example to kelvin by adding 273", and "Here the
  temperature is converted with 273.15 ([Section 1.6 Mathematical Treatment of
  Measurement Results](…))". A result that moves is a correction (9.2's gas
  thermometer,
  −33.3 °C for the source's −33.4).
- **A worked example's result with more figures than its data give, or
  FEWER, is corrected as a key is** — a constant the body computes too —
  with a Source note after the
  display that says what the source prints: 9.3's propane example prints
  14 L of O₂ from 2.7 L of propane for the source's 13.5 L.
- **Where two routes of this book end one unit apart, the key is the ideal
  gas law's and `last-digit:1` takes the other**: at STP, $nRT/P$ with the
  book's $R$ against the standard molar volume, 22.4 L (9.3: 88.1 against
  88.0 g/mol). The hint names both routes, and the ledger note records both
  values.
  - The trials of a stem's own table one unit apart are two such routes, the
    key the source's (12.3: 6.1 beside 6.2 × 10⁻²), and so are the small-$x$
    approximation and the exact root (14.7: 2.50 beside 2.51). More than two
    units apart, the stem names the approximation: "Assume that the change in
    concentration is small compared with 0.0325 *M*." Where the approximation
    fails the 5% test the key is the exact root, no sentence is added, and the
    hint names the test, never its verdict.
  - **A key from Appendix G is computed by every route its data offer (the
    free energies of formation, and $\Delta H^\circ - T\Delta S^\circ$) before
    it is ruled, and where the routes disagree in the key's last figure the
    source's key stands if either route gives it** (16.4's printed 51: 1.04
    and 1.00 × 10⁻⁸ against the source's 1.0 × 10⁻⁸).
  - **The same holds for any two routes a page states**: an equilibrium
    constant from a standard cell potential is computed with the page's 0.0592
    V and with $RT/nF$ (Appendix D's $R$ and $F$), is keyed to two significant
    figures since the routes part at the second, and the source's key stands
    where either route gives it (17.4's printed 31 (a): 1.8 and 1.7 × 10⁻¹⁰,
    the source's 1.7 keyed, `last-digit:1`); where neither does, the key is
    the route of the page's stated constant (17.4's first Check Your Learning:
    6.5 × 10⁹). At another temperature the route is $RT/nF$ alone, the stem
    says that the potentials are taken as unchanged, and it links Appendix D.
- **A key that is a stem number by the law the item tests** (the total mass
  of products, 200.0 g, from 200.0 g of reactant) stands as a `fillin`; the
  ledger says so.
- **`answerDisplay`**: a count shows the bare digit, also where the source
  prints it with a label ("n = 4", "15 (5A)") — a count of unpaired
  electrons and a coordination number are such counts, each a `fillin`
  with `answerDisplay="$4$"` (Sections 19.2 and 19.3); a measured value shows the
  value with its unit, and that unit is the one the closing asks for,
  written the same way (lint: "Enter … in feet." over a display of
  ft/cubit); a bare power-of-ten factor shows `$10^{-2}$` with no leading
  ×. **Every `answerDisplay` is math** (lint), so the house lint groups its
  digits ("Notation"). **A signed quantity is keyed bare and its display
  prints "+" when the value is positive, whatever the source prints; a
  zero and an unsigned quantity print no sign** (lint `display-sign`:
  `answer="24.7"`, `answerDisplay="$+24.7\ \text{J/K}$"`). The closing
  decides what is signed: a change in enthalpy, entropy, or free energy,
  an enthalpy, heat, or free energy of formation, combustion, solution, or
  reaction, "the heat, $q$", a potential, an equilibrium table's change in
  terms of $x$, and an ask "as a signed number"; never an amount of heat,
  an enthalpy of vaporization or fusion, an activation energy, a photon's
  energy, or a temperature.

### Added items

- **The practice floor is the `default` `BOOK_RULES` profile**: two
  exercises per objective group and five per section, each group with at
  least one auto-graded item (lint).
- **Fillers.** A group the keyed exercises leave short of the floor is filled with
  glossary-recall `textin`s, summary or body clozes (framed "Complete the
  sentence from the … subsection, on …: “…”", the hint opening "Reread"; lint:
  the hint's "Reread", the framing read), and select-the-term
  `multiplechoice` items under `chemistry-inherited.md` "Text recall and
  self-checks" and "Leaks and each thing once" — items whose key the module's own
  glossary or sentence fixes. Before adding a filler to an objective, ask
  whether a keyed exercise placed elsewhere serves that objective at least
  as well. Every filler meets these:
  - **One answer fits.** Never blank the last item of an open list ("…to
    medicine and ________") or a word with a common synonym ("reproduced":
    repeated and replicated fit). Run the blank's likely rivals through
    the text grader; if a rival is as right as the key by the sentence
    itself, choose another sentence.
  - **Never a word of its own heading.** A `textin` is never keyed to a
    word its objective heading prints: under "Distinguish between mass and
    weight" the keys `mass` and `weight` are answered by elimination
    (lint).
  - **Never one half of a contrast pair the sentence prints.** "Heat is an
    example of an ________ property, and temperature is an example of an
    intensive property" is answered by elimination, and so is a multiple
    choice whose stem names two of its three options. Key a two-category
    objective's filler on a word that is not a category ("directly
    ________ to the amount of matter").
  - **Where no cloze is unique, a select-the-term `multiplechoice`** whose
    options are all terms one module sentence or list itself prints, the
    key position varied. It is a question and never opens with a blank
    ("________ discovered that…" reads aloud as nothing; lint): the stem either
    quotes the module's sentence after "Which … does the following
    statement describe?" or asks a direct "Which …?" question — one form
    on a page. Under a heading that names its key it stands only if the
    heading names at least one other option too — a heading may narrow the
    choice, never make it (no lint).
  - **A two-option select-the-term item** stands only where the module's
    sentence or list prints exactly two terms of the kind (atomic masses
    and atomic numbers; ionic and covalent bonds); otherwise the options
    are three to five.
  - **Never a working word of the page's own stems.** A glossary recall
    keyed `group` or `period` on the page whose source stems say "the
    following group" and "in the same period as" is answered by the items
    around it.
  - **A blank followed by its head noun** ("an ________ property") lists
    the phrase with the noun in `accept`, since a learner may type both
    words (lint, on Physics).
- **Beyond the floor: one item for a subsection nothing practises.** A
  group already at the floor takes an added item for one reason only: a
  headed subsection of the body that no source item on the page touches.
  It gets ONE item, a filler under every rule above, its key fixed by the
  module's own glossary, table, or sentence: 2.7's keyed exercises ask
  nothing about an acid, so "Binary Acids" and "Oxyacids" each have one
  glossary recall (`binary acid`, `oxyacid`). The ledger note names the
  subsection; the footer names the items and the reason ("since no keyed
  exercise or Check Your Learning asks …"). Never a second item for a
  subsection, never one for a subsection a source item already reaches,
  and never to lengthen a group for its own sake. An item that only
  accepts the subsection's term as a second answer does not reach it.
- **A long group is divided by `####` sub-headings where its run changes
  kind.** A sub-heading labels the run below it in the page's own words
  for the thing (a body heading, an example's title, the objective's
  phrase) — `#### Temperature conversions`, `#### Balancing
  half-reactions` — never the method and never an answer; it has no
  closing period, labels at least two items, and is not repeated on the
  page (lint). The `###` groups are still the objectives, one each and in
  order, and the items keep their source order: a sub-heading goes where
  the source's run changes kind, items are not moved to fit one, and a run
  that returns to an earlier kind is labelled as what it is ("More unit
  conversions"). The group's opening items may stand above the first
  sub-heading. **A sub-heading is never placed inside one exercise**: the
  seam is between exercises, and an exercise's stem figure stands under
  the same sub-heading as all its items. Any group of more than about
  twenty items is read for seams; no count forces one.
- **Order inside a group:** the source's keyed items first, in source
  order, then the added items — except that an added item goes above a
  keyed `selfcheck` whose model answer prints its key (1.3: the "directly
  proportional" cloze sits above the density explanation), and the footer
  says so.
- **A keyed `selfcheck` whose reveal answers a LATER keyed item of the
  group goes after that item**, and the footer says so (4.2: the silver
  exercise's model answer names the type the next exercise's first part
  asks) (lint: a key the reveal prints, an equation either way round).
- **A Check Your Learning item is not repeated in `## Practice`** — unless
  a keyed exercise of the source repeats it (4.4's Freon-12 exercise),
  which the footer says — and a Practice item is not a Check Your Learning with the
  numbers changed.

### Hints

- **A heading of the same page is a "subsection"** ("see the Lewis Symbols
  subsection above"); "Section" is a numbered page of the book, named by
  its number and title and NOT linked — a hint is plain text ("the value
  of R in kPa L/(mol K) from Section 9.2 Relating Pressure, Volume, Amount,
  and Temperature: The Ideal Gas Law"). A hint that relies on a constant
  or a table only another section prints names that section, and the
  table by what it shows: "the table of common polyatomic ions in Section
  2.6 Ionic and Molecular Compounds", never "the common polyatomic ions"
  on a page that prints none.

**A hint names the tool — the equation by its name, the table, the rule or
definition to recall, the unit chain of a multi-step conversion — and never
the fact that decides THIS item.** It never performs or dictates the
arithmetic on the item's own numbers, never remarks on this number's
digits, never states the shape of the result. The line is drawn by pairs:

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
| "Convert the mass to moles with a molar mass computed from the formula." "…with the atomic mass from the periodic table." (an element) | "…with the molar mass of CuI from the periodic table." (the table prints no compound's molar mass) |

- **No hint on an auto-graded item opens with an arithmetic imperative**
  (multiply, divide, add, subtract, cube, square) **or gives a verdict on
  the number's digits** (lint); the rest of the table is read with the key
  covered.
- **On a two-option classification** (physical or chemical, exact or
  uncertain) the hint names the question to ask of the case, never one
  category's definition as the place to look — with two options, pointing
  at one is the answer — and never a body example that names the item's
  own case (1.3's body classifies steam and sugar itself). **On any
  two-option item** a hint never says what one option was replaced by,
  used before, or is "instead" — "what Mendeleev's table was arranged by,
  and what the relationship was found to involve instead" marks the wrong
  option, which is the key by elimination.
- **A subsection whose title is another item's typed key is named by
  position** ("the next-to-last subsection of the body"), never by title
  or topic (lint, typed keys). **On a choice among the page's own
  subsections** (12.2: which of the section's five factors a case shows)
  the hint names the question to ask and the list the options come from,
  never the subsection the case is printed in — that subsection's title is
  the key.
- A hint never sends the learner to a table that lacks the answer.
- **A hint never points at a body passage that works the item's own
  question**: 3.2's body computes ammonia's percent composition, and
  printed 3.33(a) asks it — "the method of the ammonia calculation above"
  is the answer. Name the equation.
- **Where the module names one substance two ways by its state** (HBr the
  gas, hydrogen bromide; HBr in water, hydrobromic acid), the hint names
  the subsection whose rule decides, never the observation that decides
  it ("the formula prints no state").
- **A choice and the self-check under it are one question**: the
  `multiplechoice` keeps the stem whole but for a closing "Explain your
  answer.", which is the self-check's alone — a button cannot explain, and
  the same words over both items read as one question printed twice. Where
  the source's stem closes with no such demand, the self-check's ends "Give
  the reason for your answer." The two items carry ONE hint, word for word
  (lint). A
  formula or number field before its self-check may drop
  "Explain your answer." with a footer clause, since its closing
  sentence follows; a number field stops at its part's first question
  (gate) and never says "Explain", "Discuss", "Justify", or "Describe", in
  any case (lint), while the self-check after it keeps the stem whole.
- **A hint prints no key, `accept` member, or regular plural of ANOTHER text
  item of the page**, in whatever group (lint, `hintPrintsPageKey` in
  `tools/lint/physics-page-keys.mjs`): name the
  thing another way, as "the energy needed to remove an atom’s outermost
  electron" on a page that keys "first ionization energy", or "the alcohol"
  where another item keys "methanol". A closed list of one-word working words
  is exempt (`WORKING_WORDS` in the same file: force, mass, energy, unit,
  constant, line, …), so a one-word key in a hint is the
  checker's to find. **An `answerDisplay` contains no key of a later part of
  its exercise** (lint, the same file).
- Several items may share one hint — and **a shared hint is read, key
  covered, against every item it serves**, the module's own named
  exceptions first ("ask whether a metal is combined with nonmetals" gives
  covalent for (NH₄)₂CO₃, which is ionic). **The parts of one exercise are
  a family**: they carry one hint, and a member of a family whose hint
  differs is a tell. Write one sentence true of all: "Compare each species
  on the two sides of the complete ionic equation, and remove any that
  appear unchanged on both." A part that is a different kind of ask (a net
  ionic equation among molecular ones) is not a tell, and neither is a
  clause for a condition only that part's stem states (17.4's printed 31
  (b), at 377 K). Where each part asks a number and then a verdict on it,
  the hints go by the kind of ask and are shared across the parts: the
  number's names its equation, the verdict's asks what the sign decides
  (17.4's printed 29). A hint shared across
  the parts of one exercise may name every table the set needs ("the
  periodic table and the table of common polyatomic ions"); it is never
  split by which part needs which table, since the split tells.
- **A hint for a calorimetry item whose solution's mass is the water plus
  what dissolved says so** ("the mass of the water and the dissolved solid
  together"), with no number.
- **A hint that sends the learner to read small print in a RASTER figure**
  (a name or a value in a photograph or a scanned chart) also names the
  table that lists it, in plain words. **The periodic table is not such a
  figure** — the book's own drawing, opened at full size from every page:
  a hint says "the periodic table" and nothing more.
- **A hint that sends the learner to a figure is checked against the
  image, not its description**: it stands only where the value can be read
  off the image itself — a scale, marked where the answer falls (6.1's
  color strip has no marks inside it, though its description names a
  wavelength scale). No lint reads a picture.

### Selfchecks

- **A `selfcheck`'s model answer is the source solution with its first
  letter capitalized and a closing period added, and nothing else**; the
  footer says "capitals and periods added" once. The changes other rules name
  are made here too: a part letter ("Stems"), a mass replaced in a derivation
  ("Numeric keys"), a writing ("Notation"), and a defect (the last rule of
  this section, and "Source defects and Source notes"). A reaction the source
  sets as math in a solution is `$\ce{…}$` in the model answer (14.6), and its
  rubric clauses are its Unicode reading. Rubric clauses start lowercase. A
  one-value answer reaches its two rubric clauses by splitting the source's
  own words — the quantity named, and its value with its unit. Two forms
  besides, each said in the footer:
  - **A bare value or bare symbol** ("0.230 g/mL", "d = 3.3 g/mL") has no
    words to split: the model
    answer names the quantity in the QUESTION's own words ("The density of
    the foam sample is 0.230 g/mL."), and the rubric is that name and the
    value with its unit, as two clauses.
  - **An "Answers will vary" solution**: the model answer opens with a
    sentence that restates, in the question's own words, what a good answer
    contains, then gives the source's sentence whole — "Answers will vary.
    Sample answer: …" — and the rubric is those criteria, never the
    sample's own details (gate: `verify:source-keys` finds the sample
    carried whole). A hedge that runs into its sample ("There are many
    possible answers including: …", 18.10) stays with the sample, after
    "Sample answer:".
    **The same form for an answer that is one possible case without the
    words** — a simulation exercise whose solution ends "Other answers for
    this exercise are possible if a different element or isotope is
    chosen", one that opens "Let us use neon as an example": the opening
    sentence, then the added label "Sample answer:" and the part's own
    segment of the source's answer, whole. A sentence the source prints
    once for the whole exercise stays in the part it closes and is not
    copied into the others (gate: each part holds its own segment). The
    footer says the opening sentence and the label are added.
    **And for a question that asks for one of many answers by its own
    words** — "Identify a molecule with …" (7.6), "there may be more than
    one correct answer" (4.2), "Explain how you could …" (1.1): the
    source's one answer is the sample (gate: `verify:source-keys`) — where
    the source's answer is one of the several, not where it prints every
    one (18.8's Cl₂ and O₂ parts print both equations and take no label).
- **A "write a set of …" answer** for ONE orbital or electron is a graded
  `textin` with `answerForm="quantum-numbers"` ("Sets of quantum numbers"),
  which takes any correct set. A set for SEVERAL electrons at once (6.3's
  six for selenium's n = 4 electrons) stays a `selfcheck` in the sample
  form above: an opening sentence that says what EVERY correct set has (the
  values the question fixes, and the range each free value may take), the
  added label "Sample answer:", and the source's set, whole. The rubric is
  the opening sentence's clauses, never the source's own rows. The hint may still
  say which values are free.
- **The clauses of one rubric do not overlap**: split the model answer's
  words at a seam ("hybridization is introduced" / "to explain the
  geometry of bonding orbitals in valence bond theory"); no clause of three
  or more words lies wholly inside another, and no two take the same three
  words of the answer (lints). Sound: parallel clauses, which repeat words
  the answer prints twice ("the value of an extensive property …" / "the
  value of an intensive property …"), and a choice of one or two words
  its reason repeats ("lesser" / "the calculated q would be lesser").
- **Every rubric clause is a run of the model answer's words** (lint):
  copied, never reworded, and never two runs joined over the words between
  them ("This amount is worthless" from "This amount cannot be weighed by
  ordinary balances and is worthless" is refused). Capitals and punctuation
  are not compared. The model answer is read as it prints: `$m_l$` is
  "mₗ", `$\frac{4}{5}$` is "4/5", `4*s*` is "4s", `\ce{^{6}_{3}Li+}` is
  "⁶₃Li⁺", `D_\text{HCl}` may be "D(HCl)", and a `mediafigure`'s alt is not
  read at all. A plus or a minus sign IS compared ("δ−" is not "δ+"). Where
  a whole statement is not a run:
  - **a parenthesis in the middle is copied with the clause** ("the
    particle's momentum (mathematical product of mass and velocity) must
    be sufficiently small…");
  - **a sentence the page wrote itself** — the opening sentence of a
    "Sample answer" form, the sentence under a drawing — **is written so
    each clause is a run of it** ("A good answer states the numbers…,
    states its net charge, and states its mass number"; "For $p_y$, the p
    orbital along the $y$ axis is drawn as…");
  - **a source sentence that gives one subject two predicates** leaves the
    second clause starting at its verb ("is worthless", 4.4); the subject
    is not supplied again.

- **A model answer that does not answer what the question asks, stops
  short of it, or states something false is completed or corrected**. The
  source's words stay; only what the defect needs is added or changed, in
  the book's voice, and a false statement is corrected, not left beside its
  correction. The rubric clauses are runs of the new model answer, and
  **a rubric clause never checks what the model answer calls wrong**
  (18.8: the Cl₂ part's clause loses the "(l)" of PCl₅ that the answer's
  added sentence says is not its state); a
  Source note directly after the block says what the source's answer
  prints or leaves out; the footer names it; an erratum and a
  `DISCLOSED_DEVIATIONS` `solution` entry follow. **A universal in a model
  answer ("any", "all", "always") that this book's own table refutes is
  narrowed to the word the table supports**, with a Source note naming the
  rows. A defective rubric over
  a sound model answer is ours: it is fixed with no note. A clause that
  would need math or a superscript names the quantity in words: a
  checkpoint takes neither (the lint refuses `$` math and HTML tags
  there, not a Unicode superscript). **A checkpoint does render Markdown
  emphasis**, as inline Markdown through the `mathtext` partial: a
  clause may keep the italics of the model answer it is copied from, or
  go without them. A bracketed formula with a state symbol,
  `Na[Al(OH)₄](aq)`, stays text — the shortcode escapes `](`, and
  `audit:build` refuses a checkpoint that renders a link.

### Source defects and Source notes

- **A Source note beside an item the learner has not yet answered says
  THAT the source's answer differs, never what the corrected fact is** —
  the learner can read it before answering, and the corrected value or name
  answers the item. It may say which part differs, and no more, since the part named
  is all the learner can take from it: "the ending of the name … does not
  follow this section's own naming rules" (Section 19.2), "inexact in one
  count; the model answer says where" (Section 19.3) — never the right
  ending or the right count. Neither a Source note nor the footer repeats a self-check rubric
  clause of three or more words (lint).
- **A Source note for an item inside a `followup` sits after the
  exercise's last item and names no species**: beside the hidden follow-up
  it would tell which choice opens it.
- **A Source note beside an unanswered item never lets the key be worked
  out**: no source value, no arithmetic, no direction of the error ("the
  product truncated rather than rounded" told the learner to round up).
  Form: "*Source note:* the answer graded here is not the one the source
  prints for the smallest circumference; the source’s value does not follow
  from the stem’s data." The erratum holds the numbers. No other item of
  the page prints the source's value either — a self-check's model answer
  or checks, a hint, a display (lint `corrected-key-source-value`: the
  entry's `sourcePrint` read as an exact token, except where the key is
  that value rounded to fewer figures and it stands as an operand of a
  computation in a math span, a carried digit). This is the ONE
  opening for a corrected key ("the answer graded here is not the one the
  source prints"). **After it the note closes with a period, or names one
  cause after a semicolon in one of six sentences** (lint
  `corrected-key-note-template`): the form's own, where "the stem" is the
  data's home — the stem, the table, the figure, the example, or an
  appendix by its link, two joined "the stem’s and [Appendix K](…)’s data"
  — and "value" is "order" or "unit" where the item asks one; "the
  source’s value is worked from a rounded intermediate result, not from
  the stem’s data carried unrounded."; where Section 1.5's rules round
  another way (a tie rounded half up), "the source’s printed answer is not
  rounded by the significant-figure rules of [Section 1.5 Measurement
  Uncertainty, Accuracy, and Precision](…)."; "the source’s value answers
  a different quantity than the question’s words ask for."; "the source’s
  equation does not balance."; and "the source’s answer misprints one
  letter of an element symbol." ("of the name", for a name). A cause none
  of them names is a sentence of its own after the cause-free one.
  "For this exercise" opens only the fixed sentences given word for word here
  and in "Numeric keys" — there, a key worked with this book's constant or
  with this page's table value; here, a
  key widened, and a key written to its data's figures, which is always
  "*Source note:* the answer graded for this exercise is written to the
  number of significant figures its data give, which is not the number
  the source prints." (lint), whether the source prints more figures or
  fewer.
- **A source key the arithmetic does not reach** is a suspected defect: the
  author transcribes the source key and reports it, and the parent rules.
  Once the CNXML, the PDF, and the computation are compared and the defect
  is confirmed, the page keys the computed value, a Source note follows
  the item, and the decisions entry, the `DISCLOSED_DEVIATIONS` line, and
  the erratum follow (core §0 rule 4).
- **A source key with more figures than the book's own rules give** is the
  same defect. Its figure count is the data's from the first draft, never
  the source's. 1.6's Check Your Learning keys 80.92 °C as 177.66 °F; the
  rules of 1.5 give 177.7, and every sibling temperature key in the module
  follows them. Check the siblings before ruling: one outlier among keys
  that follow the rule is a defect, a module that rounds the same way
  throughout is a convention.
- **A key with FEWER figures than the data give** (4.3: 6.8 × 10² g beside
  the same part's 8.00 mol) is keyed with the computed value at the data's
  count (6.80 × 10² g), with an erratum and the "figures its data give" Source
  note above.
- **Every disclosed key deviation of this book carries a "the answer
  graded …" Source note** — a misprinted letter in a formula included
  (2.7's "AIF₃") (test: `verify-source-keys.test.mjs`
  counts them). **Corrected parts of one exercise that share a reason and
  stand together take ONE note, plural, after the last of them**
  ("*Source note:* the answers graded for the two items above are written
  to …"), which the test counts for every corrected part of that exercise.
  The note says which items it covers in words a reader of the page can
  follow, never part letters, and parts with different
  reasons keep a note each.
- **"A key the source's own arithmetic misrounds" needs every number in
  the stem.** Where the factor is a table's (9.1's Venus: 88.8 atm × the
  table's ~14.7 psi is 1.31 × 10³, and the source's 1.30 × 10³ is what the
  exact factor's product, on the rounding edge, can give), the key is still
  the book's table's, with the deviation, the note, and `last-digit:1` —
  but the erratum says "the book's table against the source's factor",
  not a slip, and the note names both homes ("the stem’s and the table’s
  data").
- **A source answer that gives another quantity than the question's words
  ask** (the solid left, for "the amount that dissolves") is not the key:
  the item asks the stem's quantity and is keyed for it, a correction with
  the different-quantity sentence above.
- **A key widened to accept a second answer the page's own data or a
  measurement supports** (6.5: hydrogen; barium) carries the note
  "*Source note:* the answer graded for this exercise is not only the one
  the source prints", naming no element.
- **A source equation that cannot be right by the book's own tables** (4.2:
  Na₂S and CO₂ from Na₂CO₃ and H₂S, against Appendix H's ionization
  constants) becomes a `selfcheck` whose model answer is the corrected
  equation, with the Source note directly AFTER the block: it says the
  model answer is not the source's and cites the table, and names no
  product.
- **A self-check whose question presumes what the corrected keys erase**
  (9.6: "Explain the reason(s) for the difference" after two parts both
  keyed 46.6 atm) keeps the source's answer whole and adds one sentence
  saying so, disclosed as a `solution` deviation under the keys' erratum,
  with a Source note after the block that says a sentence was added and
  not what it says. An addition to a model answer is run through
  `verify-source-keys` before it is kept, and disclosed, never trimmed to
  pass.
- **A drawing answer that draws something the law forbids** (9.2: a
  pressure–volume curve that turns upward at its end) ships as the
  source's image with an alt that says what is drawn, one sentence inside
  the model answer that names the flaw, and a Source note directly after
  the block that says only where the drawing is inexact.
- **A stem that prints one quantity twice, in two units that disagree**
  (9.1: "29.97 in. Hg, 1013.9 mbar"), keeps its words; the closing
  sentence names the reading to convert ("Enter the pressure in
  kilopascals, converted from the reading in inches of mercury."), the item
  takes `last-digit:0`, and a Source note after it says only that the two
  readings are not the same pressure — it does not open "the answer
  graded", since the key is the source's.
- **A stem datum whose UNIT is a misprint is corrected**, the key with it:
  9.5's balloon printed liquid propane's density as 0.5005 g/L, lighter
  than air, and both keys came out a thousand times too small. The page
  prints g/mL and keys what that gives, with the corrected-key note, an
  erratum, and `DISCLOSED_DEVIATIONS` entries.
- **A stem datum that is physically off in its value is not changed**: the
  stem's words stand and the key follows them. A Source note after the item cites a source the parent
  has opened and closes "The answer graded here follows the stem as
  printed." — it never says what the answer would otherwise be. A note
  that follows a choice item is placed after the self-check under it and
  does not say which option the measured value favours. A constant a
  stem prints that Appendix J, K, or M lists differently stands the same
  way; its note links the appendix and cites nothing else (15.1's
  CaSO₄·2H₂O; 21.5's iodine-131, 8.70 days beside Appendix M's row) — and
  so does a half-life a worked example or the body prints (lint
  `half-life-against-appendix-m`: a half-life printed for a named nuclide
  that does not round to Appendix M's row, with no Source note that names
  the nuclide and links the appendix); a key that moves with it takes its "the answer graded …"
  note first.
- **A misprint in a source stem or figure caption is printed corrected,
  with a Source note, a footer clause, and an erratum** — the core's
  no-note rule is for a one-word typo in running text. A stem's note
  follows the item, after the self-check under it, and says only that the
  stem, and a model answer changed to match it (a `solution` deviation),
  differ from the source's print, naming neither form; a caption's note
  follows the figure and names the source's form and what the page follows
  instead (16.2: "the source’s caption spells the name “Nicholas”; the
  spelling here is the one this section’s text uses").
- **A part that leans on an earlier part restates that part's GIVEN data,
  never its result — and not a datum that answers an earlier part** (9.5's
  balloon: parts (d)–(f) restate the cool air's density and the hot air's
  temperature, and do not state the balloon's pressure, which part (a)
  asks).
- **A stem's link never leads to a page that prints the item's key**:
  - 9.5's "the hot-air balloon shown at the opening of this chapter" is left
    unlinked, because the landing's caption answers part (b); the footer says
    the reference is left unlinked and why, without the caption's words.
  - An appendix's own Source note or footer that prints the key counts, and
    the appendix reference is then left unlinked with a footer clause (16.4's
    printed 35(b)).
  - A link to a section that "The section page, in order", 9, requires
    stands, and the footer names the linked
    section as printing the key (18.2's lithium chloride anode item and
    Section 17.7) (lint `stem-link-prints-key`: a number with its unit, a
    name, a formula, or an equation key against the linked page or the section
    an anchor names; an appendix table's cell is the item's design; cleared by
    that footer clause).
  - A body link to a table appendix whose row prints a fill-in's key, where
    the item's own stem does not link that appendix, stands and is disclosed
    in a footer clause naming the appendix, the row, and the item, no value
    (21.3's Appendix M radium-226 row; lint `body-link-appendix-row-key`).
- **On a page that teaches a rule, every "reason" a worked example gives,
  and every intermediate value it prints, is a claim to test against that
  rule.** 1.5 states the round-half-to-even rule and then gives "the
  retained digit is even" as the reason for rounding 31.57 to 32: the
  result is right and the working is not, and it is corrected on the page
  with a Source note, as a wrong key is.
- **A tabulated standard entropy written $\Delta S^\circ$, or a sum of
  tabulated $\Delta G^\circ_\text{f}$ written $\Delta G^\circ$, is a
  notation slip corrected in the display**, with one Source note and a
  footer clause.
- **A body fact corrected against an outside source** is printed corrected,
  with a `*Source note:*` paragraph, the label alone in italics, that says
  what the source prints and cites the authority, directly after the
  corrected paragraph — or
  directly after the figure or table, when the paragraph introduces one
  (lint; and lint `source-note-before-introduced-figure`: a paragraph that
  says "shown in the figure below" or "shown below", the note, then the
  figure). A corrected Key-terms definition takes its note directly after
  the list. A note never stands between a sentence that runs into a
  display and that display: it follows the display (lint
  `source-note-before-display`: a paragraph that does not close its
  sentence, the note, then display math; a display that a closed sentence
  introduces, a lead that is a list item, and two notes in a row are
  read). **A reaction a drawing prints unbalanced**
  (17.6's cathodic-protection figure: "2H⁺ + O₂ → 2H₂O") stays in the alt
  as the drawing prints it, with a Source note directly after the figure
  that says the label is not balanced as printed and points to where the
  page gives the balanced reaction. **A model answer whose one word a
  table of this book contradicts** (17.6: lithium's reduction potential
  called "high") is changed in that word, a `solution` deviation, with a
  Source note after the block that names no value.
- **A claim that is loose rather than wrong keeps the source's words and
  takes a Source note that says what is missing** (2.5: "one of their
  discoveries" of Tacke and Noddack, of whose two reported elements one
  was confirmed); so does a stated rule the page's own table shows
  exceptions to (a rule for bracketed atomic masses with three).
- **A statement the calendar has overtaken** ("being developed", a
  company's present tense) keeps the source's words; where a source was
  opened, a Source note gives the later fact and its date; where none was,
  it stands.
- **A data figure that is the source's raster image keeps its cells; a
  Source note directly after the figure lists each cell that differs from
  the measured value, as the figure prints it and as measured, with one
  threshold stated or implied for the whole list**, and the extended
  description transcribes the figure as printed (6.5's electron-affinity
  and ionization-energy figures; a data table printed as an image is one too,
  6.4's configuration table).
- **A section page's table keeps every source row and every number in
  it**: a number the page changes on purpose, a corrected defect or a mass
  taken from this book's periodic table, is listed in the tool's
  `SECTION_TABLE_NOTES` with its erratum or reason and has a Source note
  directly under its table, after the table's own footnote lines only
  (gate: `verify:source-tables`).
- A label on a table's cell, and a value printed for another reaction or
  electrode, are read as "Appendices" says.
- **Every reaction the body displays balances**, atoms and charge, with a
  Source note where the source's print does not; a step of the
  half-reaction method before its charge step balances what its step
  names, and the last row of each sequence and the summed equation balance
  whole (lint `body-equation-balances`: not a chemical equation split into
  two math spans, one printed across several `\ce{…}` groups, or one with a
  species it cannot read, which are balanced by hand).

### The footer

- It states the census: "N exercises the source keys … carried as M items
  (breakdown)", and how many unkeyed exercises are omitted.
- **It never prints or contains an item's key** (lint; a `textin`'s word key
  and every member of its `accept` too, `tools/lint/footer-text-key.mjs`: the
  clause names its item by place or subject), a corrected one included. A
  corrected value is named, not given ("the source's key for the smallest
  circumference is corrected"; "the value the source's answer prints for
  copper(II) oxide"). An added item is named by where its sentence is ("a
  cloze on the Summary sentence that defines weight"), never "(blank:
  gravity)" and never a quoted sentence that contains the answer.
- **One phrase per kind of item** (lint): "multiple-choice items",
  "fill-ins", "text-recall items", "formula text-recall items",
  "sort-into-bins items", "self-checks" — never "multiple choices",
  "recall items (textin)", or "formula items". **An
  `answerForm="equation"` item is counted as an "equation text-recall
  item", an `answerForm="rate-law"` item as a "rate-law text-recall
  item", an `answerForm="mass-action"` item as an "expression text-recall
  item", an `answerForm="cell"` item as a "schematic text-recall item", an
  `answerForm="condensed"` item as a "condensed-formula text-recall item",
  an `answerForm="nuclear"` item as a "nuclear-equation text-recall
  item".** The hyphenated adjective ("a multiple-choice stem") is not an
  item's name.
- It names every departure from the source in one clause each: restated
  lead-ins, a sentence added after a stem, in Practice and under a worked
  example alike (lint: a closing "Enter …"), a datum added to a stem, a
  dropped cross-reference, an alt
  rewritten against a wrong source alt, a Key equation set in the body's
  form, "capitals and periods added", "unit cancellation set with a
  diagonal strike".
- **A source link whose address no longer lands keeps the source's link
  and words, and one footer clause prints the address without its scheme,
  what it returned, and the date it was checked** (10.6: "that link's
  short address (openstax.org/l/16bragg) does not land: on [the date] it
  redirected to …, a University of Washington page that answered 404 (not
  found), and the link is kept as the source gives it"), with one
  erratum per module (lint: a dead or unreachable row of
  `data/verification/external-links.json`, which
  `node tools/build/check-external-links.mjs content/physical-sciences/chemistry --register data/verification/external-links.json`
  writes). Where the same resource is found at another
  address the link is replaced and the clause names both (2.4). An address
  that only refuses a script (403, 406, 429) is not dead, and a dead
  address in a link this book added is fixed, not disclosed. A row opened
  in a browser follows the browser: its hand-set `"browser"` is `"dead"`
  where it did not land and `"ok"` where it did, whatever a script was
  answered, and an `"ok"` row asks no clause.
- **A section page with a figure says its figures were re-encoded as
  WebP**, counted from its `mediafigure`s (lint).
- **A `followup`'s clause says the further item appears once the first is
  answered correctly.**
- **Not a departure, and no clause**: identical source keys; which
  objective a keyed exercise is placed under (the page's structure).
- **A body table, figure, or worked example that prints the key of an
  item the page cannot move, above it or below** (lints: a rate law;
  `list-members-key-in-body`, the yes members of a list in one body sentence;
  any other is read)
  is disclosed in ONE clause that names the items and prints no value: "the
  table of configurations and bond orders above the Practice block prints
  the keys of the bond-order fill-ins of the printed-41 exercise, which
  remain as the source asks them". A general sentence of the body that
  gives a class its oxidation state ("the sulfides, in which sulfur has an
  oxidation state of 2−", beside an item keyed −2 for one sulfide) is none
  of the three and takes no clause: it teaches the rule the item applies
  (18.8).

## Notation

One rule decides every case: **a formula in a sentence is Unicode text; a
formula inside math is `\ce{…}`.**

**In prose** — body text, table cells, captions, alt text, exercise stems,
options, hints — formulas and ions are written with Unicode sub- and
superscripts: `H₂O`, `SO₄²⁻`, `Fe³⁺`, `CuSO₄·5H₂O`, `¹⁴C`, `1s²2s²2p⁶`
(lint: the ASCII spelling, `H2O`, `Fe3+`, with the whole periodic table).

- A quantity is prose too: `15.00 g`, `75.0 mL`, `128.9 g/mol` — never
  `$15.00\ \text{g}$`, which an exercise string speaks as "15.00g".
- A minus sign, and the sign of a negative charge, is U+2212 (−) wherever it
  stands — prose, stems, model answers, table cells — whatever dash the source
  typed.
- An expression with a symbol on each side is all math, never half:
  `$Q_c = K_c$`; `$\ln k$`, not "ln $k$" (lint).
- **A symbol given a number in running text is the symbol in math and the
  relation, number, and unit in prose** — `$q$ = −2.9 kJ`, `$K_c$ = 17`,
  `$n$ = 3`, `$\Delta H$ < 0`, `$K_P$ = $4.50 \times 10^{-5}$` — in a body
  sentence, a solution, a model answer, and an exercise stem alike (lint). A
  concentration `[X]`, pH, pOH, and pK are such symbols — `$\text{pH}$ = 7`,
  `$[\ce{OH-}]$ = 0.0125 *M*`, a relation between them all math
  (`$\text{pH} + \text{pOH} = 14.00$`) — and “pH 7.3” in a sentence is prose.
  Stems and model answers may keep the source's `[OH⁻] = 0.0125 *M*` (no
  lint): a concentration's form alone, not pH, pOH, or pK.
- Arithmetic stays in math — a fraction, a conversion factor, a chain of
  equalities, a relation between two quantities
  (`$1\ \text{ppm} = 10^{3}\ \text{ppb}$`) — and so do display math and an
  `answerDisplay`.
- **A quotient unit in prose, stems, and closing sentences is written with a
  slash** (m/s, J/mol, kJ/mol); a reaction rate's unit is mol/L/s (mol/L/h,
  mol/L/min), in a table heading and a self-check's model answer as well,
  where the source prints mol L⁻¹ s⁻¹; only a bare reciprocal keeps its
  exponent, as its own math span (`$\text{s}^{-1}$`, `$\text{m}^{-1}$`). Body
  display math keeps the source's form, and each change from the source's form
  is a footer clause.
- The gas constant in prose, hints, stems, and Key terms is `$R$` = 0.08206 L
  atm/(mol K), 8.314 kPa L/(mol K), and 8.314 J/(mol K), and an entropy or
  molar heat capacity is in J/(mol K) in the prose, stems, hints, and table
  headings of section pages and Knowledge Checks (lint); the appendices keep
  the source's exponent form, and display math keeps the source's mol⁻¹ K⁻¹.
- **A subshell label with a variable shell number is one upright Unicode
  token**, n included: "ns", "(n − 1)d", "ns²np³" (lint).
- **"Wave–particle" takes an en dash**, and a source hyphen that stands for a
  dash ("wave-they", "range-wavelengths") is set as the dash the house uses
  elsewhere on the page, with a footer clause (lint: a hyphen before a
  clause-opening word — they, it, these, which, but — and one between a
  range's numbers with a unit, "3 kHz-300 GHz"; a dash-hyphen before any other
  word, "range-wavelengths", is the reader's to catch).

**In math** — every source `<equation>` that is mathematics, and any
inline span that is — a formula is `\ce{…}`. (A source `<equation>` that
only sets a name beside a formula, as 2.7's two hydrates are, is prose:
one line each, "name, formula", in Unicode.) KaTeX's mhchem is built in:

| Write | For |
|---|---|
| `$$\ce{2H2(g) + O2(g) -> 2H2O(l)}$$` | a reaction: coefficients, counts, and state symbols typed plainly |
| `\ce{N2(g) + 3H2(g) <=> 2NH3(g)}` | an equilibrium arrow |
| `\ce{CaCO3(s) ->[\Delta] CaO(s) + CO2(g)}` | a condition over the arrow |
| `\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}`, `\ce{SO4^2-}`, `\ce{Mn^2+}` | charges: a trailing sign, or `^` before a numbered one |
| `\ce{^{238}_{92}U -> ^{234}_{90}Th + ^{4}_{2}He}` | a nuclide with both numbers (inline too: Unicode cannot stack them) |
| `\ce{CuSO4*5H2O}` | a hydrate |
| `\ce{…} \qquad \Delta H = -92.2\ \text{kJ}` | a thermochemical equation in BODY display math: the formula in `\ce`, the rest ordinary math (a stem writes `$\Delta H^\circ$ = −314 kJ`: "Stems") |
| `\begin{aligned} \ce{C(s) + O2(g) &-> CO2(g)} & \Delta H &= … \end{aligned}` | steps aligned at the arrow |

- **Orbital, subshell, and hybridization labels are upright Unicode in
  prose** — body, captions, alts, stems, options, hints, model answers, Key
  terms: `2p`, `4s`, `sp³d²`, "an s orbital", "a p orbital" — whatever the
  source italicizes, with a footer clause ("orbital and hybridization labels
  written as upright Unicode text where the source italicizes their
  letters"). State symbols (`(*s*)`, and 4.1's "*s* for solids") and the
  x-, y-, z-axis letters keep their italics (lint: an italic letter after
  a shell number or before "orbital", "subshell", "electron", "hybrid", or
  "bond", and `*sp*`; any other is read).
- **σ and π in running prose are written with their names**: "a sigma (σ)
  bond", "pi (π) bonds", the symbol in parentheses after its name and the
  rest of the phrase unchanged; a hyphenated form is judged so it reads as
  English ("π-bonding" → "pi (π) bonding"), and a σ already glossing a word
  keeps its parentheses ("single (sigma (σ)) bonds"). Running prose is
  body paragraphs, list items, table cells, `##`/`###` headings (the
  Practice headings with the objectives they equal), figure captions,
  callouts and feature boxes, the objectives callout, the Summary, Key terms
  (headword and definition: "**pi (π) bonding orbital**"),
  `*Source note:*` paragraphs, and the footer, which says so ("σ and π written with
  their names, as sigma (σ) and pi (π), in running text"). What stays: a
  place that already gives the name beside the symbol ("sigma bonds (σ
  bonds)"); a label with a subscript, a superscript, or a star (σ₂ₛ, π*, a
  starred headword "$\pi^*$ antibonding orbital"); π the number
  ("multiplied by π"); the letters named as letters; `alt` and `longdesc`
  (a figure's printed label is quoted as printed); math; and ALL item text.
  **In items every Greek letter is written one way**: the letter itself in
  a `textin`, a `selfcheck`, or a `sortbins` label; math (`$\sigma$`,
  `$\alpha$`) in a `multiplechoice` or `fillin` question, option, hint, or
  key, and in a `selfcheck` that shares a `multiplechoice`'s stem (lint; a
  hyphenated prefix, "α-amino acid", keeps the letter). A `textin` key
  takes the letter or its name as the module prints the term: the grader
  reads the two as one, so neither is an `accept` member (lint).
- **In a molecular-orbital symbol the orbital letters are upright**:
  `$\sigma_{2\text{s}}$`, `$\sigma_\text{s}^*$`, `$\pi_{2\text{p}}$` — a
  descriptive subscript; an axis letter stays italic,
  `$\pi_{2\text{p}_y}$`. A molecular-orbital symbol with a subscript, a
  superscript, or a star is math wherever math is allowed.
- **A single bond between symbols in prose is an en dash** — H–H, O–H,
  H–C≡C–H, and a bond drawn from a group, –OH, –NH₂, –COOH — never the
  minus sign U+2212, which is the sign of a number or a charge (lint).
- **American spelling and the curly apostrophe** in prose, alts, and item
  text — "labeled", "color", "gray", "Oxygen’s" (lint). A word the source
  itself spells otherwise (6.5's “silver-grey”) is quoted, in curly
  quotation marks, in the footer clause that names the change. A straight '
  stays in front matter, code, math (a prime), a link target, an HTML
  attribute, and a foot or minute mark after a digit; the grader reads a
  typed straight apostrophe as the curly one.
- **Descriptive subscripts are upright**: `$E_\text{f}$`, `$n_\text{i}$`;
  a subscript that is itself a variable stays italic (`\sum_i`) (lint: a
  bare `f` or `i` subscript; any other is read).
- **A formula set by hand in math is a lint error**: bare `H_2O`,
  `\text{H}_2\text{O}`, and `\mathrm{H_2O}` — write `\ce{…}`. The lint
  leaves alone what it cannot tell from variables — `P_1V_1 = P_2V_2`,
  `C_1V_1 = C_2V_2`, a lone `N_2` — so those are read on the rendered page.
- **Symbols for quantities are ordinary math**: `$K_\text{sp}$`,
  `$\Delta H^\circ_\text{f}$`, `$P_1V_1 = P_2V_2$`, `$d = \frac{m}{V}$` —
  italic whatever the source's markup (1.3 prints d, m, and V upright), and
  the same symbol named in a prose parenthetical is math too: "its mass
  ($m$)", and in a table heading or a caption (lint). **The book's
  equilibrium symbols are $K_c$, $K_P$, $Q_c$, $Q_P$ (Section 13.2),
  whatever case a module prints** (lint), with a footer clause where the
  page changes the source's. **An unnamed species
  (A, BC) is upright in an item and its table's headings** (lint), italic
  in the body. A word equation keeps its words upright:
  `$\text{density} = \frac{\text{mass}}{\text{volume}}$`. A numeric
  exponent is math: `$6.022 \times 10^{23}$`.
- **A fraction in inline math is `\frac`**, as the source sets it, and
  `\dfrac` is banned across the library (lint). **The ban is kept on
  watch**: where it makes a question worse or degrades content — digits that cannot be told
  apart, a fraction of fractions that cannot be read, a stem a learner
  would misread — the author reports the item (page, line, the fraction,
  what is lost). Display math (`$$…$$`) sets `\frac` at full size, and so
  does **a multiple choice whose every option is one formula with a stacked
  fraction** (12.1's chains of rate expressions), from the author's plain
  `\frac` (browser test).
- **A number in scientific notation never breaks at its ×**: nothing is
  written for it (browser test). Write no no-break spaces; a number and its
  unit in prose may part at a line end.
- **Digit grouping.** In prose — body text, a stem's words, a table cell —
  digits are grouped exactly as the CNXML prints them: never add or remove
  a comma (the source writes both "1000 mL" and "1,000 mL"). Inside math
  every number of four or more digits is grouped (`$8{,}119$`, an
  `answerDisplay` of `$5{,}371\ \text{°F}$`, `1{,}000\ \text{mL}`), whatever
  the source prints; only a year stays bare. The lint passes 1000–2099
  except before a unit, in an `answerDisplay` that is no year, and where the
  same item or paragraph prints the number grouped, so any other number in
  that band that is not a year is
  grouped by hand. A number with a decimal part is grouped too, `6{,}894.8`
  (lint, on Physics and Chemistry). The grader reads a
  typed `5,371` as 5371.
- **Rows of an `aligned` display that each hold a fraction are separated
  by `\\[6pt]`** (lint).
- **A proportionality sign is math, `$\propto$`** (lint).
- **The molar unit after a number is `*M*` in prose and stems** ("0.30 *M*
  glucose", "5.3 m*M*") and `M` inside math (`$0.674\ M$`); the quantity
  symbol named in a parenthetical is math, "**Molarity ($M$)**".
- **A micro prefix inside math is `\mu` before the unit**, `\mu\text{g}`,
  never `\text{µg}` (lint); prose keeps µ (U+00B5).
- **A tilde that means "about" before a math span goes inside the span**,
  `(${\sim}10^{-3}$ mol)` (lint: `~` or `∼` directly before a `$`; a tilde
  in a span of its own is read).
- **A dollar sign inside math is `\text{\textdollar}`**; `\$` is for
  prose only (lint).
- **Life-sciences "Display chemical equations are text, not KaTeX" does not
  apply to this book**: its reactions are `$$\ce{…}$$`.
- **State symbols** are upright inside `\ce{…}` and
  italic in prose as the book prints them, `H₂O(*l*)`, an item's stem
  included, a `textin`'s too (lint), and a `multiplechoice` option with
  its `answer`.
- **A cancelled unit is `\cancel{\text{…}}`**:
  `$$4.7\ \cancel{\text{g K}} \times \frac{1\ \text{mol K}}{39.098\ \cancel{\text{g K}}} = 0.12\ \text{mol K}$$`.
  The footer of a page that uses it says "unit cancellation set with a
  diagonal strike".
- **Accessible names.** `assets/js/lib/shared/speakable-label.mjs` spells
  each `\ce{…}` in the prose Unicode for MathLive, so a compound sounds the
  same in a sentence and in a label.
- **A `textin` question prints a power of ten in Unicode** (`7.1 × 10⁻¹²`;
  lint: no `$…$`).
- **A bracketed complex salt in a stem escapes its opening bracket**:
  `\[Ni(NH₃)₆](NO₃)₂`, or Markdown reads a link. Escaping both is the same.

## Shape rows

What to build for each shape of the table in "Exercises", in the table's
order, read on demand. `node tools/source/chemistry-shapes.mjs <chapter>
--rows <N.M>` prints a section's rows, each under its shape and with every
row it cites.

### `number`

`fillin` with `sig-figs:<n> last-digit:<k>` ("Measured quantities"); the
stem names the unit. The key is what this book's own data give ("Numeric
keys", "A numeric key is what this book's own data give")

### `count`

`fillin` with `whole-number`, which refuses the stem's own `2.0` retyped
against the key `2`. Against a key of `0` a zero typed with decimals
(`0.000`, `-0.00`) is correct — the same exact zero the page prints as
0.000 V — and the right number typed with a unit after it (`0 V`, `6 V`)
is told "That value is right — enter it without the unit.", as a measured
quantity is (grader). A stem that prints the zero it is keyed with is a
sound coincidence, recorded in `SOUND_COINCIDENCES` (17.4 exercise 27 (a)).

- **An exact zero from counts** (16.2: four microstates before and four
  after, ΔS = k ln 4/4 = 0) is the same `fillin` keyed `0`: the stem closes
  with the unit ("Enter the entropy change in J/K.") and `answerDisplay`
  prints it (`$0\ \text{J/K}$`). The key is the value after the answer's
  last "=" (gate), and a zero key takes no other number, however small.
  **A zero that a datum of zero or a definition gives** is the same item
  (17.4: the free energy change for a cell potential of 0.000 V,
  `$0\ \text{kJ/mol}$`; a cell potential at equilibrium, `$0\ \text{V}$`):
  no sign in the display, and the stem's 0.000 typed back is correct
  (above).

### `named-notation`

The `number` row, with `scientific-notation` after its two tokens
(`answerForm="sig-figs:3 last-digit:0 scientific-notation"`).

### `closed-set`

`multiplechoice` whose options are that set, in its own order — a two-option
set is a two-option item.

### `direction`

`multiplechoice` with two options, the key's word and its opposite, as one
of three pairs and in this order whichever is the key: forward, reverse;
left, right; toward the reactants, toward the products (lint). A third
option, "no shift", only in an exercise one of whose parts is keyed with no
shift ("no effect"), and then in every part of it. A stem that asks no
direction in its own words closes "In which direction will the system
proceed to reach equilibrium?" After a quotient the key prints, the
`judgment-with-number` row; where the quotient is no number ("undefined"),
the choice first, then a `selfcheck` for the quotient. An "effect on" each
of several quantities is one choice per quantity, the options increases,
decreases, no effect, each closing with the stem's own words for its
quantity.

### `judgment-with-number`

The number as a `fillin` first, then the judgment as a `multiplechoice`.

### `thermochemical`

ONE `fillin` keyed with the ΔH; both source gates take it as the whole unit.
Under a stem that asks the equation as well, an equation `textin` and a ΔH
`fillin` (`chemistry-shapes` flags it)

### `two-units`

**One part asked in two units and answered in both** ("How much heat, in
joules and in calories, …" → "1310 J; 313 cal", 5.1) is one fill-in per
unit, each closing with a sentence that names its unit: "Enter the heat
capacity in J/°C.", "Enter the heat in calories." (gates:
`verify:source-keys`, `verify:source-coverage`: energy units the stem
names each after "in"; any other pair is read). One value printed twice
under a stem that asks it once ("41,360 J/mol or 41.4 kJ/mol") is one item,
keyed with either, its closing naming the unit of the print it keys (gate:
`verify:source-keys`: the other print's number under a closing that names
one print's unit; a closing that names neither is read). Lettered parts
that are only the units of one sentence ("…(a) in Bq and (b) in Ci?", 21.6)
are that one part asked in two units: each item's stem is the sentence
without the lettered units, then its closing. A part asked in two units
and answered in ONE is one item, for the unit the source answers ("Keyed
only"); the footer says the source answers that unit only (18.1's fish:
kilograms, then pounds, answered "11 lb").

### `choice-with-reason`

The choice as a `multiplechoice` first, then a `selfcheck` for the
explanation with the source's answer as the model — in that order, so the
reveal does not hand over the key. The choice's closing question is the
one "Stems" gives (**A `multiplechoice` closes with the question it
keys**): "Predict the sign of the entropy change …" closes "Is the entropy
change positive or negative?"; "…C₂H₅OH(*l*) or C₃H₇OH(*l*)" adds nothing.

### `two-categories`

One `multiplechoice` whose options are every answer the stem allows, the
compound ones written as the key writes them, and the SAME option list on
every part of the exercise.

### `prefix-factor`

`fillin` keyed with the bare power of ten, `answer="10^{-2}"`, under
`sig-figs:1 last-digit:0` — a bare power-of-ten key is an exact factor, so
`0.010` and `1.0×10⁻²` are right too ("Measured quantities")

### `unit-name`

`textin`; the accept list holds the symbol without operators (`m`, `kg`,
`m3`) and every crossing the plural fold cannot reach, which folds the LAST
word only: `meters squared\|meter squared\|metres squared\|metre squared`.

- **A base unit's symbol keeps its case.** Against a key that names a base
  or common SI unit, or its square or cube (meter, kilogram, gram, second,
  kelvin, ampere, mole, candela, liter, joule, pascal, newton, watt, hertz),
  an `accept` member that is its symbol is compared with case, and the
  symbol typed with other capitals — or with a plural s (`Ms`, `Kgs`), or
  squared or cubed against a square or cubic unit (`M3`, `M^3`) — is `form`
  with "Those are the right letters — now fix the capitals: in a unit’s
  symbol, a capital and a small letter are different symbols." The name
  itself, and every other text item's short members (DNA), fold case.

### `compound-unit`

`multiplechoice` whose distractors are the confusions the part tests — the
product, the inverse, a wrong power, "degrees kelvin" — and never another
unit the body allows for the quantity. Never a `textin`: a key or `accept`
member carrying `/`, `·`, `×`, `*`, or `°` is a lint error in this book.

### `name`

`textin`. Capitals, the spaces around a parenthesis, and the parentheses
themselves are free; the Roman numeral and every word are not.

- The grader reads sulph- as sulf-, aluminium as aluminum, and caesium as
  cesium, so those are never `accept` members. A second name the module
  itself prints for the compound is one — unless the STEM prints it: 2.7
  asks for the IUPAC name of "ferric nitrate", and there the old name
  retyped must be wrong.
- **A name the module prints as out of date is not a second name.** "ferrous
  chloride", which the module says "was known as" and calls nomenclature
  "largely abandoned", is not an `accept` member of the item that asks
  FeCl₂'s name, and neither is a name another exercise's stem prints for the
  compound as the one to be replaced ("titanium tetrachloride").
- The grader answers these slips against a name key, the field staying open;
  an older name, a Greek-prefix name of the keyed metal compound, and the
  keyed name without its numeral or with an ordinary number are never
  `accept` members (lint):
  - a classical -ous/-ic name of the KEYED compound is `form` with "That is
    an older name. Give the systematic name."
    (`assets/js/lib/text/older-names.mjs`); the older name of a different
    compound ("ferric chloride" for FeCl₂) is incorrect.
  - **A Greek-prefix name of the KEYED metal compound gets a sibling
    message**: "titanium tetrachloride" against `titanium(IV) chloride`,
    "magnesium dichloride" against `magnesium chloride`, a stem's own prefix
    name retyped included, is `form` with "That name counts the atoms with
    Greek prefixes, as a compound of two nonmetals is named. Name a metal’s
    compound as an ionic compound, without prefixes."
    (`assets/js/lib/text/prefix-names.mjs`). A prefix name whose counts do
    not give the key's charge ("titanium trichloride") is incorrect.
  - **A metalloid's compound is named either way, and the grader takes
    both**: against a key of `tellurium(IV) oxide`, "tellurium dioxide" is
    correct, as 18.3's own answer prints both names, so the prefix name is
    never an `accept` member; the metalloids are boron, silicon, germanium,
    arsenic, antimony, and tellurium (`prefix-names.mjs` `METALLOIDS`).
    Every prefix the formula calls for is typed: "antimony trisulfide"
    against `antimony(III) sulfide` is incorrect, where "diantimony
    trisulfide" is correct. The two numeral slips below get the
    metalloid's wording ("This element has more than one oxidation state,
    …").
  - **A name typed without its Roman numeral, or with the charge as an
    ordinary number, is told so**: "iron chloride" against `iron(II)
    chloride` is incorrect with "This metal forms more than one ion, so the
    name must say which: add the ion’s charge as a Roman numeral in
    parentheses after the metal’s name.", and "iron(2) chloride" or "iron
    2+ chloride" is `form` with "That is the right compound — now write the
    metal ion’s charge as a Roman numeral, not as an ordinary number." A
    wrong charge in either notation is incorrect.
  - **The opposite slip — a metal of one charge named with that charge as a
    Roman numeral — is told so too**: "aluminum(III) fluoride" against
    `aluminum fluoride`, "cesium(I) chloride" against `cesium chloride`, is
    `form` with "This metal forms only one ion, so its name needs no Roman
    numeral: name the compound without it." (IUPAC allows the numeral; 2.7's
    own example writes "gallium(III) nitride"). It covers the metal's one
    charge only (groups 1 and 2, aluminum, zinc, cadmium, silver); another
    numeral is incorrect.
- No message names the metal, gives the numeral, or says whether a numeral
  is needed, so the item's hint says what form the name takes — the charge
  as a Roman numeral in parentheses.
- The key is the WHOLE name the source prints: "cobalt(II) chloride" is
  refused where the source answers "cobalt(II) chloride hexahydrate" (gate).
- **An ion's name is keyed bare** (`selenide`) with the two-word form in
  `accept` (`selenide ion`): keyed "selenide ion", the bare name is wrong.
  The grader drops "the", and, where the stem's closing request asks for a
  noun ("Enter the ion's name."), that noun typed after the name.
- **An organic compound's name is keyed as the book writes it**, the
  locant of a double bond, a triple bond, or the principal group before
  the parent name ("4-methyl-1-pentene", "2-propanol", "1,3-butadiene").
  The other placement — IUPAC 2013's, the locant before the suffix it
  locates ("4-methylpent-1-ene", "propan-2-ol", "buta-1,3-diene") — is the
  same name and the grader takes it, in either direction
  (`assets/js/lib/text/organic-names.mjs`), so it is never an `accept`
  member. Another locant and a locant left out stay wrong. A space inside the
  name ("2-methyl butane", "tetraammine copper(II)") is `form`, with "That
  is the right compound — now close up its name: no space stands between a
  substituent or a ligand and the name it is joined to."; a space for a hyphen and capitals stay
  free. **cis or trans is part of the key where the source prints it**
  ("trans-1-chloropropene"): left out or exchanged, it is wrong. None of
  Section 2.7's naming messages is said to an organic name.
- **A parent the book writes with no locant takes the locant 1**: where the
  key's parent carries no locant for its one suffix ("propene", "ethanol",
  "trans-1-chloropropene" — the locant is 1 and left out), the name that
  writes the 1, in either placement, is correct; any other locant is wrong.
  The converse is not read: a key that prints the locant ("1-butyne") does
  not take the name without it. Not for a ketone ("propanone" is
  propan-2-one; the locant 1 names an aldehyde), a multiplied suffix
  ("ethanediol": its locants go in `accept`, "1,2-ethanediol", whose other
  placement the grader then takes), or a ring.

| Typed | Against | Verdict |
| --- | --- | --- |
| `trans-1-chloroprop-1-ene`, `trans-1-chloro-1-propene` | `trans-1-chloropropene` | correct |
| `trans-1-chloroprop-2-ene`, `trans-1-chloro-2-propene`, `cis-1-chloroprop-1-ene`, `1-chloroprop-1-ene` | `trans-1-chloropropene` | incorrect |
| `2-methylprop-1-ene`, `2-methyl-1-propene` | `2-methylpropene` | correct |
| `ethan-1-ol`, `1-ethanol` | `ethanol` | correct |
| `ethan-2-ol`, `2-ethanol` | `ethanol` | incorrect |
| `methan-1-ol` | `methanol` | correct |
| `butyne`, `but-yne` | `1-butyne` | incorrect |
| `but-1-yne` | `1-butyne` | correct |
| `propan-1-one`, `propan-2-one` | `propanone` | incorrect |
| `ethane-1,2-diol` | `ethanediol` | incorrect |

- **An ether's common name of two different groups takes them in either
  order, apart or run together**: against "butyl ethyl ether" the grader
  takes "ethyl butyl ether", "butylethyl ether", and "ethylbutyl ether"
  (Section 20.2 teaches no order for the two groups, and both are names in
  use). An unbranched group of three or more carbon atoms is also taken
  with "n-" ("n-butyl ethyl ether"), as Section 20.1's figure of the alkyl
  groups labels it. A name of one group twice ("diethyl ether") has one writing; a
  different group, or the IUPAC alkoxy name under a common-name key, is
  wrong.

| Typed | Against | Verdict |
| --- | --- | --- |
| `ethyl butyl ether`, `ethylbutyl ether`, `butylethyl ether` | `butyl ethyl ether` | correct |
| `propyl ethyl ether`, `propylethyl ether` | `ethyl propyl ether` | correct |
| `propyl methyl ether`, `propylmethyl ether` | `methyl propyl ether` | correct |
| `methyl isopropyl ether`, `isopropyl methyl ether`, `methylisopropyl ether` | `isopropylmethyl ether` | correct |
| `tert-butyl methyl ether` | `methyl tert-butyl ether` | correct |
| `n-butyl ethyl ether`, `ethyl n-butyl ether` | `butyl ethyl ether` | correct |
| `n-ethyl propyl ether` | `ethyl propyl ether` | incorrect |
| `methyl butyl ether`, `ethyl pentyl ether` | `butyl ethyl ether` | incorrect |
| `1-ethoxybutane`, `ethoxybutane` | `butyl ethyl ether` | incorrect |
| `ethyl ethyl ether` | `diethyl ether` | incorrect |

### `formula`

`textin` with `answerForm="formula"` ("Formulas and equations") — never a
plain `textin`, which reads `CO` as `Co` (lint)

### `condensed`

`textin` with `answerForm="condensed"` ("Condensed structural formulas"),
keyed with the formula as the source prints it, in the book's print
(`CH₃CH(OH)CH₃`, `CH₂=CH₂`, `CH≡CCH₂CH₃`) — never `answerForm="formula"`,
which grades the writing and holds every other writing of the structure
open. A molecular formula the source keys beside it ("C₅H₁₂") is a
`formula` item of its own.

- **One item per formula**, its closing naming which ("Enter the condensed
  formula of ethylene glycol."); the words beside a formula — a name, a
  geometry, a functional group — are an item each, by their own rows
  (`name`, `geometry`).
- **A formula the source prints with its bonds left out is keyed as
  printed** (20.3's CH₃CH₂CH₂CH(CH₃)CHCH₂): the reader closes the bonds from
  the hydrogens, so the key reads, and `CH=CH₂` typed is right.
- No `accept` member is another writing of the same structure — every
  writing is already the key (lint). A member is another substance the
  module prints as an answer to the same part.
- An equation whose species are condensed formulas is an `equation` item;
  its condensed species are read by their structure ("Condensed structural
  formulas").

### `nuclear`

`textin` with `answerForm="nuclear"` ("Nuclear equations"), keyed with the
equation in the book's print (`²³⁸₉₂U ⟶ ²³⁴₉₀Th + ⁴₂He`), the stem closing
"Enter the equation." — the field's guide says how it is typed, so the stem
adds no typing sentence, as under `equation` and `condensed` (lint
`nuclear-stem-typing-sentence`: a sentence of the stem that opens "Type";
any other typing sentence is read). **A change
in the nucleus asked with no nuclide closes "Enter the equation for that
change, written with the particles alone."** (21.3: a neutron becoming a
proton).

- **A decay series is one item per step** (21.3's printed 29: seven
  equations in one answer), each closing with its step, "Enter the equation
  for the first step."; the gate holds the item to that equation of the
  series.
- **A part that asks for the missing species** ("Complete each of the
  following equations by adding the missing species") is the `nuclide` row:
  ONE formula item keyed with that species, not the whole equation.
- A source equation the form refuses — an atomic number not its element's
  (21.2's ¹⁴₇C for ¹⁴₇N), unbalanced — is a source defect ("Source defects
  and Source notes"): the corrected key, a `DISCLOSED_DEVIATIONS` line whose
  `sourcePrint` is the source's equation whole.

### `equation`

`textin` with `answerForm="equation"` ("Formulas and equations")

### `configuration`

`textin` with `answerForm="configuration"` ("Electron configurations and
orderings"), the stem closing "Type each subshell followed by its number of
electrons, with a space between subshells." (lint)

- Where an answer prints several in turn ("Co has 27 protons, 27 electrons,
  and 33 neutrons: 1s²…3d⁷. I has …"), one configuration per atom or ion,
  each stem saying whose before the typing sentence — "Enter the electron
  configuration of cobalt-60." — and the counts beside them as the
  `particle-counts` row says, "Enter the number of neutrons in an atom of
  iodine-131." (gate: each item is held to the element its closing names).

### `atom-and-ion-configurations`

One configuration `textin` each, keyed as printed, the stem closing "Enter
the electron configuration of the atom." / "Enter the electron configuration
of the ion." before the typing sentence — for two ions of two elements
"Enter the electron configuration of the potassium ion."

- The gate holds each item to its own configuration, by the element its
  closing names, then by "atom" or "ion" — a label with a charge is the
  ion's; two unlabelled configurations are the atom's, then the ion's, in
  the stem's order — and refuses a closing that names neither.

### `core-configuration`

A configuration `textin` keyed `[Ar]`: the core alone in brackets is a key
(lint and gate). Unbracketed, "Ar" is argon's symbol and no configuration.

### `ordering`

`textin` with `answerForm="ordering"` ("Electron configurations and
orderings"), the stem closing "Type the symbols in the order you rank them,
separated by <." (lint)

- **An ordering stem never lists its members in the key's order or its
  reverse** (6.5's "Mg, Ca, Rb, Cs" for the key Mg < Ca < Rb < Cs). The
  members are re-listed alphabetically by symbol (by element name where
  that reproduces the key), with a footer clause (lint). Where both
  alphabetical orders give the key or its reverse — a homologous series,
  the halogens (10.1: F₂, Cl₂, Br₂) — the middle member is moved to the
  front, which is neither.

### `comma-ordering`

The `ordering` row: keyed with ` < `, first to last as printed
(`H < C < N < O < F`); the gate refuses the reverse or any other order.

### `tied-ordering`

The `ordering` row, keyed as the source prints it, with the other full order
in `accept` (`accept="P < H < S < O < F"` beside `H < P < S < O < F`):
graded exactly as the key; the gate still holds `answer` to the source's
order ("Electron configurations and orderings")

### `quantum-numbers`

`textin` with `answerForm="quantum-numbers"` keyed with the source's set in
the page's print, `4 0 0 +1/2` ("Sets of quantum numbers"), the stem closing
"Type the four values in the order n, l, mₗ, mₛ, separated by spaces."
(lint)

- One item per label, each closing first with the label it asks — "Enter the
  set for the orbital of type (x) shown in the figure above." — which the
  gate holds to that label's set. The sets of SEVERAL electrons at once (6.3's selenium)
  stay a `selfcheck` ("Selfchecks").

### `subshell`

A plain `textin` keyed `2p` — no form.

- The grader folds the letter's capital, a space between the number and the
  letter, and the noun after it (`2 p`, `2P`, `the 2p subshell`,
  `2p orbitals` right; `2s`, `3p` wrong); a bare `p` is told "Give the shell
  number with the letter."

### `hybridization`

A plain `textin` keyed with the label in print, Unicode superscripts — `sp`,
`sp²`, `sp³`, `sp³d`, `sp³d²` — no `accept`, no `answerForm`, the stem
closing LAST, word for word, "Type any superscript as an ordinary number."
(lint; "Graded items", "Hybridization labels")

- The key is one WHOLE label the answer
  prints (`sp³` is no reading of "sp³d hybridized"); where the answer prints
  two labels, the one in the clause whose own words the closing names
  ("Enter the hybrid orbitals used by the terminal carbon atom." → "The
  terminal carbon atom uses sp³ hybrid orbitals, while the central carbon
  atom is sp hybridized."). A label keyed under a closing that asks a shape,
  or a shape under one that asks a hybridization, is refused (gate).

### `bond-order`

A `fillin` keyed as a decimal (`0`, `0.5`, `1`, `1.5`, `2`, `2.5`, `3`) with
`answerForm="decimal-or-fraction"`, no significant figures (a bond order is
exact)

- The field takes one number written plainly (`0.5`, `.5`, `1/2`, `0.50`
  right against `0.5`; `5/2` and `2 1/2` against `2.5`). The stem closes
  "Enter the bond order of H₂⁺." where it names several species — a lone
  formula in a stem is Unicode ("Notation"; `$\ce{…}$` is for a reaction):
  "…to have the strongest bond: H₂, H₂⁺, H₂⁻. Enter the bond order of H₂⁺."
  — and "Enter the bond order." where it names one. The key is the number
  after "bond order" of the species the closing names, never a subscript
  ("H₂ bond order = 1" keys 1, not 2; gate).

### `strongest-bond`

The bond-order fill-ins in the group's order, then ONE `multiplechoice`
whose options are the group's members in its order, written in print (`O₂`,
`O₂²⁺`, `O₂²⁻`)

### `probability`

A `fillin` keyed as the decimal that equals the source's fraction exactly
(`0.03125` for 1/32) with `answerForm="decimal-or-fraction"`, no significant
figures (a counted probability is exact), and `answerDisplay` the fraction
as the source prints it; the field reads as the `bond-order` row says.

- The stem closes "Enter the probability … as a fraction or a decimal."
  (lint: a closing that names one of the two is refused).
- The key is the fraction the ANSWER prints, never one the stem prints to
  compare with (16.2: 1/32, beside the stem's 1/8; gate).
- A fraction with no exact decimal (1/3) has no key the gate confirms: a
  `selfcheck` until a chapter that meets one settles a form.
- What the exercise asks beyond the number (a comparison, a conclusion) is
  a `selfcheck` after the fill-in, carrying the whole exercise and the
  source's answer as its model.

### `one-sentence-several-parts`

One `multiplechoice` per part, as the `closed-set` row: a part whose own
segment is only a joining word ("and") is read with the next part's ("are σ
bonds"), and an option printed in the plural ("σ bonds" for `$\sigma$ bond`)
names it.

### `values-by-atom`

One plain `textin` per atom, closing "Enter the geometry about the S
atoms."; the gate holds each item to its atom's segment. What the segment
adds after the name ("with two lone pairs") is no part of the key (`bent`)

### `yes-or-no`

The `choice-with-reason` row: a `multiplechoice`
(`yes`, `no`), then a `selfcheck` with the stem as printed and the source's
answer whole. A question whose answer prints no yes or no ("Can a molecule
with an odd number of electrons ever be diamagnetic? Explain why or why
not.") is a `selfcheck` alone.

- **A yes/no choice carries one question.** Where the source's stem asks
  two with opposite answers ("Would you expect the complex [Co(en)₃]Cl₃ to
  have any unpaired electrons? Any isomers?", Section 19.3's printed 45:
  no, then yes), the number field takes the first and stops there ("Hints",
  "a number field stops at its part's first question"), the
  `multiplechoice` restates only its own ("Would you expect the complex
  [Co(en)₃]Cl₃ to have any isomers?"), and the `selfcheck` after them
  keeps the stem whole. This fits the rule that a choice keeps every
  sentence of the stem it shares (lint): that lint pairs a choice with the
  self-check after it only where the choice's sentences are the
  self-check's, closing aside, and a choice that restates one question in
  a sentence of its own is no such pair. **A question added after the
  choice presumes nothing of its answer** — "Which isomers, if any, does
  it have?", never "Which isomers does it have?" — and stands in a
  `followup` (19.3's model; no lint can tell an added question from the
  source's "If so, …", which the choice carries whole).

### `count-per-label`

One `whole-number` `fillin` per label, each stem closing with the label it
asks: "Enter the number for the orbital of type (x)." — the gate refuses an
item whose closing names none.

### `count-beside-labels`

A `whole-number` `fillin` keyed with the count (4, 5, 15), never the 3 of
"3d" or the 5 of "5A" (gate)

### `lettered-choice`

ONE `multiplechoice` whose options are the parts, in order, keyed with the
part the answer calls THE answer ("is the best answer", "is correct") — one
of a closed set. **The choice's stem leaves out the lettered list its
options carry, and a self-check under it keeps the list**;
the footer says the two share their question and hint.

### `lone-letter`

ONE `multiplechoice` whose options are the parts, in order — one of a closed
set (a lone letter under "the most", "the least", "the largest" …). "Only
(b)", a list of letters, or a lone letter under no such lead-in stays the
`names-parts` row.

### `list-members`

One `multiplechoice` (`yes`, `no`) per member, in the stem's order, as the
`names-parts` row: "Is the following atom or ion isoelectronic with Br⁺?
Se²⁺" — the member after the question mark; yes for the members the answer
lists, no for the rest.

- Where the answer lists EVERY member, it is an ordering written with
  commas; where it names ONE (6.5's Cl, O, Ba), it is one `multiplechoice`
  whose options are the stem's list in its order.

### `formulas-with-or`

One formula `textin` keyed with the first, the others in `accept`
(`accept="He"`) — each is the module's own answer.

### `formula-and-quantity`

The element: a `multiplechoice` over the stem's list where the stem prints
one (a `multiplechoice` takes no added "Enter …" sentence), otherwise a
formula
`textin` (`O`, "Enter the element’s symbol."); then a plain `textin` for the
quantity's NAME as the module spells it out beside the symbol ("first
ionization energy (IE₁)"), the symbol in `accept` (`accept="IE1"`): "Enter
the name of the energy."

### `ions-by-charge`

One formula `textin` per ion, each closing "Enter the symbol of the ion with
a +1 charge." — the gate holds each to the ion with the charge its closing
names.

### `several-at-once`

One item per piece, each stem saying which ("Enter the molecular formula."):
the classification as a `multiplechoice` first, then a formula `textin` per
ion or per formula.

- **When only some parts have the further pieces** ("(a) covalent; (b)
  ionic, Ba²⁺, O²⁻" — the source keys nothing more for a covalent part),
  each part's further items go in a `followup` directly after its
  `multiplechoice`: in the open they stand under the ionic parts alone and
  answer the classification by being there (gate: `verify:source-keys`,
  `conditionalUnwrapped`).

### `particle-counts`

One `whole-number` `fillin` per number, each stem closing with a sentence
that names the one it asks for in the answer's own word ("Enter the number
of neutrons." — the source gate refuses a swapped pair), and a name or
formula `textin` for the element where the key prints one.

- A count the stem itself prints (the protons of an atom given by its atomic
  number) is right by the definition the item tests: it stands ("Numeric
  keys").

### `nuclide`

ONE formula `textin`, keyed in print with every number the source prints
(the gate refuses `²³Na` where the source prints ²³₁₁Na)

- A key that prints both numbers asks for both: `^23_11Na` is right, and so
  is `_11^23Na` (`₁₁²³Na`), the two being stacked in print; `23Na` is the
  right nuclide short of its atomic number (form feedback); a wrong atomic
  number is wrong. A key with the mass number alone leaves the atomic number
  free, but never wrong. A key whose atomic number is not its element's is a
  lint error.
- The stem ends "Type the mass number, then the atomic number after an
  underscore, before the symbol: ^14_6C." (or, for a mass number alone,
  "Type the mass number before the symbol, as in 14C.") — with another
  nuclide where carbon-14 is the answer (lint). Never a fill-in for a number the
  stem itself gives.
- **A particle is keyed as the book's table prints it** (the table of
  particles in Section 21.2):
  `¹₀n`, `⁰₋₁e`, `⁰₊₁e`, `⁴₂He`, `¹₁H`, under the same closing (lint); every
  writing of the particle is the key — `alpha` or `^4_2α` for ⁴₂He, `beta`,
  `β-`, `^0_-1β` for ⁰₋₁e, `beta+` for ⁰₊₁e, `^1_1p` for ¹₁H ("Nuclear
  equations"). A missing-species item closes "Enter the missing species."
  before the typing sentence (the source's answer is the whole equation;
  the item asks one species). Missing-species items (21.2's printed 13) put the part whose
  key another part's stem prints first: (b), keyed ⁴₂He, before (a), whose
  equation prints it (the "directly above" leak lint; source stems are not
  edited).
- **A charged nuclide is keyed with its charge in print** (21.1's printed
  5: the source's `Mn^{+1}` is `⁴⁵₂₅Mn⁺`) under the same closing; the
  formula form reads the charge, so it is no item of the charge row. A stem
  that prints an unknown as X keeps it in the Unicode nuclide and says what
  it stands for ("³⁴₁₄X, where X stands for the missing symbol"); the key
  is the whole nuclide (`³⁴₁₄Si`). An X the source sets as the atomic
  number is the subscript ₓ ("³⁶ₓP, where x stands for the missing atomic
  number"), keyed with the whole nuclide (`³⁶₁₅P`).

### `sorted-list`

One `multiplechoice` per member, the lead-in restated for one ("…predict
whether the following chloride is ionic or covalent: KCl."), the options the
stem's categories in its order.

### `sorted-by-sentences`

The `sorted-list` row: one `multiplechoice` per member, the question ending
with the member after a colon ("Would the following atom be expected to form
a negative ion or a positive ion in binary ionic compounds: P?"), the
options the stem's categories; then one `selfcheck` with the stem and answer
whole, last.

### `sortbins`

One `sortbins` per classification the stem asks, in the stem's order (2.5:
metal or nonmetal, then the further classification)

- The bins are the stem's categories in its order, written as the stem
  writes them; the labels the parts in source order; the question the
  lead-in VERBATIM — addressed to the parts together, its colon a period —
  then one sentence that says which sort ("Sort the elements into metals and
  nonmetals."; "Sort the elements by the further classification."). Every
  label is a part and every part a label, each in the one bin its part's
  answer names (gates: `verify:source-keys`, `verify:source-coverage`). The
  footer calls them "sort-into-bins items".
- Fewer than ten parts, or parts some of which carry further items in a
  `followup` (2.6's ionic or covalent compounds), stay one `multiplechoice`
  per part.
- The component takes 2–4 bins and 4–12 items, none grouped by bin and no
  bin more than two-thirds of them (gate); an exercise it refuses is
  reported.

### `sorted-by-letter`

The `sortbins` row (ten or more parts) or one `multiplechoice` per part: each
part's answer is the category its letter stands under.

### `names-parts`

One `multiplechoice` per part with the options `yes` and `no`, the lead-in
turned into a question about one part ("Will the following increase the
percent of ammonia…? Addition of HCl"; "Does the following nucleus lie
within the band of stability shown in the figure of the stable and
unstable nuclides above? ²¹¹Pb"). Never one
item whose options are the parts: "only" is part of the answer, and five of
eight cannot be one choice.

### `parts-by-formula`

The `names-parts` row, one `multiplechoice` (`yes`, `no`) per part ("Does the
following molecule or ion have a dipole moment? ClF₅"): yes for the parts
listed by the answer's sentence that the question repeats.

- A `selfcheck` with the answer whole comes last, its question the lead-in
  ALONE: listing the parts binds it to one part (gate).

### `role`

ONE `multiplechoice` per reaction whose options are the reaction's
reactants, the stem closing with the one role it asks in the answer's own
words ("Which reactant is the oxidizing agent?"). One item, not one per
role: with two reactants the second role is the first one's remainder. A
second item where a second role is chosen among the products (14.1's
conjugate base). Not a formula `textin`: the stem prints both candidates.
The options carry a state symbol only where the source's answer prints it,
and a chapter's role items close with one question.

- **Where the source prints a role's answer as an ion inside a reactant**
  ("P³⁻ is oxidized, O₂ is reduced" for K₃P + O₂), the item asks the role
  whose answer the source prints as a reactant's own formula ("Which
  reactant is reduced?"), so the key is the source's word.

### `marked-atoms`

One `textin` per distinct value, the atom named in WORDS by a closing
sentence ("Enter the molecular structure around the carbon atom of the CH₃
group.", "…around each of the other two carbon atoms.", "…around the central
carbon atom."), no self-check after them: a field cannot show a mark, and
words need none.

- In the BODY, where a set holds three items at most, an answer of more
  values than that stays a `selfcheck` (7.6’s alanine: ten values).

### `charge`

`fillin` with `answerForm="whole-number charge"`, keyed as a signed number
(`4`, `-3`), `answerDisplay` as the book prints a charge (`$4+$`, `$3-$`),
the stem closing word for word "Enter the charge with its number first and
then its sign, as 1+ or 1−.", or another pair, one positive and one negative,
where 1+ or 1− is a key of the page (lint)

- The token and the closing each require the other, and the sign-first
  closing ("…as a signed number, the sign first, …") is refused under it
  (lint). The field takes `4+`, `3-`, `3−` as right; `+4`
  is `form`, told it is an oxidation number's writing; a bare `4` is `form`,
  told to add the sign after the number; the other sign in either order is
  incorrect, told the size is right ("Measured quantities"). The example
  pair is no key of the page. Where the stem prints several ions, its
  "anion" or "cation" says which the item asks (7.1: "P³⁻" keys `-3`). An
  oxidation state and a formal charge are not charges of ions and stay sign
  first (the `oxidation-state` and `formal-charge` rows).

### `oxidation-state`

One `fillin` `whole-number` per element, keyed as a signed number (`5`,
`-2`), `answerDisplay` signed (`$+5$`, `$-2$`, `$0$`), the stem closing word for
word "Enter the oxidation state of P as a signed number, the sign first, as
+2 or −1." — the element's SYMBOL, one the stem prints (a lone formula in a
stem is Unicode, "Notation"), and an example pair that is no key of the page:
where +2 or −1 is a key of a whole-number fill-in there, the pair changes
and nothing else does (18.11, whose ICl₃ item keys −1, closes "as +2 or
−2."; lint; "oxidation number" is the same closing)

- **The example pair of a signed closing is the author's to choose** — one
  positive number and one negative, "as +3 or −3." — **and neither is a key
  of a whole-number fill-in on the page** (lint, every signed closing: the
  formal-charge default "+2 or −2" beside an oxidation state keyed −2 prints
  that key).

### `formal-charge`

The `oxidation-state` row: one `fillin` `whole-number` per element, keyed as a
signed number, `answerDisplay` signed, the stem closing
word for word "Enter the formal charge of Cl as a signed number, the sign
first, as +2 or −2." — the element's SYMBOL, one the stem prints in a
formula or names ("the carbon monoxide molecule"; lint), and the example pair
chosen as the `oxidation-state` row says

- A figure the answer adds after the numbers is required by no gate; a
  `selfcheck` that shows it carries the numbers whole, after the fill-ins.

### `oxidation-states-and-formal-charges`

The `oxidation-state` and `formal-charge` rows, one `fillin` per whole
number asked, each closing with its own row's sentence: the gate holds each
item to its own list, so O's −1 under its oxidation state is refused, and so
is a symbol its list gives no whole number for (S −1⅓)

### `several-equations`

One equation `textin` per equation, in the source's order, each stem closing
with the sentence that says which: "Enter the complete ionic equation.",
"Enter the net ionic equation.", "Enter the equation for the reaction of
magnesium." Two of them may share one key (4.1: a reaction with no spectator
ion); both stand, and the footer does NOT say so — it would hand over the
second key. **Equations the stem does not ask for are not items**: where
the answer prints equations as its working and the stem asks for a
prediction and a value (17.3's second Check Your Learning), the value and
the verdict are graded and the equations are the checks of the
`selfcheck` that closes the unit.

### `reaction-type`

A `multiplechoice` whose options are the types the section's own objective
names, in its order, then a `selfcheck` with the source's answer whole; the
footer says where the options come from. **A mode of decay is the same
item, its options the modes the section names, in the section's order, a
mode left out where the section says it cannot be told from another of
them** (21.3: electron capture, beside positron emission); an answer that
is the mode alone takes no `selfcheck`.

### `name-or-level-per-part`

One `multiplechoice` per part, the SAME options on every part: the
exercise's OWN answer set, written as that exercise's key writes it — so two
exercises may spell one force two ways — the forces in
the order the book introduces them (dispersion, dipole-dipole, hydrogen
bonding, ion-dipole); the footer says where the options come from.

- Where each part's answer carries a reason in parentheses, ALL the choices
  come first and then one `selfcheck` per part in part order, each with its
  part's stem and hint word for word and its part's source answer whole —
  the form of 4.2's type-of-reaction exercise; a self-check directly under
  its own choice prints the next part's key where two parts share one
  (lint), and one self-check for the whole answer must rename the parts.

### `open-equation`

`selfcheck`, the source's equation the model answer: an equation `textin`
takes one reaction. **The test is made part by part**: under a lead-in that
says "there may be more than one correct answer", a part is open when its
source answer prints more than one equation or when the page's own body
gives its reactants more than one product (18.8: P₄ with F₂, Cl₂, and O₂,
beside "trihalides, PX₃, and pentahalides, PX₅"); the other parts are
`equation` items. A part whose source answer prints every equation keeps
them all as the model answer; a part whose source answer is one of the
several takes the Sample-answer form ("Selfchecks"). A proton transfer is not this row where a closing can
name its form ("Show by suitable net ionic equations that NH₄⁺ can act as a
Brønsted-Lowry acid": `equation`, with its `accept`).

### `amounts-per-part`

One `fillin` per amount the part ASKS for — an intermediate amount the
answer also prints is not asked — each stem closing "Enter the number of
moles of Cl₂." or "Enter the mass of Cl₂ in grams.", the substance named by
the FORMULA the answer prints (the gate holds each item to its number by
that formula)

### `several-quantities`

One `fillin` per quantity, each stem saying which.

### `sentence-with-symbols`

A formula `textin` per symbol, each stem closing with a sentence that says
whose ("Enter the symbol of the ion that carbon forms."), then ONE
`selfcheck` with the source's stem and its answer whole — last, so its
reveal does not hand over the keys. The gate reads a formula the answer
introduces with a colon.

### `explanation`

`selfcheck` with the source solution as the model answer and a rubric.

### `rate-chain`

ONE `multiplechoice` of four whole chains, each option one math span in the
source's term order (`\frac`, a concentration `\Delta[\ce{…}]`), the key the
source's chain — a chain cannot be typed in a field, and a graded choice is
preferred to a self-check.

- The three distractors are always the same three confusions — the
  coefficients used as multipliers instead of reciprocals, the reactants'
  minus signs left out (every term positive), no coefficients with the signs
  right. Never the key with every sign exchanged: that chain is the key
  times −1 and is true wherever no "rate =" leads it (the gate refuses it).
- The stem keeps the source's "Write the equation …" and closes "Which
  equation relates them?" ("Which equations relate them?" where the source's
  stem says "equations"). The footer says the item has "the source's chain
  and three author-written chains" and never names the three confusions,
  which would pick out the key. The gate holds the key to the source's chain
  term for term, and a distractor keyed fails whatever is disclosed (gate:
  `verify-source-keys`).

### `rate-law`

A `textin` with `answerForm="rate-law"` ("Rate laws") for the law, the rate
constant as a `fillin`, and each order as a `whole-number` `fillin`, in the
source's order of asking.

- **An order's closing is one of three sentences** (lint): "Enter the order
  with respect to NO." — the species as the source's ANSWER names it (gate:
  `verify:source-keys`) — "Enter the overall order of the reaction as a
  number.", or "Enter the order of the reaction as a number." (one
  reactant, or an order found from a plot).
- **The rate constant's closing names the base units, never the unit of
  k**, which gives away the overall order: "Enter the value of the rate
  constant for concentrations in mol/L and time in hours."; its
  `answerDisplay` shows the unit of k. Where the stem states the order, the
  closing names the unit. A hint for a constant found from a table says, on
  every such item, that any one trial gives it.
- **The unit is asked only where the source asks it** ("with appropriate
  units"): a `multiplechoice` (the `compound-unit` row's) directly BEFORE
  the k `fillin`, whose display prints the unit, its options the cells of
  the table "Rate Constant Units for Common Reaction Orders" in its order.
- A source answer that is a derivation ends with ONE `selfcheck` carrying it
  whole, last.
- **An order found from a plot** is asked FIRST — the order `fillin`, or
  the yes/no `multiplechoice` where the stem asks one — then a `selfcheck`
  with the source's plot (`drawing-and-words`) and its rate constant, which
  a hand-drawn line does not fix (`graph-reading`).

### `mass-action`

ONE `textin` with `answerForm="mass-action"` ("Mass-action expressions"),
keyed with the source's expression and its left side.

- The stem keeps the source's question and closes with a sentence naming
  the symbols the expression is written in, where the question names none
  (the form section's example) — "Write it as Kc." where the question
  already asks for the expression. The footer says the sentence was added.
- A derivation the source prints before the expression is not asked; the
  hint names the step that gives it.

### `change-in-x`

The row is a Markdown table above the part's items: the species as column
heads in `$\ce{…}$`, then a "Change" row with each given entry in math
(`$+x$`) and each blank as `___` (a pure solid keeps its column, its cell
empty). Then one plain `fillin` per blank, keyed with that blank's change
(`answer="-2x"`, `answer="\frac{4}{3}x"`), no `answerForm`. The stem is the lead-in and the
reaction, then the given entry in words with the sign the source prints,
then the closing: "Complete the following partial ICE table.
$\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$. The change for O₂ is $+x$. Enter the
change for SO₃ in terms of $x$." (gates: each item is held to its own
blank and its stated entry; every blank is required). An answer with two right rows and nothing given is
the table, then one `selfcheck` whose stem is the lead-in and the reaction.

### `graph-reading`

A `fillin` with `answerForm="reading:<division>"` ("Graph readings"), the
figure named in the stem, the stem closing "Enter the volume you read from
the graph, in milliliters.", and the source's answer as the `answerDisplay`
(`$\text{about }18\ \text{mL}$`; for a corrected key, "Graph readings")

- Where one part of the same question is calculated (9.2's syringe: "(c)
  17.7 mL"), that part is a measured `fillin` placed FIRST, so the readings'
  answers do not give it. A value that needs a construction drawn by hand —
  a tangent's slope, a rate "estimated from a graph" of data the learner
  plots — stays a `selfcheck`: two careful drawings differ by more than any
  scale's reading.

### `quantities-in-one-sentence`

One `fillin` per quantity, each repeating the source's stem whole and
closing with the one it asks for ("Enter the pressure in kilopascals.")

### `drawing`

`selfcheck` with the figure in the model answer ("Figures")

- **A Lewis-structure hint that walks the electron count for an ion says
  how the charge counts**: "Count the valence electrons, adding one for
  each unit of negative charge", with "and removing one for each unit of
  positive charge" where a part of its exercise is a cation, then the next
  step ("then join the atoms as the formula groups them and place the
  remaining electrons as lone pairs."). A hint that sends the learner to
  the section's procedure for writing Lewis structures leaves the charge
  to that procedure.
- An ion's drawing has a rubric clause for its brackets and charge, worded
  from the model answer's own sentence (18.7's five ions: "square brackets" and the
  charge outside them).
- **A drawing's rubric clauses state relationships, never positions on the
  page**: "the two chloride ligands are adjacent", not "at the top and
  right" — a right drawing turned another way meets every relationship and
  no position (Section 19.2's cis and trans isomers). The sentence under
  the drawing is written in those terms, so each clause is a run of it.

### `labelled-drawing`

The `drawing` row: the label is no word of the answer, and the model answer
need not print it.

### `drawing-and-words`

The `drawing` row, the source's words carried whole beside the figure ("Eight
electrons:", the figure, then the SOURCE's sentence about it)

- An added describing sentence is written only where the drawing holds
  something the source's words do not describe (8.1's N₂ answer: the words
  speak of orbitals, the drawing is a Lewis structure); where the source's
  words already say what the drawing shows, nothing is added. A part
  answered in words only ("no electrons Be²⁺") is a `selfcheck` whose model
  answer is those words ("No electrons: Be²⁺.").

### `drawings-and-choice`

(a)'s drawing `selfcheck`, then ONE `multiplechoice` over the parts
("…Indicate which has the strongest carbon-oxygen bond: CO₂ or CO?"), then
(b)'s drawing `selfcheck` carrying the source's sentence whole. Not a
separate last sentence `selfcheck`: under the choice's question it binds to
(a) and lacks (a)'s drawing.

### `geometry`

One plain `textin` keyed with the source's word, closing with the stem's own
noun: "Enter the molecular geometry.", "Enter the shape.", "Enter the
geometry about the P atoms."

- An angle or a count of lone pairs printed after the name is no part of the
  key (`bent`), and the grader takes either typed after the name — "bent
  (109°)", "bent, with two lone pairs", "bent with 2 lone pairs" — while a
  different name stays wrong. The noun the stem's closing asks for may be
  typed after the name ("tetrahedral geometry", "linear molecular structure"),
  and the noun of the other geometry may not; two of the item's own names
  typed as a pair ("bent/angular") are right.
- **Where a drawing `selfcheck` closes each part of an exercise whose parts
  key the same words** (8.2's printed 15: "Each S has a bent (109°)
  geometry, sp³", then "Bent (120°), sp²"), the fields of every part come
  first and the drawings after them, in part order: a part's reveal directly
  above the next part's field prints its key (lint, the "directly above"
  leak).

**A geometry name's `accept` members are the forms the book prints, and
the shape's other form**: a key that is the adjective takes the solid's noun
and a key that is the noun takes the adjective — `tetrahedron` beside
`tetrahedral`, `octahedron` beside `octahedral`, `trigonal pyramid`,
`trigonal bipyramid`, `square pyramid` beside theirs, `t-shape` (written
lower-case) beside `T-shaped` — and `seesaw` takes its open form, `see saw`
(lint `geometry-accept-set`: the pair is required on every page and every
check, on any plain `textin` keyed with a paired name).

- **Members too, though not required**: `sawhorse` and its open form
  `saw horse`, and `seesaw shaped`, beside `seesaw`; `angular` and `v-shaped`
  beside `bent`, which Sections 7.6 and 8.2 print and Section 20.4's module
  does not; the module's figure label that joins two of the names (`bent or
  angular`, `sawhorse or seesaw`); and a second name the answer's own image
  prints beside the key (20.4: `nonlinear`).
- **Never members**: a name with "geometry" or "structure" after it, and a
  plural (the same lint); the hyphen (`see-saw`), capitals, and an angle typed
  after the name ("bent (109°)"), which the grader already folds.
- Where the source's answer prints the noun, the noun is the key.

### `two-geometries`

Two plain `textin`s, the geometry first (lint), closing "Enter the
electron-pair geometry." and "Enter the molecular structure."; the gate
holds each to its own value.

What may follow a name, and its `accept` members: the `geometry` row.

### `bold-marked-part`

One `selfcheck` whose model answer is the source's answer with its bold and
nothing added; the rubric clauses are its own runs ("**C**H₃CCH
tetrahedral")

## Graded items

**Keyed only: a graded item needs a source key.** The graded pool is the
keyed end-of-section exercises and the Check Your Learning items; an
unkeyed exercise is not given an author-derived key.

### Formulas and equations: `answerForm="formula"`, `answerForm="equation"`

A `textin` that declares one of these forms is read by
`assets/js/lib/text/check-chem.mjs` — capitals, subscripts, grouping,
charge, hydrate, coefficients — where a plain `textin` reads words:

```
{{</* textin
  question="Write the formula of the following ionic compound: manganese(II) phosphate."
  answer="Mn₃(PO₄)₂"
  answerForm="formula"
  hint="Find the charge of each ion, then the smallest numbers of each that cancel."
*/>}}

{{</* textin
  question="Balance the following equation: Na(*s*) + H₂O(*l*) ⟶ NaOH(*aq*) + H₂(*g*)."
  answer="2Na(s) + 2H₂O(l) ⟶ 2NaOH(aq) + H₂(g)"
  answerForm="equation"
  hint="Balance the element that appears in the fewest substances first."
*/>}}
```

**The field carries its own typing guide, so no stem spends a sentence on
it** but the four closings after this list, and it shows what it has read in
the book's print as the learner types ("Read as: SO₄²⁻"). The guide's examples
are no item's key (test). What the guide says, by what is keyed:

- a formula: "Type subscripts as plain numbers and a charge after ^:
  Ca3(PO4)2, TeO3^2-.";
- a formula that holds a complex's square brackets: "Type subscripts as plain
  numbers, a complex in square brackets, and its charge after ^: Na3[CrF6],
  [Ni(H2O)6]^2+." (Section 19.2), and one printed with a ligand's abbreviation
  "Type subscripts as plain numbers, a complex in square brackets with a
  ligand’s abbreviation as printed, and its charge after ^: [Ni(en)3]^2+.";
- a nuclide or a particle: the line its stem's closing agrees with (test) —
  "Type the mass number after ^ and the atomic number after _, before the
  symbol: ^14_6C." where it prints both numbers, "Type the mass number before
  the symbol: 14C." where it prints the mass number alone, and with a charge
  "…, and the charge after ^ following the symbol: ^24_12Mg^2+." / "Type the
  mass number before the symbol and the charge after ^ following the symbol:
  24Mg^2+." — shown only where the stem does not already say it: under the
  closing of the `nuclide` row the field has no guide, or "Type the charge
  after ^ following the symbol: 24Mg^2+." where the key carries a charge;
- an equation: the arrow, an example with charges and states, and "The state
  symbols (s), (l), (g), and (aq) are optional."

**Two shapes take a typing sentence the guide does not replace**: a
nuclide or particle, whose closing the `nuclide` row gives and the
nuclide line of the guide repeats; and a hydrate — an item keyed
with a hydrate's formula closes "Type the dot as a period, as in
Na2CO3.10H2O." (lint), the example a hydrate the page's body prints whose
formula holds no key of the page (2.7: CuSO4.5H2O held the key of the item
that asks copper(II) sulfate's formula). **An equation key with a
fractional coefficient closes "Type a fraction as 1/2."** and **a
half-reaction item closes "Type an electron as e-."** (lint).

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `Mn3(PO4)2`, `Mn_3(PO_4)_2`, `Mn₃(PO₄)₂` | `Mn₃(PO₄)₂` | correct | |
| `Mn3P2O8`, `ClNa` for `NaCl` | | form | "That has the right atoms — now write the formula in its usual order and grouping." |
| `nacl`, `NACL` | `NaCl` | form | "Those are the right letters — now fix the capitals…" |
| `Co` | `CO` | incorrect | |
| `SO4^2-`, `SO42-`, `SO4-2`, `SO₄²⁻` | `SO₄²⁻` | correct | |
| `Al13+`, `C14-`, `Na11+` — a "1" written before the charge's digit | `Al³⁺`, `C⁴⁻`, `Na⁺` | incorrect | A count of 1 is never written, so `13+` is not read as a subscript 1 and 3+: it is the group-number charge Section 2.6 warns against |
| `SO4`, `Se`, `NH4` — the right atoms, no charge | `SO₄²⁻`, `Se²⁻`, `NH₄⁺` | incorrect | "An ion’s symbol ends with its charge: type it after the symbol, as in Ca2+ or Cl-." — the example pair is never the key and shares no element with it: against Ca²⁺ or Cl⁻ the pair is Mg2+ or F- A wrong charge, or other atoms, gets no message |
| `O2`, `O^2`, `Al3`, `SO42` — the key's atoms and its charge's size, no sign | `O²⁻`, `Al³⁺`, `SO₄²⁻` | incorrect | "A charge carries its sign: type + or - after its number." (it names no sign; `O2` against `O₂` stays right) |
| `3-`, `-3`, `+2` — a charge with no symbol | `P³⁻`, `Mg²⁺` | incorrect | "That is a charge on its own. An ion’s symbol is the element’s symbol with the charge after it." (no element, no number) |
| `C2H2`, `Na2Cl2` — every count a whole-number multiple of the key's | `CH`, `NaCl` | incorrect | "That has the right elements in the right ratio, with every count multiplied up. Write the formula with the smallest whole numbers of atoms in that ratio." Said only against a key of two or more elements that is itself the simplest ratio — never of Li₂O₂ or Hg₂Cl₂ — and it does not say "empirical": the reader does not know which formula the item asks |
| `Cs+` — the right element, no mass number | `¹³³Cs⁺` | incorrect | "A symbol for one isotope carries its mass number: type it before the symbol, as in 14C." |
| `Na` — the same, against a key that prints both numbers | `²³₁₁Na` | incorrect | "A symbol for one isotope carries its mass number and its atomic number: type the mass number after ^ and the atomic number after _, before the symbol, as in ^14_6C." — the example a nuclide of none of the key's elements (^9_4Be against a carbon key) |
| `2311Na`, `11`, `sodium-23` — numbers run together (a mass number no isotope has), a number alone, a name | `²³₁₁Na` | incorrect | "That does not read as a nuclide. Type the mass number after ^ and the atomic number after _, before the symbol, as in ^14_6C." Only against a key that prints both numbers; incorrect, as an unreadable formula is |
| `FeCl3.2H2O`, `FeCl3*2H2O`, `FeCl₃·2H₂O` | `FeCl₃·2H₂O` | correct | |
| `2Na + 2H2O -> 2NaOH + H2`, the species in any order within a side, with or without state symbols, `=` or `→` for the arrow | the equation above | correct | |
| `2Na(s) + 2H2O(g) -> 2NaOH(aq) + H2(g)` — a state typed that is not the key's | the equation above | form | "The substances and coefficients are right. A state symbol you typed differs from the answer’s: check each one, or leave them out — state symbols are optional." |
| `4Na + 4H2O -> 4NaOH + 2H2` | | form | "That is balanced — now write it with the smallest whole-number coefficients." |
| `Na + H2O -> NaOH + H2` | | incorrect | "Those are the right substances, but the equation is not balanced…" |
| `2Na + 2H2O <=> 2NaOH + H2`, or `⇌` typed | the equation above | form | "Those are the right substances and coefficients — now write the equation with a single arrow (->), as the answer does." The arrow is part of the equation: a `⇌` key answered with `->` or `=` is told "…now write the equation with the equilibrium arrow (<=>): this reaction does not go to completion." |
| `P4 + 5O2 -> 2P2O5` | `P₄(s) + 5O₂(g) ⟶ P₄O₁₀(s)` | form | "That balances, but one formula is an empirical formula — the simplest ratio of its atoms. Write that substance’s molecular formula, a whole-number multiple of it." Only for a response that balances and has the key's species, side for side, with one or more divided through by a whole number; it names no substance |
| `4P + 5O2 -> P4O10` | the same key | form | "That balances, but one element is written as separate atoms. Write it as the molecule it exists as." |
| `Cu -> Cu2+ + 2e` | `Cu(s) ⟶ Cu²⁺(aq) + 2e⁻` | incorrect | "An electron carries its charge: type it as e-, as in 2e-." |
| `Cu -> Cu2+` | the same half-reaction | incorrect | "Those are the right substances, but a half-reaction also shows the electrons transferred: add e- to the side that balances the charge." |
| `8H+ + MnO4- + 5e- -> Mn2+ + 4H2O` | the half-reaction | correct | |
| `6H2O -> O2 + 4H3O+ + 4e-`, `2H2O -> O2 + 4H+ + 4e-` | `2H₂O(l) ⟶ O₂(g) + 4H⁺(aq) + 4e⁻` | correct | H₃O⁺ is read as H⁺ + H₂O and water on both sides cancels, either way round |
| `2IO3- + 12H+ + 10e- -> I2 + 6H2O` | `6H₂O(l) + 2IO₃⁻(aq) + 10e⁻ ⟶ I₂(s) + 12OH⁻(aq)`, and an acid key answered with OH⁻ | form | "That is balanced, but it is written with H⁺ (or H₃O⁺) where the answer has OH⁻. Write it with OH⁻ and no H⁺." — against a key with H⁺, "…with OH⁻ where the answer has H⁺ (or H₃O⁺). Write it with H⁺ (or H₃O⁺) and no OH⁻." It names no solution: a proton-transfer item has none. Only for a balanced response that becomes the key by H⁺ + OH⁻ ⟶ H₂O, where one equation holds OH⁻ and the other H⁺ in its place |
| `Pb2+ + SO4^2- -> PbSO4` | the complete ionic equation | incorrect | No message: only water cancels, so spectator ions stay |
| `Zn + 2H+ -> Zn2+ + H2`, `Zn + 2H+ + 2Br- -> Zn2+ + 2Br- + H2`, `Zn + 2HBr -> Zn2+ + 2Br- + H2` — a molecular key written with ions: net ionic, complete ionic, or one compound whole and another as its ions | `Zn(s) + 2HBr(aq) ⟶ ZnBr₂(aq) + H₂(g)` | form | "That is balanced, but it is written with ions where the answer has whole compounds. Write the molecular equation: each compound as its formula, not as its ions." Every ionic writing is derived from the key, so only the key's own ions qualify, and what is written as ions follows the key's STATE: an `(aq)` strong acid (4.2's six), strong base, or salt, and a solid reactant 4.2's solubility guidelines call soluble; a weak acid, an oxide, and every other (s), (l), or (g) species stay whole, and a species with no state symbol is not decided. States stay optional and H₃O⁺ is H⁺. A key that holds an ion has no ionic writing (the row above), and a salt the grader's ion lists do not split gets no message |
| `Zn + 2H+ + 2Cl- -> Zn2+ + 2Cl- + H2`, `Zn + 2HCl -> ZnCl2 + H2`, `2Zn + 4H+ -> 2Zn2+ + 2H2` — another acid's spectator, another acid, the net ionic equation doubled | the same key | incorrect | No message: none is an ionic writing of this key. A weak acid written as H⁺ (`ZnCO3 + 2H+ -> Zn2+ + CO2 + H2O` for acetic acid) is the same |
| `Ag(NH3)2+`, `[Ag(NH3)2]+` | `[Ag(NH₃)₂]⁺` in an equation | correct | In an equation a group taken once is only grouping; a formula item gives `Ag(NH3)2+` the bracket message ("That has the right atoms — now put the complex in square brackets: the metal and its ligands inside, its charge or other ions outside."), not the "usual order and grouping" one |
| `KAg(CN)2`, `Zn(OH)4^2-` | `K[Ag(CN)₂]`, `[Zn(OH)₄]²⁻` | form | "That has the right atoms — now put the complex in square brackets: the metal and its ligands inside, its charge or other ions outside." |
| `Tc(2+)`, `57Co(3+)`, `127I(-)` | `Tc²⁺`, `⁵⁷Co³⁺`, `¹²⁷I⁻` | correct | A charge in parentheses after the symbol is the charge |
| `CH3CH2CH=CHCH3`, `HOO-`, `H2NNH2` | `C₅H₁₀`, `HO₂⁻`, `H₄N₂` | form | "That has the right atoms — now write each element’s symbol once, followed by the number of its atoms." Only against a key that names each element once; a structure of other atoms is incorrect, with no message |
| `3Cd(s)+2Al^3+(aq)->3Cd^2+(aq)+2Al(s)` | the key with spaces | correct | Spaces around plus signs are free, with state symbols or without |
| `[Zn(OH)4^2-]` | `[Zn(OH)₄]²⁻` | form | "That is the right complex — now write its charge after the closing square bracket, outside it." A charge inside that is not the key's (`[Zn(OH)4^3-]`): incorrect, "A complex’s charge goes after its closing square bracket, outside it." |
| `[Co(H2O)6]^2+` | `[Co(H₂O)₆]Cl₂` | form | "That is the complex ion alone. The answer is the whole compound: add the ions outside the square brackets that balance its charge." Only with the charge the counter-ions give it; another complex or charge is incorrect |
| `[Co(en)3]^3+`, `[Pt(en)2Cl2]Cl2` | `[Co(en)₃]³⁺`, `[Pt(en)₂Cl₂]Cl₂` | correct | A ligand's abbreviation — en, ox, EDTA (either case) — is read inside a complex's square brackets as one unit with its ligand's atoms, and matched as printed |
| `[Co(C2H8N2)3]^3+` | `[Co(en)₃]³⁺` | form | "That has the right atoms — now write the ligand by its abbreviation, as the question prints it." The capitals wrong (`[Co(En)3]^3+`): "Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter, and a ligand’s abbreviation is typed as the question prints it." The brackets left out (`Co(en)3^3+`): the bracket sentence given for `KAg(CN)2` |
| `[Cr(NH3)6][Co(CN)6]`, `[Co(NH3)5Cl]Br` | `[Co(NH₃)₆][Cr(CN)₆]`, `[Co(NH₃)₅Br]Cl` | incorrect | A coordination or ionization isomer is another compound. Ligands reordered inside a bracket (`[PtCl2(NH3)2]` for `[Pt(NH₃)₂Cl₂]`), or the ions in another order, keep the "usual order and grouping" sentence |
| `4C + 5H2 + 1/2O2 -> C2H5OC2H5`, `4C + 5H2 + 0.5O2 -> C2H5OC2H5`, `2Na + C + 3/2O2 -> Na2CO3`, `2Na + C + 1.5O2 -> Na2CO3` | `4C(s, graphite) + 5H₂(g) + ½O₂(g) ⟶ C₂H₅OC₂H₅(l)`, `2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)` | correct | A fraction is read typed as 1/2, ½, 0.5, 3/2, 1.5, or 1½, and "Read as:" prints it as the key does |
| `8C + 10H2 + O2 -> 2C2H5OC2H5`, `4Na + 2C + 3O2 -> 2Na2CO3` | the same keys | form | "That balances, but the question asks for the equation written for one mole, so a coefficient may be a fraction. Type a fraction as 1/2." A key with a fractional coefficient is graded at its own scale; the message names no substance and never says "smallest whole-number coefficients" |
| `2Na(s) + C(s) + 3/2O2(g) -> Na2CO3(s)` | `2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)` | correct | `(s, graphite)` is a state: `(s)` typed for it is right, since a response with no states at all is right; an allotrope typed is compared |
| `2Na(s) + C(s, diamond) + 3/2O2(g) -> Na2CO3(s)` | the same key | form | the state-symbol sentence above |
| `(3/2)O2`, `1 1/2 O2`, `C(graphite)`, `Fe^(3+)`, `NO3^(-)`, `=>` or `==>` for the arrow | the keys above; `Fe(NO₃)₃(s) ⟶ Fe³⁺(aq) + 3NO₃⁻(aq)` | correct | A fraction in parentheses, a mixed number with a space, an allotrope named alone (read as `(s, graphite)`; `C(diamond)` gets the state sentence), a charge in parentheses after the caret, and the arrows `=>`, `==>` are read |
| `4C + 5H2 + 1/2O2 -> (C2H5)2O`, `… -> CH3CH2OCH2CH3` | `4C(s, graphite) + 5H₂(g) + ½O₂(g) ⟶ C₂H₅OC₂H₅(l)` | form | "Those are the same atoms as the answer’s, arranged or ordered differently: write each formula as this book prints it." Every species has the key's atoms and coefficient, one written as another formula — an isomer too (`C4H9OH`), so the sentence claims nothing about the compound; the arrow and every typed state must also be the key's, or the response is plainly incorrect; it names no substance. The same for an ion or acid written in another atom order than the stem prints (`5OCN-` or `5NCO-` for 5CNO⁻, `2HOBr` for 2HBrO, Section 4.2), with H⁺ and H₃O⁺ read as one ion first. An equation's `accept` holds no formula the bullet "A second formula for one substance" (below) does not give, so the book's is the one asked for |
| `H+ -> H+`, `H3O+ -> H3O+`, `H3O+ -> H2O + H+` | `H₂O(l) + H⁺(aq) ⟶ H₃O⁺(aq)` | incorrect | A key that is itself the exchange of H⁺ and H₃O⁺ is compared as typed, H₃O⁺ and H⁺ two species and no water cancelled; the same species on both sides is never right |
| `NH3 + H+ <=> NH4+`, `NH3 + H2O -> NH4+ + OH-`, `NH3 + H3O+ -> NH4+ + H2O` | `NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)` with its `accept` (below) | correct | Each `accept` member is graded as a key is; `NH3 + HCl -> NH4+ + Cl-` stays incorrect |

Rules for the key and the stem:

- **The key is written in the book's print**, in Unicode, as every formula
  in prose is ("Notation"): `Mn₃(PO₄)₂`, `SO₄²⁻`, `FeCl₃·2H₂O`, `¹⁴C`,
  `2Na(s) + 2H₂O(l) ⟶ 2NaOH(aq) + H₂(g)`. A charge is a superscript, so the
  key reads one way (lint).
- **An equation key balances, in atoms and in charge, in lowest terms**
  (lint); a key with a fractional coefficient — a formation equation,
  written for one mole of its product (5.3) — is admitted, and must still
  balance. A source equation printed as a whole multiple of its lowest
  terms (a half-reaction doubled to match its overall equation) is keyed
  in lowest terms with a footer clause, no deviation, and no item Source
  note (gate: `verify:source-keys` confirms it). **Its fraction is written one way** (lint): the vulgar-fraction
  glyph where Unicode has one, `½`, `¼`, `¾`; otherwise its digits around
  the fraction slash U+2044, `3⁄2` — never a slash, a decimal, a mixed
  number, or `1⁄2` for `½`. A state with its allotrope is printed as the
  source prints it, `C(s, graphite)`. A source key that fails is a
  suspected source defect ("Source defects and Source notes"): chapter 4's
  "MgC1₂", a digit for the letter. The author reports it, and the page
  keys the parent's corrected formula or equation with the "the answer
  graded …" Source note.
- **An equation key printed with ⇌ whose reactants hold a strong acid or
  the hydroxide ion lists its one-way writing in `accept`** (lint): the
  feedback for a one-way arrow on a ⇌ key, "this reaction does not go to
  completion", is false of a proton transfer from HBr or to OH⁻. The strong
  acids are the six of 14.3's table; a solid hydroxide that dissolves is an
  equilibrium and takes no second arrow.
- **An equation key keeps the source's state symbols**; a response may
  leave them out, and a state the learner types is compared. No stem adds
  a sentence about states: the field's guide and its feedback say it.
  **A second writing goes in `accept`, states included**: an `accept` member is the key's own
  reaction, with the same substances, charges, and coefficients, and may
  differ in its arrow, in how a substance is written, and in its states.
  Use it where the source's state is one of several that are true: the
  stem gives none (4.2's LiOH with CO₂, whose water may be a gas or a
  liquid), or the page's own table or display contradicts the source's
  (4.2's calcium with water keys Ca(OH)₂(aq), the source's, and accepts
  (s)). Each member is checked against the chemistry before it is listed,
  and a Source note says only that the answer also takes another state.
  **One exception**: where a sentence of the page's body calls the substance a
  solid, a liquid, or a gas and the source writes another of the three, no
  key, `accept` member, display, or rubric clause carries that species' state
  symbol; a model answer drops it or names the flaw in a sentence (lint
  `contradicted-state-symbol`).
  A key that carries no state for one species (18.6's Ca(OH)₂ with CO₂)
  still stands: it grades every state typed there correct. A stem that
  prints the states itself keeps them (4.1's HI(*s*)), with a Source note.
- **An equation key keeps the hydrogen ion the source prints, H⁺ or
  H₃O⁺**: the grader takes both notations for one answer, so the key is not
  rewritten into the other.
- **An equation key is one equation and nothing else**: a source answer
  that prints two ("(complete) … (net)", "step 1 … step 2"), a second arrow
  ("⟶ NH₄NO₃(s) (after drying)"), or a note (", (a solution of H₂SO₄)")
  becomes one item per equation, the note cut from the key.
- **A second formula for one substance is accepted where the module, the
  page, or the item's own stem prints it**: in a formula's `accept`, typed
  plainly (`CH3COOH|HC2H3O2` beside `CH₃CO₂H`), and in an equation's
  `accept` as the key rewritten with it, one member for each such writing
  (`B(OH)₃` for `H₃BO₃`, 15.2 — the acid CH₃CO₂H beside CH₃COOH, and its
  salt written whole, Zn(CH₃CO₂)₂ beside the source's Zn(CH₃COO)₂, 18.9,
  are each one species and take no member: "Condensed structural
  formulas"). A
  formula printed nowhere there is not a member.
- **An equation's `accept`** holds only the key's own reaction written the
  other way, in the book's print, `|` between members (lint): the key under
  its other arrow, where either arrow is right, and, for a proton taken
  from H⁺ (`NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)`), the water form
  (`NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)`; for water itself
  `2H₂O(l) ⟶ H₃O⁺(aq) + OH⁻(aq)`). A proton given up needs none:
  `HA + H₂O ⟶ H₃O⁺ + A⁻` reads as the H⁺ form. Another partner
  is not accepted (OH⁻ taking the proton, a named acid giving it), so the
  stem's closing names the form: "Enter the equation in which NH₄⁺ gives up
  H⁺, written with H⁺ as a product.", "Enter the equation for the reaction
  of NH₃ with H⁺." — "with one H⁺" where the species can take two (14.1).
  A second formula for a substance is the bullet above's.
- **A redox equation whose acid can be written as its molecule or as its ions closes with the form to enter**, in the example's own writing: "Enter the equation in the form of the example’s, with HNO₃(*aq*) and H⁺(*aq*) among the reactants." (17.1).
- **An equation item whose stem names whole salts and whose key shows ions closes "…, omitting spectator ions."** ("Enter the cell reaction, omitting spectator ions.", 17.3 printed 25): without it the salt form is a second right answer the grader refuses. Where every ion of the salt reacts — a molten salt — the closing names the ion form instead: "Enter the equation for the overall reaction, writing the molten salt as its separate ions." (18.2) (lint `spectator-ions-closing`: either closing; net ionic, complete ionic, and half-reaction items are read as their own forms).
- **A predicted-products equation has ONE balanced answer, and its stem
  determines it** (Section 19.1): the grader refuses every equation but
  the key and its `accept` members, so before an item is keyed the author
  asks whether a second balanced answer exists — another form of a
  product, another ratio of two reactions, another oxide — and closes the
  stem so that none does.
  - **A closing that fixes an equation's form fixes the form of both
    sides**, the reactants and each product, dissolved or not: 19.1's
    FeCl₃ + NaOH item, where `3NaCl(aq)` is incorrect with no message, closes
    "each dissolved product as its separate ions", and its Mn₂O₃ + HCl item,
    keyed MnCl₃(s) in a complete ionic equation, names the salt "written
    whole, as a solid".
  - **Where two independent reactions can be summed in any ratio, the
    closing fixes the ratio by an amount of a reactant**, never by naming
    a product: zinc in acidified Cr₂(SO₄)₃ reduces both Cr³⁺ and H₃O⁺, and
    19.1's closing says "two H₃O⁺ for each Cr₂(SO₄)₃".
  - **Where the section does not determine the products** ("Mn is heated
    with CrO₃"), a sentence added to the stem says which of the section's
    statements to take them from ("Take each product to be the oxide that
    this section says forms when the metal is heated in air."), and the
    footer discloses it.
- **A `textin` takes no `answerDisplay`** (lint): its key is its own
  display.
- **The stem is prose** — a `textin` question takes no `$…$` (lint) — so a
  formula or an equation the stem prints is Unicode text, state symbols
  included, a constant is plain (`Ksp`, `Kw`), and a power of ten is
  Unicode (lint).
- **A formula or equation the stem prints is replayed** (`verify:replay`):
  "Determine the empirical formula: sucrose, C₁₂H₂₂O₁₁" is answered by its
  own stem, and is recorded as a sound coincidence or it fails.
- **A coordination formula is read by the formula grader, with two
  limits** (Section 19.2): ligands written in another order inside a
  bracket are told "now write the formula in its usual order and
  grouping" (the row above), so the key is the source's order; and a
  ligand's abbreviation is read only for en, ox, and EDTA (`LIGANDS` in
  `check-chem.mjs`), so a key with another abbreviation — py, which
  19.2 prints in one stem — fails the key lint until the abbreviation
  and its atoms are added there. The stem of an item keyed with an
  abbreviation prints it, since the feedback sends the learner to "the
  abbreviation, as the question prints it" (lint). A count asked of a complex — its unpaired electrons, its
  coordination number — is a `fillin` count with the bare digit as its
  `answerDisplay` ("Numeric keys", "`answerDisplay`").
- **Not read by these forms**: a nuclear equation with both numbers on
  every nuclide has its own form ("Nuclear equations"), and a particle keyed
  alone is read by the formula form (the `nuclide` row). A condensed structural formula has its own
  form ("Condensed structural formulas"), and a species written so inside
  an equation is read there. An electron configuration and an ordering have their
  own forms ("Electron configurations and orderings"), and so does a cell
  schematic ("Cell
  schematics"). **A schematic in the body is math**,
  `$\ce{Mg(s) \mid\ Mg^2+(aq) \parallel\ Ni^2+(aq) \mid\ Ni(s)}$`, a
  `1\ \mathit{M}\ ` before a solute; outside math — a `textin` stem, a
  rubric checkpoint — the bars are `|` and `‖` (U+2016), which the site's
  face draws (test: `body-font-coverage`).
- **A logarithm's answer is not asked rightly by `sig-figs:<n>`** — a pH,
  a pK, a ln k. The figures of a logarithm are its decimal places (pH 4.74
  from 1.8 × 10⁻⁵ has two), so it declares `decimal-places:<n>` ("Measured
  quantities"); `sig-figs` under a closing that asks a pH, a pOH or a pK is
  a lint error.

### Condensed structural formulas: `answerForm="condensed"`

A `textin` that declares `answerForm="condensed"` is read by
`assets/js/lib/text/check-condensed.mjs` into the molecule's graph — each
atom other than hydrogen, the hydrogens on it, and each bond with its order
— and graded by that graph, so every writing of the structure is the key
and an isomer is another compound:

```
{{</* textin
  question="Write the condensed formula of isopropyl alcohol (used in rubbing alcohol)."
  answer="CH₃CH(OH)CH₃"
  answerForm="condensed"
  hint="The OH group is on the middle carbon of a three-carbon chain."
*/>}}
```

**What it reads.** A chain atom by atom, each atom's hydrogens after it or,
at the left end, before it (`HOCH2CH2OH`); a branch in parentheses after
its atom, with or without a count (`CH3C(CH3)2CH3`); a counted group before
its atom and a repeated chain unit (`(CH3)3CCl`, `CH3(CH2)4CH3`); a double
bond typed `=`, a triple bond `≡` or `#`, a single bond `-` read and
ignored; a bond left out, which the hydrogens decide (`CH2CH2` is ethene);
the carbonyl writings by valence (`CH3COOH`, `CH3CO2H`, `CH3C(O)OH`,
`CH3CHO`, `CH3COCH3`, `CH3CONH2`); subscripts as Unicode, after `_`, or as
plain digits, spaces ignored. A carbon written in the chain carries it on —
a carbon branch is in parentheses — and an atom other than carbon may hang
from the atom before it (the O of `CH3COCH3`). **Not read**: a ring (a
benzene ring is a drawing), a charge (CH₃NH₃⁺ is an ordinary formula, read
by the equation form as today), stereochemistry (cis and trans are in the
name, not the formula).

**The field carries its own typing guide** ("Type subscripts as plain
numbers, a branch in parentheses after its carbon, a double bond as = and a
triple bond as #: CH3CH(CH3)CH=CH2."), and shows what it has read in print
("Read as: CH₃CH=CHCH₃"). The guide's example is no item's key (test).

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `CH3CH(OH)CH3`, `(CH3)2CHOH`, `HOCH(CH3)2`, `CH3CHOHCH3`, `CH₃CH(OH)CH₃` | `CH₃CH(OH)CH₃` | correct | Any writing of the key's structure: reversed, branches grouped another way |
| `CH2=CH2`, `CH2CH2`, `H2C=CH2` | `CH₂=CH₂` | correct | A bond left out is right where the hydrogens decide it |
| `CH≡CCH2CH3`, `CH#CCH2CH3`, `CHCCH2CH3`, `HC#CCH2CH3` | `CH≡CCH₂CH₃` | correct | |
| `CH3COOH`, `CH3CO2H`, `CH3C(O)OH`, `HOOCCH3` | `CH₃COOH` | correct | |
| `CH3(CH2)4CH3`, `CH3-CH2-CH2-CH2-CH2-CH3` | `CH₃CH₂CH₂CH₂CH₂CH₃` | correct | |
| `CH3CH2CH2OH`, `CH3OCH2CH3` | `CH₃CH(OH)CH₃` | incorrect | "Those are the right atoms, joined another way: that is an isomer of the answer, a different compound." It says not how |
| `C3H8O`, `C3H7OH` — the key's atoms in a writing that is no structure | `CH₃CH(OH)CH₃` | form | "That has the right atoms — now write it as a condensed structural formula, one carbon at a time, each followed by the hydrogens on it, as in CH3CH2CH2Cl." The example is none of the keys' structures and has none of their atoms (`CONDENSED_EXAMPLES`, chosen as an ion's charge message chooses its pair) |
| `C2H5OH`, a carbon count | `CH₃CH₂OH` | form | The same sentence |
| `ch3ch(oh)ch3`, `CH3CH(Oh)CH3` | `CH₃CH(OH)CH₃` | form | "Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter." |
| `CH3CH3CH3` | `CH₃CH₂CH₃` | incorrect | "In that structure an atom has too many or too few bonds: each carbon makes four, nitrogen three, oxygen two, and hydrogen or a halogen one." It names no atom |
| `CH3CH2OH` | `CH₃CH(OH)CH₃` | incorrect | Other atoms: no message |
| `CH3CH2OH -> CH2=CH2 + H2O`, `HOCH2CH3 -> CH2CH2 + H2O` | `CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O` | correct | An equation's condensed species are read by their structure; a bare `=` beside the arrow is a bond |
| `C2H5OH -> C2H4 + H2O` | the same key | form | The condensed sentence above |
| `CH3OCH3 -> CH2=CH2 + H2O` | the same key | incorrect | The isomer sentence above |
| `2CH3CH2COOH + CaCO3 -> Ca(CH3CH2COO)2 + CO2 + H2O` | `2CH₃CH₂COOH + CaCO₃ ⟶ (CH₃CH₂COO)₂Ca + CO₂ + H₂O` | correct | A salt of a carboxylic acid written whole is one species, the metal first or last and the carboxylate -COO or -CO₂; one written with a carbon count (`Ca(C2H5COO)2`) keeps the "same atoms" form; `2CH3CH2CO2H + …` is correct |
| `CH3CH2CH2CH2OOCCH3` | `CH₃COOCH₂CH₂CH₂CH₃` | correct | An ester or an acid (`HO2CCH3`) written from its oxygen end; its hydrogens tell it from a peroxide |

- **A text that reads as more than one structure**, the key's among them,
  is `form` with "That reads as more than one structure: put each branch
  in parentheses after its atom, and type each double bond as = and each
  triple bond as #." In a chain the hydrogens fix every bond the text
  leaves out, so no ordinary writing reaches it; it is kept for a writing
  whose atoms can hang from more than one neighbour.
- **In an equation**, a species is read by its structure where it is
  neutral, holds carbon, names an element twice or draws a bond, and reads
  as exactly one structure — CH₃CH₂OH, CH₃COOH, CH₂=CH₂, CH₃NH₂ — and
  every other species as before: H₂O, CO₂, CaCO₃, a charged species
  (CH₃NH₃⁺), a salt (the next bullet), and a formula written with a carbon
  count (C₂H₅OC₂H₅, 5.3). The balance check, coefficients, arrows, and
  states are as before.
- **A carboxylic acid's salt written whole in an equation**
  ((CH₃CH₂COO)₂Ca, whose ionic bond the reader does not draw) is read as its
  metal, its two counts, and its acid's structure, so a learner's
  Ca(CH₃CH₂COO)₂ or (CH₃CH₂CO₂)₂Ca is correct, and one written with a carbon
  count, Ca(C₂H₅COO)₂, is held open with the "same atoms" sentence.
- **The equation field chooses its own guide by the key**:
  - An equation key with a bond drawn, or one with no bond whose species
    reads as a structure and that carries no charge and no state symbol
    (CH₃CH₂CH₂CH₂CH₃ + 8O₂ ⟶ 5CO₂ + 6H₂O), gets the guide "Type
    subscripts as plain numbers, a double bond as = and a triple bond as #,
    and the arrow as ->: CH3CH=CH2 + Br2 -> CH3CHBrCH2Br. The state symbols
    (s), (l), (g), and (aq) are optional."
  - Such a key that also carries a charge (20.4's CH₃NH₂ + H₃O⁺ ⟶ CH₃NH₃⁺ +
    H₂O) gets the one guide that says both, "Type subscripts as plain
    numbers, a double bond as = and a triple bond as #, a charge after ^,
    and the arrow as ->: CH3CH2NH2 + H3O^+ -> CH3CH2NH3^+ + H2O. The state
    symbols (s), (l), (g), and (aq) are optional."
  - 14.1's CH₃CO₂H(aq) ⟶ H⁺(aq) + CH₃CO₂⁻(aq) keeps the line that shows a
    charge, and 18.9's ZnCO₃(s) + 2CH₃COOH(aq) ⟶ … the one with states.
- **The key is written in the book's print**, as the source prints it,
  bonds included where it draws them; it must read as exactly one
  structure that closes every atom's bonds (lint: "does not read",
  "does not close every atom's bonds", "reads as more than one
  structure").
- **The stem is prose** (a `textin` question takes no `$…$`), and a
  formula it prints is Unicode text, as every formula stem is.

### Nuclear equations: `answerForm="nuclear"`

A `textin` that declares `answerForm="nuclear"` is read by
`assets/js/lib/text/check-nuclear.mjs` species by species — each a mass
number A and an atomic number Z — and graded by those pairs, each side a
multiset in any order (a species typed twice is its coefficient 2):

```
{{</* textin
  question="Write a balanced equation for the following nuclear reaction: the production of ¹⁷O from ¹⁴N by α particle bombardment. Enter the equation."
  answer="¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H"
  answerForm="nuclear"
  hint="Write each nuclide and each bombarding particle with its mass number and atomic number, from the table of particles above for a particle, and balance the mass numbers and the atomic numbers to find any other product."
*/>}}
```

**What it reads.** Species joined by `+`, one arrow (the equation form's
one-way arrows); each species an optional whole-number coefficient, then
the mass number after `^` and the atomic number after `_`, in either order,
braces allowed, or as Unicode super- and subscripts, then the symbol
(`^27_13Al`, `_13^27Al`, `^{27}_{13}Al`, `²⁷₁₃Al`); spaces ignored. Each
particle of the book's table of particles (Section 21.2) in each writing the table and
the glossary print, the writings of one particle one species: neutron
`^1_0n`; proton `^1_1H`, `^1_1p`; alpha `^4_2He`, `^4_2α`, `α`; electron
`^0_-1e`, `^0_-1β`, `β`, `β-`, `β^-`; positron `^0_+1e`, `^0_1e`, `^0_+1β`,
`β+`, `β^+`; gamma `γ`, `^0_0γ`. The words alpha, beta, and gamma are read
where the Greek letter is, and the Unicode minus and ₋ ₊ as the ASCII
signs. An element's nucleus in an excited state, an asterisk after its
symbol (`^60_27Co*`, `Co^*`, `Co∗`; 21.3's ⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co), is read
and printed with it and counted as its ground state — the same mass number
and atomic number — so it balances, and typed against a key that prints
none it is the nuclide itself; a particle takes no asterisk. **Not read**: a charge or a state symbol on a species, an
equilibrium arrow, two arrows or none.

**The field carries its own typing guide** ("Type each mass number after ^
and each atomic number after _, before the symbol, and the arrow as ->:
^9_4Be + ^4_2He -> ^12_6C + ^1_0n. Type a coefficient before the ^ and an
electron’s or positron’s atomic number with its sign: 2^2_1H, ^0_-1."; a key that prints α, β, or γ adds "A
Greek letter may be typed as a word (alpha, beta, gamma)."), so no stem
spends a sentence on it, and shows what it has read in print ("Read as:
²⁷₁₃Al + α ⟶ ³⁰₁₅P + ¹₀n"). The coefficient-and-sign sentence stands under
every nuclear field alike, never only where the key has a coefficient or a
signed number, which would tell the learner the key's shape. The guide's
examples are no item's key, and its fragments no species of any key, with
or without its coefficient (test).

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `^27_13Al + ^4_2He -> ^30_15P + ^1_0n`, `_13^27Al + alpha -> ^30_15P + ^1_0n`, `^{27}_{13}Al + ^4_2α → ³⁰₁₅P + ¹₀n`, `^4_2He + ^27_13Al -> ^1_0n + ^30_15P` | `²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n` | correct | Any writing of each species and of each particle, either side's order |
| `^27Al + ^4He -> ^30P + ^1n` | the same key | form | "Those are the right nuclides — now include each atomic number as well: type it after an underscore, as in ^14_6C." The example is none of the item's species |
| `Al + He -> P + n`, `27Al + 4He -> 30P + n` | the same key | form | "Each species needs its mass number and its atomic number: type them before every symbol, the mass number after ^ and the atomic number after _, as in ^14_6C." With other species, the same sentence, incorrect |
| `^27_14Al + ^4_2He -> ^30_15P + ^1_0n` | the same key | incorrect | "An atomic number you typed is not its element’s — an element’s atomic number is fixed by its symbol: find the element in the periodic table." |
| `^27_13Al + ^4_2He -> ^30_15P + ^2_0n` | the same key | incorrect | "A particle is typed with numbers that are not its own: each particle’s mass number and atomic number are fixed, as the table of particles prints them." |
| `^27_13Al + ^4_2He -> ^30_15P` | the same key | incorrect | "The mass numbers do not add to the same total on both sides." |
| `^27_13AL + ^4_2HE -> ^30_15P + ^1_0n` | the same key | form | "Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter." |
| `2^27_13Al + 2^4_2He -> 2^30_15P + 2^1_0n` | the same key | form | "That is balanced — now write it with the smallest whole-number coefficients." |
| `^30_15P + ^1_0n -> ^27_13Al + ^4_2He`, `^27_13Al + ^4_2He -> ^29_14Si + ^1_1H + ^1_0n` | the same key | incorrect | Balanced, but not the reaction asked: no message (the sides exchanged are another reaction) |
| `^27_13Al^3+ + ^4_2He -> ^30_15P + ^1_0n`, `^27_13Al + ^4_2He <=> ^30_15P + ^1_0n`, `2H2 + O2 -> 2H2O` | the same key | incorrect | "That does not read as a nuclear equation. Type each species with its mass number after ^ and its atomic number after _, before the symbol, the species joined by + and the two sides by one arrow ->, with no charges or state symbols." |
| `^212_83Bi -> ^212_84Po + beta`, `^212_83Bi -> ^212_84Po + β-`, `^212_83Bi -> ^212_84Po + ^0_-1β` | `²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e` | correct | |
| `^212_83Bi -> ^212_84Po + beta+` | the same key | incorrect | "The atomic numbers (the charges, for an electron or positron) do not add to the same total on both sides." |
| `^212_83Bi -> ^212_84Po + e-` | the same key | form | The mass-number sentence above: `e` alone carries no numbers |
| `^235_92U -> ^96_37Rb + ^135_55Cs + 2^1_0n + 2^1_0n` | `²³⁵₉₂U ⟶ ⁹⁶₃₇Rb + ¹³⁵₅₅Cs + 4¹₀n` | correct | A species typed twice is added up |
| `^235_92U -> ^96_37Rb + ^135_55Cs + 3^1_0n + ^0_0γ` | the same key | incorrect | "The mass numbers do not add to the same total on both sides." |
| `^232_90Th + ^1_0n -> ^233_90Th + gamma`, `^232_90Th + ^1_0n -> ^233_90Th + ^0_0γ` | `²³²₉₀Th + ¹₀n ⟶ ²³³₉₀Th` | correct | A γ ray among the products is free where the key prints none — graded as if not typed, every other verdict too |
| `^232_90Th + ^1_0n + gamma -> ^233_90Th` | the same key | incorrect | A γ among the reactants is not free: another reaction, no message |
| `^60_27Co -> ^60_28Ni + ^0_-1e` | `⁶⁰₂₇Co ⟶ ⁶⁰₂₈Ni + ⁰₋₁e + γ` | form | "Those species are right — but the reaction also releases energy as the ray the question names: include it among the products." Where the key prints a γ product, it is required |
| `^60_27Co* -> ^0_0γ + ^60_27Co`, `^{60}_{27}Co^{*} -> gamma + ^{60}_{27}Co` | `⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co` | correct | An excited nucleus's asterisk is read, `Co^*` and `Co^{*}` too; the nucleus is counted as its ground state, the asterisk being no number (the key's γ is still required, as the row above says) |
| `^212_83Bi -> ^212_84Po* + beta` | `²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e` | correct | An asterisk typed against a key that prints none: the nuclide itself |

- **The key is written in the book's print** (`²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P +
  ¹₀n`, a lepton's atomic number signed: `⁰₋₁e`, `⁰₊₁e`), every nuclide with
  both numbers; it reads one way, each atomic number is its element's and
  each particle's numbers its own, it balances in mass number and in atomic
  number, coefficients in lowest terms (lint). No `accept` member is
  another writing of the key, or the key with a γ product added — each is
  already the key (lint); a key prints a γ only where the source's does; a
  member is another reaction the module prints as the answer.
- **The stem is prose**, and a nuclide it prints is Unicode text (²³⁵₉₂U).

### Electron configurations and orderings: `answerForm="configuration"`, `answerForm="ordering"`

Two `textin` forms. A configuration is read by
`assets/js/lib/text/check-config.mjs`, an ordering by `check-chem.mjs`,
whose formula reader reads each member:

```
{{</* textin
  question="Using complete subshell notation (1s²2s²2p⁶, and so forth), predict the electron configuration of the following atom: N. Type each subshell followed by its number of electrons, with a space between subshells."
  answer="1s²2s²2p³"
  answerForm="configuration"
  hint="Fill the subshells in order of increasing energy, each to its capacity."
*/>}}

{{</* textin
  question="Based on their positions in the periodic table, rank the following atoms in order of increasing first ionization energy: F, Li, N, Rb. Type the symbols in the order you rank them, separated by <."
  answer="Rb < Li < N < F"
  answerForm="ordering"
  hint="Ionization energy rises across a period and falls down a group."
*/>}}
```

**What is free, and what is not.** A configuration may be typed with
plain digits, `^`, or superscripts, with or without spaces (the unspaced
`1s22s22p63s23p64s23d10` reads one way: a shell number is one digit and
always stands before its letter), with the letters in capitals, and in ANY
order of its subshells — the filling order `4s²3d⁶` and the shell order
`3d⁶4s²` are one configuration. Against a key with a noble-gas core the
core form and the full expansion are both right; against a key with none,
the core form is `form`. The subshells and their counts are the answer. An
ordering may be typed with `<`, or with `>` from the other end, each
member's charge in any writing the formula field takes (`Ca2+`, `Ca^2+`,
`Ca²⁺`); the members, their capitals and charges, and their order are the
answer. **A list with no sign is refused**: read in the key's direction,
6.5's "list the following atoms in order of increasing radius: Mg, Ca, Rb,
Cs" would be answered by its own list. Nothing in an ordering is `form`.

The field carries no typing guide, so the stem closes with the sentence
that says how (lint), and the field reads back what it has read ("Read as:
1s²2s²2p³", "Read as: F > N > Li > Rb").

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `1s2 2s2 2p6 3s2 3p6 4s2 3d6`, `1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6`, `1s22s22p63s23p64s23d6`, `1s2 2s2 2p6 3s2 3p6 3d6 4s2` | `1s²2s²2p⁶3s²3p⁶4s²3d⁶` | correct | |
| `[Ar]4s2 3d6` | the same key | form | "That is the right configuration — now write out every subshell, without the noble-gas core." |
| `[Kr]4d10 5s2`, `1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10` | `[Kr]5s²4d¹⁰` | correct | |
| `1s2 2s2 2p6 3s2 3p6 4s2 3d5 4p1` | `1s²2s²2p⁶3s²3p⁶4s²3d⁶` | incorrect | "That has the right number of electrons, but not in the subshells they occupy." |
| `1s2 2s2 2p6 3s2 3p6 4s2 3d7` | the same key | incorrect | "That configuration does not hold the number of electrons this atom or ion has." It never prints the count |
| `1s2 2s2 2p8 3s2 3p6 4s2 3d4` | the same key | incorrect | "A p subshell holds at most 6 electrons." (an s 2, a d 10, an f 14) |
| `1s2 2s2 2d6` | the same key | incorrect | "There is no 2d subshell: the n = 2 shell has only s and p subshells." |
| `1s2 2s2 2p6 2p6`, `[Ne]2p6 3s2` | the same key | incorrect | "Write each subshell once, with all of its electrons — a noble-gas core already holds its own subshells." |
| `iron` | the same key | incorrect | "That does not read as an electron configuration. Type each subshell as its shell number and letter followed by its number of electrons, with a space between subshells." |
| `Rb < Li < N < F`, `F > N > Li > Rb` | `Rb < Li < N < F` | correct | |
| `Rb, Li, N, F`, `Rb Li N F` | the same key | incorrect | "Put < between the symbols to show the order." — a list with no sign, in any order |
| `rubidium, lithium` | the same key | incorrect | "That does not read as a list. Type the symbols separated by <." — no list of symbols at all |
| `Si4+ < Al3+ < Ca2+ < K+`, `K+ > Ca2+ > Al3+ > Si4+` | `Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺` | correct | |
| `F < N < Li < Rb` | `Rb < Li < N < F` | incorrect | "That is the reverse of the order asked for." |
| `Rb < N < Li < F` | the same key | incorrect | "Those are the right members, but not in the right order." |
| `Rb < Li > N < F` | the same key | incorrect | "Use one sign all the way through: every < or every >." |
| `Rb < Li < N` | the same key | incorrect | "Use each of the 4 members the question lists, each once." — the count, never a member |
| `rb < Li < N < F` | the same key | incorrect | "Check the capitals: an element’s symbol is one capital letter, or a capital and a small letter." |
| `Si < Al < Ca < K` | `Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺` | incorrect | "These are ions: type each one’s charge after its symbol." (the formula field's sentence gives Ca2+ as its example, a member of 6.5's key) |
| `[He]`, `1s2` | `1s²` with `accept="[He]"` | correct | where the stem does not ask for the full configuration (7.1's Be²⁺ and Li⁺); without the member `[He]` is the `form` above |
| `[Xe]4f5`, `[Kr]5s2 4d10 5p6 4f5`, `1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 4f5` | `1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p⁶4f⁵` with `accept="[Xe]4f⁵"` | correct | Sm³⁺ on the check for chapters 6–8, where the source's answer says the core form is acceptable; without the member the core forms are the `form` above |
| `[Ar]`, `Ar`, `1s2 2s2 2p6 3s2 3p6`, `[Ne]3s2 3p6` | `[Ar]` | correct | the atom's `[Ar]4s1` is told the count is wrong |
| `K+: [Ar]`, `K: [Ar]`, `Ca2+: [Ar]`, `K+: [Ar]4s1` — a label typed before the configuration | `[Ar]` | form | "Type the configuration alone, without the symbol of the atom or ion before it." Against a key with no label (every key of the book), whatever label and whatever follows it: the verdict says nothing about the configuration, and a label is never dropped unread. Against a key that carries a label, the typed label must be the key's, charge included, or the response is incorrect |
| `Mg2+: [Ne]` | `[Ne]` | form | "Type the configuration alone, without the symbol of the atom or ion before it." |
| `P < H < S < O < F` | `H < P < S < O < F` with `accept="P < H < S < O < F"` | correct | the tie the page's data give; without the member, "not in the right order" |
| `H = P < S < O < F`, `F > O > S > H = P` | `H < P < S < O < F` with `accept="P < H < S < O < F"` | correct | A tie typed with `=` is right when every order of the tied members is right — where the page lists the other order in `accept` because its data tie; any other `=` is incorrect with "Those members are not equal: put < between every pair, in order." when one order of it is right, else the first order's own message |

Rules for the key and the stem:

- **The key is written in print**: a configuration with superscript counts
  and no spaces, `1s²2s²2p⁶3s²3p²`, a core in square brackets,
  `[Kr]5s²4d¹⁰`; an ordering with ` < ` between its members, first to last
  as the source prints them, each in the book's Unicode, `Si⁴⁺ < Al³⁺ <
  Ca²⁺ < K⁺` (lint). A configuration key over a subshell's capacity or with
  a subshell that does not exist is a lint error — a suspected source
  defect.
- **Each takes an `accept` list in one shape only** (lint), so that a
  response the source allows is not told "write out every subshell":
  - a configuration, the key's own configuration written with a noble-gas
    core, in print: the core alone where it is the whole key and the stem
    does not ask for the full configuration and the exercise keys its other
    ions with a core (`accept="[He]"` beside `1s²`, 7.1's Be²⁺ and Li⁺);
  - a configuration, the core and the rest, where the source's own answer
    says the core form is acceptable (`accept="[Xe]4f⁵"` beside Sm³⁺'s full
    configuration);
  - an ordering, another full ordering of exactly the key's members written
    in print with ` < `, only where the page's own data tie two members
    (`accept="P < H < S < O < F"` beside `H < P < S < O < F`, 7.2: H and P,
    both 2.1 in the electronegativity figure).
- **A response is right when the key or a member grades it right**, and
  otherwise gets the key's own message; `verify:source-keys` still holds
  `answer` to the source's print. Anything else is already free and takes no
  member: the order of the subshells, a core beside its expansion, the
  direction, and each member's writing.
- **The key is what the source prints** (`verify:source-keys`): a
  configuration in any order of subshells, but a core the source does not
  print is a different key (refused), as a wrong subshell or count is; an
  ordering is confirmed member for member, in order, and the source's
  hyphen-minus or en dash in a charge is a minus.
- **The closing sentences** (lint): "Type each subshell
  followed by its number of electrons, with a space between subshells." and
  "Type the symbols in the order you rank them, separated by <." Neither
  prints a key, and no example is added to them: "Type each subshell as 1s2
  2s2 …" would hand over the start of every configuration in the book, and
  an example ordering would print members. A configuration item that says
  whose ("Enter the electron configuration of cobalt-60.") puts that
  sentence before the typing one.
- **Replay** (`verify:replay`) types back each configuration a stem prints
  (6.4's "Using complete subshell notation (1s²2s²2p⁶, and so forth)" is
  neon's, so it answers no atom of that exercise but neon) and the list of
  members an ordering's stem prints, as a list — which the field refuses,
  having no sign. The order of that list is the `ordering` row's.

### Cell schematics: `answerForm="cell"`

A cell schematic is a `textin` read by `assets/js/lib/text/check-cell.mjs`,
whose formula reader (`check-chem.mjs`) reads each species:

```
{{</* textin
  question="Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed: Mg(*s*) + Ni²⁺(*aq*) ⟶ Mg²⁺(*aq*) + Ni(*s*). Type | for a single line and || for the double line, and leave out concentrations."
  answer="Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)"
  answerForm="cell"
  hint="Find the species oxidized and the species reduced, then follow the guidelines for cell notation in the Cell Notation subsection."
*/>}}
```

**What is free, and what is not.** Two half-cells joined by one double
line; each half-cell is phases separated by single lines; each phase is
species separated by commas. A single line may be typed `|`, `│`, or `∣`,
the double line `||`, `‖`, `║`, or `∥`, spaced or not, and each species in
any writing the formula field takes (`Mg2+`, `Mg^2+`, `Mg²⁺`).

| | |
|---|---|
| The order of the two half-cells (the anode on the left) | fixed |
| The order of the phases within a half-cell | fixed |
| The order of two species in one phase (`Cu⁺, Cu²⁺`) | free |
| State symbols | optional, as in the equation form: a state typed is compared |
| H⁺ or H₃O⁺ for the hydrogen ion | free: H₃O⁺, typed or keyed, is read as H⁺, as in the equation form (a rename alone; its state is compared, and both typed where the key has one is a species extra) |
| A concentration typed (`1 M Cu²⁺(aq)`, `Cu²⁺(aq, 0.15 M)`, `Cu²⁺(1 M)`) | refused, whether or not the rest is right |

The field carries no typing guide, so the stem closes with the sentence
that says how (lint), and the field reads back what it has read in the
book's print, in the order typed ("Read as: Mg | Mg²⁺ ‖ Ni²⁺ | Ni"). No
message names a species or a half-cell, or says which electrode is the
anode or that one is missing.

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `Pt(s) \| Cu+(aq), Cu2+(aq) \|\| Au3+(aq) \| Au(s)`, `Pt\|Cu2+,Cu+\|\|Au^3+\|Au`, `Pt(s) │ Cu⁺(aq), Cu²⁺(aq) ║ Au³⁺(aq) │ Au(s)`, `Pt ∣ Cu^+, Cu^2+ ∥ Au^3+ ∣ Au` | `Pt(s) \| Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) \| Au(s)` | correct | the lines in any glyph, spaces free, the species of a phase in either order, states left out or matching |
| `Pt(aq) \| Cu+, Cu2+ \|\| Au3+ \| Au` | the same key | form | "The species and lines are right. A state symbol you typed differs from the answer’s: check each one, or leave them out — state symbols are optional." |
| `Pt \| 1 M Cu+, Cu2+ \|\| Au3+ \| Au`, `Pt \| Cu+(aq, 0.15 M), Cu2+ \|\| Au3+ \| Au`, `Pt \| Cu+(1 M), Cu2+ \|\| Au3+ \| Au`, `Au \| 1 M Au3+ \|\| Cu+, Cu2+ \| Pt` | the same key | form | "Leave the concentrations out: write each species as its formula alone." — whether or not the rest is right |
| `Pt \| Cu+, Cu2+ \| Au3+ \| Au`, `Pt \| Cu+, Cu2+ \|\| Au3+ \|\| Au`, `Pt, Cu+, Cu2+, Au3+, Au` | the same key | form | "A schematic has one double line, between its two half-cells. Type it as \|\|." — no double line, more than one, or a list of species with no line |
| `Pt \| cu+, Cu2+ \|\| Au3+ \| Au` | the same key | form | "“cu+” does not read as a formula. Type element symbols with their capitals and subscripts as plain numbers, like Ca3(PO4)2." — the formula field's sentence, naming the piece as typed |
| `Au \| Au3+ \|\| Cu+, Cu2+ \| Pt` | the same key | incorrect | No message: that the half-cells are exchanged is the answer |
| `Pt \| Cu+ \| Cu2+ \|\| Au3+ \| Au`, `Pt \| Cu+, Cu2+ \|\| Au3+, Au`, `Pt \| Cu+ \|\| Au3+ \| Au`, `Pt \| Cu+, Cu2+ \|\| Au3+ \| Au \| Pt`, `Pt \| Cu+, Cu3+ \|\| Au3+ \| Au` | the same key | incorrect | No message: a line for a comma or a comma for a line, a species missing or extra, a charge wrong |
| `the anode is gold` | the same key | incorrect | "That does not read as a formula. Type element symbols with their capitals and subscripts as plain numbers, like Ca3(PO4)2." — what the formula field says of prose |
| `Pt \| H2(g) \| H+(aq) \|\| Cu2+ \| Cu`, `Pt\|H2\|H+\|\|Cu2+\|Cu` | `Pt(s) \| H₂(g) \| H⁺(aq) ‖ Cu²⁺(aq) \| Cu(s)` | correct | three phases in a half-cell, a gas |
| `Pt \| H2(g) \| H3O+(aq) \|\| Cu2+ \| Cu` | the same key | correct | H₃O⁺ read as H⁺, as in the equation form |
| `Pt \| H+(aq) \| H2(g) \|\| Cu2+ \| Cu` | the same key | incorrect | No message: the phases in another order |
| `Pt \| H2(g, 1 atm) \| H+ \|\| Cu2+ \| Cu` | the same key | form | "“H2(g, 1 atm)” does not read as a formula. Type element symbols with their capitals and subscripts as plain numbers, like Ca3(PO4)2." — a pressure is not read |

Rules for the key and the stem:

- **The key is the schematic in print** (lint): each species in the book's
  Unicode with its state, `, ` between the species of a phase, ` | `
  between phases, ` ‖ ` (U+2016) between the half-cells, exactly one double
  line, every species a formula that reads one way, no concentration, the
  species in the source's order: `Pt(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) |
  Au(s)`. No `accept`, no `answerDisplay`.
- **The key is the schematic the source prints** (gate:
  `verify:source-keys`), half-cell for half-cell, phase for phase, species,
  charge, and bar.
- **The stem is prose**: the cell's reaction in Unicode with italic state
  symbols, `Mg(*s*) + Ni²⁺(*aq*) ⟶ Mg²⁺(*aq*) + Ni(*s*)`.
- **The stem names what the key cannot be read from**: an inert electrode the
  reaction does not print ("using platinum as an inert electrode as needed";
  lint, any element of the key absent from the stem), and, where the reaction
  is written with whole salts and the key shows only the ions, the stem opens
  with the source's own phrase, "Omitting spectator ion identities," — the
  page's own schematics write whole salts, so without it the salt form is a
  second right answer. This is the one named exception to "What an item adds
  goes after it" ("Stems").
- **The closing sentence** (lint): "Type | for a single line and || for
  the double line, and leave out concentrations." — "Type | for a single
  line and || for the double line." where the stem already says to omit
  concentrations. A stem that prints a schematic is replayed
  (`verify:replay`).

### Sets of quantum numbers: `answerForm="quantum-numbers"`

A "write a set of quantum numbers" item is graded and takes ANY correct
set, not only the source's. A set is read by
`assets/js/lib/text/check-quantum.mjs`:

```
{{</* textin
  question="Consider the orbitals shown here in outline. Write a set of quantum numbers for an electron in an orbital of type (x) in a shell with n = 4. Of an orbital of type (y) in a shell with n = 2. Of an orbital of type (z) in a shell with n = 3. Enter the set for the orbital of type (y) shown in the figure above. Type the four values in the order n, l, mₗ, mₛ, separated by spaces."
  answer="2 1 0 +1/2"
  answerForm="quantum-numbers"
  hint="Identify the kind of orbital the outline shows and the value of the angular momentum quantum number that kind of orbital has, then take n from the shell the question names: any magnetic quantum number that value allows, and either spin, is right."
*/>}}
```

**What is free, and what is not.** The key fixes the shell and the
subshell: n and l must be the key's. mₗ is free from −l to +l, and mₛ is
+1/2 or −1/2, so against `2 1 0 +1/2` all six of `2 1 −1 ±1/2`,
`2 1 0 ±1/2`, `2 1 +1 ±1/2` are right. A learner types the four values in
the order n, l, mₗ, mₛ, separated by spaces, commas, or semicolons, with or
without parentheses or braces around them, or each labelled in any order
(`n = 4, l = 0, ml = 0, ms = +1/2`; the labels `m_l`, `mₗ`, `ml`, `m l` and
`m_s`, `mₛ`, `ms`, `s`, capitals folded); a spin as `+1/2`, `1/2`, `-1/2`,
`½`, `0.5`, `.5`, signed or not; a minus as a hyphen, an en dash, or U+2212.
Nothing is `form`. The field reads back what it has read ("Read as: n = 4,
l = 0, mₗ = 0, mₛ = +1/2") and has no typing guide: the stem closes with
how to type a set (lint). No message prints the key's n or l, or names the
type of orbital.

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `4 0 0 +1/2`, `4, 0, 0, 1/2`, `(4, 0, 0, −1/2)`, `n = 4, l = 0, ml = 0, ms = +1/2`, `ms = -½, m_l = 0, L = 0, N = 4`, `4 0 0 .5` | `4 0 0 +1/2` | correct | |
| `2 1 -1 -1/2`, `2 1 +1 1/2`, `2 1 0 -0.5` | `2 1 0 +1/2` | correct | |
| `iron`, `2 1 0` | the same key | incorrect | "That does not read as a set of quantum numbers. Type the four values in the order n, l, mₗ, mₛ, separated by spaces." |
| `2 1 0 1` | the same key | incorrect | "The spin quantum number mₛ is +1/2 or −1/2." |
| `0 0 0 1/2`, `2.5 1 0 1/2` | the same key | incorrect | "The principal quantum number n is a whole number, 1 or greater." |
| `2 -1 0 1/2` | the same key | incorrect | "The angular momentum quantum number l is a whole number, 0 or greater." |
| `2 1 0.5 1/2` | the same key | incorrect | "The magnetic quantum number mₗ is a whole number." |
| `2 2 0 1/2` | the same key | incorrect | "In a shell, l runs from 0 to n − 1: the set you entered has an l its own n does not allow." |
| `2 1 2 1/2` | the same key | incorrect | "mₗ runs from −l to +l: the set you entered has an mₗ its own l does not allow." |
| `3 1 0 1/2` | the same key | incorrect | "That is a possible set of quantum numbers, but not for the shell the question names." |
| `2 0 0 1/2` | the same key | incorrect | "That is a possible set for this shell, but not for this type of orbital." |

One message is given, the first that applies in the table's order: a value
that does not read, the spin, a value not the kind of number it must be,
an l or mₗ its own set does not allow, the shell, the subshell.

Rules for the key and the stem:

- **The key is written in print**: n, l, mₗ, mₛ in that order, one space
  between them, a negative value with U+2212, the spin signed: `4 0 0
  +1/2`, `2 1 −1 −1/2` (lint). It is a possible set (l < n, |mₗ| ≤ l), and
  it takes no `accept` list (lint and shortcode): mₗ and the spin are
  already free.
- **The key is what the source prints** (`verify:source-keys`): the
  source's unsigned ½ and the key are one set; another possible set of the
  same n and l is a different key (refused). Where the answer prints one
  set per label ("x. … , y. … , z. …"), the item is held to the set of the
  label its closing sentence names.
- **The closing sentence** (lint): "Type the four values in the order n, l,
  mₗ, mₛ, separated by spaces." — plain letters, since a `textin` stem takes
  no `$` math. An item that says which orbital puts that sentence before
  the typing one. The hint, in words, says where to look and what is free,
  never the l.
- **The stem prints no set of the key's n and l**, bare or labelled (lint; gate: `verify:replay`). A later item's reveal that
  prints l per orbital type (6.3's "possible l and mₗ values" self-check)
  sits AFTER the sets.

### Rate laws: `answerForm="rate-law"`

A rate law is a `textin` read by `assets/js/lib/text/check-rate.mjs`:

```
{{</* textin
  question="Nitrosyl chloride, NOCl, decomposes to NO and Cl₂. 2NOCl(g) ⟶ 2NO(g) + Cl₂(g). Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above."
  answer="rate = k[NOCl]²"
  answerForm="rate-law"
  hint="Ask by what factor the rate changes when the concentration doubles."
*/>}}
```

**What is free, and what is not.** The factors and their orders are the
answer; what the table's first two rows grade correct is free. The field
carries its typing guide and reads back what it has read ("Read as: rate =
k[NOCl]²"). No message names a species or an order.

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `rate = k[NO]^2[Cl2]`, `k[Cl2][NO]^2`, `k[NO]^{2}[Cl_2]`, `k [NO]2 [Cl2]`, `k*[NO]^2*[Cl2]`, `k[NO]²[Cl₂]^1`, `k[NO(g)]^2[Cl2(g)]`, `r = k[NO]^2[Cl2]` | `rate = k[NO]²[Cl₂]` | correct | |
| `k[NO]^2[CO]^0[Cl2]` | the same key | correct | a factor to the power 0 is no factor |
| `[NO]^2[Cl2]` | the same key | form | "That has the right concentrations and orders — a rate law also has the rate constant: write k in front." |
| `9.1[NO]^2[Cl2]` | the same key | form | "Write the rate constant as the letter k, not as its value." |
| `k(NO)^2(Cl2)`, `k NO^2 Cl2` | the same key | form | "Write each concentration in square brackets, as in [X]." |
| `k[no]^2[cl2]` | the same key | form | "Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter." |
| `K[NO]^2[Cl2]` | the same key | form | "Write the rate constant as a small k, not a capital K." |
| `k[NO][NO][Cl2]` | the same key | form | "Write each concentration once, with its order as its exponent." |
| `NO + Cl2 -> NOCl`, `second order` | the same key | incorrect | "That does not read as a rate law. Type it as in rate = k[X]^3[Y]." |
| `k[NO]^2 + [Cl2]` | the same key | incorrect | "A rate law is a product: the rate constant times each concentration raised to its order." |
| `k 2[NO][Cl2]` | the same key | incorrect | "An order is an exponent on its concentration, not a number in front of it." |
| `k[NO][Cl2]`, `k[NO]^2`, `k[NO]^2[Cl2][O2]`, `k[NO2]^2[Cl2]` | the same key | incorrect | No message: "those are the right substances" would tell, where a reactant is zero order, which reactants belong in the law |
| `k[ClNO]^2` | `rate = k[NOCl]²` | form | "Those are the same atoms as the answer’s, arranged or ordered differently: write each formula as the question prints it." |
| `k[OCl-][I-]`, `k[OCl^-][I^-]` | `rate = k[I⁻][OCl⁻]` | correct | |
| `k[OCl]^2[I]`, `k[OCl-]^2[I]` | `rate = k[OCl⁻]²[I⁻]` | incorrect | "An ion’s symbol ends with its charge: type it after the symbol, as in Mg2+ or F-." — the formula field's sentence, its example pair sharing no element with the key; said only where every factor is right but for an ion's missing charge |
| `k[OCl+]^2[I-]`, `k[OCl]^2[I]^2` | the same key | incorrect | No message: a wrong charge, or a wrong order beside a missing one |
| `k[a]^2` | `rate = k[A]²` | form | "Those are the right letters — now fix the capitals." — an unnamed species' letter is no element's symbol, so the element sentence is not said |
| `rate = k`, `k[A]^0` | `rate = k` | correct | zero order |
| `k[A]` | `rate = k` | incorrect | |
| `rate = k1[O3]`, `k₁[O₃]`, `k_1[O3]` | `rate = k[O₃]` | correct | One digit touching the k numbers the constant |
| `k[A][2B]^2` | `rate = k[A][B]²` | incorrect | "Put only a substance’s formula inside its brackets: a number in front of the formula does not belong there." |

Rules for the key and the stem:

- **The key is the law in print** (lint): `rate = k`, then each
  concentration in square brackets — a formula in Unicode, or the one
  capital letter the source uses for an unnamed species (`[A]`) — with its
  order as a superscript; no order of 1, no factor to the power 0, no factor
  twice, no state symbol, no number for k. No `accept`, no `answerDisplay`.
- **The key is the law the source prints** (`verify:source-keys`), factor for
  factor and order for order, wherever the answer prints it: alone, before
  "; k = …", in a sentence, or inside a derivation.
- **The stem is prose** and adds no sentence about typing: the field's guide
  says it. A stem that prints the key's own law is replayed (`verify:replay`).

### Mass-action expressions: `answerForm="mass-action"`

Concentrations, partial pressures, and constants multiplied, divided, and
raised to powers — 12.6's intermediate, chapter 13's K and Q — are a
`textin` read by `assets/js/lib/text/check-mass.mjs`:

```
{{</* textin
  question="The first step of a proposed multistep mechanism is: F₂(g) ⇌ 2F(g) (fast). Derive the equation relating atomic fluorine concentration to molecular fluorine concentration. Write [F] in terms of [F₂] and the rate constants k₁ and k₋₁ of the step’s forward and reverse reactions."
  answer="[F] = (k₁[F₂]/k₋₁)¹⁄²"
  answerForm="mass-action"
  hint="Assume the fast step is at equilibrium, as the example assumes for its first step, and set the rates of its forward and reverse reactions equal."
*/>}}
```

**What is free, and what is not.** The answer is each symbol with its net
power, so every algebraic writing is one answer. A slash typed on one line is
read both ways — `a/bc` as a over bc and as (a/b)c — and either reading
that is the key is right. No message names a symbol or a power.

| Typed | Against | Verdict | Feedback |
|---|---|---|---|
| `[F] = (k1[F2]/k-1)^(1/2)`, `(k1[F2]/k-1)^1/2`, `(k1[F2]/k-1)^0.5`, `sqrt(k1[F2]/k-1)`, `(k_1[F_2]/k_{-1})^{1/2}`, `(k1/k-1)^0.5 [F2]^0.5`, `(k1/k-1 [F2])^(1/2)`, `(k1[F2]/k-1)^1/2 = [F]`, `x = (k1[F2]/k-1)^1/2` | `[F] = (k₁[F₂]/k₋₁)¹⁄²` | correct | |
| `(k1 F2/k-1)^1/2`, `F = (k1[F2]/k-1)^1/2` | the same key | form | "Write each concentration in square brackets, as in [X]." |
| `[F]^2 = k1[F2]/k-1`, `k1[F2] = k-1[F]^2` | the same key | form | "That relation is right — now solve it for the quantity the question asks for, alone on the left side." |
| `(k1[F2][F2]/(k-1[F2]))^.5` | the same key | form | "Write each concentration and each constant once, with its power as its exponent." |
| `(k1[f2]/k-1)^1/2` | the same key | form | "Those are the right letters — now fix the capitals: an element’s symbol is one capital letter, or a capital and a small letter." |
| `(K1[F2]/K-1)^1/2` | the same key | form | "Write a rate constant as a small k, not a capital K." |
| `F2 <=> 2F`, `the square root of k1` | the same key | incorrect | "That does not read as an expression. Type it as in [X]^2[Y]/[Z]." |
| `k1[F2] - k-1[F]^2` | the same key | incorrect | "This expression is a product or a quotient — each concentration or constant raised to a power — with nothing added or subtracted." |
| `(k-1[F2]/k1)^1/2`, `k1[F2]/k-1`, `(k[F2]/k-1)^1/2`, `2(k1[F2]/k-1)^1/2`, `(k1[F]/k-1)^1/2` | the same key | incorrect | No message: an inverted quotient, a wrong power, another symbol |
| `[NH3]^2/([N2][H2]^3)`, `[NH3]^2/[N2][H2]^3`, `K = [NH3]2/([N2]*[H2]3)`, `[NH3]^2 [N2]^-1 [H2]^-3` | `Kc = [NH₃]²/([N₂][H₂]³)` | correct | the left side, `K` or `Keq` without its subscript, a word, or none |
| `Kc[N2][H2]^3 = [NH3]^2` | the same key | form | "That relation is right — now solve it for the quantity the question asks for, alone on the left side." |
| `[N2][H2]^3/[NH3]^2`, `[NH3]^2/[N2]*[H2]^3`, `P(NH3)^2/(P(N2)P(H2)^3)` | the same key | incorrect | |
| `P(NH3)^2/(P(N2)P(H2)^3)`, `Kp = P_NH3^2/(P_N2 P_H2^3)` | `KP = P(NH₃)²/(P(N₂)P(H₂)³)` | correct | a partial pressure is `P(X)` or `P_X` |
| `Kc/(RT)`, `Kc(RT)^-1`, `Kc R^-1 T^-1`, `KP = Kc/RT` | `KP = Kc(RT)⁻¹` | correct | R and T are symbols with a net power |
| `Kc(RT)`, `Kc/(RT)^-1`, `Kc = Kc(RT)^-1` | the same key | incorrect | a K or Q on the right makes the left side the quantity asked |
| `Kc = [O3]^2/[O2]^3`, `K = [O3]^2/[O2]^3`, `Qp = [O3]^2/[O2]^3` | `Qc = [O₃]²/[O₂]³` | form | "The right side is right. The symbol on the left is not the one the question asks for: Q is a reaction quotient and K an equilibrium constant, and the subscript says which one." |

Rules for the key and the stem:

- **The key is the expression in print, solved for one quantity** (lint):
  its left side, `=`, then each concentration in square brackets, a
  pressure as `P(NH₃)`, a rate constant with its subscript (`k₁`, `k₋₁`), a
  constant as `Kc`, `KP`, `Ksp`, `Qc`; a power as a superscript, a fraction
  with the fraction slash (`¹⁄²`); one slash, its denominator in
  parentheses; a root as the power `¹⁄²`; no symbol twice. No `accept`.
- **The key is the expression the source prints** (`verify:source-keys`),
  symbol for symbol and power for power.
- **The stem is prose, names the symbols the expression is written in**
  where the source's question does not, and adds no sentence about typing.
  A stem that prints the key's own expression is replayed (`verify:replay`).
- Not yet read: an ion typed without its charge gets no sentence, and a
  constant's subscript is letters only after `K` and `Q` (`k_f` is not
  read). `R` and `T` standing bare are the gas constant and the
  temperature; in square brackets, a species.

### Hybridization labels: a plain `textin`

A hybridization is a plain `textin` keyed with the label in print — `sp`,
`sp²`, `sp³`, `sp³d`, `sp³d²` — read by `checkText` (`hybridOrbitals` in
`assets/js/lib/text/check-text.mjs`) only against a key that is such a
label. **What is free**: capitals, a superscript typed as a digit, `^`,
braces, spaces and hyphens inside the label, a count of 1 written out, a
leading "the", and a trailing "hybridized", "hybridization", "hybrid", or
"hybrid orbital(s)". **What is not**: the letters and their counts — and
their order, s, then p, then d, as the book prints them. The stem closes
with how a superscript is typed, and the closing names no label (lint):

```
{{</* textin
  question="What is the hybridization of the selenium atom in SeF₄, shown in the figure above? Type any superscript as an ordinary number."
  answer="sp³d"
  hint="Count the regions of electron density around the selenium atom in its Lewis structure."
*/>}}
```

| Typed (hybridization) | Against | Verdict | Feedback |
|---|---|---|---|
| `sp3d`, `sp³d`, `sp^3d`, `sp^{3}d`, `sp 3 d`, `SP3D`, `sp3d hybridized`, `sp3d-hybridized`, `the sp3d hybrid orbitals` | `sp³d` | correct | |
| `sp`, `s p`, `sp1` | `sp` | correct | |
| `dsp3` | `sp³d` | form | "Write the orbitals in the order s, p, d." — the key's own orbitals in another order; the field stays open (`gradeText` only: every gate reads it as incorrect) |
| `d2sp3` | `sp³d²` | form | the same sentence |
| `tetrahedral`, `bent (109°)` | `sp³` | incorrect | "That names a shape. The question asks for the hybridization: which atomic orbitals mix, and how many of each." — a shape typed for the label, the commonest confusion of a part that asks both (8.2's printed 15); it gives no label |
| `sp3` | `sp³d` | incorrect | |
| `sp2` | `sp³` | incorrect | |

No message prints a label, the key's or another. A response that hedges
("sp3 (tetrahedral)") is incorrect.

Rules for the key and the stem:

- **The key is the label in print**, Unicode superscripts (lint: `sp3d` and
  `sp^3d` are refused as keys), and takes no `accept` and no `answerForm`
  (lint): every writing a learner types is folded, and the module prints no
  second writing of a label (never `dsp³`).
- **The closing sentence** (lint): "Type any superscript as an ordinary
  number." — LAST. A part that must say whose puts that sentence first:
  "Enter the hybridization of sulfur. Type any superscript as an ordinary
  number." The closing uses the stem's own noun, as the `geometry` row does:
  under 8.3's "Identify the hybrid orbitals used by the carbon atoms",
  "Enter the hybrid orbitals used by the terminal carbon atom."
- **The key is what the source prints** (`verify:source-keys`): one whole
  label of the answer, held to the clause the closing names where the
  answer prints two (the `hybridization` row).
- **A label is upright Unicode everywhere** — running text, a `selfcheck`
  answer, a `textin` question — as "Notation" writes an orbital label
  ("Orbital, subshell, and hybridization labels"; lint: an italic letter in
  running text, and a label typed with digits or `^` anywhere on the page;
  any other writing is read).

### Measured quantities: `sig-figs:<n> last-digit:<k>`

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

(This stem prints its molar mass, so its allowance is `0`; the tables
below grade `0.674`, no item's key, under `last-digit:1`.)

- **`sig-figs:<n>`** (1–9): the answer is written to n significant figures.
- **`last-digit:<k>`** (0–2): the response, rounded to n figures, may differ
  from the key by k units of the nth digit. Which k: "Numeric keys",
  "`last-digit` is decided by where the numbers come from".
  - Both tokens are always declared together, and `sig-figs:1` takes
    `last-digit:0` (lint).
- **`stem-value`** beside the pair where the stem prints the value to be
  rounded (1.5); any other stem number typed back is "Not quite" (lint;
  gate: `verify:replay`).
- **`decimal-places:<n>`** (1–6) in place of `sig-figs:<n>` for a
  logarithm (a pH, a pOH, a pK), beside its `last-digit:<k>`: the same
  comparison counted from the decimal point, n the figures of the datum it
  is the logarithm of. The key is one plain decimal with n places (`4.74`,
  `-0.40`); `decimal-places:1` takes `last-digit:0` (lint). The closing
  names the quantity, not the count: "Enter the pH."

- **Nothing else changes how a computed value is compared** (a value read
  off a graph has its own form, "Graph readings" below; no width and no
  second value: "Numeric keys", "No width is chosen"). A key worked from
  this book's periodic table, against `0.08644` under `sig-figs:4
  last-digit:1`:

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

What the learner sees, against the key `0.674` under `sig-figs:3 last-digit:1`:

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
| `3` against `-3`; `-1` against `1`, under `whole-number` (an oxidation state, a formal charge) | incorrect | "The size is right, but the sign is not. Check whether the value should be positive or negative." — never against a key of 0 |
| `3-` against `-3`; `4+` against `4`, under `whole-number` (an oxidation state, a formal charge) — the sign typed after the number, as a charge is written | form | "That has its sign after the number. Type the sign first." A sign typed last on another size is plainly incorrect |
| `0.000`, `-0.00` against `0`, under `whole-number` (a zero from a datum of zero or a definition, 17.4) | correct | the page's own 0.000 V; a nonzero key still refuses `2.0` (form) |
| `0 V` against `0`; `6 V` against `6`, under `whole-number` | unit | "That value is right — enter it without the unit." Read as a measured quantity reads its unit; `6.0 V` against `6` is form, `5 V` incorrect |
| `4+` against `4`; `3-`, `3−` against `-3`, under `whole-number charge` | correct | a charge written number first, as Section 4.2 writes it |
| `+4` against `4`; `-3` against `-3`, under `whole-number charge` | form | "That is how an oxidation number is written. A charge is written with its number first, then its sign." |
| `4` against `4`; `3` against `-3`, under `whole-number charge` | form | "A charge carries its sign: type + or - after its number." — the ion-symbol field's sentence |
| `4-` or `-4` against `4`; `3+` or `+3` against `-3`, under `whole-number charge` | incorrect | "The size is right, but the sign is not. Check whether the value should be positive or negative." Any other size is plainly incorrect; no message prints a number or a sign |

- **`0.67`** (fewer figures): where the digits the key drops are exactly a
  5 (a tie: the key is itself rounded), either neighbour is `form`: `7.1`
  and `7.2` against `7.15`.
- **`0.67`**: a power of ten one place coarser is no rounding: `10` against
  `7.5` and `1.0` against `0.974` are incorrect.
- **`0.67`**: one figure short is `form` at any count; two or more short
  only from two figures shown (`180.2` against `180.156`). A single figure
  two or more short (`0.7` against `0.674`) is incorrect with nothing said.
- **`0.67`**: a whole number ending in zeros is tried at every count it may
  show under the same rules (`1000` against `1040`, the key to two
  figures), so read at one figure and two or more short it is refused like
  any other: `90` against `89.4`.
- **`0.67`**: at any count, the key's own number with its zeros left off is
  `form`: `8` and `8.0` against `8.00`.
- **`0.676`**: the second sentence ("If you looked up a value …") is added
  only under `last-digit:1` or `2`, where a factor is looked up.
- **`0.676`**: the whole sentence is also said of a response of four or
  more figures written ONE figure short and within two units of what the
  key rounds to there (`123.88` against `123.896`).
- **`1.31`**: the near-miss zone is read first and cannot hold such a
  value. A response a thousand off AND of the wrong sign (`0.802` against
  `-802`) gets the thousand sentence, not the sign sentence.
- **`4+`** (`whole-number charge`): typed as the superscript the page
  prints, `4^{+}` or `^{4+}`, it is the same charge.
- **`-802`**: a minus typed as an en dash or U+2212 in sign position — a
  leading sign, an exponent's, a charge's — is the minus (`–802`,
  `6.74×10^{–1}`); between two numbers (`3–5`) it is no minus (test).

Against the pH `4.74` under `decimal-places:2 last-digit:0`:

| Typed | Verdict | Feedback |
|---|---|---|
| `4.74`, `pH=4.74`, `4.74e0` | correct | |
| `4.7447` | form | "That value is right — now round it to 2 decimal places." |
| `4.7`; `8` against `8.00` | form | "That agrees with the answer as far as it goes — now give it to 2 decimal places." The `0.67` rules, counted in places |
| `5` | incorrect | two places short, from fewer than two shown |
| `4.76` | incorrect | the near-miss sentence: one unit at one place, two from two |
| `-4.74`; `0.40` against `-0.40` | incorrect | the sign sentence |
| `4.74 M` | unit | "That value is right — enter it without the unit." |

A pH has no unit to be a thousand times off in: no thousand sentence.

Rules for the key and the stem:

- **The key is one number**, a decimal or `a\times10^{n}`, written to the n
  figures it declares; an answer of two quantities (`5371 °F, 3239 K`) is
  two fill-ins (lint).
- **The stem names the unit**, and the key carries none: "Enter the
  molarity in mol/L", "Enter the enthalpy change in kJ/mol". A response
  with the unit after the right number — one letter included — is told to
  drop it.
- **Count n from the stem's data**: "Numeric keys", "A whole-number datum in a
  stem counts every printed digit". The plain response `400` satisfies either
  count (two figures or three); `4.0 × 10²` shows two figures and `4.00 × 10²`
  three.
- **Either notation is accepted** unless the ask names one: `decimal`
  requires a plain decimal; `scientific-notation` only where the question
  says "scientific" or "exponential", never from how the key is written
  (lint) — a calculator's `4.585e22` is then `form`.
- **A percent** is keyed bare with the stem naming it ("Enter the percent
  yield as a number, without the percent sign"); a typed `%` is then a
  unit. A key ending in `\%` declares `percent` (lint).
- **A count** (significant figures in a number, protons in an atom, a
  reaction order) is not a measured quantity: `whole-number`.
- **A key written as a bare power of ten is an exact factor.** `10^{-2}`
  under `sig-figs:1 last-digit:0` accepts every writing of that number —
  `0.01`, `0.010`, `1.0\times10^{-2}`, the book's `\times10^{-2}` — and
  refuses a value that merely rounds to it (`0.0104`). A MEASURED one-figure
  result is keyed with its coefficient, `1\times10^{3}`, and keeps the
  count: `1.0\times10^{3}` is then `form`.
- **Typing a two-digit exponent works**: in a measured-quantity field every
  digit typed after `^` stays in the exponent.

### Graph readings: `reading:<division>`

A value the question asks the learner to read off a graph is graded in a
`fillin` that declares one token:

```
{{</* fillin
  question="… Determine the volume of the gas at a pressure of 11.0 psi, using: the $\frac{1}{P}$ vs. $V$ graph in the figure of the syringe and its two graphs above. Enter the volume you read from the graph, in milliliters."
  answer="17.7"
  answerForm="reading:5"
  answerDisplay="$\text{about }18\ \text{mL}$"
  hint="The lower graph plots 1/P, not P: find the height on its axis that corresponds to the stated pressure, and read the volume there."
*/>}}
```

- **The key is what the curve AS DRAWN shows** at the point asked for. It
  is MEASURED on the largest image (pixels: the axis's ticks give the
  scale, the stroke's two edges the value) and worked from the figure's
  labeled points or table. Where the two agree within a tenth of the
  division, the key is the data's value (9.2's lower syringe graph: 17.6
  measured, 17.7 from PV = 195). Where they do not, the FIGURE is
  defective and the key is the measured reading, with an erratum, a Source
  note after the item that prints no value, and a disclosed deviation
  (9.2's upper graph draws (15.0, 13.0) at 15.8 mL, so its curve reads
  18.4 mL at 11.0 psi where the labels give 17.7). Never the
  source's printed estimate, and never a calculation alone.
- **`reading:<division>` is a fact about the figure**: the smallest MARKED
  division — a gridline or a tick, labeled or not — of the axis the answer
  is read from, in the answer's unit (both 9.2 figures mark every 5:
  `reading:5`). Look at the figure as rendered; an alt text is not the
  authority.
- **A response is right within two tenths of that division** either side of
  the key (`reading:5` on 17.7: 16.7 to 18.7). The fraction is the
  grader's, the same for every item, so no width is chosen. **One
  exception: where two tenths of the division reaches the reading at a
  neighbouring labeled condition of the same figure, half the division is
  declared**, since the item would otherwise pass a reading of the wrong
  point (11.3's oxygen at 15 °C, where the readings at 10 °C and 20 °C were
  graded right).
- **The source's printed answer is held to the same interval** (gate:
  `verify:source-keys`). A printed number outside it is a source defect —
  an erratum and a disclosed deviation — never a wider interval or a moved
  key (the upper graph's "about 17–18 mL": 17 is outside 17.4–19.4).
- **A value COMPUTED from a reading takes the same token, with the
  division carried into the answer's unit**, and its key is the curve as
  drawn worked through the item's arithmetic: 11.3's Check Your Learning
  reads oxygen's solubility off an axis marked every 1.0 × 10⁻³ mol/L and
  multiplies by 0.17 atm and oxygen's molar mass, so one division is
  5.4 mg/L, and the item declares half of it, `reading:2.7` on 8.2 (7.7 to
  8.7), by the exception above. A
  computed answer whose stem fixes ONE significant figure (11.3's 40% of
  KBr) needs no reading token.
- **A pH read to the whole number and then antilogged takes no reading
  token**: its key is `sig-figs:1 last-digit:0`, the stem saying "Read the
  pH to the nearest whole number." (14.2's lime juice).
- **The token is declared alone**, on a key that is one number (lint). No
  count of significant figures is asked: `17`, `17.5`, and `18` are all
  readings. The `answerDisplay` is the source's answer in its own words;
  where a Source note says the graph does not give that answer, it is
  "about" and the key (`$\text{about }18.4\ \text{mL}$`).

Against the key `17.7` under `reading:5`:

| Typed | Verdict | Why |
|---|---|---|
| `17`, `17.5`, `18`, `16.7`, `18.7` | correct | within 1 mL of the key, two tenths of the 5 mL division |
| `18 mL` | unit | the right number with its unit: the question names the unit |
| `195/11` | form | "That value agrees with the graph — now enter it as one number, the value you read." |
| `19`, `16.6`, `20` | incorrect | within one division: "Close, but farther from the curve than the graph can be read. Find the given value on its axis again, follow it to the curve, and estimate where that point falls between the marked lines of the other axis." |
| `23`, `39` | incorrect | "Not quite": another gridline, or another point of the curve |

## Figures

**A figure is the source's own: every image ships as the source's raster
through `mediafigure`**, and only a defect of the drawing is corrected on it:
a wrong, cut-off, or overprinted label, a margin, a line moved off a letter, a
wide row broken in two. Each correction is one recorded step of
`tools/source/media-edit.py`, listed in the book's media manifest, so that a
new download repeats it, and is named in the page's footer; the author reports
the correction a figure needs, and the parent makes it; the alt describes the
corrected image. What needs a new drawing gets a Source note instead. The rest
is under `chemistry-inherited.md` "Figures" — the alt and `longdesc` policy,
and the rule that every claim comes off the artwork.

**A configuration in a figure description holds its element's electrons**
(lint): each one a description attaches to an element — "96 Cm 7s²5f⁹",
"N, 1s²2s²2p³" — sums to the atomic number (an outer configuration on the
noble gas below, an ion less its charge). Where the figure itself prints
the miscount, the description says what the figure prints and a Source
note on the page quotes the configuration (6.4's curium, 97 electrons for
element 96).

**Three exceptions, each because the source's pixels print data this book
has replaced:**

- **The periodic table is this book's own drawing**,
  `static/media/chemistry/periodic-table.svg`, written by
  `tools/figures/periodic-table.mjs` from `data/chemistry/elements.json`.
  Every figure of the periodic table as a whole — Appendix A, Figures 1.3
  and 2.5 — is `src="chemistry/periodic-table"` with Appendix A's alt and
  extended description. The footer says so: the layout, the color code,
  and the enlarged hydrogen box are the source's, and the key adds "Not
  classified" for the nine boxes the source leaves unshaded. **A figure of
  the whole table under another color code is a second figure of the same
  tool** (`FIGURES` there: its classes computed from the data file, its
  key, its tests): 18.1's `chemistry/periodic-table-representative-metals`,
  shaded as the section's own text classes the elements, with an alt and
  extended description written from the drawing, a Source note that says
  where the source's figure is shaded otherwise, and the footer saying so.
- **A calculation table printed as an image** (element, quantity, atomic
  mass, subtotal: 3.1 has six) becomes a Markdown table from
  `node tools/verify/molar-mass.mjs --table <formula>`, its caption kept
  with its number recomputed.
- **An illustration that shares such an image is kept as a crop** (the
  molecular model beside each of 3.1's calculation tables): a manifest entry
  of its own with a `crop` of the source image (`npm run source:media --
  --book chemistry --crops`), which the author reports and the parent makes,
  its alt describing the model alone, and the footer saying the table was
  replaced and the model kept.

The parent vendors a chapter's images (`npm run source:media -- --book
chemistry --chapter N`). The manifest guesses `photo` for every image: **set
`kind` on every figure** from the picture — a photograph is a `photo`, a
drawing, chart, structure, or labelled apparatus a `diagram`. A composite with
a drawn panel that carries information of its own (2.7's photograph beside two
ball-and-stick models) is a `diagram`; a composite of photographs is a
`photo`.

**Every alt is written from the artwork; the source's alt is never kept as
it stands.**

**A figure the source marks `class="scaled-down"` or `scaled-down-30`** — on
its `<media>` or on the `<figure>` around it — is printed at half, or three
tenths, of its native size through the manifest's `scale`; nothing is written
on the page (browser test). **One exception: a table printed as an image that
carries the class is shown at full size**, since its cells are read as text
and half size sets them under the body text. In its manifest entry the parent
writes `"unscaled": "<why>"` in place of `scale`, by hand; a re-run of
`source:media` keeps it (the table of particles on 21.2).

An image outside any captioned figure takes the answer for its shape:

| The source has | Write |
|---|---|
| a structure or diagram in running text or a worked example | a `mediafigure` where the source places it, **with no caption** (the source prints none), `kind="diagram"`, and an alt read off the artwork |
| an image in an exercise stem | the `mediafigure` directly above the item, the stem saying "the figure above" or "shown above" so the answer ledger binds the two |
| a drawing as the keyed answer ("Write the Lewis structure for…") | a `selfcheck` whose model answer is the `mediafigure` followed by one or two sentences saying what the drawing shows |
| a table printed as an image (the ICE tables of chapters 13–15) | a Markdown table transcribed from the image with every column it prints, the image dropped, and the footer saying so |

- **An image in an exercise stem**: the alt describes what is drawn and
  never states the answer.
- **A drawing as the keyed answer**: the rubric clauses come from the
  sentences after the drawing.
- **A cell that spans rows in a section's table is repeated on each row
  it covers** (21.6's exposure of 1000 rem beside its three effects), as
  an appendix's is (gate `verify:source-tables`: on a row inside the
  source's span the page prints the carried value exactly or leaves the
  cell blank; any other number there, or the value on a row outside the
  span, fails).
- **A table printed as an image**: a drawing that shares the image is kept
  as a crop ("Three exceptions" above). **A table whose cells are
  themselves drawings stays the source's image**, with an extended
  description that transcribes its cells and the footer saying so (the
  table of functional groups on 20.1: a structure and a
  ball-and-stick model in every row).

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

**A Lewis structure's alt and its model-answer sentences name every atom
by its element, say how each is bonded — "single-bonded", "double-bonded",
"triple-bonded to" — and count the lone pairs each atom HAS ("the oxygen
atom has two lone pairs"), central atom first.**

**Every Lewis structure's electrons are counted** against the species'
valence electrons. A drawing that falls short ships as the source's
image with an alt that says what is drawn and "as
the source draws it", and a Source note above the structures naming it.

A drawing answer is never converted to a multiple choice: the source keys
one structure and prints no wrong ones to offer.

**The source gate holds a drawing answer to its picture**: where a part's
whole answer is an image, the `selfcheck`'s model answer shows that image,
not none and not a neighbouring part's (gate: verify:source-keys). Where
the answer is a name AND a drawing ("ethanol [structure]", 2.4), the model
answer is the source's words carried whole, then the figure, then the
sentence about the drawing.

## Appendices

The book's thirteen appendices are reference pages: `appendices/_index.md`
(titled "Appendices", listing them under `## List of appendices`) and one page per
appendix, `<letter>-<slug>.md`, titled "Appendix G: Standard Thermodynamic
Properties for Selected Substances" and declaring `source_appendix: "G"`.
The folder takes the book's last weight, after the final chapter. `build-map`
maps each page to its module — Appendix A is the collection's first
back-matter module — and a book maps all of its appendices or none.

An appendix page has no objectives callout, no Summary, no Key terms, and
no Practice: nothing on it is graded. It is the source's tables and figures,
the attribution footer ("This appendix is adapted from …"), and nothing
else except what a rule below adds.

- **An appendix that is a table to look values up in declares `lookup:
  true`** (C–M; not A, the reference figure, and not B, which is prose)
  (the validator refuses `lookup` on any other page or a page with no
  table; it does not require it). A section's link to one opens it over the page,
  with a row filter (`assets/js/lib/shared/lookup-filter.mjs`) that reads a
  group's name in a bold first cell with the rest of the row empty as its
  whole group. So a table the lookup must filter keeps one substance to a
  row and names its groups that way.
- **No cell of a data table is typed by hand.**
  `node tools/source/appendix-draft.mjs --book chemistry --appendix G
  [--groups rows] [--unfold 3]` writes the Markdown tables from the pinned
  CNXML in the house notation; the author adds the frontmatter, headers the
  source lacks, figures, and the footer.
- **Every cell of the finished page matches the CNXML** (gate:
  `npm run verify:source-tables`). A cell the page writes differently on
  purpose is listed in the tool's `TABLE_NOTES` with its reason or its
  erratum, and the listing is removed when the page no longer differs.
- **What a page does to a source table**, each said in the footer:
  - a full-width row that names a group (an element in Appendix G, a metal
    in Appendix J) is a row with the name in bold in the first column;
  - a cell the source stacks on several lines (Appendix C's equivalents) is
    one row per line, the unit repeated — never a `<br>` between math spans
    (lint);
  - a cell that spans rows (a polyprotic acid's name) is repeated on each;
  - a table the print folds into side-by-side column sets (Appendix M) is
    one list — in order of atomic number and mass number there, since the
    print's order is its pagination;
  - a table with no header row gets column headings (Appendix C: "Unit",
    "Equivalents");
  - a formula printed as an image is typed as text; a column of drawings
    (the Lewis structures of Appendices H and I) leaves the table and
    follows it under a `## Lewis structures` heading, each a `mediafigure`
    captioned with its row's name;
  - Appendix A's periodic table is this book's own drawing ("Figures",
    "Three exceptions"), and the table of the 118 elements under it is
    written from the same data file (`node tools/source/elements-table.mjs
    --write`; `verify:source-tables` holds both to
    `data/chemistry/elements.json`). The thirty elements of the two rows
    below the main table have no group number there — "— (row of elements
    89–103)" — since they belong to no numbered group.
- **Notation in a table cell.** A formula in a text cell is Unicode
  (`Al³⁺(*aq*)`); a half-reaction or equilibrium the source sets in MathML
  is `$\ce{…}$`, a charge always after `^` (`$\ce{Ce^3+ + 3e^- -> Ce}$`); a
  power of ten is math with its coefficient; a unit with a negative
  exponent is math (`$\text{J}\ \text{K}^{-1}$`), a degree sign there
  `{}^\circ\text{C}`; a minus sign in a text cell is U+2212, whatever dash
  the source typed; a micro prefix is µ (U+00B5). **A complex is set in
  `\ce`** — `$\ce{[Co(en)3](ClO4)3}$` — because Markdown reads `[…](…)` as
  a link (lint; #821).
- **Every equation in a data table is balanced by a run**, atoms and
  charge, before the page ships: a source cell that does not balance is a
  source defect.
- **A corrected cell** is printed corrected, with a Source note directly
  under the table that names every correction (a reference table has no
  key to protect), a `TABLE_NOTES` deviation, a decisions entry, and the
  erratum (Appendix C's cubic foot, 28.317 L, which the source truncates).
  **A label on a cell is a claim like its number**: "exact", "definition",
  or "approximately" is read against the section that teaches the unit
  (Appendix C's torr = 1 mm Hg is not "exact": Section 9.1 says the torr no
  longer corresponds exactly to a millimeter of mercury), and "right at the
  book's precision" does not make a false "exact" stand.
- **Two appendices follow a named authority, not the source's print**:
  Appendix A's atomic masses are CIAAW's abridged standard atomic weights
  (`data/chemistry/elements.json`), and Appendix D's constants are the 2022
  CODATA values as NIST lists them (`data/chemistry/constants.json`,
  written to the page by `node tools/source/constants-table.mjs --write`,
  each to the count of figures the source prints in that place). Both
  files are copied digit for digit from a fetched page kept under
  `tools/fixtures/` and pinned by a test — never typed from memory — and
  each page's Source note and footer name the authority.
- **In Appendices E through M a stale value is not a defect**: those tables
  are the data the later chapters' keys are worked from, so a value an
  outside table now gives differently stays as the source prints it. **A
  value that belongs to another reaction or electrode is a defect, not a
  stale value**, and is corrected on every page that prints the row, with
  a Source note (Appendix L and 17.3: −0.3505 V, the lead-amalgam
  electrode's potential, printed for PbSO₄/Pb).

## Knowledge checks

The rules are `docs/knowledge-check-playbook-chemistry.md`, this book's
edition, and a check is run from `docs/briefs/chemistry/kc-run.md`. What
was decided:

- **One check per block of chapters, seven pages**: chapters 1–3, 4–5,
  6–8, 9–11, 12–15, 16–17, and 18–21. Blocks follow the content, and uneven
  blocks are accepted where chapters belong together; the edition's
  "Placement" has each block's file and weight.
- **Quota**: each section of a block carries two or three items, at least
  one of them auto-graded (lint:
  `BOOK_RULES['physical-sciences/chemistry'].knowledgeCheck`, which also
  lets a check carry `fillin`s). By block that is 34–51, 16–24, 30–45,
  34–51, 42–63, 22–33, and 50–75 items.
- **Where the items come from**: a graded item needs a source key ("Graded
  items"), and every keyed exercise and Check Your Learning is spent on the
  section pages, so **a calculation item re-asks a worked example's own
  question and keys the answer its Solution prints**; the other items are
  written from the module's glossary, summary, and sentences. The unkeyed
  exercises are not a pool: that would be an author-derived key. A
  fill-in, a formula, or an equation on a check is a worked example's
  question keyed with what its Solution prints (gate: `npm run kc --
  sources`).

## Completion audit

**When the book's last section and last Knowledge Check have landed, a cold
random sample is the completion measure, and no book-wide re-review or alt
pass follows it.** The draw is seeded and stratified by Knowledge Check
block: 20 graded items (kinds in proportion), 5 selfchecks, and 9 figures
a block. One fresh Opus checker a block does all of its cold work first
and writes it down — the blind solver's method on masked pages
(`solve:emit --pages-out`, `docs/briefs/chemistry/solve.md`), each
selfcheck answered from the masked page, each image inventoried before its
alt, `longdesc`, or caption is read — and only then opens the live page and
the raw CNXML. The parent grades the answer files with `solve:compare`,
types every "also defensible" answer into the live grader, and verifies
every flag on the module or the image; a fix follows
`docs/re-review/README.md`. The audit also runs `npm run source:check --
--bundle chemistry-bundle`, which must locate every section, objective, and
heading, and `node tools/build/check-external-links.mjs
content/physical-sciences/chemistry --register
data/verification/external-links.json`, after which every address that
does not answer is a row of the register.

## What is still open

- `verify:source-tables` holds a section page's tables only to the
  source's rows and the numbers of their numeric cells; their other cells
  are read by the author and the checker.
- Item forms no text field reads stay a `selfcheck`: a drawing, a part
  with more than one right equation (`open-equation`), the quantum-number
  sets of several electrons at once (`quantum-numbers`), a fraction with no
  exact decimal (`probability`), a value that needs a construction drawn
  by hand (`graph-reading`), and a part the answer marks in bold
  (`bold-marked-part`). Every form that "Not read by these forms"
  ("Formulas and equations") names has its own section.
- On an appendix's own page a long table's header row scrolls out of view
  (a sticky header needs a table render hook, which would change every
  table on the site); opened from a section, the heading row stays.
- No gate reads a number that one section item's stem prints against another
  fill-in's key: 5.3's Exercise 29 and a Check Your Learning each print part
  of the other's key (the 66.4 kJ of N₂ + 2O₂ ⟶ 2NO₂); the run facts rule
  where the two items sit.
- A number field answers a flipped exponent sign or a metric-prefix slip
  (nm typed for m) with a bare "incorrect".
- An uncaptioned inline diagram cannot be set at text scale (the manifest's
  `scale` is the only size control).
- No lint reads: a text-in's plain word key repeated in a Source note
  (measured and rejected as a rule; the checker's to catch); a
  hint whose equation gives the wrong sign in a way no pattern shows ("the
  same heat as in the example"); a dash-hyphen before an ordinary word; a
  figure that lacks the scale a hint needs (the checker and the render
  reader read it against the image); a key the figure screen cannot see (a
  table value under a stem with no data, an arithmetic slip at the right
  figure count).
- Not yet built: a `verify-section` mode that runs both source gates and
  the leak reading on one page; the fact half of the run facts and the PDF
  index range scripted.
- No gate reads a self-check's model answer against a later fill-in's key
  on the same page (9.2's syringe readings).
- No lint reads a quantity symbol set in Markdown italics (`*h*`, `*P*`)
  in running text.
- The landing footer's standing clauses (chapter outline, splash pointer)
  are held by no template.
- `solve:compare` counts an answer written one figure short of the form as
  agreeing; a figure-count disagreement is only in the solver's note.
- No lint reads a hint that relies on a constant only another section
  prints.
- No lint reads an item bound to a figure by a phrase of its hint alone
  ("from the plot"); the solver's packet shows the binding.
- No lint reads a display that strikes K⁻¹ and leaves its partner K
  unstruck (9.3's gallium example).
- No lint compares a symbol's notation between a self-check's question and
  its model answer (`$Z$` against Z).
- No gate evaluates the numbers of a display chain on a page of this book
  (9.4's √15.872 = 4); `tools/lint/printed-arithmetic.mjs` does on the
  Physics pages.
- `verify:replay` passes a stem number typed back with fewer figures (40
  for the stem's 40.0) as a coincidence.
- `chemistry-shapes.mjs` reads a keyed answer that opens "Yes," or "No,"
  as a sentence, not the `yes-or-no` row (18.1 printed 11).
- No lint reads an added question that presumes a yes/no choice's answer
  (19.3 printed 45's "Which isomers does it have?"): a page cannot tell an
  added sentence from the source's without the CNXML.
- **What `kc sources` does not hold on a Knowledge Check**:
  - the gate confirms any number a
    Solution prints, an intermediate included (11.3's Henry's-law constant
    under the solubility stem), so the final value is the checker's to hold;
    and it cannot split a question whose letters sit inside one sentence
    ("What are the (a) mole fraction and (b) molality of …", 11.4), so that
    example's part (a) is refused — the author took another example;
  - 15.1's "effect on" choice is not
    judged (the Solution names its ions in words); an intermediate under a
    closing that names no symbol ("Enter [PCl₃] in mol/L.") is confirmed;
    and an example that leans on an earlier one ("the reaction described in
    …", 12.4's half-life) cannot be held when its data are restated — that
    example was not used;
  - four more limits met by the probe on examples the parent ruled out (the
    ice example's choice and fill-ins, 16.4's corrected 9.7 kJ/mol, 17.7's
    numbers split by the source's MathML) are in
    `docs/history/chemistry.md`, "Knowledge Check 6";
  - a Solution that prints two counts of one particle before one name ("11
    electrons. The cation has 10 electrons.") has both confirmed. No module
    of this book or of University Physics Volume 1 has the wording.
