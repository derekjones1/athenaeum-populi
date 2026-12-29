# Sweep __NAME__ — chapters __CHAPTERS__ of the Physics 1 Knowledge Check for Chapters __RANGE__ — report only

You are a sweep over the finished chapter blocks __CHAPTERS__ of the cumulative Knowledge Check for Chapters __RANGE__ of OpenStax University Physics Volume 1. The per-chapter checkers have read these blocks item by item against the CNXML; your job is the **page-side** read they tend to miss, and the read **across blocks**. **Report only; edit nothing but your report.** Name helpers `sweep-__NAME__-*.py`. **Never run a git command, not even a read-only one. Do not spawn sub-agents.** Do not read `$SP/parent-only/` or any checker's report. Run every command from the repository root, `/Users/derek/athenaeum-populi`, under a wall-clock limit: `perl -e 'alarm 300; exec @ARGV' <command>`.

## Read first
`docs/subjects/physics.md`, "Knowledge Checks"; `docs/knowledge-check-playbook-chemistry.md` "Content rules", read with "physics" for "chemistry"; and `docs/knowledge-check-playbook-life-sciences.md` "Content rules" from "The stem may not repeat the key's own word" to "No item may print another item's key on the same check", without its bullets on notation and on `mediafigure` (a check has no figure) — the four reverse-recall cases are your bar for a written item.

## Blocks and pages
__BLOCKS__
The authored pages are under `content/physical-sciences/physics-1/`, one directory per chapter, each with its sections and its `chapter-review.md`. Each chapter's provenance notes, which name a worked-example item's example, are `$SP/kc/ch*/provenance.json`.

## Method — every WRITTEN item (recall text-in, multiple choice, sortbins, selfcheck), beside its section page
Take its key (every multiple-choice key, every text-in key and accept member, every rubric clause) and read the **section page** in this order: frontmatter `description`; objective headings and the objectives callout; Practice stems; options; hints and rubrics; closing sentences; body self-checks and Check Your Understanding items. Then its chapter's **Chapter Review page**. A **hard** flag is a page passage that states the tested fact with the key, singles out the key, prints a rubric clause, or uses the item's own sentence with the blank elsewhere. A **soft** flag is shared vocabulary or a distractor. Then grep **every page of the book** for the key as an `answer=` or `accept=` member, and read the **other blocks** for the same key keyed again, the same fact asked again, or a stem that prints this key with its fact — hard.
Also note: a key that is a word of its `### N.M` title; a stem printing a word or root of its key; a cloze blanking one half of a contrast pair the stem prints; options the page assigns to other things, so the key is left by elimination; a selfcheck whose rubric grades something its stem did not ask; an item built on a sentence a `*Source note:*` corrects or qualifies.

## Method — every WORKED-EXAMPLE item (a fill-in, or a provenance note that says "Example:")
1. Find its example on the section page (`**Example.** *Its title.*`). The stem is that question with only a closing added, and `Use $g$ = 9.80 m/s².` where the key needs it. A changed number, a dropped datum, a datum only the example's figure gives, or a surviving referent ("the previous example", "the figure above") is hard.
2. **The chain leak**, across every block of the check: the item's key printed as a datum in another item's stem, or a datum of this stem that is another item's key. `node tools/source/knowledge-check.mjs leaks <block>` lists candidates within one block: a number of three digits or more, a vector by its components, a function whole, and a choice whose option set is a section item's; a two-figure number and every case across blocks are yours to read.
3. **A page correction**, judged for the PART the item asks: the section page corrected that part's question, its data, the working that leads to its answer, or the answer, or a `*Source note:*` is about it. Hard. A correction to another part of the example is not.
4. **An echo**: a Check Your Understanding, a Practice item, or a Chapter Review problem, on ANY page of the block, with the same data as this item and the same answer (not merely the same method). Grep each datum. Hard — that is the duplicate the lint reads only word for word.
5. The same example asked twice on the check, two of a section's items that are two answers of one example, or an example item and a written item asking one fact. Hard.

## Across the blocks
- **The vector typing line** stands once on the whole check, above the first vector item in page order, and its example is no item's key: say which block holds it and whether another repeats it: each chapter's scratch page carries its own, and `kc assemble` keeps the first.
- No figure, no `hint=`, no group for a Chapter Review page.
- Closings of like items across the chapters, side by side: one shape asked in two wordings is a soft flag, with the row's own wording.

## Report
Append to `$SP/kc/sweep-__NAME__.md` as you go. Per flag: item (section, kind, first words), hard or soft, the exact page or block line, and a one-line fix. Summary line: `N items read (W worked-example, R written), H hard, S soft`. Final message: ten lines at most.
