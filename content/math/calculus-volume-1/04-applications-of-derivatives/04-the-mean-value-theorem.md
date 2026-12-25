---
title: The Mean Value Theorem
description: >-
  Rolle’s theorem, the Mean Value Theorem and its meaning, and the three
  corollaries that follow from it — adapted from OpenStax Calculus Volume 1,
  Section 4.4.
source_section: "4.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning of Rolle’s theorem.
- Describe the significance of the Mean Value Theorem.
- State three important consequences of the Mean Value Theorem.
{{< /callout >}}

The **Mean Value Theorem** is one of the most important theorems in calculus. We look at some of its implications at the end of this section. First, let’s start with a special case of the Mean Value Theorem, called Rolle’s theorem.

## Rolle’s Theorem

Informally, **Rolle’s theorem** states that if the outputs of a differentiable function $f$ are equal at the endpoints of an interval, then there must be an interior point $c$ where $f'(c)=0.$ The figure below illustrates this theorem.

{{< apfigure kind="graph" >}}
{"xMin":-0.6,"xMax":5.3,"yMin":-0.6,"yMax":4.7,"unit":30,"grid":false,"tickLabels":false,"ariaLabel":"Panel (a): a downward-opening parabola drawn from x = a to x = b, at the same height at both ends, with its highest point above x = c, halfway between a and b. A dashed horizontal line touches the top of the curve, labeled f′(c) = 0; a second dashed horizontal line joins the two ends of the curve; a vertical line runs from c on the x-axis up to the top of the curve.","caption":"(a)","quadratics":[{"a":-2,"b":12,"c":-15,"from":2,"to":4,"arrows":false}],"segments":[{"from":[1.85,3],"to":[4.15,3],"dashed":true},{"from":[1.85,1],"to":[4.15,1],"dashed":true},{"from":[3,0],"to":[3,3]}],"xMarks":[{"at":2,"label":"a"},{"at":3,"label":"c"},{"at":4,"label":"b"}],"yMarks":[{"at":1},{"at":3}],"texts":[{"at":[3,3.45],"text":"f′(c) = 0","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-0.6,"xMax":5.3,"yMin":-0.6,"yMax":4.7,"unit":30,"grid":false,"tickLabels":false,"ariaLabel":"Panel (b): an upward-opening parabola drawn from x = a to x = b, at the same height at both ends, with its lowest point above x = c, halfway between a and b. A dashed horizontal line touches the bottom of the curve, labeled f′(c) = 0; a second dashed horizontal line joins the two ends of the curve; a vertical line runs from c on the x-axis up to the bottom of the curve.","caption":"(b)","quadratics":[{"a":2,"b":-12,"c":19,"from":2,"to":4,"arrows":false}],"segments":[{"from":[1.85,3],"to":[4.15,3],"dashed":true},{"from":[2.4,1],"to":[3.6,1],"dashed":true},{"from":[3,0],"to":[3,1]}],"xMarks":[{"at":2,"label":"a"},{"at":3,"label":"c"},{"at":4,"label":"b"}],"yMarks":[{"at":1},{"at":3}],"texts":[{"at":[3.2,0.55],"text":"f′(c) = 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-0.6,"xMax":6.3,"yMin":-0.6,"yMax":4.7,"unit":30,"grid":false,"tickLabels":false,"ariaLabel":"Panel (c): one period of a sine wave drawn from x = a to x = b, at the same height at both ends. It rises to a highest point above x = c₁ and falls to a lowest point above x = c₂. Dashed horizontal lines touch the top, labeled f′(c₁) = 0, and the bottom, labeled f′(c₂) = 0, and a third joins the two ends of the curve; vertical lines run from c₁ and c₂ on the x-axis up to the curve.","caption":"(c)","curves":[{"kind":"sine","a":1.5,"b":1.570796,"h":1,"k":2.5,"from":1,"to":5,"arrows":false}],"segments":[{"from":[1.4,4],"to":[2.8,4],"dashed":true},{"from":[1.15,2.5],"to":[4.85,2.5],"dashed":true},{"from":[3.2,1],"to":[4.6,1],"dashed":true},{"from":[2,0],"to":[2,4]},{"from":[4,0],"to":[4,1]}],"xMarks":[{"at":1,"label":"a"},{"at":2,"label":"c₁"},{"at":4,"label":"c₂"},{"at":5,"label":"b"}],"yMarks":[{"at":1},{"at":2.5},{"at":4}],"texts":[{"at":[2,4.45],"text":"f′(c₁) = 0","italic":true},{"at":[4.75,0.95],"text":"f′(c₂) = 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*If a differentiable function $f$ satisfies $f(a)=f(b),$ then its derivative must be zero at some point(s) between $a$ and $b.$*

{{< callout type="info" >}}
**Rolle’s Theorem**

Let $f$ be a continuous function over the closed interval $[a,b]$ and differentiable over the open interval $(a,b)$ such that $f(a)=f(b).$ There then exists at least one $c\in(a,b)$ such that $f'(c)=0.$
{{< /callout >}}

**Proof**

Let $k=f(a)=f(b).$ We consider three cases:

1. $f(x)=k$ for all $x\in(a,b).$
2. There exists $x\in(a,b)$ such that $f(x)>k.$
3. There exists $x\in(a,b)$ such that $f(x)<k.$

Case 1: If $f(x)=k$ for all $x\in(a,b),$ then $f'(x)=0$ for all $x\in(a,b).$

Case 2: Since $f$ is a continuous function over the closed, bounded interval $[a,b],$ by the extreme value theorem, it has an absolute maximum. Also, since there is a point $x\in(a,b)$ such that $f(x)>k,$ the absolute maximum is greater than $k.$ Therefore, the absolute maximum does not occur at either endpoint. As a result, the absolute maximum must occur at an interior point $c\in(a,b).$ Because $f$ has a maximum at an interior point $c,$ and $f$ is differentiable at $c,$ by Fermat’s theorem, $f'(c)=0.$

Case 3: The case when there exists a point $x\in(a,b)$ such that $f(x)<k$ is analogous to case 2, with maximum replaced by minimum.

□

An important point about Rolle’s theorem is that the differentiability of the function $f$ is critical. If $f$ is not differentiable, even at a single point, the result may not hold. For example, the function $f(x)=|x|-1$ is continuous over $[-1,1]$ and $f(-1)=0=f(1),$ but $f'(c)\ne0$ for any $c\in(-1,1)$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = |x| − 1 from x = −1 to x = 1: a V shape with dots at (−1, 0) and (1, 0) on the x-axis and its corner at (0, −1). Beneath it: no c such that f′(c) = 0.","xMin":-1.8,"xMax":1.8,"yMin":-1.2,"yMax":1.6,"unit":60,"grid":false,"tickLabels":"x","xTickStep":1,"polylines":[{"through":[[-1,0],[0,-1],[1,0]]}],"points":[{"at":[-1,0]},{"at":[1,0]}],"texts":[{"at":[0.15,0.75],"text":"f(x) = |x| − 1","italic":true,"anchor":"start"},{"at":[0,-1.62],"text":"No \\mathit{c} such that \\mathit{f}′(\\mathit{c}) = 0"}]}
{{< /apfigure >}}

*Since $f(x)=|x|-1$ is not differentiable at $x=0,$ the conditions of Rolle’s theorem are not satisfied. In fact, the conclusion does not hold here; there is no $c\in(-1,1)$ such that $f'(c)=0.$*

Let’s now consider functions that satisfy the conditions of Rolle’s theorem and calculate explicitly the points $c$ where $f'(c)=0.$

### Example: Using Rolle’s Theorem

For each of the following functions, verify that the function satisfies the criteria stated in Rolle’s theorem and find all values $c$ in the given interval where $f'(c)=0.$

a. $f(x)=x^2+2x$ over $[-2,0]$

b. $f(x)=x^3-4x$ over $[-2,2]$

**Solution**

a. Since $f$ is a polynomial, it is continuous and differentiable everywhere. In addition, $f(-2)=0=f(0).$ Therefore, $f$ satisfies the criteria of Rolle’s theorem. We conclude that there exists at least one value $c\in(-2,0)$ such that $f'(c)=0.$ Since $f'(x)=2x+2=2(x+1),$ we see that $f'(c)=2(c+1)=0$ implies $c=-1$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x² + 2x from x = −2 to x = 0: a parabola opening upward with dots at (−2, 0) and (0, 0) and its lowest point at (−1, −1). A dashed horizontal line at y = −1 touches the parabola at its lowest point.","xMin":-2.7,"xMax":1.8,"yMin":-1.9,"yMax":2.3,"unit":50,"grid":false,"tickLabels":true,"tickStep":1,"xTickSides":[{"at":-2,"side":"sw"}],"quadratics":[{"a":1,"b":2,"c":0,"from":-2,"to":0,"arrows":false}],"points":[{"at":[-2,0]},{"at":[0,0]}],"segments":[{"from":[-2.5,-1],"to":[1.5,-1],"dashed":true}],"texts":[{"at":[-0.5,1.0],"text":"f(x) = x² + 2x","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*This function is continuous and differentiable over $[-2,0];$ $f'(c)=0$ when $c=-1.$*

b. As in part a, $f$ is a polynomial and therefore is continuous and differentiable everywhere. Also, $f(-2)=0=f(2).$ That said, $f$ satisfies the criteria of Rolle’s theorem. Differentiating, we find that $f'(x)=3x^2-4.$ Therefore, $f'(c)=0$ when $x=\pm\tfrac{2}{\sqrt3}.$ Both points are in the interval $[-2,2],$ and, therefore, both points satisfy the conclusion of Rolle’s theorem as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 4x from x = −2 to x = 2. It rises from (−2, 0) to a high point of about 3.08 near x = −1.15, falls through the origin to a low point of about −3.08 near x = 1.15, and rises to (2, 0). Dashed horizontal lines touch the curve at its high point and at its low point.","xMin":-2.7,"xMax":2.8,"yMin":-3.8,"yMax":3.9,"unit":48,"grid":false,"tickLabels":true,"tickStep":1,"cubics":[{"a":1,"b":0,"c":-4,"d":0,"from":-2,"to":2,"arrows":false}],"segments":[{"from":[-2.5,3.0792],"to":[2.5,3.0792],"dashed":true},{"from":[-2.5,-3.0792],"to":[2.5,-3.0792],"dashed":true}],"texts":[{"at":[-0.2,3.5],"text":"f(x) = x³ − 4x","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*For this polynomial over $[-2,2],$ $f'(c)=0$ at $x=\pm2/\sqrt3.$*

{{< fillin
  question="Verify that the function $f(x)=2x^2-8x+6$ defined over the interval $[1,3]$ satisfies the conditions of Rolle’s theorem. Find all points $c$ guaranteed by Rolle’s theorem. Enter every value of $c,$ separated by commas."
  answer="2"
  answerForm="decimal"
  answerDisplay="$c=2$"
  hint="Find all values $c,$ where $f'(c)=0.$"
>}}

## The Mean Value Theorem and Its Meaning

Rolle’s theorem is a special case of the Mean Value Theorem. In Rolle’s theorem, we consider differentiable functions $f$ defined on a closed interval $[a,b]$ with $f(a)=f(b).$ The Mean Value Theorem generalizes Rolle’s theorem by considering functions that do not necessarily have equal values at the endpoints. Consequently, we can view the Mean Value Theorem as a slanted version of Rolle’s theorem (see the figure below). The Mean Value Theorem states that if $f$ is continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b),$ then there exists a point $c\in(a,b)$ such that the tangent line to the graph of $f$ at $c$ is parallel to the secant line connecting $(a,f(a))$ and $(b,f(b)).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = f(x) from the point (a, f(a)) to the point (b, f(b)), with f(b) higher than f(a). The curve dips slightly, rises steeply to a high point, and falls a little to (b, f(b)). A dashed secant line joins the two endpoints, with slope (f(b) − f(a))/(b − a); a horizontal segment from (a, f(a)) and a vertical segment up to (b, f(b)) complete a right triangle under it. Dashed tangent lines at x = c₁ and x = c₂, parallel to the secant line, have slopes f′(c₁) and f′(c₂).","xMin":-0.5,"xMax":6.6,"yMin":-0.6,"yMax":4.4,"unit":40,"grid":false,"tickLabels":false,"polylines":[{"through":[[1.0,1.0],[1.0333,0.9939],[1.0667,0.9876],[1.1,0.9811],[1.1333,0.9743],[1.1667,0.9674],[1.2,0.9602],[1.2333,0.9529],[1.2667,0.9454],[1.3,0.9378],[1.3333,0.9301],[1.3667,0.9223],[1.4,0.9144],[1.4333,0.9064],[1.4667,0.8984],[1.5,0.8905],[1.5333,0.8825],[1.5667,0.8746],[1.6,0.8668],[1.6333,0.859],[1.6667,0.8515],[1.7,0.8441],[1.7333,0.837],[1.7667,0.8301],[1.8,0.8235],[1.8333,0.8173],[1.8667,0.8115],[1.9,0.8062],[1.9333,0.8014],[1.9667,0.7972],[2.0,0.7935],[2.0333,0.7906],[2.0667,0.7885],[2.1,0.7871],[2.1333,0.7867],[2.1667,0.7872],[2.2,0.7888],[2.2333,0.7915],[2.2667,0.7954],[2.3,0.8005],[2.3333,0.807],[2.3667,0.8149],[2.4,0.8244],[2.4333,0.8354],[2.4667,0.848],[2.5,0.8625],[2.5333,0.8787],[2.5667,0.8968],[2.6,0.9168],[2.6333,0.9388],[2.6667,0.9628],[2.7,0.9889],[2.7333,1.0172],[2.7667,1.0475],[2.8,1.0799],[2.8333,1.1145],[2.8667,1.1512],[2.9,1.1899],[2.9333,1.2306],[2.9667,1.2733],[3.0,1.3178],[3.0333,1.364],[3.0667,1.4118],[3.1,1.4612],[3.1333,1.5118],[3.1667,1.5636],[3.2,1.6163],[3.2333,1.6698],[3.2667,1.7239],[3.3,1.7783],[3.3333,1.8328],[3.3667,1.8871],[3.4,1.9411],[3.4333,1.9944],[3.4667,2.0469],[3.5,2.0984],[3.5333,2.1485],[3.5667,2.1971],[3.6,2.2441],[3.6333,2.2891],[3.6667,2.332],[3.7,2.3727],[3.7333,2.411],[3.7667,2.4468],[3.8,2.48],[3.8333,2.5104],[3.8667,2.5381],[3.9,2.563],[3.9333,2.5849],[3.9667,2.604],[4.0,2.6201],[4.0333,2.6334],[4.0667,2.6437],[4.1,2.6512],[4.1333,2.6558],[4.1667,2.6576],[4.2,2.6567],[4.2333,2.6531],[4.2667,2.6469],[4.3,2.6382],[4.3333,2.627],[4.3667,2.6134],[4.4,2.5974],[4.4333,2.5793],[4.4667,2.559],[4.5,2.5366],[4.5333,2.5122],[4.5667,2.4858],[4.6,2.4577],[4.6333,2.4277],[4.6667,2.396],[4.7,2.3628],[4.7333,2.3279],[4.7667,2.2916],[4.8,2.2538],[4.8333,2.2146],[4.8667,2.1741],[4.9,2.1324],[4.9333,2.0894],[4.9667,2.0453],[5.0,2.0]]}],"segments":[{"from":[1,1],"to":[5,2],"dashed":true},{"from":[1.5593,0.613],"to":[3.3593,1.063],"dashed":true},{"from":[2.9731,2.3704],"to":[4.9731,2.8704],"dashed":true},{"from":[1,1],"to":[5,1]},{"from":[5,1],"to":[5,2]},{"from":[-0.1,3.0],"to":[3.3,1.655],"arrows":"end"},{"from":[4.5,3.75],"to":[4.1231,2.7954],"arrows":"end"},{"from":[3.2,-0.75],"to":[2.4093,0.663],"arrows":"end"}],"xMarks":[{"at":1,"label":"a"},{"at":2.3593,"label":"c₁"},{"at":4.0731,"label":"c₂"},{"at":5,"label":"b"}],"yMarks":[{"at":1,"label":"f(a)"},{"at":2,"label":"f(b)"}],"texts":[{"at":[-0.3,3.95],"text":"Slope of","anchor":"end"},{"at":[-0.3,3.55],"text":"secant line is","anchor":"end"},{"at":[-0.3,3.1],"text":"(f(b) − f(a))/(b − a)","italic":true,"anchor":"end"},{"at":[4.5,3.95],"text":"Slope of tangent line is \\mathit{f}′(\\mathit{c}₂)"},{"at":[3.2,-1.05],"text":"Slope of tangent line is \\mathit{f}′(\\mathit{c}₁)"},{"at":[5.3,2.45],"text":"y = f(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The Mean Value Theorem says that for a function that meets its conditions, at some point the tangent line has the same slope as the secant line between the ends. For this function, there are two values $c_1$ and $c_2$ such that the tangent line to $f$ at $c_1$ and $c_2$ has the same slope as the secant line.*

*Source note:* the source art sets its mark for $c_1$ near the lowest point of the curve, where the tangent line is not parallel to the secant line; $c_1$ is marked here where the tangent line is parallel to the secant line.

{{< callout type="info" >}}
**Mean Value Theorem**

Let $f$ be continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b).$ Then, there exists at least one point $c\in(a,b)$ such that

$$f'(c)=\tfrac{f(b)-f(a)}{b-a}.$$
{{< /callout >}}

**Proof**

The proof follows from Rolle’s theorem by introducing an appropriate function that satisfies the criteria of Rolle’s theorem. Consider the line connecting $(a,f(a))$ and $(b,f(b)).$ Since the slope of that line is

$$\tfrac{f(b)-f(a)}{b-a}$$

and the line passes through the point $(a,f(a)),$ the equation of that line can be written as

$$y=\tfrac{f(b)-f(a)}{b-a}(x-a)+f(a).$$

Let $g(x)$ denote the vertical difference between the point $(x,f(x))$ and the point $(x,y)$ on that line. Therefore,

$$g(x)=f(x)-\left[\tfrac{f(b)-f(a)}{b-a}(x-a)+f(a)\right].$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = f(x) from the point (a, f(a)) to the point (b, f(b)), with f(b) higher than f(a). The curve dips slightly, rises steeply to a high point, and falls a little to (b, f(b)). A dashed secant line joins the two endpoints; an arrow from the label y = ((f(b) − f(a))/(b − a))(x − a) + f(a) points to it. A two-headed vertical arrow labeled g(x) spans the gap between the secant line and the curve near the curve's high point.","xMin":-0.5,"xMax":6.6,"yMin":-0.6,"yMax":4.4,"unit":40,"grid":false,"tickLabels":false,"polylines":[{"through":[[1.0,1.0],[1.0333,0.9939],[1.0667,0.9876],[1.1,0.9811],[1.1333,0.9743],[1.1667,0.9674],[1.2,0.9602],[1.2333,0.9529],[1.2667,0.9454],[1.3,0.9378],[1.3333,0.9301],[1.3667,0.9223],[1.4,0.9144],[1.4333,0.9064],[1.4667,0.8984],[1.5,0.8905],[1.5333,0.8825],[1.5667,0.8746],[1.6,0.8668],[1.6333,0.859],[1.6667,0.8515],[1.7,0.8441],[1.7333,0.837],[1.7667,0.8301],[1.8,0.8235],[1.8333,0.8173],[1.8667,0.8115],[1.9,0.8062],[1.9333,0.8014],[1.9667,0.7972],[2.0,0.7935],[2.0333,0.7906],[2.0667,0.7885],[2.1,0.7871],[2.1333,0.7867],[2.1667,0.7872],[2.2,0.7888],[2.2333,0.7915],[2.2667,0.7954],[2.3,0.8005],[2.3333,0.807],[2.3667,0.8149],[2.4,0.8244],[2.4333,0.8354],[2.4667,0.848],[2.5,0.8625],[2.5333,0.8787],[2.5667,0.8968],[2.6,0.9168],[2.6333,0.9388],[2.6667,0.9628],[2.7,0.9889],[2.7333,1.0172],[2.7667,1.0475],[2.8,1.0799],[2.8333,1.1145],[2.8667,1.1512],[2.9,1.1899],[2.9333,1.2306],[2.9667,1.2733],[3.0,1.3178],[3.0333,1.364],[3.0667,1.4118],[3.1,1.4612],[3.1333,1.5118],[3.1667,1.5636],[3.2,1.6163],[3.2333,1.6698],[3.2667,1.7239],[3.3,1.7783],[3.3333,1.8328],[3.3667,1.8871],[3.4,1.9411],[3.4333,1.9944],[3.4667,2.0469],[3.5,2.0984],[3.5333,2.1485],[3.5667,2.1971],[3.6,2.2441],[3.6333,2.2891],[3.6667,2.332],[3.7,2.3727],[3.7333,2.411],[3.7667,2.4468],[3.8,2.48],[3.8333,2.5104],[3.8667,2.5381],[3.9,2.563],[3.9333,2.5849],[3.9667,2.604],[4.0,2.6201],[4.0333,2.6334],[4.0667,2.6437],[4.1,2.6512],[4.1333,2.6558],[4.1667,2.6576],[4.2,2.6567],[4.2333,2.6531],[4.2667,2.6469],[4.3,2.6382],[4.3333,2.627],[4.3667,2.6134],[4.4,2.5974],[4.4333,2.5793],[4.4667,2.559],[4.5,2.5366],[4.5333,2.5122],[4.5667,2.4858],[4.6,2.4577],[4.6333,2.4277],[4.6667,2.396],[4.7,2.3628],[4.7333,2.3279],[4.7667,2.2916],[4.8,2.2538],[4.8333,2.2146],[4.8667,2.1741],[4.9,2.1324],[4.9333,2.0894],[4.9667,2.0453],[5.0,2.0]]}],"segments":[{"from":[1,1],"to":[5,2],"dashed":true},{"from":[2.25,3.45],"to":[2.25,1.3925],"arrows":"end"},{"from":[4.15,1.8275],"to":[4.15,2.617],"arrows":true}],"xMarks":[{"at":1,"label":"a"},{"at":5,"label":"b"}],"yMarks":[{"at":1,"label":"f(a)"},{"at":2,"label":"f(b)"}],"texts":[{"at":[0.6,3.75],"text":"y = ((f(b) − f(a))/(b − a))(x − a) + f(a)","italic":true,"anchor":"start"},{"at":[4.15,1.45],"text":"g(x)","italic":true},{"at":[5.55,2.45],"text":"y = f(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The value $g(x)$ is the vertical difference between the point $(x,f(x))$ and the point $(x,y)$ on the secant line connecting $(a,f(a))$ and $(b,f(b)).$*

Since the graph of $f$ intersects the secant line when $x=a$ and $x=b,$ we see that $g(a)=0=g(b).$ Since $f$ is a differentiable function over $(a,b),$ $g$ is also a differentiable function over $(a,b).$ Furthermore, since $f$ is continuous over $[a,b],$ $g$ is also continuous over $[a,b].$ Therefore, $g$ satisfies the criteria of Rolle’s theorem. Consequently, there exists a point $c\in(a,b)$ such that $g'(c)=0.$ Since

$$g'(x)=f'(x)-\tfrac{f(b)-f(a)}{b-a},$$

we see that

$$g'(c)=f'(c)-\tfrac{f(b)-f(a)}{b-a}.$$

Since $g'(c)=0,$ we conclude that

$$f'(c)=\tfrac{f(b)-f(a)}{b-a}.$$

□

### Example: Verifying that the Mean Value Theorem Applies

For $f(x)=\sqrt{x}$ over the interval $[0,9],$ show that $f$ satisfies the hypothesis of the Mean Value Theorem, and therefore there exists at least one value $c\in(0,9)$ such that $f'(c)$ is equal to the slope of the line connecting $(0,f(0))$ and $(9,f(9)).$ Find these values $c$ guaranteed by the Mean Value Theorem.

**Solution**

We know that $f(x)=\sqrt{x}$ is continuous over $[0,9]$ and differentiable over $(0,9).$ Therefore, $f$ satisfies the hypotheses of the Mean Value Theorem, and there must exist at least one value $c\in(0,9)$ such that $f'(c)$ is equal to the slope of the line connecting $(0,f(0))$ and $(9,f(9))$ (see the figure below). To determine which value(s) of $c$ are guaranteed, first calculate the derivative of $f.$ The derivative $f'(x)=\tfrac{1}{(2\sqrt{x})}.$ The slope of the line connecting $(0,f(0))$ and $(9,f(9))$ is given by

$$\tfrac{f(9)-f(0)}{9-0}=\tfrac{\sqrt9-\sqrt0}{9-0}=\tfrac{3}{9}=\tfrac{1}{3}.$$

We want to find $c$ such that $f'(c)=\tfrac{1}{3}.$ That is, we want to find $c$ such that

$$\tfrac{1}{2\sqrt{c}}=\tfrac{1}{3}.$$

Solving this equation for $c,$ we obtain $c=\tfrac{9}{4}.$ At this point, the slope of the tangent line equals the slope of the line joining the endpoints.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √x from the origin to just past x = 10, rising and flattening. A dashed secant line joins (0, 0) to (9, 3). A dashed tangent line touches the curve at the marked point (9/4, 3/2) and runs parallel to the secant line.","xMin":-0.8,"xMax":10.4,"yMin":-2.2,"yMax":3.6,"unit":40,"grid":false,"tickLabels":true,"tickStep":1,"curves":[{"kind":"sqrt","from":0,"to":10.3,"arrows":false}],"segments":[{"from":[0,0],"to":[9,3],"dashed":true},{"from":[-0.45,0.6],"to":[4.5,2.25],"dashed":true}],"points":[{"at":[2.25,1.5],"label":"(9/4, 3/2)","labelSide":"nw"}],"texts":[{"at":[9.1,2.45],"text":"(9, 3)","anchor":"start"},{"at":[9.4,3.4],"text":"f(x) = √x","italic":true}]}
{{< /apfigure >}}

*The slope of the tangent line at $c=9/4$ is the same as the slope of the line segment connecting $(0,0)$ and $(9,3).$*

One application that helps illustrate the Mean Value Theorem involves velocity. For example, suppose we drive a car for 1 h down a straight road with an average velocity of 45 mph. Let $s(t)$ and $v(t)$ denote the position and velocity of the car, respectively, for $0\le t\le1$ h. Assuming that the position function $s(t)$ is differentiable, we can apply the Mean Value Theorem to conclude that, at some time $c\in(0,1),$ the speed of the car was exactly

$$v(c)=s'(c)=\tfrac{s(1)-s(0)}{1-0}=45\text{ mph}.$$

### Example: Mean Value Theorem and Velocity

If a rock is dropped from a height of 100 ft, its position $t$ seconds after it is dropped until it hits the ground is given by the function $s(t)=-16t^2+100.$

a. Determine how long it takes before the rock hits the ground.

b. Find the average velocity $v_{\text{avg}}$ of the rock from when it is released to when it hits the ground.

c. Find the time $t$ guaranteed by the Mean Value Theorem when the instantaneous velocity of the rock is $v_{\text{avg}}.$

**Solution**

a. When the rock hits the ground, its position is $s(t)=0.$ Solving the equation $-16t^2+100=0$ for $t,$ we find that $t=\pm\tfrac{5}{2}\text{ sec}.$ Since we are only considering $t\ge0,$ the rock will hit the ground $\tfrac{5}{2}$ sec after it is dropped.

b. The average velocity is given by

$$v_{\text{avg}}=\tfrac{s(5/2)-s(0)}{5/2-0}=\tfrac{0-100}{5/2}=-40\text{ ft/sec}.$$

c. The instantaneous velocity is given by the derivative of the position function. Therefore, we need to find a time $t$ such that $v(t)=s'(t)=v_{\text{avg}}=-40\text{ ft/sec}.$ Since $s(t)$ is continuous over the interval $[0,5/2]$ and differentiable over the interval $(0,5/2),$ by the Mean Value Theorem, there is guaranteed to be a point $c\in(0,5/2)$ such that

$$s'(c)=\tfrac{s(5/2)-s(0)}{5/2-0}=-40.$$

Taking the derivative of the position function $s(t),$ we find that $s'(t)=-32t.$ Therefore, the equation reduces to $s'(c)=-32c=-40.$ Solving this equation for $c,$ we have $c=\tfrac{5}{4}.$ Therefore, $\tfrac{5}{4}$ sec after the rock is dropped, the instantaneous velocity equals the average velocity of the rock during its free fall: $-40$ ft/sec.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of s(t) = −16t² + 100 for t from 0 to 5/2, falling from (0, 100) to (5/2, 0). A dashed secant line joins (0, 100) to (5/2, 0). A dashed tangent line, parallel to it, touches the curve at t = 5/4, where a dashed vertical line drops from the curve to the t-axis.","xMin":-0.8,"xMax":5.3,"yMin":-25,"yMax":108,"xUnit":55,"yUnit":1.35,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":20,"xLabel":"t","yLabel":"s","quadratics":[{"a":-16,"b":0,"c":100,"from":0,"to":2.5,"arrows":false}],"segments":[{"from":[0,100],"to":[2.5,0],"dashed":true},{"from":[0.625,100],"to":[3.125,0],"dashed":true},{"from":[1.25,0],"to":[1.25,75],"dashed":true}],"xMarks":[{"at":1},{"at":1.25,"label":"5/4","italic":false},{"at":2,"label":"2","italic":false},{"at":2.5,"label":"5/2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"texts":[{"at":[3.35,40],"text":"s(t) = −16t² + 100","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*At time $t=5/4$ sec, the velocity of the rock is equal to its average velocity from the time it is dropped until it hits the ground.*

{{< fillin
  question="Suppose a ball is dropped from a height of 200 ft. Its position at time $t$ is $s(t)=-16t^2+200.$ Find the time $t$ when the instantaneous velocity of the ball equals its average velocity. Enter the exact time in seconds, with a rational denominator."
  answer="\frac{5\sqrt{2}}{4}"
  answerForm="simplified-radical"
  answerDisplay="$t=\tfrac{5\sqrt2}{4}=\tfrac{5}{2\sqrt2}$ sec"
  hint="First, determine how long it takes for the ball to hit the ground. Then, find the average velocity of the ball from the time it is dropped until it hits the ground."
>}}

## Corollaries of the Mean Value Theorem

Let’s now look at three corollaries of the Mean Value Theorem. These results have important consequences, which we use in upcoming sections.

At this point, we know the derivative of any constant function is zero. The Mean Value Theorem allows us to conclude that the converse is also true. In particular, if $f'(x)=0$ for all $x$ in some interval $I,$ then $f(x)$ is constant over that interval. This result may seem intuitively obvious, but it has important implications that are not obvious, and we discuss them shortly.

{{< callout type="info" >}}
**Corollary 1: Functions with a Derivative of Zero**

Let $f$ be differentiable over an interval $I.$ If $f'(x)=0$ for all $x\in I,$ then $f(x)=$ constant for all $x\in I.$
{{< /callout >}}

**Proof**

Since $f$ is differentiable over $I,$ $f$ must be continuous over $I.$ Suppose $f(x)$ is not constant for all $x$ in $I.$ Then there exist $a,b\in I,$ where $a\ne b$ and $f(a)\ne f(b).$ Choose the notation so that $a<b.$ Therefore,

$$\tfrac{f(b)-f(a)}{b-a}\ne0.$$

Since $f$ is a differentiable function, by the Mean Value Theorem, there exists $c\in(a,b)$ such that

$$f'(c)=\tfrac{f(b)-f(a)}{b-a}.$$

Therefore, there exists $c\in I$ such that $f'(c)\ne0,$ which contradicts the assumption that $f'(x)=0$ for all $x\in I.$

□

From Corollary 1: Functions with a Derivative of Zero, it follows that if two functions have the same derivative, they differ by, at most, a constant.

{{< callout type="info" >}}
**Corollary 2: Constant Difference Theorem**

If $f$ and $g$ are differentiable over an interval $I$ and $f'(x)=g'(x)$ for all $x\in I,$ then $f(x)=g(x)+C$ for some constant $C.$
{{< /callout >}}

**Proof**

Let $h(x)=f(x)-g(x).$ Then, $h'(x)=f'(x)-g'(x)=0$ for all $x\in I.$ By Corollary 1, there is a constant $C$ such that $h(x)=C$ for all $x\in I.$ Therefore, $f(x)=g(x)+C$ for all $x\in I.$

□

This fact is important because it means that for a given function $f,$ if there exists a function $F$ such that $F'(x)=f(x),$ then the only other functions that have a derivative equal to $f$ are $F(x)+C$ for some constant $C.$ We discuss this result in more detail later in the chapter.

The third corollary of the Mean Value Theorem discusses when a function is increasing and when it is decreasing. Recall that a function $f$ is increasing over $I$ if $f(x_1)<f(x_2)$ whenever $x_1<x_2,$ whereas $f$ is decreasing over $I$ if $f(x_1)>f(x_2)$ whenever $x_1<x_2.$ Using the Mean Value Theorem, we can show that if the derivative of a function is positive, then the function is increasing; if the derivative is negative, then the function is decreasing (see the figure below). We make use of this fact in the next section, where we show how to use the derivative of a function to locate local maximum and minimum values of the function, and how to determine the shape of the graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = f(x) that rises from the left to a high point above x = a, falls to a low point above x = b, and rises steeply again to the right. Dashed vertical lines stand at x = a and x = b. The piece left of a is labeled f′ > 0 and f is increasing; the piece between a and b is labeled f′ < 0 and f is decreasing; the piece right of b is labeled f′ > 0 and f is increasing.","xMin":-1.6,"xMax":7.2,"yMin":-0.1,"yMax":3.4,"unit":50,"grid":false,"tickLabels":false,"polylines":[{"through":[[-1.1,0.282],[-1.045,0.3248],[-0.99,0.3675],[-0.935,0.4103],[-0.88,0.453],[-0.825,0.4958],[-0.77,0.5385],[-0.715,0.5813],[-0.66,0.624],[-0.605,0.6668],[-0.55,0.7096],[-0.495,0.7524],[-0.44,0.7952],[-0.385,0.838],[-0.331,0.8808],[-0.276,0.9236],[-0.221,0.9665],[-0.166,1.0094],[-0.111,1.0523],[-0.056,1.0952],[-0.001,1.1382],[0.054,1.1812],[0.109,1.2242],[0.164,1.2674],[0.219,1.3105],[0.274,1.3538],[0.329,1.3971],[0.384,1.4406],[0.439,1.4841],[0.494,1.5278],[0.549,1.5716],[0.604,1.6155],[0.659,1.6596],[0.714,1.7038],[0.769,1.7481],[0.824,1.7926],[0.879,1.8372],[0.934,1.8817],[0.989,1.9263],[1.044,1.9707],[1.099,2.0147],[1.154,2.0582],[1.208,2.1007],[1.263,2.1419],[1.318,2.1813],[1.373,2.218],[1.428,2.2514],[1.483,2.2804],[1.538,2.3039],[1.593,2.3206],[1.648,2.3293],[1.703,2.3287],[1.758,2.3179],[1.813,2.2959],[1.868,2.2627],[1.923,2.2184],[1.978,2.1638],[2.033,2.1003],[2.088,2.0297],[2.143,1.954],[2.198,1.8753],[2.253,1.7954],[2.308,1.716],[2.363,1.6387],[2.418,1.5642],[2.473,1.4934],[2.528,1.4265],[2.583,1.3638],[2.638,1.3051],[2.693,1.2502],[2.747,1.1989],[2.802,1.151],[2.857,1.1059],[2.912,1.0635],[2.967,1.0234],[3.022,0.9853],[3.077,0.9489],[3.132,0.9141],[3.187,0.8806],[3.242,0.8483],[3.297,0.817],[3.352,0.7865],[3.407,0.7569],[3.462,0.7279],[3.517,0.6996],[3.572,0.6719],[3.627,0.6448],[3.682,0.6182],[3.737,0.5922],[3.792,0.5668],[3.847,0.5419],[3.902,0.5177],[3.957,0.4941],[4.012,0.4713],[4.067,0.4492],[4.122,0.4281],[4.177,0.408],[4.232,0.3889],[4.286,0.3712],[4.341,0.3548],[4.396,0.34],[4.451,0.3269],[4.506,0.3157],[4.561,0.3067],[4.616,0.3001],[4.671,0.2961],[4.726,0.295],[4.781,0.297],[4.836,0.3023],[4.891,0.3114],[4.946,0.3243],[5.001,0.3414],[5.056,0.3628],[5.111,0.3888],[5.166,0.4195],[5.221,0.455],[5.276,0.4954],[5.331,0.5407],[5.386,0.5909],[5.441,0.646],[5.496,0.7058],[5.551,0.7701],[5.606,0.8389],[5.661,0.9118],[5.716,0.9886],[5.771,1.0691],[5.825,1.1531],[5.88,1.2402],[5.935,1.3302],[5.99,1.4228],[6.045,1.5179],[6.1,1.6151],[6.155,1.7142],[6.21,1.8151],[6.265,1.9176],[6.32,2.0215],[6.375,2.1265],[6.43,2.2327],[6.485,2.3399],[6.54,2.4478]]}],"segments":[{"from":[1.673,0],"to":[1.673,3.0],"dashed":true},{"from":[4.72,0],"to":[4.72,3.0],"dashed":true}],"xMarks":[{"at":1.673,"label":"a"},{"at":4.72,"label":"b"}],"texts":[{"at":[0.7,2.5],"text":"f′ > 0","italic":true},{"at":[3.35,1.25],"text":"f′ < 0","italic":true},{"at":[5.15,2.0],"text":"f′ > 0","italic":true},{"at":[1.4,-0.75],"text":"\\mathit{f} is increasing","anchor":"end"},{"at":[2.2,-0.75],"text":"\\mathit{f} is decreasing","anchor":"start"},{"at":[5.0,-0.75],"text":"\\mathit{f} is increasing","anchor":"start"}]}
{{< /apfigure >}}

*If a function has a positive derivative over some interval $I,$ then the function increases over that interval $I;$ if the derivative is negative over some interval $I,$ then the function decreases over that interval $I.$*

{{< callout type="info" >}}
**Corollary 3: Increasing and Decreasing Functions**

Let $f$ be continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b).$

i. If $f'(x)>0$ for all $x\in(a,b),$ then $f$ is an increasing function over $[a,b].$

ii. If $f'(x)<0$ for all $x\in(a,b),$ then $f$ is a decreasing function over $[a,b].$
{{< /callout >}}

**Proof**

We will prove i.; the proof of ii. is similar. Suppose $f$ is continuous and differentiable over an interval $I$ and $f'(x)>0$ for all $x\in I.$ By way of contradiction, suppose that $f$ is not an increasing function on $I.$ Then there exist $a$ and $b$ in $I$ such that $a<b,$ but $f(a)\ge f(b).$ Since $f$ is a differentiable function over $I,$ the Mean Value Theorem guarantees that there is some value $c\in(a,b)$ such that

$$f'(c)=\tfrac{f(b)-f(a)}{b-a}.$$

Now $a<b,$ so $b-a>0.$ Because $f(a)\ge f(b),$ it follows that $f(b)-f(a)\le0.$ It follows that the quotient of $f(b)-f(a)$ and $b-a$ is negative or zero. So, for $c,$

$$f'(c)=\tfrac{f(b)-f(a)}{b-a}\le0.$$

However, $f'(x)>0$ for all $x\in I$ including $c.$ This is a contradiction. The assumption that $f$ is not an increasing function on $I$ is false. Therefore, $f$ must be increasing throughout $I.$

□

*Source note:* the source’s proof supposes only that $f(a)>f(b),$ which leaves out the case $f(a)=f(b);$ a function with $f(a)=f(b)$ is not increasing either, so the proof reads $f(a)\ge f(b)$ here, and the two inequalities that follow from it read $\le0.$

## Key concepts

- If $f$ is continuous over $[a,b]$ and differentiable over $(a,b)$ and $f(a)=f(b),$ then there exists a point $c\in(a,b)$ such that $f'(c)=0.$ This is Rolle’s theorem.
- If $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ then there exists a point $c\in(a,b)$ such that $f'(c)=\tfrac{f(b)-f(a)}{b-a}.$ This is the Mean Value Theorem.
- If $f'(x)=0$ over an interval $I,$ then $f$ is constant over $I.$
- If two differentiable functions $f$ and $g$ satisfy $f'(x)=g'(x)$ over $I,$ then $f(x)=g(x)+C$ for some constant $C.$
- If $f'(x)>0$ over an interval $I,$ then $f$ is increasing over $I.$ If $f'(x)<0$ over $I,$ then $f$ is decreasing over $I.$

## Key terms

- **mean value theorem** — if $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ then there exists $c\in(a,b)$ such that $f'(c)=\tfrac{f(b)-f(a)}{b-a}$
- **Rolle’s theorem** — if $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ and if $f(a)=f(b),$ then there exists $c\in(a,b)$ such that $f'(c)=0$

## Practice

### Explain the meaning of Rolle’s theorem

{{< fillin
  question="Find all points $0<c<2$ predicted by the Mean Value Theorem satisfying $f(2)-f(0)=f'(c)(2-0)$ for $f(x)=(x-1)^{10}.$ Enter every value of $c,$ separated by commas."
  answer="1"
  answerForm="decimal"
  answerDisplay="$c=1$"
  hint="Compute $f(2)-f(0)$ first, then solve $f'(c)(2-0)=f(2)-f(0)$ for $c$ in $(0,2).$"
>}}

{{< fillin
  question="Find all points $0<c<2$ predicted by the Mean Value Theorem satisfying $f(2)-f(0)=f'(c)(2-0)$ for $f(x)=\cos(2\pi x).$ Enter every value of $c,$ separated by commas."
  answer="\frac{1}{2},1,\frac{3}{2}"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$c=\tfrac12,1,\tfrac32$"
  hint="Compute $f(2)-f(0)$ first, then solve $f'(c)(2-0)=f(2)-f(0)$ for $c$ in $(0,2).$"
>}}

{{< multiplechoice
  question="Show there is no $c$ such that $f(1)-f(-1)=f'(c)(2)$ for $f(x)=\sqrt{\lvert x\rvert}.$ Explain why the Mean Value Theorem does not apply over the interval $[-1,1].$ Choose the hypothesis that fails."
  answer="does not apply: continuous but not differentiable on the open interval"
  hint="Test the hypotheses in order: continuity of $f$ over $[-1,1],$ then differentiability of $f$ at every point of $(-1,1).$"
>}}
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< fillin
  question="Consider the roots of the equation. Find the conditions for exactly one root (double root) for the equation $y=x^2+bx+c.$ Enter the values of $b$ in terms of $c,$ separated by commas."
  answer="2\sqrt{c},-2\sqrt{c}"
  answerMode="unordered"
  answerForm="simplified-radical"
  answerDisplay="$b=\pm2\sqrt{c}$"
  hint="A double root $r$ is a root of both $y$ and $y';$ solve $y'(r)=0$ for $r$ and substitute into $y(r)=0.$"
>}}

{{< multiplechoice
  question="Let $f(x)=(x-1)^{2/3}$ over $[0,2],$ so that $f(0)=f(2)=1.$ Is there a point $c\in(0,2)$ such that $f'(c)=0?$"
  answer="no"
  hint="Find $f'(x),$ then check where it can equal zero and where it fails to exist."
>}}
yes
no
{{< /multiplechoice >}}

### Describe the significance of the Mean Value Theorem

{{< fillin
  question="Find all points $0<c<2$ predicted by the Mean Value Theorem satisfying $f(2)-f(0)=f'(c)(2-0)$ for $f(x)=x^3.$ Enter every value of $c,$ separated by commas, as exact values with a rational denominator."
  answer="\frac{2\sqrt{3}}{3}"
  answerForm="simplified-radical"
  answerDisplay="$c=\tfrac{2\sqrt3}{3}$"
  hint="Compute $f(2)-f(0)$ first, then solve $f'(c)(2-0)=f(2)-f(0)$ for $c$ in $(0,2).$"
>}}

{{< multiplechoice
  question="Show there is no $c$ such that $f(1)-f(-1)=f'(c)(2)$ for $f(x)=\lvert x-\tfrac{1}{2}\rvert.$ Explain why the Mean Value Theorem does not apply over the interval $[-1,1].$ Choose the hypothesis that fails."
  answer="does not apply: continuous but not differentiable on the open interval"
  hint="Test the hypotheses in order: continuity of $f$ over $[-1,1],$ then differentiability of $f$ at every point of $(-1,1).$"
>}}
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the Mean Value Theorem applies for the function over the given interval $[a,b]$: $y=e^x$ over $[0,1].$"
  answer="applies"
  hint="Check both hypotheses: continuity at every point of the closed interval, then differentiability at every point of the open interval."
>}}
applies
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the Mean Value Theorem applies for the function over the given interval $[a,b]$: $f(x)=\tan(2\pi x)$ over $[0,2].$"
  answer="does not apply: not continuous on the closed interval"
  hint="Check both hypotheses: continuity at every point of the closed interval, then differentiability at every point of the open interval."
>}}
applies
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the Mean Value Theorem applies for the function over the given interval $[a,b]$: $y=\tfrac{1}{\lvert x+1\rvert}$ over $[0,3].$"
  answer="applies"
  hint="Check both hypotheses: continuity at every point of the closed interval, then differentiability at every point of the open interval."
>}}
applies
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the Mean Value Theorem applies for the function over the given interval $[a,b]$: $y=\tfrac{x^2+3x+2}{x}$ over $[-1,1].$"
  answer="does not apply: not continuous on the closed interval"
  hint="Check both hypotheses: continuity at every point of the closed interval, then differentiability at every point of the open interval."
>}}
applies
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the Mean Value Theorem applies for the function over the given interval $[a,b]$: $y=5+\lvert x\rvert$ over $[-1,1].$"
  answer="does not apply: continuous but not differentiable on the open interval"
  hint="Check both hypotheses: continuity at every point of the closed interval, then differentiability at every point of the open interval."
>}}
applies
does not apply: not continuous on the closed interval
does not apply: continuous but not differentiable on the open interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine over what intervals (if any) the Mean Value Theorem applies for $y=\tfrac{1}{x^3}.$"
  answer="any closed interval in $(-\infty,0)$ or $(0,\infty)$"
  hint="Find where the function is continuous and where it is differentiable; the theorem needs continuity over the closed interval but differentiability only over the open interval."
>}}
any closed interval in $(-\infty,0]$ or $[0,\infty)$
any closed interval in $(-\infty,0)$ or $(0,\infty)$
any closed interval in $(-\infty,\infty)$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine over what intervals (if any) the Mean Value Theorem applies for $y=\sqrt{x^2-4}.$"
  answer="any closed interval in $(-\infty,-2]$ or $[2,\infty)$"
  hint="Find where the function is continuous and where it is differentiable; the theorem needs continuity over the closed interval but differentiability only over the open interval."
>}}
any closed interval in $(-\infty,-2)$ or $(-2,\infty)$
any closed interval in $(-2,2)$
any closed interval in $(-\infty,-2]$ or $[2,\infty)$
{{< /multiplechoice >}}

*Source note:* the source’s answer to the exercise on $y=\sqrt{x^2-4}$ asks for differentiability at the ends of the closed interval too; the theorem asks for it only between them, and the choices here follow the theorem.

{{< fillin
  question="Graph the function on a calculator and draw the secant line that connects the endpoints. Estimate the number of points $c$ such that $f'(c)(b-a)=f(b)-f(a)$ for $y=3x^3+2x+1$ over $[-1,1].$ Enter the number of points."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$ points"
  hint="Compute the secant slope $\tfrac{f(b)-f(a)}{b-a},$ then count the solutions of $f'(c)=\tfrac{f(b)-f(a)}{b-a}$ in $(a,b).$"
>}}

{{< fillin
  question="Graph the function on a calculator and draw the secant line that connects the endpoints. Estimate the number of points $c$ such that $f'(c)(b-a)=f(b)-f(a)$ for $y=x^2\cos(\pi x)$ over $[-2,2].$ Enter the number of points."
  answer="5"
  answerForm="decimal"
  answerDisplay="$5$ points"
  hint="Compute the secant slope $\tfrac{f(b)-f(a)}{b-a},$ then count the solutions of $f'(c)=\tfrac{f(b)-f(a)}{b-a}$ in $(a,b).$"
>}}

{{< fillin
  question="Use a calculator to graph the function over the interval $[a,b]$ and graph the secant line from $a$ to $b.$ Use the calculator to estimate all values of $c$ as guaranteed by the Mean Value Theorem. Then, find the exact value of $c,$ if possible, or write the final equation and use a calculator to estimate to four digits. $y=\tan(\pi x)$ over $[-\tfrac{1}{4},\tfrac{1}{4}].$ Enter the exact values of $c,$ separated by commas."
  answer="\frac{1}{\pi}\cos^{-1}(\frac{\sqrt{\pi}}{2}),-\frac{1}{\pi}\cos^{-1}(\frac{\sqrt{\pi}}{2})"
  answerMode="unordered"
  answerDisplay="$c=\pm\tfrac{1}{\pi}\cos^{-1}\left(\tfrac{\sqrt{\pi}}{2}\right)\approx\pm0.1533$"
  hint="Set $f'(c)$ equal to the secant slope $\tfrac{f(b)-f(a)}{b-a}$ and solve for $\cos(\pi c)$ first."
>}}

{{< fillin
  question="Use a calculator to graph the function over the interval $[a,b]$ and graph the secant line from $a$ to $b.$ Use the calculator to estimate all values of $c$ as guaranteed by the Mean Value Theorem. Then, find the exact value of $c,$ if possible, or write the final equation and use a calculator to estimate to four digits. $y=\sqrt{x+1}+\tfrac{1}{x^2}$ over $[3,8].$ Enter the values of $c,$ separated by commas. Round to 3 decimal places."
  answer="3.133,5.867"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$\tfrac{1}{2\sqrt{c+1}}-\tfrac{2}{c^3}=\tfrac{521}{2{,}880};$ $c=3.133,5.867$"
  hint="Set $f'(c)$ equal to the secant slope $\tfrac{f(b)-f(a)}{b-a}$ and solve the equation with a calculator."
>}}

{{< multiplechoice
  question="If you have a function with a discontinuity, is it still possible to have $f'(c)(b-a)=f(b)-f(a)?$"
  answer="yes"
  hint="Think of a function with a jump and compare its secant slope with the slopes of its tangent lines."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Two cars drive from one stoplight to the next, leaving at the same time and arriving at the same time. Is there ever a time when they are going the same speed?"
  answer="yes"
  hint="Compare the two cars’ distances from the first stoplight at the start and at the end of the trip."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Two cars drive from one stoplight to the next, leaving at the same time and arriving at the same time. Prove or disprove that there is a time when they are going the same speed." hint="Apply the Mean Value Theorem to the difference of the two cars’ distances from the first stoplight." >}}
Let $s_1(t)$ represent the distance of Car 1 from Stoplight 1 at time $t.$ Let $s_2(t)$ represent the distance of Car 2 from Stoplight 1 at time $t.$ Then $s_1(0)=0=s_2(0).$ Let $t=m$ represent the time that the cars arrive at Stoplight 2. Then $s_1(m)=d=s_2(m)$ where $d$ is the distance between the stoplights.

Define a new function $f(t)=s_1(t)-s_2(t).$ Then $f(0)=0=f(m).$ By the Mean Value Theorem, there is a time $0<c<m$ such that

$$f'(c)=\tfrac{f(m)-f(0)}{m-0}=\tfrac{0}{m}=0.$$

At time $c,$

$$f'(c)=0$$

$$s_1'(c)-s_2'(c)=0$$

$$s_1'(c)=s_2'(c)$$

So, at time $c,$ Car 1 and Car 2 are traveling at the same speed.
===CHECKS===
represent the distance of Car 1 from Stoplight 1 at time t
Define a new function
By the Mean Value Theorem, there is a time
Car 1 and Car 2 are traveling at the same speed
{{< /selfcheck >}}

*Source note:* the source prints this proof as the answer to the exercise on $y=\csc^2x$ and $y=\cot^2x;$ it proves the two-cars exercise, and is given here as that exercise’s model answer.

### State three important consequences of the Mean Value Theorem

{{< fillin
  question="Suppose $f$ and $g$ are differentiable over $(-\infty,\infty)$ and $f'(x)=g'(x)$ for all $x.$ If $f(0)=7,$ $g(0)=2,$ and $g(3)=10,$ find $f(3).$"
  answer="15"
  answerForm="decimal"
  answerDisplay="$f(3)=15$"
  hint="Use the Constant Difference Theorem to find the constant $C$ with $f(x)=g(x)+C.$"
>}}

{{< multiplechoice
  question="Let $f$ be continuous over $[1,4]$ and differentiable over $(1,4),$ with $f'(x)=2x-9$ for all $x$ in $(1,4).$ What does the third corollary of the Mean Value Theorem let you conclude about $f$ over $[1,4]?$"
  answer="$f$ is decreasing over $[1,4]$"
  hint="Find the sign of $f'(x)$ at every point of $(1,4).$"
>}}
$f$ is increasing over $[1,4]$
$f$ is decreasing over $[1,4]$
$f$ is constant over $[1,4]$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.4: The Mean Value Theorem](https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, and the three panels of the Rolle’s theorem figure are set one under another. The generic curves are fitted to formulas read off the source art: the curve of the two Mean Value Theorem figures (one formula for both), with its points $c_1$ and $c_2$ marked where that curve’s tangent lines are parallel to the secant line (the source art sets its mark for $c_1$ near the curve’s lowest point, where the tangent is not parallel to the secant line), and the curve of the increasing-and-decreasing figure, with $a$ and $b$ marked at its turning points. In the graph of the falling object, the tick at $t=1$ is drawn unlabeled, so that its digit does not read with $\tfrac54$ beside it as a mixed number. Cross-references to numbered figures are reworded to point to them in place, and a misplaced subscript in the definition of a decreasing function, $f(x)_1>f(x_2),$ is corrected to $f(x_1)>f(x_2),$ and the key term “rolle’s theorem” is capitalized as Rolle’s theorem. The proof of Corollary 3 also covers the case $f(a)=f(b)$ (a note marks it). Small slips of wording and punctuation are corrected in the text and caption of the Rolle’s theorem example, the introduction of the Mean Value Theorem, the falling-rock example (whose rock the source once calls a ball), the sentence after Corollary 2, and the two proofs that set the point $c$ in plain type. Each checkpoint is an interactive component; the second asks for its time with a rational denominator, $\tfrac{5\sqrt2}{4}$ for the source’s $\tfrac{5}{2\sqrt2}.$ Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The exercises that ask whether, or over what intervals, the Mean Value Theorem applies, and why it does not apply, are asked as a choice among the outcomes or the hypothesis that fails; the justification and explanation they ask for are not asked, and the choices for $y=\sqrt{x^2-4}$ ask for differentiability only between the ends of the interval, as the theorem does (a note marks it). The exercises on a function with a discontinuity and on the two cars are asked for their yes-or-no answer, without the drawing; the cars exercise is followed by a self-check whose model answer is the proof the source prints, in its answer key, under the exercise on $y=\csc^2x$ and $y=\cot^2x,$ which is not asked. The calculator exercise whose values the source gives only as decimals adds a rounding instruction; the exercises that ask for exact values or for the values of $b$ add an instruction naming what to enter. The objective on the consequences of the Mean Value Theorem, which no exercise with a printed answer serves, takes two items written from the section’s second and third corollaries, and the objective on Rolle’s theorem adds one yes-or-no item written from the theorem, on a function whose derivative fails to exist at one point.</small>
