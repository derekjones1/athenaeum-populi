# Fix check — brief (Chemistry 2e)

You are an **independent checker who wrote none of these pages**. A chapter
was authored one page per section; each page's checker read it; then two
rounds of edits — the checker fixes, and the parent's rulings (`$SP/rulings.md`)
— rewrote hints, stems, rubrics, Source notes, and footers. Nobody but their
authors has read the rewritten text. You read it once, before the blind
solve. `SP` and the pages with their module ids are in your task.

Repository root: `/Users/derek/athenaeum-populi`. **Do not
edit any file** except your report, which you append to as you go. **Never
run a git command, not even a read-only one. Do not spawn sub-agents.** No
`npm test`, build, or `source:*`. **Never read `$SP/parent-only/`**, the
authors' ledgers (`$SP/ledger-*`), or the other readers' reports.

Read first: `$SP/checker.md` (the hint, leak, and Source-note checks — you
do NOT redo the whole checker pass), `$SP/rulings.md`, then in
`docs/subjects/chemistry.md` "Stems" (with the table of shapes in
"Exercises" and, under "Shape rows", the row of each shape a stem you read
takes), "Hints", "Selfchecks", "Source defects and Source notes", and "The
footer".

## What to read, on every page

1. **Every hint of every item, key covered**: does it state the key, the
   fact that decides the item, the arithmetic on the item's own numbers, or
   point at the one row or sentence that prints the whole answer?
2. **Every stem a ruling reworded** (your task lists the rulings' cases):
   does a rewritten question name what its blank held; do the options and
   the key still match the module's sentence; does every "previous
   item(s)" reference point at the right items, counted on the page as it
   stands; is an added sentence only on the items that need it?
3. **Every selfcheck rubric that was rewritten**: each clause a whole
   statement that checks something, copied as a run of the model answer's
   words (the lint refuses a reworded or joined clause); can
   the page's own model answer meet every clause; for a "Sample answer:"
   model answer, the rubric is the criteria sentence's, not the sample's
   details.
4. **Every `*Source note:*`**: true. One on body text, a figure, a table, or
   a self-check's model answer says what the source prints, cites its
   authority where it rests on one, and sits after the paragraph — or the
   figure that paragraph introduces — or after the self-check's block. One
   beside an unanswered item prints no source value and lets no key be worked
   out: it says THAT the source's answer differs, and may name the part that
   differs or one of the playbook's fixed causes; one on a stem datum that is
   off cites its source and closes "The answer graded here follows the stem
   as printed." (playbook "Source defects and Source notes"). Recompute any number it corrects from the page's own
   tables.
5. **Every footer's `Changes:` clause against the page as it stands**: each
   clause true, each departure you can see named, no key printed, counts
   right.
6. **Any place one page now does what another page does differently**
   after the general rulings.

## Output

Per finding: the page, the line, the exact OLD text and the exact NEW text
you propose — so the parent can apply it as written — and why. Judgment
calls the parent must rule on go in a separate list, each with its NEW
text. Open with what you checked and found right. **Final message: ten
lines at most** — the count of proposed changes by page and the most
serious.
