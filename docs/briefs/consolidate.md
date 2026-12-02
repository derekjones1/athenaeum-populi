# Consolidating the rules — the close-out step of every run

Every run teaches rules, and a rule only added is one the next agent reads
later and obeys less. This file says how a rule is written, where a lesson
goes, and when and how a playbook, recipe, or brief is consolidated.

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
   against.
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
   section that is gone. A new form section or shape row is read on
   demand and goes in each reader's `except` list (test).
4. **Record one line in the run's history entry**: the words of each
   document the run changed, before and after, and how many lessons became
   gates, rules, or history only.
5. **No memory file for the run.** The history entry and the commit are
   the record; a memory holds only a standing preference of Derek's or a
   fact about the environment.

## Consolidating a whole document

**A document is consolidated at a block's end, in its own session**: after
the block's Knowledge Check in a book that has them, after a chapter group
in one that does not, or when Derek asks. It is never a run's close-out
step and never done to reach a number of words; the history's "Next" names
it, and it covers each document the block's runs changed.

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
