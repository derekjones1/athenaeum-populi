# Brief: reword a footer that prints a text item's answer

You are an **Author** agent (`AGENTS.md`, "Which model runs which agent").
Your pages are finished and verified. Their footers print the answers of
their own text items, and a learner can read a footer first. You reword the
`Changes:` clause of each footer so that it prints none, and you change
nothing else on any page.

The parent's prompt gives you `SP` (the scratchpad), `UNIT` (your name), and
your pages or directories.

## Hard rules

1. Edit only the text after `Changes:` inside the last `<small>…</small>` of
   each of your pages. Not the head of the footer, not an item, a hint, a
   figure, a note, or the frontmatter.
2. Run no git command, read-only ones included: other agents share this
   worktree. Do not spawn sub-agents. Do not run `npm test`, `ledger:*`, or
   `baseline:update`.
3. Read `docs/authoring-playbook.md`, "Neither the note nor the footer
   prints a key of the page", and `docs/subjects/life-sciences.md`, item 9 of
   "The section page, in order" (the attribution footer). Read no other
   playbook.

## The loop, per page

1. `node tools/lint/footer-text-key-report.mjs <page>` lists every item the
   footer prints: its line, **its place, counted by the tool**, its question,
   its key and accept members, and each run of the footer the grader takes
   for it, with the words around it. Take every place from this listing.
   Never count items or headings yourself.
2. Read the whole footer, then reword each clause that holds a hit (below).
3. Run the report again until it lists nothing for the page, then
   `node tools/lint/footer-text-key-report.mjs --against $SP/headtree <page>`
   (it fails a page that differs anywhere but its `Changes:` clause), then
   `npm run verify-section -- <page>`. When the unit is done, `npm run lint`
   and read only the lines that name your pages.

A rewording can make a new hit: a heading's title you quote, or a word you
chose, may be another item's key. The second run of the report is the check.

## How to reword

The clause must still be true, must still disclose everything it disclosed
that is not a key, and must not give the key in other words.

- **A list of added items that names each by its answer** becomes the count,
  the kind, and the place, with every other fact kept: where the sentence
  came from, that a second wording is accepted and where that wording comes
  from, why a stem was reworded.

  Before: `five textin items added, two key-term recall items (nuclear
  envelope, with "nuclear membrane" accepted from the objective's own
  wording, and DNA polymerase, built from the body's definition sentence,
  with "polymerase" accepted), one cloze from the first sentence of the
  Summary (command center, with the body's "control center" accepted), and
  two clozes from body sentences (nucleoplasm, reworded so the stem does not
  print "nuclear envelope", and phosphate)`

  After: `five textin items added: two key-term recall items (the second
  item under the first Practice heading, with the objective's own wording
  also accepted, and the second item under the fourth heading, built from
  the body's definition sentence, with a shorter form also
  accepted), one cloze from the first sentence of the Summary (the first
  item under the second heading, with the body's wording also accepted), and
  two clozes from body sentences (the second item under the second heading,
  reworded so the stem does not print the key of the item under the first
  heading, and the first item under the third heading)`

  Where the footer gives a bare list ("six key-term recall items (a, b, c,
  d, e, f) added from the glossary"), the count and the source are enough
  when the items are all of the page's text items of that kind: "six
  key-term recall items added from the glossary, the text items of the
  Practice block". Give places when the list is some of them.
- **An accepted wording is said to exist, with where it comes from, and is
  not described**: "with the body's wording also accepted", "with the
  module's abbreviation also accepted", "with a second wording also
  accepted". Not "the plural", "the adjective form", "the full two-word
  name", "the last word alone", "a second spelling", "the British
  spelling": each tells a learner the shape of the key.
- **A sentence an item is built from is not quoted where the quotation holds
  the key.** Say which sentence: "the second sentence of the opening
  paragraph", "the body sentence on what the ribosome provides", or the
  quotation cut before the key ("the sentence that begins “In biology, this
  is referred to as”").
- **A place is said as the tool says it**: "the second item under the first
  Practice heading", "the item in the body under “DNA Replication”" (a
  heading's title, unless the report then flags it), "the third item of the
  Knowledge Check's second part". A page's first use says "Practice heading";
  after that "heading" is enough.
- **A figure, table, box, or section named by a word that is a key** is named
  by its position or by what it shows in words that are not a key or an
  accept member: "the osmosis beaker illustration" → "the beaker
  illustration"; "the plant-cell tonicity schematic" → "the plant-cell
  schematic" or "the eighth figure".
- **A correction that quotes the source's words, where a quoted word is a
  key,** says what kind of thing was corrected and where, and no longer
  quotes it: `"Hemophilus" is corrected to Haemophilus in the second table` →
  `a misspelled genus name is corrected in the second table`. If the page
  has a Source note for it, the note still carries the words; you do not
  touch the note.
- **A term said to be "a Key-terms bullet only", "keyed by" another item, or
  "printed by" a stem**, where the term is a key: say which item by place
  and keep the reason ("the term the body self-check asks for is not asked
  again").
- **A correction or a reason that loses its key word points to the item by
  its place**, not to a vague noun: "counted as part of the grouping the
  second item under the fourth heading asks for", not "a structure it does
  not belong to".
- **A thing left out of a table item because its name shares a word with a
  key** is named by its row ("the fifth of the eight Mouth rows"). If its
  name is the whole key, the row is not given either.
- **A figure's file name is words**: `225_Peptide_Bond` prints a key. Name
  the figure by its number or its position.
- **A multiple choice "built from" a quoted sentence that holds its key**
  names the sentence by place, as a cloze does; and "<term>, which a source
  Review Question keys" becomes "a term a source Review Question prints in
  its options", or the item's place. A multiple-choice key stated as the
  key ("keyed chest"; a key in a parenthesis after its item) is removed:
  `node tools/lint/footer-text-key-report.mjs --choices <page>` lists the
  multiple-choice keys a footer prints. One that only appears in a clause
  about something else is left.
- **A list of every distractor of a multiple choice gives its key by
  elimination.** Say that the distractors are author-supplied and where
  they come from ("three of the module's own terms"), without the names.
  The same holds for a list of glossary terms that names every term but
  the one a recall item keys: give the terms by their reason, or count them.
  An item is named by its place or its stem's subject, never as "the
  mitochondria Review Question".
- **A correction with no Source note on the page** has only the footer:
  give the kind of thing corrected, its place (the paragraph, the item by
  place), and the reason. A re-keyed Review Question gets its place as well
  as its stem's subject; a source key that is another item's answer is "the
  one the second item under the fourth heading asks for".
- **A reason that needs the word** is rewritten around it, or kept without
  the word if it is still a reason.
- **What the tool cannot find** (Microbiology's readers, December 24, 2026):
  one word of a two-word key ("the trypanosomiasis fever graph"); a key run
  together or shortened in a figure's file name ("the Ctrachomat alt"); a
  disease named after its organism where the organism is the key, in a
  clause you did not change too; a key's class word left behind in a
  source-defect clause or a sort's bin name ("the marrow stem cell" → "the
  cell that item asks for"); and a Matching item's key printed as letters
  ("keyed C, D, E, B, A"), removed like any stated key.
- **A removed key leaves nothing dangling**: "this test" or "that disease"
  after the name is gone points at nothing — re-read the sentence. A source
  sentence is named by its number in its paragraph, and "the paragraph
  before the box" is checked on the page.
- **A count the clause states is counted on the page** when you pass it
  ("the four diagrams", "the other three source-printed phrasings", "nine
  keyed source exercises"): a wrong one is corrected or reported.
- **A clause the tool did not flag can still give the key's shape**: "the
  other potency terms are not recall items" tells a learner the recall
  item's key ends in "-potent". Once the hits are cleared, read the footer
  once more for a class word that fits the key ("the other … terms", "the
  remaining … names") and name the class by what the page calls its
  subject ("the other terms for the categories of stem cells").
- Do not write a definition, a synonym, a translation, an abbreviation, or
  the first letters of a key in place of it. Do not write "(key withheld)",
  "the answer", or any remark that the footer was reworded: the clause names
  departures from the source and nothing about its own history.
- Keep the page's style: its punctuation between clauses, its tense, its way
  of writing counts. Change no count. Add no claim the old clause did not
  make, apart from the places. Remove no clause.

## What goes to the parent instead

Leave the hit, and list it under "needs parent", when:

- the word is one the footer's fixed wording needs on every page ("source",
  "figure", "glossary", "summary", "practice") and an item's key is that
  word;
- the word is in the head of the footer (an author's name, the licence);
- rewording would remove the only statement on the page of what a
  correction changed, and you cannot say it without the key;
- the old clause is false about the source, or a count in it is wrong (say
  what the page shows; do not fix it silently). A place the old clause gets
  wrong and the page settles — "the opening sentence" for what is the
  paragraph's second — you correct as you reword, and report under "needs
  parent" as done.

## Report

Append to `$SP/reports/$UNIT.md` with Bash (`cat >> … <<'EOF' … EOF`), page
by page as you finish each, so that a killed agent keeps its work:

- per page: path, places before, places after (0), and one line on anything
  unusual;
- at the end: totals, "needs parent" with file and the words, and the last
  lines of the `--against` run over your pages.

Your final message is ten lines at most.
