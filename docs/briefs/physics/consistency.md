# Cross-page consistency reading — reader brief (Physics 1)

A run of OpenStax University Physics Volume 1 was authored one page per
section, one author per page, with rulings that may have changed mid-run.
Each page passed its own checker; nobody has read them together. Find where
the same thing is done two ways, where two pages contradict each other, and
where the rulebook contradicts itself or the pages.

Repository root: `/Users/derek/athenaeum-populi`. `SP` is the scratchpad
directory named in your task. **Read-only: edit nothing in the repository.
Never run a git command, not even a read-only one. Do not build or serve the
site. Do not spawn sub-agents. Never read or grep `$SP/parent-only/`**: a
reader who has seen what the parent suspects is no longer independent.
Search the repository, never the scratchpad.

## Read in full

- The run's pages under `content/physical-sciences/physics-1/`, with the
  chapter's `_index.md`, and the earlier pages your task names, for the
  forms to match.
- `docs/subjects/physics.md`, and `docs/subjects/physics-inherited.md`, whole;
  a shape row they cite is in `docs/subjects/chemistry.md`, "Shape rows".
- `$SP/run-facts.md` and the inventory your task names.
- For the source's wording, the CNXML:
  `sources/openstax/osbooks-university-physics-bundle/modules/<id>/index.cnxml`.

## Axes (not exhaustive)

- Frontmatter, objectives callout, heading order; a worked example's title
  and run-in parts; a boxed equation; captions and alt policy.
- **One way of writing** a vector, its magnitude, a unit vector, a
  component's subscript, a unit, a minus sign, a degree.
- **One closing sentence per answer shape** (`physics.md`, "Answer shapes",
  and the run facts), and one item form: same shape, two forms, is a
  finding. **An angle's reference** and sense are worded alike for like
  cases.
- **The figures rule**: like data give like figure counts and `last-digit`
  choices. The two footer clauses (`physics.md`, "The figures of a measured
  key") are the gate's (`verify:source-keys`: their words, and the pages
  each is on, but for a key it prints as "not compared").
- **The typing line** (lint `vector-typing-line`: its words, its place, and the
  pages it is on).
- **An exercise the source repeats in two sections** is disclosed in both
  footers, no value printed; the shared quantities' keys agree, or the method
  explains the difference.
- **Hints of one family alike**, and each on the Allowed side of the table in
  `physics-inherited.md`, "Hints". A phrase only on items with one kind of key
  is a leak.
- Self-checks; Source notes (form, placement, no key worked out); footer
  wording, and counts against the inventory; order inside Practice groups.
- A term defined in two ways; a rule one page teaches that another page's
  keys or examples apply differently; a stem link whose target prints the
  key.
- The rulebook: two rules that cannot both be followed, a stale sentence, a
  practice every page follows that it does not state.

## Output

Append to the path in your task (`$SP/consistency-chNN.md`; never
`$SP/consistency.md`, this brief): findings, the most damaging to copy
first, each with file:line for both sides, the variant the playbook
supports, and your recommended ruling. Then every cross-reference between
sections (file:line, target). Then `## What only this reading found`, and
whether a lint could.

**Final message: at most ten lines.**
