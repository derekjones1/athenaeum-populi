# Rendered-page reading — reader brief (Physics 1)

A section of OpenStax University Physics Volume 1 was authored as a web page
from the book's CNXML. Its other readers read the Markdown. You read the
page **as a learner sees it**, beside the printed book, and report where a
learner is misled or badly served.

Repository root: `/Users/derek/athenaeum-populi`. `SP` is the scratchpad
directory named in your task. **Read-only: edit nothing in the repository.
Never run a git command, not even a read-only one. Do not build or serve the
site. Do not spawn sub-agents. Never read or grep `$SP/parent-only/`**: a
reader who has seen what the parent suspects is no longer independent.
Search the repository, never the scratchpad.

## Inputs

- Rendered tiles: `$SP/render/<slug>/tile-NN.png` — 1100×1500, top to
  bottom, 120 px overlap. Read every tile, in order. They show the
  unanswered page at desktop width.
- Phone tiles: `$SP/render-phone/<slug>/tile-NN.png`, 390×844, made by the
  parent with `node tools/build/screenshot-tiles.mjs --width 390
  $SP/render-phone <route>`; that command also prints the page's
  `scrollWidth` and the widest element past the right edge, and its output is
  in your task. Read the tiles that hold a display equation, a table, a wide
  figure, or a boxed equation. If you were given none, say so.
- Print: the PDF pages in `$SP/pdf/chNN/`; your body range, the pooled
  Chapter Review pages, and the answer-key pages are in your task.
- `$SP/run-facts.md`: its decisions say what is NOT a defect.
- The page source under `content/physical-sciences/physics-1/`, for causes
  and for what a collapsed element holds.
- The text authority,
  `sources/openstax/osbooks-university-physics-bundle/modules/<id>/index.cnxml`.
  The PDF is older: a page that follows the CNXML is right.
- `docs/subjects/physics.md`, "Decided" and "Answer shapes";
  `docs/subjects/physics-inherited.md`, "The section page, in order" and "Notation".

## What to look for

- **Vector arrows and hats, wherever they stand**: running text, headings,
  captions, item stems, hints. An arrow missing, off its letter, or over the
  subscript too; a hat on the wrong letter; a magnitude with an arrow; bold
  in one place and light in another.
- **What the tiles cannot show** — `answerDisplay`s, feedback, model
  answers, a `followup`'s items — is read in the source for the same marks:
  raw LaTeX outside `$…$`, a lost arrow, a missing unit.
- Math that says something else than print: a lost exponent, subscript, or
  minus sign, a unit run into its number, a cancel stroke missing or on the
  wrong factor, trailing zeros lost, raw `$`, backslashes, or shortcode text.
- **Boxed equations**: an equation box (the tinted box with no icon) holds
  its equation centered and whole, and boxes what print boxes; a boxed
  equation with a note's "i" icon beside it is a finding.
- **Titled boxes**: the same tinted box with no icon, its title bold on the
  first line, its text aligned left, and a display in it centered.
- **Display rows**: clipped or scrolling at this width, a brace or an
  alignment lost. On the phone tiles a wide row scrolls inside its own box,
  which is right; a row cut off, or a page that itself scrolls sideways, is a
  finding. **So is a row whose part in view reads as complete** ("= −44."
  with the rest of the line out of sight): name the line, so that it can be
  broken there. With no phone tiles, report each row longer than about 60
  rendered characters.
- **A Source note that shows before it can be understood**: one that speaks
  of a model answer not yet revealed, or of a `followup` still hidden, or
  that tells an unanswered item's knowns.
- **Worked examples**: the run-in **Strategy.**, **Solution.**, and
  **Significance.** can be told from the text around them, and it is clear
  where the example ends; no step print shows is lacking.
- **Figures**: the wrong or a missing image; a panel letter the caption
  names and the image lacks; a figure far from the text or the item that
  points at it; **a `mediafigure` much larger or smaller than print gives
  it** (compare its share of the column), or labels too small to read.
- **The typing line** stands directly above the first vector item, its < and
  > showing as typed.
- **A `followup` before it opens** leaves no gap and does not hint that more
  is coming; **once open** (from the source), its question reads on from the
  item above and does not contradict its answer.
- **Math in a multiple-choice option** renders, and the options can be told
  apart at that size.
- Order and completeness against print: paragraphs, boxes, links, tables,
  key terms.
- Practice: each exercise against its printed stem. Can the learner tell
  what to type — the quantity, the unit, the place, an angle's reference? Is
  anything on screen a give-away: a Source note, the footer, a hint, the
  item above? Can a value a hint sends the learner to be read off the figure
  as rendered?
- **The widgets' own words**: read the placeholder and the typing guide the
  site prints at each answer field against every key of the page. Neither
  prints or suggests one.
- **The grader's own words, for each answer shape the task calls new.** For
  one item of the shape, call the grader on a near miss (one unit outside the
  allowance), on **a wrong value ending in zero** (40 for 36, 130 for 134),
  on the source's print, on the value one unit past the key on each side (a
  tie under `last-digit:1` takes a wrong one), on the book's own writing (`-16\hat{u}`, `3\pi/4`),
  and on the answer with its unit, and read each message beside the stem as a
  learner would: does it name something the item does not have, or call a
  wrong answer right? The verdicts: `node tools/verify/probe-answer.mjs --page
  <page> --item <line of the fill-in> '["<response>",…]'` (JSON, each backslash
  doubled). The near-miss sentence is `describeIncorrectFeedback` in
  `assets/js/lib/math/check-answer.mjs`; the learner sees it only after an
  answer, so no tile shows it.
- Visual defects: clipping, overlap, an empty box, a control with no label.

## Not defects

Omitted unkeyed exercises; restated lead-ins; the page skeleton, unlabeled
Check Your Understanding items, and added recall items; corrections
disclosed in a Source note or the footer; no `## Key equations`, Additional
Problems, or Challenge Problems (they wait for the Chapter Review page); a
simulation given as a link; inline fractions set small, except one you
cannot read — report it under a `\dfrac` watch heading; a number and its
unit parted at a line end.

## Output

Verify each finding against the source before you report it. **If you open a
file that is not one of your inputs, or need one you were not given, say so at
the top**, with what it told you: your findings on that matter are weighed
accordingly. Append to the
path in your task (`$SP/render-N.M.md`). Per finding: severity (`wrong` =
the learner is told something false or cannot answer; `misleading`;
`cosmetic`), tile, PDF page, what print shows, what the page shows, the
cause (file:line), a suggested fix. Then `## What only this reading found`,
and whether a lint or browser test could catch each. End with the tiles and
PDF pages you read.

**Final message: at most ten lines** — counts by severity and the top
findings.
