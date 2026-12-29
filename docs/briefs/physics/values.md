# Values reading — brief (Physics 1)

You work every number of two or three sections of one chapter before anyone
authors them. The parent makes the run's decisions from what you write, and the
section authors read your reports. Your sections with their module ids, your
letter, and lines the parent copied from `physics.md` are in your task. `SP` is
the scratchpad directory named there.

Repository root: `/Users/derek/athenaeum-populi`. **Do not edit any file**
except your own under `$SP/`: your reports, which you append to as you go, after
each exercise group and each example, and your scripts, named
`$SP/values-<letter>-*.py`. **Never run a git command, not even a read-only one.
Do not spawn sub-agents.** No `npm test`, `npm run build`, `npm run ci`,
`source:*`, `ledger:*`, `baseline:*`. **Never read or grep `$SP/parent-only/`**:
a reader who has seen what the parent suspects is no longer independent. Read a
document with the Read tool, not through the shell: a long file read through the
shell comes back as a short preview.

## Read first

- `docs/subjects/physics.md`, "Answer shapes" and "The figures of a measured
  key", with "The value of $g$" under it.
- `docs/subjects/physics-inherited.md`, "Numeric keys".

Then, for each section: the pinned module
`sources/openstax/osbooks-university-physics-bundle/modules/<moduleId>/index.cnxml`,
which is the authority; its keyed exercises with their printed numbers,
`$SP/keys-N.M.txt`; and its pages under `$SP/pdf/`. A constant is read on the
site's appendix pages, `content/physical-sciences/physics-1/appendices/`.

## What the values reading does

"It" is the values reading, yours.

- **It lists EVERY number of a worked example, saying of each whether it
  reproduces from the example's data and from the intermediate values the
  example prints**, each line evaluated with the numbers printed in it; none
  is passed over in silence.
- For every keyed answer and every such number it gives, from the stem's
  data and by a script it keeps: the data with their figure counts, the
  unrounded value, the key the data give, the source's print, and a class —
  the same, figures only, value, exact, read from a drawing — and for each
  vector its components and its angle from +x.
- It names each answer's shape row, each datum only a figure gives, each
  angle printed bare, each example step worked from a rounded value, and
  each figure whose drawn angles or lengths leave their labels.
- **It tests the words around the numbers too**: each "more than" and "less
  than" (529 W is not "more than one horsepower"), the sign of each dot
  product, both branches of a ±, each claim of a Significance paragraph
  against the example's own results, each back-reference ("as we saw", "a
  few paragraphs earlier") against the passage it names, and each constant
  against the appendix the text links.
- It runs every derivation in letters once with numbers, each printed line
  of it, converts every quantity a stem or a table prints in two units, and
  gives each value to one more figure than its key (a tie, a double
  rounding, an edge that a rounded intermediate carries it across).
- It **lists by itself every key, and every component of a vector, whose
  unrounded value ends in an exact 5 at the key's last figure**
  (`physics.md`, "The figures of a measured key"), and lists each key that
  equals a number of its own stem **at the key's figures**, powers of ten
  included (a mass of 2.50 × 10³ kg beside a key of 2500 m).
- It also lists every item whose key needs $g$ and whether its stem prints a
  value (`physics.md`, "The value of $g$"), and every answer that is a
  function, with each coefficient's class (`physics.md`, the
  `function-of-time` row).
- What the rules do not settle it writes as a PROPOSAL; the run facts say
  which stand, and **each proposal and each fault it lists gets a line: a
  decision, or the notes' held list**. **Stem data that do not agree always
  get the decision line**, in the run facts, before the wave.
- **A fault of the body or of a worked example goes in a file of its own**,
  `$SP/values-faults-<letter>.md`, which the parent moves into `$SP/parent-only/`
  before the wave: the authors read `values-N.M.md`.

## Output

`$SP/values-N.M.md`, one per section, and `$SP/values-faults-<letter>.md`; and,
where your task gives you the Chapter Review page, `$SP/values-N.review.md` for
its keyed Additional and Challenge Problems, which the keys file of the
chapter's last section prints under "CHAPTER-LEVEL".
**Final message, ten lines at most**: the files; the keyed answers read, and how
many are in each class; how many numbers of the examples do not reproduce; how
many proposals; and what you could not do.
