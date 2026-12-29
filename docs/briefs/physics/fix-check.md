# Fix check — brief (Physics 1)

You are an **independent checker who wrote none of these pages**. After each
page's checker read it, two rounds of edits — the checker fixes and the
parent's rulings — rewrote hints, stems, rubrics, Source notes, and footers.
Only their authors have read the new text. You read it once, before the
blind solve. `SP`, the pages with their module ids, and the rulings file or
files are in your task.

Repository root: `/Users/derek/athenaeum-populi`. **Do not edit any file**
except your report (path in your task, `$SP/fix-check-chNN.md`), which you
append to as you go. **Never run a git command, not even a read-only one. Do
not spawn sub-agents.** No `npm test`, build, or `source:*`. **Never read or
grep `$SP/parent-only/`**, the authors' ledgers (`$SP/ledger-*`), or the other
readers' reports. **In `$SP` you open only** this brief, the rulings, the run
facts, and your own files; a file you opened beyond these is named at the top
of your report.

Read first: `docs/briefs/physics/checker.md` (its hint, leak, and
Source-note checks — do NOT redo the whole pass), the rulings,
`$SP/run-facts.md`, `docs/subjects/physics.md` "Answer shapes", "The figures of
a measured key", "Worked examples and body claims", and "The footer", then in
`docs/subjects/physics-inherited.md` "Stems", "Hints", "Selfchecks", "Source defects
and Source notes", and "The footer".

## What to read, on every page

1. **Every hint, key covered**: does it state the key, the fact that decides
   the item, a sign or quadrant, or the arithmetic on the item's own
   numbers, or point at the one sentence that prints the whole answer?
2. **Every stem a ruling reworded**: does its closing name the quantity, the
   unit, the place, and an angle's reference; do the options and the key
   still match the module; does each "previous item" and "figure above"
   point at the right thing; is an added sentence only on items that need
   it?
3. **Every rubric that was rewritten, or whose model answer was**: each question
   the stem asks has its clause; each clause a whole statement that checks
   something, a run of the model answer's words (lint `isWordRun`); can the
   model answer meet every clause; for a "Sample answer:", the criteria sentence's
   clauses, not the sample's details.
4. **Every `*Source note:*`**: true, says what the source prints, placed after
   its paragraph, figure, or item, or inside the model answer it speaks of —
   and, beside an unanswered item, says only THAT the answer differs, so no key
   can be worked out. **Read it against every item near it too, a yes-or-no
   question included**: a note may not settle
   one. Recompute each number and rework each direction it corrects. **Open
   the image a note describes and test the note on every part of it. Read a note
   that speaks of an example, one inside a model answer too, beside every part of
   that example**. A note that can be read two ways is a finding. **After a
   corrected number, read the sentences that use it**, to the end of the example.
5. **Every footer `Changes:` clause against the page as it stands**: true, each
   departure you can see named, no key printed, counts right. A lint refuses
   the key or an `accept` member of a `textin` with no `answerForm` in a footer
   (`tools/lint/footer-text-key.mjs`), and another a multiple choice's key of
   three words or more, or with a word of six letters or more, written with no
   comma, period, slash, or math, that its own
   question does not print, in a quotation or in a clause that names one
   multiple-choice item (`footer-prints-choice-key`). The reader still reads a
   footer for any other multiple choice's key ("Yes", "up", "zero") and for a
   key said in other words.
6. **Any place one page now does what another does differently.**
7. **Every amendment at the end of the run facts**, against the playbook rule it
   names: a decision that breaks its rule, or gives one key two forms, is a
   finding.

## Output

Per finding: the page, the line, the exact OLD text, the exact NEW text, and
why, so the parent can apply it as written. Judgment calls go in a separate
list, each with its NEW text. Open with what you checked and found right.
**Final message: ten lines at most** — the count of proposed changes by page
and the most serious.
