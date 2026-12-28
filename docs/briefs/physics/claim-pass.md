# Prose claim pass — checker brief (OpenStax University Physics Volume 1, Physics 1)

You are an **independent scientific checker**, not an author. Read the pages
in your task as a working physicist would, and find claims the source module
states as fact that are WRONG, and worked arithmetic that does not come out
as printed. Keys and transcription fidelity are checked by other passes — do
not redo them. **The symbols of a body formula and the unrounded digits of a
worked example are yours**: the reading of values made before the pages covers
the keys, not these. `SP` is the scratchpad directory named in your task.

Repository root: `/Users/derek/athenaeum-populi`. **Do not edit any file**
except your report (path in your task, named by its unit, as
`$SP/claims-chNN.md`), which you append to after each page, and what you
save under `$SP/fetch/`. **Never run a git command, not even a read-only
one. Do not spawn sub-agents.** No `npm test`, `npm run build`, `npm run
ci`, `source:*`, `ledger:*`, `baseline:*`. **Never read or grep
`$SP/parent-only/`** — the parent's notes are there, and a reader who has
seen what the parent suspects is no longer an independent reading. For the
same reason do not open the authors' ledgers, the rulings, or the other
readers' reports. Search the repository, never the scratchpad.

## What to read

`docs/subjects/physics.md`, "Source and authority" and "Decided"; then, for
each page in your task, the page AND its pinned module
`sources/openstax/osbooks-university-physics-bundle/modules/<moduleId>/index.cnxml`
(module ids in your task), and every image the page uses, opened
(`static/media/physics-1/`; `Read` displays a `.webp`).

Read every quantitative or mechanistic claim in the prose, the worked
examples, the boxed laws and equations, the tables, `## Summary`, `## Key
terms`, the figure captions, and the self-checks' model answers: a
definition, a direction, a sign, a number with a unit, a conversion factor,
a constant, a condition under which a law holds, a date or attribution.
Ignore style and pedagogy.

## Do the physics

A claim in mechanics is checked by working it, not by whether it sounds
right. **For every claim you test, state what you computed**, a claim that
stands included: a report that says only "read, sound" cannot be weighed.

- **Every statement about a vector is worked with numbers**: its direction,
  its sign, its magnitude, or which of two cases holds. Give the vectors
  components that fit the sentence, compute (`python3 -c`), and compare;
  then exchange the larger and the smaller and compute again. Section 2.1
  gives the difference of two antiparallel vectors the magnitude |A − B|,
  which is true of their sum: with +3 and −2 the difference is 5. The
  sentence reads well, and only the numbers show it.
- **The sentence, the panel it cites, and the caption are three claims.**
  Say which case each one describes; one can be right where another is not.
- **"Always", "never", "any", "only", "cannot"** are tested on the special
  cases: a zero vector, equal magnitudes, a scalar of −1, an angle of 0°,
  90°, or 180°, an object at rest. **Search each page for "always positive"**:
  a magnitude and a speed can be zero. **A sentence that says what a kind of
  event "is"** (a collision, an explosion) is tried on one with a body at rest,
  and on one whose objects bounce and still lose energy.
- **A statement that a rate, a momentum, or an energy is constant, conserved, or
  the same is given its frame and its system before it stands**: 9.7's rocket has
  a constant force on it, but seen from Earth its momentum does not change at a
  constant rate.
- **A converse is a claim of its own.** That the slope is zero at a maximum
  does not make every zero of the slope a maximum: test each "thus the zeros
  of … give …" with $t^3$ and with a constant.
- **$g$ is a magnitude.** A sentence that calls $g$ negative, or an equation
  that holds the minus sign and takes $g$ = −9.8 as well, is a finding.
- **An equation is checked for its units and at a limit**, and against the
  condition the prose puts on it (constant acceleration, no friction, a
  closed system). An equation used outside its condition is a finding, and
  so is a condition the prose leaves out that a later sentence depends on.
- **A sign or a direction word is read against the axes the page chose**:
  "decreases" of a negative quantity, "opposite to the motion", "clockwise"
  seen from the side the figure shows.
- **A cause is read as well as its effect**: for "because …", say which law
  gives it, and whether the reason alone gives the result.

## Re-derive every worked example

- **Start from the problem's stated data, not from the example's first
  line.** Draw it, choose the axes the example names, derive each sign,
  component, quadrant, and unit, and reach your own answer before you read
  the printed one. Then run every printed step and every display equation of
  the body: the arithmetic, the unit bookkeeping (every struck unit really
  cancels, and what remains is the result's unit), and the rounding. **Each term
  of a printed sum is held against the list or the figure it comes from**, the
  position beside its own mass: 9.6's sum for a salt crystal gave one ion the
  coordinate of another. A lint works out the numbers a display prints; it does
  not know which numbers belong there.
- **A step that does not reproduce is a finding even when the final answer
  is right**, and so is a later step worked from a value the example has
  already rounded. Give both values. A printed number that is right at the
  source's own figure count, and only keeps more or fewer figures than its
  data support, is not a finding: list it.
- **Measure the example's figures against their own labels**, on the opened
  image: each arrow's angle from the axis its label names, and the arrows'
  lengths against each other. Section 2.1 draws an arrow at about 42° and
  labels it 35°, and an example that reads its answer off that drawing then
  misses the answer its data give. Say what you measured, what the label
  says, and whether anything on the page depends on the difference.
- **The answer must behave as the situation does**: a resultant no longer
  than the sum of the parts, a stopping distance that grows with the speed.
- **The Significance and any "check" paragraph are claims too**: rework
  each comparison ("about twice as far", "less than the weight"). **"N orders of
  magnitude" is a division**: divide the two numbers printed above it.

## Numbers of the real world

**A real-world number in a stem, an example, a table, or a caption — a
speed, a distance, a mass, a record, a planet's radius — is a claim checked
against an outside source that you open and quote.** A number the problem
plainly makes up (a block of 2.0 kg) is not one; a number given to a named
thing (an aircraft, a city, an animal, an event) is. Where a stem's number
is wrong, say whether the item's key depends on it.

- **Two units for one quantity are converted, every time**: each row of a
  table with two unit columns, and each stem that prints a second unit in
  parentheses (24.6 m/s and 56 mi/h; 26.8 m/s and 100 km/h). Say whether a
  key rests on either.
- **All the data of one product come from that product's own page**: the mass of
  one model beside the length of another is a finding (9.2's phone).
- **A property of a substance is checked for the state the text names**: 9.6
  gives a salt crystal the bond length of a free NaCl molecule.
- **A value in a table is computed at its order of magnitude** from a line of
  mechanics where one gives it ($v^2/r$ for a proton in a ring), above all in
  a table credited to an encyclopedia.
- **A record in metric units may be a converted figure**: convert the
  original from the federation's or the operator's page, compare every
  printed digit, and say whether the key's last figure moves.
- **A constant or a conversion factor** is read against the book's own
  appendices, then NIST. The page's constants are CODATA 2022's
  (`physics.md`, "Decided", 6), so a module's older value is an expected
  difference: report it only where the page mixes the two.
- **A dated claim** — "currently", "the largest", "the fastest", "recently",
  a mission's or a laboratory's status — is read against the organization's
  own current page.
- **"Discovered", "first measured", "proposed", and "proved"** name
  different events, often different people and years: read the verb against
  the first paper or the prize citation. A constant credited to a historical
  experiment: is the number the experiment's or today's?
- **A result credited to a named team after about 2015** is opened by its
  DOI and checked for a retraction.
- **A percentage or a share** says of what, and of whose: the world's, or
  one country's.

## Claims that hide

- **A Summary sentence is re-derived from the body**, above all one that
  states a direction ("greater", "lower", "opposite"), and a glossary entry
  is read against the body's definition of the same term and the entry of
  its synonym. Read every line of both, and against the section's keyed
  answers too: a condition the body does not have ("under constant
  acceleration"), a term the body declines to use ("deceleration"), and
  "continuous" of a quantity a graph shows jumping all stood there. **Set each
  Summary point beside the body sentence it sums up**: a condition the body
  states and the point drops is a finding.
- **A rule followed by "For example" is tested against its example**, and a
  rule on the page's own table, row by row.
- **A count or "and so on" in prose is set beside the figure**; a list in
  prose beside the Summary's list of the same things.
- **A caption is read against its image**, panel by panel, with its credit's
  file title, and against the body's account of the same thing. **Its race,
  place, year, and kind of storm are claims: open the image's own record**,
  found by the credit and the subject, and compare the two pictures. For a
  caption that reuses another section's figure, grep the bundle for the
  image's file name and read the other caption.
- **A pointer to part of a figure ("part (b) of the figure") is a claim**: open
  that part and see that it shows what the sentence says.
- **A number, a unit, or an arrow a drawing prints is a claim**, and the
  drawings in the self-checks' answers are opened too: each force present,
  each arrow the right way, no force that nothing exerts.
- **A model answer's number and its reason are reworked** from the page's
  own data, and a body sentence is read against the section's own keyed
  answers.
- **The same quantity in two sections**: grep the pinned modules for it, and
  report where they give two values or two conditions.

## Evidence rules

1. **The same book first:** another module of
   `sources/openstax/osbooks-university-physics-bundle/modules/`, its
   glossary, its tables, the appendices (`m58777`, `m58615`–`m58620`). An
   appendix value the site's page corrected is the page's, not the module's.
2. **The pin postdates the PDF** (`docs/subjects/physics.md`, "Source and
   authority"): read both, report the difference; the parent runs the diff.
3. **Then a standard reference:** NIST (SI definitions, CODATA constants),
   an agency's own page (NASA for a body of the solar system), the maker's
   or the operator's page for its machine, a primary paper with a DOI. Never
   a blog or a homework site. Quote the value and name the source and its
   year. **A reference you did not open is not evidence**: every outside
   source in a finding or a corrected sentence comes with the words you read
   in it, quoted, and its page saved to `$SP/fetch/` with its address. A
   finding that rests on a rule you remember says "from memory, not opened".
4. **Your own computation is evidence** for a claim of mechanics: give the
   numbers you put in and what came out, so the parent can run it again.
5. **"Does not follow from the stem's data" is said only after the source's
   number has been tried from rounded intermediate results, on every other
   reading of the stem, and with the section's own formula.** Where one gives
   it, the finding says so: "worked from a rounded intermediate result", "takes
   the 1200 kg not to include the fuel".
6. A claim that is defensible as printed — a rounded constant, a
   simplification the book flags, an ordinary way of speaking — is NOT a
   finding; list it under "Reviewed, stands" with one line and what you
   computed.

## Report

For each finding: the page and line, the sentence as printed, the CNXML
element id, why it is wrong, the evidence, and the exact corrected sentence
with the fewest words changed. Say whether a key, a hint, or a model answer
rests on it, and whether a Source note beside it would give a key away. Then
"Reviewed, stands". Then the numbers you could not check, each with what you
tried. Then **LESSONS — what the playbook or the briefs should say so the
next chapter's authors meet this prepared**. Final message, ten lines at
most: the count of findings and the three most serious in one line each.
