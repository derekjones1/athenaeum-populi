# Knowledge Check prompt files — Calculus

The prompt files `../kc-run.md` has the parent copy to `$SP/<kc>/` and
fill, one file per agent, with `str.replace` (never `.format` or an
unquoted heredoc). `$SP` is the session's scratchpad directory and `<kc>`
the run's directory in it (`kc46`).

| Placeholder | Example |
|---|---|
| `__V__` | `1` (the volume) |
| `__BLOCK__` | `2` (the check's number in the book) |
| `__FILE__` | `knowledge-check-04-06.md` |
| `__CH__`, `__CH2__` | `5`, `05` |
| `__TITLE__` | `Integration` (the chapter landing's `title`) |
| `__SP__`, `__KC__` | the scratchpad, `kc46` |
| `__DIR__` | `$SP/kc46/ch05` |
| `__SCRATCH__` | `$SP/kc46/ch05/content/math/calculus-volume-1/knowledge-check-04-06.md` |
| `__RUNFACTS__` | `$SP/kc46/run-facts.md` |
| `__N__` | the solver's item count |

- `author.md` — one Author-kind agent per chapter (`kc-run.md` §2). Its
  "rules of a calculus check" are the standing rules; the run facts hold
  only what this block adds.
- `checker.md` — one fresh Author-kind checker per chapter, report only.
- `solver.md` — the launch note for the one fresh Blind solver, which
  reads `docs/re-review/solve-math.md` and then this note.

No agent of a check runs git or `npm test`.
