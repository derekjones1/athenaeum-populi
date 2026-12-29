# Consolidating the rules — the close-out step of every run

Every run teaches rules, and a rule only added is one the next agent reads
later and obeys less. This file says how a rule is written, where a lesson
goes, what is done at a block's end, and how a playbook, recipe, or brief is
consolidated whole when Derek asks for it.

## How a rule is written

1. **One bold sentence that says what the page (or the parent, or the
   checker) does.** Present tense, no history.
2. **At most one instance**, and only where the sentence alone could be read
   two ways: the section number and the values ("3.3: 0.499 M, where the
   stem's own 0.500 typed back must be wrong"). A second instance replaces
   the first or is left out.
3. **A rule a gate holds is one line**: what to write, then the gate in
   parentheses — `(lint)`, `(gate: verify:source-keys)`, `(browser test)`.
   How the gate works is in the gate and its message. A
   bare `(lint)` claims the gate refuses every breach of the sentence:
   where it holds only part, name the part — "(lint: a bare `f` or `i`
   subscript; any other is read)". A table a test reads row by row against
   the grader stays whole: it is the specification an author writes keys
   against. **In the Physics documents the tag names its check**, first and
   in backticks, with the part after a colon: ``(lint `vector-typing-line`)``,
   ``(gate `verify:source-keys`)``, ``(lint `italicDescriptiveSubscripts`:
   an italic `f` only)``. The name is a function, a rule's id, an `npm run`
   script, or a test file, and a test refuses a tag with no name and a name
   that is nowhere in the code (`tools/build/documentation.test.mjs`).
4. **No provenance.** No date, no "*(chapter N)*", no name of who ruled or
   who found it, no account of what the rule replaced, how it was first
   wrong, or which pages were swept for it. That is the run's narrative and
   goes to `docs/history/<subject>.md`. A mark
   that a rule is still awaiting a decision is not provenance: the rule
   says "open" and the playbook's open list names it.
5. **Superseded text is deleted, not annotated.** A retired token or ruling
   is named in the playbook only where an author could still write it, and
   then as one line saying it does not build.
6. **Each rule once, in the file of the reader who acts on it.** What the
   page must be: the subject playbook. What the parent does: the run
   recipe. What the checker ticks: the checker brief. A brief points at a
   playbook rule by its section and its bold opening words and does not
   restate it; the two kept exceptions are the hint rules and the leak
   rules, which the author and checker briefs repeat on purpose.
7. **A ruling on one item is not a rule.** If no later page can meet the
   same case, it lives on the page (its Source note, its ledger note) and
   in history, and nowhere else.

## Where a lesson goes

Take each lesson of the run — an agent's LESSONS line, a checker finding
that repeated, a ruling of Derek's — and place it on the first rung that
holds it:

| The lesson is | It becomes | The document gets |
|---|---|---|
| mechanical: a script can tell right from wrong | a lint, a gate, or a test, sabotaged once to see it fire | one line naming the gate |
| a judgment a later page will meet again | a rule, merged into the existing rule on the same subject where there is one | one bold sentence, at most one instance |
| about one item | nothing in the operative documents | — (history, and the page) |
| about what went wrong in the run | a parent rule in the run recipe, if it will recur | one bold sentence; the story to history |

Before writing a new rule, grep its section for the subject: extending a
sentence already there is the normal case, a new sibling bullet the
exception.

## At every close-out

1. **Place the run's lessons** by the table above.
2. **Read the checkers' findings as a report on the rules.** A rule the
   authors broke on two or more pages of this run was not read or not
   understood: make it a lint if a script can hold it; otherwise rewrite its
   sentence and move it up its section. A rule the next chapter's shapes
   cannot meet stays: the run facts name the forms and rows an author reads.
3. **Run `npm run corpus:words`** (`npm test` runs it): the words of
   every document, and of what each reader reads, beside the words each had
   at its last consolidation. **No count is a limit**: a rule a reader
   needs is written whatever the count, and no close-out cuts for room.
   The tool fails only on a document it has no entry for or a reader's
   section that is gone. A new section is read whole until the reading-list
   tool names it ("At a block's end", 1); one that only a form or a shape
   meets is read on demand once the same change puts it in that tool's map, in
   each reader's `except` list, and, for Physics, in the author and checker
   briefs (test). A new row under Chemistry's "Shape rows" is read on demand
   already: the section is in each `except` list.
4. **Record one line in the run's history entry**: the words of each
   document the run changed, before and after, and how many lessons became
   gates, rules, or history only.
5. **No memory file for the run.** The history entry and the commit are
   the record; a memory holds only a standing preference of Derek's or a
   fact about the environment.

## At a block's end

**The documents are not consolidated whole at a block's end**
(`docs/history/physics.md`, "What the two consolidations cost and saved").
Four things stand in its place. The first three hold between blocks; the
fourth is the block's last session, after its Knowledge Check in a book that
has them and after a chapter group in one that does not, and the history's
"Next" names it.

1. **Each reader reads what is its own.** A section, a form, or a row that
   only one kind of page or one reader meets is read on demand, by a tool
   that lists it for every page that has the form and a test that holds the
   tool, the reader lists of `data/corpus-words.json`, and the briefs
   together (`tools/source/physics-reading.mjs`,
   `tools/source/chemistry-shapes.mjs`). A new section of a playbook is read
   whole until that tool says who reads it. No sentence is cut or moved for
   it.
2. **Every check a run proposed is written before the next block starts**,
   in the block's last session or one of its own, or is struck in history
   with its reason. A proposal is a rule that still costs its words and
   holds nothing.
3. **Tests read the documents for what readers found most often**: a tag
   that names no check (rule 3 above), and provenance (rule 4;
   `tools/build/documentation.test.mjs`).
4. **The drift reading.** For each document the block's runs changed, the
   parent writes the text added since the last block's end to a file (`git
   diff <the commit of the last block's end> -- <document>`, the commit named
   in history), and ONE fresh agent per document reads only that text, with
   the document open beside it and the gates' code under `tools/`. It reads
   for: a tag that claims more than its check does; a sentence the code has
   overtaken; an added rule that contradicts one already there, in this
   document or another; a rule stated a second time, or in the file of a
   reader who does not act on it (rule 6); a second instance (rule 2); a
   ruling on one item written as a rule (rule 7); and a new section the
   reading-list tool does not name. It edits nothing and reports each
   finding with its line and the code or rule it read against. The parent
   applies the findings by the rules of "How a rule is written", records one
   line in history (the documents read, the added words, the findings and
   what each became), and runs `npm run corpus:words -- --record` on each
   document read.

## Consolidating a whole document

**A document is consolidated whole only when Derek asks, in its own
session.** It is never a run's close-out step, never a block's, and never
done to reach a number of words.

**A consolidation takes only the cuts that cannot lose a rule**, in this
order:

1. A rule a script could hold becomes a lint, and its line names the gate.
2. A rule only one form or shape meets moves to that form's on-demand
   section, once the reading-list tool lists it for every page with the
   form (test) and every brief that sent a reader to the old section sends
   it to the new one.
3. A sentence that repeats what a row, a form section, or a gate's message
   already states is cut.
4. Provenance and superseded text go to history (rules 4 and 5 above).

**No sentence is reworded to make it shorter, and no rule is cut or merged
for room.** A rule its readers broke is rewritten for them, as close-out
step 2 says; that is the only rewording.

The rewriter also writes two files: the text moved to history, verbatim,
and a ledger with one row per rule changed, saying where it went — a lint
named, a section named, cut as stated by a named row or gate, or history.
A second agent that has not seen the rewriter's notes reads the old text
against the new and the ledger, with its own search of the pages, and
reports every rule an agent could act on that is now nowhere and every
reader still sent to the old place. Headings, and bold openings another
document cites by name, keep their words. Afterwards
`npm run corpus:words -- --record <document>` records the document's
words and those of each reader of it.
