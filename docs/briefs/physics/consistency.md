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
- `docs/subjects/physics.md`, and the `chemistry.md` sections it takes by
  name.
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
  choices. There are two footer clauses, each in the same words on every page
  with its keys and on no page without one. For a key that differs from the
  print only in its figures and is not `drawn`: "answers are given to the
  significant figures their data support, so some differ in their last digits
  from the source’s printed answers". For a `drawn` key: "the answers to the
  exercises that call for a graphical method are given to the place that a
  careful drawing supports, which each question names, so some differ in
  their last digits from the source’s printed answers".
- **The typing line** stands once on each page that keys a vector in i, j,
  k, above its first vector item, in `physics.md`'s words; on no other page.
- **An exercise the source repeats in two sections** (two cases in 2.1 and
  2.2: the trapper, and "If two vectors are equal…") is disclosed in both
  footers, no value printed; the shared quantities' keys agree, or the method
  explains the difference.
- **Hints of one family alike**, and inside the pairs of `chemistry.md`,
  "Hints". A phrase only on items with one kind of key is a leak.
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
