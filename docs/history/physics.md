# Physics — history

Dated narrative for `docs/subjects/physics.md`, which keeps only what is
operative. One section per run.

## Pinned and scaffolded (December 23, 2026)

Derek chose University Physics as the next book the day the Calculus
volumes closed, and asked that the site call the volumes Physics 1, 2, and
3. This run did the first steps only — the pin, the scan, and the
scaffold — and stopped for his review before the pilot.

### What was done

- **The pin.** `university-physics-bundle` in the lock, at upstream
  `12ebc76d` (December 8, 2026), scoped to the Volume 1 collection (124
  modules). Only Volume 1 is in the lock; Volumes 2 and 3 are added when
  each begins, as the Calculus volumes were.
- **The baseline.** The PDF's creation stamp (20:44 UTC, April 27, 2026)
  is three minutes earlier than the day's last upstream commit, `4e253dc3`
  (20:46 UTC), which would have made `ffa5d69b` the baseline by the clock.
  The commit's one change — a space before the *F* in "the force *F*",
  Section 10.8 — is in the PDF (page 507, word boxes two points apart, the
  page's ordinary word gap), so the baseline is `4e253dc3`.
- **The scan**, recorded in `physics.md`, "What the scan found".
- **The scaffold.** The cover `content/physical-sciences/physics-1/_index.md`
  titled "Physics 1", with the 17 chapters of the two units under Planned
  contents; the card on the physical-sciences shelf; the map's entry
  (`physics-1: scaffolded — 0/17 chapters, 0/99 sections mapped`); the
  decisions file's target commit; the parser's four `review-…` section
  classes; the lock and map tests.
- **The documents.** `docs/subjects/physics.md` (scan-stage), and the
  pointers in `AGENTS.md`, `CLAUDE.md`, `README.md`, the playbook's Scope,
  and the source workflow.

### What the scan turned up that the earlier books did not have

- Three kinds of material belong to a chapter and to no section: Key
  Equations, Additional Problems, and Challenge Problems. The CNXML keeps
  them in the chapter's last module.
- The keyed pool per section is thinner than Chemistry's: a median of 8
  keyed items, sixteen sections with 4 or fewer.
- The preface and all seven appendices are shared by the three volumes; no
  chapter is.

### For Derek

The six open decisions, each with its recommendation, are in `physics.md`,
"Open decisions": which exercises reach the page (keyed only), where the
chapter-level material goes (a Chapter Review page), figures (the source's
raster, with graphs an item reads drawn spec-first), the appendices
(reference pages, shared by the three volumes), Knowledge Checks (five
blocks), and the pilot (Sections 2.1 and 2.2).

One thing outside this book: the PDFs were moved into `sources/Math/`,
`sources/Physical Science/`, and `sources/Life & Health Science/` on
December 23, 2026, and the Chemistry, Biology, Microbiology, and Anatomy
and Physiology documents still give the old paths (`grep -rn "_-_WEB.pdf"
docs`). Recommended: correct the paths in those documents in one pass.

### Next

The pilot, after Derek's review of the decisions above.
