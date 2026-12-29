# Knowledge Check checker — Calculus Volume __V__, Chapter __CH__ (__TITLE__)

You are the independent second reading of ONE chapter's block of the
Knowledge Check `__FILE__` of Calculus Volume __V__. Repository root:
`/Users/derek/athenaeum-populi`. Kind: **Author**. `SP` = `__SP__`.
You report; you change nothing. Your report is the file
`__SP__/__KC__/check-ch__CH2__.md` and nothing else is written by you
(scratch computations go under `__SP__/__KC__/check-ch__CH2__-work/`).

Hard limits: no edit to any file under the repository or to the author's
scratch page; never a git command that changes state; never `npm test` or
`npm run build`; every command under `perl -e 'alarm 300; exec @ARGV' …`;
no sub-agents.

## Read

1. `docs/knowledge-check-playbook-math.md`; `docs/authoring-playbook.md` §3
   "Knowledge Checks (every edition)".
2. `docs/subjects/calculus.md` "Rulings on item shapes" (and "Figures" if
   the block draws one); `docs/subjects/math.md` — the `answerForm` table
   and "Which form for which key".
3. `__RUNFACTS__` — the run's facts and the parent's rulings.
4. The block: `__SCRATCH__`.
5. `docs/briefs/calculus/kc-prompts/author.md`, "The rules of a calculus
   check" only. The chapter's review set in the RAW CNXML (the run facts
   name the module), the question pages (`r-NNN.png`) and the Answer Key
   pages (`ak-NNN.png`) as images.
6. The chapter's section pages, for the duplicate reading below.

Do NOT read `__DIR__/ledger.md` or any author report before you have
solved every item yourself; you may open the ledger afterwards only to
compare, and you say in the report that you did.

## What you check, item by item

1. **The key.** Solve the item cold from its stem (run the arithmetic:
   `python3 -c` with exact fractions and numeric checks; there is no sympy), then compare with the page's key AND with the
   Answer Key as printed (the image and the CNXML `<solution>`). Three
   things must agree; where they do not, say which is right and how you
   know. A multiple choice: every distractor is wrong, exactly one option
   is right, and no option is right "also". A true/false you can agree
   with only "in the section's sense" is a `key` finding.
2. **The stem** against the source's wording: nothing the source gives is
   missing (an interval, a unit, "exactly"), nothing added changes the
   question, the instruction line is carried, the pin a ruling requires is
   there, and no print-only label or `(a)` marker survives.
3. **The grader.** Probe each fill-in, five runs, one verdict a case —
   `node tools/verify/probe-answer.mjs --page <the check's page> --runs 5 --file <your cases.json>`
   (a JSON list of
   `["<response>","<key>","<form>","<mode>","<accept>","<verdict you expect>","<the item's question>"]`;
   the grader reads the question, and without it exchanged names of a list
   print `correct`) — with the key as typed, two other ordinary writings a
   learner would type, the stem's own expression retyped, an unfinished line,
   a sign error, and — for a key in a variable — an answer wrong only for
   negative values of the variable and one that differs only past a point
   (`+\left|x-7\right|-(7-x)`; with the kink at 1 or 2 where the key grows
   fast — a high power, an exponential — or is real only near zero: past 7
   such a key has outgrown the tolerance and the case says nothing). An
   `accept` list for a both-branch key is probed with the writings a learner
   solves to, not only the ones the author thought of. Report any case with
   two verdicts, any right answer refused, any wrong answer taken.
4. **Source rule.** Every item is a keyed review exercise (or the
   substitution `kc-prompts/author.md` rule 3 allows, which the run facts
   name; verify its point lies on the curve, the printed answer it rests
   on, and the value): the answer is visible on the
   Answer Key page. List every keyed review exercise of the chapter and
   say where it went: used (which item), or not used and whether the
   reason given by a ruling holds.
5. **The section it sits under**: would a learner who missed it be sent to
   the right section? Every section of the chapter has at least one item.
6. **Duplicates and leaks.** Is the item a question the section page
   already asks or a worked example or checkpoint it solves (same function
   and numbers)? Does any other item's stem, options, table, or figure on
   the block print this item's key or decide it?
7. **Figures and tables.** Each `apfigure` beside the source image: every
   point, open and closed circle, slope, and range; the `ariaLabel` says
   what is drawn and does not give the answer. Each table against the
   CNXML cell by cell, with its title and source line.
8a. **What the page's head and footer must say.** List every part the
   block does not ask, every correction, and every exception to the
   source rule, so the parent's footer discloses each without a key.
8. **No hint** anywhere; shortcode syntax; `answerDisplay` matches `answer`.

Also run
`perl -e 'alarm 300; exec @ARGV' npm run verify-section -- __SCRATCH__`, which
replays the page too, and report what it prints.

## The report (`check-ch__CH2__.md`)

- A table: item (section, first words), your answer, page key, printed
  key, verdict (`agree` / `FINDING n`).
- Findings, numbered, each with: severity (`key` — a learner is graded
  wrong; `stem`; `grader`; `source-rule`; `placement`; `leak`; `figure`;
  `style`), the line, what is wrong, and the exact fix you propose.
- Source defects you confirm against the raw CNXML and the PDF (module,
  element id, printed, right, how you know), and suspected ones you could
  not settle.
- "Rule" findings: anything the run facts or a playbook should have said.

Final message: at most ten lines — counts by severity and the three
findings that matter most.
