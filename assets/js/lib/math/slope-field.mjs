/**
 * slope-field — the mathematics behind buildGraph's `slopeField`: a small
 * safe reader for the right-hand side f(x, y) of y′ = f(x, y), and the
 * integrator that draws a solution curve through the field from that same f.
 *
 * A figure spec is page content, so the expression is never handed to `eval`
 * or `new Function`: it is tokenized and parsed here into a tree of closures
 * over a closed list of operators, functions, and constants. Dependency-free
 * and a few kilobytes, so it rides in the graphplot bundle beside graph-core
 * (the math grader's reader is the Compute Engine — far too heavy for a
 * figure, and lazy-loaded only on pages with a fill-in).
 *
 * THE EXPRESSION FORM (`compileFieldExpression`)
 *
 *   numbers      3, 0.4, .5
 *   variables    two single letters, `x` and `y` unless `vars` names others
 *                (["t", "P"]); `e` is always the constant
 *   constants    e, pi (or π)
 *   operators    + − * / ^ and juxtaposition: 3x, 2xy, (x−3)(y^2−4), 2sin(x);
 *                `-` and the minus sign U+2212 are the same; `·` and `×` are *
 *   grouping     ( ) and { } alike, so e^{-x} is e^(-x)
 *   functions    sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh
 *                sqrt cbrt abs ln exp — always with parentheses: sin(x)
 *
 * Precedence is the usual one: ^ binds tightest and to the right, then a
 * leading sign (−x^2 is −(x²)), then * / and juxtaposition left to right,
 * then + −. Two spellings a reader could take either way are REFUSED rather
 * than silently read one way:
 *
 *   1/2x     write (1/2)x or 1/(2x)   — juxtaposition after a division
 *   e^2x     write e^(2x) or e^2*x    — juxtaposition after a bare exponent
 *
 * So are `log` (ln, or a base-10 logarithm? write ln(x), or ln(x)/ln(10)),
 * a TeX control word (`\sin`), a function without its parentheses, and any
 * name outside the list.
 *
 * The compiled function returns a JavaScript number with IEEE semantics, and
 * the field reads them as mathematics: NaN where f is undefined (√ of a
 * negative, ln of a negative, 0/0), ±Infinity at a pole (x/y on y = 0).
 */

const FUNCTIONS = Object.freeze({
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  cot: (v) => 1 / Math.tan(v), sec: (v) => 1 / Math.cos(v), csc: (v) => 1 / Math.sin(v),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  ln: Math.log, exp: Math.exp,
})
const FUNCTION_NAMES = Object.keys(FUNCTIONS).sort((a, b) => b.length - a.length)
const MAX_EXPRESSION_LENGTH = 200

/** `vars` as given → the two variable letters, or throws. */
function fieldVariables(vars) {
  if (vars === undefined) return ['x', 'y']
  if (!Array.isArray(vars) || vars.length !== 2 || !vars.every((v) => typeof v === 'string' && /^[A-Za-z]$/.test(v))
    || vars[0] === vars[1] || vars.includes('e')) {
    throw new Error('vars must be two different single letters, the independent variable first — ["x", "y"], ["t", "P"] — and neither may be e, the constant')
  }
  return vars
}

function tokenize(src, [indep, dep]) {
  const tokens = []
  let i = 0
  while (i < src.length) {
    const ch = src[i]
    if (/\s/.test(ch)) { i++; continue }
    const number = /^(?:\d+\.?\d*|\.\d+)/.exec(src.slice(i))
    if (number) {
      tokens.push({ type: 'num', value: Number(number[0]), at: i })
      i += number[0].length
      continue
    }
    if (ch === '\\') throw new Error(`a TeX control word at character ${i + 1} — write sin(x), sqrt(y), e^(-x), not TeX`)
    if (ch === 'π') { tokens.push({ type: 'const', value: Math.PI, at: i }); i++; continue }
    if (/[A-Za-z]/.test(ch)) {
      const run = /^[A-Za-z]+/.exec(src.slice(i))[0]
      let j = 0
      while (j < run.length) {
        const rest = run.slice(j)
        const fn = FUNCTION_NAMES.find((name) => rest === name)
        if (fn) { tokens.push({ type: 'func', name: fn, at: i + j }); j += fn.length; continue }
        if (rest === 'log' || rest.startsWith('log')) {
          throw new Error('log is not read (natural or base 10?) — write ln(x), or ln(x)/ln(10)')
        }
        if (rest.startsWith('pi')) { tokens.push({ type: 'const', value: Math.PI, at: i + j }); j += 2; continue }
        const letter = rest[0]
        if (letter === indep) tokens.push({ type: 'var', index: 0, at: i + j })
        else if (letter === dep) tokens.push({ type: 'var', index: 1, at: i + j })
        else if (letter === 'e') tokens.push({ type: 'const', value: Math.E, at: i + j })
        else {
          const variables = dep === undefined ? `the variable is ${indep}` : `the variables are ${indep} and ${dep}`
          throw new Error(`unknown name ${JSON.stringify(rest)} at character ${i + j + 1} — ${variables}, the constants e and pi, the functions ${Object.keys(FUNCTIONS).join(', ')}`)
        }
        j++
      }
      i += run.length
      continue
    }
    const op = { '+': '+', '-': '-', '−': '-', '*': '*', '·': '*', '×': '*', '/': '/', '^': '^', '(': '(', '{': '(', ')': ')', '}': ')' }[ch]
    if (!op) throw new Error(`unexpected character ${JSON.stringify(ch)} at character ${i + 1}`)
    tokens.push({ type: op, close: ch === '(' ? ')' : ch === '{' ? '}' : undefined, raw: ch, at: i })
    i++
  }
  return tokens
}

/**
 * compileFieldExpression(source, vars?) → (x, y) => number
 *
 * Throws an Error whose message says what is wrong and where; the caller
 * prefixes the spec path.
 */
export function compileFieldExpression(source, vars) {
  return compile(source, fieldVariables(vars), 'the right-hand side of the equation — "3x+2y-4"')
}

/**
 * compileFunctionExpression(source, variable?) → (x) => number
 *
 * The same form with ONE variable (`x` unless `variable` names another
 * single letter): the f of a graph's `functions` entry, y = f(x). A second
 * letter is an unknown name.
 */
export function compileFunctionExpression(source, variable = 'x') {
  if (typeof variable !== 'string' || !/^[A-Za-z]$/.test(variable) || variable === 'e') {
    throw new Error('var must be a single letter — "x", "t" — and not e, the constant')
  }
  const fn = compile(source, [variable], 'the formula of y = f(x) — "x^2 e^(-x)"')
  return (x) => fn(x, NaN)
}

function compile(source, names, what) {
  if (typeof source !== 'string' || !source.trim()) throw new Error(`f must be a non-empty string, ${what}`)
  if (source.length > MAX_EXPRESSION_LENGTH) throw new Error(`f is longer than ${MAX_EXPRESSION_LENGTH} characters`)
  const tokens = tokenize(source, names)
  let pos = 0
  const peek = () => tokens[pos]
  const where = (t) => (t ? `character ${t.at + 1}` : 'the end')
  const startsAtom = (t) => !!t && (t.type === 'num' || t.type === 'var' || t.type === 'const' || t.type === 'func' || t.type === '(')

  function parseSum() {
    let left = parseProduct()
    for (let t = peek(); t && (t.type === '+' || t.type === '-'); t = peek()) {
      pos++
      const a = left, b = parseProduct()
      left = t.type === '+' ? (x, y) => a(x, y) + b(x, y) : (x, y) => a(x, y) - b(x, y)
    }
    return left
  }

  function parseProduct() {
    let { fn: left, bareExponent } = parseSigned()
    let divided = false
    for (;;) {
      const t = peek()
      if (!t) break
      if (t.type === '*' || t.type === '/') {
        pos++
        const a = left, { fn: b, bareExponent: bare } = parseSigned()
        left = t.type === '*' ? (x, y) => a(x, y) * b(x, y) : (x, y) => a(x, y) / b(x, y)
        divided = t.type === '/'
        bareExponent = bare
      } else if (startsAtom(t)) {
        if (divided) throw new Error(`a product written without * directly after a division, at ${where(t)}, reads two ways — write (a/b)c or a/(bc)`)
        if (bareExponent) throw new Error(`a product written without * directly after an exponent, at ${where(t)}, reads two ways — write e^(2x) or e^2*x`)
        if (t.type === 'num') throw new Error(`a number at ${where(t)} follows a factor with no operator between them`)
        const a = left, { fn: b, bareExponent: bare } = parsePower()
        left = (x, y) => a(x, y) * b(x, y)
        bareExponent = bare
      } else break
    }
    return left
  }

  // a leading sign applies to the whole power: −x^2 is −(x²)
  function parseSigned() {
    const t = peek()
    if (t && (t.type === '-' || t.type === '+')) {
      pos++
      const { fn: inner, bareExponent } = parseSigned()
      return { fn: t.type === '-' ? (x, y) => -inner(x, y) : inner, bareExponent }
    }
    return parsePower()
  }

  // `bareExponent`: the power ended in an exponent written without grouping
  // (x^2, e^-x), after which a juxtaposed factor would be ambiguous
  function parsePower() {
    const base = parseAtom()
    const t = peek()
    if (!t || t.type !== '^') return { fn: base, bareExponent: false }
    pos++
    const grouped = peek()?.type === '('
    const { fn: exponent, bareExponent: innerBare } = parseSigned()
    return { fn: (x, y) => Math.pow(base(x, y), exponent(x, y)), bareExponent: !grouped || innerBare }
  }

  function parseGroup(open) {
    const inner = parseSum()
    const close = peek()
    if (!close || close.type !== ')') throw new Error(`the ${open.raw} at ${where(open)} is never closed`)
    if (close.raw !== open.close) throw new Error(`the ${open.raw} at ${where(open)} is closed by ${close.raw}`)
    pos++
    return inner
  }

  function parseAtom() {
    const t = peek()
    if (!t) throw new Error('the expression ends where a number, a variable, or a parenthesis is expected')
    pos++
    if (t.type === 'num' || t.type === 'const') { const v = t.value; return () => v }
    if (t.type === 'var') return t.index === 0 ? (x) => x : (x, y) => y
    if (t.type === '(') return parseGroup(t)
    if (t.type === 'func') {
      const open = peek()
      if (!open || open.type !== '(') throw new Error(`${t.name} at ${where(t)} needs its argument in parentheses — ${t.name}(x)`)
      pos++
      const arg = parseGroup(open), fn = FUNCTIONS[t.name]
      return (x, y) => fn(arg(x, y))
    }
    throw new Error(`unexpected ${JSON.stringify(t.raw ?? t.type)} at ${where(t)}`)
  }

  const fn = parseSum()
  if (pos < tokens.length) throw new Error(`unexpected ${JSON.stringify(tokens[pos].raw ?? tokens[pos].type)} at ${where(tokens[pos])}`)
  return (x, y) => fn(x, y)
}

/**
 * THE SOLUTION CURVE (`traceSolution`)
 *
 * The solution of y′ = f(x, y) through (x0, y0), in one direction, as math
 * points — by classical fourth-order Runge–Kutta on the field's direction
 * written in SCREEN arc length s (px):
 *
 *   dx/ds = ±1 / N,   dy/ds = ±f / N,   N = √(ux² + (uy·f)²)
 *
 * so every step moves the pen the same distance on screen (`step` px, half a
 * pixel by default) however steep the solution is: a curve racing to a
 * blow-up is sampled as finely as a flat one, and x still only ever moves
 * one way, so the result is always the graph of a function. Each step is
 * checked by step doubling and subdivided until it agrees with its two
 * halves to a thousandth of a pixel.
 *
 * It stops, cleanly, in three ways:
 *
 *   edge       it leaves [xLo, xHi] × [yLo, yHi]; the last point is the
 *              crossing itself, on the edge
 *   undefined  f stops being a finite number (the edge of a domain: √y at
 *              y = 0), or the slope jumps from steeply one way to steeply the
 *              other between two steps — a pole of f (x/y on y = 0), where
 *              the solution as a function of x ends. The step is halved
 *              toward the place until it is under a thousandth of a pixel.
 *   limit      `maxSteps` steps without either — the caller's refusal
 *
 * Returns { points: [[x, y], …] starting at (x0, y0), end: 'edge' |
 * 'undefined' | 'limit' }.
 */
export function traceSolution(f, {
  x0, y0, direction = 1, ux = 20, uy = 20, xLo, xHi, yLo, yHi, step = 0.5, maxSteps = 40_000,
}) {
  const points = [[x0, y0]]
  // The direction of travel at a point, in math units per px of arc; null
  // where f gives no finite slope.
  const velocity = (x, y) => {
    const slope = f(x, y)
    if (!Number.isFinite(slope)) return null
    const n = Math.hypot(ux, uy * slope)
    return [direction / n, (direction * slope) / n, slope]
  }
  // A slope this steep on screen (about 87°) on BOTH sides of a sign change
  // is a pole crossed, never a turning point: a continuous f passes through
  // zero to change sign.
  const steep = (slope) => Math.abs(slope) * uy > 20 * ux
  const rk4 = (x, y, h, k1) => {
    const k2 = velocity(x + (h / 2) * k1[0], y + (h / 2) * k1[1])
    if (!k2) return null
    const k3 = velocity(x + (h / 2) * k2[0], y + (h / 2) * k2[1])
    if (!k3) return null
    const k4 = velocity(x + h * k3[0], y + h * k3[1])
    if (!k4) return null
    const stages = [k1, k2, k3, k4]
    for (let i = 1; i < 4; i++) {
      if (stages[i][2] * k1[2] < 0 && steep(stages[i][2]) && steep(k1[2])) return null
    }
    return [
      x + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
      y + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    ]
  }
  // One output step of h px, by step doubling: the step taken whole and as
  // two halves must agree to a thousandth of a pixel, or each half is taken
  // the same way. So a stiff field — a solution falling almost vertically
  // onto an equilibrium, where RK4 at half a pixel would ring — is integrated
  // as finely as it needs, and an ordinary one costs three steps for one.
  const advance = (x, y, h, k1, depth) => {
    const whole = rk4(x, y, h, k1)
    if (!whole) return null
    const mid = rk4(x, y, h / 2, k1)
    const kMid = mid && velocity(mid[0], mid[1])
    const halves = kMid && rk4(mid[0], mid[1], h / 2, kMid)
    if (!halves) return null
    if (depth >= 10 || Math.hypot((whole[0] - halves[0]) * ux, (whole[1] - halves[1]) * uy) <= 1e-3) return halves
    const first = advance(x, y, h / 2, k1, depth + 1)
    const kFirst = first && velocity(first[0], first[1])
    return kFirst ? advance(first[0], first[1], h / 2, kFirst, depth + 1) : null
  }
  let x = x0, y = y0
  let here = velocity(x, y)
  if (!here) return { points, end: 'undefined' }
  for (let n = 0; n < maxSteps; n++) {
    let h = step, next = null, there = null
    for (; h >= 1e-3; h /= 2) {
      next = advance(x, y, h, here, 0)
      there = next && velocity(next[0], next[1])
      if (there && !(there[2] * here[2] < 0 && steep(there[2]) && steep(here[2]))) break
      next = null
    }
    if (!next) return { points, end: 'undefined' }
    const [nx, ny] = next
    if (nx < xLo || nx > xHi || ny < yLo || ny > yHi) {
      // the chord from the last point to this one, cut at the window's edge
      let t = 1
      if (nx < xLo) t = Math.min(t, (xLo - x) / (nx - x))
      if (nx > xHi) t = Math.min(t, (xHi - x) / (nx - x))
      if (ny < yLo) t = Math.min(t, (yLo - y) / (ny - y))
      if (ny > yHi) t = Math.min(t, (yHi - y) / (ny - y))
      if (t > 0) {
        points.push([
          Math.min(xHi, Math.max(xLo, x + t * (nx - x))),
          Math.min(yHi, Math.max(yLo, y + t * (ny - y))),
        ])
      }
      return { points, end: 'edge' }
    }
    points.push(next)
    x = nx; y = ny; here = there
  }
  return { points, end: 'limit' }
}

/**
 * THE CURVE OF A FORMULA (`sampleFunction`)
 *
 * y = f(x) on [from, to], as runs of math points for buildGraph's
 * `functions` — the curve no named family draws. It starts from the
 * families' own lattice (a quarter of a pixel in x across the window, so a
 * gentle curve has the vertices a family would give it) and bisects every
 * interval whose chord is longer than `step` px on screen (half a pixel),
 * so a steep stretch is sampled as finely along the curve as a flat one.
 *
 * A run ends, and the next begins, wherever the curve cannot be followed:
 *
 *   the window  where y leaves [yLo, yHi] the last chord is cut on the edge
 *               itself, so a branch climbing an asymptote reaches the frame
 *   a pole      both sides leave the window; nothing joins them
 *   undefined   f is not a finite number (√ of a negative, ln of 0): the
 *               run ends within 2⁻¹⁴ of a lattice interval of the place
 *   a jump      two points still more than `step` apart after fourteen
 *               bisections are not joined
 *
 * Returns [[[x, y], …], …], each run with two points or more. Throws past
 * `maxPoints` (a curve that oscillates more than a window can show).
 */
export function sampleFunction(f, {
  from, to, xMin, xMax, yLo, yHi, ux = 20, uy = 20, step = 0.5, maxPoints = 100_000,
}) {
  const MAX_DEPTH = 14
  const lattice = Math.max(240, Math.ceil((xMax - xMin) * ux * 4))
  const xs = [from]
  for (let i = 0; i <= lattice; i++) {
    const x = xMin + ((xMax - xMin) * i) / lattice
    if (x > from && x < to) xs.push(x)
  }
  xs.push(to)
  const at = (x) => { const y = f(x); return { x, y, inside: Number.isFinite(y) && y >= yLo && y <= yHi } }
  const runs = []
  let run = null, last = null, count = 0
  const emit = (a, b, pa = [a.x, a.y], pb = [b.x, b.y]) => {
    if (!run || last !== a) { run = [pa]; runs.push(run) }
    run.push(pb)
    last = b
    if (++count > maxPoints) throw new Error('the curve needs too many samples — it oscillates more than the window can show')
  }
  // the point where the chord from an inside point p to an outside point q meets the window's edge
  const onEdge = (p, q) => {
    const edge = q.y > yHi ? yHi : yLo
    return [p.x + ((q.x - p.x) * (edge - p.y)) / (q.y - p.y), edge]
  }
  const refine = (a, b, depth) => {
    if (!a.inside && !b.inside) return
    const near = Number.isFinite(a.y) && Number.isFinite(b.y)
      && Math.hypot((b.x - a.x) * ux, (b.y - a.y) * uy) <= step
    if (near) {
      if (a.inside && b.inside) emit(a, b)
      else if (a.inside) { emit(a, b, undefined, onEdge(a, b)); last = null } // left the window: the run ends
      else emit(a, b, onEdge(b, a))
      return
    }
    if (depth >= MAX_DEPTH) return
    const mid = at((a.x + b.x) / 2)
    refine(a, mid, depth + 1)
    refine(mid, b, depth + 1)
  }
  let prev = at(xs[0])
  for (let i = 1; i < xs.length; i++) {
    const next = at(xs[i])
    refine(prev, next, 0)
    prev = next
  }
  return runs.filter((r) => r.length > 1)
}
