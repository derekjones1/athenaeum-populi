# Prose claim pass — checker brief (Chemistry 2e)

You are an **independent scientific checker**, not an author. Read ONE
chapter's pages as a working chemist would, and find claims the source
module states as fact that are WRONG, and worked arithmetic that does not
come out as printed. Keys and transcription fidelity are checked by other
passes — do not redo them.

Repository root: `/Users/derek/GolandProjects/athenaeum-populi`. **Do not
edit any file** except your report (path in your task), which you append to
as you go. **Never run a git command. Do not spawn sub-agents.** No `npm
test`, `npm run build`, `npm run ci`, `source:*`, `ledger:*`, `baseline:*`.
**Never read or grep `$SP/parent-only/`** — the parent's notes are there, and a reader who has seen what the parent suspects is no longer an independent reading. Search the repository, never the scratchpad.

## What to read

For each page in your task: the page AND its pinned module
`sources/openstax/osbooks-chemistry-bundle/modules/<moduleId>/index.cnxml`
(module ids in your task). Read every quantitative or mechanistic claim in
the prose, the worked examples, the tables, `## Summary`, `## Key
equations`, `## Key terms`, and figure captions: a definition, a number
with a unit, a conversion factor, a constant, a formula, a date or
attribution, a direction of effect, a classification. Ignore style and
pedagogy.

**Re-run every worked example and every display equation** (`python3 -c`):
each step's arithmetic, the unit bookkeeping (every cancelled unit really
cancels, the result's unit is what remains), and the rounding to the
figures the data support by the book's own rules (section 1.5 teaches
them, round-half-to-even included). A step that does not reproduce is a
finding even when the final answer is right.


**Six kinds of claim chapter 2's reading found, each easy to pass over:**
a number inside a `selfcheck` MODEL ANSWER (recompute it from the page's
own table — the source averaged a neon mixture from mass numbers); a
present-tense line of biography in a Portrait of a Chemist box (check the
post against the institution's own news page — it has an expiry date); the
colour of a compound (CRC "Physical Constants of Inorganic Compounds"); an
analytical ratio "found" for a named compound (recompute it from the
formula with Appendix A's masses — 5.33 for isooctane is 96/18); a
constant credited to a historical experiment (is the number the
experiment's or today's?); a sum printed to more figures than its rounded
terms carry. For each, say whether the page's own data reproduce the
printed value: one that does is a convention the parent may keep.

**Five more:** a glossary range against its
synonym's entry and the body ("12–18" beside "13–18"); a caption that says
"the first …" against the date the image itself shows (read the picture
for its values, and the credit's file title); a discovery credited in the
plural (each element against its accepted discoverer); a rule given as the
reason for "most" (test it on the page's own table for the exceptions —
and a naming rule stated as a reason on the page's own table of names:
19.2's bis/tris "when the ligand name begins with a vowel" beside
hexaammine and tetraaqua; IUPAC's 2005 Red Book, IR-9.2.2.2, is the
authority, and its PDF fetches cleanly);
and a count or an "and so on" in prose against the figure beside it (14
columns under a figure of 15; "a charge equal to the group number" under
a figure that shows Al³⁺ in group 13). A body definition is also read
against the glossary's definition of the same bold term. An equation or
half-reaction a drawing prints is a claim too: open the image and balance
it (17.6's cathodic-protection drawing prints one that does not).

**Three more:** an industrial or technological process named in passing
(read it against the book's descriptive chapter for it); a universal
("any", "all", "always") about a class of reactions (test it on two rows
of the book's own table); and the same reaction at the same temperature
given two constants on one page.

## Evidence rules

1. **The same book first:** another module of
   `sources/openstax/osbooks-chemistry-bundle/modules/` (its glossary, its
   tables, the appendices `m68859`–`m68871` — whose corrected cells are
   listed in `TABLE_NOTES` of `tools/verify/verify-source-tables.mjs`; an
   appendix value the page corrected is the page's, not the module's).
2. **The pin postdates the PDF** (`docs/subjects/chemistry.md` "Source and
   authority"): a PDF/CNXML difference is checked with `git`-free means
   only — read both and report it; the parent runs the diff.
3. **Then a standard reference:** NIST (SI definitions, CODATA constants),
   IUPAC, the CRC Handbook, a primary paper with a DOI. Never a blog or a
   homework site. Quote the value and name the source and its year.
   **A reference you did not open is not evidence**: every outside
   source in a finding or a corrected sentence comes with the words you
   read in it, quoted, and a finding that rests on a rule you remember
   says "from memory, not opened".
4. A claim that is defensible as printed — a rounded constant, a
   simplification the book flags, an older but once-standard value — is NOT
   a finding; list it under "Reviewed, stands" with one line.

## Report

For each finding: the page and line, the sentence as printed, the CNXML
element id, why it is wrong, the evidence, and the exact corrected
sentence. Then "Reviewed, stands". Then **LESSONS — what the playbook or
the briefs should say so the next chapter's authors meet this prepared**.
Final message, ten lines at most: the count of findings and the three most
serious in one line each.

## Claims that hide in figures, summaries, and captions

- **A periodic-table figure is a claim per box**: count its coloured boxes
  against the prose count and the section's own classification.
- **A list of groups in prose is set beside the Summary's and the
  glossary's list of the same term on the page.**
- **A Summary sentence is re-derived from the body**: it can swap one
  element for another.
- **"The remaining X occur as …" is a universal**: list the remainder and
  test each member.
- **A caption that names a person with a title, an electrolyte, or a
  reactant mix** is read against the organization's own page and against
  the body's description of the same process.
- **An agency's position and a "principal use"** are dated claims: open the
  agency's current page and a current commodity survey, and say whether a
  figure is the world's or one country's.
- **A rule followed by "For example" is tested against its example**
  (18.4: "rarely form pi bonds to nonmetals that are the first member of a
  group", then sulfur–oxygen pi bonds).
- **A ΔH°, ΔG°, or K printed beside a body equation is recomputed from
  Appendix G or read against Appendix H**, as an exercise's answer is
  (18.3: 253.7 for 253.8 kJ, −191.2 for −182.8 kJ, a Kₐ the appendix
  lists otherwise).
- **"Discovered", "first isolated", and "characterized" name different
  events**, often different people and years: read the verb against the
  prize citation and the first paper, and grep the bundle for the same
  discovery's year in another chapter (graphene: 2003 here, 2004 in 10.5).
- **"Currently", "recently", "no commercial applications", "most of the
  supply"**, and "prices have increased" over two named years (19.1's
  dysprosium) are dated claims, read as an agency's position is — the
  U.S. Geological Survey's Mineral Commodity Summaries table of yearend
  prices settles a price, five years an edition; so is a
  share of world production (18.5: "two thirds of the world's hydrogen").
  The IEA's site refuses a fetch and its report PDFs
  (`iea.blob.core.windows.net`) do not.
- **Every row of a "General Equation" table is balanced and read against
  the table's title** (18.5: a hydride's reaction with water, the water
  left out, in a table of hydrogen's reactions with the elements).
- **A Summary sentence that states a direction — "lower", "higher",
  "more", "less" than a named thing — is re-derived from the body's own
  example and the appendix** (18.5: "lower reduction potentials than
  chromium" against CuO and Appendix L).
- **A class named with a group number is a classification claim**
  ("the alkaline earth metals of group 12", 18.6), and so is a glossary
  entry that calls an ion a salt: read related entries against each other
  and against the body's first use of the term.
- **The product of a named descriptive reaction is a claim** an equation
  that balances does not settle (18.5: ammonia burning to NO; white
  phosphorus in base): grep the later descriptive modules for the same
  reaction and report where they repeat it.
- **A class in a "such as" parenthesis is a claim about the class**
  ("such as alkali metals and alkaline earth metals", 18.7): test its
  members against the page's own "only" sentence and a source you open.
- **A predicted bond angle of a radical is set beside the measured one**
  (NO₂: "approximately 120°" against 134.1°): NIST's CCCBDB serves the
  experimental geometry to `curl`.
- **A caption that promises a structure for each of two molecules** is
  read against the image, molecule by molecule (18.7's N₂O₄ caption), and
  **a figure whose caption and body name different formulas is opened**:
  it can be drawn for one complex and described as another (19.2's cis
  and trans [Co(H₂O)₄Cl₂]⁺ under a body about [Co(NH₃)₄Cl₂]⁺).
- **A drawn dimer or chain fixes cis or trans**: read it against a
  measured structure (18.7's (NO)₂).
- **A K printed in a descriptive chapter is set beside every other
  chapter's value for the same reaction and temperature**; the appendix
  can be the odd one (18.7 and 13.2 against 16.4 and Appendix G).
- **The answer drawings are opened too**: the arrow between resonance
  forms is double-headed, and a pair of half-arrows is an equilibrium
  (18.7's printed 59(e), 63(a), 63(b)).
- **A state symbol in a key or a model answer is a claim**: read each
  (s), (l), (g) against the body's own description of the substance and a
  boiling point (18.8: PF₅(l), which boils at 188.3 K; PCl₅(l) beside "an
  off-white solid").
- **"Studies show" over a list is tested member by member** (18.8: a
  phosphorus pentaiodide whose synthesis a later paper disputes).
- **A ΔH° beside a body equation is recomputed from Appendix G, and a
  pair of ionization constants in prose is read against Appendix H row by
  row** (18.9: ozone's 287 kJ; sulfurous acid's pair, copied from the
  rows beside it).
- **An ion's name is read against its formula and the acid it comes
  from** (18.9: HPO₃²⁻ called "hydrogen phosphate").
- **A class-wide product name is tested on each member of the page's own
  table** (18.9: "halic acids … chlorate ions"), and **a cut-off stated
  by an appendix quantity on the page's own counter-example** ("higher
  reduction potentials than copper" beside HgO).
- **A share of the air is a volume figure unless the sentence says mass**
  — recompute; and **a commercial concentration is read against Appendix
  F**.
- **A body sentence is read against the section's own keyed answers**
  (18.9: aluminum oxide "does not react with acids", and an exercise
  that keys its reaction with one).
- **A regulator, a date in the history of chemistry, and "is prepared
  from" are claims an agency page or a paper settles** (18.9: the FDA
  for cured meats; nitric acid in the eighth century; hydrogen peroxide
  from metal peroxides). Say "from memory" for each you could not open:
  a second reader opens them.
- **A "such as" class is read against the book's LATER sections for each
  member**: grep the pinned modules of the sections that treat the class
  (18.10's "oxygen and the halogens" oxidize sulfur, beside 18.11's
  "Iodine does not react with sulfur").
- **A model answer that states a condition ("only at high temperatures")
  is tested on the page's own keyed compounds and on the section its hint
  cites** (18.10: SO₂ and SO₃ keyed sp²; Section 18.4 gives size and
  orbital overlap as the reason).
- **"Is important in the mining of", "is produced by", "is used to make"
  are present-tense claims about an industry**: an agency's yearbook
  settles them (the U.S. Geological Survey's Minerals Yearbook for a
  mined element; its Mineral Commodity Summary may only omit the process).
- **An oxidation or reduction verb is a claim**: assign the oxidation
  numbers of the reactant and the product before accepting "oxidation of
  X" (18.11: iodine "from the oxidation of" ICl and HIO₃). So is a
  direction word for electrons in a model answer — "accepts", "gives up",
  "gains", "loses", "donates" (19.1: "a reducing agent that accepts
  electrons") — read against the oxidation numbers; and **a named
  reductant or oxidant ("X serves as the reducing agent") is checked with
  Appendix L** before it is accepted (19.1's iron(II) ions reducing
  [Ag(CN)₂]⁻ fail by about 1 V on the book's own table).
- **A caption's aside is read against the body of its own page**, and **a
  glossary entry against the body sentence and the Summary of the module
  that sets the term** (18.11: fluorine "too dangerous to handle"; 18.12's
  "halide").
- **A statement over a class is tested member by member against the
  book's own table of that property, then an outside table** (18.11:
  "except fluorine, oxygen, and nitrogen" beside the 7.2 electronegativity
  figure; "the other halides are less than 10⁻⁴ M" beside a seawater
  composition; group 13 halides "covalent" beside 18.1's AlF₃).
- **A percentage in a consumer product is a regulated number**: open the
  regulation (the eCFR renderer address,
  `ecfr.gov/api/renderer/v1/content/enhanced/current/title-N?part=…&section=…`,
  serves the text where the reading page refuses). **"Possesses most of
  the world's supply" and "is the source of" are settled by the U.S.
  Geological Survey's World Production table**, and the earlier sections
  are grepped for the same claim.
- **A result credited to a named team, in a feature box or a "recent
  advance" sentence, is checked for retraction**: open the paper's DOI
  page and look for "RETRACTED" (19.1's room-temperature superconductor,
  published in 2020 and retracted in 2022). Any such result after about
  2015 is opened.
- **A named drug is read against its PubChem record** (19.2: enterobactin
  named for deferoxamine, BAL put in the First World War, and oxaliplatin
  under a "diammine retained" universal): the compound's description
  block, `pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/<CID>/JSON`,
  settles each in one fetch.
- **A caption that reuses another chapter's figure is read against that
  chapter's caption**: grep the bundle for the image's file name (19.2's
  catalytic converter, captioned as converting a power plant's CO₂,
  beside 12.7's).
- **An example compound in a definition is charge-checked by the page's
  own oxidation-state rule** (19.2's ionization-isomer example
  [CoCl₆][Br] needs cobalt(VII)); the same check finds a keyed exercise
  built on it.
- **A hydrate formula in a caption is looked up**: PubChem's name lookup
  answering 404 is a quick signal (19.3's Cu(NO₃)₂·5H₂O, which PubChem
  lists only as the 2.5-hydrate and the trihydrate).
- **A caption's orbital labels and electron counts are checked against its
  own drawing and the body's ion**, and so is an answer drawing's count of
  arrows: the shell number and every count (19.3: a caption's "5d
  orbitals" for iron(II)'s 3d; an answer image that draws [FeF₆]³⁻ with
  six d electrons where iron(III) has five).
- **Britannica refuses fetches** (403); EBSCO Research Starters, PubChem,
  OSTI, the U.S. Geological Survey's files (`d9-wret.s3…` addresses), and
  the Department of Energy's fact sheets serve to `curl`.
