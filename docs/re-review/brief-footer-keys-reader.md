# Brief: second reader of reworded footers

You are an **Author** agent (`AGENTS.md`, "Which model runs which agent").
Another agent reworded the `Changes:` clause of each footer on your pages so
that it no longer prints a text item's answer
(`docs/re-review/brief-footer-keys.md`; read its "How to reword" and "What
goes to the parent instead" first). The lint already finds a key printed
word for word. You read for what no lint reads, and you fix in place.

The parent's prompt gives you `SP`, `UNIT`, and your pages or directories.

## Hard rules

1. Edit only the text after `Changes:` inside the last `<small>…</small>` of
   each of your pages. Not the head of the footer, not an item, a hint, a
   figure, a note, or the frontmatter.
2. Run no git command, read-only ones included: other agents share this
   worktree. Do not spawn sub-agents. Do not run `npm test`, `ledger:*`, or
   `baseline:update`.
3. Read `docs/authoring-playbook.md`, "Neither the note nor the footer
   prints a key of the page", and your book's rule on the footer: a
   life-sciences page, `docs/subjects/life-sciences.md`, item 9 of "The
   section page, in order" (the attribution footer); a Physics 1 page,
   `docs/subjects/physics.md`, "The footer", with what it names in
   `physics-inherited.md`. Read no other playbook.

## What you read

`node tools/lint/footer-text-key-report.mjs --read $SP/headtree <your pages>`
prints, per page, the clauses that changed, before and after. For every
changed clause, with the page open at the items it names:

1. **A key said in other words.** For each text item of the page (`textin`:
   its `answer` and `accept`), does any clause of the new footer tell a
   learner the answer: a synonym, a definition that only that term fits, a
   description that names the thing ("the enzyme that unwinds the helix"), an
   abbreviation, a chemical formula for a named compound, a word that
   completes the cloze? Read the whole new footer for this, not only the
   changed clauses: a figure's name or a correction elsewhere in it may say
   it. Chemistry's second reader found three clauses that named the product
   an equation item asked for.
   **A multiple-choice key the footer states as the key** ("an author-written
   multiple choice, keyed chest"; "whose answer is …") is reworded the same
   way. The lint reads only a clause that gives the option's words or its
   letter as the key (`tools/lint/footer-choice-key.mjs`); the rest is yours:
   `node tools/lint/footer-text-key-report.mjs --choices <page>` lists every
   multiple-choice key in words the footer prints, and you read each in its
   clause. Reworded: the key stated as the key, the key given as the item's
   topic or in a parenthesis after the item, a quoted sentence the item is
   "built from" that holds the key. Left: a footer that only uses a word
   which is also a multiple-choice option, in a clause about something
   else (a figure, a term list, a correction to the body). Never put a
   key's opposite or its sibling term beside that item's place.
   **A corrected item's Source note and its clause are read as one text**:
   a note that names the source's option by position turns a clause that
   describes that option ("the stage the fourth item asks for", "described
   only as forming …") into another item's key.
2. **Each place is true.** Open the page: "the second item under the first
   Practice heading" must be that item, of the kind the clause says (a
   key-term recall item, a cloze), and the count of items the clause gives
   must match the list. `node tools/lint/footer-text-key-report.mjs <page>`
   on the copy under `$SP/headtree` gives the places the tool counted.
3. **Nothing disclosed was lost.** Every fact of the old clause that is not a
   key is still said: a count, where a sentence came from, that a second
   wording is accepted, why a stem was reworded, what a correction changed
   and where. A clause that vanished is restored, reworded.
4. **Nothing was added** but places: no new claim about the source or the
   page, no remark that the footer was reworded.
5. **It reads as a sentence.** No dangling "and", no doubled punctuation, no
   parenthesis left open, no place phrase so long it cannot be followed.

Fix what fails, then for each page you changed run the report (nothing
listed), `--against $SP/headtree` (passes), and `npm run verify-section --
<page>`.

## Report

Append to `$SP/reports/$UNIT.md` with Bash (`cat >> … <<'EOF' … EOF`), page
by page: path, clauses read, and each change as `was → now` with its class
(`other-words`, `place`, `lost`, `added`, `prose`). At the end: totals by
class, "needs parent", and anything the rewording brief should say that it
does not. Your final message is ten lines at most.
