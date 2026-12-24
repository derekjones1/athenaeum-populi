# Brief: second reader of reworded footers

You are an **Author** agent (`AGENTS.md`, "Which model runs which agent").
Another agent reworded the `Changes:` clause of each footer on your pages so
that it no longer prints a text item's answer
(`docs/re-review/brief-footer-keys.md`; read its "How to reword" and "What
goes to the parent instead" first). The lint already finds a key printed
word for word. You read for what no lint reads, and you fix in place.

The parent's prompt gives you `SP`, `UNIT`, and your pages or directories.

## Hard rules

The same three as the rewording brief: edit only the text after `Changes:`
in the last `<small>` of a page; no git command and no sub-agent; no
`npm test`, `ledger:*`, or `baseline:update`.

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
   way, though the lint does not read it:
   `node tools/lint/footer-text-key-report.mjs --choices <page>` lists every
   multiple-choice key in words the footer prints, and you read each in its
   clause. Reworded: the key stated as the key, the key given as the item's
   topic or in a parenthesis after the item, a quoted sentence the item is
   "built from" that holds the key. Left: a footer that only uses a word
   which is also a multiple-choice option, in a clause about something
   else (a figure, a term list, a correction to the body). Never put a
   key's opposite or its sibling term beside that item's place.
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
