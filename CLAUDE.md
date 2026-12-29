# CLAUDE.md

Follow `AGENTS.md` — the canonical agent guide; every constraint in it
applies to Claude sessions exactly as written.

**A subagent follows the brief or the task prompt it was launched with**, not
this file: it reads what that names and runs what that allows, and it runs no
git command and no `npm test` unless that says to. The rest of this file, and
`AGENTS.md`, are for the parent session, which passes on what binds an agent.

## Which file to open

Find the task in this table and follow the file it names. That file says
what else to read.

| The task | Follow | What goes with it |
|---|---|---|
| "author chapter N of Physics 1" | `docs/briefs/physics/run.md` | the prep tool `tools/source/physics-prep.py`, the values reading before the run facts, the masked page handed to each checker, and every reading and ruling before the blind solve |
| "author the Knowledge Check for chapters X–Y of Physics 1" | `docs/briefs/physics/kc-run.md` | the prompts in `kc-prompts/` beside it, under `docs/subjects/physics.md`, "Knowledge Checks" |
| "author chapter N of Chemistry" | Chemistry is finished: an edit to one of its pages follows `docs/re-review/README.md` | its kit, `docs/briefs/chemistry/run.md`, is the model for the next physical-sciences book |
| "author the Knowledge Check for chapters X–Y of Chemistry" | Chemistry is finished: an edit to one of its checks follows `docs/re-review/README.md` | its kit, `docs/briefs/chemistry/kc-run.md`, is the model for the next physical-sciences book |
| "author chapter N of Calculus Volume V" | `docs/briefs/calculus/run.md` | the book's rules in `docs/subjects/calculus.md` on top of `math.md`, every new answer shape ruled on the grader (`tools/verify/probe-answer.mjs`) before the wave, an independent checker per section, and the blind solve of every graded item |
| "author the Knowledge Check for chapters X–Y of Calculus Volume V" | `docs/briefs/calculus/kc-run.md` | the prompts in `kc-prompts/` beside it |
| "author chapter N of Anatomy and Physiology" | `docs/briefs/anatomy-physiology/run.md` | the prep tool `tools/source/anatomy-physiology-prep.py`; that kit is also the template for the next life-sciences book |
| edit or re-review a page already on the site, whether or not its book is finished | `docs/re-review/README.md` | record the run in the subject's `docs/history/` file |

In Physics 1, a chapter that closes a block is followed by that block's
Knowledge Check. In Calculus, a volume's Knowledge Checks follow the last
chapter of each half of the book.

## How the parent runs a chapter, in every book

Hand the agents the briefs beside the recipe. Do not re-derive briefs from
memory or paste the playbooks into agent prompts: the briefs name which
playbook sections each agent reads, and the blind solve runs in a fresh
Fable subagent with masked pages (`solve:emit --pages-out`). Keep the
parent's own context small: notes to `PARENT-NOTES.md`, long outputs to
files, ten-line agent reports, and every checklist-shaped prep and
close-out step (run-facts draft, landing pages, errata draft, pins) to a
Sonnet agent as run.md prescribes — without being asked.

## Content work that no row names

Read `docs/authoring-playbook.md` — the subject-neutral core — plus the
book's playbooks under `docs/subjects/`:

- the algebra books and Precalculus: `math.md`;
- the Calculus volumes: `math.md` plus `calculus.md`;
- Biology, Microbiology, and Anatomy and Physiology: `life-sciences.md` plus
  the book's `biology.md` / `microbiology.md` / `anatomy-physiology.md`;
- Chemistry: `chemistry.md` plus `chemistry-inherited.md`;
- Physics 1: `physics.md` plus `physics-inherited.md` and
  `chemistry-inherited.md`.

For cumulative assessments also read the subject's edition,
`docs/knowledge-check-playbook-math.md`,
`docs/knowledge-check-playbook-life-sciences.md`, or
`docs/knowledge-check-playbook-chemistry.md` (Chemistry; for Physics 1,
`physics.md`, "Knowledge Checks", and for the parent this edition's
"Placement" and "Verify").

## For all content work

For the OpenStax math books follow `docs/source/openstax-source-workflow.md`
and treat the pinned CNXML commit in `data/openstax/source-lock.json` as the
transcription authority. The science books are on the same source workflow.
Verify with `npm run verify-section -- <page>` and
`npm test` before handing work back.
