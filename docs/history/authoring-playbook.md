# Authoring playbook — history

Dated records moved out of the operative core playbook, kept for
provenance. Cut (mostly verbatim; cross-references updated where the
referenced section itself moved here) from `docs/authoring-playbook.md`.

## The pre-July-22 grandfathering (from "2. Source fidelity")

Existing sections authored before July 22, 2026 whose attribution footer
explicitly discloses light condensation are grandfathered. Do not rewrite them
solely to remove that disclosed condensation. New sections and substantive
revisions follow the source-fidelity rule above; never use the grandfathering
exception to justify new omissions.

## The September 2026 option-figure conversion (from the GraphPlot section)

A prerendered `<svg>` option block fails both the lint and the build (the
last twelve were converted in September 2026).

## §5 Working rules: how the lint got to zero warnings

The last warning-level rules (missing hints, multipart-looking questions, an
empty worked Solution, all-same graph answer positions) were promoted to
errors on August 10, 2026, when the corpus carried zero of each, and the
warning channel was deleted with them.

The Practice retrofit that used to live here is finished: every mapped
section carries the block, the rule is an error, and the backlog count and
the `--check-docs` tooling that maintained it are gone. A future book's
sections each need theirs as they land — as an error on the page being
written, not as a worklist.

Everything else that used to live here has been fixed rather than documented:
numerically coded categorical answers are `multiplechoice`, four-digit numbers
are grouped, and figure curves come from analytic primitives. Two rules that
were over-firing were narrowed at the same time — an incidental value collision
is not a defect (the mode of a data set *is* one of the printed numbers), and
`\phantom{0000}` long-division spacing is not a number. The trivially
satisfiable fill-ins are closed class by class — the record moved to
`docs/history/math.md`.

## Grader hyphen fold, re-key notes, and glossary bullets (October 27, 2026)

Three rules landed the day Derek closed the standing "open for Derek"
list. **The text grader reads a hyphen as nothing as well as a space**
(`assets/js/lib/text/check-text.mjs`, `closedForm`): `fore-gut` grades
for `foregut` and `semi-conservative` for `semiconservative`, both ways and
under the plural folds, while a spaced respelling (`fore gut`) folds under
neither. The hyphenated or closed respelling of the answer or of a kept
member is now a redundant accept member (lint), and 127 such members were
stripped from 91 pages, all but two in Microbiology; their ledger records
carried once `ledger-carry` was fixed to test the raw old spelling instead
of its normalized form, which had left 88 sound records "accept-narrowed".
**A Source note under a multiple choice never prints the key**
(`docs/subjects/life-sciences.md`, "Multiple choice"; lint). **A Key terms
glossary is one entry per bullet** (`docs/authoring-playbook.md`; lint;
`docs/history/math.md` for the split). Two items on the list needed no
change: Microbiology 14.6's Kirby-Bauer Short Answer stays folded into its
self-check, as `docs/subjects/microbiology.md` already records (September
26, 2026), and the figure-bound choice component has no planned
replacement, which `life-sciences.md` now says.

## Grader Greek-letter fold (November 26, 2026)

Derek, asked how Chemistry should write a Greek letter in an item before
chapter 21 meets α, β, and γ: "let's try to solve the greek letters now."
**The text grader reads a Greek letter as its English name**
(`assets/js/lib/text/check-text.mjs`, `GREEK_NAMES`): `α particle` grades
for `alpha particle` and `beta-oxidation` for `β-oxidation`, both ways, the
capital with the small letter and the symbol variants (ϕ, ϑ, ϵ) with their
letters. A mu directly before a Latin letter is left alone: it is a unit's
micro prefix, which NFKD reads from the micro sign. Until now each spelling
needed the other as an `accept` member. A survey of every `textin` in the
library found twelve items that had the pair and five that lacked it
(`alpha cells`, `beta cells`, `delta cell`, `omega fat`,
`rho-dependent termination` each marked the letter wrong).

The duplicate-member lint reads through the grader, so it named what the
fold made redundant: 14 members on 11 items in 9 files, removed, the
spelled-out member kept where two members were the pair. One member was
replaced and not removed: Microbiology 18.2's `beta-2 microglobulin`
beside the key `β₂ microglobulin` became `beta 2 microglobulin`, since
the key reads `beta2` and the hyphen fold does not reach the spaced
form. All 11 records carried (`ledger:carry`), none re-solved; no floor
moved. `life-sciences.md` "Greek nomenclature prefixes are prose" said to
list the spelled-out forms in `accept`; it now says the grader reads them.
The per-book lists are in each book's history.

## AGENTS.md and the core playbook consolidated (December 4, 2026)

With the Chemistry 16–17 block (`docs/history/chemistry.md`, same date): `AGENTS.md` 5,245 → 5,215 words (9 cuts) and `docs/authoring-playbook.md` 7,620 → 7,575 (8 cuts), all dates and who ruled; a second reader found nothing lost. One correction beside the cuts: `baseline:update` runs five counting gates, with `--min-covered`, where the playbook said four. The text removed, verbatim:

### Text removed from AGENTS.md, verbatim

Diff base: the document as it stood at commit a7e57e21. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### The answer ledger

**1. line 296 — The three readings prove keys; nothing mechanical reads what …** (history)

````
 *(September 22,
2026)*
````

**2. line 323 — (start of paragraph)** (history)

````
**Re-solving after a sweep** *(September 23, 2026)*:
````

In its place:

````
**Re-solving after a sweep**:
````

**3. line 328 — **Re-solving after a sweep**** (history)

````
or since October 27, 2026 a hyphenated or closed
````

In its place:

````
or a hyphenated or closed
````

**4. line 331 — **Re-solving after a sweep**** (history)

````
stem (November 14, 2026);
````

In its place:

````
stem;
````

**5. line 333 — **Re-solving after a sweep**** (history)

````
judges a solver on value, not form (October 4, 2026);
````

In its place:

````
judges a solver on value, not form;
````

**6. line 335 — **Re-solving after a sweep**** (history)

````
no grader reads it (December 3, 2026);
````

In its place:

````
no grader reads it;
````

**7. line 346 — A hint that points by position is not in …** (history)

````
considered and deferred (October 2026) until
````

In its place:

````
considered and deferred until
````

#### Which model runs which agent

**8. line 422 — The parent (orchestrator) session runs on Fable. Every subagent …** (history)

````
never left to default. Set October 15, 2026 (Derek);
every run recipe
````

In its place:

````
never left to default.
Every run recipe
````

#### Commits

**9. line 538 — **A run commits its own files at a green close-out, without asking**** (history)

````

*(Derek, October 24, 2026)*.
````

In its place:

````
.
````

### Text removed from docs/authoring-playbook.md, verbatim

Diff base: `the document as it stood at commit a7e57e21`. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### 0. Source-first workflow (required for AI agents)

**1. line 91 — **A corrected claim, value, answer, or figure label**** (history)

````
nested `*` closes the italics *(September 23, 2026)*.
````

In its place:

````
nested `*` closes the italics.
````

#### 3. Exercises and components (shortcodes)

**2. line 447 — Three neighbour and hint rules …** (history)

````
are lint errors since September 22, 2026
(`tools/lint/lints-leaks.mjs`)
````

In its place:

````
are lint errors
(`tools/lint/lints-leaks.mjs`)
````

**3. line 464 — Three neighbour and hint rules are lint errors since …** (history)

````
 *(October 16, 2026; 12 shipped
pages reordered)*
````

**4. line 555 — **Follow-up (`followup`)**** (history)

````
answers the first *(Chemistry chapter 4)*.
````

In its place:

````
answers the first.
````

**5. line 610 — A shortcode param never holds an HTML character reference …** (history)

````
Lint error since September 22, 2026.
````

In its place:

````
Lint error.
````

**6. line 614 — **Never a straight `"` inside a double-quoted param**** (history)

````
not once at the end *(September 23, 2026)*.
````

In its place:

````
not once at the end.
````

#### The section-final `## Practice` block

**7. line 632 — **term**** (history)

````
 (the math books' glossaries
were one run-on paragraph each until October 27, 2026, when 181 pages were
split)
````

#### 5. Working rules

**8. line 870 — **A decision left to Derek is shown, not only described**** (history)

````
 *(Derek,
  November 15, 2026)*
````

