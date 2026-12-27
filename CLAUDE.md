# CLAUDE.md

Follow `AGENTS.md` — the canonical agent guide; every constraint in it
applies to Claude sessions exactly as written.

For content work read `docs/authoring-playbook.md` — the subject-neutral
core — plus the subject playbook under `docs/subjects/` (`math.md`, plus `calculus.md` for
the Calculus volumes, or
`life-sciences.md` plus the book's `biology.md` / `microbiology.md` /
`anatomy-physiology.md`, or `chemistry.md`, or `physics.md` — the decisions,
the answer shapes, the authoring rules, and the gate rulings); for cumulative assessments also read the
subject's edition, `docs/knowledge-check-playbook-math.md`,
`docs/knowledge-check-playbook-life-sciences.md`, or
`docs/knowledge-check-playbook-chemistry.md`; for the OpenStax math books
follow `docs/source/openstax-source-workflow.md` and treat the pinned CNXML
commit in `data/openstax/source-lock.json` as the transcription authority.
Verify with `npm run verify-section -- <page>` and `npm test` before
handing work back.

To author an Anatomy and Physiology chapter ("author chapter N of Anatomy
and Physiology"), follow `docs/briefs/anatomy-physiology/run.md` — the
parent's recipe — and hand the agents the briefs beside it (prep tool
`tools/source/anatomy-physiology-prep.py`). Do not re-derive briefs from
memory or paste the playbooks into agent prompts: the briefs name which
playbook sections each agent reads, and the blind solve runs in a fresh
Fable subagent with masked pages (`solve:emit --pages-out`). Keep the
parent's own context small: notes to `PARENT-NOTES.md`, long outputs to
files, ten-line agent reports, and every checklist-shaped prep and
close-out step (run-facts draft, landing pages, errata draft, pins) to a
Sonnet agent as run.md prescribes — without being asked. That kit is also
the template for the next life-sciences book.

To author a Chemistry chapter ("author chapter N of Chemistry"), follow
`docs/briefs/chemistry/run.md` the same way: the briefs beside it, the prep
tool `tools/source/chemistry-prep.py`, the consistency reading every
chapter, and every reading and ruling before the blind solve. A chapter
that closes a block is followed by that block's Knowledge Check ("author
the Knowledge Check for chapters X–Y of Chemistry"):
`docs/briefs/chemistry/kc-run.md` and the prompts in `kc-prompts/` beside
it.

To author a Physics 1 chapter ("author chapter N of Physics 1"), follow
`docs/briefs/physics/run.md` the same way: the briefs beside it, the prep
tool `tools/source/physics-prep.py`, the values reading before the run
facts, the masked page handed to each checker, and every reading and ruling
before the blind solve. A chapter that closes a block is followed by that
block's Knowledge Check ("author the Knowledge Check for chapters X–Y of
Physics 1"): `docs/briefs/physics/kc-run.md` and the prompts in
`kc-prompts/` beside it, under `docs/knowledge-check-playbook-chemistry.md`
as `docs/subjects/physics.md`, "Knowledge Checks", amends it.

To author a Calculus chapter ("author chapter N of Calculus Volume V"),
follow `docs/briefs/calculus/run.md`: the briefs beside it, the book's rules
in `docs/subjects/calculus.md` on top of `math.md`, every new answer shape
ruled on the grader (`tools/verify/probe-answer.mjs`) before the wave, an
independent checker per section, and the blind solve of every graded item.
A volume's Knowledge Checks follow the last chapter of each half of the
book ("author the Knowledge Check for chapters X–Y of Calculus Volume V"):
`docs/briefs/calculus/kc-run.md` and the prompts in `kc-prompts/` beside it.

To edit or re-review a finished book's page, follow `docs/re-review/README.md`
and record the run in the subject's `docs/history/` file.
