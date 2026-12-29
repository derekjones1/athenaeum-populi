# Run facts — Physics 1, <chapter NN, or the sections of it this run authors> (`$SP/run-facts.md`)

The parent fills this per run from `tools/source/physics-prep.py inventory
<chapter>`, the `keys-N.M.txt` files, and the raw CNXML. Everything here is a
FACT about this run or a DECISION the parent has made; a rule belongs in
`physics.md`, not here. Delete a heading that does not apply, but never a
page's `## Reading list`.

**What stands above the first `# PAGE` heading, and under "Amendments after
the readers", is every page's. A `# PAGE` block is one page's**: one for each
section of the run, and one for the Chapter Review page. A page's author and
its checker are handed the common part and that page's block at the head of
their reading files (`run.md` §1 step 12), the author after the brief and the
checker only after writing all its own answers; neither is handed another
page's block. The consistency reader, the fix check, and the rendered-page
reader open this file whole.

## Facts

- Book key `physics-1`; content root
  `content/physical-sciences/physics-1/NN-<slug>/`.
- Bundle checkout:
  `sources/openstax/osbooks-university-physics-bundle/modules/<id>/index.cnxml`.
- Sections done before this run: <…>. Section and appendix
  pages on disk, with their site paths, to link to: <…>. Everything else is
  plain text.

| Section | Module | Output file | PDF pages (p-323.png …) | Printed offset: Conceptual Questions | Printed offset: Problems |
|---|---|---|---|---|---|
| N.1 Title | mNNNNN | `01-<slug>.md` | A–B | +0 | +n |

- PDF pages are `$SP/pdf/chNN/p-323.png` and so on (the number is the PDF
  index, no leading zero; printed folio = index − 12, <checked for this
  chapter>). The ranges are the parent's first read: confirm your first and
  last page by looking. The PDF pools the chapter's end matter as "Chapter
  Review": Key Terms p-…, Key Equations p-…, Summary p-…, Conceptual Questions
  p-…, Problems p-…, Additional Problems p-…, Challenge Problems p-….
- **The printed numbers** run through the chapter, Conceptual Questions
  first, then Problems, so a section has one offset for each set: a module's
  nth exercise of a set is printed as n plus that set's offset. Check Your
  Understanding is numbered N.1, N.2, … by itself. The answer key:
  `$SP/pdf/chNN/key-918.png` to `key-<…>.png`.
- **The PDF is older than the pin.** Modules of this run corrected upstream
  since (`physics.md`, "Source and authority"): <ids, or none>. There the
  CNXML is the corrected text: follow it and do not report the difference as
  a defect.
- OpenStax page URL:
  `https://openstax.org/books/university-physics-volume-1/pages/N-M-<slug>`
  (confirm the slug against the section title).
- Footer authors: William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax.
  License CC BY-NC-SA 4.0,
  `https://creativecommons.org/licenses/by-nc-sa/4.0/`. Book details URL
  `https://openstax.org/details/books/university-physics-volume-1`.
- **Exemplars:** `tools/fixtures/physics-specimen.md` for the format of a
  Physics page;
  `content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md`
  for a construction, a vector along a line, and a list answer, and
  `02-coordinate-systems-and-components-of-a-vector.md` beside it for a
  vector item with the typing line above it, points, polar coordinates, and
  the footer: name the ITEMS by stem, and the author reads only those;
  `content/physical-sciences/chemistry/01-essential-ideas/06-mathematical-treatment-of-measurement-results.md`
  for a numeric page: the first 40 lines, then from `## Summary` to the end.
- The values reading: `$SP/values-N.M.md`, every number worked from the data
  beside the source's print. It was made before the decisions of this file,
  which win where they differ. Compute your own numbers first, then read it.

## Keys and decisions

- **The shape row of every keyed unit**, the parent's first reading, is in
  its page's block ("Shape rows"). A key that differs from the parent's value
  only in its figures is marked `figures`, and one measured on a drawing
  `drawn`, with the number of vectors its construction chains; in its value,
  sign, or direction, `VALUE`, with the parent's ruling written beside it
  before the wave. A unit no row covers is marked `NEW` and has a numbered
  decision in its block, probed with
  `node tools/verify/probe-answer.mjs --page <page> …`.
- Counts for this run: keyed units <n>; `figures` <n>; `drawn` <n>; `VALUE`
  <n>; `NEW` <n>.
- **Each decision** names the playbook rule it applies; a shape a playbook
  already fixes is not re-decided. Each was checked against the house lints
  before it was written here (a decision the lint refuses is not a decision).
  A `PILOT:` line of a brief that this run settles is answered here by name.
- **Decisions that bind every page of the run**: <each, once; or none>.

# PAGE N.M — <section title> (<mNNNNN>)

## Reading list

- `docs/subjects/chemistry.md`, "Shape rows": `number`, `explanation`

<What this page's author and checker are handed beside what both read whole:
a bullet in one of the three forms of `run.md` §1 step 9, or `- none`.>

## The module

Every count is an element count in the raw CNXML, never a grep over the keys
files.

- Objectives: K. Check Your Understanding: c, keyed c. Conceptual
  Questions: E, keyed e. Problems: E, keyed e (the rest are omitted).
  Chapter-level sets the module holds, left for the Chapter Review page:
  Additional a (keyed a), Challenge h (keyed h), Key Equations yes / no.
  Worked examples: x, noting any without a Strategy or a Significance.
  Glossary definitions: G. Tables: list. Feature boxes: class and title,
  boxed equations counted.
- Figures: stems, noting any outside a captioned figure, any in an exercise
  stem, any that is a keyed answer; **which are `apfigure`, and the item
  that reads each** (or "none").
- Interactive: each address, its destination, and whether it lands, with the
  date checked (`physics.md`, "Interactive boxes and simulations").
- Links: each section, chapter, and appendix the module points to, with its
  site path, or "not written: plain text".
- Constants or table values an item needs and the page does not print: the
  item, the value, and where it stands in the stem.
- Objectives with no keyed end-of-section exercise, or one: <names>.
- Images another page already shows, with that page (its alt is copied).
- Keyed exercises another section also asks: <both printed numbers> (each
  footer discloses it).

## Shape rows

| Unit (printed number, part) | Element id | Source key | Row | Items | Parent's value, figures the data give |
|---|---|---|---|---|---|
| <CYU 2.1 (a)> | <fs-id…> | <…> | <…> | <…> | <…> |

## Decisions

**A line every page needs, "none" written where it has none:**

1. **Figures.** Which are `apfigure`, with the item that reads each; which
   are `mediafigure`s whose printed labels are an item's givens; which are
   not drawn to their labels, with what the parent measured.
2. **Keys measured on a drawing**: per item the key, its form, the place its
   closing names, and the simulation's range (`physics.md`, "Answers measured
   on a drawing").
3. **Stems that ask several things**: per exercise, divided or repeated
   whole, the item and shape of each reply, and any question that goes in a
   `followup`. **A closing written here is `author.md` §4's or the row's in
   `physics.md`, word for word**, the unit included ("in m/s").
4. **"Explain" with no explanation in the source's answer**: the exercises
   where it is not asked.
5. **Angles**: per bare angle, the reference and range its closing pins.
6. **Keys whose VALUE differs from the print**, each first compared with the
   print at the print's own figures: the key, its `accept` (`physics.md`, "The
   figures of a measured key") and what its form lets through, the Source
   note, the erratum. Ties, and values that round twice across a boundary or
   that a rounded intermediate carries across it: the key and its `accept`.
   Stems that print one quantity in two units that disagree: which one the key
   uses, and the note. Stems that cannot be solved as told: the sentence
   added. A body or example fault the parent suspects is NOT listed here
   (`run.md` §2).
7. **Worked examples**: each number read from a drawing that does not
   reproduce (kept, with a note). A computed number that does not reproduce is
   HELD in the parent's notes and is not named here (`run.md` §2).
8. **The answer's own images**: each opened, and whether it is a drawing the
   item owes or the stem's figure again.
9. **Vectors**: the page's first vector item, which carries the typing line;
   any vector whose components have different figure counts.
10. **New shapes**, each probed; each working value that has no item, for the
    coverage gate's register; each key that equals a number of its own stem,
    for `SOUND_COINCIDENCES`.

# PAGE Chapter N Review (<mNNNNN>)

## Reading list

- none

## The module

<The output of `python3 tools/source/physics-prep.py review <chapter>`
(`run.md` §3).>

## Shape rows

<The table of a section's block, for the keyed Additional and Challenge
Problems.>

## Decisions

<The ten lines of a section's block.>

# Amendments after the readers

Each amendment names its page and the decision it replaces, and the decision
it replaces is struck from that page's block in the same edit.
