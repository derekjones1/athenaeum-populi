---
title: Areas between Curves
description: >-
  Finding the area of a region between two curves by integrating with
  respect to x, the area of a compound region whose curves cross, and the
  area between two curves by integrating with respect to y — adapted from
  OpenStax Calculus Volume 2, Section 2.1.
source_section: "2.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the area of a region between two curves by integrating with respect to the independent variable.
- Find the area of a compound region.
- Determine the area of a region between two curves by integrating with respect to the dependent variable.
{{< /callout >}}

In [Integration](/math/calculus-volume-2/01-integration/), we developed the concept of the definite integral to calculate the area below a curve on a given interval. In this section, we expand that idea to calculate the area of more complex regions. We start by finding the area between two curves that are functions of $x,$ beginning with the simple case in which one function value is always greater than the other. We then look at cases when the graphs of the functions cross. Last, we consider how to calculate the area between two curves that are functions of $y.$

## Area of a Region between Two Curves

Let $f(x)$ and $g(x)$ be continuous functions over an interval $[a,b]$ such that $f(x)\ge g(x)$ on $[a,b].$ We want to find the area between the graphs of the functions, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two curves above the x-axis: the upper curve f(x) starts high at the y-axis, falls to a low point, and rises again toward the right; the lower curve g(x) rises gently from near the x-axis to a broad maximum and falls a little. Vertical segments rise from the x-axis to g(x) at x = a and x = b, and the region between g(x) below and f(x) above, from x = a to x = b, is shaded.","xMin":0,"xMax":5.6,"yMin":0,"yMax":4.6,"unit":44,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[3.8995,0,-0.5015,-0.0039,0.0508,-0.0062],"from":0,"to":5,"arrows":false},{"coeffs":[0.3493,0.6678,-0.1093],"from":0,"to":5,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[3.8995,0,-0.5015,-0.0039,0.0508,-0.0062]}},"bottom":{"polynomial":{"coeffs":[0.3493,0.6678,-0.1093]}},"from":1,"to":4}],"segments":[{"from":[1,0],"to":[1,0.9078]},{"from":[4,0],"to":[4,1.2717]}],"xMarks":[{"at":1,"label":"a"},{"at":4,"label":"b"}],"texts":[{"at":[4.15,3.45],"text":"f(x)","italic":true},{"at":[4.15,0.55],"text":"g(x)","italic":true}]}
{{< /apfigure >}}

*The area between the graphs of two functions, $f(x)$ and $g(x),$ on the interval $[a,b].$*

As we did before, we are going to partition the interval on the $x$-axis and approximate the area between the graphs of the functions with rectangles. So, for $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of $[a,b].$ Then, for $i=1,2,\ldots,n,$ choose a point $x_i^*\in[x_{i-1},x_i],$ and on each interval $[x_{i-1},x_i]$ construct a rectangle that extends vertically from $g(x_i^*)$ to $f(x_i^*).$ Graph (a) below shows the rectangles when $x_i^*$ is selected to be the left endpoint of the interval and $n=10.$ Graph (b) shows a representative rectangle in detail.

Use this [calculator](http://www.openstax.org/l/20_CurveCalc) to learn more about the areas between two curves.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the same curves f(x) above and g(x) below on a grid, with vertical segments from the x-axis to g(x) at x = a and x = b. Ten rectangles of equal width stand side by side from a to b, each reaching from g(x) up to f(x) as the curves are at its left edge.","caption":"(a)","xMin":0,"xMax":5.6,"yMin":0,"yMax":4.6,"unit":44,"grid":true,"tickLabels":false,"polynomials":[{"coeffs":[3.8995,0,-0.5015,-0.0039,0.0508,-0.0062],"from":0,"to":5,"arrows":false},{"coeffs":[0.3493,0.6678,-0.1093],"from":0,"to":5,"arrows":false}],"areas":[{"top":3.4387,"bottom":0.9078,"from":1.0,"to":1.3},{"top":3.1655,"bottom":1.0327,"from":1.3,"to":1.6},{"top":2.8676,"bottom":1.138,"from":1.6,"to":1.9},{"top":2.5708,"bottom":1.2235,"from":1.9,"to":2.2},{"top":2.3012,"bottom":1.2894,"from":2.2,"to":2.5},{"top":2.0831,"bottom":1.3357,"from":2.5,"to":2.8},{"top":1.9375,"bottom":1.3622,"from":2.8,"to":3.1},{"top":1.8804,"bottom":1.3691,"from":3.1,"to":3.4},{"top":1.9205,"bottom":1.3563,"from":3.4,"to":3.7},{"top":2.0578,"bottom":1.3238,"from":3.7,"to":4.0}],"polylines":[{"through":[[1.0,0.9078],[1.0,3.4387],[1.3,3.4387],[1.3,0.9078],[1.0,0.9078]]},{"through":[[1.3,1.0327],[1.3,3.1655],[1.6,3.1655],[1.6,1.0327],[1.3,1.0327]]},{"through":[[1.6,1.138],[1.6,2.8676],[1.9,2.8676],[1.9,1.138],[1.6,1.138]]},{"through":[[1.9,1.2235],[1.9,2.5708],[2.2,2.5708],[2.2,1.2235],[1.9,1.2235]]},{"through":[[2.2,1.2894],[2.2,2.3012],[2.5,2.3012],[2.5,1.2894],[2.2,1.2894]]},{"through":[[2.5,1.3357],[2.5,2.0831],[2.8,2.0831],[2.8,1.3357],[2.5,1.3357]]},{"through":[[2.8,1.3622],[2.8,1.9375],[3.1,1.9375],[3.1,1.3622],[2.8,1.3622]]},{"through":[[3.1,1.3691],[3.1,1.8804],[3.4,1.8804],[3.4,1.3691],[3.1,1.3691]]},{"through":[[3.4,1.3563],[3.4,1.9205],[3.7,1.9205],[3.7,1.3563],[3.4,1.3563]]},{"through":[[3.7,1.3238],[3.7,2.0578],[4.0,2.0578],[4.0,1.3238],[3.7,1.3238]]}],"segments":[{"from":[1,0],"to":[1,0.9078]},{"from":[4,0],"to":[4,1.2717]}],"xMarks":[{"at":1,"label":"a"},{"at":4,"label":"b"}],"texts":[{"at":[4.15,3.45],"text":"f(x)","italic":true},{"at":[4.15,0.55],"text":"g(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a close-up of one rectangle between a falling upper curve and a rising lower curve. Its top left corner is on the upper curve, labeled f(xᵢ*), and its bottom left corner is on the lower curve, labeled g(xᵢ*); two arrows pointing at its left and right sides mark its width, Δx.","caption":"(b)","xMin":0.6,"xMax":2.6,"yMin":0.75,"yMax":3.95,"unit":80,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"polynomials":[{"coeffs":[3.8995,0,-0.5015,-0.0039,0.0508,-0.0062],"from":0.8,"to":2.55,"arrows":false},{"coeffs":[0.3493,0.6678,-0.1093],"from":0.8,"to":2.55,"arrows":false}],"areas":[{"top":3.1655,"bottom":1.0327,"from":1.3,"to":1.6}],"polylines":[{"through":[[1.3,1.0327],[1.3,3.1655],[1.6,3.1655],[1.6,1.0327],[1.3,1.0327]]}],"segments":[{"from":[0.98,3.1655],"to":[1.3,3.1655]},{"from":[0.98,1.0327],"to":[1.3,1.0327]},{"from":[1.0,2.0991],"to":[1.3,2.0991],"arrows":"end"},{"from":[2.0,2.0991],"to":[1.6,2.0991],"arrows":"end"}],"texts":[{"at":[0.62,3.1655],"text":"f(xᵢ*)","italic":true},{"at":[0.62,1.0327],"text":"g(xᵢ*)","italic":true},{"at":[0.75,2.0991],"text":"Δx","italic":true}]}
{{< /apfigure >}}

*(a) We can approximate the area between the graphs of two functions, $f(x)$ and $g(x),$ with rectangles. (b) The area of a typical rectangle goes from one curve to the other.*

The height of each individual rectangle is $f(x_i^*)-g(x_i^*)$ and the width of each rectangle is $\Delta x.$ Adding the areas of all the rectangles, we see that the area between the curves is approximated by

$$A\approx\sum_{i=1}^{n}\left[f(x_i^*)-g(x_i^*)\right]\Delta x.$$

This is a Riemann sum, so we take the limit as $n\to\infty$ and we get

$$A=\lim\limits_{n\to\infty}\sum_{i=1}^{n}\left[f(x_i^*)-g(x_i^*)\right]\Delta x=\int_{a}^{b}\left[f(x)-g(x)\right]dx.$$

These findings are summarized in the following theorem.

{{< callout type="info" >}}
**Finding the Area between Two Curves.** Let $f(x)$ and $g(x)$ be continuous functions such that $f(x)\ge g(x)$ over an interval $[a,b].$ Let $R$ denote the region bounded above by the graph of $f(x),$ below by the graph of $g(x),$ and on the left and right by the lines $x=a$ and $x=b,$ respectively. Then, the area of $R$ is given by

$$A=\int_{a}^{b}\left[f(x)-g(x)\right]dx.$$
{{< /callout >}}

We apply this theorem in the following example.

### Example: Finding the Area of a Region between Two Curves 1

If $R$ is the region bounded above by the graph of the function $f(x)=x+4$ and below by the graph of the function $g(x)=3-\tfrac{x}{2}$ over the interval $[1,4],$ find the area of region $R.$

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The lines f(x) = x + 4, drawn from (−1, 3) to (5, 9), and g(x) = 3 − x/2, drawn from (−1, 3.5) to (8, −1). The region between them from x = 1 to x = 4, with f(x) above g(x), is shaded.","xMin":-1.5,"xMax":9.6,"yMin":-1.5,"yMax":9.6,"unit":26,"grid":false,"tickLabels":true,"segments":[{"from":[-1,3],"to":[5,9]},{"from":[-1,3.5],"to":[8,-1]}],"areas":[{"top":{"line":{"slope":1,"intercept":4}},"bottom":{"line":{"slope":-0.5,"intercept":3}},"from":1,"to":4}],"texts":[{"at":[0.7,7.8],"text":"f(x) = x + 4","italic":true},{"at":[0.5,0.75],"text":"g(x) = 3 − x/2","italic":true}]}
{{< /apfigure >}}

*A region between two curves is shown where one curve is always greater than the other.*

We have

$$\begin{aligned}A&=\int_{a}^{b}\left[f(x)-g(x)\right]dx\\[4pt]&=\int_{1}^{4}\left[(x+4)-\left(3-\tfrac{x}{2}\right)\right]dx=\int_{1}^{4}\left[\tfrac{3x}{2}+1\right]dx\\[4pt]&=\left[\tfrac{3x^2}{4}+x\right]\Big|_{1}^{4}=\left(16-\tfrac{7}{4}\right)=\tfrac{57}{4}.\end{aligned}$$

The area of the region is $\tfrac{57}{4}$ units².

{{< fillin
  question="If $R$ is the region bounded by the graphs of the functions $f(x)=\tfrac{x}{2}+5$ and $g(x)=x+\tfrac{1}{2}$ over the interval $[1,5],$ find the area of region $R.$"
  answer="12"
  answerForm="decimal"
  answerDisplay="$12$ units²"
  hint="Graph the functions to determine which function’s graph forms the upper bound and which forms the lower bound, then follow the process used in the example Finding the Area of a Region between Two Curves 1."
>}}

In the example Finding the Area of a Region between Two Curves 1, we defined the interval of interest as part of the problem statement. Quite often, though, we want to define our interval of interest based on where the graphs of the two functions intersect. This is illustrated in the following example.

### Example: Finding the Area of a Region between Two Curves 2

If $R$ is the region bounded above by the graph of the function $f(x)=9-(x/2)^2$ and below by the graph of the function $g(x)=6-x,$ find the area of region $R.$

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The downward-opening parabola f(x) = 9 − (x/2)², with vertex (0, 9) and x-intercepts −6 and 6, and the line g(x) = 6 − x, drawn from (−4, 10) to (10, −4). The curves cross at (−2, 8) and (6, 0), and the region between them, with the parabola above the line, is shaded.","xMin":-11,"xMax":11.2,"yMin":-11,"yMax":11,"unit":14,"grid":false,"tickLabels":true,"xTickStep":2.5,"yTickStep":2.5,"xBareTicks":[-7.5,-2.5,2.5,7.5],"yBareTicks":[-7.5,-2.5,2.5,7.5],"quadratics":[{"a":-0.25,"c":9,"from":-8.72,"to":8.72,"arrows":false}],"segments":[{"from":[-4,10],"to":[10,-4]}],"areas":[{"top":{"quadratic":{"a":-0.25,"c":9}},"bottom":{"line":{"slope":-1,"intercept":6}},"from":-2,"to":6}],"texts":[{"at":[-10.6,8.7],"text":"g(x) = 6 − x","italic":true},{"at":[4.6,5.2],"text":"f(x) = 9 − (x/2)²","italic":true}]}
{{< /apfigure >}}

*This graph shows the region below the graph of $f(x)$ and above the graph of $g(x).$*

We first need to compute where the graphs of the functions intersect. Setting $f(x)=g(x),$ we get

$$\begin{array}{rcl}f(x)&=&g(x)\\[4pt]9-\left(\tfrac{x}{2}\right)^2&=&6-x\\[4pt]9-\tfrac{x^2}{4}&=&6-x\\[4pt]36-x^2&=&24-4x\\[4pt]x^2-4x-12&=&0\\[4pt](x-6)(x+2)&=&0.\end{array}$$

The graphs of the functions intersect when $x=6$ or $x=-2,$ so we want to integrate from $-2$ to $6.$ Since $f(x)\ge g(x)$ for $-2\le x\le6,$ we obtain

$$\begin{aligned}A&=\int_{a}^{b}\left[f(x)-g(x)\right]dx\\[4pt]&=\int_{-2}^{6}\left[9-\left(\tfrac{x}{2}\right)^2-(6-x)\right]dx=\int_{-2}^{6}\left[3-\tfrac{x^2}{4}+x\right]dx\\[4pt]&=\left[3x-\tfrac{x^3}{12}+\tfrac{x^2}{2}\right]\Big|_{-2}^{6}=\tfrac{64}{3}.\end{aligned}$$

The area of the region is $64/3$ units².

{{< fillin
  question="If $R$ is the region bounded above by the graph of the function $f(x)=x$ and below by the graph of the function $g(x)=x^4,$ find the area of region $R.$"
  answer="\frac{3}{10}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{10}$ units²"
  hint="Use the process from the example Finding the Area of a Region between Two Curves 2."
>}}

## Areas of Compound Regions

So far, we have required $f(x)\ge g(x)$ over the entire interval of interest, but what if we want to look at regions bounded by the graphs of functions that cross one another? In that case, we modify the process we just developed by using the absolute value function.

{{< callout type="info" >}}
**Finding the Area of a Region between Curves That Cross.** Let $f(x)$ and $g(x)$ be continuous functions over an interval $[a,b].$ Let $R$ denote the region between the graphs of $f(x)$ and $g(x),$ and be bounded on the left and right by the lines $x=a$ and $x=b,$ respectively. Then, the area of $R$ is given by

$$A=\int_{a}^{b}|f(x)-g(x)|\,dx.$$
{{< /callout >}}

In practice, applying this theorem requires us to break up the interval $[a,b]$ and evaluate several integrals, depending on which of the function values is greater over a given part of the interval. We study this process in the following example.

### Example: Finding the Area of a Region Bounded by Functions That Cross

If $R$ is the region between the graphs of the functions $f(x)=\sin x$ and $g(x)=\cos x$ over the interval $[0,\pi],$ find the area of region $R.$

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curves f(x) = sin x and g(x) = cos x from x = −2π to x = 2π, each oscillating between −1 and 1. The region between them from x = 0 to x = π/4, where cos x is above sin x, is shaded and labeled R₁; the region from x = π/4 to x = π, where sin x is above cos x, is shaded and labeled R₂.","xMin":-6.75,"xMax":7.0,"yMin":-2.3,"yMax":2.4,"xUnit":30,"yUnit":92,"grid":false,"tickLabels":true,"xTickSides":[{"at":1,"side":"ne"},{"at":-1,"side":"ne"}],"yTickSides":[{"at":1,"side":"nw"}],"xTickFormat":"pi","xTickStep":1,"yTickStep":0.5,"yBareTicks":[-1.5,-0.5,0.5,1.5],"curves":[{"kind":"sine","from":-6.2832,"to":6.2832,"arrows":false},{"kind":"cosine","from":-6.2832,"to":6.2832,"arrows":false}],"areas":[{"top":{"curve":{"kind":"cosine"}},"bottom":{"curve":{"kind":"sine"}},"from":0,"to":3.1416}],"segments":[{"from":[-1.75,0.73],"to":[0.3,0.73]},{"from":[3.35,0.62],"to":[2.0,0.32]},{"from":[1.85,1.36],"to":[1.55,1.03]},{"from":[3.6,-1.38],"to":[3.2,-1.04]}],"texts":[{"at":[-2.65,0.68],"text":"R₁","italic":true},{"at":[3.45,0.66],"text":"R₂","italic":true},{"at":[0.6,1.47],"text":"f(x) = sin x","italic":true},{"at":[1.6,-1.62],"text":"g(x) = cos x","italic":true}]}
{{< /apfigure >}}

*The region between two curves can be broken into two sub-regions.*

The graphs of the functions intersect at $x=\pi/4.$ For $x\in[0,\pi/4],$ $\cos x\ge\sin x,$ so

$$|f(x)-g(x)|=|\sin x-\cos x|=\cos x-\sin x.$$

On the other hand, for $x\in[\pi/4,\pi],$ $\sin x\ge\cos x,$ so

$$|f(x)-g(x)|=|\sin x-\cos x|=\sin x-\cos x.$$

Then

$$\begin{aligned}A&=\int_{a}^{b}|f(x)-g(x)|\,dx\\[4pt]&=\int_{0}^{\pi}|\sin x-\cos x|\,dx=\int_{0}^{\pi/4}(\cos x-\sin x)\,dx+\int_{\pi/4}^{\pi}(\sin x-\cos x)\,dx\\[4pt]&=\left[\sin x+\cos x\right]\Big|_{0}^{\pi/4}+\left[-\cos x-\sin x\right]\Big|_{\pi/4}^{\pi}\\[4pt]&=\left(\sqrt{2}-1\right)+\left(1+\sqrt{2}\right)=2\sqrt{2}.\end{aligned}$$

The area of the region is $2\sqrt{2}$ units².

{{< fillin
  question="If $R$ is the region between the graphs of the functions $f(x)=\sin x$ and $g(x)=\cos x$ over the interval $[\pi/2,2\pi],$ find the area of region $R.$ Enter the exact value."
  answer="2+2\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$2+2\sqrt{2}$ units²"
  hint="The two curves intersect at $x=(5\pi)/4.$"
>}}

### Example: Finding the Area of a Complex Region

Consider the region depicted in the graph below. Find the area of $R.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x², drawn from (−1, 1) to (2, 4), and the line g(x) = 2 − x, drawn from (−1, 3) to (3, −1), crossing at (1, 1). The region R above the x-axis, under the parabola from x = 0 to x = 1 and under the line from x = 1 to x = 2, is shaded.","xMin":-1.3,"xMax":4.5,"yMin":-1.4,"yMax":4.4,"unit":40,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":-1,"to":2,"arrows":false}],"segments":[{"from":[-1,3],"to":[3,-1]},{"from":[1.75,1.02],"to":[1.3,0.42]}],"areas":[{"top":{"quadratic":{"a":1}},"from":0,"to":1},{"top":{"line":{"slope":-1,"intercept":2}},"from":1,"to":2}],"texts":[{"at":[1.82,1.15],"text":"R","italic":true},{"at":[1.9,2.5],"text":"f(x) = x²","italic":true},{"at":[2.1,-1.35],"text":"g(x) = 2 − x","italic":true}]}
{{< /apfigure >}}

*Two integrals are required to calculate the area of this region.*

**Solution**

As with the example Finding the Area of a Region Bounded by Functions That Cross, we need to divide the interval into two pieces. The graphs of the functions intersect at $x=1$ (set $f(x)=g(x)$ and solve for *x*), so we evaluate two separate integrals: one over the interval $[0,1]$ and one over the interval $[1,2].$

Over the interval $[0,1],$ the region is bounded above by $f(x)=x^2$ and below by the *x*-axis, so we have

$$A_1=\int_{0}^{1}x^2\,dx=\tfrac{x^3}{3}\Big|_{0}^{1}=\tfrac{1}{3}.$$

Over the interval $[1,2],$ the region is bounded above by $g(x)=2-x$ and below by the $x$-axis, so we have

$$A_2=\int_{1}^{2}(2-x)\,dx=\left[2x-\tfrac{x^2}{2}\right]\Big|_{1}^{2}=\tfrac{1}{2}.$$

Adding these areas together, we obtain

$$A=A_1+A_2=\tfrac{1}{3}+\tfrac{1}{2}=\tfrac{5}{6}.$$

The area of the region is $5/6$ units².

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x) = √x, drawn from (0, 0) to (4, 2), and the line g(x) = 3/2 − x/2, drawn from (−1, 2) to (4, −1/2), crossing at (1, 1). The region above the x-axis, under the curve from x = 0 to x = 1 and under the line from x = 1 to x = 3, is shaded and labeled R.","xMin":-1.3,"xMax":4.5,"yMin":-1.4,"yMax":4.4,"unit":40,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","from":0,"to":4,"arrows":false}],"segments":[{"from":[-1,2],"to":[4,-0.5]}],"areas":[{"top":{"curve":{"kind":"sqrt"}},"from":0,"to":1},{"top":{"line":{"slope":-0.5,"intercept":1.5}},"from":1,"to":3}],"texts":[{"at":[1.15,0.32],"text":"R","italic":true},{"at":[1.75,2.3],"text":"f(x) = √x","italic":true},{"at":[2.3,0.8],"text":"g(x) = 3/2 − x/2","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Consider the region depicted in the figure above. Find the area of $R.$ Enter the exact value."
  answer="\frac{5}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{5}{3}$ units²"
  hint="The two curves intersect at $x=1.$"
>}}

## Regions Defined with Respect to *y*

In the example Finding the Area of a Complex Region, we had to evaluate two separate integrals to calculate the area of the region. However, there is another approach that requires only one integral. What if we treat the curves as functions of $y,$ instead of as functions of $x?$ Review the graph in that example. Note that the left graph is represented by the function $y=f(x)=x^2.$ We could just as easily solve this for $x$ and represent the curve by the function $x=v(y)=\sqrt{y}.$ (Note that $x=-\sqrt{y}$ is also a valid representation of the function $y=f(x)=x^2$ as a function of $y.$ However, based on the graph, it is clear we are interested in the positive square root.) Similarly, the right graph is represented by the function $y=g(x)=2-x,$ but could just as easily be represented by the function $x=u(y)=2-y.$ When the graphs are represented as functions of $y,$ we see the region is bounded on the left by the graph of one function and on the right by the graph of the other function. Therefore, if we integrate with respect to $y,$ we need to evaluate one integral only. Let’s develop a formula for this type of integration.

Let $u(y)$ and $v(y)$ be continuous functions over an interval $[c,d]$ such that $u(y)\ge v(y)$ for all $y\in[c,d].$ We want to find the area between the graphs of the functions, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A falling curve v(y), steep near the y-axis and leveling off toward the x-axis, and a rising line u(y). Horizontal segments run from the y-axis to the curve at the heights c and d marked on the y-axis. The region R between the curve on the left and the line on the right, from y = c to y = d, is shaded.","xMin":-1.6,"xMax":5.6,"yMin":-1.5,"yMax":5.3,"unit":34,"grid":false,"tickLabels":false,"rationals":[{"num":[0.91,-0.1],"den":[-0.1,1],"from":0.2731,"to":5.1,"arrows":false}],"segments":[{"from":[0.5442,-1.2],"to":[4.8299,5.1]},{"from":[0,1],"to":[0.9182,1]},{"from":[0,3],"to":[0.3903,3]},{"from":[1.7,2],"to":[3.25,2]}],"areas":[{"top":3,"bottom":{"rational":{"num":[0.91,-0.1],"den":[-0.1,1]}},"from":0.3903,"to":0.9182},{"top":3,"bottom":1,"from":0.9182,"to":2.0408},{"top":3,"bottom":{"line":{"slope":1.47,"intercept":-2}},"from":2.0408,"to":3.4014}],"yMarks":[{"at":1,"label":"c"},{"at":3,"label":"d"}],"texts":[{"at":[3.35,2],"text":"R","italic":true},{"at":[4.15,3.5],"text":"u(y)","italic":true},{"at":[3.7,0.55],"text":"v(y)","italic":true}]}
{{< /apfigure >}}

*We can find the area between the graphs of two functions, $u(y)$ and $v(y).$*

This time, we are going to partition the interval on the $y$-axis and use horizontal rectangles to approximate the area between the functions. So, for $i=0,1,2,\ldots,n,$ let $Q=\{y_i\}$ be a regular partition of $[c,d].$ Then, for $i=1,2,\ldots,n,$ choose a point $y_i^*\in[y_{i-1},y_i],$ then over each interval $[y_{i-1},y_i]$ construct a rectangle that extends horizontally from $v(y_i^*)$ to $u(y_i^*).$ Graph (a) below shows the rectangles when $y_i^*$ is selected to be the lower endpoint of the interval and $n=10.$ Graph (b) shows a representative rectangle in detail.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the same curve v(y) and line u(y) on a grid, with the heights c and d marked on the y-axis. Ten thin horizontal rectangles of equal height are stacked from c to d, each reaching from v(y) on the left to u(y) on the right as they are at its lower edge.","caption":"(a)","xMin":-1.6,"xMax":5.6,"yMin":-1.5,"yMax":5.3,"unit":34,"grid":true,"tickLabels":false,"rationals":[{"num":[0.91,-0.1],"den":[-0.1,1],"from":0.2731,"to":5.1,"arrows":false}],"segments":[{"from":[0.5442,-1.2],"to":[4.8299,5.1]},{"from":[0,1],"to":[0.9182,1]},{"from":[0,3],"to":[0.3903,3]}],"areas":[{"top":1.2,"bottom":1.0,"from":0.9182,"to":2.0408},{"top":1.4,"bottom":1.2,"from":0.7923,"to":2.1769},{"top":1.6,"bottom":1.4,"from":0.7,"to":2.3129},{"top":1.8,"bottom":1.6,"from":0.6294,"to":2.449},{"top":2.0,"bottom":1.8,"from":0.5737,"to":2.585},{"top":2.2,"bottom":2.0,"from":0.5286,"to":2.7211},{"top":2.4,"bottom":2.2,"from":0.4913,"to":2.8571},{"top":2.6,"bottom":2.4,"from":0.46,"to":2.9932},{"top":2.8,"bottom":2.6,"from":0.4333,"to":3.1293},{"top":3.0,"bottom":2.8,"from":0.4103,"to":3.2653}],"polylines":[{"through":[[0.9182,1.0],[0.9182,1.2],[2.0408,1.2],[2.0408,1.0],[0.9182,1.0]]},{"through":[[0.7923,1.2],[0.7923,1.4],[2.1769,1.4],[2.1769,1.2],[0.7923,1.2]]},{"through":[[0.7,1.4],[0.7,1.6],[2.3129,1.6],[2.3129,1.4],[0.7,1.4]]},{"through":[[0.6294,1.6],[0.6294,1.8],[2.449,1.8],[2.449,1.6],[0.6294,1.6]]},{"through":[[0.5737,1.8],[0.5737,2.0],[2.585,2.0],[2.585,1.8],[0.5737,1.8]]},{"through":[[0.5286,2.0],[0.5286,2.2],[2.7211,2.2],[2.7211,2.0],[0.5286,2.0]]},{"through":[[0.4913,2.2],[0.4913,2.4],[2.8571,2.4],[2.8571,2.2],[0.4913,2.2]]},{"through":[[0.46,2.4],[0.46,2.6],[2.9932,2.6],[2.9932,2.4],[0.46,2.4]]},{"through":[[0.4333,2.6],[0.4333,2.8],[3.1293,2.8],[3.1293,2.6],[0.4333,2.6]]},{"through":[[0.4103,2.8],[0.4103,3.0],[3.2653,3.0],[3.2653,2.8],[0.4103,2.8]]}],"yMarks":[{"at":1,"label":"c"},{"at":3,"label":"d"}],"texts":[{"at":[4.15,3.5],"text":"u(y)","italic":true},{"at":[3.7,0.55],"text":"v(y)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a close-up of one horizontal rectangle between a steep curve on the left and a rising line on the right. Its lower left corner is on the curve, labeled v(yᵢ*), and its lower right corner is on the line, labeled u(yᵢ*); two arrows pointing at its top and bottom mark its height, Δy.","caption":"(b)","xMin":0.45,"xMax":2.6,"yMin":0.55,"yMax":1.95,"unit":120,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"rationals":[{"num":[0.91,-0.1],"den":[-0.1,1],"from":0.5865,"to":1.0,"arrows":false}],"segments":[{"from":[1.9728,0.9],"to":[2.551,1.75]},{"from":[1.4846,1.75],"to":[1.4846,1.4],"arrows":"end"},{"from":[1.4846,0.85],"to":[1.4846,1.2],"arrows":"end"},{"from":[0.62,0.78],"to":[0.7923,1.2]},{"from":[2.4,0.78],"to":[2.1769,1.2]}],"areas":[{"top":1.4,"bottom":1.2,"from":0.7923,"to":2.1769}],"polylines":[{"through":[[0.7923,1.2],[0.7923,1.4],[2.1769,1.4],[2.1769,1.2],[0.7923,1.2]]}],"texts":[{"at":[1.4146,1.82],"text":"Δy","italic":true},{"at":[0.47,0.66],"text":"v(yᵢ*)","italic":true},{"at":[2.25,0.66],"text":"u(yᵢ*)","italic":true}]}
{{< /apfigure >}}

*(a) Approximating the area between the graphs of two functions, $u(y)$ and $v(y),$ with rectangles. (b) The area of a typical rectangle.*

The height of each individual rectangle is $\Delta y$ and the width of each rectangle is $u(y_i^*)-v(y_i^*).$ Therefore, the area between the curves is approximately

$$A\approx\sum_{i=1}^{n}\left[u(y_i^*)-v(y_i^*)\right]\Delta y.$$

This is a Riemann sum, so we take the limit as $n\to\infty,$ obtaining

$$A=\lim\limits_{n\to\infty}\sum_{i=1}^{n}\left[u(y_i^*)-v(y_i^*)\right]\Delta y=\int_{c}^{d}\left[u(y)-v(y)\right]dy.$$

These findings are summarized in the following theorem.

{{< callout type="info" >}}
**Finding the Area between Two Curves, Integrating along the *y*-axis.** Let $u(y)$ and $v(y)$ be continuous functions such that $u(y)\ge v(y)$ for all $y\in[c,d].$ Let $R$ denote the region bounded on the right by the graph of $u(y),$ on the left by the graph of $v(y),$ and above and below by the lines $y=d$ and $y=c,$ respectively. Then, the area of $R$ is given by

$$A=\int_{c}^{d}\left[u(y)-v(y)\right]dy.$$
{{< /callout >}}

### Example: Integrating with Respect to *y*

Let’s revisit the example Finding the Area of a Complex Region, only this time let’s integrate with respect to $y.$ Let $R$ be the region depicted in the graph below. Find the area of $R$ by integrating with respect to $y.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x², drawn from (−1, 1) to (2, 4), and the line g(x) = 2 − x, drawn from (−1, 3) to (3, −1), crossing at (1, 1). The region R above the x-axis, under the parabola from x = 0 to x = 1 and under the line from x = 1 to x = 2, is shaded.","xMin":-1.3,"xMax":4.5,"yMin":-1.4,"yMax":4.4,"unit":40,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":-1,"to":2,"arrows":false}],"segments":[{"from":[-1,3],"to":[3,-1]},{"from":[1.75,1.02],"to":[1.3,0.42]}],"areas":[{"top":{"quadratic":{"a":1}},"from":0,"to":1},{"top":{"line":{"slope":-1,"intercept":2}},"from":1,"to":2}],"texts":[{"at":[1.82,1.15],"text":"R","italic":true},{"at":[1.9,2.5],"text":"f(x) = x²","italic":true},{"at":[2.1,-1.35],"text":"g(x) = 2 − x","italic":true}]}
{{< /apfigure >}}

*The area of region $R$ can be calculated using one integral only when the curves are treated as functions of $y.$*

**Solution**

We must first express the graphs as functions of $y.$ As we saw at the beginning of this section, the curve on the left can be represented by the function $x=v(y)=\sqrt{y},$ and the curve on the right can be represented by the function $x=u(y)=2-y.$

Now we have to determine the limits of integration. The region is bounded below by the *x*-axis, so the lower limit of integration is $y=0.$ The upper limit of integration is determined by the point where the two graphs intersect, which is the point $(1,1),$ so the upper limit of integration is $y=1.$ Thus, we have $[c,d]=[0,1].$

Calculating the area of the region, we get

$$\begin{aligned}A&=\int_{c}^{d}\left[u(y)-v(y)\right]dy\\[4pt]&=\int_{0}^{1}\left[(2-y)-\sqrt{y}\right]dy=\left[2y-\tfrac{y^2}{2}-\tfrac{2}{3}y^{3/2}\right]\Big|_{0}^{1}\\[4pt]&=\tfrac{5}{6}.\end{aligned}$$

The area of the region is $5/6$ units².

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x) = √x, drawn from (0, 0) to (4, 2), and the line g(x) = 3/2 − x/2, drawn from (−1, 2) to (4, −1/2), crossing at (1, 1). The region above the x-axis, under the curve from x = 0 to x = 1 and under the line from x = 1 to x = 3, is shaded and labeled R.","xMin":-1.3,"xMax":4.5,"yMin":-1.4,"yMax":4.4,"unit":40,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","from":0,"to":4,"arrows":false}],"segments":[{"from":[-1,2],"to":[4,-0.5]}],"areas":[{"top":{"curve":{"kind":"sqrt"}},"from":0,"to":1},{"top":{"line":{"slope":-0.5,"intercept":1.5}},"from":1,"to":3}],"texts":[{"at":[1.15,0.32],"text":"R","italic":true},{"at":[1.75,2.3],"text":"f(x) = √x","italic":true},{"at":[2.3,0.8],"text":"g(x) = 3/2 − x/2","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Let’s revisit the checkpoint associated with the example Finding the Area of a Complex Region, only this time, let’s integrate with respect to $y.$ Let $R$ be the region depicted in the figure above. Find the area of $R$ by integrating with respect to $y.$ Enter the exact value."
  answer="\frac{5}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{5}{3}$ units²"
  hint="Follow the process from the previous example."
>}}

## Key concepts

- Just as definite integrals can be used to find the area under a curve, they can also be used to find the area between two curves.
- To find the area between two curves defined by functions, integrate the difference of the functions.
- If the graphs of the functions cross, or if the region is complex, use the absolute value of the difference of the functions. In this case, it may be necessary to evaluate two or more integrals and add the results to find the area of the region.
- Sometimes it can be easier to integrate with respect to *y* to find the area. The principles are the same regardless of which variable is used as the variable of integration.

## Key equations

| | |
| :--- | :--- |
| **Area between two curves, integrating on the *x*-axis** | $A=\int_{a}^{b}\left[f(x)-g(x)\right]dx$ |
| **Area between two curves, integrating on the *y*-axis** | $A=\int_{c}^{d}\left[u(y)-v(y)\right]dy$ |

## Practice

### Determine the area of a region between two curves by integrating with respect to the independent variable

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² − 3, with vertex (0, −3), drawn from x = −3.6 to x = 3.6, and the horizontal line g(x) = 1 from x = −4 to x = 4. They cross at (−2, 1) and (2, 1), and the region between them, below the line and above the parabola, is shaded.","xMin":-4.6,"xMax":4.7,"yMin":-6,"yMax":11,"xUnit":30,"yUnit":13,"grid":false,"tickLabels":true,"xTickStep":1,"xBareTicks":[-3,-1,1,3],"yTickStep":2.5,"yBareTicks":[-2.5,2.5,7.5],"quadratics":[{"a":1,"c":-3,"from":-3.6,"to":3.6,"arrows":false}],"segments":[{"from":[-4,1],"to":[4,1]}],"areas":[{"top":1,"bottom":{"quadratic":{"a":1,"c":-3}},"from":-2,"to":2}],"texts":[{"at":[0.3,9.4],"text":"f(x) = x² − 3","italic":true},{"at":[2.75,2.0],"text":"g(x) = 1","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="For $y=x^2-3$ and $y=1,$ determine the area of the region between the two curves in the figure above by integrating over the $x$-axis. Enter the exact value."
  answer="\frac{32}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{32}{3}$"
  hint="Find where the parabola meets the line, then integrate the line minus the parabola between those $x$-values."
>}}

{{< fillin
  question="For $y=x^2$ and $y=-x^2+18x,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis."
  answer="243"
  answerForm="decimal"
  answerDisplay="$243$ square units"
  hint="Set the two expressions equal to find the limits of integration, then integrate the upper curve minus the lower curve."
>}}

{{< fillin
  question="For $y=xe^x,$ $y=e^x,$ $x=0,$ and $x=1,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient. Enter the exact value."
  answer="e-2"
  answerForm="exact"
  answerDisplay="$e-2$"
  hint="Decide which curve is on top over $[0,1];$ to integrate $xe^x,$ check that $(x-1)e^x$ has derivative $xe^x.$"
>}}

{{< fillin
  question="For $y=4-3x$ and $y=\tfrac{1}{x},$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient. Enter the exact value."
  answer="\frac{4}{3}-\ln (3)"
  answerForm="exact"
  answerDisplay="$\tfrac{4}{3}-\ln(3)$"
  hint="Set $4-3x=\tfrac{1}{x}$ and clear the fraction to find where the curves meet."
>}}

{{< fillin
  question="Find the exact area of the region bounded by $y=x^2$ and $y=\sqrt{1-x^2}$ if possible. If you are unable to determine the intersection points analytically, use a calculator to approximate the intersection points with three decimal places and determine the approximate area of the region. Round to three decimal places."
  answer="1.067"
  answerForm="decimal"
  answerDisplay="$1.067$"
  hint="Find the two intersection points numerically, then integrate the upper curve minus the lower curve between them."
>}}

{{< fillin
  question="Find the exact area of the region bounded by $y=\sqrt{1-x^2}$ and $y=x^2+2x+1$ if possible. If you are unable to determine the intersection points analytically, use a calculator to approximate the intersection points with three decimal places and determine the approximate area of the region. Enter the exact value."
  answer="\frac{3\pi-4}{12}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{3\pi-4}{12}$"
  hint="Write $x^2+2x+1$ as a perfect square to find where it meets the semicircle, and evaluate the integral of $\sqrt{1-x^2}$ with the formula for the area of a circle."
>}}

{{< fillin
  question="A factory selling cell phones has a marginal cost function $C(x)=0.01x^2-3x+229,$ where $x$ represents the number of cell phones, $C$ is the marginal cost, in dollars, of selling $x$ phones, and a marginal revenue function given by $R(x)=429-2x,$ where $R$ is the revenue, in dollars, earned by selling $x$ cell phones. Find the area between the graphs of these curves and $x=0.$ Enter the area in dollars, rounded to the nearest cent."
  answer="33333.33"
  answerForm="decimal"
  answerDisplay="\$33,333.33"
  hint="Find where the marginal revenue equals the marginal cost, then integrate $R(x)-C(x)$ from $0$ to that number of phones."
>}}

{{< multiplechoice
  question="A factory selling cell phones has a marginal cost function $C(x)=0.01x^2-3x+229,$ where $x$ represents the number of cell phones, $C$ is the marginal cost, in dollars, of selling $x$ phones, and a marginal revenue function given by $R(x)=429-2x,$ where $R$ is the revenue, in dollars, earned by selling $x$ cell phones. What does the area between the graphs of these curves and $x=0$ represent?"
  answer="the total profit, in dollars, on all the phones sold up to where marginal revenue meets marginal cost"
  hint="Ask what the difference $R(x)-C(x)$ measures for one more phone, and what adding it up over the phones does."
>}}
the total revenue, in dollars, on all the phones sold up to where marginal revenue meets marginal cost
the total profit, in dollars, on all the phones sold up to where marginal revenue meets marginal cost
the revenue per cell phone, in dollars, at the point where marginal revenue meets marginal cost
the profit per cell phone, in dollars, at the point where marginal revenue meets marginal cost
{{< /multiplechoice >}}

{{< fillin
  question="The tortoise versus the hare: The speed of the hare is given by the sinusoidal function $H(t)=1-\cos((\pi t)/2)$ whereas the speed of the tortoise is $T(t)=0.1032t$ where $t$ is time measured in hours and the speed is measured in miles per hour. Find the area between the curves from time $t=0$ to the first time after one hour when the tortoise and hare are traveling at the same speed. Use a calculator to determine the intersection points, if necessary, accurate to three decimal places. Enter the area in miles, rounded to two decimal places."
  answer="3.32"
  answerForm="decimal"
  answerDisplay="$3.32$ mi"
  hint="Solve $H(t)=T(t)$ numerically for the crossing after $t=1,$ then integrate the difference of the two speeds from $t=0$ to it, taking the larger speed first on each piece."
>}}

{{< multiplechoice
  question="The tortoise versus the hare: The speed of the hare is given by the sinusoidal function $H(t)=1-\cos((\pi t)/2)$ whereas the speed of the tortoise is $T(t)=0.1032t$ where $t$ is time measured in hours and the speed is measured in miles per hour. What does the area between the curves from time $t=0$ to the first time after one hour when the tortoise and hare are traveling at the same speed very nearly represent?"
  answer="how far ahead the hare is from the tortoise, in miles"
  hint="Recall what the area under a speed curve measures, and ask what the area between two speed curves adds up instead."
>}}
how far ahead the tortoise is from the hare, in miles
how far the hare has traveled, in miles
how far the tortoise has traveled, in miles
how far ahead the hare is from the tortoise, in miles
{{< /multiplechoice >}}

{{< fillin
  question="Find the area between the curves $y=x^2+2x+1$ and $y=-x^2-3x+4$ by integrating with respect to $x$ and then with respect to $y.$ Is one method easier than the other? Do you obtain the same answer? Enter the exact value of the area."
  answer="\frac{343}{24}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{343}{24}$"
  hint="With respect to $x,$ find where the two parabolas meet and integrate the upper one minus the lower one between those $x$-values."
>}}

### Find the area of a compound region

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curves f(x) = x³, drawn from (−1, −1) up to a height of 5, and g(x) = x² + x, drawn from (−2, 2) up to a height of 5. They cross at three points: near x = −0.62, at the origin, and near x = 1.62. Both regions between them are shaded: a thin sliver from x ≈ −0.62 to 0, where x³ is above x² + x, and a larger region from 0 to x ≈ 1.62, where x² + x is above x³.","xMin":-2.3,"xMax":2.4,"yMin":-1.5,"yMax":5.4,"xUnit":80,"yUnit":36,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"quadratics":[{"a":1,"b":1,"from":-2,"to":1.7913,"arrows":false}],"cubics":[{"a":1,"from":-1,"to":1.71,"arrows":false}],"areas":[{"top":{"cubic":{"a":1}},"bottom":{"quadratic":{"a":1,"b":1}},"from":-0.618,"to":1.618}],"texts":[{"at":[-1.75,1.95],"text":"g(x) = x² + x","italic":true},{"at":[1.08,0.55],"text":"f(x) = x³","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="For $y=x^3$ and $y=x^2+x,$ shown in the figure above, split the region between the two curves into two smaller regions, then determine the area by integrating over the $x$-axis. Note that you will have two integrals to solve. Enter the exact value."
  answer="\frac{13}{12}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{13}{12}$"
  hint="Solve $x^3=x^2+x$ for the crossings; on each piece, integrate the upper curve minus the lower curve."
>}}

{{< fillin
  question="For $y=\cos x$ and $y=\cos^2x$ on $x=[-\pi,\pi],$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis."
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="Find where $\cos x$ is negative, since there $\cos^2x$ lies above it; use $\cos^2x=\tfrac{1}{2}(1+\cos2x)$ to integrate."
>}}

{{< fillin
  question="For $y=e^x,$ $y=e^{-x},$ $x=-1$ and $x=1,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis. Enter the exact value."
  answer="\frac{2(e-1)^{2}}{e}"
  answerForm="exact"
  answerDisplay="$\tfrac{2(e-1)^2}{e}$"
  hint="The curves cross once inside $[-1,1];$ integrate the upper curve minus the lower curve on each side of the crossing."
>}}

{{< fillin
  question="For $y=|x|$ and $y=x^2,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis. Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{3}$"
  hint="Both graphs are symmetric about the $y$-axis; work out the piece for $x\ge0,$ where $|x|=x.$"
>}}

{{< fillin
  question="For $y=12-x,$ $y=\sqrt{x},$ and $y=1,$ graph the equations and shade the area of the region between the curves. If necessary, break the region into sub-regions to determine its entire area. Enter the exact value."
  answer="\frac{34}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{34}{3}$"
  hint="Find the three points where the curves meet in pairs, and split the region at the point where $\sqrt{x}$ meets $12-x.$"
>}}

{{< fillin
  question="For $y=x^3$ and $y=x^2-2x$ over $x=[-1,1],$ graph the equations and shade the area of the region between the curves. If necessary, break the region into sub-regions to determine its entire area."
  answer="\frac{5}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{5}{2}$"
  hint="Factor $x^3-(x^2-2x)$ to see where it changes sign on $[-1,1].$"
>}}

{{< fillin
  question="For $y=x^3+3x$ and $y=4x,$ graph the equations and shade the area of the region between the curves. If necessary, break the region into sub-regions to determine its entire area."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Find every $x$-value where the curves meet, and integrate the upper curve minus the lower curve between consecutive ones."
>}}

{{< fillin
  question="For $y=x^2-3x+2$ and $y=x^3-2x^2-x+2,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Subtract the two functions and factor the result to find where the curves cross."
>}}

{{< fillin
  question="For $y=\cos^{-1}x,$ $y=\sin^{-1}x,$ $x=-1,$ and $x=1,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient. Enter the exact value."
  answer="2\pi-2\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$-2(\sqrt{2}-\pi)$"
  hint="Find where $\cos^{-1}x=\sin^{-1}x,$ and use $\sin^{-1}x+\cos^{-1}x=\tfrac{\pi}{2}$ to write the difference in terms of one inverse function."
>}}

{{< fillin
  question="Find the exact area of the region bounded by $y=\sin^3x+2,$ $y=\tan x,$ $x=-1.5,$ and $x=1.5$ if possible. If you are unable to determine the intersection points analytically, use a calculator to approximate the intersection points with three decimal places and determine the approximate area of the region. Round to three decimal places."
  answer="7.523"
  answerForm="decimal"
  answerDisplay="$7.523$"
  hint="Locate the crossing of $\tan x$ and $\sin^3x+2$ numerically, and split the integral there."
>}}

{{< fillin
  question="Find the exact area of the region bounded by $y=\cos x,$ $y=e^x,$ $x=-\pi,$ and $x=0$ if possible. If you are unable to determine the intersection points analytically, use a calculator to approximate the intersection points with three decimal places and determine the approximate area of the region. Round to three decimal places."
  answer="1.429"
  answerForm="decimal"
  answerDisplay="$1.429$"
  hint="The curves cross once inside $(-\pi,0);$ find the crossing numerically and integrate the upper curve minus the lower curve on each side of it."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin; the labeled lines y = 2x + 1 and y = 1 − 2x, which cross each other at a point on the circle and run from the bottom of the window to the top; and the labeled horizontal segment y = −3/5 from x = −1 to x = 1. The lines meet the segment at two points on the circle, so the three form a triangle inscribed in the circle. The region inside the circle and outside the triangle is shaded.","xMin":-1.8,"xMax":1.85,"yMin":-1.75,"yMax":1.75,"unit":80,"grid":false,"tickLabels":true,"tickStep":0.5,"xBareTicks":[-1.5,-0.5,0.5,1.5],"yBareTicks":[-1.5,-0.5,0.5,1,1.5],"xTickSides":[{"at":-1,"side":"sw"},{"at":1,"side":"se"}],"yTickSides":[{"at":-1,"side":"sw"}],"areas":[{"top":{"circle":{"at":[0,0],"r":1,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"r":1,"arc":"lower"}},"from":-1,"to":-0.8},{"top":{"circle":{"at":[0,0],"r":1,"arc":"upper"}},"bottom":{"line":{"slope":2,"intercept":1}},"from":-0.8,"to":0},{"top":{"circle":{"at":[0,0],"r":1,"arc":"upper"}},"bottom":{"line":{"slope":-2,"intercept":1}},"from":0,"to":0.8},{"top":-0.6,"bottom":{"circle":{"at":[0,0],"r":1,"arc":"lower"}},"from":-0.8,"to":0.8},{"top":{"circle":{"at":[0,0],"r":1,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"r":1,"arc":"lower"}},"from":0.8,"to":1}],"texts":[{"at":[-0.12,1.04],"text":"1","anchor":"end","fontSize":11},{"at":[0.33,1.38],"text":"y = 2x + 1","italic":true},{"at":[-0.33,1.38],"text":"y = 1 − 2x","italic":true,"anchor":"end"},{"at":[1.07,-0.64],"text":"y = −3/5","italic":true}],"circles":[{"at":[0,0],"r":1}],"segments":[{"from":[-1.25,-1.5],"to":[0.25,1.5]},{"from":[-0.25,1.5],"to":[1.25,-1.5]},{"from":[-1,-0.6],"to":[1,-0.6]}]}
{{< /apfigure >}}

{{< fillin
  question="Solve using calculus, then check your answer with geometry. Find the area between the perimeter of the unit circle and the triangle created from $y=2x+1,$ $y=1-2x$ and $y=-\tfrac{3}{5},$ as seen in the figure above. Is there a way to solve this without using calculus? Enter the exact value of the area."
  answer="\pi-\frac{32}{25}"
  answerForm="no-like-terms"
  answerDisplay="$\pi-\tfrac{32}{25}$"
  hint="Find the corners of the triangle; the area between the circle and the triangle is the area inside the circle less the area inside the triangle."
>}}

### Determine the area of a region between two curves by integrating with respect to the dependent variable

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola x = y², opening to the right from the origin, drawn from y = −3.2 to y = 3.2, and the vertical line x = 9 from y = −4 to y = 4. They meet at (9, −3) and (9, 3), and the region between the parabola and the line is shaded.","xMin":-0.6,"xMax":10.9,"yMin":-4.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"curves":[{"kind":"sqrt","from":0,"to":10.24,"arrows":false},{"kind":"sqrt","a":-1,"from":0,"to":10.24,"arrows":false}],"segments":[{"from":[9,-4],"to":[9,4]}],"areas":[{"top":{"curve":{"kind":"sqrt"}},"bottom":{"curve":{"kind":"sqrt","a":-1}},"from":0,"to":9}],"texts":[{"at":[2.7,3.0],"text":"x = y²","italic":true},{"at":[9.45,1.3],"text":"x = 9","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="For $x=y^2$ and $x=9,$ determine the area of the region between the two curves in the figure above by integrating over the $y$-axis."
  answer="36"
  answerForm="decimal"
  answerDisplay="$36$"
  hint="Find the $y$-values where the curves meet, and integrate the right curve minus the left curve with respect to $y.$"
>}}

{{< fillin
  question="For $x=2y$ and $x=y^3-y,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $y$-axis."
  answer="\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{9}{2}$"
  hint="Solve $2y=y^3-y$ for the $y$-values where the curves meet; on each piece, integrate the right curve minus the left curve."
>}}

{{< fillin
  question="For $y^2=x$ and $x=y+2,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $y$-axis."
  answer="\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{9}{2}$"
  hint="Write both curves as functions of $y,$ find where they meet, and integrate the right curve minus the left curve."
>}}

{{< fillin
  question="For $x=\sin y,$ $x=\cos(2y),$ $y=\pi/2,$ and $y=-\pi/2,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $y$-axis. Enter the exact value."
  answer="\frac{3\sqrt{3}}{2}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{3\sqrt{3}}{2}$"
  hint="Use $\cos(2y)=1-2\sin^2y$ to find where the curves cross between $y=-\pi/2$ and $y=\pi/2.$"
>}}

{{< fillin
  question="For $x=y^3+2y^2+1$ and $x=-y^2+1,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient."
  answer="\frac{27}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{27}{4}$"
  hint="Subtract the two expressions in $y$ and factor the difference to find where the curves meet."
>}}

{{< fillin
  question="For $y+y^3=x$ and $2y=x,$ graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x$-axis or $y$-axis, whichever seems more convenient."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Both curves give $x$ as a function of $y;$ find the $y$-values where $y+y^3=2y.$"
>}}

{{< fillin
  question="Find the area between the curves $x=y^2-2$ and $x=2y$ by integrating with respect to $x$ and then with respect to $y.$ Is one method easier than the other? Do you obtain the same answer? Enter the exact value of the area."
  answer="4\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$4\sqrt{3}$"
  hint="With respect to $y,$ find where $y^2-2=2y$ and integrate the right curve minus the left curve between those $y$-values."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 2.1: Areas between Curves](https://openstax.org/books/calculus-volume-2/pages/2-1-areas-between-curves) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec on the source window, with the source's shaded regions drawn as shading; the two curves of the area between $f(x)$ and $g(x)$ and the two curves of the area between $u(y)$ and $v(y)$ are fitted to formulas read off the source art, and each two-panel figure is drawn as two graphs. The sentence calling the left graph of the complex-region example the one shown in red is reworded to call it the left graph. Cross-references to numbered figures and examples are reworded to point to them in place, and theorem and equation numbers are dropped. Each checkpoint is an interactive component, its hint naming the example it points to, and the checkpoint on the region between $\sin x$ and $\cos x$ over $[\pi/2,2\pi]$ asks for the exact value. Selected end-of-section exercises are adapted into interactive practice, each exercise's instruction carried in its own stem, and the [T] technology marker is dropped. In the exercises that say to graph the equations and shade the region, only the area is asked and the exercise's answer graph is not drawn; an exact-value instruction is added wherever an area has no terminating decimal, and a rounding instruction to the exercises whose areas the source gives as decimals. The cell-phone factory exercise and the first tortoise-and-hare exercise ask for the area as a number and then, as one multiple choice, what it represents; the factory exercise’s options name the number of phones by where marginal revenue meets marginal cost, so they do not give away a limit of integration. The two exercises that integrate with respect to $x$ and then with respect to $y$ ask only for the area, not whether one method is easier or whether the answers agree, and the unit-circle-and-triangle exercise asks only for the area, not whether there is a way to solve it without calculus. The exercise on $x=\sqrt{4-y^2}$ and $y^2=1+x^2$ is not asked: the two curves alone enclose no region. A missing period and space are restored after “cell phones” in the factory exercise. In the figure of the unit circle and the three lines, the region between the circle and the triangle is shaded, the three lines are labeled, and only $-1$ and $1$ are numbered on the axes, none of which the source's art does; the label $R$ is added to the region the figure of $\sqrt{x}$ and $\tfrac{3}{2}-\tfrac{x}{2}$ shades; and in other figures a few tick numbers and labels are moved clear of the curves. The question of what the area between the speeds of the tortoise and the hare represents says “very nearly,” because the tortoise is the faster of the two for the first few minutes. The reference to the chapter on integration is a link to this site's chapter, by its title.</small>
