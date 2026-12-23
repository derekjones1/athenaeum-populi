/**
 * Deterministic geometry engine for coordinate-plane figures.
 *
 * The import pipeline never hand-positions SVG for graphs: source declares
 * the *mathematical objects* (lines, points, regions…) as structured props,
 * and this module computes every pixel — mapping, clipping, arrowheads,
 * shading polygons, and label placement. One shared implementation of the
 * playbook §"Coordinate-plane graphs" rules, instead of one hand-derived
 * copy per figure.
 *
 * buildGraph(props)  → { viewBox, width, height, ariaLabel, els, knockout }
 *   els: [{ tag, attrs, text? }] with JavaScript-style attribute names —
 *   a FLAT list; `knockout` ({ texts, dots, labels? } or null) names the tick-digit
 *   els every stroke passes behind and the hollow dots no stroke shows
 *   through, and figure-svg.mjs turns them into SVG children (a mask and a
 *   masked group) for every renderer.
 *   toSvgString(props) serializes them to a plain SVG document so QA
 *   scripts can rasterize figures without a browser runtime.
 *
 * Props (all coordinates in MATH units, never pixels):
 *   xMin,xMax,yMin,yMax  axis ranges (integers; default -7..7)
 *   unit                 px per unit, both axes (default 20)
 *   xUnit,yUnit          px per unit per axis (default `unit`) — use when
 *                        the axes differ in scale (e.g. break-even graphs
 *                        with benches vs. dollars); everything downstream
 *                        is px-space, so all features work under anisotropy
 *   ariaLabel            REQUIRED — human prose description
 *   xLabel,yLabel        axis letters (default 'x','y')
 *   quadrantLabels       true → Roman numerals I–IV in the quadrant centres
 *   grid                 false → hide the faint integer grid (default true)
 *   xGridStep,yGridStep  per-axis gridline spacing (default gridStep = 1);
 *                        lines sit on multiples of the step, whatever the
 *                        window edges are
 *   tickLabels           true → label numbered ticks on both axes
 *                        (comma-grouped, e.g. 7,000)
 *   tickStep             spacing between labeled ticks (default gridStep)
 *   xTickStep,yTickStep  per-axis tick spacing (default tickStep or the
 *                        matching grid step)
 *   tickGrouping         false → no thousands separators in tick labels;
 *                        xTickGrouping/yTickGrouping override per axis, so a
 *                        year axis reads 1975 while a count axis reads 2,200
 *   xTickOffset          px (default 0, finite, ≥ 0): moves the x digit row
 *                        DOWN, off its axis, while the tick marks stay on it —
 *                        for a curve that dips below the axis across the whole
 *                        row (7.4's sound wave: digits below the trough)
 *   yTickOffset          px (default 0, finite, ≥ 0): moves the y digit column
 *                        LEFT the same way
 *   xTickFormat          'pi' → the x axis counts in units of π: xTickStep
 *                        and xGridStep (and the tickStep / gridStep they
 *                        default from) are multiplied by π, so xTickStep: 0.5
 *                        ticks every π/2 and xGridStep: 0.25 draws gridlines
 *                        every π/4, and each digit prints as a reduced
 *                        fraction of π (π/4, π, 3π/2, −2π); 'fraction' →
 *                        positions in plain units, digits printed as reduced
 *                        fractions (1/40, 3/40, −1/2; integers stay plain).
 *                        Omitted → decimal digits. The tick step (and a π
 *                        axis's grid step) snaps once to the nearest n/d
 *                        with d ≤ 64 within a relative 1e-5, else throws —
 *                        so xTickStep: 0.166667 is π/6 — and every tick is
 *                        exactly k·n/d. Grouping is ignored, and the origin
 *                        rule is the decimal one. These are ordinary tick
 *                        digits — tick size, knockout, relocation, offsets —
 *                        so never fake π or fraction ticks with `texts`
 *                        (lint figure-hand-ticks)
 *   yTickFormat          the same for the y axis (yTickStep, yGridStep)
 *   tickKnockout         false → strokes print over the tick digits. By
 *                        default every stroke passes BEHIND them: buildGraph
 *                        returns the digits as `knockout.texts`, and the
 *                        renderers (figure-svg.mjs) mask the strokes with a
 *                        1.5px glyph-shaped halo around each one.
 *                        Independently, a digit that a SOLID stroke crosses
 *                        moves to the clear side of its axis (a y digit to the
 *                        right of the y-axis, an x digit above the x-axis)
 *                        when that room is free of ink, dots, and text; an
 *                        axis with a nonzero tick offset is never relocated —
 *                        the author has placed it
 *   maxWidth             CSS max-width (default viewBox width + 20)
 *   xMarks,yMarks        [{ at, label?, side?, italic? }] — a NAMED position
 *                        on that axis (a, L, f(a), L + ε): one tick mark at
 *                        `at` (math units, inside the window) in the numbered
 *                        ticks' length, stroke, and colour, with `label` set
 *                        where that axis's tick digit stands — below the
 *                        x-axis / left of the y-axis — at the tick size, in
 *                        italic like the axis letters (italic: false sets it
 *                        upright), `-` printed as U+2212. side: 'above' (x) or
 *                        'right' (y) puts it on the far side and pins it
 *                        there; an unpinned label is relocated, knocked out,
 *                        and offset (xTickOffset / yTickOffset) exactly as a
 *                        tick digit is. Drawn whether or not tickLabels is
 *                        on; `label` omitted draws a bare tick. A mark where a
 *                        numbered tick digit is drawn, two marks at one `at`,
 *                        and an unknown key all throw.
 *
 *   xBareTicks,yBareTicks [values] — regular ticks of a numbered axis drawn
 *                        WITHOUT their digit (in step units: π units on a
 *                        'pi' axis); every other tick is numbered as usual.
 *                        A value that is not a numbered tick of that axis
 *                        (or an axis tickLabels does not number) throws
 *   xTickSides,yTickSides [{ at, side }] — the number of ONE regular tick (at
 *                        in step units, as in xBareTicks) set in a corner of
 *                        the crossing of its tick and its axis: side 'ne',
 *                        'nw', 'se', or 'sw' — for a curve that meets the axis
 *                        AT that tick and would run through the number. It is
 *                        still a tick digit. A number a solid stroke crosses
 *                        in the stated corner throws, naming the clear ones.
 *   xAxis,yAxis          false → leave out that axis (line, arrowheads,
 *                        letter) where its zero line lies outside the window
 *                        and the engine would draw it along the grid edge.
 *                        Throws if the zero line is inside the window, or if
 *                        that axis is numbered (tickLabels) or has marks
 *   xAxisDashed,yAxisDashed [[from, to], …] — spans, in that axis's math
 *                        units, along which the axis LINE is drawn dashed
 *                        ('6 5', the dashed-stroke pattern) — the art's
 *                        hidden axis inside a solid; solid elsewhere. Ticks,
 *                        digits, letter and arrowheads are unchanged. A span
 *                        is clipped to the window; one that reaches the
 *                        window's end dashes on through the overhang to the
 *                        arrowhead's base, and the arrowhead stays solid.
 *                        Throws on a span that is not two finite numbers
 *                        with from < to, spans that overlap or touch, a span
 *                        wholly outside the window, or a left-out axis
 *
 *   points:  [{ at:[x,y], label?, labelSide?, labelNudge?, open? }]
 *             labelSide: 'e','w','n','s','ne','nw','se','sw' (else auto)
 *             labelNudge: [dx,dy] px offset applied to the placed label —
 *             for the rare label that must sit a few px off its natural
 *             station to clear a curve (pair it with labelSide)
 *             open: true → hollow dot. Nothing shows through it: every
 *             stroke and shading is masked out of its hole (`knockout.dots`)
 *   lines:    [{ through:[[x,y],[x,y]] | slope+intercept | x | y,
 *                label?, labelSide?, labelAt?, dashed?, arrows?, faint? }]
 *             x: a → vertical line; y: b → horizontal line
 *             labelAt: 0..1 position along the visible segment (default .78)
 *             labelSide: 'left'|'right' of travel direction (else auto)
 *             faint: true → drawn in the gridline style (stroke-width 0.4,
 *             opacity 0.2), flush with the grid edge — background
 *             construction such as a polar grid's spokes, not a graphed
 *             object. A faint line is never dashed and takes no arrowheads
 *             and no label (each throws), and it is no placement obstacle:
 *             labels may sit on it exactly as they sit on gridlines.
 *   quadratics: [{ a, b?, c?, sideways?, dashed?, arrows? }]
 *             graphs y = ax^2 + bx + c; with sideways:true, graphs
 *             x = ay^2 + by + c; b and c default to 0
 *   cubics:   [{ a, b?, c?, d?, dashed?, arrows? }]
 *             graphs y = ax^3 + bx^2 + cx + d; b, c, and d default to 0
 *             Polynomial curves are clipped to the grid; arrows default true.
 *             arrows may also be 'start' or 'end' for a one-ended curve
 *   polynomials: [{ coeffs:[a0, a1, …], from?, to?, dashed?, arrows? }]
 *             graphs y = a0 + a1·x + a2·x^2 + … for any degree, so a source
 *             curve fitted to a quartic or higher renders from its exact
 *             formula instead of a spline. The leading (last) coefficient
 *             must be nonzero; quadratics/cubics remain the readable shorthand
 *             for degrees 2 and 3.
 *   rationals: [{ num:[a0,…], den:[b0,…], from?, to?, dashed?, arrows? }]
 *             graphs num(x)/den(x) from the exact quotient. Branches split at
 *             each pole on their own, because a run already ends wherever the
 *             curve leaves the grid. Use this for slant- and
 *             vertical-asymptote shapes such as 2/x + x/3 = (x^2+6)/(3x).
 *   smoothCurves: [{ through:[[x,y],...], freeform:true, dashed?, arrows? }]
 *             shape-preserving smooth interpolation through increasing x-values;
 *             REQUIRES freeform:true — an explicit acknowledgment that the
 *             curve is source art with no formula. Known shapes (including
 *             "generic" textbook curves, which should be fitted to an exact
 *             polynomial or sinusoid) must use an analytic primitive:
 *             quadratics, cubics, circles, polylines, or curves.
 *             arrows default false and may be true, 'start', or 'end'
 *   curves:   [{ kind:'sqrt'|'cbrt'|'reciprocal'|'reciprocal-squared'|'sine'
 *                     |'cosine'|'tangent'|'secant'|'cosecant'|'cotangent'
 *                     |'arcsine'|'arccosine'|'arctangent'
 *                     |'exp'|'log'|'logistic',
 *                a?, h?, k?, b?, c?, reflect?, from?, to?, dashed?, arrows? }]
 *             named analytic curves a·f(x−h)+k sampled from their exact
 *             equations. 'sine' draws k + a·sin(b·(x−h)) with angular
 *             frequency b (default 1); 'cosine', 'tangent', 'secant',
 *             'cosecant', and 'cotangent' do the same for their functions,
 *             with each branch of the asymptotic four splitting on its own
 *             wherever the curve leaves the grid (draw the dashed vertical
 *             asymptotes themselves as `lines`). 'arcsine' draws
 *             k + a·arcsin(b·(x−h)) on its closed domain |b·(x−h)| ≤ 1 and
 *             'arccosine' k + a·arccos(b·(x−h)), both sampled parametrically
 *             so the vertical tangents at the domain endpoints stay smooth;
 *             'arctangent' draws k + a·arctan(b·(x−h)) with its horizontal
 *             asymptotes approached, never touched. 'exp' draws k + a·b^(x−h) and 'log'
 *             draws k + a·log_b(x−h), both with base b (default e), the log
 *             sampled in y so its vertical tangent stays smooth.
 *             'log' also takes reflect:true, mirroring the branch about its
 *             vertical asymptote to draw k + a·log_b(h−x) on x < h — the
 *             y-axis-reflected logarithm, which otherwise has no analytic
 *             spelling at all.
 *             'logistic' draws k + c/(1 + a·e^(−b(x−h))): the S-curve of
 *             §4.7–4.8, written with the TEXTBOOK's parameter names, so `c`
 *             is the carrying capacity and `a` is the model's shape
 *             parameter — NOT the vertical scale `a` names on every other
 *             kind. Quadratics,
 *             cubics, polynomials, and curves accept
 *             from/to (math x; y for sideways quadratics) to trim the drawn
 *             domain, e.g. to end a curve with an arrow mid-grid.
 *   segments: [{ from:[x,y], to:[x,y], dashed?, label?, labelSide?, arrows?,
 *                faint? }]
 *             arrows: true | 'start' | 'end' — an indicator ray, e.g. the
 *             "Domain" extent drawn above a graph to show it continues
 *             faint: true → the gridline style (stroke-width 0.4, opacity
 *             0.2) between its two endpoints — a half polar grid's spokes
 *             from the pole to the rim; never dashed, no arrowheads, no
 *             label (each throws), and no placement obstacle
 *   guides:   [[x,y], …]  dashed axis crosshair to each point
 *   slopeTriangles: [{ from:[x,y], to:[x,y], riseLabel?, runLabel?,
 *                      order? ('vh' vertical-first default, or 'hv') }]
 *   circles:  [{ at:[x,y], r | rx+ry, from?, to?, dashed?, faint? }]
 *             a real SVG ellipse, never a spline. rx/ry give unequal
 *             semi-axes in MATH units; from/to (degrees counter-clockwise
 *             from the positive x-axis) draw an exact elliptical arc instead
 *             of the closed curve, e.g. from:0 to:180 for an upper semicircle.
 *             faint: true → the ring or arc draws in the gridline style
 *             (stroke-width 0.4, opacity 0.2) — a polar grid's rings — is
 *             never dashed (throws), and is no placement obstacle
 *   hyperbolas: [{ at:[h,k], a, b, vertical?, dashed?, arrows? }]
 *             the standard-form conic (x−h)²/a² − (y−k)²/b² = 1: two branches
 *             opening left/right from vertices (h±a, k). vertical:true graphs
 *             (y−k)²/a² − (x−h)²/b² = 1 instead, opening up/down from
 *             (h, k±a). Branches clip to the grid (no from/to). The dashed
 *             asymptotes and central rectangle of the textbook construction
 *             are their own objects — author them as `lines` and `segments`.
 *   regions:  [{ line:<line spec> | quadratic:<quadratic spec>, side:[x,y]
 *                test point, dashed?, label?, labelSide?, labelAt? }]
 *             boundary drawn dashed for strict inequalities; the label
 *             rides on the boundary line and places like any line label.
 *             A quadratic boundary shades between the parabola and the
 *             window edge on the test point's side; it cannot carry a
 *             label (curve strokes draw no text) — use a texts entry
 *   areas:    [{ top:<function>, bottom?:<function>, from, to }]
 *             the regions' translucent fill between two functions over the
 *             x-interval [from, to] (from < to): the area under a curve, a
 *             Riemann rectangle, the region between two curves. A <function>
 *             is a bare number (a constant; bottom defaults to 0) or ONE
 *             entry of an existing family tagged by its singular name:
 *             { line:<lines entry> } (not vertical), { quadratic:… } (not
 *             sideways), { cubic:… }, { polynomial:… }, { rational:… }, or
 *             { curve:<curves entry> }, { circle:<circles entry + arc:
 *             'upper'|'lower'> } (from/to inside the x-extent h ± rx), or
 *             { hyperbola:<hyperbolas entry with vertical:true + branch:
 *             'upper'|'lower'> }, or { polyline:<polylines entry> } (x
 *             strictly increasing over [from, to], inside its x-extent;
 *             the edge is its own vertices, interpolated at from and to).
 *             The edge is sampled on that family's
 *             own stroke lattice, so it runs through the vertices of the same
 *             entry drawn as a stroke (a circle's exact arc is sampled
 *             uniformly in angle, densest at its vertical tangents). Where top dips below bottom the fill
 *             still lies between them; the fill is clipped to the grid. It
 *             has NO stroke and no label (throws) — draw the bounding curve,
 *             the verticals, and any rectangle outline as strokes, and name
 *             the area with a texts entry. A function undefined anywhere on
 *             [from, to] (a pole, a square root of a negative) throws.
 *         or [{ parametric:<parametric entry>, toPole? | inner? }]
 *             the region a parametric or polar curve bounds over its own
 *             from/to, closed by joining its ends; toPole:true closes it
 *             through the origin (a polar sector), and inner:<parametric
 *             entry> closes it back along a second curve traced the same way
 *             (the region between two polar curves). Clipped to the grid; a
 *             curve that breaks on its from/to throws. `parametric` may be a
 *             list of pieces, joined in order by straight lines, and
 *             holes:[<entry or list>] cuts closed curves out (even-odd).
 *   slopeField: { f, xStep, yStep, xFrom?, xTo?, yFrom?, yTo?, length?,
 *                 arrows?, vars?, solutions?: [{ through:[x0,y0], from?, to?,
 *                 dashed?, arrows?, point? }] }
 *             the direction field of y′ = f(x, y): at every lattice point
 *             (xFrom + i·xStep, yFrom + j·yStep) a short stroke centred on
 *             the point along the solution's tangent there. `f` is the
 *             right-hand side as a string — "3x+2y-4", "(x-3)(y^2-4)",
 *             "x/y", "sin(x)cos(y)", "e^(-x)" — read by slope-field.mjs's own
 *             small parser (never eval); `vars` renames the two variables,
 *             independent first (["t","P"]). xFrom…yTo default to the
 *             multiples of the step inside the window and must lie in it;
 *             each span must be a whole number of steps, and a field of
 *             more than 2,500 points throws. Every stroke is `length` px
 *             long ON SCREEN (default 0.6 of the smaller lattice spacing),
 *             so steep and shallow slopes read alike and the tangent is true
 *             under unequal xUnit/yUnit; it is vertical where f is ±∞ and
 *             omitted where f is undefined (NaN). arrows:true adds a small
 *             head at the end of increasing x (none on a vertical stroke) —
 *             for source art that draws arrows. Strokes are thin (1px)
 *             and are soft placement obstacles; one that a label or `texts`
 *             box would print across is left out whole, the way a dashed
 *             guide gaps behind label ink. Tick digits knock out of it like
 *             any stroke.
 *             solutions: the solution curve through each `through` point,
 *             integrated from the SAME f (RK4 in screen arc length, half a
 *             pixel a step — slope-field.mjs), both ways from the point, in
 *             the ordinary curve stroke. It ends at the window's edge, at
 *             from/to (math x) if given, and where f stops being defined or
 *             the solution meets a pole of f. arrows default false (true |
 *             'start' | 'end'); point:true plots the initial condition as a
 *             `points` entry, and point:{ label?, labelSide?, labelNudge?,
 *             open? } labels it the way a point is labelled. A solution
 *             draws no text of its own (a `label` throws) — name the curve
 *             with a texts entry. An equilibrium solution is an ordinary
 *             horizontal `lines` entry.
 *   vectorField: { P, Q, xStep, yStep, xFrom?, xTo?, yFrom?, yTo?,
 *                 scale? | unitLength?, centered?, dots?, exclude? }
 *             the arrows of F = ⟨P, Q⟩ on a lattice, each scale·F from its
 *             point (vector-field.mjs has the rules). Thin (1px), under every
 *             curve; an arrow a label or a tick digit would cut is left out
 *             whole. Not together with slopeField.
 *   axes:     false → no axis, letter, tick, or grid (a schematic region).
 *   orientation (on segments, polylines, circles, parametric): direction
 *             heads centred on the stroke — fractions of a segment, piece
 *             positions of a polyline, degrees of a circle (traced from → to,
 *             so from:360, to:0 is clockwise), parameter values; true = the
 *             middle (of every piece, on a polyline).
 *   functions: [{ f, var?, from?, to?, dashed?, arrows? }]
 *             the curve y = f(x) of a formula no family above draws, `f`
 *             written as text in slope-field.mjs's expression form with one
 *             variable — "(4+14e^(x^2+x))/(1-7e^(x^2+x))" — `x` unless `var`
 *             names another letter. Drawn in the ordinary curve stroke with
 *             the families' options: from/to (math x) trim the domain,
 *             dashed, and arrows (both ends of every branch by default, as
 *             the families draw them; false | 'start' | 'end'). Sampled from
 *             the families' quarter-pixel lattice and bisected until no
 *             chord is longer than half a pixel on screen; a branch is cut
 *             exactly on the window's edge where it leaves, and the curve
 *             breaks at a pole, where f is undefined, and at a jump —
 *             asymptotes are NOT drawn for you (dashed `lines`). A formula
 *             that draws nothing in the window throws; so does a `label`
 *             (name the curve with a texts entry). `areas` takes
 *             { function:<functions entry> } as a top or bottom.
 *   parametric: [{ x, y, from, to, var?, dashed?, arrows?, orientation?, light?, faint? }]
 *            or [{ r, from, to, var?, dashed?, arrows?, orientation?, light?, faint? }]
 *             the curve (x(t), y(t)) for the parameter from `from` to `to`
 *             (both required, from < to; numbers, or text such as "2pi" and
 *             "-pi/2"), or the polar curve r(theta), a negative r drawn on
 *             the opposite ray. The formulas are in the `functions` form; the
 *             variable is t (theta for r) unless `var` names another letter
 *             or "theta". Sampled uniformly in the parameter and bisected
 *             until no chord is longer than half a pixel; cut exactly on the
 *             window's edge, broken at a pole, a jump, and where undefined.
 *             arrows default false; true | 'start' | 'end' put the ordinary
 *             outward head where the drawn curve begins and/or ends.
 *             orientation: [t, …] (or true, the middle of the range) puts a
 *             head centred on the curve at each value, pointing the way the
 *             parameter increases; a value out of the window or at a cusp
 *             throws. An entry that draws nothing throws; so does a `label`.
 *             light: true prints only the vertices the stroke needs: those
 *             left out lie within LIGHT_TOLERANCE px of the printed path
 *             (`thinned`). Sampling, heads, and label placement are the same.
 *             faint: true → the gridline style, as on a segment: background
 *             (a ruling), never dashed, no arrows or orientation, no
 *             placement obstacle.
 *   texts:   [{ at:[x,y], text, anchor?, dx?, dy?, italic?, bold?, fontSize?,
 *               knockout? }]
 *             escape hatch for axis words, quadrant notes, etc.
 *             knockout: true → every stroke passes BEHIND this label, as
 *             behind a tick digit: a level's number ON its contour. The halo
 *             is wide enough to close a digit's counter and the room between
 *             two digits; the tint of an area and a plotted dot are not cut.
 */

import { GEOMETRY_EPSILON } from './geometry-constants.mjs'
import { fitTextBox, measureTextWidth, isMeasured } from './text-metrics.mjs'
import { figureNodes, svgAttrName } from './figure-svg.mjs'
import { assertLabelMarkup, fractionShift, hasFraction, labelSpans, scriptReach, splitFractions, leans } from './label-markup.mjs'
import { compileFieldExpression, compileFunctionExpression, compileNumber, compileParameterExpression, sampleFunction, sampleParametric, traceSolution } from './slope-field.mjs'
import { NO_ARROW_DOT, TAIL_DOT, fieldArrow, fieldPaths, readVectorField } from './vector-field.mjs'

// Figures in three dimensions are their own module; every tool that reads
// the builders from here finds this one beside them.
export { buildSpace } from './space-figure.mjs'

const FONT = 13

/** t-interval (within [0,1]) where segment a→b passes through box bb, or null */
function segBoxInterval(a, b, bb) {
  const d = [b[0] - a[0], b[1] - a[1]]
  let t0 = 0, t1 = 1
  for (const [p, q] of [[-d[0], a[0] - bb[0]], [d[0], bb[2] - a[0]], [-d[1], a[1] - bb[1]], [d[1], bb[3] - a[1]]]) {
    if (p === 0) { if (q < 0) return null; continue }
    const r = q / p
    if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r)
  }
  return t0 < t1 ? [t0, t1] : null
}

/** t-intervals of segment a→b OUTSIDE every box (each inflated by pad) —
    shared by buildGraph (strokes pass behind tick digits) and buildFigure
    (gapTexts segments pass behind text entries, the Sarrus-mnemonic case) */
function segmentRunsOutsideBoxes(a, b, pad, boxes) {
  const cuts = []
  for (const bb of boxes) {
    const iv = segBoxInterval(a, b, [bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad])
    if (iv) cuts.push(iv)
  }
  if (!cuts.length) return [[0, 1]]
  cuts.sort((p, q) => p[0] - q[0])
  const runs = []
  let t = 0
  for (const [c0, c1] of cuts) {
    if (c0 > t + 1e-6) runs.push([t, Math.min(c0, 1)])
    t = Math.max(t, c1)
    if (t >= 1) break
  }
  if (t < 1 - 1e-6) runs.push([t, 1])
  return runs
}
const MIN_EFFECTIVE_FONT = 12 // px on screen, after any CSS max-width shrink
const MAX_GENERATED_STEPS = 10_000
const MAX_FIELD_POINTS = 2_500

/**
 * Text can be placed only from measured widths, never estimated ones, and a
 * figure that renders below MIN_EFFECTIVE_FONT is illegible: when the
 * builder's natural width exceeds its CSS max-width, the base font scales UP
 * so the on-screen size never drops below the floor.
 */
function fontFloor(naturalWidth, maxWidth) {
  const shrink = Math.min(1, maxWidth / naturalWidth)
  return Math.max(FONT, Math.ceil((MIN_EFFECTIVE_FONT / shrink) * 2) / 2)
}

/**
 * Final fit pass: expand the viewBox to cover every element the builder
 * emitted, so no label (or out-of-grid annotation) can ever clip. Sides that
 * nothing crosses stay exactly at the natural 0/0/W/H, so an in-bounds
 * figure keeps its historical viewBox byte for byte. `<path>` data is read
 * only where it is all straight lines (a vector field may leave the window):
 * the other paths come from circle arcs and smoothCurve beziers, both bounded
 * by grid geometry that never approaches the margin.
 */
const STRAIGHT_PATH = /^[ML\d\s.Z-]+$/ // a vector field's arrows, a region with holes: every number is a vertex
function fitViewBox(els, W, H) {
  let x0 = 0, y0 = 0, x1 = W, y1 = H
  const eat = (x, y, pad = 2) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    x0 = Math.min(x0, x - pad); y0 = Math.min(y0, y - pad)
    x1 = Math.max(x1, x + pad); y1 = Math.max(y1, y + pad)
  }
  for (const { tag, attrs, text } of els) {
    if (tag === 'text') {
      assertLabelMarkup(text) // an unclosed or empty `_{`, `^{`, `\mathbf{` is an error
      const b = fitTextBox({
        x: attrs.x, y: attrs.y, text,
        fontSize: attrs.fontSize || FONT,
        textAnchor: attrs.textAnchor,
        italic: attrs.fontStyle === 'italic',
        bold: attrs.fontWeight === 'bold',
      })
      eat(b[0], b[1], 0); eat(b[2], b[3], 0)
    } else if (tag === 'line') {
      eat(+attrs.x1, +attrs.y1); eat(+attrs.x2, +attrs.y2)
    } else if (tag === 'polyline' || tag === 'polygon') {
      for (const pair of String(attrs.points).trim().split(/\s+/)) {
        const [x, y] = pair.split(',')
        eat(+x, +y)
      }
    } else if (tag === 'path' && STRAIGHT_PATH.test(attrs.d)) {
      const c = attrs.d.match(/-?[\d.]+/g).map(Number)
      for (let i = 0; i + 1 < c.length; i += 2) eat(c[i], c[i + 1])
    } else if (tag === 'circle') {
      const r = +attrs.r
      eat(+attrs.cx - r, +attrs.cy - r); eat(+attrs.cx + r, +attrs.cy + r)
    } else if (tag === 'ellipse') {
      eat(+attrs.cx - +attrs.rx, +attrs.cy - +attrs.ry)
      eat(+attrs.cx + +attrs.rx, +attrs.cy + +attrs.ry)
    }
  }
  const x = Math.floor(x0), y = Math.floor(y0)
  return { x, y, w: Math.ceil(x1) - x, h: Math.ceil(y1) - y }
}

/** The no-break space that holds a drawn bar's place in its label: an ordinary
    space would collapse against a neighbour or be trimmed at either end. */
const BAR_GAP = ' '

/**
 * Draw every `|` in a label as a bar, not as the font's glyph *(October 13,
 * 2026, Precalculus 10.3)*. Helvetica's `|` is a plain stem the height of an
 * `l`, so the latus-rectum label `(p, |2p|)` read "(p, l2pl)". Fallback glyphs
 * (U+2223 ∣, U+FF5C ｜, U+23D0 ⏐) come from whatever symbol font a platform
 * has, at whatever height and width it gives them. So the label keeps a
 * no-break space where each bar stood, and a filled rect — the bar — is drawn
 * in that gap from the parenthesis depth below the baseline to the
 * parenthesis height above it, as an absolute-value bar is set beside `(`.
 * Positions come from the same measured advances that placed the label (the
 * Helvetica, Arial, and Liberation Sans advances agree). A rect is fill, not
 * stroke: it is never masked behind a tick digit or read by the overlap
 * checker as a line through its own label, and `currentColor` keeps it in
 * the label's colour in dark mode. In an italic label too: only its letters
 * slant (since December 23, 2026). Run once per builder, before the
 * fit pass; it mutates the text els in place, so `knockout` identities hold.
 */
function drawLabelBars(els) {
  for (let i = 0; i < els.length; i++) {
    const el = els[i]
    if (el.tag !== 'text' || !String(el.text).includes('|')) continue
    const italic = el.attrs.fontStyle === 'italic'
    // a bar is placed by measured widths: an italic label with a character the
    // table lacks (`|z₂ − z₁|`) keeps the font's own bar, which stands upright
    if (italic && !isMeasured(el.text.replace(/\\\w+|[{}_^]/g, ''))) continue
    if (hasFraction(el.text) && splitFractions(el.text).some((part) => `${part.num ?? ''}${part.den ?? ''}`.includes('|'))) {
      throw new Error(`label "${el.text}": a | inside a \\frac is not drawn — set the bars around the fraction, or write the label another way`)
    }
    const chars = Array.from(String(el.text).replaceAll('|', BAR_GAP))
    const bars = Array.from(String(el.text)).flatMap((ch, k) => (ch === '|' ? [k] : []))
    const size = Number(el.attrs.fontSize || FONT), bold = el.attrs.fontWeight === 'bold'
    // the advance alone: an italic label's measured width ends in a pad for its slant
    const advance = (text) => (text ? measureTextWidth(text, size, { bold, italic }) - (italic ? 0.12 * size : 0) : 0)
    const w = advance(chars.join(''))
    const X = Number(el.attrs.x), Y = Number(el.attrs.y)
    const x0 = el.attrs.textAnchor === 'middle' ? X - w / 2 : el.attrs.textAnchor === 'end' ? X - w : X
    const gap = measureTextWidth(BAR_GAP, size), stem = 0.085 * size
    const rects = bars.map((k) => {
      // and it clears a slanted f or P that leans into it
      const cx = x0 + advance(chars.slice(0, k).join('')) + gap / 2 + (italic && leans(chars[k - 1] ?? '') ? 0.06 * size : 0)
      return {
        tag: 'rect',
        attrs: {
          x: (cx - stem / 2).toFixed(2), y: (Y - 0.74 * size).toFixed(2),
          width: stem.toFixed(2), height: (0.95 * size).toFixed(2), fill: el.attrs.fill || 'currentColor',
        },
      }
    })
    el.text = chars.join('')
    els.splice(i + 1, 0, ...rects)
    i += rects.length
  }
}

function stepCount(min, max, step, label) {
  const count = Math.floor((max - min) / step) + 1
  if (!Number.isFinite(count) || count > MAX_GENERATED_STEPS) {
    throw new Error(`${label} would generate too many elements`)
  }
  return count
}

/**
 * A real root of the polynomial a0 + a1·x + … inside [lo, hi], or null — how
 * an `areas` edge refuses a rational whose pole lies inside its interval. A
 * dense sign scan finds every odd-multiplicity root; a ternary search at each
 * local minimum of |p| finds the even ones (a double pole such as 1/(x−1)²
 * never changes sign) to a relative 1e-10.
 */
function polynomialRootIn(coeffs, lo, hi) {
  const p = (x) => coeffs.reduceRight((acc, c) => acc * x + c, 0)
  const N = 2048
  const xs = Array.from({ length: N + 1 }, (_, i) => lo + ((hi - lo) * i) / N)
  const vs = xs.map(p)
  const scale = Math.max(...vs.map(Math.abs), ...coeffs.map(Math.abs))
  for (let i = 0; i <= N; i++) {
    if (vs[i] === 0) return xs[i]
    if (i > 0 && Math.sign(vs[i]) !== Math.sign(vs[i - 1])) return (xs[i - 1] + xs[i]) / 2
  }
  for (let i = 0; i <= N; i++) {
    const v = Math.abs(vs[i])
    if ((i > 0 && Math.abs(vs[i - 1]) < v) || (i < N && Math.abs(vs[i + 1]) < v)) continue
    let a = xs[Math.max(0, i - 1)], b = xs[Math.min(N, i + 1)]
    for (let k = 0; k < 100; k++) {
      const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3
      if (Math.abs(p(m1)) < Math.abs(p(m2))) b = m2; else a = m1
    }
    const x = (a + b) / 2
    if (Math.abs(p(x)) <= 1e-10 * scale) return x
  }
  return null
}

/** Sutherland–Hodgman: clip a px polygon to the axis-aligned rectangle
    [x0, x1] × [y0, y1]. Winding is preserved inside the rectangle, so a
    self-crossing (figure-eight) polygon keeps both of its lobes. */
function clipPolygonToRect(pts, x0, y0, x1, y1) {
  const edges = [
    [(p) => p[0] >= x0, (p, q) => [x0, p[1] + ((q[1] - p[1]) * (x0 - p[0])) / (q[0] - p[0])]],
    [(p) => p[0] <= x1, (p, q) => [x1, p[1] + ((q[1] - p[1]) * (x1 - p[0])) / (q[0] - p[0])]],
    [(p) => p[1] >= y0, (p, q) => [p[0] + ((q[0] - p[0]) * (y0 - p[1])) / (q[1] - p[1]), y0]],
    [(p) => p[1] <= y1, (p, q) => [p[0] + ((q[0] - p[0]) * (y1 - p[1])) / (q[1] - p[1]), y1]],
  ]
  let out = pts
  for (const [inside, cross] of edges) {
    const input = out
    out = []
    for (let i = 0; i < input.length; i++) {
      const cur = input[i], prev = input[(i + input.length - 1) % input.length]
      if (inside(cur)) {
        if (!inside(prev)) out.push(cross(prev, cur))
        out.push(cur)
      } else if (inside(prev)) out.push(cross(prev, cur))
    }
    if (!out.length) break
  }
  return out
}

/** greatest common divisor of two integers (a tick fraction's reduction) */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a))

// ---------------------------------------------------------------------------
// small vector helpers
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const len = (v) => Math.hypot(v[0], v[1])
const norm = (v) => { const l = len(v) || 1; return [v[0] / l, v[1] / l] }

/** distance from point p to segment a-b (all px) */
function distToSeg(p, a, b) {
  const ab = sub(b, a)
  const t = Math.max(0, Math.min(1,
    ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / ((ab[0] ** 2 + ab[1] ** 2) || 1)))
  return len(sub(p, [a[0] + t * ab[0], a[1] + t * ab[1]]))
}

/** U+2212 for negatives so minus signs render full-width */
export const mathMinus = (s) => String(s).replace(/-/g, '−')

/**
 * The render defaults `<graph-plot>` applies on top of an authored `grid`.
 *
 * They live here, next to the renderer that honors them, so that
 * `parseGraphPlotConfig` can validate the config the component will ACTUALLY
 * render. It used to validate a different one: the tick-label ceiling only ran
 * when the author had set `tickLabels`, and the tick step defaulted to the
 * grid step. An authored `{"grid":{"xMin":-1e6,"xMax":1e6}}` therefore passed
 * `npm run lint` and then asked the browser for a million tick labels.
 * (`tickKnockout` and digit relocation default ON in buildGraph itself, so
 * the plot's tick digits get them with no entry here.)
 */
export const GRAPH_PLOT_RENDER_DEFAULTS = Object.freeze({ tickLabels: true, tickStep: 2 })

// ---------------------------------------------------------------------------
/**
 * Every key buildGraph reads, top level and per entry (December 23, 2026). A
 * key outside these lists throws: `vectors` and `rightAngles` belong to the
 * other builders, and a graph that ignored them lost the objects without a
 * word. (`functions`, `parametric`, `areas`, `slopeField`, `vectorField`, and
 * the axis marks check their own entries; buildSpace checks everything.)
 */
const GRAPH_KEYS = Object.freeze([
  'ariaLabel', 'kind', 'type', 'maxWidth', 'xMin', 'xMax', 'yMin', 'yMax', 'unit', 'xUnit', 'yUnit', 'margin',
  'caption', 'xLabel', 'yLabel', 'axes', 'xAxis', 'yAxis', 'xAxisDashed', 'yAxisDashed',
  'grid', 'gridStep', 'xGridStep', 'yGridStep', 'tickLabels', 'tickStep', 'xTickStep', 'yTickStep',
  'tickGrouping', 'xTickGrouping', 'yTickGrouping', 'tickKnockout', 'xTickOffset', 'yTickOffset',
  'xTickFormat', 'yTickFormat', 'xTickSides', 'yTickSides', 'xBareTicks', 'yBareTicks', 'xMarks', 'yMarks', 'quadrantLabels',
  'points', 'lines', 'quadratics', 'cubics', 'polynomials', 'rationals', 'smoothCurves', 'segments', 'guides',
  'circles', 'hyperbolas', 'polylines', 'curves', 'functions', 'parametric', 'slopeTriangles', 'regions', 'areas',
  'texts', 'slopeField', 'vectorField',
])
const STROKE = ['from', 'to', 'dashed', 'arrows']
const GRAPH_ENTRY_KEYS = Object.freeze({
  points: ['at', 'label', 'labelSide', 'labelNudge', 'open'],
  lines: ['through', 'slope', 'intercept', 'x', 'y', 'label', 'labelSide', 'labelAt', 'dashed', 'arrows', 'faint'],
  quadratics: ['a', 'b', 'c', 'sideways', ...STROKE],
  cubics: ['a', 'b', 'c', 'd', ...STROKE],
  polynomials: ['coeffs', ...STROKE],
  rationals: ['num', 'den', ...STROKE],
  smoothCurves: ['through', 'freeform', 'dashed', 'arrows'],
  curves: ['kind', 'a', 'h', 'k', 'b', 'c', 'reflect', ...STROKE],
  segments: [...STROKE, 'label', 'labelSide', 'nudge', 'faint', 'orientation'],
  circles: ['at', 'r', 'rx', 'ry', 'from', 'to', 'dashed', 'faint', 'orientation'],
  hyperbolas: ['at', 'a', 'b', 'vertical', ...STROKE], // from and to are refused below, with the reason
  polylines: ['through', 'dashed', 'arrows', 'orientation'],
  slopeTriangles: ['from', 'to', 'riseLabel', 'runLabel', 'riseNudge', 'runNudge', 'order'],
  regions: ['line', 'quadratic', 'side', 'dashed', 'label', 'labelSide', 'labelAt'],
  texts: ['at', 'text', 'dx', 'dy', 'anchor', 'fontSize', 'italic', 'bold', 'knockout'],
})
/** what to write instead, for the keys an author carries over from another kind */
const NOT_ON_A_GRAPH = Object.freeze({
  vectors: 'a "space" key; on a graph a vector is a segments entry with "arrows":"end", and a field is vectorField',
  rightAngles: 'a "figure" key; on a graph draw the square mark as a polylines entry',
  polygons: 'a "figure" or "space" key; on a graph the outline is a polylines entry and the fill an areas entry',
  surfaces: 'a "space" key', quadrics: 'a "space" key', boxes: 'a "space" key', planes: 'a "space" key',
  angles: 'a "space" key; on a graph an angle arc is a circles entry with from and to', projection: 'a "space" key',
})
/** throw on a key of the object `value` outside `allowed`; anything but a plain object is left to the builder's own checks */
function assertKeys(value, allowed, where, hints = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return
  for (const key of Object.keys(value)) {
    if (allowed.includes(key)) continue
    throw new Error(`${where}: unknown key ${JSON.stringify(key)}${Object.hasOwn(hints, key) ? hints[key] : ''} — the keys are ${allowed.join(', ')}`)
  }
}
function assertEntryKeys(props, families, hints) {
  for (const [family, allowed] of Object.entries(families)) {
    if (Array.isArray(props[family])) props[family].forEach((entry, i) => assertKeys(entry, allowed, `${family}[${i}]`, hints))
  }
}

function assertGraphKeys(props) {
  for (const key of Object.keys(props)) {
    if (GRAPH_KEYS.includes(key)) continue
    const why = Object.hasOwn(NOT_ON_A_GRAPH, key) ? NOT_ON_A_GRAPH[key] : `the keys are ${GRAPH_KEYS.join(', ')}`
    throw new Error(`graph spec: unknown key ${JSON.stringify(key)} — ${why}`)
  }
  assertEntryKeys(props, GRAPH_ENTRY_KEYS, { label: ' (it draws no text; name it with a texts entry)' })
}

export function buildGraph(props) {
  assertGraphKeys(props)
  const {
    xMin = -7, xMax = 7, yMin = -7, yMax = 7,
    unit = 20, xUnit: ux = unit, yUnit: uy = unit,
    margin = 26,
    caption,
    xLabel = 'x', yLabel = 'y',
    axes = true,
    grid = axes, gridStep = 1, xGridStep: xGridUnits = gridStep, yGridStep: yGridUnits = gridStep,
    tickLabels = false, tickStep,
    xTickStep: xTickUnits = tickStep ?? xGridUnits, yTickStep: yTickUnits = tickStep ?? yGridUnits,
    tickGrouping = true, xTickGrouping = tickGrouping, yTickGrouping = tickGrouping,
    tickKnockout = true, xTickOffset = 0, yTickOffset = 0, xTickFormat, yTickFormat,
    quadrantLabels = false,
    points = [], lines = [], quadratics = [], cubics = [], polynomials = [], rationals = [],
    smoothCurves = [], segments = [], guides = [],
    circles = [], hyperbolas = [], polylines = [], curves = [], functions = [], parametric = [],
    slopeTriangles = [], regions = [], areas = [], texts = [],
    xMarks = [], yMarks = [], xAxis = axes, yAxis = axes, xBareTicks = [], yBareTicks = [],
    xTickSides = [], yTickSides = [],
    xAxisDashed = [], yAxisDashed = [], slopeField, vectorField,
  } = props

  // A 'pi' axis states its steps in units of π: xTickStep 0.5 ticks every
  // π/2. Every step on that axis — tick and grid alike, including the
  // tickStep/gridStep they default from — is scaled once, here, so all the
  // code below (gridValues, spacedStep's thinning, the tick loop) sees plain
  // math units and never needs to know. A non-number is passed through
  // unscaled so the step validation below still names it.
  for (const [name, format] of [['xTickFormat', xTickFormat], ['yTickFormat', yTickFormat]]) {
    if (format !== undefined && format !== 'pi' && format !== 'fraction') {
      throw new Error(`${name} must be 'pi', 'fraction', or omitted`)
    }
  }
  // Content can write π/6 only as the decimal 0.166667, and per-value
  // rounding drifts with k (k · 0.166667 · 6 is off by 2e-6·k). So a 'pi' or
  // 'fraction' axis rationalizes its labeled tick step — and a 'pi' axis its
  // grid step — ONCE, to the nearest n/d with d ≤ 64 within a relative 1e-5;
  // every tick is then the integer k × n/d, its label the exact reduced k·n/d
  // and its position that rational times π (or 1). A step that is not a
  // positive finite number is left for the step validation below to name.
  const rationalStep = (step, name, format) => {
    if (typeof step !== 'number' || !Number.isFinite(step) || step <= 0) return null
    let best = null
    for (let d = 1; d <= 64; d++) {
      const n = Math.round(step * d)
      const err = Math.abs(step - n / d)
      if (n > 0 && (!best || err < best.err)) best = { n, d, err }
    }
    if (!best || best.err > 1e-5 * step) {
      throw new Error(`${name} ${step} on a '${format}' axis is not within 1e-5 of a fraction with a denominator of 64 or less`)
    }
    const g = gcd(best.n, best.d)
    return [best.n / g, best.d / g]
  }
  const labelsX = tickLabels === true || tickLabels === 'x'
  const labelsY = tickLabels === true || tickLabels === 'y'
  const xTickRational = xTickFormat && labelsX ? rationalStep(xTickUnits, 'xTickStep', xTickFormat) : null
  const yTickRational = yTickFormat && labelsY ? rationalStep(yTickUnits, 'yTickStep', yTickFormat) : null
  const xGridRational = xTickFormat === 'pi' && grid ? rationalStep(xGridUnits, 'xGridStep', 'pi') : null
  const yGridRational = yTickFormat === 'pi' && grid ? rationalStep(yGridUnits, 'yGridStep', 'pi') : null
  const snapped = (rational, raw) => (rational ? rational[0] / rational[1] : raw)
  const piScaled = (step, format) => (format === 'pi' && typeof step === 'number' ? step * Math.PI : step)
  const xGridStep = piScaled(snapped(xGridRational, xGridUnits), xTickFormat)
  const yGridStep = piScaled(snapped(yGridRational, yGridUnits), yTickFormat)
  const xTickStep = piScaled(snapped(xTickRational, xTickUnits), xTickFormat)
  const yTickStep = piScaled(snapped(yTickRational, yTickUnits), yTickFormat)

  if (![xMin, xMax, yMin, yMax, ux, uy, margin].every(Number.isFinite)
    || xMin >= xMax || yMin >= yMax || ux <= 0 || uy <= 0 || margin < 0) {
    throw new Error('Graph needs finite increasing bounds, positive units, and a nonnegative margin')
  }
  if (grid && (!Number.isFinite(xGridStep) || xGridStep <= 0
    || !Number.isFinite(yGridStep) || yGridStep <= 0)) {
    throw new Error('Graph grid steps must be positive numbers')
  }
  if (tickKnockout !== true && tickKnockout !== false) throw new Error('tickKnockout must be true or false')
  for (const [name, offset] of [['xTickOffset', xTickOffset], ['yTickOffset', yTickOffset]]) {
    if (!Number.isFinite(offset) || offset < 0) throw new Error(`${name} must be a finite number of px, 0 or more`)
  }
  const xGridCount = grid ? stepCount(xMin, xMax, xGridStep, 'xGridStep') : 0
  const yGridCount = grid ? stepCount(yMin, yMax, yGridStep, 'yGridStep') : 0

  const mTop = margin + (caption ? 22 : 0)
  const W = (xMax - xMin) * ux + 2 * margin
  const H = (yMax - yMin) * uy + margin + mTop
  const ox = margin - xMin * ux
  const oy = mTop + yMax * uy
  const px = ([mx, my]) => [ox + ux * mx, oy - uy * my]

  // CSS max-width shrinks a dense figure on screen; scale fonts so nothing
  // renders below the legibility floor. (The fit pass can widen the final
  // viewBox a little past W, so the shrink here is the natural-width bound —
  // within a couple percent of the shipped one.)
  const cssMaxWidth = props.maxWidth ?? Math.min(W + 20, 360)
  const FS = fontFloor(W, cssMaxWidth)
  const fsScale = FS / FONT
  const tickFS = Math.ceil(11 * fsScale)
  const quadrantFS = Math.ceil(15 * fsScale)

  // grid rectangle in px
  const gx0 = px([xMin, 0])[0], gx1 = px([xMax, 0])[0]
  const gy0 = px([0, yMax])[1], gy1 = px([0, yMin])[1]
  // axes overshoot the grid a little, arrowheads at the tips. Every head is
  // AH long and 2·AW wide — 10 × 7, apex 39° (October 13, 2026): a 10 × 10
  // head has a 53° apex, so on a line at its half-angle — the x′-axis of
  // Precalculus 10.4, at 26.57° — one edge lies flat and the head reads as a
  // ▲ / ▶ glyph sitting on the line, not as the line's arrow. The axes take
  // the same head so every arrow in a figure is one shape.
  const OVER = 12, AH = 10, AW = 3.5, HEAD_HW = AW

  const els = []
  const allLines = [...lines] // regions append their boundary lines
  const allQuadratics = [...quadratics] // quadratic-boundary regions append here
  const allSegments = [...segments]
  const obstacles = [] // px segments labels must clear
  const labelBoxes = [] // placed label bboxes [x0,y0,x1,y1]
  const strokeGapBoxes = [] // tick digits + axis letters; strokes pass BEHIND these
  const dotPx = [] // plotted dot centres
  const tickDigits = [] // { el, box, axis } — box is the SAME array labelBoxes/strokeGapBoxes hold
  const arrowTips = [] // arrowhead tip px points
  const arrowHeads = [] // arrowhead triangles [tip, wing, wing], as drawn
  const solidInk = [] // px segments of SOLID strokes only — what moves a tick digit

  const add = (tag, attrs, text) => { els.push(text === undefined ? { tag, attrs } : { tag, attrs, text }) }

  // --- normalize a line spec to two math anchor points -------------------
  function lineAnchors(spec) {
    if (spec.through) return spec.through
    if (spec.x !== undefined) return [[spec.x, 0], [spec.x, 1]]
    if (spec.y !== undefined) return [[0, spec.y], [1, spec.y]]
    if (spec.slope !== undefined) {
      const b = spec.intercept ?? 0
      return [[0, b], [1, spec.slope + b]]
    }
    throw new Error('line spec needs through / slope+intercept / x / y')
  }

  /** clip infinite line through math points A,B to the grid rect (px);
      returns [P0, P1] px endpoints ordered along (B-A) direction.
      over=6 lets drawn lines overshoot the last gridline like the axes do;
      regions and arrowless lines pass over=0 so they stay flush with the grid. */
  function clipLine(A, B, over = 6) {
    const a = px(A), b = px(B)
    const d = sub(b, a)
    const R = { x0: gx0 - over, x1: gx1 + over, y0: gy0 - over, y1: gy1 + over }
    let t0 = -Infinity, t1 = Infinity
    for (const [p, q] of [[-d[0], a[0] - R.x0], [d[0], R.x1 - a[0]], [-d[1], a[1] - R.y0], [d[1], R.y1 - a[1]]]) {
      if (p === 0) { if (q < 0) return null; continue }
      const r = q / p
      if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r)
    }
    if (t0 > t1) return null
    return [[a[0] + t0 * d[0], a[1] + t0 * d[1]], [a[0] + t1 * d[0], a[1] + t1 * d[1]]]
  }

  /** t-intervals of segment a→b OUTSIDE every gap box (inflated by pad) */
  const outsideGapRuns = (a, b, pad = 1.5, boxes = strokeGapBoxes) => segmentRunsOutsideBoxes(a, b, pad, boxes)

  /** Draw a DASHED segment a→b as sub-segments that pass BEHIND tick digits
      and axis letters — a dashed asymptote must not strike through the
      number at its own tick, and a gap in a dash pattern is invisible.
      Solid strokes never take these gaps: a solid line or curve with chunks
      missing reads as dashing, which is a mathematical statement. They pass
      behind the tick digits another way — a crossed digit moves to the clear
      side of its axis when it can (8a), and the renderers mask every stroke
      with a glyph-shaped halo around each digit (10, `knockout`), which
      reads as the stroke passing under the number, not as a break in it. */
  function addGappedLine(a, b, extra) {
    for (const [s0, s1] of outsideGapRuns(a, b)) {
      const p = [a[0] + (b[0] - a[0]) * s0, a[1] + (b[1] - a[1]) * s0]
      const q = [a[0] + (b[0] - a[0]) * s1, a[1] + (b[1] - a[1]) * s1]
      add('line', segAttrs(p, q, extra))
    }
  }

  /** A filled head with its apex ON `tip`, its axis exactly along `dir`,
      AH long and 2·hw wide (HEAD_HW for graphed objects, AW for the axes). */
  function arrowhead(tip, dir, hw = HEAD_HW) {
    const [ux, uy] = norm(dir)
    const bx = tip[0] - AH * ux, by = tip[1] - AH * uy
    const tri = [
      tip,
      [bx - hw * uy, by + hw * ux],
      [bx + hw * uy, by - hw * ux],
    ].map((q) => q.map((n) => +n.toFixed(1)))
    arrowTips.push(tip)
    arrowHeads.push(tri)
    add('polygon', { points: tri.map((q) => q.join(',')).join(' '), fill: 'currentColor' })
  }

  /** Drop the final ~arrowhead length of a px polyline so the stroke's round
      cap cannot poke past the arrowhead apex as a stray dot. The arrowhead
      itself is still drawn with its tip at the ORIGINAL endpoint. */
  function trimTailForArrow(pts) {
    let need = AH - 2 // keep a little overlap under the arrowhead base
    for (let i = pts.length - 1; i > 0; i--) {
      const d = len(sub(pts[i], pts[i - 1]))
      if (d >= need) {
        const t = need / d
        const cut = [
          pts[i][0] + (pts[i - 1][0] - pts[i][0]) * t,
          pts[i][1] + (pts[i - 1][1] - pts[i][1]) * t,
        ]
        return [...pts.slice(0, i), cut]
      }
      need -= d
    }
    return pts
  }

  /** Draw a px polyline with optional arrowheads at either end, trimming the
      stroke back under each arrowhead. Shared by every curve family. */
  function strokePolyline(pts, { dashed = false, startArrow = false, endArrow = false, light = false, faint = false } = {}) {
    if (faint) {
      // Background, like a gridline: no obstacle, and it moves no digit. A
      // <path>, because custom.css pins the faint line, ellipse, and path to
      // a screen hairline and names no polyline.
      add('path', { d: (light ? thinned(pts) : pts).map((p, i) => `${i ? 'L' : 'M'} ${p.map(light ? fmtFine : fmt).join(' ')}`).join(' '), fill: 'none', stroke: 'currentColor', ...FAINT })
      return
    }
    let drawn = pts
    if (endArrow && drawn.length > 1) drawn = trimTailForArrow(drawn)
    if (startArrow && drawn.length > 1) drawn = trimTailForArrow([...drawn].reverse()).reverse()
    add('polyline', {
      points: (light ? thinned(drawn) : drawn).map((p) => p.map(light ? fmtFine : fmt).join(',')).join(' '),
      fill: 'none', stroke: 'currentColor', strokeWidth: '1.8',
      strokeLinejoin: 'round', strokeLinecap: 'round',
      ...(dashed ? { strokeDasharray: '6 5' } : {}),
    })
    for (let i = 1; i < pts.length; i++) obstacles.push([pts[i - 1], pts[i]])
    if (!dashed) for (let i = 1; i < pts.length; i++) solidInk.push([pts[i - 1], pts[i]])
    // Orient each head along the chord it covers — from the trimmed stroke
    // end to the true endpoint — not the endpoint tangent. On a curving path
    // (e.g. a curve ending near an extremum) the tangent can differ visibly
    // from the covered stretch, leaving the head sitting beside the stroke
    // instead of flowing out of it.
    const chordDir = (tip, base, fallback) => (len(sub(tip, base)) > 0.5 ? sub(tip, base) : fallback)
    if (startArrow) arrowhead(pts[0], chordDir(pts[0], drawn[0], sub(pts[0], pts[1])))
    if (endArrow) arrowhead(pts.at(-1), chordDir(pts.at(-1), drawn.at(-1), sub(pts.at(-1), pts.at(-2))))
  }

  const fmt = (n) => +n.toFixed(1)
  const fmtFine = (n) => +n.toFixed(2) // a `light` path's few vertices, where a tenth would tilt a long chord
  // The gridline style: thin, faint, never an obstacle. Gridlines draw in it,
  // and so do `faint` lines and circles (a polar grid's spokes and rings) —
  // custom.css pins exactly this opacity to a crisp screen hairline.
  const FAINT = { strokeWidth: '0.4', opacity: '0.2' }
  const segAttrs = (a, b, extra = {}) => ({
    x1: fmt(a[0]), y1: fmt(a[1]), x2: fmt(b[0]), y2: fmt(b[1]),
    stroke: 'currentColor', ...extra,
  })

  // --- 1. grid ------------------------------------------------------------
  // The grid step is stated in MATH units, so an axis with many units to the
  // pixel draws them on top of each other: a "Cases" axis running 0–1,100 at
  // 0.5 px per unit emitted 1,100 horizontal lines half a pixel apart, which
  // renders as a solid grey block rather than a grid. Coarsen the step to the
  // smallest multiple of itself that clears MIN_GRID_PX (10px), so the lattice still
  // lands on the same values and only the crowding goes away.
  //
  // On a numbered axis "the smallest multiple" is not enough: a unit step
  // coarsened to 7 under ticks at every 50 drew lines at 0, 7, 14, … and put
  // none of them on a tick but zero's. So the coarsened step is the smallest
  // one that also DIVIDES the tick step (10 here) — every tick sits on a
  // gridline — or, when even the tick step is too dense to draw, the smallest
  // multiple of the tick step, so every gridline sits on a tick.
  const MIN_GRID_PX = 10
  const isWhole = (q) => Math.abs(q - Math.round(q)) < 1e-9
  const spacedStep = (step, unitPx, tickStep) => {
    const perLine = Math.abs(step * unitPx)
    if (!(perLine > 0) || perLine >= MIN_GRID_PX) return step
    const least = Math.ceil(MIN_GRID_PX / perLine)
    const perTick = tickStep / step
    if (!(perTick >= 1) || !isWhole(perTick)) return step * least
    const n = Math.round(perTick)
    if (n < least) return step * n * Math.ceil(least / n)
    let best = n
    for (let d = 1; d * d <= n; d++) {
      if (n % d !== 0) continue
      for (const k of [d, n / d]) if (k >= least && k < best) best = k
    }
    return step * best
  }
  // Gridlines sit on MULTIPLES of the step, exactly as tick labels do — not
  // at min, min + step, …. A window edge that is not itself a multiple
  // (xMin: -3.5 to give a curve room) used to shift the whole lattice half a
  // unit off its ticks, so a point plotted at (1, 2) sat between gridlines.
  const gridValues = (min, max, step) => {
    const first = Math.ceil(min / step - 1e-9)
    const last = Math.floor(max / step + 1e-9)
    return Array.from({ length: Math.max(0, last - first + 1) }, (_, i) => (first + i) * step)
  }
  if (grid) {
    const wantXTicks = tickLabels === true || tickLabels === 'x'
    const wantYTicks = tickLabels === true || tickLabels === 'y'
    const xStep = spacedStep(xGridStep, ux, wantXTicks ? xTickStep : NaN)
    const yStep = spacedStep(yGridStep, uy, wantYTicks ? yTickStep : NaN)
    for (const mx of gridValues(xMin, xMax, xStep)) {
      if (mx === 0 && yMin <= 0 && yMax >= 0) continue
      add('line', segAttrs(px([mx, yMin]), px([mx, yMax]), FAINT))
    }
    for (const my of gridValues(yMin, yMax, yStep)) {
      if (my === 0 && xMin <= 0 && xMax >= 0) continue
      add('line', segAttrs(px([xMin, my]), px([xMax, my]), FAINT))
    }
  }
  if (caption) {
    add('text', { x: fmt(W / 2), y: '14', fontSize: String(FS), fill: 'currentColor', textAnchor: 'middle' }, mathMinus(caption))
  }

  // --- 2. shaded regions (under everything else) ---------------------------
  for (const r of regions) {
    if (r.quadratic) {
      if (r.line) throw new Error('region takes line or quadratic, not both')
      if (r.label !== undefined) {
        throw new Error('a quadratic-boundary region cannot carry a label — curve strokes draw no text; name it with a texts entry')
      }
      const q = r.quadratic
      const qa = q.a, qb = q.b ?? 0, qc = q.c ?? 0
      if (![qa, qb, qc].every(Number.isFinite) || qa === 0) {
        throw new Error('region quadratic needs finite coefficients with a nonzero')
      }
      if (!Array.isArray(r.side) || r.side.length !== 2 || !r.side.every(Number.isFinite)) {
        throw new Error('region needs a side test point [x, y]')
      }
      const value = (t) => qa * t * t + qb * t + qc
      // dependent coordinate: y for y = f(x), x for a sideways x = f(y)
      const dep = q.sideways ? 0 : 1
      const test = r.side[dep] - value(r.side[1 - dep])
      if (test === 0) throw new Error('region side test point must be off the boundary')
      const [iMin, iMax] = q.sideways ? [yMin, yMax] : [xMin, xMax]
      const [dMin, dMax] = q.sideways ? [xMin, xMax] : [yMin, yMax]
      const clampDep = (v) => Math.min(dMax, Math.max(dMin, v))
      const SAMPLES = 96
      const pts = []
      for (let i = 0; i <= SAMPLES; i++) {
        const t = iMin + (i / SAMPLES) * (iMax - iMin)
        const v = clampDep(value(t))
        pts.push(px(q.sideways ? [v, t] : [t, v]))
      }
      const edge = test > 0 ? dMax : dMin
      pts.push(px(q.sideways ? [edge, iMax] : [iMax, edge]))
      pts.push(px(q.sideways ? [edge, iMin] : [iMin, edge]))
      add('polygon', {
        points: pts.map((p) => p.map(fmt).join(',')).join(' '),
        fill: 'currentColor', opacity: '0.12', stroke: 'none',
      })
      allQuadratics.push({ ...q, dashed: r.dashed ?? q.dashed })
      continue
    }
    const [A, B] = lineAnchors(r.line)
    // signed side of the test point relative to the boundary, in px space
    const a = px(A), b = px(B), d = sub(b, a)
    const sideOf = (p) => Math.sign(d[0] * (p[1] - a[1]) - d[1] * (p[0] - a[0])) || 0
    const want = sideOf(px(r.side))
    const clipped = clipLine(A, B, 0)
    if (!clipped) continue
    const corners = [[gx0, gy0], [gx1, gy0], [gx1, gy1], [gx0, gy1]]
      .filter((c) => sideOf(c) === want)
    // order polygon: walk boundary, then the kept corners sorted around centroid
    const pts = [...clipped, ...corners]
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
    pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
    add('polygon', {
      points: pts.map((q) => q.map(fmt).join(',')).join(' '),
      fill: 'currentColor', opacity: '0.12', stroke: 'none',
    })
    // boundary line itself
    allLines.push({ ...r.line, dashed: r.dashed, label: r.label, labelSide: r.labelSide, labelAt: r.labelAt })
  }

  // --- 2b. areas: fills bounded by curves (under everything else) ------------
  // The region shading's translucent fill between a top and a bottom function
  // over [from, to], with no stroke of its own: the author draws the bounding
  // curve, the verticals, and any rectangle outline with the stroke
  // primitives. Each function is a bare number (a constant) or one entry of
  // an existing family, tagged by its singular name. Its edge is sampled on
  // the very lattice that family's stroke uses (analyticCurve, sampledDomain),
  // so the fill's boundary runs through the stroke's own vertices. Top below
  // bottom is filled too (nonzero winding fills both lobes of a crossing),
  // and the polygon is clipped to the grid window.
  const AREA_FAMILIES = ['line', 'quadratic', 'cubic', 'polynomial', 'rational', 'curve', 'circle', 'hyperbola', 'polyline', 'function']
  const AREA_KEYS = new Set(['top', 'bottom', 'from', 'to'])
  // The samples of a stroke lattice strictly inside [lo, hi], plus both ends.
  function latticeEdge({ independentMin: m0, independentMax: m1, samples }, lo, hi) {
    const ts = [lo]
    for (let i = 0; i <= samples; i++) {
      const t = m0 + (m1 - m0) * i / samples
      if (t > lo && t < hi) ts.push(t)
    }
    ts.push(hi)
    return ts
  }
  // { circle:{ at, r | rx+ry, arc:'upper'|'lower' } } — one half of a circles
  // entry as y = k ± ry·√(1 − ((x−h)/rx)²). The stroke is an exact SVG arc, so
  // every point of the equation lies on it; the edge is sampled uniformly in
  // the ANGLE (≤ 0.25° and ≤ ½ px of arc per step), which crowds samples
  // toward the vertical tangents at x = h ± rx where x-uniform sampling
  // would leave a visible corner. The circle entry's own from/to (degrees,
  // its stroked arc) play no part: the area's from/to choose the interval.
  function circleEdge(c, where, from, to) {
    const rx = c.rx ?? c.r, ry = c.ry ?? c.r
    if (!Array.isArray(c.at) || c.at.length !== 2 || !c.at.every(Number.isFinite)
      || !Number.isFinite(rx) || rx <= 0 || !Number.isFinite(ry) || ry <= 0) {
      throw new Error(`${where} circle needs a finite at:[x,y] centre and a positive r (or rx and ry)`)
    }
    if (c.arc !== 'upper' && c.arc !== 'lower') {
      throw new Error(`${where} circle needs arc: 'upper' or 'lower' — the half of the circle that is the function of x (got ${JSON.stringify(c.arc)})`)
    }
    const [h, k] = c.at
    const eps = 1e-9 * rx
    if (from < h - rx - eps || to > h + rx + eps) {
      throw new Error(`${where} circle is undefined on part of [${from}, ${to}]: its x-extent is [${h - rx}, ${h + rx}]`)
    }
    const sign = c.arc === 'upper' ? 1 : -1
    const angle = (x) => Math.acos(Math.min(1, Math.max(-1, (x - h) / rx)))
    const t0 = angle(from), t1 = angle(to) // t0 > t1: angle falls as x rises
    const span = t0 - t1
    const n = Math.max(16, Math.ceil(span * (180 / Math.PI) * 4), Math.ceil(span * Math.max(rx * ux, ry * uy) * 2))
    if (n > MAX_GENERATED_STEPS) throw new Error(`${where} circle would generate too many samples`)
    const pts = []
    for (let i = 0; i <= n; i++) {
      const t = t0 - (span * i) / n
      pts.push([i === 0 ? from : i === n ? to : h + rx * Math.cos(t), k + sign * ry * Math.sin(t)])
    }
    return pts
  }
  // { hyperbola:{ at, a, b, vertical:true, branch:'upper'|'lower' } } — one
  // branch of a vertical hyperbolas entry, y = k ± a·√(1 + ((x−h)/b)²),
  // sampled on that branch's own stroke lattice. A left/right opener's branch
  // takes two y values at each x of its extent, so it is never a function of x.
  function hyperbolaEdge(hyp, where, from, to) {
    if (!Array.isArray(hyp.at) || hyp.at.length !== 2 || !hyp.at.every(Number.isFinite)
      || !Number.isFinite(hyp.a) || hyp.a <= 0 || !Number.isFinite(hyp.b) || hyp.b <= 0) {
      throw new Error(`${where} hyperbola needs a finite at:[h,k] centre and positive semi-axes a and b`)
    }
    if (!hyp.vertical) {
      throw new Error(`${where} hyperbola opens left/right — each branch takes two y values at every x, so neither is a function of x (only a vertical: true hyperbola's upper or lower branch is)`)
    }
    if (hyp.branch !== 'upper' && hyp.branch !== 'lower') {
      throw new Error(`${where} hyperbola needs branch: 'upper' or 'lower' (got ${JSON.stringify(hyp.branch)})`)
    }
    const [h, k] = hyp.at
    const { a, b } = hyp
    const sign = hyp.branch === 'upper' ? 1 : -1
    const pointAt = (x) => [x, k + sign * a * Math.hypot(1, (x - h) / b)]
    // the very lattice section 6c' strokes the branch on
    const lattice = sampledDomain({ a }, { independentMin: xMin, independentMax: xMax, errorName: 'hyperbola' })
    return latticeEdge(lattice, from, to).map(pointAt)
  }
  // { polyline:<polylines entry> } — the entry's own through points (its
  // stroke vertices) strictly inside [from, to], with the edge interpolated
  // linearly at from and to, so the fill is the stroke's own chords. Every
  // segment that reaches into [from, to] must run left to right — one that
  // doubles back makes the polyline no function of x there.
  function polylineEdge(p, where, from, to) {
    const through = p.through
    if (!Array.isArray(through) || through.length < 2
      || through.some((q) => !Array.isArray(q) || q.length !== 2 || q.some((n) => !Number.isFinite(n)))) {
      throw new Error(`${where} polyline needs at least two finite [x,y] through points`)
    }
    let first = -1, last = -1
    for (let i = 0; i + 1 < through.length; i++) {
      const x0 = through[i][0], x1 = through[i + 1][0]
      if (Math.min(x0, x1) > to || Math.max(x0, x1) < from) continue
      if (!(x1 > x0)) {
        throw new Error(`${where} polyline is not a function of x on [${from}, ${to}]: its x-values must strictly increase there (through[${i}] x = ${x0}, through[${i + 1}] x = ${x1})`)
      }
      if (first < 0) first = i
      last = i + 1
    }
    const lo = first < 0 ? NaN : through[first][0], hi = first < 0 ? NaN : through[last][0]
    if (!(lo <= from && hi >= to)) {
      const xs = through.map((q) => q[0])
      throw new Error(`${where} polyline is undefined on part of [${from}, ${to}]: its x-extent is [${Math.min(...xs)}, ${Math.max(...xs)}]`)
    }
    const run = through.slice(first, last + 1)
    const yAt = (x) => {
      const j = run.findIndex((q, i) => i > 0 && q[0] >= x)
      const [x0, y0] = run[j - 1], [x1, y1] = run[j]
      return x === x1 ? y1 : x === x0 ? y0 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
    }
    return [[from, yAt(from)], ...run.filter(([x]) => x > from && x < to), [to, yAt(to)]]
  }
  function areaEdge(fn, where, from, to) {
    if (typeof fn === 'number') {
      if (!Number.isFinite(fn)) throw new Error(`${where} must be a finite number or a curve entry`)
      return [[from, fn], [to, fn]]
    }
    const keys = fn && typeof fn === 'object' && !Array.isArray(fn) ? Object.keys(fn) : []
    if (keys.length !== 1 || !AREA_FAMILIES.includes(keys[0])) {
      throw new Error(`${where} must be a number or an object with exactly one of the keys ${AREA_FAMILIES.join(', ')} (got ${JSON.stringify(fn)})`)
    }
    const family = keys[0], entry = fn[family]
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error(`${where} ${family} must be a ${family} spec object`)
    if (family === 'circle') return circleEdge(entry, where, from, to)
    if (family === 'hyperbola') return hyperbolaEdge(entry, where, from, to)
    if (family === 'polyline') return polylineEdge(entry, where, from, to)
    if (family === 'function') return functionEdge(entry, where, from, to)
    if (family === 'line') {
      const [A, B] = lineAnchors(entry)
      if (![...A, ...B].every(Number.isFinite)) throw new Error(`${where} line needs finite anchors`)
      if (A[0] === B[0]) throw new Error(`${where} line is vertical — not a function of x`)
      const at = (x) => A[1] + ((B[1] - A[1]) * (x - A[0])) / (B[0] - A[0])
      return [[from, at(from)], [to, at(to)]]
    }
    const { spec, opts, sideways, undefinedOn } = analyticCurve(family, entry)
    if (sideways) throw new Error(`${where} quadratic is sideways — x = f(y) is not a function of x`)
    const full = sampledDomain({ ...spec, from: undefined, to: undefined }, opts)
    const bad = undefinedOn(from, to)
    if (bad) throw new Error(`${where} ${family} is undefined on part of [${from}, ${to}]: ${bad}`)
    const toT = opts.toIndependent ?? ((v) => v)
    const tA = toT(from), tB = toT(to)
    const lo = Math.min(tA, tB), hi = Math.max(tA, tB)
    // An entry trimmed by its own from/to is stroked on a trimmed lattice;
    // follow it when it spans the visible part of the area.
    let lattice = full
    if (spec.from !== undefined || spec.to !== undefined) {
      try {
        const trimmed = sampledDomain(spec, opts)
        if (trimmed.independentMin <= Math.max(lo, full.independentMin)
          && trimmed.independentMax >= Math.min(hi, full.independentMax)) lattice = trimmed
      } catch { /* an unusable trim: keep the window's lattice */ }
    }
    const pts = latticeEdge(lattice, lo, hi).map(opts.pointAt)
    if (!pts.every((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))) {
      throw new Error(`${where} ${family} is undefined on part of [${from}, ${to}]`)
    }
    return pts[0][0] > pts.at(-1)[0] ? pts.reverse() : pts
  }
  areas.forEach((ar, n) => {
    const where = `areas[${n}]`
    if (!ar || typeof ar !== 'object' || Array.isArray(ar)) throw new Error(`${where} must be an object { top, bottom?, from, to }`)
    if (ar.label !== undefined) throw new Error(`${where}: an area cannot carry a label — name it with a texts entry`)
    if (ar.parametric !== undefined) {
      const light = [ar.parametric, ar.inner].flat().some((entry) => entry?.light === true)
      if (!fillArea(parametricRegion(ar, where), light, parametricHoles(ar, where))) throw new Error(`${where} fills nothing in the window`)
      return
    }
    for (const key of Object.keys(ar)) {
      if (!AREA_KEYS.has(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (an area takes top, bottom, from, to)`)
    }
    const { from, to } = ar
    if (!Number.isFinite(from) || !Number.isFinite(to) || !(from < to)) {
      throw new Error(`${where} needs finite numbers from < to`)
    }
    if (ar.top === undefined) throw new Error(`${where} needs a top function`)
    const top = areaEdge(ar.top, `${where} top`, from, to)
    const bottom = areaEdge(ar.bottom ?? 0, `${where} bottom`, from, to)
    fillArea([...top, ...bottom.reverse()])
  })
  // Fill a closed ring of math points, clipped to the grid; false if nothing is left.
  function fillArea(ring, light = false, holes = []) {
    const clippedRing = (r) => {
      const clipped = clipPolygonToRect(r.map(px), gx0, gy0, gx1, gy1)
      const pts = []
      for (const p of light ? thinned(clipped) : clipped) {
        const q = p.map(light ? fmtFine : fmt), last = pts.at(-1)
        if (!last || last[0] !== q[0] || last[1] !== q[1]) pts.push(q)
      }
      return pts
    }
    const pts = clippedRing(ring)
    if (pts.length < 3) return false
    if (holes.length) {
      // one path, its holes left open by the even-odd rule: no seam from the rim to a hole
      const rings = [pts, ...holes.map(clippedRing).filter((h) => h.length > 2)]
      add('path', {
        d: rings.map((r) => `${r.map((q, i) => `${i ? 'L' : 'M'} ${q.join(' ')}`).join(' ')} Z`).join(' '),
        fill: 'currentColor', fillRule: 'evenodd', opacity: '0.12', stroke: 'none',
      })
      return true
    }
    add('polygon', {
      points: pts.map((q) => q.join(',')).join(' '),
      fill: 'currentColor', opacity: '0.12', stroke: 'none',
    })
    return true
  }

  // --- 3. axes --------------------------------------------------------------
  const axisY = yMin <= 0 && yMax >= 0
    ? px([0, 0])[1]
    : yMax < 0 ? gy0 : gy1 // negative-only: zero is above; positive-only: below
  const axisX = xMin <= 0 && xMax >= 0
    ? px([0, 0])[0]
    : xMax < 0 ? gx1 : gx0 // negative-only: zero is right; positive-only: left
  // xAxis: false / yAxis: false leave out an axis whose zero line lies
  // outside the window — the one the engine would otherwise draw along the
  // grid edge, which source art often does not show (a window y ∈ [0.4, 2]
  // drawn with only its y-axis). An axis the window contains is never left
  // out, and a left-out axis carries nothing that rides it.
  // axes: false is a plain plane — a region, a curve with its direction, a
  // path in pieces — whose art has no axes at all: neither line, letter, tick,
  // nor grid, wherever the origin lies.
  if (axes !== true && axes !== false) throw new Error('axes must be true (the default) or false — one axis alone is left out with xAxis or yAxis')
  if (!axes) {
    if (props.xAxis || props.yAxis || grid) throw new Error('axes: false draws no axis and no grid — leave out xAxis, yAxis, and grid')
    if (guides.length) throw new Error('axes: false leaves guides nothing to run to — draw segments')
  }
  for (const [name, show, lo, hi, axis] of [['xAxis', xAxis, yMin, yMax, 'x'], ['yAxis', yAxis, xMin, xMax, 'y']]) {
    if (show !== true && show !== false) throw new Error(`${name} must be true (the default) or false`)
    if (show) continue
    const zero = axis === 'x' ? 'y = 0' : 'x = 0'
    if (axes && lo <= 0 && hi >= 0) throw new Error(`${name}: false hides the ${axis}-axis, but its line ${zero} is inside the window — only an axis drawn along the grid edge may be left out`)
    if (tickLabels === true || tickLabels === axis) throw new Error(`${name}: false leaves out the ${axis}-axis, so its ticks have nothing to ride — set tickLabels to '${axis === 'x' ? 'y' : 'x'}' or false`)
    if ((axis === 'x' ? xMarks : yMarks).length) throw new Error(`${name}: false leaves out the ${axis}-axis, so ${axis}Marks have nothing to ride`)
  }
  const xA0 = xMin < 0 ? gx0 - OVER + AH : axisX
  const yA1 = yMin < 0 ? gy1 + OVER - AH : axisY
  // xAxisDashed / yAxisDashed: spans of an axis drawn dashed — source art
  // dashes the stretch of an axis hidden inside a solid of revolution. Each
  // span is clipped to the window; a span reaching the window's end runs on
  // through the overhang to the arrowhead's base (the head stays solid). An
  // empty list draws the one solid line exactly as before.
  const axisPieces = (axis, spans, show, lo, hi, startPx, endPx, toPx) => {
    const name = `${axis}AxisDashed`
    if (!Array.isArray(spans) || !spans.every((s) => Array.isArray(s) && s.length === 2
      && s.every((v) => typeof v === 'number' && Number.isFinite(v)))) {
      throw new Error(`${name} must be an array of [from, to] pairs of finite numbers`)
    }
    if (!spans.length) return [[startPx, endPx, false]]
    if (!show) throw new Error(`${name}: the ${axis}-axis is left out (${axis}Axis: false), so it has no line to dash`)
    const sorted = [...spans].sort((a, b) => a[0] - b[0])
    sorted.forEach(([from, to], i) => {
      if (!(from < to)) throw new Error(`${name} span [${from}, ${to}] must have from < to`)
      if (to <= lo || from >= hi) throw new Error(`${name} span [${from}, ${to}] lies wholly outside the window [${lo}, ${hi}]`)
      if (i && from <= sorted[i - 1][1]) throw new Error(`${name} spans [${sorted[i - 1]}] and [${from}, ${to}] overlap or touch — write them as one span`)
    })
    const pieces = []
    let at = startPx
    for (const [from, to] of sorted) {
      const a = from <= lo ? startPx : toPx(from)
      const b = to >= hi ? endPx : toPx(to)
      if (a !== at) pieces.push([at, a, false])
      pieces.push([a, b, true])
      at = b
    }
    if (at !== endPx) pieces.push([at, endPx, false])
    return pieces
  }
  const xPieces = axisPieces('x', xAxisDashed, xAxis, xMin, xMax, xA0, gx1 + OVER - AH, (v) => px([v, 0])[0])
  const yPieces = axisPieces('y', yAxisDashed, yAxis, yMin, yMax, yA1, gy0 - OVER + AH, (v) => px([0, v])[1])
  const AXIS_DASH = { strokeDasharray: '6 5' }
  if (xAxis) {
    for (const [a, b, dashed] of xPieces) {
      add('line', segAttrs([a, axisY], [b, axisY], { strokeWidth: '1', ...(dashed ? AXIS_DASH : {}) }))
    }
  }
  if (yAxis) {
    // drawn top to bottom, as the single solid axis always was
    for (const [a, b, dashed] of [...yPieces].reverse()) {
      add('line', segAttrs([axisX, b], [axisX, a], { strokeWidth: '1', ...(dashed ? AXIS_DASH : {}) }))
    }
  }
  if (xAxis) arrowhead([gx1 + OVER, axisY], [1, 0], AW)
  if (yAxis) arrowhead([axisX, gy0 - OVER], [0, -1], AW)
  if (xAxis && xMin < 0) arrowhead([gx0 - OVER, axisY], [-1, 0], AW)
  if (yAxis && yMin < 0) arrowhead([axisX, gy1 + OVER], [0, 1], AW)
  if (xAxis) {
    obstacles.push([[gx0 - OVER, axisY], [gx1 + OVER, axisY]])
    for (const [a, b, dashed] of xPieces) if (!dashed) solidInk.push([[a, axisY], [b, axisY]])
  }
  if (yAxis) {
    obstacles.push([[axisX, gy0 - OVER], [axisX, gy1 + OVER]])
    for (const [a, b, dashed] of [...yPieces].reverse()) if (!dashed) solidInk.push([[axisX, b], [axisX, a]])
  }
  // Tight ink box of a text node, for collision scoring. Exact advance
  // widths (no fit-pass safety), ascent/descent bounds of the glyphs this
  // stack actually inks — the fit pass keeps its own wider margins.
  const tightBox = (x, y, text, anchor, size, italic = false, bold = false) => {
    const w = measureTextWidth(text, size, { italic, bold })
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    const [up, down] = scriptReach(text, 0.72, 0.2)
    return [x0, y - up * size, x0 + w, y + down * size]
  }

  // axis letters just off the arrow tips — registered as label obstacles, so
  // an auto-placed label cannot print over the x/y letter
  if (xAxis) add('text', { x: fmt(gx1 + OVER - 2), y: fmt(axisY - 8), fontSize: String(FS), fill: 'currentColor', textAnchor: 'end', fontStyle: 'italic' }, xLabel)
  if (yAxis) add('text', { x: fmt(axisX + 8), y: fmt(gy0 - OVER + 10), fontSize: String(FS), fill: 'currentColor', fontStyle: 'italic' }, yLabel)
  const letterBoxes = [
    ...(xAxis ? [tightBox(gx1 + OVER - 2, axisY - 8, xLabel, 'end', FS, true)] : []),
    ...(yAxis ? [tightBox(axisX + 8, gy0 - OVER + 10, yLabel, 'start', FS, true)] : []),
  ]
  labelBoxes.push(...letterBoxes)
  strokeGapBoxes.push(...letterBoxes)
  if (caption) labelBoxes.push(tightBox(W / 2, 14, caption, 'middle', FS))

  if (tickLabels !== undefined && tickLabels !== true && tickLabels !== false
    && tickLabels !== 'x' && tickLabels !== 'y') {
    throw new Error("tickLabels must be true, false, 'x', or 'y'")
  }
  const digitAt = { x: [], y: [] } // math positions where a numbered tick digit is drawn
  const bareAt = { x: [], y: [] } // regular ticks drawn without their digit (xBareTicks / yBareTicks)
  // xBareTicks / yBareTicks: regular ticks of a numbered axis that are drawn
  // but not numbered (source art's unnumbered ticks, or a digit at a window
  // edge the art lacks). Values are tick positions in that axis's step units
  // (π units on a 'pi' axis), each one a tick the axis actually draws.
  const bareLists = { x: xBareTicks, y: yBareTicks }
  for (const axis of ['x', 'y']) {
    const name = `${axis}BareTicks`, list = bareLists[axis]
    if (!Array.isArray(list) || !list.every((v) => typeof v === 'number' && Number.isFinite(v))) {
      throw new Error(`${name} must be an array of finite tick values`)
    }
    if (list.length && !(tickLabels === true || tickLabels === axis)) {
      throw new Error(`${name} leaves regular ticks of the ${axis}-axis unnumbered, but that axis has no numbered ticks — turn them on with tickLabels, or draw bare ticks as ${axis}Marks`)
    }
  }
  const bareMatched = { x: new Set(), y: new Set() }
  // xTickSides / yTickSides: the number of one regular tick in a stated corner.
  const TICK_SIDES = ['ne', 'nw', 'se', 'sw']
  const sideLists = { x: xTickSides, y: yTickSides }
  for (const axis of ['x', 'y']) {
    const name = `${axis}TickSides`, list = sideLists[axis]
    if (!Array.isArray(list)) throw new Error(`${name} must be a list of { at, side }`)
    list.forEach((entry, i) => {
      if (!entry || typeof entry !== 'object' || Object.keys(entry).some((k) => k !== 'at' && k !== 'side')
        || !Number.isFinite(entry.at) || !TICK_SIDES.includes(entry.side)) {
        throw new Error(`${name}[${i}] must be { at, side } — at a tick's value, side 'ne', 'nw', 'se', or 'sw' (got ${JSON.stringify(entry)})`)
      }
      if (list.findIndex((other) => other.at === entry.at) !== i) throw new Error(`${name} names the tick ${entry.at} twice`)
    })
    if (list.length && !(tickLabels === true || tickLabels === axis)) throw new Error(`${name} places numbers of the ${axis}-axis, but that axis has none — turn them on with tickLabels`)
  }
  const sideMatched = { x: new Set(), y: new Set() }
  const tickSideOf = (axis, m, format) => {
    const scale = format === 'pi' ? Math.PI : 1
    const i = sideLists[axis].findIndex(({ at }) => Math.abs(at * scale - m) < 1e-9 * Math.max(1, Math.abs(m)))
    if (i < 0) return undefined
    sideMatched[axis].add(i)
    return sideLists[axis][i].side
  }
  /** the number's place in a corner of the crossing [cx, cy] of its tick and its axis: 6px across, on the row a digit keeps under or over an axis */
  const cornerAt = ([cx, cy], side) => ({
    x: fmt(cx + (side[1] === 'e' ? 6 : -6)), textAnchor: side[1] === 'e' ? 'start' : 'end',
    y: fmt(cy + (side[0] === 's' ? 4 + tickFS : -4 - 0.2 * tickFS)),
  })
  const cornered = new Map() // digit element → { name, at, side, corner: its crossing }
  const isBare = (axis, m, format) => {
    const scale = format === 'pi' ? Math.PI : 1
    const i = bareLists[axis].findIndex((v) => Math.abs(v * scale - m) < 1e-9 * Math.max(1, Math.abs(m)))
    if (i < 0) return false
    bareMatched[axis].add(i)
    return true
  }
  if (tickLabels) {
    // `true` labels both axes; 'x' or 'y' labels one — source art sometimes
    // numbers only the axis the discussion reads from.
    const wantX = tickLabels === true || tickLabels === 'x'
    const wantY = tickLabels === true || tickLabels === 'y'
    if (!Number.isFinite(xTickStep) || xTickStep <= 0) throw new Error('xTickStep must be a positive number')
    if (!Number.isFinite(yTickStep) || yTickStep <= 0) throw new Error('yTickStep must be a positive number')
    // Digit grouping is right for counts and money and wrong for years, so
    // each axis can opt out: 1975 must not render as 1,975.
    const fmtDecimal = (n, grouped) => mathMinus(grouped
      ? (+n.toFixed(6)).toLocaleString('en-US')
      : String(+n.toFixed(6)))
    // A π or fraction axis prints the exact rational k·n/d of its tick,
    // reduced. Grouping never applies to a fraction.
    const fmtRational = (kn, d, format) => {
      const g = gcd(kn, d)
      const num = kn / g, den = d / g
      if (num === 0) return '0'
      if (format === 'fraction') return mathMinus(den === 1 ? String(num) : `${num}/${den}`)
      const sign = num < 0 ? '-' : ''
      const coef = Math.abs(num) === 1 ? '' : String(Math.abs(num))
      return mathMinus(`${sign}${coef}π${den === 1 ? '' : `/${den}`}`)
    }
    // One axis's ticks as [math position, label]. A decimal axis counts from
    // its first multiple of the step; a π or fraction axis counts integer k
    // over its rationalized step n/d (the 1e-9 only absorbs float noise at
    // a window edge that IS a tick).
    const axisTicks = (min, max, step, grouped, format, rational, name) => {
      if (format === undefined) {
        const first = Math.ceil(min / step) * step
        if (first > max) return []
        return Array.from({ length: stepCount(first, max, step, name) }, (_, index) => {
          const m = first + index * step
          return [m, fmtDecimal(m, grouped)]
        })
      }
      const [n, d] = rational
      const scale = format === 'pi' ? Math.PI : 1
      const firstK = Math.ceil(min / step - 1e-9), lastK = Math.floor(max / step + 1e-9)
      if (firstK > lastK) return []
      return Array.from({ length: stepCount(firstK, lastK, 1, name) }, (_, index) => {
        const k = firstK + index
        return [k * n / d * scale, fmtRational(k * n, d, format)]
      })
    }
    // Ticks ride the drawn axis, not the line y = 0 / x = 0, so data ranges
    // that never reach the origin (years 1973..2008, barrels 0..2200) still
    // get labeled axes. The origin label is dropped only when both axes
    // actually cross there and the single "0" would be ambiguous.
    const originShown = xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0
    const xDigits = [], yDigits = []
    const xTicks = wantX ? axisTicks(xMin, xMax, xTickStep, xTickGrouping, xTickFormat, xTickRational, 'xTickStep') : []
    for (const [mx, text] of xTicks) {
      if (originShown && Math.abs(mx) < GEOMETRY_EPSILON) continue
      const cx = px([mx, 0])[0]
      if (isBare('x', mx, xTickFormat)) {
        bareAt.x.push(mx)
        add('line', segAttrs([cx, axisY - 3], [cx, axisY + 3], { strokeWidth: '1' }))
        continue
      }
      digitAt.x.push(mx)
      add('line', segAttrs([cx, axisY - 3], [cx, axisY + 3], { strokeWidth: '1' }))
      const el = { tag: 'text', attrs: { x: fmt(cx), y: fmt(axisY + 4 + tickFS + xTickOffset), fontSize: String(tickFS), fill: 'currentColor', textAnchor: 'middle' }, text }
      const side = tickSideOf('x', mx, xTickFormat)
      if (side) { Object.assign(el.attrs, cornerAt([cx, axisY], side)); cornered.set(el, { name: 'xTickSides', side, corner: [cx, axisY] }) }
      els.push(el); xDigits.push(el)
    }
    const yTicks = wantY ? axisTicks(yMin, yMax, yTickStep, yTickGrouping, yTickFormat, yTickRational, 'yTickStep') : []
    for (const [my, text] of yTicks) {
      if (originShown && Math.abs(my) < GEOMETRY_EPSILON) continue
      const cy = px([0, my])[1]
      if (isBare('y', my, yTickFormat)) {
        bareAt.y.push(my)
        add('line', segAttrs([axisX - 3, cy], [axisX + 3, cy], { strokeWidth: '1' }))
        continue
      }
      digitAt.y.push(my)
      add('line', segAttrs([axisX - 3, cy], [axisX + 3, cy], { strokeWidth: '1' }))
      const el = { tag: 'text', attrs: { x: fmt(axisX - 6 - yTickOffset), y: fmt(cy + 4), fontSize: String(tickFS), fill: 'currentColor', textAnchor: 'end' }, text }
      const side = tickSideOf('y', my, yTickFormat)
      if (side) { Object.assign(el.attrs, cornerAt([axisX, cy], side)); cornered.set(el, { name: 'yTickSides', side, corner: [axisX, cy] }) }
      els.push(el); yDigits.push(el)
    }
    // On a dense grid the x digit and y digit nearest the origin share the
    // third-quadrant corner cell (both spell "−1"); slide the y digit LEFT
    // along its row until it clears, the way set type does, instead of
    // printing the two digits through each other. Every digit box then
    // becomes a placement obstacle, so auto-placed labels cannot print over
    // tick numbers, and a stroke-gap box, so dashed lines and guides gap
    // behind the numbers rather than strike through them (solid strokes
    // pass behind them through the knockout mask, step 10).
    const xDigitBoxes = xDigits.map((el) => tightBox(+el.attrs.x, +el.attrs.y, el.text, el.attrs.textAnchor, tickFS))
    const yDigitBoxes = yDigits.map((el) => tightBox(+el.attrs.x, +el.attrs.y, el.text, el.attrs.textAnchor, tickFS))
    const overlaps = (p, q) => (
      Math.min(p[2], q[2]) - Math.max(p[0], q[0]) > 0
      && Math.min(p[3], q[3]) - Math.max(p[1], q[1]) > 0)
    yDigits.forEach((el, i) => {
      // The x digit row cannot make room sideways (its gaps are narrower
      // than any digit), so a colliding y digit drops just BELOW the row —
      // set type does the same. If even that space is taken (a next y digit
      // is already there), keep the original position: the figure is too
      // dense for this tick labeling and the layout check will say so.
      if (cornered.has(el)) return // the author's placement
      const bb = yDigitBoxes[i]
      const hits = xDigitBoxes.filter((xb) => overlaps(bb, xb))
      if (!hits.length) return
      const clearTop = Math.max(...hits.map((xb) => xb[3])) + 1
      const dropped = [bb[0], clearTop, bb[2], clearTop + (bb[3] - bb[1])]
      const others = [...xDigitBoxes, ...yDigitBoxes.filter((_, j) => j !== i)]
      if (others.some((ob) => overlaps(dropped, ob))) return
      el.attrs.y = fmt(+el.attrs.y + (clearTop - bb[1]))
      yDigitBoxes[i] = dropped
    })
    for (const axis of ['x', 'y']) {
      const bad = bareLists[axis].find((_, i) => !bareMatched[axis].has(i))
      if (bad !== undefined) {
        throw new Error(`${axis}BareTicks ${bad} is not a numbered tick of the ${axis}-axis (its ticks are multiples of ${axis}TickStep inside the window, the origin excepted)`)
      }
    }
    for (const axis of ['x', 'y']) {
      const lost = sideLists[axis].find((_, i) => !sideMatched[axis].has(i))
      if (lost) throw new Error(`${axis}TickSides ${lost.at} is not a numbered tick of the ${axis}-axis (its ticks are multiples of ${axis}TickStep inside the window, the origin and ${axis}BareTicks excepted)`)
    }
    labelBoxes.push(...xDigitBoxes, ...yDigitBoxes)
    strokeGapBoxes.push(...xDigitBoxes, ...yDigitBoxes)
    xDigits.forEach((el, i) => tickDigits.push({ el, box: xDigitBoxes[i], axis: 'x' }))
    yDigits.forEach((el, i) => tickDigits.push({ el, box: yDigitBoxes[i], axis: 'y' }))
  }

  // --- 3b. lettered axis marks (xMarks / yMarks) -----------------------------
  // A NAMED position on an axis — x = a, y = L, L + ε — is one tick mark in
  // the numbered ticks' own geometry (±3px, stroke-width 1, currentColor)
  // with its label where that axis's digit stands, at the digit size, italic
  // like the axis letters. The label IS a tick digit from here on: a
  // placement obstacle, a stroke-gap box (dashed guides gap behind it), a
  // knockout text (solid strokes pass behind it), relocated when a solid
  // stroke crosses it, and moved by xTickOffset / yTickOffset. A `side` the
  // author states pins it: relocation skips it, as it skips an offset row.
  // Drawn after the numbered ticks, so a spec with no marks emits exactly
  // what it always did.
  const MARK_KEYS = new Set(['at', 'label', 'side', 'italic'])
  for (const [name, marks, axis] of [['xMarks', xMarks, 'x'], ['yMarks', yMarks, 'y']]) {
    if (!Array.isArray(marks)) throw new Error(`${name} must be an array of { at, label?, side?, italic? }`)
    const [lo, hi] = axis === 'x' ? [xMin, xMax] : [yMin, yMax]
    const sides = axis === 'x' ? ['below', 'above'] : ['left', 'right']
    const seen = []
    marks.forEach((m, n) => {
      const where = `${name}[${n}]`
      if (!m || typeof m !== 'object' || Array.isArray(m)) throw new Error(`${where} must be an object { at, label?, side?, italic? }`)
      for (const key of Object.keys(m)) {
        if (!MARK_KEYS.has(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (a mark takes at, label, side, italic)`)
      }
      const { at, label, side, italic = true } = m
      if (typeof at !== 'number' || !Number.isFinite(at) || at < lo || at > hi) {
        throw new Error(`${where} needs a finite number at inside the window [${lo}, ${hi}]`)
      }
      if (label !== undefined && (typeof label !== 'string' || !label.trim())) {
        throw new Error(`${where} label must be a non-empty string — omit it for a bare tick`)
      }
      if (side !== undefined && !sides.includes(side)) {
        throw new Error(`${where} side must be '${sides[0]}' (the default) or '${sides[1]}'`)
      }
      if (italic !== true && italic !== false) throw new Error(`${where} italic must be true or false`)
      if (digitAt[axis].some((v) => Math.abs(v - at) < GEOMETRY_EPSILON)) {
        throw new Error(`${where} at ${at} sits on a numbered tick digit of the ${axis}-axis — turn that axis's digits off (tickLabels) or drop the mark`)
      }
      if (bareAt[axis].some((v) => Math.abs(v - at) < GEOMETRY_EPSILON)) {
        throw new Error(`${where} at ${at} is a regular tick already drawn bare by ${axis}BareTicks — drop one of the two`)
      }
      if (seen.some((v) => Math.abs(v - at) < GEOMETRY_EPSILON)) throw new Error(`${where} repeats at ${at} — one mark per position`)
      seen.push(at)
      const fontStyle = italic ? { fontStyle: 'italic' } : {}
      let el
      if (axis === 'x') {
        const cx = px([at, 0])[0]
        add('line', segAttrs([cx, axisY - 3], [cx, axisY + 3], { strokeWidth: '1' }))
        if (label === undefined) return
        const y = (side === 'above' ? axisY - 4 - 0.2 * tickFS : axisY + 4 + tickFS + xTickOffset) + tickFS * fractionShift(label, side === 'above' ? -1 : 1)
        el = { tag: 'text', attrs: { x: fmt(cx), y: fmt(y), fontSize: String(tickFS), fill: 'currentColor', textAnchor: 'middle', ...fontStyle }, text: mathMinus(label) }
      } else {
        const cy = px([0, at])[1]
        add('line', segAttrs([axisX - 3, cy], [axisX + 3, cy], { strokeWidth: '1' }))
        if (label === undefined) return
        const [x, textAnchor] = side === 'right' ? [axisX + 6, 'start'] : [axisX - 6 - yTickOffset, 'end']
        el = { tag: 'text', attrs: { x: fmt(x), y: fmt(cy + 4), fontSize: String(tickFS), fill: 'currentColor', textAnchor, ...fontStyle }, text: mathMinus(label) }
      }
      els.push(el)
      const box = tightBox(+el.attrs.x, +el.attrs.y, el.text, el.attrs.textAnchor, tickFS, italic)
      labelBoxes.push(box)
      strokeGapBoxes.push(box)
      tickDigits.push({ el, box, axis, italic, pinned: side !== undefined })
    })
  }

  if (quadrantLabels) {
    const qs = [[1, 1, 'I'], [-1, 1, 'II'], [-1, -1, 'III'], [1, -1, 'IV']]
    for (const [sx, sy, t] of qs) {
      const qx = sx > 0 ? xMax / 2 : xMin / 2
      const qy = sy > 0 ? yMax / 2 : yMin / 2
      const q = px([qx, qy])
      add('text', { x: fmt(q[0]), y: fmt(q[1] + 4), fontSize: String(quadrantFS), fill: 'currentColor', textAnchor: 'middle', opacity: '0.75' }, t)
      labelBoxes.push([q[0] - 8, q[1] - 9, q[0] + 8, q[1] + 8])
    }
  }

  // --- 4. guides (dashed crosshair to a point) ------------------------------
  for (const g of guides) {
    const p = px(g)
    addGappedLine([p[0], axisY], p, { strokeWidth: '1', strokeDasharray: '4 3', opacity: '0.7' })
    addGappedLine([axisX, p[1]], p, { strokeWidth: '1', strokeDasharray: '4 3', opacity: '0.7' })
    obstacles.push([[p[0], axisY], p], [[axisX, p[1]], p])
  }

  // --- 4b. slope field ---------------------------------------------------------
  // The direction field of y′ = f(x, y) and the solution curves through it.
  // Field strokes are computed here and EMITTED after label placement (8b),
  // spliced back at this index, so one a label would print across can be
  // left out; the solution curves are ordinary curve strokes, drawn now.
  const allPoints = [...points] // a solution's `point` appends its initial condition
  const fieldStrokes = [] // { a, b, head? } px, in lattice order
  const fieldIndex = els.length
  const vectorArrows = [], vectorDots = [] // the vector field, drawn the same way: { shaft, head } and dots, px
  if (slopeField !== undefined) drawSlopeField(slopeField)
  if (vectorField !== undefined) {
    if (slopeField !== undefined) throw new Error('a graph takes a slopeField or a vectorField, not both')
    const { vectors, dots } = readVectorField(vectorField, {
      where: 'vectorField', letters: ['x', 'y'],
      range: (l) => (l === 'x' ? [xMin, xMax] : [yMin, yMax]),
      project: ([x, y]) => [x * ux, -y * uy],
    })
    for (const { from, to } of vectors) {
      const a = px(from), arrow = fieldArrow(a, px(to))
      if (arrow) { vectorArrows.push(arrow); obstacles.push({ seg: [a, arrow.head[0]], soft: true }) }
      if (dots || !arrow) vectorDots.push({ at: a, r: dots ? TAIL_DOT : NO_ARROW_DOT })
    }
  }
  function drawSlopeField(sf) {
    const FIELD_KEYS = ['f', 'xFrom', 'xTo', 'xStep', 'yFrom', 'yTo', 'yStep', 'length', 'arrows', 'vars', 'solutions']
    const SOLUTION_KEYS = ['through', 'from', 'to', 'dashed', 'arrows', 'point']
    const POINT_KEYS = ['label', 'labelSide', 'labelNudge', 'open']
    if (!sf || typeof sf !== 'object' || Array.isArray(sf)) throw new Error('slopeField must be an object { f, xStep, yStep, … }')
    for (const key of Object.keys(sf)) {
      if (!FIELD_KEYS.includes(key)) throw new Error(`slopeField has an unknown key ${JSON.stringify(key)} (a slope field takes ${FIELD_KEYS.join(', ')})`)
    }
    if (sf.f === undefined) throw new Error('slopeField needs f, the right-hand side of y′ = f(x, y) as a string — "3x+2y-4"')
    let f
    try { f = compileFieldExpression(sf.f, sf.vars) } catch (error) {
      throw new Error(`slopeField f ${JSON.stringify(sf.f)} cannot be read — ${error.message}`)
    }
    // The lattice of one axis: from + i·step, snapped so 0.1 + 0.2 is 0.3 and
    // a point meant to sit on y = 0 does (x/y there is a pole, not 5e16).
    const lattice = (axis, lo, hi, unitPx) => {
      const step = sf[`${axis}Step`]
      if (!Number.isFinite(step) || step <= 0) throw new Error(`slopeField ${axis}Step must be a positive number (got ${JSON.stringify(step)})`)
      const from = sf[`${axis}From`] ?? Math.ceil(lo / step - 1e-9) * step
      const to = sf[`${axis}To`] ?? Math.floor(hi / step + 1e-9) * step
      if (!Number.isFinite(from) || !Number.isFinite(to) || from > to) throw new Error(`slopeField needs finite numbers ${axis}From ≤ ${axis}To`)
      const eps = 1e-9 * Math.max(1, Math.abs(lo), Math.abs(hi))
      if (from < lo - eps || to > hi + eps) throw new Error(`slopeField ${axis}From…${axis}To [${from}, ${to}] must lie inside the window [${lo}, ${hi}]`)
      const count = (to - from) / step
      if (Math.abs(count - Math.round(count)) > 1e-6) throw new Error(`slopeField ${axis}To − ${axis}From must be a whole number of ${axis}Steps (${from} to ${to} by ${step})`)
      if (count > MAX_FIELD_POINTS) throw new Error(`slopeField would draw more than ${MAX_FIELD_POINTS} points`)
      const values = Array.from({ length: Math.round(count) + 1 }, (_, i) => +(from + i * step).toFixed(10) + 0)
      return { values, spacing: step * unitPx }
    }
    const xs = lattice('x', xMin, xMax, ux), ys = lattice('y', yMin, yMax, uy)
    if (xs.values.length * ys.values.length > MAX_FIELD_POINTS) {
      throw new Error(`slopeField would draw ${xs.values.length} × ${ys.values.length} points — more than ${MAX_FIELD_POINTS}; widen the steps`)
    }
    const length = sf.length ?? 0.6 * Math.min(xs.spacing, ys.spacing)
    if (!Number.isFinite(length) || length <= 0) throw new Error('slopeField length must be a number of px above 0')
    if (sf.arrows !== undefined && sf.arrows !== true && sf.arrows !== false) throw new Error('slopeField arrows must be true or false')
    const headLength = Math.min(6, 0.45 * length), headHalfWidth = 0.4 * headLength
    for (const my of ys.values) {
      for (const mx of xs.values) {
        const slope = f(mx, my)
        if (Number.isNaN(slope)) continue // f is undefined here: nothing to draw
        // the tangent in px: y runs down the screen, and each axis has its own unit
        const d = Number.isFinite(slope) ? norm([ux, -uy * slope]) : [0, -1]
        const c = px([mx, my])
        const a = [c[0] - (length / 2) * d[0], c[1] - (length / 2) * d[1]]
        const b = [c[0] + (length / 2) * d[0], c[1] + (length / 2) * d[1]]
        const stroke = { a, b }
        // No head where the slope is infinite: a vertical stroke has no
        // direction of increasing x to point along.
        if (sf.arrows && Number.isFinite(slope)) {
          const base = [b[0] - headLength * d[0], b[1] - headLength * d[1]]
          stroke.head = [
            b,
            [base[0] - headHalfWidth * d[1], base[1] + headHalfWidth * d[0]],
            [base[0] + headHalfWidth * d[1], base[1] - headHalfWidth * d[0]],
          ]
          // the shaft stops inside the head, so its square end never shows past the apex
          stroke.b = [b[0] - (headLength - 1) * d[0], b[1] - (headLength - 1) * d[1]]
        }
        fieldStrokes.push(stroke)
        obstacles.push({ seg: [a, b], soft: true })
      }
    }

    if (sf.solutions === undefined) return
    if (!Array.isArray(sf.solutions)) throw new Error('slopeField solutions must be a list [{ through:[x0, y0] }, …]')
    sf.solutions.forEach((sol, n) => {
      const where = `slopeField solutions[${n}]`
      if (!sol || typeof sol !== 'object' || Array.isArray(sol)) throw new Error(`${where} must be an object { through:[x0, y0] }`)
      if (sol.label !== undefined) throw new Error(`${where}: a solution curve cannot carry a label — curve strokes draw no text; label its point (point:{ label }) or name it with a texts entry`)
      for (const key of Object.keys(sol)) {
        if (!SOLUTION_KEYS.includes(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (a solution takes ${SOLUTION_KEYS.join(', ')})`)
      }
      const through = sol.through
      if (!Array.isArray(through) || through.length !== 2 || !through.every(Number.isFinite)) throw new Error(`${where} needs through:[x0, y0], the point the solution passes through`)
      const [x0, y0] = through
      for (const key of ['from', 'to']) {
        if (sol[key] !== undefined && !Number.isFinite(sol[key])) throw new Error(`${where} ${key} must be a finite number`)
      }
      const xLo = Math.max(xMin, sol.from ?? -Infinity), xHi = Math.min(xMax, sol.to ?? Infinity)
      if (x0 < xLo || x0 > xHi || y0 < yMin || y0 > yMax) {
        throw new Error(`${where} through (${x0}, ${y0}) must lie inside the window${sol.from !== undefined || sol.to !== undefined ? ' and between from and to' : ''}`)
      }
      if (!Number.isFinite(f(x0, y0))) throw new Error(`${where}: f has no finite value at (${x0}, ${y0}), so no solution passes through it`)
      if (![undefined, true, false, 'start', 'end'].includes(sol.arrows)) throw new Error(`${where} arrows must be true, false, 'start', or 'end'`)
      const trace = (direction) => {
        const run = traceSolution(f, { x0, y0, direction, ux, uy, xLo, xHi, yLo: yMin, yHi: yMax })
        if (run.end === 'limit') throw new Error(`${where} is too long to draw — the curve oscillates more than the window can show`)
        return run.points
      }
      const back = trace(-1), forward = trace(1)
      const pts = [...back.reverse(), ...forward.slice(1)].map(px)
      if (pts.length < 2) throw new Error(`${where} leaves no curve to draw`)
      strokePolyline(pts, {
        dashed: !!sol.dashed,
        startArrow: sol.arrows === true || sol.arrows === 'start',
        endArrow: sol.arrows === true || sol.arrows === 'end',
      })
      if (sol.point === undefined || sol.point === false) return
      if (sol.point !== true && (!sol.point || typeof sol.point !== 'object' || Array.isArray(sol.point))) {
        throw new Error(`${where} point must be true or { label?, labelSide?, labelNudge?, open? }`)
      }
      const marker = sol.point === true ? {} : sol.point
      for (const key of Object.keys(marker)) {
        if (!POINT_KEYS.includes(key)) throw new Error(`${where} point has an unknown key ${JSON.stringify(key)} (it takes ${POINT_KEYS.join(', ')})`)
      }
      allPoints.push({ ...marker, at: through })
    })
  }

  // --- 5. lines --------------------------------------------------------------
  // A DASHED line is guide ink (an asymptote, a boundary), so it yields to
  // label ink the way print art does: its stroke is emitted only after the
  // label placement pass below, gapped around every label box it crosses.
  // The element still lands at THIS index (spliced), keeping paint order —
  // and solid lines, axes, and curves never yield.
  const pendingLineLabels = []
  const deferredLineStrokes = []
  for (const l of allLines) {
    const [A, B] = lineAnchors(l)
    if (l.faint) {
      // Background construction in the gridline style: flush with the grid
      // like a gridline, and like one it is no obstacle and never gapped.
      // Dashes, arrowheads, and a label would each make it a graphed object
      // again, so they are refused rather than silently dropped.
      if (l.dashed) throw new Error('faint strokes are never dashed')
      if (l.arrows !== undefined && l.arrows !== false) throw new Error('a faint line takes no arrowheads')
      if (l.label !== undefined) throw new Error('a faint line takes no label — name it with a texts entry')
      const clipped = clipLine(A, B, 0)
      if (clipped) add('line', segAttrs(clipped[0], clipped[1], FAINT))
      continue
    }
    // an arrowless line (a segment, or a first-quadrant region boundary) stops
    // at the grid edge — past it lies the axis, which the line must not cross
    const clipped = clipLine(A, B, l.arrows === false ? 0 : 6)
    if (!clipped) continue
    const [P0, P1] = clipped
    const dir = norm(sub(P1, P0))
    const dash = l.dashed ? { strokeDasharray: '6 5' } : {}
    const arrows = l.arrows !== false
    // shorten by arrowhead length so the shaft doesn't poke past the tip
    const s0 = arrows ? [P0[0] + AH * dir[0], P0[1] + AH * dir[1]] : P0
    const s1 = arrows ? [P1[0] - AH * dir[0], P1[1] - AH * dir[1]] : P1
    if (l.dashed) {
      deferredLineStrokes.push({ index: els.length, a: s0, b: s1, extra: { strokeWidth: '1.8', ...dash } })
    } else {
      add('line', segAttrs(s0, s1, { strokeWidth: '1.8', ...dash }))
    }
    if (arrows) { arrowhead(P1, dir); arrowhead(P0, [-dir[0], -dir[1]]) }
    obstacles.push({ seg: [P0, P1], soft: !!l.dashed })
    if (!l.dashed) solidInk.push([P0, P1])
    if (l.label) pendingLineLabels.push({ l, P0, P1, dir })
  }

  // --- 6. polynomial curves --------------------------------------------------
  // Sample densely enough that curves remain visually smooth even where their
  // slope changes quickly. Runs are split whenever a curve leaves the grid,
  // preventing an off-canvas point from stretching a polyline across it.
  //
  // sampledDomain validates a curve spec and returns the independent-variable
  // lattice its stroke is sampled on; `areas` reuse the same lattice, so a
  // filled edge passes through exactly the vertices of the stroke above it.
  function sampledDomain(spec, {
    independentMin, independentMax, errorName, unitPx = ux,
    toIndependent = (v) => v, independentDecreasing = false,
  }) {
    if (!Number.isFinite(spec.a) || spec.a === 0) throw new Error(`${errorName} needs a nonzero numeric a`)
    // `from`/`to` are always stated in math x. Where the independent variable
    // runs the OTHER way — a reflected logarithm, sampled in y, whose y falls
    // as x rises — the smaller x is the larger bound, so the two clamps swap.
    // Without this, trimming a mirrored branch reports an empty domain.
    for (const key of ['from', 'to']) {
      if (spec[key] === undefined) continue
      if (!Number.isFinite(spec[key])) throw new Error(`${errorName} ${key} must be a finite number`)
      const t = toIndependent(spec[key])
      const boundsTheMinimum = independentDecreasing ? key === 'to' : key === 'from'
      if (boundsTheMinimum) independentMin = Math.max(independentMin, t)
      else independentMax = Math.min(independentMax, t)
    }
    if (!(independentMax > independentMin)) throw new Error(`${errorName} from/to leave no domain to draw`)
    const samples = Math.max(240, Math.ceil((independentMax - independentMin) * unitPx * 4))
    if (!Number.isFinite(samples) || samples > MAX_GENERATED_STEPS) {
      throw new Error(`${errorName} would generate too many curve samples`)
    }
    return { independentMin, independentMax, samples }
  }

  function drawPolynomialCurve(spec, opts) {
    const { independentMin, independentMax, samples } = sampledDomain(spec, opts)
    const { pointAt } = opts
    const runs = []
    let run = []
    for (let i = 0; i <= samples; i++) {
      const t = independentMin + (independentMax - independentMin) * i / samples
      const point = pointAt(t)
      if (point[0] >= xMin && point[0] <= xMax && point[1] >= yMin && point[1] <= yMax) run.push(px(point))
      else if (run.length) { if (run.length > 1) runs.push(run); run = [] }
    }
    if (run.length > 1) runs.push(run)
    for (const pts of runs) {
      const wantArrows = pts.length > 2
      strokePolyline(pts, {
        dashed: !!spec.dashed,
        startArrow: wantArrows && spec.arrows !== false && spec.arrows !== 'end',
        endArrow: wantArrows && spec.arrows !== false && spec.arrows !== 'start',
      })
    }
  }

  /**
   * The ONE definition of each analytic curve family's exact equation: a
   * stroke spec and the drawPolynomialCurve options (parametrization, domain
   * window, sample lattice) that draw it. The curve loops below draw from it,
   * and `areas` fill from it, so a filled edge and the stroke of the same
   * entry are the same samples of the same formula. `undefinedOn(lo, hi)`
   * names where the function has no value inside [lo, hi] (a pole, a
   * square root of a negative), or returns null — only `areas` ask, since a
   * stroke simply splits or stops there.
   */
  function analyticCurve(family, entry) {
    if (family === 'quadratic') {
      const q = entry
      const b = q.b ?? 0, c = q.c ?? 0
      if (q.sideways) {
        return {
          spec: q, sideways: true, undefinedOn: () => null,
          opts: {
            independentMin: yMin,
            independentMax: yMax,
            pointAt: (y) => [q.a * y * y + b * y + c, y],
            errorName: 'quadratic',
            unitPx: uy,
          },
        }
      }
      return {
        spec: q, undefinedOn: () => null,
        opts: {
          independentMin: xMin,
          independentMax: xMax,
          pointAt: (x) => [x, q.a * x * x + b * x + c],
          errorName: 'quadratic',
        },
      }
    }
    if (family === 'cubic') {
      const c = entry
      const b = c.b ?? 0, linear = c.c ?? 0, d = c.d ?? 0
      return {
        spec: c, undefinedOn: () => null,
        opts: {
          independentMin: xMin,
          independentMax: xMax,
          pointAt: (x) => [x, c.a * x * x * x + b * x * x + linear * x + d],
          errorName: 'cubic',
        },
      }
    }
    if (family === 'polynomial') {
      // General-degree polynomials. A textbook curve that is "generic" only in
      // appearance is still a function: fit it, then draw the fitted formula
      // here rather than spline-tracing it through smoothCurves.
      const p = entry
      const { coeffs } = p
      if (!Array.isArray(coeffs) || coeffs.length < 2 || !coeffs.every(Number.isFinite)) {
        throw new Error('polynomial needs a coeffs array [a0, a1, …] of at least two finite numbers')
      }
      if (coeffs.at(-1) === 0) {
        throw new Error('polynomial leading coefficient must be nonzero — drop the trailing zero term')
      }
      // Horner evaluation: fewer operations and less floating-point drift than
      // summing x**i term by term across the dense sample grid.
      const at = (x) => coeffs.reduceRight((acc, c) => acc * x + c, 0)
      return {
        spec: { ...p, a: coeffs.at(-1) }, undefinedOn: () => null,
        opts: {
          independentMin: xMin,
          independentMax: xMax,
          pointAt: (x) => [x, at(x)],
          errorName: 'polynomial',
        },
      }
    }
    if (family === 'rational') {
      // Rational functions, num(x)/den(x). Each branch is drawn from the exact
      // quotient; runs already split wherever the curve leaves the grid, so a
      // pole separates the branches without any special casing.
      const r = entry
      for (const [key, coeffs] of [['num', r.num], ['den', r.den]]) {
        if (!Array.isArray(coeffs) || !coeffs.length || !coeffs.every(Number.isFinite)) {
          throw new Error(`rational ${key} must be a coeffs array [a0, a1, …] of finite numbers`)
        }
        if (coeffs.every((c) => c === 0)) throw new Error(`rational ${key} cannot be identically zero`)
      }
      const evalAt = (coeffs, x) => coeffs.reduceRight((acc, c) => acc * x + c, 0)
      return {
        spec: { ...r, a: r.num.at(-1) || 1 },
        undefinedOn: (lo, hi) => {
          const root = polynomialRootIn(r.den, lo, hi)
          return root === null ? null : `its denominator vanishes at x ≈ ${+root.toFixed(4)} (a pole)`
        },
        opts: {
          independentMin: xMin,
          independentMax: xMax,
          pointAt: (x) => [x, evalAt(r.num, x) / evalAt(r.den, x)],
          errorName: 'rational',
        },
      }
    }
    if (family !== 'curve') throw new Error(`unknown curve family ${JSON.stringify(family)}`)
    // Named analytic curves: toolkit shapes with vertical tangents or
    // asymptotes, sampled from their exact equations (parametrically where
    // x-sampling would corner them). Spec: { kind, a?, h?, k?, … } drawing
    // a·f(x−h)+k.
    const c = entry
    const a = c.a ?? 1, h = c.h ?? 0, k = c.k ?? 0
    const spec = { ...c, a }
    const always = () => null
    if (c.kind === 'sqrt') {
      const tMin = Math.sqrt(Math.max(0, xMin - h))
      const tMax = Math.sqrt(Math.max(0, xMax - h))
      if (tMax <= tMin) throw new Error('sqrt curve lies outside the x-range')
      return {
        spec: { arrows: 'end', ...spec },
        undefinedOn: (lo) => (lo < h ? `a square root of a negative number for x < ${+h.toFixed(4)}` : null),
        opts: {
          independentMin: tMin, independentMax: tMax,
          pointAt: (t) => [h + t * t, k + a * t], errorName: 'sqrt curve',
          toIndependent: (x) => Math.sqrt(Math.max(0, x - h)),
        },
      }
    }
    if (c.kind === 'cbrt') {
      return {
        spec, undefinedOn: always,
        opts: {
          independentMin: Math.cbrt(xMin - h), independentMax: Math.cbrt(xMax - h),
          pointAt: (t) => [h + t * t * t, k + a * t], errorName: 'cbrt curve',
          toIndependent: (x) => Math.cbrt(x - h),
        },
      }
    }
    if (c.kind === 'sine' || c.kind === 'cosine' || c.kind === 'tangent'
      || c.kind === 'secant' || c.kind === 'cosecant' || c.kind === 'cotangent'
      || c.kind === 'arctangent') {
      // The direct trig kinds, all sampled in x as k + a·f(b·(x−h)). The
      // asymptotic four (tangent, secant, cosecant, cotangent) need no pole
      // handling of their own: near a pole the value leaves [yMin, yMax] and
      // the run splits there, exactly as reciprocal branches do. Arctangent
      // is bounded, so it samples the same way with no branches at all.
      const b = c.b ?? 1
      if (!Number.isFinite(b) || b === 0) throw new Error(`${c.kind} curve needs a nonzero numeric b (angular frequency)`)
      const f = {
        sine: Math.sin,
        cosine: Math.cos,
        tangent: Math.tan,
        secant: (t) => 1 / Math.cos(t),
        cosecant: (t) => 1 / Math.sin(t),
        cotangent: (t) => Math.cos(t) / Math.sin(t),
        arctangent: Math.atan,
      }[c.kind]
      // poles of the asymptotic four: cos = 0 at π/2 + nπ, sin = 0 at nπ
      const poleOffset = { tangent: Math.PI / 2, secant: Math.PI / 2, cosecant: 0, cotangent: 0 }[c.kind]
      return {
        spec,
        undefinedOn: poleOffset === undefined ? always : (lo, hi) => {
          const [u0, u1] = [b * (lo - h), b * (hi - h)].sort((p, q) => p - q)
          const pole = poleOffset + Math.ceil((u0 - poleOffset) / Math.PI) * Math.PI
          return pole <= u1 ? `it has a pole at x ≈ ${+(h + pole / b).toFixed(4)}` : null
        },
        opts: {
          independentMin: xMin, independentMax: xMax,
          pointAt: (x) => [x, k + a * f(b * (x - h))], errorName: `${c.kind} curve`,
        },
      }
    }
    if (c.kind === 'arcsine' || c.kind === 'arccosine') {
      // k + a·arcsin(b·(x−h)) on the closed domain |b·(x−h)| ≤ 1, sampled
      // parametrically in the angle t so the vertical tangents at the domain
      // endpoints stay smooth (the sqrt-kind trick). x runs with t for
      // arcsine (b > 0), against it for arccosine — the clamp swap that
      // independentDecreasing exists for.
      const b = c.b ?? 1
      if (!Number.isFinite(b) || b === 0) throw new Error(`${c.kind} curve needs a nonzero numeric b`)
      const isArcsine = c.kind === 'arcsine'
      const [tMin, tMax] = isArcsine ? [-Math.PI / 2, Math.PI / 2] : [0, Math.PI]
      const xOfT = isArcsine ? Math.sin : Math.cos
      const tOfX = isArcsine ? Math.asin : Math.acos
      // The domain endpoints are real endpoints of the function, not a place
      // the grid cut it off, so arrows default off (an arrowhead would also
      // trim the stroke short of the endpoint it exists to reach).
      return {
        spec: { arrows: false, ...spec },
        undefinedOn: (lo, hi) => (Math.abs(b * (lo - h)) > 1 || Math.abs(b * (hi - h)) > 1
          ? `it is defined only where |b·(x − h)| ≤ 1` : null),
        opts: {
          independentMin: tMin, independentMax: tMax,
          pointAt: (t) => [h + xOfT(t) / b, k + a * t], errorName: `${c.kind} curve`,
          toIndependent: (x) => tOfX(Math.max(-1, Math.min(1, b * (x - h)))),
          independentDecreasing: isArcsine ? b < 0 : b > 0,
        },
      }
    }
    if (c.kind === 'exp') {
      const b = c.b ?? Math.E
      if (!Number.isFinite(b) || b <= 0 || b === 1) throw new Error('exp curve needs a positive base b other than 1')
      return {
        spec, undefinedOn: always,
        opts: {
          independentMin: xMin, independentMax: xMax,
          pointAt: (x) => [x, k + a * b ** (x - h)], errorName: 'exp curve',
        },
      }
    }
    if (c.kind === 'log') {
      const b = c.b ?? Math.E
      if (!Number.isFinite(b) || b <= 0 || b === 1) throw new Error('log curve needs a positive base b other than 1')
      const lnB = Math.log(b)
      // `reflect` mirrors the branch about its vertical asymptote, drawing
      // k + a·log_b(h − x) on x < h. Without it the primitive can only open
      // rightward, so every y-axis-reflected logarithm — f(x)=log(−x), and
      // the "write the equation" graphs of §4.4 — had to be hand-sampled as a
      // dense polyline, which is the pasted-SVG problem with extra steps.
      const side = c.reflect ? -1 : 1
      // sampled in y so the vertical tangent at the asymptote stays smooth
      return {
        spec,
        undefinedOn: (lo, hi) => (side > 0 ? lo <= h : hi >= h)
          ? `a logarithm is undefined for x ${side > 0 ? '≤' : '≥'} ${+h.toFixed(4)}` : null,
        opts: {
          independentMin: yMin, independentMax: yMax,
          pointAt: (y) => [h + side * b ** ((y - k) / a), y], errorName: 'log curve',
          unitPx: uy,
          toIndependent: (x) => k + a * Math.log(Math.max(1e-12, side * (x - h))) / lnB,
          // y falls as x rises when the base is below 1 too: log_{1/3}x is
          // decreasing, so its `from`/`to` clamps swap like a reflection's —
          // reading only `side·a` reported "no domain" for a trimmed base-⅓ curve
          // (Intermediate Algebra 10.3, October 3, 2026).
          independentDecreasing: side * a * lnB < 0,
        },
      }
    }
    if (c.kind === 'logistic') {
      // y = k + c/(1 + a·e^(−b(x−h))) — the textbook's own parameter names, so
      // a spec reads the way the model is printed. NOTE that `a` here is the
      // model's shape parameter, not the vertical scale it names on every
      // other kind; `c` is the carrying capacity the curve levels off at.
      const capacity = c.c
      const shape = c.a ?? 1
      const rate = c.b ?? 1
      if (!Number.isFinite(capacity) || capacity === 0) throw new Error('logistic curve needs a nonzero capacity c')
      if (!Number.isFinite(shape) || shape <= 0) throw new Error('logistic curve needs a positive shape a')
      if (!Number.isFinite(rate) || rate === 0) throw new Error('logistic curve needs a nonzero growth rate b')
      return {
        spec, undefinedOn: always,
        opts: {
          independentMin: xMin, independentMax: xMax,
          pointAt: (x) => [x, k + capacity / (1 + shape * Math.exp(-rate * (x - h)))],
          errorName: 'logistic curve',
        },
      }
    }
    if (c.kind === 'reciprocal' || c.kind === 'reciprocal-squared') {
      const squared = c.kind === 'reciprocal-squared'
      return {
        spec,
        undefinedOn: (lo, hi) => (lo <= h && h <= hi ? `it has a pole at x = ${+h.toFixed(4)}` : null),
        opts: {
          independentMin: xMin, independentMax: xMax,
          pointAt: squared
            ? (x) => [x, k + a / ((x - h) * (x - h))]
            : (x) => [x, k + a / (x - h)],
          errorName: `${c.kind} curve`,
        },
      }
    }
    throw new Error(`unknown curve kind ${JSON.stringify(c.kind)}`)
  }

  for (const q of allQuadratics) {
    const { spec, opts } = analyticCurve('quadratic', q)
    drawPolynomialCurve(spec, opts)
  }

  for (const c of cubics) {
    const { spec, opts } = analyticCurve('cubic', c)
    drawPolynomialCurve(spec, opts)
  }

  for (const p of polynomials) {
    const { spec, opts } = analyticCurve('polynomial', p)
    drawPolynomialCurve(spec, opts)
  }

  for (const r of rationals) {
    const { spec, opts } = analyticCurve('rational', r)
    drawPolynomialCurve(spec, opts)
  }

  // Shape-preserving piecewise cubic interpolation. Interior tangents use a
  // weighted harmonic mean of adjacent slopes and become zero at extrema, so
  // the rendered curve cannot overshoot a stated minimum or maximum.
  for (const curve of smoothCurves) {
    if (curve.freeform !== true) {
      throw new Error('smoothCurves is spline interpolation for genuinely freeform source art and requires an explicit freeform: true — draw a known or generic shape from an analytic primitive instead (quadratics, cubics, circles, hyperbolas, polylines, or curves with kind sqrt/cbrt/reciprocal/reciprocal-squared/sine/cosine/tangent/secant/cosecant/cotangent/arcsine/arccosine/arctangent/exp/log/logistic)')
    }
    const through = curve.through
    if (!Array.isArray(through) || through.length < 2) throw new Error('smoothCurve needs at least two through points')
    if (through.some((p) => !Array.isArray(p) || p.length !== 2 || p.some((n) => !Number.isFinite(n)))) {
      throw new Error('smoothCurve through points must be finite [x,y] pairs')
    }
    const h = [], slopes = []
    for (let i = 0; i < through.length - 1; i++) {
      const dx = through[i + 1][0] - through[i][0]
      if (dx <= 0) throw new Error('smoothCurve through points need strictly increasing x-values')
      h.push(dx)
      slopes.push((through[i + 1][1] - through[i][1]) / dx)
    }
    const tangents = [slopes[0]]
    for (let i = 1; i < through.length - 1; i++) {
      const before = slopes[i - 1], after = slopes[i]
      if (before * after <= 0) tangents.push(0)
      else {
        const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]
        tangents.push((w1 + w2) / (w1 / before + w2 / after))
      }
    }
    tangents.push(slopes.at(-1))

    const start = px(through[0])
    const path = [`M ${fmt(start[0])} ${fmt(start[1])}`]
    const sampled = [start]
    for (let i = 0; i < through.length - 1; i++) {
      const p0 = through[i], p3 = through[i + 1], dx = h[i]
      const p1 = [p0[0] + dx / 3, p0[1] + tangents[i] * dx / 3]
      const p2 = [p3[0] - dx / 3, p3[1] - tangents[i + 1] * dx / 3]
      const [a, b, c] = [p1, p2, p3].map(px)
      path.push(`C ${fmt(a[0])} ${fmt(a[1])} ${fmt(b[0])} ${fmt(b[1])} ${fmt(c[0])} ${fmt(c[1])}`)
      const p0px = px(p0)
      for (let step = 1; step <= 20; step++) {
        const t = step / 20, mt = 1 - t
        sampled.push([
          mt ** 3 * p0px[0] + 3 * mt ** 2 * t * a[0] + 3 * mt * t ** 2 * b[0] + t ** 3 * c[0],
          mt ** 3 * p0px[1] + 3 * mt ** 2 * t * a[1] + 3 * mt * t ** 2 * b[1] + t ** 3 * c[1],
        ])
      }
    }
    const startArrow = curve.arrows === true || curve.arrows === 'start'
    const endArrow = curve.arrows === true || curve.arrows === 'end'
    if (startArrow || endArrow) {
      // arrows need the stroke trimmed under the head; draw the dense sample
      // polyline (visually identical at these sizes) instead of the bezier
      strokePolyline(sampled, { dashed: !!curve.dashed, startArrow, endArrow })
    } else {
      add('path', {
        d: path.join(' '), fill: 'none', stroke: 'currentColor', strokeWidth: '1.8',
        strokeLinejoin: 'round', strokeLinecap: 'round',
        ...(curve.dashed ? { strokeDasharray: '6 5' } : {}),
      })
      for (let i = 1; i < sampled.length; i++) obstacles.push([sampled[i - 1], sampled[i]])
      if (!curve.dashed) for (let i = 1; i < sampled.length; i++) solidInk.push([sampled[i - 1], sampled[i]])
    }
  }

  /** The direction heads of a stroke that is not a `parametric`: its
      `orientation`, a list of positions (or true, the entry's own default
      list), each drawn on the px path `pathAt` samples from `lo` to `hi` — a head AH long,
      centred there, pointing the way the position runs. */
  function orientationHeads(orientation, { where, unit: measure, lo, hi, standard, pathAt }) {
    if (orientation === undefined || orientation === false) return
    if (orientation !== true && !Array.isArray(orientation)) throw new Error(`${where} orientation must be true or a list of ${measure}`)
    for (const v of orientation === true ? standard : orientation) {
      if (!Number.isFinite(v) || v < Math.min(lo, hi) || v > Math.max(lo, hi)) throw new Error(`${where} orientation ${JSON.stringify(v)} must be a number from ${Math.min(lo, hi)} to ${Math.max(lo, hi)}, ${measure}`)
      const { pts, index } = pathAt(v)
      const head = headOnPath(pts, index)
      if (!head) throw new Error(`${where} orientation ${v}: the piece is shorter than the arrowhead, or has no one direction there`)
      arrowhead(head.tip, head.dir)
    }
  }
  /** a head on the straight px piece a → b at the fraction s of it, as headOnPath reads it */
  const straightAt = (a, b, s) => ({ pts: [a, [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], b], index: 1 })

  // --- 6b. straight polylines (piecewise-linear graphs such as y = |x|) ------
  // Corners are preserved exactly; smoothCurves would round them off.
  for (const p of polylines) {
    const through = p.through
    if (!Array.isArray(through) || through.length < 2) throw new Error('polyline needs at least two through points')
    if (through.some((q) => !Array.isArray(q) || q.length !== 2 || q.some((n) => !Number.isFinite(n)))) {
      throw new Error('polyline through points must be finite [x,y] pairs')
    }
    strokePolyline(through.map(px), {
      dashed: !!p.dashed,
      startArrow: p.arrows === true || p.arrows === 'start',
      endArrow: p.arrows === true || p.arrows === 'end',
    })
    orientationHeads(p.orientation, {
      where: 'polyline', unit: 'positions along it (2.5 is the middle of the third piece)', lo: 0, hi: through.length - 1,
      standard: through.slice(1).map((_, i) => i + 0.5),
      pathAt: (v) => { const k = Math.min(through.length - 2, Math.floor(v)); return straightAt(px(through[k]), px(through[k + 1]), v - k) },
    })
  }

  // --- 6c. exact circles ------------------------------------------------------
  // Rendered as a real SVG ellipse (rx/ry follow the axis units), never as a
  // spline approximation, so conics stay geometrically true.
  for (const c of circles) {
    const rx = c.rx ?? c.r, ry = c.ry ?? c.r
    if (!Array.isArray(c.at) || c.at.length !== 2 || !c.at.every(Number.isFinite)
      || !Number.isFinite(rx) || rx <= 0 || !Number.isFinite(ry) || ry <= 0) {
      throw new Error('circle needs a finite at:[x,y] centre and a positive r (or rx and ry)')
    }
    if (c.faint && c.dashed) throw new Error('faint strokes are never dashed')
    const [cx, cy] = px(c.at)
    const pxRx = rx * ux, pxRy = ry * uy
    const stroke = c.faint
      ? { fill: 'none', stroke: 'currentColor', ...FAINT }
      : {
        fill: 'none', stroke: 'currentColor', strokeWidth: '1.8',
        ...(c.dashed ? { strokeDasharray: '6 5' } : {}),
      }
    // from/to (degrees, counter-clockwise from the positive x-axis) draw an
    // arc — a real SVG elliptical arc, so a semicircle stays exact.
    const arc = c.from !== undefined || c.to !== undefined
    const a0 = arc ? (c.from ?? 0) : 0
    const a1 = arc ? (c.to ?? 360) : 360
    if (arc && (!Number.isFinite(a0) || !Number.isFinite(a1) || a1 === a0 || Math.abs(a1 - a0) > 360)) {
      throw new Error('circle from/to must be distinct finite angles no more than 360 degrees apart')
    }
    const at = (deg) => {
      const t = (deg * Math.PI) / 180
      return [cx + pxRx * Math.cos(t), cy - pxRy * Math.sin(t)]
    }
    // a full turn is the whole ellipse: an SVG arc whose ends coincide draws
    // nothing (Calculus Volume 1, 6.3's Figure 6.32(b), December 20, 2026)
    if (arc && Math.abs(a1 - a0) !== 360) {
      const [x0, y0] = at(a0), [x1, y1] = at(a1)
      const large = Math.abs(a1 - a0) > 180 ? 1 : 0
      // y is flipped in px space, so increasing math angle sweeps clockwise
      const sweep = a1 > a0 ? 0 : 1
      add('path', {
        d: `M ${fmt(x0)} ${fmt(y0)} A ${fmt(pxRx)} ${fmt(pxRy)} 0 ${large} ${sweep} ${fmt(x1)} ${fmt(y1)}`,
        ...stroke,
      })
    } else {
      add('ellipse', { cx: fmt(cx), cy: fmt(cy), rx: fmt(pxRx), ry: fmt(pxRy), ...stroke })
    }
    if (c.faint && c.orientation) throw new Error('a faint circle takes no orientation heads')
    if (c.faint) continue // background, like a gridline: no placement obstacle
    orientationHeads(c.orientation, {
      where: 'circle', unit: 'degrees', lo: a0, hi: a1, standard: [(a0 + a1) / 2],
      // the arc a head covers, sampled at a tenth of a degree and less
      pathAt: (deg) => {
        const reach = Math.min(90, (AH / Math.min(pxRx, pxRy)) * (180 / Math.PI)) * Math.sign(a1 - a0)
        const whole = Math.abs(a1 - a0) === 360
        const clip = (v) => (whole ? v : Math.min(Math.max(a0, a1), Math.max(Math.min(a0, a1), v)))
        const from = clip(deg - reach), to = clip(deg + reach), n = 400
        const pts = Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n))
        return { pts, index: Math.round(((deg - from) / (to - from)) * n) }
      },
    })
    let prev = null
    for (let i = 0; i <= 36; i++) {
      const q = at(a0 + ((a1 - a0) * i) / 36)
      if (prev) obstacles.push([prev, q])
      if (prev && !c.dashed) solidInk.push([prev, q])
      prev = q
    }
  }

  // --- 6c'. hyperbolas --------------------------------------------------------
  // The standard-form conic, drawn from its exact equation. Each branch is
  // sampled along the conjugate-axis direction — y for a left/right opener,
  // x for an up/down one — so the vertex, where the tangent is perpendicular
  // to the transverse axis, stays smooth (the same trick the log curve uses
  // at its vertical asymptote).
  for (const hyp of hyperbolas) {
    if (!Array.isArray(hyp.at) || hyp.at.length !== 2 || !hyp.at.every(Number.isFinite)
      || !Number.isFinite(hyp.a) || hyp.a <= 0 || !Number.isFinite(hyp.b) || hyp.b <= 0) {
      throw new Error('hyperbola needs a finite at:[h,k] centre and positive semi-axes a and b')
    }
    if (hyp.from !== undefined || hyp.to !== undefined) {
      throw new Error('hyperbola does not take from/to — its branches clip to the grid')
    }
    const [h, k] = hyp.at
    const { a, b } = hyp
    for (const side of [1, -1]) {
      const spec = { a, dashed: hyp.dashed, arrows: hyp.arrows }
      if (hyp.vertical) {
        // (y−k)²/a² − (x−h)²/b² = 1: branches y = k ± a·√(1 + ((x−h)/b)²)
        drawPolynomialCurve(spec, {
          independentMin: xMin, independentMax: xMax,
          pointAt: (x) => [x, k + side * a * Math.hypot(1, (x - h) / b)],
          errorName: 'hyperbola',
        })
      } else {
        // (x−h)²/a² − (y−k)²/b² = 1: branches x = h ± a·√(1 + ((y−k)/b)²)
        drawPolynomialCurve(spec, {
          independentMin: yMin, independentMax: yMax,
          pointAt: (y) => [h + side * a * Math.hypot(1, (y - k) / b), y],
          errorName: 'hyperbola',
          unitPx: uy,
        })
      }
    }
  }

  // --- 6d. named analytic curves ----------------------------------------------
  // Toolkit shapes with vertical tangents or asymptotes, drawn from the
  // exact equations analyticCurve defines (spec: { kind, a?, h?, k?, … }).
  for (const c of curves) {
    const { spec, opts } = analyticCurve('curve', c)
    drawPolynomialCurve(spec, opts)
  }

  // --- 6e. the curve of a formula ---------------------------------------------
  // y = f(x) for a formula no family draws, read by slope-field.mjs's parser
  // and sampled by its sampleFunction: the families' lattice, bisected until
  // every chord is half a pixel or less, cut on the window's edge, broken at
  // a pole. compiledFunction is the one reader of an entry, for the stroke
  // here and for an `areas` edge (functionEdge) alike.
  function compiledFunction(entry, where) {
    const KEYS = ['f', 'var', 'from', 'to', 'dashed', 'arrows']
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error(`${where} must be an object { f, from?, to? }`)
    if (entry.label !== undefined) throw new Error(`${where}: a curve cannot carry a label — curve strokes draw no text; name it with a texts entry`)
    for (const key of Object.keys(entry)) {
      if (!KEYS.includes(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (it takes ${KEYS.join(', ')})`)
    }
    if (entry.f === undefined) throw new Error(`${where} needs f, the formula of y = f(x) as a string — "x^2 e^(-x)"`)
    try { return compileFunctionExpression(entry.f, entry.var) } catch (error) {
      throw new Error(`${where} f ${JSON.stringify(entry.f)} cannot be read — ${error.message}`)
    }
  }
  // { function:<functions entry> } as an area's edge: the same samples, on
  // [from, to] with no clip in y. The entry's own from/to (its stroked
  // domain) play no part, as a circle's do not.
  function functionEdge(entry, where, from, to) {
    const f = compiledFunction(entry, `${where} function`)
    let runs
    try {
      runs = sampleFunction(f, { from, to, xMin, xMax, yLo: -Infinity, yHi: Infinity, ux, uy })
    } catch { runs = [] }
    if (runs.length !== 1 || runs[0][0][0] !== from || runs[0].at(-1)[0] !== to) {
      throw new Error(`${where} function is undefined or unbounded on part of [${from}, ${to}]`)
    }
    return runs[0]
  }
  if (!Array.isArray(functions)) throw new Error('functions must be a list [{ f }, …]')
  functions.forEach((fn, n) => {
    const where = `functions[${n}]`
    const f = compiledFunction(fn, where)
    for (const key of ['from', 'to']) {
      if (fn[key] !== undefined && !Number.isFinite(fn[key])) throw new Error(`${where} ${key} must be a finite number`)
    }
    if (![undefined, true, false, 'start', 'end'].includes(fn.arrows)) throw new Error(`${where} arrows must be true, false, 'start', or 'end'`)
    const from = Math.max(xMin, fn.from ?? xMin), to = Math.min(xMax, fn.to ?? xMax)
    if (!(to > from)) throw new Error(`${where} from/to leave no domain to draw`)
    let runs
    try {
      runs = sampleFunction(f, { from, to, xMin, xMax, yLo: yMin, yHi: yMax, ux, uy })
    } catch (error) { throw new Error(`${where}: ${error.message}`) }
    if (!runs.length) throw new Error(`${where} draws nothing in the window — f has no finite value between y = ${yMin} and y = ${yMax} for x in [${from}, ${to}]`)
    for (const run of runs) {
      const wantArrows = run.length > 2
      strokePolyline(run.map(px), {
        dashed: !!fn.dashed,
        startArrow: wantArrows && fn.arrows !== false && fn.arrows !== 'end',
        endArrow: wantArrows && fn.arrows !== false && fn.arrows !== 'start',
      })
    }
  })

  // --- 6f. parametric and polar curves ----------------------------------------
  // compiledParametric is the one reader of an entry, for the stroke here and
  // for an area's boundary (parametricRegion) alike; sampleParametric is
  // sampleFunction's bisection with the parameter in place of x.
  function compiledParametric(entry, where) {
    const KEYS = ['x', 'y', 'r', 'var', 'from', 'to', 'dashed', 'arrows', 'orientation', 'light', 'faint']
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error(`${where} must be an object { x, y, from, to } or { r, from, to }`)
    if (entry.label !== undefined) throw new Error(`${where}: a curve cannot carry a label — curve strokes draw no text; name it with a texts entry`)
    for (const key of Object.keys(entry)) {
      if (!KEYS.includes(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (it takes ${KEYS.join(', ')})`)
    }
    const polar = entry.r !== undefined
    if (polar && (entry.x !== undefined || entry.y !== undefined)) throw new Error(`${where} has both r and x or y — a polar curve is { r }, a parametric one { x, y }`)
    if (!polar && (entry.x === undefined || entry.y === undefined)) throw new Error(`${where} needs x and y, formulas in the parameter — "t-sin(t)", "1-cos(t)" — or r, a formula in theta`)
    const formula = (key) => {
      try { return compileParameterExpression(entry[key], entry.var ?? (polar ? 'theta' : 't'), key) } catch (error) {
        throw new Error(`${where} ${key} ${JSON.stringify(entry[key])} cannot be read — ${error.message}`)
      }
    }
    const parameter = (value, name) => {
      if (Number.isFinite(value)) return value
      if (typeof value !== 'string') throw new Error(`${where} ${name} must be a finite number, or text such as "2pi"`)
      try { return compileNumber(value, name) } catch (error) {
        throw new Error(`${where} ${name} ${JSON.stringify(value)} cannot be read — ${error.message}`)
      }
    }
    let pointAt
    if (polar) {
      const r = formula('r')
      pointAt = (t) => { const v = r(t); return [v * Math.cos(t), v * Math.sin(t)] }
    } else {
      const x = formula('x'), y = formula('y')
      pointAt = (t) => [x(t), y(t)]
    }
    for (const key of ['from', 'to']) {
      if (entry[key] === undefined) throw new Error(`${where} needs from and to, the range of the parameter`)
    }
    const from = parameter(entry.from, 'from'), to = parameter(entry.to, 'to')
    if (!(from < to)) throw new Error(`${where} needs from < to (the curve is traced as the parameter increases)`)
    if (![undefined, true, false, 'start', 'end'].includes(entry.arrows)) throw new Error(`${where} arrows must be true, false, 'start', or 'end'`)
    if (![undefined, true, false].includes(entry.light)) throw new Error(`${where} light must be true or false`)
    if (![undefined, true, false].includes(entry.faint)) throw new Error(`${where} faint must be true or false`)
    const o = entry.orientation
    if (![undefined, true, false].includes(o) && !Array.isArray(o)) throw new Error(`${where} orientation must be true or a list of parameter values`)
    const orientation = (o === true ? [(from + to) / 2] : o || []).map((value, i) => parameter(value, `orientation[${i}]`))
    for (const t of orientation) {
      if (t < from || t > to) throw new Error(`${where} orientation ${t} is outside the parameter's range [${from}, ${to}]`)
    }
    return { pointAt, from, to, orientation }
  }
  // An area's closed boundary: the curve over its whole from/to, unclipped,
  // then the way back — the straight join, the pole, or the inner curve
  // reversed. Its dashed/arrows/orientation play no part, so an entry may be
  // copied from the stroke whole.
  function parametricRegion(ar, where) {
    for (const key of Object.keys(ar)) {
      if (!['parametric', 'toPole', 'inner', 'holes'].includes(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (a parametric area takes parametric, toPole, inner, holes; from and to go inside the curve's entry)`)
    }
    if (![undefined, true, false].includes(ar.toPole)) throw new Error(`${where} toPole must be true or false`)
    if (ar.toPole && ar.inner !== undefined) throw new Error(`${where} takes toPole or inner, not both`)
    const boundary = (entry, name) => {
      const { pointAt, from, to } = compiledParametric(entry, `${where} ${name}`)
      let runs
      try {
        runs = sampleParametric(pointAt, { from, to, xLo: -Infinity, xHi: Infinity, yLo: -Infinity, yHi: Infinity, ux, uy })
      } catch { runs = [] }
      if (runs.length !== 1 || runs[0][0][2] !== from || runs[0].at(-1)[2] !== to) {
        throw new Error(`${where} ${name} is undefined or unbounded on part of [${from}, ${to}]`)
      }
      return runs[0]
    }
    // A boundary in pieces: each is joined to the next, and the last to the first, by a straight line.
    if (Array.isArray(ar.parametric)) {
      if (ar.parametric.length < 2) throw new Error(`${where} parametric is a list of two or more curves, traced one after the other, or one curve`)
      if (ar.toPole || ar.inner !== undefined) throw new Error(`${where}: a boundary in pieces takes neither toPole nor inner — trace the whole of it`)
      return ar.parametric.flatMap((entry, i) => boundary(entry, `parametric[${i}]`))
    }
    const ring = boundary(ar.parametric, 'parametric')
    if (ar.toPole) return [...ring, [0, 0]]
    return ar.inner === undefined ? ring : [...ring, ...boundary(ar.inner, 'inner').reverse()]
  }
  /** The holes of a parametric area, each a closed curve (or a boundary in pieces) of its own. */
  function parametricHoles(ar, where) {
    if (ar.holes === undefined) return []
    if (!Array.isArray(ar.holes) || !ar.holes.length) throw new Error(`${where} holes must be a list of parametric entries, one for each hole (a hole in pieces is a list of them)`)
    return ar.holes.map((h, i) => parametricRegion({ parametric: h }, `${where} holes[${i}]`))
  }
  /** A head AH long centred on the px path at its vertex `index`, along the
      chord it covers (kept whole inside the path near an end). Null where
      the path is too short or doubles back — a cusp has no direction. */
  function headOnPath(pts, index) {
    const upTo = [0]
    for (let i = 1; i < pts.length; i++) upTo.push(upTo[i - 1] + len(sub(pts[i], pts[i - 1])))
    const total = upTo.at(-1)
    const at = (d) => {
      const i = Math.max(1, upTo.findIndex((u) => u >= d))
      const a = pts[i - 1], b = pts[i], k = (d - upTo[i - 1]) / (upTo[i] - upTo[i - 1] || 1)
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
    }
    if (total < AH) return null
    const mid = Math.min(total - AH / 2, Math.max(AH / 2, upTo[index]))
    const tip = at(Math.min(total, mid + AH / 2)), dir = sub(tip, at(mid - AH / 2))
    return len(dir) < 0.8 * AH ? null : { tip, dir }
  }
  if (!Array.isArray(parametric)) throw new Error('parametric must be a list [{ x, y, from, to }, …]')
  parametric.forEach((entry, n) => {
    const where = `parametric[${n}]`
    const { pointAt, from, to, orientation } = compiledParametric(entry, where)
    if (entry.faint) { // background, like a faint segment
      if (entry.dashed) throw new Error(`${where}: faint strokes are never dashed`)
      if (entry.arrows !== undefined && entry.arrows !== false) throw new Error(`${where}: a faint curve takes no arrowheads`)
      if (orientation.length) throw new Error(`${where}: a faint curve takes no orientation heads`)
    }
    let runs
    try {
      runs = sampleParametric(pointAt, { from, to, xLo: xMin, xHi: xMax, yLo: yMin, yHi: yMax, ux, uy })
    } catch (error) { throw new Error(`${where}: ${error.message}`) }
    if (!runs.length) throw new Error(`${where} draws nothing in the window for the parameter in [${from}, ${to}]`)
    runs.forEach((run, i) => {
      // a slow stretch puts many samples on one printed coordinate: keep one
      const pts = []
      let printed = ''
      for (const p of run) {
        const q = px(p), key = q.map(fmt).join(',')
        if (key !== printed) pts.push(q)
        printed = key
      }
      if (pts.length < 2) return
      const wantArrows = pts.length > 2
      strokePolyline(pts, {
        dashed: !!entry.dashed,
        light: entry.light === true,
        faint: entry.faint === true,
        startArrow: wantArrows && i === 0 && (entry.arrows === true || entry.arrows === 'start'),
        endArrow: wantArrows && i === runs.length - 1 && (entry.arrows === true || entry.arrows === 'end'),
      })
    })
    for (const t of orientation) {
      const run = runs.find((r) => r[0][2] <= t && r.at(-1)[2] >= t)
      if (!run) throw new Error(`${where} orientation ${t}: the curve is not in the window there`)
      const head = headOnPath(run.map(px), run.findIndex((p) => p[2] >= t))
      if (!head) throw new Error(`${where} orientation ${t}: the curve has no one direction there (a cusp, or a piece shorter than the arrowhead) — choose another value`)
      arrowhead(head.tip, head.dir)
    }
  })

  // --- 7. segments & slope triangles -----------------------------------------
  for (const t of slopeTriangles) {
    const order = t.order || 'vh'
    const corner = order === 'vh' ? [t.from[0], t.to[1]] : [t.to[0], t.from[1]]
    const vSeg = order === 'vh' ? [t.from, corner] : [corner, t.to]
    const hSeg = order === 'vh' ? [corner, t.to] : [t.from, corner]
    allSegments.push(
      { from: vSeg[0], to: vSeg[1], dashed: true, label: t.riseLabel, kind: 'v', nudge: t.riseNudge },
      { from: hSeg[0], to: hSeg[1], dashed: true, label: t.runLabel, kind: 'h', nudge: t.runNudge },
    )
  }
  for (const s of allSegments) {
    const a = px(s.from), b = px(s.to)
    if (s.faint) {
      // Background construction in the gridline style — a half polar grid's
      // spokes, drawn from the pole to the rim, where a faint `lines` entry
      // would run the whole window. Dashes, arrowheads, and a label would
      // each make it a graphed object again, so they are refused; like a
      // gridline it is no obstacle and moves no digit.
      if (s.dashed) throw new Error('faint strokes are never dashed')
      if (s.arrows !== undefined && s.arrows !== false) throw new Error('a faint segment takes no arrowheads')
      if (s.orientation) throw new Error('a faint segment takes no orientation heads')
      if (s.label !== undefined) throw new Error('a faint segment takes no label — name it with a texts entry')
      add('line', segAttrs(a, b, FAINT))
      continue
    }
    // arrows: true | 'start' | 'end' — for indicator rays such as the
    // "Domain"/"Range" extents drawn alongside a graph. The shaft stops short
    // of each head so no stroke cap pokes past the apex.
    const headStart = s.arrows === true || s.arrows === 'start'
    const headEnd = s.arrows === true || s.arrows === 'end'
    const dir = norm(sub(b, a))
    const s0 = headStart ? [a[0] + AH * dir[0], a[1] + AH * dir[1]] : a
    const s1 = headEnd ? [b[0] - AH * dir[0], b[1] - AH * dir[1]] : b
    if (s.dashed) addGappedLine(s0, s1, { strokeWidth: '1.4', strokeDasharray: '4 3' })
    else add('line', segAttrs(s0, s1, { strokeWidth: '1.4' }))
    if (headEnd) arrowhead(b, dir)
    if (headStart) arrowhead(a, [-dir[0], -dir[1]])
    orientationHeads(s.orientation, { where: 'segment', unit: 'fractions of it', lo: 0, hi: 1, standard: [0.5], pathAt: (v) => straightAt(a, b, v) })
    obstacles.push([a, b])
    if (!s.dashed) solidInk.push([a, b])
    if (s.label) {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const vertical = Math.abs(a[0] - b[0]) < Math.abs(a[1] - b[1])
      pendingLineLabels.push({ seg: s, mid, vertical })
    }
  }

  // --- 8. points ---------------------------------------------------------------
  const placed = []
  const hollowDots = [] // the open points' rings; strokes are masked out of each hole (step 10)
  for (const p of allPoints) {
    const c = px(p.at)
    dotPx.push(c)
    add('circle', {
      cx: fmt(c[0]), cy: fmt(c[1]), r: '4',
      ...(p.open ? { fill: 'none', stroke: 'currentColor', strokeWidth: '1.8' } : { fill: 'currentColor' }),
    })
    if (p.open) hollowDots.push(els[els.length - 1])
    if (p.label) placed.push({ p, c })
  }

  // --- raw text annotations, computed before placement ----------------------
  // texts are the exact-placement escape hatch: they are never moved, but
  // their ink is registered as an obstacle BEFORE the placement pass below,
  // so auto-placed labels route around them instead of printing through them.
  // They are still EMITTED after the placed labels, keeping element order
  // (and therefore serialized output) stable for unaffected figures.
  const textAnnotations = texts.map((t, i) => {
    if (![undefined, true, false].includes(t.knockout)) throw new Error(`texts[${i}].knockout must be true or false`)
    const p = px(t.at)
    const size = t.fontSize ? t.fontSize * fsScale : FS
    const attrs = {
      x: fmt(p[0] + (t.dx || 0)), y: fmt(p[1] + (t.dy || 0)),
      fontSize: String(size), fill: 'currentColor',
      ...(t.anchor ? { textAnchor: t.anchor } : {}),
      ...(t.italic ? { fontStyle: 'italic' } : {}),
      ...(t.bold ? { fontWeight: 'bold' } : {}),
    }
    labelBoxes.push(tightBox(+attrs.x, +attrs.y, mathMinus(t.text), t.anchor || 'start', size, !!t.italic, !!t.bold))
    return { attrs, text: mathMinus(t.text), knockout: t.knockout === true }
  })

  // --- label placement -----------------------------------------------------
  const SIDES = {
    e: [1, 0, 'start', 4], w: [-1, 0, 'end', 4],
    n: [0, -1, 'middle', 0], s: [0, 1, 'middle', 9],
    ne: [0.8, -0.8, 'start', 0], nw: [-0.8, -0.8, 'end', 0],
    se: [0.8, 0.8, 'start', 9], sw: [-0.8, 0.8, 'end', 9],
  }
  const OFF = 14 * fsScale

  function labelBox(anchorPt, text, anchorMode) {
    const w = measureTextWidth(text, FS)
    const x0 = anchorMode === 'start' ? anchorPt[0] : anchorMode === 'end' ? anchorPt[0] - w : anchorPt[0] - w / 2
    // text y is the baseline; box spans ~FS above it
    if (hasFraction(text)) return tightBox(anchorPt[0], anchorPt[1], text, anchorMode, FS)
    return [x0, anchorPt[1] - FS + 2, x0 + w, anchorPt[1] + 3]
  }
  const boxPoints = (bb) => [
    [bb[0], bb[1]], [bb[2], bb[1]], [bb[0], bb[3]], [bb[2], bb[3]],
    [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2],
    [bb[0], (bb[1] + bb[3]) / 2], [bb[2], (bb[1] + bb[3]) / 2],
  ]

  function scoreBox(bb) {
    let worst = Infinity
    for (const o of obstacles) {
      const [a, b] = o.seg ?? o
      for (const q of boxPoints(bb)) worst = Math.min(worst, distToSeg(q, a, b))
      // A stroke PASSING THROUGH the box is worse than any near miss: score
      // it negative by penetration depth, or a label prefers sitting across
      // the y-axis (distance zero) over sitting 2px from a curve (distance
      // two). A SOFT obstacle (a dashed guide, which is emitted gapped
      // around label ink) costs a mild flat penalty instead, so the pocket
      // print art would use — over the dashed asymptote — stays available.
      const iv = segBoxInterval(a, b, bb)
      if (iv) {
        const [t0, t1] = iv
        const m = [a[0] + (b[0] - a[0]) * (t0 + t1) / 2, a[1] + (b[1] - a[1]) * (t0 + t1) / 2]
        const depth = Math.min(m[0] - bb[0], bb[2] - m[0], m[1] - bb[1], bb[3] - m[1])
        if (depth > 0) worst = Math.min(worst, o.soft ? -1.5 : -depth - 2)
      }
    }
    for (const q of boxPoints(bb)) {
      for (const d of dotPx) worst = Math.min(worst, len(sub(q, d)) - 4)
      for (const t of arrowTips) worst = Math.min(worst, len(sub(q, t)) - 6)
    }
    for (const other of labelBoxes) {
      const overlapX = Math.max(0, Math.min(bb[2], other[2]) - Math.max(bb[0], other[0]) + 6)
      const overlapY = Math.max(0, Math.min(bb[3], other[3]) - Math.max(bb[1], other[1]) + 6)
      if (overlapX > 0 && overlapY > 0) worst = Math.min(worst, -Math.min(overlapX, overlapY))
    }
    // stay inside the viewBox
    const edge = Math.min(bb[0] - 2, bb[1] - 2, W - 2 - bb[2], H - 2 - bb[3])
    if (edge < 0) worst = Math.min(worst, edge)
    return worst
  }

  function placeLabel(c, text, prefer, nudge) {
    const [nx, ny] = nudge || [0, 0]
    // 'right' or 'above' here used to fail as "undefined is not iterable"
    // (Calculus chapters 1 and 3 both lost a round to it).
    if (prefer && !SIDES[prefer]) {
      throw new Error(`Graph label "${text}": labelSide must be one of ${Object.keys(SIDES).join(', ')} — got ${JSON.stringify(prefer)}`)
    }
    const order = prefer ? [prefer, ...Object.keys(SIDES).filter((k) => k !== prefer)]
      : ['e', 'ne', 'se', 'w', 'nw', 'sw', 'n', 's']
    let best = null
    for (const side of order) {
      const [dx, dy, anchor, vAdj] = SIDES[side]
      const ap = [c[0] + OFF * dx + nx, c[1] + OFF * dy + vAdj * fsScale + ny + FS * fractionShift(text, dy)]
      const bb = labelBox(ap, text, anchor)
      const sc = scoreBox(bb)
      // An explicit labelSide is the author's call and is always honored:
      // clipping is impossible now that the viewBox fits itself around every
      // label, so there is nothing left to protect the author from.
      if (prefer && side === prefer) { best = { ap, anchor, bb, sc }; break }
      if (!best || sc > best.sc) best = { ap, anchor, bb, sc }
      if (!prefer && sc >= 10) break // good enough, keep natural reading side
    }
    labelBoxes.push(best.bb)
    add('text', {
      x: fmt(best.ap[0]), y: fmt(best.ap[1]),
      fontSize: String(FS), fill: 'currentColor', textAnchor: best.anchor,
    }, mathMinus(text))
  }

  for (const { p, c } of placed) placeLabel(c, p.label, p.labelSide, p.labelNudge)

  // line + segment labels
  for (const item of pendingLineLabels) {
    if (item.seg) {
      // rise/run style: put the label on the outside of the leg
      const prefer = item.vertical ? 'w' : 's'
      placeLabel(item.mid, item.seg.label, item.seg.labelSide || prefer, item.seg.nudge)
      continue
    }
    const { l, P0, P1, dir } = item
    const n = [-dir[1], dir[0]] // unit normal
    const tryPlace = (t, sgn, dist) => {
      const base = [P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t]
      const ap = [base[0] + sgn * dist * n[0], base[1] + sgn * dist * n[1] + 4 * fsScale + FS * Math.abs(n[1]) * fractionShift(l.label, sgn * n[1])]
      const anchor = Math.abs(n[0]) < 0.3 ? 'middle' : (sgn * n[0] > 0 ? 'start' : 'end')
      const bb = labelBox(ap, l.label, anchor)
      // small bias so tighter offsets and outer positions win ties
      return { ap, anchor, bb, sc: scoreBox(bb) - dist * 0.05 }
    }
    const want = l.labelSide === 'left' ? -1 : l.labelSide === 'right' ? 1 : 0
    // Enough stations along the line that a crowded figure (tick digits,
    // texts annotations, and curve branches all registered as obstacles)
    // still has somewhere clean to stand.
    const ts = l.labelAt !== undefined ? [l.labelAt] : [0.78, 0.62, 0.86, 0.4, 0.25, 0.92, 0.5, 0.12]
    let best = null
    outer: for (const t of ts) {
      for (const sgn of want ? [want] : [1, -1]) {
        for (const dist of [16 * fsScale, 22 * fsScale, 28 * fsScale]) {
          const cand = tryPlace(t, sgn, dist)
          if (!best || cand.sc > best.sc) best = cand
          if (best.sc >= 8) break outer
        }
      }
    }
    labelBoxes.push(best.bb)
    add('text', {
      x: fmt(best.ap[0]), y: fmt(best.ap[1]),
      fontSize: String(FS), fill: 'currentColor', textAnchor: best.anchor,
    }, mathMinus(l.label))
  }

  // --- 8a. tick-digit relocation --------------------------------------------
  // Every stroke is drawn and every label placed. A tick digit that a SOLID
  // stroke crosses (curve samples, solid lines and segments, circle rims,
  // axes, arrowheads) moves to the clear side of its axis — a y digit to the
  // right of the y-axis, an x digit above the x-axis (box bottom clear of
  // the tick mark) — when that spot is free of ink, of plotted dots, and of
  // every other text, placed labels included. Otherwise it stays where it
  // is and the knockout draws the stroke behind it. Dashed ink never moves a
  // digit (it gaps behind digits already). Each digit decides alone; there
  // is no run logic. Its box moves IN PLACE — labelBoxes and strokeGapBoxes
  // hold the same array — so the deferred dashed-gap pass below gaps around
  // the new position.
  //
  // This runs AFTER label placement, not before: a moved digit takes the
  // room an auto-placed label would have chosen, and run first it pushed ten
  // corpus labels (October 6, 2026) onto curves, lines, and dots. Run here,
  // the label layout is exactly what it was, and a digit moves only into
  // room no label wanted.
  const grownBy = (bb, p) => [bb[0] - p, bb[1] - p, bb[2] + p, bb[3] + p]
  const boxOverlap = (p, q) => (
    Math.min(p[2], q[2]) - Math.max(p[0], q[0]) > 0
    && Math.min(p[3], q[3]) - Math.max(p[1], q[1]) > 0)
  const headCrosses = (bb) => arrowHeads.some((tri) => tri.some((q, i) => segBoxInterval(q, tri[(i + 1) % 3], bb)))
  const solidCrosses = (bb) => solidInk.some(([a, b]) => segBoxInterval(a, b, bb)) || headCrosses(bb)
  // A landing spot must be clear of the dashed ink already emitted, too: a
  // guide or dashed segment was gapped around the digit's OLD position only.
  // (Soft obstacles — deferred dashed lines — are emitted after this pass,
  // gapped around wherever the digit ends up.)
  const inkCrosses = (bb) => solidCrosses(bb)
    || obstacles.some((o) => !o.soft && segBoxInterval(...(o.seg ?? o), bb))
  const dotNear = (bb) => dotPx.some(([x, y]) => Math.hypot(
    Math.max(bb[0] - x, 0, x - bb[2]), Math.max(bb[1] - y, 0, y - bb[3])) < 4)
  for (const d of tickDigits) {
    // A number in a stated corner stays there, and must be clear there.
    if (cornered.has(d.el)) {
      // A number ends at its baseline: no descender, so none is reserved
      // between two circles 20px apart. 2px of air is kept all round.
      const crossed = (at) => {
        const [x0, y0, x1] = tightBox(+at.x, +at.y, d.el.text, at.textAnchor, tickFS)
        return solidCrosses(grownBy([x0, y0, x1, +at.y], 2))
      }
      if (!crossed(d.el.attrs)) continue
      const { name, side, corner } = cornered.get(d.el)
      const clear = TICK_SIDES.filter((s) => !crossed(cornerAt(corner, s)))
      throw new Error(`${name}: a stroke crosses the number ${d.el.text} at '${side}' — ${clear.length ? `clear of every stroke: ${clear.map((s) => `'${s}'`).join(', ')}` : 'no corner is clear; leave the number bare and place a texts entry'}`)
    }
    // An offset row or column is the author's placement: leave it alone.
    if ((d.axis === 'x' ? xTickOffset : yTickOffset) !== 0) continue
    // ... and so is a lettered mark whose `side` the author stated.
    if (d.pinned) continue
    if (!solidCrosses(grownBy(d.box, 1))) continue
    const moved = d.axis === 'y'
      ? { x: fmt(axisX + 6), textAnchor: 'start' }
      : { y: fmt(axisY - 4 - 0.2 * tickFS + tickFS * fractionShift(d.el.text, -1)) }
    const at = { ...d.el.attrs, ...moved }
    const cand = tightBox(+at.x, +at.y, d.el.text, at.textAnchor, tickFS, !!d.italic)
    if (inkCrosses(grownBy(cand, 1))) continue
    const room = grownBy(cand, 2)
    if (labelBoxes.some((o) => o !== d.box && boxOverlap(room, o)) || dotNear(room)) continue
    Object.assign(d.el.attrs, moved)
    d.box.splice(0, 4, ...cand)
  }

  // --- 8b. deferred dashed guide strokes ------------------------------------
  // Every label box is final now, so each dashed line can be emitted gapped
  // around the label ink it crosses, spliced back at its original position
  // so paint order is unchanged. Reverse order keeps earlier recorded
  // indexes valid while splicing.
  const yieldBoxes = [...strokeGapBoxes, ...labelBoxes]
  for (const d of [...deferredLineStrokes].reverse()) {
    const parts = []
    for (const [s0, s1] of outsideGapRuns(d.a, d.b, 2, yieldBoxes)) {
      const p = [d.a[0] + (d.b[0] - d.a[0]) * s0, d.a[1] + (d.b[1] - d.a[1]) * s0]
      const q = [d.a[0] + (d.b[0] - d.a[0]) * s1, d.a[1] + (d.b[1] - d.a[1]) * s1]
      parts.push({ tag: 'line', attrs: segAttrs(p, q, d.extra) })
    }
    els.splice(d.index, 0, ...parts)
  }
  // The slope field, at its own (earlier) index, so after the splices above:
  // every stroke clear of label ink — a placed label, a `texts` entry, an
  // axis letter, the caption. One a box would cut is left out whole (a stub
  // of a 12px stroke reads as dirt, not as a slope). Tick digits are not in
  // the list: a field stroke passes behind a digit like any solid stroke.
  if (fieldStrokes.length) {
    const digitBoxes = new Set(tickDigits.map((d) => d.box))
    const inkBoxes = labelBoxes.filter((bb) => !digitBoxes.has(bb)).map((bb) => [bb[0] - 2, bb[1] - 2, bb[2] + 2, bb[3] + 2])
    const parts = []
    for (const { a, b, head } of fieldStrokes) {
      const tip = head ? head[0] : b
      if (inkBoxes.some((bb) => segBoxInterval(a, tip, bb)
        || (head && head.some((q, i) => segBoxInterval(q, head[(i + 1) % 3], bb))))) continue
      parts.push({ tag: 'line', attrs: segAttrs(a, b, { strokeWidth: '1' }) })
      if (head) parts.push({ tag: 'polygon', attrs: { points: head.map((q) => q.map(fmt).join(',')).join(' '), fill: 'currentColor' } })
    }
    els.splice(fieldIndex, 0, ...parts)
  }

  // The vector field under the same rule: an arrow a label would cut is left
  // out whole, its dot too. So is one a tick digit would cut: behind the
  // digit's halo a level arrow's remnant stood before the 3 as its minus sign.
  if (vectorArrows.length || vectorDots.length) {
    const inkBoxes = labelBoxes.map((bb) => grownBy(bb, 2))
    const clear = ({ shaft: [a], head }) => !inkBoxes.some((bb) => segBoxInterval(a, head[0], bb) || head.some((q, i) => segBoxInterval(q, head[(i + 1) % 3], bb)))
    const off = ({ at: [x, y], r }) => !inkBoxes.some((bb) => x > bb[0] - r && x < bb[2] + r && y > bb[1] - r && y < bb[3] + r)
    const kept = vectorArrows.filter(clear)
    const gone = new Set(vectorArrows.filter((v) => !kept.includes(v)).map((v) => v.shaft[0]))
    els.splice(fieldIndex, 0, ...fieldPaths(kept, vectorDots.filter((p) => !gone.has(p.at) && off(p))))
  }

  // --- 9. raw text annotations (attrs computed above, before placement) -----
  const knockedOut = [] // the entries with `knockout`: masked out of the strokes as the digits are (step 10)
  for (const t of textAnnotations) {
    add('text', t.attrs, t.text)
    if (t.knockout) knockedOut.push(els.at(-1))
  }
  drawLabelBars(els) // every placed label's `|` becomes a drawn bar

  // --- 10. tick-digit knockout ----------------------------------------------
  // Every stroke passes BEHIND the tick digits: the renderers (figure-svg.mjs)
  // mask the strokes with a glyph-shaped halo around each digit named here.
  // A box-shaped gap would read as dashing — a mathematical statement — but a
  // halo the shape of the glyph reads as the curve passing under the number,
  // on any background, with no page colour in the engine. The digits move to
  // the END of `els`, so a renderer that ignores `knockout` still paints them
  // over every stroke; that is the last splice, after every recorded index.
  let knockout = null
  if (tickKnockout && tickDigits.length) {
    const digitEls = tickDigits.map((d) => d.el)
    const moved = new Set(digitEls)
    const rest = els.filter((e) => !moved.has(e))
    els.length = 0
    els.push(...rest, ...digitEls)
    knockout = { texts: digitEls, dots: [] }
  }
  // A hollow dot is hollow: the same mask takes a disc out of every stroke
  // and shading under it, so no axis, gridline, or curve shows through the
  // hole (a curve drawn to its open end used to run to the dot's centre).
  // Not an option — `tickKnockout: false` is about the digits only.
  if (hollowDots.length) knockout = { texts: knockout?.texts ?? [], dots: hollowDots }
  // A `texts` entry that asked for it: strokes, not tints, pass behind it.
  if (knockedOut.length) knockout = { texts: [], dots: [], ...knockout, labels: knockedOut }

  // Fit pass: no label can clip, ever. Coordinates are untouched — only the
  // viewBox grows to cover what the placement pass let stick out.
  const box = fitViewBox(els, W, H)
  return {
    viewBox: `${box.x} ${box.y} ${box.w} ${box.h}`,
    width: box.w, height: box.h,
    box,
    maxWidth: props.maxWidth ?? Math.min(box.w + 20, 360),
    ariaLabel: props.ariaLabel || 'A coordinate-plane graph.',
    els,
    // the tick-digit <text> els every stroke passes behind and the hollow
    // dots' <circle> els no stroke shows through (the same objects as in
    // `els`), or null — see figure-svg.mjs
    knockout,
    // px↔math mapping, so the <graph-plot> interactive overlay shares the
    // exact same coordinate transform as the renderer.
    map: {
      toPx: px,
      toMath: ([X, Y]) => [(X - ox) / ux, (oy - Y) / uy],
    },
  }
}

// ---------------------------------------------------------------------------
/**
 * buildNumberLine(props) — same contract as buildGraph, for number lines.
 *
 * Props (values in MATH units):
 *   min, max      endpoints of the visible ticks (required): integers by
 *                 default; any finite numbers once `step` is given, so long
 *                 as (max − min) / step is a whole number
 *   step          tick spacing (default 1). Labels print with as many
 *                 decimals as the longest of min, max, and step carries —
 *                 0..1 by 0.1 reads 0.0, 0.1, … 1.0; −1..0 by 0.01 reads
 *                 −1.00 … 0.00; an integer step on integer ends prints plain
 *   labelEvery    label every k-th tick counting from min (default 1, a
 *                 positive integer); the unlabelled ticks between are minor
 *                 ticks, drawn shorter (±4px against ±6px)
 *   ariaLabel     REQUIRED — human prose description
 *   title         optional text (e.g. 'x > 3'), centered above the marker
 *                 if there is one, else above the middle
 *   marker        { at, type: 'paren' | 'bracket' | 'open' | 'closed' }
 *                 'paren'/'bracket' render the actual ( [ ) ] glyph —
 *                 direction picked from `shade` — matching interval
 *                 notation in the prose; 'open'/'closed' are circles.
 *   shade         'left' | 'right' — thick ray from the marker to that end
 *   intervals     [{ from?, to?, fromType?, toType? }] — one heavy stretch per
 *                 interval, for compound sets a single marker+shade cannot
 *                 express, e.g. (−∞,2)∪(2,∞) or [1,3]∪(5,∞). Omitting `from`
 *                 runs the stretch to the left arrow (−∞); omitting `to` runs
 *                 it to the right arrow (∞); `{}` is therefore the whole line,
 *                 (−∞, ∞). fromType/toType are 'open' or
 *                 'closed' (default 'closed') and draw the endpoint circle,
 *                 or 'paren' / 'bracket', which draw the interval-notation
 *                 glyph on the axis instead — ( or [ at a `from`, ) or ] at a
 *                 `to` — with the stretch running from the glyph and, under
 *                 a paren, no tick; an unbounded end takes no mark.
 *   points        [{ at, label?, labelSide?, labelNudge?, leader? }] plain
 *                 plotted points (labels above by default; house rule: only
 *                 off-tick points need labels). `labelSide: 'below'` puts the
 *                 label under the tick digits; `labelNudge: [dx, dy]` moves it
 *                 by px (two labels 10px apart — 3/4 beside 6/5 — part this
 *                 way); `leader: true` draws a hairline from the dot to a
 *                 nudged label so it still reads as that dot's
 *   width         px length of the line between the end ticks (default 264;
 *                 120–720). A hundredths line labelled every tenth, or any
 *                 line with more than ten two-decimal labels, needs 528 —
 *                 the hand drawings' width — or its labels collide
 *   labelDecimals decimals every tick label prints (default: as many as the
 *                 longest of min, max, step carries). Every labelled value
 *                 must be exact at that precision: step 0.01 labelled every
 *                 10 may print one decimal (0.0 … 1.0), step 0.1 may not print
 *                 zero
 *   annotations   [{ kind, side?, label?, from?, to?, at? }] prose-level marks
 *                 above (default) or `side: 'below'` the line, every position
 *                 a VALUE on the line:
 *                   'arrow'   a horizontal arrow from `from` to `to` (head at
 *                             `to`; `arrows: 'start' | 'end' | 'both'`), its
 *                             label centred over (under) it — "larger",
 *                             "smaller"
 *                   'arc'     a shallow arc from `from` to `to`, label at the
 *                             apex — a distance "3", a jump "0.2"
 *                   'pointer' a short arrow pointing at `at` from outside the
 *                             line, label beyond it — "zero"
 *                   'text'    a caption centred at `at` — "Negative numbers"
 *                 Labels are prose or a count, never tick digits: the lint
 *                 refuses three numeric 'text' annotations sitting on their
 *                 own values. One colour only (currentColor): a pair of
 *                 arrows is told apart by its labels and sides, not by red
 *                 and blue
 *   rows          [{ side?, label?, signs: [{ at, text }] }] a sign chart:
 *                 each row prints its `signs` (a '+' or '−' per interval,
 *                 centred on the VALUE `at`) on its own line above (default)
 *                 or `side: 'below'` the number line, 20px per row, with
 *                 `label` ("x − 1", "(x − 1)/(x + 3)") right-aligned left of
 *                 the line's left chevron. Rows are listed in reading order,
 *                 top to bottom, on each side. A side carries rows OR
 *                 annotations, not both
 *   dividers      [{ at, dashed? }] vertical lines at the values that split
 *                 the chart (the zero partition numbers), dashed by default,
 *                 spanning from the top row to the bottom row
 *   path          { stops: [{ at, label? }, …], beyond? } a particle's path
 *                 along the line, drawn above it: a dot at the first stop,
 *                 then one leg per pair of stops, each leg in its own lane
 *                 PATH_GAP px above the one before (the first PATH_BASE px
 *                 over the line). Every interior stop is a turn-around —
 *                 the legs on either side run opposite ways — drawn as two
 *                 exact quarter-circle corners joined by a short vertical
 *                 whose outer edge sits on the stop's value, with a dot at
 *                 its middle. Each leg carries an arrowhead at its middle in
 *                 its direction of travel, except the last, whose head is at
 *                 its tip. `beyond: true` sends a last leg from the last stop
 *                 (then a turn) past the line's end; otherwise the path ends
 *                 at the last stop with its head there. A stop's `label` ("t = 2")
 *                 sits above the start dot (beside it, away from travel, if a
 *                 higher leg passes over), beside a turn on the side it
 *                 bulges toward, and past the final tip. The line drops to fit
 *                 the lanes; the above side then carries no annotations,
 *                 rows, or point labels
 *
 * Layout matches the house style: 280px line regardless of range (or
 * `width` + 16), chevron arrows, every tick at `step` (default: every
 * integer), labeled every `labelEvery` ticks. All positions are computed
 * from `at` values — never hand-placed. A spec using none of the new keys
 * renders byte for byte as before.
 */
const NUMBER_LINE_KEYS = Object.freeze([
  'ariaLabel', 'kind', 'type', 'maxWidth', 'min', 'max', 'step', 'width', 'marker', 'shade', 'title', 'points', 'intervals',
  'labelEvery', 'labelDecimals', 'annotations', 'rows', 'dividers', 'path',
])
const NUMBER_LINE_ENTRY_KEYS = Object.freeze({
  points: ['at', 'label', 'labelSide', 'labelNudge', 'leader'],
  intervals: ['from', 'to', 'fromType', 'toType'],
  rows: ['label', 'signs', 'side'],
  dividers: ['at', 'dashed'],
})
const ANNOTATION_KEYS = Object.freeze({
  arrow: ['kind', 'from', 'to', 'arrows', 'label', 'side'], arc: ['kind', 'from', 'to', 'label', 'side'],
  pointer: ['kind', 'at', 'label', 'side'], text: ['kind', 'at', 'label', 'side'],
})
/** an unknown key throws, as on a graph (December 23, 2026); `path` checks its own */
function assertNumberLineKeys(props) {
  assertKeys(props, NUMBER_LINE_KEYS, 'number line spec')
  assertEntryKeys(props, NUMBER_LINE_ENTRY_KEYS)
  assertKeys(props.marker, ['at', 'type'], 'marker')
  if (Array.isArray(props.rows)) props.rows.forEach((r, i) => assertEntryKeys({ [`rows[${i}].signs`]: r?.signs }, { [`rows[${i}].signs`]: ['at', 'text'] }))
  if (Array.isArray(props.annotations)) {
    props.annotations.forEach((a, i) => { if (Object.hasOwn(ANNOTATION_KEYS, a?.kind)) assertKeys(a, ANNOTATION_KEYS[a.kind], `annotations[${i}]`) })
  }
}

export function buildNumberLine(props) {
  assertNumberLineKeys(props)
  const { min, max, marker, shade, title, points = [], intervals = [], labelEvery = 1, annotations = [], rows = [], dividers = [], path } = props
  const stepped = props.step !== undefined
  const LINE = props.width === undefined ? 264 : props.width
  if (!Number.isFinite(LINE) || LINE < 120 || LINE > 720) {
    throw new Error(`NumberLine width must be a number from 120 to 720 — got ${props.width}`)
  }
  if (!Array.isArray(annotations)) throw new Error('NumberLine annotations must be an array')
  const ANN_KINDS = ['arrow', 'arc', 'pointer', 'text']
  const inRange = (v) => Number.isFinite(v) && v >= min && v <= max
  for (const a of annotations) {
    if (!a || typeof a !== 'object' || !ANN_KINDS.includes(a.kind)) {
      throw new Error(`NumberLine annotation kind must be 'arrow', 'arc', 'pointer', or 'text' — got ${JSON.stringify(a && a.kind)}`)
    }
    if (a.side !== undefined && a.side !== 'above' && a.side !== 'below') {
      throw new Error(`NumberLine annotation side must be 'above' or 'below' — got ${JSON.stringify(a.side)}`)
    }
    if (a.kind === 'arrow' || a.kind === 'arc') {
      if (!inRange(a.from) || !inRange(a.to)) throw new Error(`NumberLine ${a.kind} needs from and to within ${min}..${max}`)
      if (a.from === a.to) throw new Error(`NumberLine ${a.kind} needs from ≠ to`)
      if (a.kind === 'arc' && !(a.to > a.from)) throw new Error('NumberLine arc needs from < to')
      if (a.arrows !== undefined && !['start', 'end', 'both'].includes(a.arrows)) {
        throw new Error(`NumberLine arrow arrows must be 'start', 'end', or 'both' — got ${JSON.stringify(a.arrows)}`)
      }
    } else {
      if (!inRange(a.at)) throw new Error(`NumberLine ${a.kind} needs at within ${min}..${max}`)
      if (typeof a.label !== 'string' || !a.label.trim()) throw new Error(`NumberLine ${a.kind} needs a label`)
    }
    if (a.label !== undefined && typeof a.label !== 'string') throw new Error('NumberLine annotation label must be a string')
  }
  if (!Array.isArray(rows)) throw new Error('NumberLine rows must be an array')
  if (!Array.isArray(dividers)) throw new Error('NumberLine dividers must be an array')
  for (const r of rows) {
    if (!r || typeof r !== 'object' || !Array.isArray(r.signs) || !r.signs.length) {
      throw new Error('NumberLine row needs a signs array of { at, text }')
    }
    if (r.side !== undefined && r.side !== 'above' && r.side !== 'below') {
      throw new Error(`NumberLine row side must be 'above' or 'below' — got ${JSON.stringify(r.side)}`)
    }
    if (r.label !== undefined && (typeof r.label !== 'string' || !r.label.trim())) throw new Error('NumberLine row label must be a string')
    for (const g of r.signs) {
      if (!g || !inRange(g.at)) throw new Error(`NumberLine row sign needs at within ${min}..${max}`)
      if (typeof g.text !== 'string' || !g.text.trim()) throw new Error('NumberLine row sign needs a text')
    }
  }
  for (const d of dividers) {
    if (!d || !inRange(d.at)) throw new Error(`NumberLine divider needs at within ${min}..${max}`)
  }
  if (path !== undefined) {
    if (!path || typeof path !== 'object' || Array.isArray(path)) throw new Error('NumberLine path must be an object { stops, beyond? }')
    for (const key of Object.keys(path)) {
      if (key !== 'stops' && key !== 'beyond') throw new Error(`NumberLine path has an unknown key ${JSON.stringify(key)} (a path takes stops, beyond)`)
    }
    const { stops } = path
    if (!Array.isArray(stops) || stops.length < 2) throw new Error('NumberLine path needs stops: at least two { at, label? } in order of travel')
    stops.forEach((s, i) => {
      if (!s || typeof s !== 'object' || Array.isArray(s)) throw new Error(`NumberLine path stop ${i} must be an object { at, label? }`)
      for (const key of Object.keys(s)) {
        if (key !== 'at' && key !== 'label') throw new Error(`NumberLine path stop ${i} has an unknown key ${JSON.stringify(key)} (a stop takes at, label)`)
      }
      if (!inRange(s.at)) throw new Error(`NumberLine path stop ${i} needs at within ${min}..${max}`)
      if (s.label !== undefined && (typeof s.label !== 'string' || !s.label.trim())) throw new Error(`NumberLine path stop ${i} label must be a non-empty string`)
      if (i && s.at === stops[i - 1].at) throw new Error(`NumberLine path stops ${i - 1} and ${i} are both at ${s.at} — a leg needs two different values`)
      if (i >= 2 && Math.sign(s.at - stops[i - 1].at) === Math.sign(stops[i - 1].at - stops[i - 2].at)) {
        throw new Error(`NumberLine path stop ${i - 1} (at ${stops[i - 1].at}) is not a turn-around — the legs on either side of an interior stop must run opposite ways; drop the stop`)
      }
    })
    if (path.beyond !== undefined && typeof path.beyond !== 'boolean') throw new Error('NumberLine path beyond must be true or false')
    if (annotations.some((a) => a.side !== 'below') || rows.some((r) => r.side !== 'below')) {
      throw new Error("NumberLine path takes the above side — put annotations and rows on side: 'below'")
    }
    if (points.some((p) => p.label && p.labelSide !== 'below')) {
      throw new Error("NumberLine path takes the above side — a point label needs labelSide: 'below'")
    }
  }
  for (const side of ['above', 'below']) {
    const sideOfX = (x) => x.side === 'below' ? 'below' : 'above'
    if (rows.some((r) => sideOfX(r) === side) && annotations.some((a) => sideOfX(a) === side)) {
      throw new Error(`NumberLine rows and annotations cannot share the ${side} side`)
    }
  }
  for (const p of points) {
    if (p.labelSide !== undefined && p.labelSide !== 'above' && p.labelSide !== 'below') {
      throw new Error(`NumberLine point labelSide must be 'above' or 'below' — got ${JSON.stringify(p.labelSide)}`)
    }
    if (p.labelNudge !== undefined && !(Array.isArray(p.labelNudge) && p.labelNudge.length === 2 && p.labelNudge.every(Number.isFinite))) {
      throw new Error('NumberLine point labelNudge must be [dx, dy] in px')
    }
    if ((p.labelNudge || p.labelSide || p.leader) && !p.label) throw new Error('NumberLine point labelSide/labelNudge/leader need a label')
  }
  const step = stepped ? props.step : 1
  if (!stepped) {
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || max <= min) {
      throw new Error('NumberLine needs integer min < max')
    }
  } else {
    if (!Number.isFinite(step) || step <= 0) throw new Error(`NumberLine step must be a positive number — got ${step}`)
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) throw new Error('NumberLine needs finite min < max')
    const steps = (max - min) / step
    if (Math.abs(steps - Math.round(steps)) > 1e-9) {
      throw new Error(`NumberLine step ${step} does not divide ${min}..${max} into whole steps`)
    }
  }
  if (!Number.isSafeInteger(labelEvery) || labelEvery < 1) {
    throw new Error(`NumberLine labelEvery must be a positive integer — got ${labelEvery}`)
  }
  const END_TYPES = ['open', 'closed', 'paren', 'bracket']
  for (const iv of intervals) {
    // {} is the deliberate spelling of all real numbers, (−∞, ∞)
    const bounded = ['from', 'to'].filter((k) => iv[k] !== undefined)
    for (const key of bounded) {
      if (!Number.isFinite(iv[key])) throw new Error(`NumberLine interval ${key} must be a finite number`)
      if (iv[key] < min || iv[key] > max) throw new Error(`NumberLine interval ${key} ${iv[key]} falls outside ${min}..${max}`)
      const type = iv[`${key}Type`]
      if (type !== undefined && !END_TYPES.includes(type)) {
        throw new Error(`NumberLine interval ${key}Type must be 'open', 'closed', 'paren', or 'bracket'`)
      }
    }
    if (bounded.length === 2 && !(iv.to > iv.from)) {
      throw new Error('NumberLine interval needs from < to')
    }
  }
  const tickCount = stepCount(0, Math.round((max - min) / step), 1, 'NumberLine range')
  // as many decimals as the longest of min, max, step carries (1e-7 counts 7)
  const decimalsOf = (n) => {
    if (Number.isInteger(n)) return 0
    const [mantissa, exp = '0'] = String(n).split('e')
    return Math.max(0, (mantissa.split('.')[1] ?? '').length - Number(exp))
  }
  let decimals = Math.max(decimalsOf(min), decimalsOf(max), decimalsOf(step))
  if (props.labelDecimals !== undefined) {
    const d = props.labelDecimals
    if (!Number.isSafeInteger(d) || d < 0 || d > 8) throw new Error(`NumberLine labelDecimals must be an integer from 0 to 8 — got ${d}`)
    const count = Math.round((max - min) / step) + 1
    for (let index = 0; index < count; index += labelEvery) {
      const v = stepped ? min + index * step : min + index
      if (Math.abs(v - Number(v.toFixed(d))) > 1e-9) {
        throw new Error(`NumberLine labelDecimals ${d} cannot print the labelled value ${v} exactly — raise it or label fewer ticks`)
      }
    }
    decimals = d
  }
  const tickText = (v) => {
    if (!decimals) return mathMinus(String(Math.round(v)))
    const text = v.toFixed(decimals)
    return mathMinus(/^-0\.0+$/.test(text) ? text.slice(1) : text)
  }
  const X0 = 28, EXT = 12 // line overshoots ticks by EXT each side
  const u = LINE / (max - min)
  const X = (v) => X0 + (v - min) * u
  const hasTitle = title !== undefined
  const sideOf = (a) => a.side === 'below' ? 'below' : 'above'
  const above = annotations.filter((a) => sideOf(a) === 'above')
  const below = annotations.filter((a) => sideOf(a) === 'below')
  // annotations above the line push it down so they keep clear of the title
  // row; below ones only grow the box (fitViewBox covers every element)
  const ABOVE_ROOM = 34
  // sign-chart rows stack outward from the line, 20px each; the above rows
  // push the line down like annotations do, the below rows grow the box
  const ROW = 20
  const rowsAbove = rows.filter((r) => sideOf(r) === 'above')
  const rowsBelow = rows.filter((r) => sideOf(r) === 'below')
  // a path's lanes stack upward from PATH_BASE over the line, PATH_GAP apart;
  // they push the line down like the other above-side marks
  const PATH_BASE = 16, PATH_GAP = 18
  const pathLegs = path ? path.stops.length - 1 + (path.beyond ? 1 : 0) : 0
  const pathRoom = path ? PATH_BASE + (pathLegs - 1) * PATH_GAP : 0
  const yLine = (hasTitle ? 45 : 30) + (above.length ? ABOVE_ROOM : 0) + rowsAbove.length * ROW + pathRoom
  const H = (hasTitle ? 90 : 76) + (above.length ? ABOVE_ROOM : 0) + rowsAbove.length * ROW + pathRoom
    + (below.length ? 40 : 0) + (rowsBelow.length ? 40 + (rowsBelow.length - 1) * ROW : 0)
  const W = LINE + 56
  const L0 = X0 - EXT, L1 = X0 + LINE + EXT
  const els = []
  const add = (tag, attrs, text) => { els.push(text === undefined ? { tag, attrs } : { tag, attrs, text }) }
  const hollowDots = [] // open circles; the strokes are masked out of each hole

  // baseline + outward chevron arrows (drawn as paths — no marker/orient
  // pitfalls; apex sits OUTSIDE the line so the head points away from it)
  add('line', { x1: String(L0), y1: String(yLine), x2: String(L1), y2: String(yLine), stroke: 'currentColor', strokeWidth: '1.5' })
  add('path', { d: `M ${L0 + 8} ${yLine - 7} L ${L0} ${yLine} L ${L0 + 8} ${yLine + 7}`, fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' })
  add('path', { d: `M ${L1 - 8} ${yLine - 7} L ${L1} ${yLine} L ${L1 - 8} ${yLine + 7}`, fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' })

  // shaded ray from the marker toward one end
  if (marker && shade) {
    const from = X(marker.at)
    const to = shade === 'right' ? L1 : L0
    add('line', { x1: fmtN(from), y1: String(yLine), x2: String(to), y2: String(yLine), stroke: 'currentColor', strokeWidth: '3.5' })
  }

  // heavy stretches for compound sets; an unbounded end runs to the chevron.
  // An excluded end stops short of its hollow circle; the baseline, a tick,
  // and the shaded ray are masked out of the hole (`knockout.dots`), so the
  // circle is hollow in both themes with no background fill to paint over.
  // A paren or bracket end runs the stretch to the glyph, as `marker` does.
  const DOT_R = 5
  for (const iv of intervals) {
    const from = iv.from === undefined ? L0 : X(iv.from) + (iv.fromType === 'open' ? DOT_R : 0)
    const to = iv.to === undefined ? L1 : X(iv.to) - (iv.toType === 'open' ? DOT_R : 0)
    add('line', { x1: fmtN(from), y1: String(yLine), x2: fmtN(to), y2: String(yLine), stroke: 'currentColor', strokeWidth: '3.5' })
  }

  // Positions a hollow endpoint will sit on. Their ticks are skipped: a tick
  // showing through an unfilled circle reads as a crosshair, and painting the
  // circle with a background colour would break in one theme or the other.
  // A paren is hollow the same way: a tick through it reads as a cross.
  const hollowAt = []
  if (marker && (marker.type === 'open' || marker.type === 'paren')) hollowAt.push(marker.at)
  for (const iv of intervals) {
    for (const key of ['from', 'to']) {
      const type = iv[`${key}Type`]
      if (iv[key] !== undefined && (type === 'open' || type === 'paren')) hollowAt.push(iv[key])
    }
  }
  const isHollow = (v) => hollowAt.some((h) => Math.abs(h - v) < 1e-9)

  // ticks + labels; the unlabelled ticks between labels are minor and shorter
  for (let index = 0; index < tickCount; index++) {
    const v = stepped ? min + index * step : min + index
    const labelled = index % labelEvery === 0
    const half = labelled ? 6 : 4
    if (!isHollow(v)) {
      add('line', { x1: fmtN(X(v)), y1: String(yLine - half), x2: fmtN(X(v)), y2: String(yLine + half), stroke: 'currentColor', strokeWidth: '1.5' })
    }
    if (labelled) {
      add('text', { x: fmtN(X(v)), y: String(yLine + 25), textAnchor: 'middle', fontSize: '12', fill: 'currentColor' }, tickText(v))
    }
  }

  // boundary marker
  if (marker) {
    const mx = X(marker.at)
    if (marker.type === 'paren' || marker.type === 'bracket') {
      const glyph = marker.type === 'paren'
        ? (shade === 'left' ? ')' : '(')
        : (shade === 'left' ? ']' : '[')
      add('text', {
        x: fmtN(mx), y: String(yLine + 7), textAnchor: 'middle',
        fontSize: '22', fontWeight: '600', fill: 'currentColor',
      }, glyph)
    } else {
      add('circle', {
        cx: fmtN(mx), cy: String(yLine), r: '5',
        ...(marker.type === 'open'
          ? { fill: 'none', stroke: 'currentColor', strokeWidth: '1.8' }
          : { fill: 'currentColor' }),
      })
      if (marker.type === 'open') hollowDots.push(els[els.length - 1])
    }
  }

  // interval endpoint circles (or glyphs), drawn over the ticks they may land on
  for (const iv of intervals) {
    for (const key of ['from', 'to']) {
      if (iv[key] === undefined) continue // unbounded ends carry no mark
      const type = iv[`${key}Type`]
      if (type === 'paren' || type === 'bracket') {
        const glyph = type === 'paren' ? (key === 'from' ? '(' : ')') : (key === 'from' ? '[' : ']')
        add('text', {
          x: fmtN(X(iv[key])), y: String(yLine + 7), textAnchor: 'middle',
          fontSize: '22', fontWeight: '600', fill: 'currentColor',
        }, glyph)
        continue
      }
      const open = type === 'open'
      add('circle', {
        cx: fmtN(X(iv[key])), cy: String(yLine), r: String(DOT_R),
        ...(open
          ? { fill: 'none', stroke: 'currentColor', strokeWidth: '1.8' }
          : { fill: 'currentColor' }),
      })
      if (open) hollowDots.push(els[els.length - 1])
    }
  }

  // plain plotted points
  for (const p of points) {
    const px = X(p.at)
    add('circle', { cx: fmtN(px), cy: String(yLine), r: '4', fill: 'currentColor' })
    if (p.label) {
      const [dx, dy] = p.labelNudge || [0, 0]
      // below: under the tick digits (which end about yLine + 29)
      const ly = (p.labelSide === 'below' ? yLine + 42 : yLine - 12) + dy + 12 * fractionShift(p.label, p.labelSide === 'below' ? 1 : -1)
      const lx = px + dx
      add('text', { x: fmtN(lx), y: fmtN(ly), textAnchor: 'middle', fontSize: '12', fill: 'currentColor' }, mathMinus(p.label))
      if (p.leader) {
        // hairline from the dot's rim to just outside the label's box, so the
        // label reads as this dot's without the line crossing its glyphs
        const labelAbove = p.labelSide !== 'below'
        const fromY = labelAbove ? yLine - 5 : yLine + 5
        const toY = labelAbove ? ly + 5 : ly - 12
        add('line', { x1: fmtN(px), y1: String(fromY), x2: fmtN(lx), y2: fmtN(toY), stroke: 'currentColor', strokeWidth: '1' })
      }
    }
  }

  // annotations: prose-level marks above or below the line, positioned by value
  const AH = 8, AW = 2.8 // annotation arrowhead length and half-width (the 10 : 7 graph head, scaled)
  const head = (tip, dir) => {
    const bx = tip[0] - AH * dir[0], by = tip[1] - AH * dir[1]
    const tri = [tip, [bx - AW * dir[1], by + AW * dir[0]], [bx + AW * dir[1], by - AW * dir[0]]]
    add('polygon', { points: tri.map((q) => q.map((n) => +n.toFixed(1)).join(',')).join(' '), fill: 'currentColor' })
  }
  const label = (x, y, text) => {
    add('text', { x: fmtN(x), y: fmtN(y), textAnchor: 'middle', fontSize: '12', fill: 'currentColor' }, mathMinus(text))
  }
  for (const a of annotations) {
    const up = sideOf(a) === 'above'
    if (a.kind === 'arrow') {
      const y = up ? yLine - 20 : yLine + 44
      const x1 = X(a.from), x2 = X(a.to)
      const dir = x2 > x1 ? [1, 0] : [-1, 0]
      const arrows = a.arrows || 'end'
      const atStart = arrows === 'start' || arrows === 'both'
      const atEnd = arrows === 'end' || arrows === 'both'
      // the shaft stops short of each head so the round cap stays inside it
      const sx = atStart ? x1 + dir[0] * (AH - 1) : x1
      const ex = atEnd ? x2 - dir[0] * (AH - 1) : x2
      add('line', { x1: fmtN(sx), y1: String(y), x2: fmtN(ex), y2: String(y), stroke: 'currentColor', strokeWidth: '1.5' })
      if (atEnd) head([x2, y], dir)
      if (atStart) head([x1, y], [-dir[0], 0])
      if (a.label) label((x1 + x2) / 2, up ? y - 7 : y + 16, a.label)
    } else if (a.kind === 'arc') {
      const x1 = X(a.from), x2 = X(a.to)
      const base = up ? yLine - 10 : yLine + 36
      const rise = up ? -12 : 12
      const pts = []
      for (let i = 0; i <= 16; i++) {
        const t = i / 16
        pts.push([x1 + (x2 - x1) * t, base + rise * Math.sin(Math.PI * t)])
      }
      add('polyline', { points: pts.map((q) => q.map((n) => +n.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' })
      if (a.label) label((x1 + x2) / 2, up ? base + rise - 6 : base + rise + 15, a.label)
    } else if (a.kind === 'pointer') {
      const x = X(a.at)
      const tipY = up ? yLine - 9 : yLine + 33
      const tailY = up ? yLine - 26 : yLine + 50
      add('line', { x1: fmtN(x), y1: String(tailY), x2: fmtN(x), y2: fmtN(tipY + (up ? -(AH - 1) : AH - 1)), stroke: 'currentColor', strokeWidth: '1.5' })
      head([x, tipY], up ? [0, 1] : [0, -1])
      label(x, up ? tailY - 5 : tailY + 14, a.label)
    } else {
      label(X(a.at), up ? yLine - 16 : yLine + 46, a.label)
    }
  }

  // sign-chart rows (reading order, top to bottom) and their dividers
  const rowY = (r) => {
    const i = rowsAbove.indexOf(r)
    if (i >= 0) return yLine - 16 - (rowsAbove.length - 1 - i) * ROW
    return yLine + 46 + rowsBelow.indexOf(r) * ROW
  }
  if (dividers.length) {
    const top = rowsAbove.length ? rowY(rowsAbove[0]) - 12 : yLine - 14
    const bottom = rowsBelow.length ? rowY(rowsBelow[rowsBelow.length - 1]) + 5 : yLine + 32
    for (const d of dividers) {
      // the divider skips the line band (an interval glyph sits on it) and the
      // tick digits under it, so it never strikes a glyph or a digit
      const spans = [[top, yLine - 12]]
      if (bottom > yLine + 34) spans.push([yLine + 30, bottom])
      for (const [y1, y2] of spans) {
        add('line', {
          x1: fmtN(X(d.at)), y1: fmtN(y1), x2: fmtN(X(d.at)), y2: fmtN(y2),
          stroke: 'currentColor', strokeWidth: '1.2', ...(d.dashed === false ? {} : { strokeDasharray: '4 3' }),
        })
      }
    }
  }
  for (const r of rows) {
    const y = rowY(r)
    if (r.label) {
      add('text', { x: fmtN(L0 - 10), y: fmtN(y), textAnchor: 'end', fontSize: '12', fill: 'currentColor' }, mathMinus(r.label))
    }
    for (const g of r.signs) {
      add('text', { x: fmtN(X(g.at)), y: fmtN(y), textAnchor: 'middle', fontSize: '14', fill: 'currentColor' }, mathMinus(g.text))
    }
  }

  // a particle's path: legs in rising lanes, joined by rounded turn-arounds
  if (path) {
    const PATH_R = 6, PATH_DOT = 4, stroke = { stroke: 'currentColor', strokeWidth: '1.5' }
    const { stops } = path
    const laneY = (k) => yLine - PATH_BASE - k * PATH_GAP
    const xs = stops.map((s) => X(s.at))
    // leg k runs xs[k] → xs[k+1]; a `beyond` leg leaves the last stop the
    // opposite way and ends 12px past the line's chevron on that side
    const legs = []
    for (let k = 0; k + 1 < stops.length; k++) legs.push({ from: xs[k], to: xs[k + 1], dir: Math.sign(xs[k + 1] - xs[k]) })
    if (path.beyond) {
      const dir = -legs[legs.length - 1].dir
      legs.push({ from: xs[xs.length - 1], to: dir > 0 ? L1 + 12 : L0 - 12, dir, open: true })
    }
    legs.forEach((leg, k) => {
      const y = laneY(k)
      // a leg that leaves a turn starts at the turn's corner, one radius in;
      // a leg that ends at a turn stops one radius short of it
      const turnIn = k > 0, turnOut = k + 1 < legs.length
      const x1 = turnIn ? leg.from + leg.dir * PATH_R : leg.from
      const x2 = turnOut ? leg.to - leg.dir * PATH_R : leg.to
      const atTip = !turnOut // the last leg's head sits at its tip
      add('line', { x1: fmtN(x1), y1: fmtN(y), x2: fmtN(atTip ? x2 - leg.dir * (AH - 1) : x2), y2: fmtN(y), ...stroke })
      const mid = (x1 + x2) / 2
      // the middle head is centred on the leg's middle; the last leg, open or
      // closed, carries only its tip head (two heads read as a mistake)
      if (!atTip) head([mid + leg.dir * AH / 2, y], [leg.dir, 0])
      if (atTip) head([x2, y], [leg.dir, 0])
      if (turnOut) {
        // the turn: corner up, a short vertical on the stop's value, corner
        // back — exact SVG arcs (y-down: a rightward leg turns with sweep 0)
        const xt = leg.to, yNext = laneY(k + 1), sweep = leg.dir > 0 ? 0 : 1
        add('path', { d: `M ${fmtN(x2)} ${fmtN(y)} A ${PATH_R} ${PATH_R} 0 0 ${sweep} ${fmtN(xt)} ${fmtN(y - PATH_R)}`, fill: 'none', ...stroke })
        add('line', { x1: fmtN(xt), y1: fmtN(y - PATH_R), x2: fmtN(xt), y2: fmtN(yNext + PATH_R), ...stroke })
        add('path', { d: `M ${fmtN(xt)} ${fmtN(yNext + PATH_R)} A ${PATH_R} ${PATH_R} 0 0 ${sweep} ${fmtN(xt - leg.dir * PATH_R)} ${fmtN(yNext)}`, fill: 'none', ...stroke })
      }
    })
    // dots: the start, and the middle of every turn
    add('circle', { cx: fmtN(xs[0]), cy: fmtN(laneY(0)), r: String(PATH_DOT), fill: 'currentColor' })
    for (let k = 1; k < legs.length; k++) add('circle', { cx: fmtN(xs[k]), cy: fmtN((laneY(k - 1) + laneY(k)) / 2), r: String(PATH_DOT), fill: 'currentColor' })
    // labels, vertically centred where they stand beside a mark
    const CAP = 4.3 // half the cap height of a 12px label
    const side = (x, y, dir, text) => add('text', { x: fmtN(x + dir * 6), y: fmtN(y + CAP), textAnchor: dir > 0 ? 'start' : 'end', fontSize: '12', fill: 'currentColor' }, mathMinus(text))
    stops.forEach((s, i) => {
      if (!s.label) return
      if (i === 0) {
        // above the start dot, unless a higher leg passes over it
        const w = measureTextWidth(mathMinus(s.label), 12) / 2 + 2
        const covered = legs.slice(1, 2).some((leg) => Math.max(leg.from, leg.to) + PATH_R >= xs[0] - w && Math.min(leg.from, leg.to) - PATH_R <= xs[0] + w)
        if (!covered) add('text', { x: fmtN(xs[0]), y: fmtN(laneY(0) - 9), textAnchor: 'middle', fontSize: '12', fill: 'currentColor' }, mathMinus(s.label))
        else side(xs[0] - legs[0].dir * PATH_DOT, laneY(0), -legs[0].dir, s.label)
      } else if (i < legs.length) {
        // a turn: beside its dot, on the side the turn bulges toward
        side(xs[i] + legs[i - 1].dir * PATH_DOT, (laneY(i - 1) + laneY(i)) / 2, legs[i - 1].dir, s.label)
      } else {
        // the closed path's last stop: past the tip
        side(xs[i], laneY(i - 1), legs[i - 1].dir, s.label)
      }
    })
  }

  if (hasTitle) {
    const tx = marker ? X(marker.at) : X0 + LINE / 2
    add('text', { x: fmtN(tx), y: '16', textAnchor: 'middle', fontSize: '14', fill: 'currentColor' }, mathMinus(title))
  }

  drawLabelBars(els)
  const box = fitViewBox(els, W, H)
  return {
    viewBox: `${box.x} ${box.y} ${box.w} ${box.h}`,
    width: box.w, height: box.h,
    box,
    // a wider line keeps its width on the page instead of shrinking to 420
    maxWidth: props.maxWidth ?? Math.max(420, box.w + 20),
    ariaLabel: props.ariaLabel || 'A number line.',
    els,
    // the hollow circles no stroke shows through, or null — see figure-svg.mjs
    knockout: hollowDots.length ? { texts: [], dots: hollowDots } : null,
  }
}
const fmtN = (n) => String(+Number(n).toFixed(1))

/** How far a `light` curve's dropped vertices may lie from its printed path, in px. */
const LIGHT_TOLERANCE = 0.05
/** The px path `pts` without the vertices it can spare (Ramer–Douglas–Peucker):
    its ends stay, and every vertex left out lies within LIGHT_TOLERANCE of the
    chord that replaces it. A closed path's equal ends are one point to measure from. */
function thinned(pts) {
  if (pts.length < 3) return pts
  const keep = new Set([0, pts.length - 1]), spans = [[0, pts.length - 1]]
  while (spans.length) {
    const [i, j] = spans.pop()
    const [ax, ay] = pts[i], dx = pts[j][0] - ax, dy = pts[j][1] - ay, dd = dx * dx + dy * dy
    let worst = LIGHT_TOLERANCE, at = -1
    for (let k = i + 1; k < j; k++) {
      const ex = pts[k][0] - ax, ey = pts[k][1] - ay
      const s = dd ? Math.min(1, Math.max(0, (ex * dx + ey * dy) / dd)) : 0
      const d = Math.hypot(ex - s * dx, ey - s * dy)
      if (d > worst) { worst = d; at = k }
    }
    if (at > 0) { keep.add(at); spans.push([i, at], [at, j]) }
  }
  return pts.filter((_, k) => keep.has(k))
}

// ---------------------------------------------------------------------------
/**
 * buildFigure(props) — same contract as buildGraph, for plain geometric
 * figures (no axes/grid): triangles, rectangles, circles with radius and
 * diameter, height segments, right-angle marks. Math coordinates, y-up;
 * the viewBox auto-fits all geometry plus label room.
 *
 * Props:
 *   ariaLabel  REQUIRED
 *   unit       px per math unit (default 30)
 *   padding    px around the fitted geometry (default 30)
 *   polygons   [{ points: [[x,y]…],
 *                 fill?: true                 — translucent currentColor fill
 *                                (0.12, the shaded-region grammar; fills of
 *                                overlapping polygons read darker, which is
 *                                how a plane-intersection schematic shows
 *                                its overlap)
 *                 edgeLabels?:   [str|null…]  — edge i joins points i, i+1;
 *                                labels sit OUTSIDE on the edge normal
 *                 vertexLabels?: [str|null…]  — pushed away from centroid
 *                 dashedEdges?:  [i…],
 *                 rightAngles?:  [i…]         — square mark at vertex i }]
 *   segments   [{ from, to, dashed?, arrow?: true|'both',
 *                 label?, labelSide?: 'left'|'right',
 *                 gapTexts?: true — the drawn shaft skips every texts
 *                                entry's box, so a stroke may pass BEHIND
 *                                text (a Sarrus-mnemonic diagonal crossing
 *                                its matrix entries) without striking
 *                                through it }]
 *              labelSide is relative to the from→to direction (default left)
 *   rightAngles [{ at, dirs: [[dx,dy],[dx,dy]] }] standalone marks (e.g.
 *              where a height meets a base); dirs point INTO the corner
 *   circles    [{ at, r, dashed?, from?, to?,
 *                 radius?:   { angle?: deg (default 40), label? },
 *                 diameter?: { angle?: deg (default 0), label?, dashed? },
 *                 label?:    { text, angle?: deg (default -90) } — outside
 *                            label with a short leader line to the rim }]
 *              radius/diameter endpoints are COMPUTED from r — they always
 *              reach the rim exactly. from/to (degrees, counter-clockwise
 *              from +x) draw an exact SVG arc instead — an angle mark at a
 *              vertex (Precalculus 5.4's elevation/depression figure, October
 *              4, 2026, had faked one from eight chords).
 *   points     [{ at, r?, label? }]
 *   texts      [{ at, text, anchor?, dx?, dy? }]
 */
const FIGURE_KEYS = Object.freeze([
  'ariaLabel', 'kind', 'type', 'maxWidth', 'unit', 'padding', 'polygons', 'segments', 'circles', 'points', 'rightAngles', 'texts',
])
const FIGURE_ENTRY_KEYS = Object.freeze({
  polygons: ['points', 'fill', 'edgeLabels', 'vertexLabels', 'dashedEdges', 'rightAngles'],
  segments: ['from', 'to', 'dashed', 'arrow', 'label', 'labelSide', 'gapTexts'],
  circles: ['at', 'r', 'from', 'to', 'dashed', 'radius', 'diameter', 'label'],
  points: ['at', 'r', 'label'],
  rightAngles: ['at', 'dirs'],
  texts: ['at', 'text', 'dx', 'dy', 'anchor', 'italic', 'bold', 'knockout'], // knockout is refused below, with the reason
})
/** an unknown key throws, as on a graph (December 23, 2026) */
function assertFigureKeys(props) {
  assertKeys(props, FIGURE_KEYS, 'figure spec')
  assertEntryKeys(props, FIGURE_ENTRY_KEYS, { fontSize: " (a figure's texts are the figure's size; only a graph's take fontSize)", arrows: ' (a figure\'s segment takes "arrow": true or "both")' })
  if (Array.isArray(props.circles)) {
    props.circles.forEach((c, i) => {
      assertKeys(c?.radius, ['angle', 'label'], `circles[${i}].radius`)
      assertKeys(c?.diameter, ['angle', 'label', 'dashed'], `circles[${i}].diameter`)
      assertKeys(c?.label, ['angle', 'text'], `circles[${i}].label`)
    })
  }
}

export function buildFigure(props) {
  assertFigureKeys(props)
  const {
    unit: u = 30, padding = 36,
    polygons = [], segments = [], circles = [], points = [],
    rightAngles = [], texts = [],
  } = props
  const rad = (deg) => (deg * Math.PI) / 180

  // ---- fit: collect math-space extents (plus label room in px later)
  let mnX = Infinity, mxX = -Infinity, mnY = Infinity, mxY = -Infinity
  const eat = (x, y) => { mnX = Math.min(mnX, x); mxX = Math.max(mxX, x); mnY = Math.min(mnY, y); mxY = Math.max(mxY, y) }
  for (const p of polygons) for (const [x, y] of p.points) eat(x, y)
  for (const s of segments) { eat(...s.from); eat(...s.to) }
  for (const c of circles) {
    if (c.from !== undefined || c.to !== undefined) { // an arc fits its own sweep
      const a0 = c.from ?? 0, a1 = c.to ?? 360
      for (let i = 0; i <= 36; i++) {
        const a = rad(a0 + ((a1 - a0) * i) / 36)
        eat(c.at[0] + c.r * Math.cos(a), c.at[1] + c.r * Math.sin(a))
      }
    } else {
      eat(c.at[0] - c.r, c.at[1] - c.r); eat(c.at[0] + c.r, c.at[1] + c.r)
    }
    if (c.label) { // reserve radial room for the outside label + leader
      const a = rad(c.label.angle ?? -90)
      eat(c.at[0] + (c.r + 44 / u) * Math.cos(a), c.at[1] + (c.r + 44 / u) * Math.sin(a))
    }
  }
  for (const p of points) eat(...p.at)
  for (const t of texts) eat(...t.at)
  if (!Number.isFinite(mnX)) throw new Error('Figure has no geometry')

  const W = Math.round((mxX - mnX) * u + 2 * padding)
  const H = Math.round((mxY - mnY) * u + 2 * padding)
  const px = ([x, y]) => [padding + (x - mnX) * u, padding + (mxY - y) * u]

  // Same legibility floor as buildGraph: fonts scale up when the CSS
  // max-width would shrink the figure below MIN_EFFECTIVE_FONT on screen.
  const FS = fontFloor(W, props.maxWidth ?? Math.min(W + 10, 340))

  const els = []
  const add = (tag, attrs, text) => { els.push(text === undefined ? { tag, attrs } : { tag, attrs, text }) }
  const seg = (a, b, extra = {}) => add('line', {
    x1: fmtN(a[0]), y1: fmtN(a[1]), x2: fmtN(b[0]), y2: fmtN(b[1]),
    stroke: 'currentColor', strokeWidth: '1.5', ...extra,
  })
  const DASH = { strokeDasharray: '5 4' }

  /** text placed OFF an anchor px point in the px direction `dir` */
  function offsetText(anchorPx, dirPx, text, dist = 14) {
    const [dx, dy] = norm(dirPx)
    const pos = [anchorPx[0] + dist * dx, anchorPx[1] + dist * dy]
    const anchor = dx > 0.35 ? 'start' : dx < -0.35 ? 'end' : 'middle'
    const vAdj = dy > 0.35 ? 10 : dy < -0.35 ? -2 : 4
    add('text', {
      x: fmtN(pos[0]), y: fmtN(pos[1] + vAdj + FS * Math.abs(dy) * fractionShift(text, dy)), textAnchor: anchor,
      fontSize: String(FS), fill: 'currentColor',
    }, mathMinus(text))
  }

  function rightAngleMark(cornerPx, d1px, d2px, size = 10) {
    const a = norm(d1px), b = norm(d2px)
    const p1 = [cornerPx[0] + size * a[0], cornerPx[1] + size * a[1]]
    const p2 = [p1[0] + size * b[0], p1[1] + size * b[1]]
    const p3 = [cornerPx[0] + size * b[0], cornerPx[1] + size * b[1]]
    add('path', {
      d: `M ${fmtN(p1[0])} ${fmtN(p1[1])} L ${fmtN(p2[0])} ${fmtN(p2[1])} L ${fmtN(p3[0])} ${fmtN(p3[1])}`,
      fill: 'none', stroke: 'currentColor', strokeWidth: '1.2',
    })
  }

  // ---- polygon fills first, so every stroke stays on top of every fill
  for (const poly of polygons) {
    if (!poly.fill) continue
    add('polygon', {
      points: poly.points.map(px).map((q) => q.map(fmtN).join(',')).join(' '),
      fill: 'currentColor', opacity: '0.12', stroke: 'none',
    })
  }

  // ---- polygons
  for (const poly of polygons) {
    const pts = poly.points.map(px)
    const n = pts.length
    const cen = [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n]
    const dashedEdges = new Set(poly.dashedEdges || [])
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n]
      seg(a, b, dashedEdges.has(i) ? DASH : {})
      const label = poly.edgeLabels?.[i]
      if (label) {
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        let nrm = norm([-(b[1] - a[1]), b[0] - a[0]])
        // flip outward (away from centroid)
        if ((mid[0] - cen[0]) * nrm[0] + (mid[1] - cen[1]) * nrm[1] < 0) nrm = [-nrm[0], -nrm[1]]
        offsetText(mid, nrm, label, 12)
      }
    }
    poly.vertexLabels?.forEach((label, i) => {
      if (!label) return
      const v = pts[i]
      offsetText(v, sub(v, cen), label, 13)
    })
    for (const i of poly.rightAngles || []) {
      const v = pts[i]
      rightAngleMark(v, sub(pts[(i + 1) % n], v), sub(pts[(i - 1 + n) % n], v))
    }
  }

  /** filled arrowhead at px point `tip`, pointing along px direction `dir` */
  function arrowMark(tip, dir, size = 8, width = 2.8) {
    const [ax, ay] = norm(dir)
    const bx = tip[0] - size * ax, by = tip[1] - size * ay
    const pts = [
      tip,
      [bx - width * ay, by + width * ax],
      [bx + width * ay, by - width * ax],
    ].map((q) => q.map(fmtN).join(',')).join(' ')
    add('polygon', { points: pts, fill: 'currentColor' })
  }

  // A texts entry here is always the figure's size: `fontSize` is a graph's
  // key, and an error in a figure (December 23, 2026).
  const textSize = () => FS

  // px boxes of every texts entry, for gapTexts segments. The box mirrors
  // how the text element is anchored below: x from the anchor mode, the
  // baseline sitting ~0.8em above the descender line.
  const textBoxes = texts.map((t) => {
    const c = px(t.at)
    const size = textSize(t)
    const w = measureTextWidth(String(t.text), size, { bold: !!t.bold, italic: !!t.italic })
    const x0 = c[0] + (t.dx || 0) - (t.anchor === 'middle' ? w / 2 : t.anchor === 'end' ? w : 0)
    const yBase = c[1] + (t.dy || 0)
    const [up, down] = hasFraction(t.text) ? scriptReach(t.text, 0.8, 0.2) : [0.8, 0.2]
    return [x0, yBase - up * size, x0 + w, yBase + down * size]
  })

  // ---- standalone segments (heights, braces…, mapping arrows)
  for (const s of segments) {
    const a = px(s.from), b = px(s.to)
    // `arrow: true` points at `to`; `arrow: "both"` also points back at `from`.
    // Shorten the drawn shaft under each arrowhead so the stroke end cannot
    // poke past the apex.
    const dir = norm(sub(b, a))
    const headEnd = s.arrow ? [b[0] - 6 * dir[0], b[1] - 6 * dir[1]] : b
    const headStart = s.arrow === 'both' ? [a[0] + 6 * dir[0], a[1] + 6 * dir[1]] : a
    if (s.gapTexts) {
      const at = (t) => [headStart[0] + t * (headEnd[0] - headStart[0]), headStart[1] + t * (headEnd[1] - headStart[1])]
      for (const [t0, t1] of segmentRunsOutsideBoxes(headStart, headEnd, 2.5, textBoxes)) {
        seg(at(t0), at(t1), s.dashed ? DASH : {})
      }
    } else {
      seg(headStart, headEnd, s.dashed ? DASH : {})
    }
    if (s.arrow) {
      arrowMark(b, sub(b, a))
      if (s.arrow === 'both') arrowMark(a, sub(a, b))
    }
    if (s.label) {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const d = norm(sub(b, a))
      const left = [d[1], -d[0]] // px-space left of travel
      const nrm = s.labelSide === 'right' ? [-d[1], d[0]] : left
      offsetText(mid, nrm, s.label, 12)
    }
  }
  for (const m of rightAngles) {
    rightAngleMark(px(m.at), sub(px([m.at[0] + m.dirs[0][0], m.at[1] + m.dirs[0][1]]), px(m.at)),
      sub(px([m.at[0] + m.dirs[1][0], m.at[1] + m.dirs[1][1]]), px(m.at)))
  }

  // ---- circles (+ computed radius / diameter / outside label)
  for (const c of circles) {
    const ctr = px(c.at)
    if (c.from !== undefined || c.to !== undefined) {
      const a0 = c.from ?? 0, a1 = c.to ?? 360
      if (!Number.isFinite(a0) || !Number.isFinite(a1) || a1 === a0 || Math.abs(a1 - a0) > 360) {
        throw new Error('circle from/to must be distinct finite angles no more than 360 degrees apart')
      }
      const end = (deg) => px([c.at[0] + c.r * Math.cos(rad(deg)), c.at[1] + c.r * Math.sin(rad(deg))])
      const [x0, y0] = end(a0), [x1, y1] = end(a1)
      const sw = a1 > a0 ? 0 : 1, R = fmtN(c.r * u)
      // a full turn is two half arcs: an SVG arc whose ends coincide draws nothing
      const [xm, ym] = end((a0 + a1) / 2)
      // y is flipped in px space, so increasing math angle sweeps clockwise
      add('path', {
        d: Math.abs(a1 - a0) === 360
          ? `M ${fmtN(x0)} ${fmtN(y0)} A ${R} ${R} 0 0 ${sw} ${fmtN(xm)} ${fmtN(ym)} A ${R} ${R} 0 0 ${sw} ${fmtN(x1)} ${fmtN(y1)}`
          : `M ${fmtN(x0)} ${fmtN(y0)} A ${R} ${R} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${sw} ${fmtN(x1)} ${fmtN(y1)}`,
        fill: 'none', stroke: 'currentColor', strokeWidth: '1.5',
        ...(c.dashed ? DASH : {}),
      })
      continue
    }
    add('circle', {
      cx: fmtN(ctr[0]), cy: fmtN(ctr[1]), r: fmtN(c.r * u),
      fill: 'none', stroke: 'currentColor', strokeWidth: '1.5',
      ...(c.dashed ? DASH : {}),
    })
    const rim = (deg) => px([c.at[0] + c.r * Math.cos(rad(deg)), c.at[1] + c.r * Math.sin(rad(deg))])
    if (c.radius) {
      const deg = c.radius.angle ?? 40
      const end = rim(deg)
      seg(ctr, end)
      if (c.radius.label) {
        const mid = [(ctr[0] + end[0]) / 2, (ctr[1] + end[1]) / 2]
        const d = norm(sub(end, ctr))
        offsetText(mid, [d[1], -d[0]], c.radius.label, 11) // left of outward dir
      }
      add('circle', { cx: fmtN(ctr[0]), cy: fmtN(ctr[1]), r: '2.5', fill: 'currentColor' })
    }
    if (c.diameter) {
      const deg = c.diameter.angle ?? 0
      const a = rim(deg), b = rim(deg + 180)
      seg(a, b, { strokeWidth: '1', ...(c.diameter.dashed !== false ? { strokeDasharray: '4 3' } : {}) })
      if (c.diameter.label) {
        const d = norm(sub(a, b))
        offsetText(ctr, [-d[1], d[0]], c.diameter.label, 10) // below a horizontal diameter
      }
    }
    if (c.label) {
      const deg = c.label.angle ?? -90
      const dir = [Math.cos(rad(deg)), -Math.sin(rad(deg))] // px direction
      const from = [ctr[0] + (c.r * u + 3) * dir[0], ctr[1] + (c.r * u + 3) * dir[1]]
      const to = [ctr[0] + (c.r * u + 15) * dir[0], ctr[1] + (c.r * u + 15) * dir[1]]
      seg(from, to, { strokeWidth: '1' })
      offsetText(to, dir, c.label.text, 6)
    }
  }

  // ---- loose points and texts
  for (const p of points) {
    const c = px(p.at)
    add('circle', { cx: fmtN(c[0]), cy: fmtN(c[1]), r: String(p.r ?? 2.5), fill: 'currentColor' })
    if (p.label) offsetText(c, [0, -1], p.label, 12)
  }
  for (const t of texts) {
    if (t.knockout !== undefined) throw new Error('a texts entry takes knockout in a graph only')
    const c = px(t.at)
    add('text', {
      x: fmtN(c[0] + (t.dx || 0)), y: fmtN(c[1] + (t.dy || 0)),
      fontSize: String(textSize(t)), fill: 'currentColor',
      ...(t.anchor ? { textAnchor: t.anchor } : {}),
      ...(t.italic ? { fontStyle: 'italic' } : {}),
      ...(t.bold ? { fontWeight: 'bold' } : {}),
    }, mathMinus(t.text))
  }

  drawLabelBars(els)
  const box = fitViewBox(els, W, H)
  return {
    viewBox: `${box.x} ${box.y} ${box.w} ${box.h}`,
    width: box.w, height: box.h,
    box,
    maxWidth: props.maxWidth ?? Math.min(box.w + 10, 340),
    ariaLabel: props.ariaLabel || 'A geometric figure.',
    els,
  }
}

// ---------------------------------------------------------------------------
/** Serialize to a plain standalone SVG string (for QA rasterization). */
// The node tree and the attribute-name conversion are figure-svg.mjs's — the
// same ones `<ap-figure>` and `<graph-plot>` build their DOM from, so the
// standalone SVG and the page can never disagree about the tick-digit mask.
// (A lookup table here once passed an unmapped camelCase key straight
// through, serializing valid-looking but inert SVG.)
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * `color: null` omits the `style` attribute entirely, so the figure inherits
 * the page's text color and stays legible in dark mode. That is what content
 * needs; the default `#111` is for standalone QA rasterization, where nothing
 * supplies a color. `knockoutId` names the tick-digit mask: one figure per
 * standalone document needs no more, but a page embedding several of these
 * strings should give each its own.
 */
export function toSvgString(props, { color = '#111', builder = buildGraph, knockoutId = 'ap-knockout' } = {}) {
  const g = builder(props)
  const serialize = ({ tag, attrs, text, children }, indent) => {
    const a = Object.entries(attrs).map(([k, v]) => `${svgAttrName(k)}="${v}"`).join(' ')
    if (children) {
      const inner = `\n${indent}  `
      return `<${tag} ${a}>${children.map((c) => inner + serialize(c, `${indent}  `)).join('')}\n${indent}</${tag}>`
    }
    if (text === undefined) return `<${tag} ${a}/>`
    // a label's subscripts, superscripts, and bold runs are <tspan>s, set
    // without white space between them (label-markup.mjs)
    const spans = tag === 'text' ? labelSpans(text, attrs.fontSize, { italic: attrs.fontStyle === 'italic' }) : null
    const inside = spans
      ? spans.map((s) => (s.attrs ? `<tspan ${Object.entries(s.attrs).map(([k, v]) => `${svgAttrName(k)}="${v}"`).join(' ')}>${escXml(s.text)}</tspan>` : escXml(s.text))).join('')
      : escXml(text)
    return `<${tag} ${a}>${inside}</${tag}>`
  }
  const body = figureNodes(g, knockoutId).map((node) => serialize(node, '  ')).join('\n  ')
  const style = color === null ? '' : ` style="color:${color}"`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.viewBox}" width="${g.width}" height="${g.height}"${style} font-family="Helvetica, Arial, sans-serif">\n  ${body}\n</svg>`
}
