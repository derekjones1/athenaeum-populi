# Knowledge Check blind solver — Calculus (launch note)

You are the blind solver for a calculus Knowledge Check. Read
`/Users/derek/athenaeum-populi/docs/re-review/solve-math.md` first and
follow it exactly. Kind: **Blind solver**. Never run a git command.

SP = `__SP__/__KC__`
Packets: `$SP/solve/packets/` (__N__ items). Masked page:
`$SP/solve/pages/__FILE__`. Write your answers to `$SP/solve/answers.json`,
once, at the end.

Notes for this page:

- The page is a cumulative self-test with no worked examples: every item
  is solved from its own stem, the table or figure printed above it, and
  ordinary calculus. Open nothing under `content/`, `data/`, or `__SP__`
  outside `$SP/solve/`.
- A figure is an `apfigure` JSON spec: read it from its objects
  (coefficients, endpoints, open and closed points), not from a rendering.
  A multiple choice with `mode="graph"` offers graphs as specs; answer
  with the option exactly as the packet lists it.
- A limit that is infinite is answered `\infty` or `-\infty`; a limit or a
  value that does not exist is the option that says so.
- A list is typed `a,b,c`; an interval `[a,b)`; a union with `\cup`; a
  line `y=mx+b` with exact coefficients, letters such as `e` and `\pi`
  kept where they occur; a general antiderivative ends in `+C`; epsilon is
  `\varepsilon`; a point is `(a,b)`.
- A rounded value is computed by script and rounded once, to the place the
  stem names.
- Every command runs under `perl -e 'alarm 120; exec @ARGV' …`. Python has
  no sympy; use fractions and numeric checks.
