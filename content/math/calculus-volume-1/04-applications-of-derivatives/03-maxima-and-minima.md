---
title: Maxima and Minima
description: >-
  Absolute and local extrema, the Extreme Value Theorem, critical points and
  Fermat’s theorem, and locating the absolute extrema of a continuous function
  over a closed interval — adapted from OpenStax Calculus Volume 1, Section 4.3.
source_section: "4.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Define absolute extrema.
- Define local extrema.
- Explain how to find the critical points of a function over a closed interval.
- Describe how to use critical points to locate absolute extrema over a closed interval.
{{< /callout >}}

Given a particular function, we are often interested in determining the largest and smallest values of the function. This information is important in creating accurate graphs. Finding the maximum and minimum values of a function also has practical significance because we can use this method to solve optimization problems, such as maximizing profit, minimizing the amount of material used in manufacturing an aluminum can, or finding the maximum height a rocket can reach. In this section, we look at how to use derivatives to find the largest and smallest values for a function.

## Absolute Extrema

Consider the function $f(x)=x^2+1$ over the interval $(-\infty,\infty).$ As $x\to\pm\infty,$ $f(x)\to\infty.$ Therefore, the function does not have a largest value. However, since $x^2+1\ge1$ for all real numbers $x$ and $x^2+1=1$ when $x=0,$ the function has a smallest value, $1,$ when $x=0.$ We say that $1$ is the absolute minimum of $f(x)=x^2+1$ and it occurs at $x=0.$ We say that $f(x)=x^2+1$ does not have an absolute maximum (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x² + 1, an upward-opening parabola whose lowest point is (0, 1) on the y-axis; the curve rises without bound on both sides.","xMin":-3.4,"xMax":3.4,"yMin":-1.4,"yMax":5.4,"unit":30,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"b":0,"c":1,"from":-2.05,"to":2.05,"arrows":false}],"texts":[{"at":[0.3,0.55],"text":"f(x) = x² + 1","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The given function has an absolute minimum of $1$ at $x=0.$ The function does not have an absolute maximum.*

{{< callout type="info" >}}
**Definition.** Let $f$ be a function defined over an interval $I$ and let $c\in I.$ We say $f$ has an **absolute maximum** on $I$ at $c$ if $f(c)\ge f(x)$ for all $x\in I.$ We say $f$ has an **absolute minimum** on $I$ at $c$ if $f(c)\le f(x)$ for all $x\in I.$ If $f$ has an absolute maximum on $I$ at $c$ or an absolute minimum on $I$ at $c,$ we say $f$ has an **absolute extremum** on $I$ at $c.$
{{< /callout >}}

Before proceeding, let’s note two important issues regarding this definition. First, the term *absolute* here does not refer to absolute value. An absolute extremum may be positive, negative, or zero. Second, if a function $f$ has an absolute extremum over an interval $I$ at $c,$ the absolute extremum is $f(c).$ The real number $c$ is a point in the domain at which the absolute extremum occurs. For example, consider the function $f(x)=1/(x^2+1)$ over the interval $(-\infty,\infty).$ Since

$$f(0)=1\ge\tfrac{1}{x^2+1}=f(x)$$

for all real numbers $x,$ we say $f$ has an absolute maximum over $(-\infty,\infty)$ at $x=0.$ The absolute maximum is $f(0)=1.$ It occurs at $x=0,$ as shown in graph (b) of the figure below.

A function may have both an absolute maximum and an absolute minimum, just one extremum, or neither. The figure below shows several functions and some of the different possibilities regarding absolute extrema. However, the following theorem, called the **Extreme Value Theorem**, guarantees that a continuous function $f$ over a closed, bounded interval $[a,b]$ has both an absolute maximum and an absolute minimum.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = x³ on (−∞, ∞), rising from −6 at x ≈ −1.8 through the origin, where it levels off briefly, to 6 at x ≈ 1.8.","caption":"(a) \\mathit{f}(\\mathit{x}) = \\mathit{x}³ on (−∞, ∞). No absolute maximum. No absolute minimum.","xMin":-6.8,"xMax":6.8,"yMin":-6.8,"yMax":6.8,"unit":16,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"polynomials":[{"coeffs":[0,0,0,1],"from":-1.817,"to":1.817,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of f(x) = 1/(x² + 1) on (−∞, ∞), close to the x-axis far from the origin and rising to a bump at (0, 1).","caption":"(b) \\mathit{f}(\\mathit{x}) = 1/(\\mathit{x}² + 1) on (−∞, ∞). Absolute maximum of 1 at \\mathit{x} = 0. No absolute minimum.","xMin":-3.4,"xMax":3.4,"yMin":-3.4,"yMax":3.4,"unit":26,"grid":false,"tickLabels":true,"rationals":[{"num":[1],"den":[1,0,1],"from":-3,"to":3,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): the graph of f(x) = cos(x) on (−∞, ∞) from x = −2π to 2π, a wave between −1 and 1 with peaks of 1 at x = 0 and ±2π and troughs of −1 at ±π.","caption":"(c) \\mathit{f}(\\mathit{x}) = cos(\\mathit{x}) on (−∞, ∞). Absolute maximum of 1 at \\mathit{x} = 0, ±2\\mathit{π}, ±4\\mathit{π}, …. Absolute minimum of −1 at \\mathit{x} = ±\\mathit{π}, ±3\\mathit{π}, ….","xMin":-6.8,"xMax":6.8,"yMin":-3.4,"yMax":3.4,"xUnit":16,"yUnit":30,"grid":false,"tickLabels":true,"xTickStep":2,"curves":[{"kind":"cosine","from":-6.2832,"to":6.2832,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): the graph of the piecewise function f(x) = 2 − x² for 0 ≤ x < 2 and x − 3 for 2 ≤ x ≤ 4. A downward curve runs from a closed dot at (0, 2) to an open circle at (2, −2); a line segment runs from a closed dot at (2, −1) up to a closed dot at (4, 1).","caption":"(d) \\mathit{f}(\\mathit{x}) = 2 − \\mathit{x}² for 0 ≤ \\mathit{x} < 2 and \\mathit{x} − 3 for 2 ≤ \\mathit{x} ≤ 4. Absolute maximum of 2 at \\mathit{x} = 0. No absolute minimum.","xMin":-2.4,"xMax":4.6,"yMin":-3.4,"yMax":3.4,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":-1,"b":0,"c":2,"from":0,"to":2,"arrows":false}],"segments":[{"from":[2,-1],"to":[4,1]}],"points":[{"at":[0,2]},{"at":[2,-2],"open":true},{"at":[2,-1]},{"at":[4,1]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (e): the graph of f(x) = (x − 2)² on [1, 4], a parabola from a closed dot at (1, 1) down to its lowest point (2, 0) on the x-axis and up to a closed dot at (4, 4).","caption":"(e) \\mathit{f}(\\mathit{x}) = (\\mathit{x} − 2)² on [1, 4]. Absolute maximum of 4 at \\mathit{x} = 4. Absolute minimum of 0 at \\mathit{x} = 2.","xMin":-1.4,"xMax":5.6,"yMin":-1.4,"yMax":5.4,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"b":-4,"c":4,"from":1,"to":4,"arrows":false}],"points":[{"at":[1,1]},{"at":[4,4]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (f): the graph of f(x) = x/(2 − x) on [0, 2), starting at a closed dot at the origin and rising ever more steeply toward a dashed vertical line at x = 2.","caption":"(f) \\mathit{f}(\\mathit{x}) = \\mathit{x}/(2 − \\mathit{x}) on [0, 2). No absolute maximum. Absolute minimum of 0 at \\mathit{x} = 0.","xMin":-1.4,"xMax":5.6,"yMin":-1.4,"yMax":5.4,"unit":26,"grid":false,"tickLabels":true,"rationals":[{"num":[0,1],"den":[2,-1],"from":0,"to":1.6667,"arrows":false}],"segments":[{"from":[2,0],"to":[2,5.4],"dashed":true}],"points":[{"at":[0,0]}]}
{{< /apfigure >}}

*Graphs (a), (b), and (c) show several possibilities for absolute extrema for functions with a domain of $(-\infty,\infty).$ Graphs (d), (e), and (f) show several possibilities for absolute extrema for functions with a domain that is a bounded interval.*

{{< callout type="info" >}}
**Extreme Value Theorem.** If $f$ is a continuous function over the closed, bounded interval $[a,b],$ then there is a point in $[a,b]$ at which $f$ has an absolute maximum over $[a,b]$ and there is a point in $[a,b]$ at which $f$ has an absolute minimum over $[a,b].$
{{< /callout >}}

The proof of the extreme value theorem is beyond the scope of this text. Typically, it is proved in a course on real analysis. There are a couple of key points to note about the statement of this theorem. For the extreme value theorem to apply, the function must be continuous over a closed, bounded interval. If the interval $I$ is open or the function has even one point of discontinuity, the function may not have an absolute maximum or absolute minimum over $I.$ For example, consider the functions shown in graphs (d), (e), and (f) above. All three of these functions are defined over bounded intervals. However, the function in graph (e) is the only one that has both an absolute maximum and an absolute minimum over its domain. The extreme value theorem cannot be applied to the functions in graphs (d) and (f) because neither of these functions is continuous over a closed, bounded interval. Although the function in graph (d) is defined over the closed interval $[0,4],$ the function is discontinuous at $x=2.$ The function has an absolute maximum over $[0,4]$ but does not have an absolute minimum. The function in graph (f) is continuous over the half-open interval $[0,2),$ but is not defined at $x=2,$ and therefore is not continuous over a closed, bounded interval. The function has an absolute minimum over $[0,2),$ but does not have an absolute maximum over $[0,2).$ These two graphs illustrate why a function over a bounded interval may fail to have an absolute maximum and/or absolute minimum.

Before looking at how to find absolute extrema, let’s examine the related concept of local extrema. This idea is useful in determining where absolute extrema occur.

## Local Extrema and Critical Points

Consider the function $f$ shown in the following figure. The graph can be described as two mountains with a valley in the middle. The absolute maximum value of the function occurs at the higher peak, at $x=2.$ However, $x=0$ is also a point of interest. Although $f(0)$ is not the largest value of $f,$ the value $f(0)$ is larger than $f(x)$ for all $x$ near $0.$ We say $f$ has a local maximum at $x=0.$ Similarly, the function $f$ does not have an absolute minimum, but it does have a local minimum at $x=1$ because $f(1)$ is less than $f(x)$ for $x$ near $1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function f defined on (−∞, ∞). The curve rises from below the x-axis to a peak on the y-axis, falls to a valley at x = 1, rises to a higher, pointed peak at x = 2, and then falls in a straight line below the x-axis.","caption":"\\mathit{f}(\\mathit{x}) defined on (−∞, ∞). Local maxima at \\mathit{x} = 0 and \\mathit{x} = 2. Local minimum at \\mathit{x} = 1.","xMin":-1.3,"xMax":3.4,"yMin":-0.8,"yMax":2.8,"unit":55,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false}],"polynomials":[{"coeffs":[1.25,0.0,-2.595211,0.906777,1.222078,-0.483645],"from":-0.95,"to":2,"arrows":false}],"segments":[{"from":[2,2.2],"to":[3.0,-0.4]}],"texts":[{"at":[2.35,1.75],"text":"f(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function $f$ has two local maxima and one local minimum. The local maximum at $x=2$ is also the absolute maximum.*

{{< callout type="info" >}}
**Definition.** A function $f$ has a **local maximum** at $c$ if there exists an open interval $I$ containing $c$ such that $I$ is contained in the domain of $f$ and $f(c)\ge f(x)$ for all $x\in I.$ A function $f$ has a **local minimum** at $c$ if there exists an open interval $I$ containing $c$ such that $I$ is contained in the domain of $f$ and $f(c)\le f(x)$ for all $x\in I.$ A function $f$ has a **local extremum** at $c$ if $f$ has a local maximum at $c$ or $f$ has a local minimum at $c.$
{{< /callout >}}

Note that if $f$ has an absolute extremum at $c$ and $f$ is defined over an interval containing $c,$ then $f(c)$ is also considered a local extremum. If an absolute extremum for a function $f$ occurs at an endpoint, we do not consider that to be a local extremum, but instead refer to that as an endpoint extremum.

Given the graph of a function $f,$ it is sometimes easy to see where a local maximum or local minimum occurs. However, it is not always easy to see, since the interesting features on the graph of a function may not be visible because they occur at a very small scale. Also, we may not have a graph of the function. In these cases, how can we use a formula for a function to determine where these extrema occur?

To answer this question, let’s look at the figure above again. The local extrema occur at $x=0,$ $x=1,$ and $x=2.$ Notice that at $x=0$ and $x=1,$ the derivative $f'(x)=0.$ At $x=2,$ the derivative $f'(x)$ does not exist, since the function $f$ has a corner there. In fact, if $f$ has a local extremum at a point $x=c,$ the derivative $f'(c)$ must satisfy one of the following conditions: either $f'(c)=0$ or $f'(c)$ is undefined. Such a value $c$ is known as a critical number and it is important in finding extreme values for functions.

{{< callout type="info" >}}
**Definition.** Let $c$ be an interior point in the domain of $f.$ We say that $c$ is a **critical number** of $f$ if $f'(c)=0$ or $f'(c)$ is undefined. We call the point $(c,f(c))$ a critical point of $f.$ Note that these two terms are often used interchangeably in this text and elsewhere.
{{< /callout >}}

As mentioned earlier, if $f$ has a local extremum at a point $x=c,$ then $c$ must be a critical number of $f.$ This fact is known as **Fermat’s theorem**.

{{< callout type="info" >}}
**Fermat’s Theorem.** If $f$ has a local extremum at $c$ and $f$ is differentiable at $c,$ then $f'(c)=0.$
{{< /callout >}}

**Proof**

Suppose $f$ has a local extremum at $c$ and $f$ is differentiable at $c.$ We need to show that $f'(c)=0.$ To do this, we will show that $f'(c)\ge0$ and $f'(c)\le0,$ and therefore $f'(c)=0.$ Since $f$ has a local extremum at $c,$ $f$ has a local maximum or local minimum at $c.$ Suppose $f$ has a local maximum at $c.$ The case in which $f$ has a local minimum at $c$ can be handled similarly. There then exists an open interval $I$ such that $f(c)\ge f(x)$ for all $x\in I.$ Since $f$ is differentiable at $c,$ from the definition of the derivative, we know that

$$f'(c)=\lim\limits_{x\to c}\tfrac{f(x)-f(c)}{x-c}.$$

Since this limit exists, both one-sided limits also exist and equal $f'(c).$ Therefore,

$$f'(c)=\lim\limits_{x\to c^+}\tfrac{f(x)-f(c)}{x-c},$$

and

$$f'(c)=\lim\limits_{x\to c^-}\tfrac{f(x)-f(c)}{x-c}.$$

Since $f(c)$ is a local maximum, we see that $f(x)-f(c)\le0$ for $x$ near $c.$ Therefore, for $x$ near $c,$ but $x>c,$ we have $\tfrac{f(x)-f(c)}{x-c}\le0.$ From the first of the two one-sided limits above, we conclude that $f'(c)\le0.$ Similarly, it can be shown that $f'(c)\ge0.$ Therefore, $f'(c)=0.$

□

From Fermat’s theorem, we conclude that if $f$ has a local extremum at $c,$ then either $f'(c)=0$ or $f'(c)$ is undefined. In other words, local extrema can only occur at critical points.

Note this theorem does not claim that a function $f$ must have a local extremum at a critical point. Rather, it states that critical points are candidates for local extrema. For example, consider the function $f(x)=x^3.$ We have $f'(x)=3x^2=0$ when $x=0.$ Therefore, $x=0$ is a critical number. However, $f(x)=x^3$ is increasing over $(-\infty,\infty),$ and thus $f$ does not have a local extremum at $x=0.$ In the figure below, we see several different possibilities for critical points. In some of these cases, the functions have local extrema at critical points, whereas in other cases the functions do not. Note that these graphs do not show all possibilities for the behavior of a function at a critical point.

{{< apfigure kind="graph" >}}
{"xMin":-2.6,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"c"}],"ariaLabel":"Panel (a): a small downward-opening arch whose top is directly above c on the x-axis, with a dashed horizontal line touching the top of the arch.","caption":"(a) Local maximum at \\mathit{c}","quadratics":[{"a":-1.49,"b":2.98,"c":-0.09,"from":0.14,"to":1.86,"arrows":false}],"segments":[{"from":[0.22,1.4],"to":[1.78,1.4],"dashed":true}],"texts":[{"at":[0.5,2.6],"text":"f′(c) = 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.6,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"c"}],"ariaLabel":"Panel (b): a curve rising, concave up, to a sharp pointed peak directly above c, then falling, concave up, on the other side; a dashed vertical line runs from c up to the peak.","caption":"(b) Local maximum at \\mathit{c}","polylines":[{"through":[[-0.5,0.3495],[-0.45,0.3745],[-0.4,0.4],[-0.35,0.426],[-0.3,0.4524],[-0.25,0.4794],[-0.2,0.5068],[-0.15,0.5349],[-0.1,0.5636],[-0.05,0.5929],[-0.0,0.623],[0.05,0.6538],[0.1,0.6855],[0.15,0.718],[0.2,0.7515],[0.25,0.786],[0.3,0.8218],[0.35,0.8588],[0.4,0.8973],[0.45,0.9374],[0.5,0.9795],[0.55,1.0236],[0.6,1.0703],[0.65,1.12],[0.7,1.1734],[0.75,1.2315],[0.8,1.2957],[0.85,1.3687],[0.9,1.4552],[0.905,1.4649],[0.91,1.4749],[0.915,1.4852],[0.92,1.4958],[0.925,1.5067],[0.93,1.518],[0.935,1.5297],[0.94,1.5419],[0.945,1.5546],[0.95,1.5679],[0.955,1.5818],[0.96,1.5966],[0.965,1.6123],[0.97,1.6292],[0.975,1.6476],[0.98,1.6679],[0.985,1.6909],[0.99,1.7183],[0.995,1.7539],[1.0,1.84]]},{"through":[[1.0,1.84],[1.005,1.7539],[1.01,1.7183],[1.015,1.6909],[1.02,1.6679],[1.025,1.6476],[1.03,1.6292],[1.035,1.6123],[1.04,1.5966],[1.045,1.5818],[1.05,1.5679],[1.055,1.5546],[1.06,1.5419],[1.065,1.5297],[1.07,1.518],[1.075,1.5067],[1.08,1.4958],[1.085,1.4852],[1.09,1.4749],[1.095,1.4649],[1.1,1.4552],[1.15,1.3687],[1.2,1.2957],[1.25,1.2315],[1.3,1.1734],[1.35,1.12],[1.4,1.0703],[1.45,1.0236],[1.5,0.9795],[1.55,0.9374],[1.6,0.8973],[1.65,0.8588],[1.7,0.8218],[1.75,0.786],[1.8,0.7515],[1.85,0.718],[1.9,0.6855],[1.95,0.6538],[2.0,0.623],[2.05,0.5929],[2.1,0.5636],[2.15,0.5349],[2.2,0.5068],[2.25,0.4794],[2.3,0.4524],[2.35,0.426],[2.4,0.4],[2.45,0.3745],[2.5,0.3495]]}],"segments":[{"from":[1,0],"to":[1,1.84],"dashed":true}],"texts":[{"at":[0.6,2.6],"text":"\\mathit{f}′(\\mathit{c}) is undefined","anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.6,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"c"}],"ariaLabel":"Panel (c): a V shape whose lowest point, a corner, is directly above c.","caption":"(c) Local minimum at \\mathit{c}","polylines":[{"through":[[0.18,1.9],[1,0.6],[1.82,1.9]]}],"texts":[{"at":[0.6,2.6],"text":"\\mathit{f}′(\\mathit{c}) is undefined","anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.6,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"c"}],"ariaLabel":"Panel (d): an increasing S-shaped curve that levels off to a horizontal tangent directly above c, shown as a dashed horizontal line, and then keeps rising.","caption":"(d) No local extremum at \\mathit{c}","polynomials":[{"coeffs":[-0.9200000000000002,6.300000000000001,-6.300000000000001,2.1],"from":0.3,"to":1.7,"arrows":false}],"segments":[{"from":[0.25,1.18],"to":[1.6,1.18],"dashed":true}],"texts":[{"at":[0.55,2.6],"text":"f′(c) = 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.6,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"c"}],"ariaLabel":"Panel (e): an increasing curve that becomes vertical directly above c, where a dashed vertical line passes through it, and then keeps rising.","caption":"(e) No local extremum at \\mathit{c}","curves":[{"kind":"cbrt","a":0.8,"h":1,"k":0.9,"from":0.3,"to":1.7,"arrows":false}],"segments":[{"from":[1,0],"to":[1,1.85],"dashed":true}],"texts":[{"at":[0.6,2.6],"text":"\\mathit{f}′(\\mathit{c}) is undefined","anchor":"start"}]}
{{< /apfigure >}}

*(a–e) A function $f$ has a critical number at $c$ if $f'(c)=0$ or $f'(c)$ is undefined. A function may or may not have a local extremum at a critical point.*

Later in this chapter we look at analytical methods for determining whether a function actually has a local extremum at a critical point. For now, let’s turn our attention to finding critical points. We will use graphical observations to determine whether a critical point is associated with a local extremum.

### Example: Locating Critical Points

For each of the following functions, find all critical points. Use a graphing utility to determine whether the function has a local extremum at each of the critical points.

a. $f(x)=\tfrac{1}{3}x^3-\tfrac{5}{2}x^2+4x$

b. $f(x)=(x^2-1)^3$

c. $f(x)=\tfrac{4x}{1+x^2}$

**Solution**

a. The derivative $f'(x)=x^2-5x+4$ is defined for all real numbers $x.$ Therefore, we only need to find the values for $x$ where $f'(x)=0.$ Since $f'(x)=x^2-5x+4=(x-4)(x-1),$ the critical numbers are $x=1$ and $x=4.$ From the graph of $f$ below, we see that $f$ has a local maximum at $x=1$ and a local minimum at $x=4.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = (1/3)x³ − (5/2)x² + 4x, rising from the lower left through the origin to a local maximum near (1, 1.8), falling to a local minimum near (4, −2.7), and then rising steeply.","xMin":-4.6,"xMax":7,"yMin":-6.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"yTickOffset":14,"polynomials":[{"coeffs":[0,4,-2.5,0.3333333333333333],"from":-0.914,"to":5.84,"arrows":false}],"texts":[{"at":[0.6,-4.3],"text":"f(x) = (1/3)x³ − (5/2)x² + 4x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function has a local maximum and a local minimum.*

b. Using the chain rule, we see the derivative is

$$f'(x)=3(x^2-1)^2(2x)=6x(x^2-1)^2.$$

Therefore, $f$ has critical points when $x=0$ and when $x^2-1=0.$ We conclude that the critical numbers are $x=0,\pm1.$ From the graph of $f$ below, we see that $f$ has a local (and absolute) minimum at $x=0,$ but does not have a local extremum at $x=1$ or $x=-1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = (x² − 1)³, which comes down steeply to the x-axis at x = −1, flattens there, dips to a lowest point (0, −1), rises to flatten again on the x-axis at x = 1, and then climbs steeply.","xMin":-2.4,"xMax":2.4,"yMin":-2.4,"yMax":3.4,"unit":40,"grid":false,"tickLabels":true,"polynomials":[{"coeffs":[-1,0,3,0,-3,0,1],"from":-1.5628,"to":1.5628,"arrows":false}],"texts":[{"at":[1.62,0.9],"text":"f(x) = (x² − 1)³","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function has three critical numbers: $x=0,$ $x=1,$ and $x=-1.$ The function has a local (and absolute) minimum at $x=0,$ but does not have extrema at the other two critical points.*

c. By the quotient rule, we see that the derivative is

$$f'(x)=\tfrac{(1+x^2)(4)-4x(2x)}{(1+x^2)^2}=\tfrac{4-4x^2}{(1+x^2)^2}.$$

The derivative is defined everywhere. Therefore, we only need to find values for $x$ where $f'(x)=0.$ Solving $f'(x)=0,$ we see that $4-4x^2=0,$ which implies $x=\pm1.$ Therefore, the critical numbers are $x=\pm1.$ From the graph of $f$ below, we see that $f$ has an absolute maximum at $x=1$ and an absolute minimum at $x=-1.$ Hence, $f$ has a local maximum at $x=1$ and a local minimum at $x=-1.$ (Note that if $f$ has an absolute extremum over an interval $I$ at a point $c$ that is not an endpoint of $I,$ then $f$ has a local extremum at $c.$)

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 4x/(1 + x²) from x = −3 to 3, falling to a lowest point (−1, −2), rising through the origin to a highest point (1, 2), and then falling gently toward the x-axis.","xMin":-3.4,"xMax":3.4,"yMin":-3.4,"yMax":3.4,"unit":32,"grid":false,"tickLabels":true,"rationals":[{"num":[0,4],"den":[1,0,1],"from":-3,"to":3,"arrows":false}],"texts":[{"at":[1.2,2.55],"text":"f(x) = 4x/(1 + x²)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function has an absolute maximum and an absolute minimum.*

{{< fillin
  question="Find all critical points for $f(x)=x^3-\tfrac{1}{2}x^2-2x+1.$ Enter every critical number, separated by commas. Enter the exact values."
  answer="-\frac{2}{3},1"
  answerMode="unordered"
  answerForm="lowest-terms"
  answerDisplay="$x=-\tfrac{2}{3},$ $x=1$"
  hint="Calculate $f'(x).$"
>}}

## Locating Absolute Extrema

The extreme value theorem states that a continuous function over a closed, bounded interval has an absolute maximum and an absolute minimum. As shown in the six graphs of absolute extrema above, one or both of these absolute extrema could occur at an endpoint. If an absolute extremum does not occur at an endpoint, however, it must occur at an interior point, in which case the absolute extremum is a local extremum. Therefore, by Fermat’s theorem, the point $c$ at which the local extremum occurs must be a critical point. We summarize this result in the following theorem.

{{< callout type="info" >}}
**Location of Absolute Extrema.** Let $f$ be a continuous function over a closed, bounded interval $I.$ The absolute maximum of $f$ over $I$ and the absolute minimum of $f$ over $I$ must occur at endpoints of $I$ or at critical points of $f$ in $I.$
{{< /callout >}}

With this idea in mind, let’s examine a procedure for locating absolute extrema.

{{< callout type="info" >}}
**Problem-Solving Strategy: Locating Absolute Extrema over a Closed Interval**

Consider a continuous function $f$ defined over the closed interval $[a,b].$

1. Evaluate $f$ at the endpoints $x=a$ and $x=b.$
2. Find all critical points of $f$ that lie over the interval $(a,b)$ and evaluate $f$ at those critical points.
3. Compare all values found in (1) and (2). From the Location of Absolute Extrema theorem, the absolute extrema must occur at endpoints or critical points. Therefore, the largest of these values is the absolute maximum of $f.$ The smallest of these values is the absolute minimum of $f.$
{{< /callout >}}

Now let’s look at how to use this strategy to find the absolute maximum and absolute minimum values for continuous functions.

### Example: Locating Absolute Extrema

For each of the following functions, find the absolute maximum and absolute minimum over the specified interval and state where those values occur.

a. $f(x)=-x^2+3x-2$ over $[1,3].$

b. $f(x)=x^2-3x^{2/3}$ over $[0,2].$

**Solution**

a. Step 1. Evaluate $f$ at the endpoints $x=1$ and $x=3.$

$$f(1)=0\ \text{and}\ f(3)=-2$$

Step 2. Since $f'(x)=-2x+3,$ $f'$ is defined for all real numbers $x.$ Therefore, there are no critical points where the derivative is undefined. It remains to check where $f'(x)=0.$ Since $f'(x)=-2x+3=0$ at $x=\tfrac{3}{2}$ and $\tfrac{3}{2}$ is in the interval $[1,3],$ $f\left(\tfrac{3}{2}\right)$ is a candidate for an absolute extremum of $f$ over $[1,3].$ We evaluate $f\left(\tfrac{3}{2}\right)$ and find

$$f\left(\tfrac{3}{2}\right)=\tfrac{1}{4}.$$

Step 3. We set up the following table to compare the values found in steps 1 and 2.

| $x$ | $f(x)$ | Conclusion |
| :--- | :--- | :--- |
| $1$ | $0$ | |
| $\tfrac{3}{2}$ | $\tfrac{1}{4}$ | Absolute maximum |
| $3$ | $-2$ | Absolute minimum |

From the table, we find that the absolute maximum of $f$ over the interval $[1,3]$ is $\tfrac{1}{4},$ and it occurs at $x=\tfrac{3}{2}.$ The absolute minimum of $f$ over the interval $[1,3]$ is $-2,$ and it occurs at $x=3$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = −x² + 3x − 2 over [1, 3], a downward arch from the point (1, 0) up to its highest point (3/2, 1/4) and down to the point (3, −2).","xMin":-1.4,"xMax":3.6,"yMin":-3.4,"yMax":1.4,"unit":52,"grid":false,"tickLabels":true,"quadratics":[{"a":-1,"b":3,"c":-2,"from":1,"to":3,"arrows":false}],"points":[{"at":[1,0],"label":"(1, 0)","labelSide":"nw"},{"at":[1.5,0.25],"label":"(3/2, 1/4)","labelSide":"n"},{"at":[3,-2],"label":"(3, −2)","labelSide":"e"}],"texts":[{"at":[2.75,-1.05],"text":"f(x) = −x² + 3x − 2","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function has both an absolute maximum and an absolute minimum.*

b. Step 1. Evaluate $f$ at the endpoints $x=0$ and $x=2.$

$$f(0)=0\ \text{and}\ f(2)=4-3\sqrt[3]{4}\approx-0.762$$

Step 2. The derivative of $f$ is given by

$$f'(x)=2x-\tfrac{2}{x^{1/3}}=\tfrac{2x^{4/3}-2}{x^{1/3}}$$

for $x\ne0.$ The derivative is zero when $2x^{4/3}-2=0,$ which implies $x=\pm1.$ The derivative is undefined at $x=0.$ Therefore, the critical numbers of $f$ are $x=0,1,-1.$ The point $x=0$ is an endpoint, so we already evaluated $f(0)$ in step 1. The point $x=-1$ is not in the interval of interest, so we need only evaluate $f(1).$ We find that

$$f(1)=-2.$$

Step 3. We compare the values found in steps 1 and 2, in the following table.

| $x$ | $f(x)$ | Conclusion |
| :--- | :--- | :--- |
| $0$ | $0$ | Absolute maximum |
| $1$ | $-2$ | Absolute minimum |
| $2$ | $-0.762$ | |

We conclude that the absolute maximum of $f$ over the interval $[0,2]$ is zero, and it occurs at $x=0.$ The absolute minimum is $-2,$ and it occurs at $x=1$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x² − 3x^(2/3) over [0, 2], starting at the point (0, 0) with a vertical tangent, falling to its lowest point (1, −2), and rising to the point (2, −0.762).","xMin":-1.4,"xMax":3.6,"yMin":-3.4,"yMax":2.4,"unit":52,"grid":false,"tickLabels":true,"polylines":[{"through":[[0.0,0.0],[0.0005,-0.0189],[0.002,-0.0476],[0.005,-0.0877],[0.01,-0.1391],[0.0175,-0.2019],[0.025,-0.2559],[0.05,-0.4047],[0.075,-0.5279],[0.1,-0.6363],[0.125,-0.7344],[0.15,-0.8244],[0.175,-0.908],[0.2,-0.986],[0.225,-1.0592],[0.25,-1.1281],[0.275,-1.193],[0.3,-1.2544],[0.325,-1.3125],[0.35,-1.3674],[0.375,-1.4194],[0.4,-1.4687],[0.425,-1.5152],[0.45,-1.5592],[0.475,-1.6007],[0.5,-1.6399],[0.525,-1.6767],[0.55,-1.7114],[0.575,-1.7438],[0.6,-1.7741],[0.625,-1.8024],[0.65,-1.8286],[0.675,-1.8528],[0.7,-1.8751],[0.725,-1.8955],[0.75,-1.9139],[0.775,-1.9306],[0.8,-1.9453],[0.825,-1.9583],[0.85,-1.9695],[0.875,-1.9789],[0.9,-1.9865],[0.925,-1.9924],[0.95,-1.9966],[0.975,-1.9992],[1.0,-2.0],[1.025,-1.9992],[1.05,-1.9967],[1.075,-1.9926],[1.1,-1.9868],[1.125,-1.9794],[1.15,-1.9705],[1.175,-1.9599],[1.2,-1.9477],[1.225,-1.934],[1.25,-1.9187],[1.275,-1.9018],[1.3,-1.8834],[1.325,-1.8635],[1.35,-1.842],[1.375,-1.8189],[1.4,-1.7944],[1.425,-1.7683],[1.45,-1.7408],[1.475,-1.7117],[1.5,-1.6811],[1.525,-1.649],[1.55,-1.6155],[1.575,-1.5805],[1.6,-1.5439],[1.625,-1.506],[1.65,-1.4665],[1.675,-1.4256],[1.7,-1.3832],[1.725,-1.3394],[1.75,-1.2941],[1.775,-1.2474],[1.8,-1.1992],[1.825,-1.1496],[1.85,-1.0985],[1.875,-1.046],[1.9,-0.9921],[1.925,-0.9368],[1.95,-0.88],[1.975,-0.8218],[2.0,-0.7622]]}],"points":[{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[1,-2],"label":"(1, −2)","labelSide":"s"},{"at":[2,-0.762],"label":"(2, −0.762)","labelSide":"e"}],"texts":[{"at":[1.25,0.55],"text":"f(x) = x^{2} − 3x^{2/3}","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This function has an absolute maximum at an endpoint of the interval.*

The absolute maximum:

{{< fillin
  question="Find the absolute maximum and absolute minimum of $f(x)=x^2-4x+3$ over the interval $[1,4].$ Enter the absolute maximum."
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$3$"
  hint="Look for critical points. Evaluate $f$ at all critical points and at the endpoints."
>}}

{{< fillin
  question="Find the absolute maximum and absolute minimum of $f(x)=x^2-4x+3$ over the interval $[1,4].$ Enter the $x$-value(s) where the absolute maximum occurs, separated by commas."
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=4$"
  hint="Look for critical points. Evaluate $f$ at all critical points and at the endpoints."
>}}

The absolute minimum:

{{< fillin
  question="Find the absolute maximum and absolute minimum of $f(x)=x^2-4x+3$ over the interval $[1,4].$ Enter the absolute minimum."
  answer="-1"
  answerForm="decimal-or-fraction"
  answerDisplay="$-1$"
  hint="Look for critical points. Evaluate $f$ at all critical points and at the endpoints."
>}}

{{< fillin
  question="Find the absolute maximum and absolute minimum of $f(x)=x^2-4x+3$ over the interval $[1,4].$ Enter the $x$-value(s) where the absolute minimum occurs, separated by commas."
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=2$"
  hint="Look for critical points. Evaluate $f$ at all critical points and at the endpoints."
>}}

At this point, we know how to locate absolute extrema for continuous functions over closed intervals. We have also defined local extrema and determined that if a function $f$ has a local extremum at a point $c,$ then $c$ must be a critical number of $f.$ However, $c$ being a critical point is not a sufficient condition for $f$ to have a local extremum at $c.$ Later in this chapter, we show how to determine whether a function actually has a local extremum at a critical point. First, however, we need to introduce the Mean Value Theorem, which will help as we analyze the behavior of the graph of a function.

## Key concepts

- A function may have both an absolute maximum and an absolute minimum, have just one absolute extremum, or have no absolute maximum or absolute minimum.
- If a function has a local extremum, the point at which it occurs must be a critical point. However, a function need not have a local extremum at a critical point.
- A continuous function over a closed, bounded interval has an absolute maximum and an absolute minimum. Each extremum occurs at a critical point or an endpoint.

## Key terms

- **absolute extremum** — if $f$ has an absolute maximum or absolute minimum at $c,$ we say $f$ has an absolute extremum at $c$
- **absolute maximum** — if $f(c)\ge f(x)$ for all $x$ in the domain of $f,$ we say $f$ has an absolute maximum at $c$
- **absolute minimum** — if $f(c)\le f(x)$ for all $x$ in the domain of $f,$ we say $f$ has an absolute minimum at $c$
- **critical point** — if $c$ is a critical number of $f,$ the point $(c,f(c))$ is a critical point of $f$
- **critical number** — if $f'(c)=0$ or $f'(c)$ is undefined, we say that $c$ is a critical number of $f$
- **extreme value theorem** — if $f$ is a continuous function over a finite, closed interval, then $f$ has an absolute maximum and an absolute minimum
- **Fermat’s theorem** — if $f$ has a local extremum at $c,$ then $c$ is a critical point of $f$
- **local extremum** — if $f$ has a local maximum or local minimum at $c,$ we say $f$ has a local extremum at $c$
- **local maximum** — if there exists an open interval $I$ containing $c$ and contained in the domain of $f$ such that $f(c)\ge f(x)$ for all $x\in I,$ we say $f$ has a local maximum at $c$
- **local minimum** — if there exists an open interval $I$ containing $c$ and contained in the domain of $f$ such that $f(c)\le f(x)$ for all $x\in I,$ we say $f$ has a local minimum at $c$

*Source note:* the source’s entry for critical point reads “the point $(c,f(c))$ a critical point of $f$,” without saying what $c$ is, and its entries for local maximum and local minimum say only “an interval $I$”; the three entries are written here to match the section’s definitions, in which $c$ is a critical number and $I$ is an open interval that contains $c$ and lies in the domain of $f.$

## Practice

### Define absolute extrema

{{< multiplechoice
  question="Can you have a finite absolute maximum for $y=ax^3+bx^2+cx+d$ over $(-\infty,\infty)$ assuming $a$ is non-zero?"
  answer="no"
  hint="Think about what $y$ does as $x\to\infty$ and as $x\to-\infty$ when $a\ne0.$"
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Graph the function $y=e^{ax}.$ For which values of $a,$ on any infinite domain, will you have an absolute minimum and absolute maximum? Enter the value of $a.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$a=0$"
  hint="Consider how $e^{ax}$ behaves as $x$ grows without bound in either direction when $a>0,$ when $a<0,$ and when $a=0.$"
>}}

{{< multiplechoice
  question="Find the local and/or absolute extrema for the function $y=\tfrac{1}{(x-x^2)}$ over the specified domain $(0,1).$"
  answer="absolute minimum of $4$ at $x=\tfrac{1}{2};$ no absolute maximum"
  hint="Find where $y'=0,$ evaluate $y$ there, and look at what $y$ does as $x$ approaches $0$ and $1.$"
>}}
absolute maximum of $\tfrac{1}{4}$ at $x=\tfrac{1}{2};$ no absolute minimum
absolute minimum of $4$ at $x=\tfrac{1}{2};$ no absolute maximum
absolute maximum of $4$ at $x=\tfrac{1}{2};$ no absolute minimum
absolute minimum of $\tfrac{1}{4}$ at $x=\tfrac{1}{2};$ no absolute maximum
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the local and absolute minima and maxima for the function $y=x^2+4x+5$ over $(-\infty,\infty).$"
  answer="absolute minimum of $1$ at $x=-2;$ no absolute maximum"
  hint="Find the critical number from $y'=0,$ evaluate $y$ there, and consider what $y$ does as $x\to\pm\infty.$"
>}}
absolute maximum of $1$ at $x=-2;$ no absolute minimum
absolute minimum of $17$ at $x=2;$ no absolute maximum
absolute minimum of $1$ at $x=-2;$ no absolute maximum
absolute maximum of $17$ at $x=2;$ no absolute minimum
{{< /multiplechoice >}}

{{< fillin
  question="A ball is thrown into the air and its position is given by $h(t)=-4.9t^2+60t+5$ m. Find the height at which the ball stops ascending. How long after it is thrown does this happen? Enter the height in meters, as an exact fraction."
  answer="\frac{9245}{49}"
  answerForm="lowest-terms"
  answerDisplay="$h=\tfrac{9{,}245}{49}$ m"
  hint="Find the time at which $h'(t)=0,$ and evaluate $h$ at that time."
>}}

{{< fillin
  question="A ball is thrown into the air and its position is given by $h(t)=-4.9t^2+60t+5$ m. Find the height at which the ball stops ascending. How long after it is thrown does this happen? Enter the time in seconds, as an exact fraction."
  answer="\frac{300}{49}"
  answerForm="lowest-terms"
  answerDisplay="$t=\tfrac{300}{49}$ s"
  hint="The ball stops ascending at the instant its velocity $h'(t)$ is zero."
>}}

{{< multiplechoice
  question="Does the function $f(x)=x^3-3x$ have an absolute maximum over the interval $[0,2]$?"
  answer="yes"
  hint="Consider which result of this section guarantees absolute extrema, and check its hypotheses for this function and this interval."
>}}
yes
no
{{< /multiplechoice >}}

### Define local extrema

{{< multiplechoice
  question="Find the local and absolute minima and maxima for the function $y=3x^4+8x^3-18x^2$ over $(-\infty,\infty).$"
  answer="absolute minimum of $-135$ at $x=-3;$ local maximum of $0$ at $x=0;$ local minimum of $-7$ at $x=1$"
  hint="Find the critical numbers from $y'=0,$ compare the values of $y$ there, and consider what $y$ does as $x\to\pm\infty.$"
>}}
local maximum of $0$ at $x=0;$ absolute minimum of $-7$ at $x=1$
absolute minimum of $-135$ at $x=-3;$ absolute maximum of $0$ at $x=0;$ local minimum of $-7$ at $x=1$
absolute maximum of $0$ at $x=0;$ absolute minimum of $-7$ at $x=1$
absolute minimum of $-135$ at $x=-3;$ local maximum of $0$ at $x=0;$ local minimum of $-7$ at $x=1$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the local and absolute minima and maxima for the function $y=\tfrac{x^2+x+6}{x-1}$ over $(-\infty,\infty).$"
  answer="local maximum of $3-4\sqrt{2}$ at $x=1-2\sqrt{2};$ local minimum of $3+4\sqrt{2}$ at $x=1+2\sqrt{2};$ no absolute extrema"
  hint="Use the quotient rule to find where $y'=0,$ and consider what $y$ does near $x=1$ and as $x\to\pm\infty.$"
>}}
local maximum of $3-4\sqrt{2}$ at $x=1-2\sqrt{2};$ local minimum of $3+4\sqrt{2}$ at $x=1+2\sqrt{2};$ no absolute extrema
absolute minimum of $3-4\sqrt{2}$ at $x=1-2\sqrt{2};$ absolute maximum of $3+4\sqrt{2}$ at $x=1+2\sqrt{2}$
local minimum of $3-4\sqrt{2}$ at $x=1-2\sqrt{2};$ local maximum of $3+4\sqrt{2}$ at $x=1+2\sqrt{2};$ no absolute extrema
local maximum of $3+4\sqrt{2}$ at $x=1+2\sqrt{2};$ no absolute extrema
{{< /multiplechoice >}}

For the following exercises, determine where the local and absolute maxima and minima occur on the graph given. Assume the graph represents the entirety of each function. For any extrema located at an endpoint, approximate the $x$-value.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function on a closed interval from about x = −2.3 to x = 3. It starts at height 10, drops steeply to a low point near (−2, −11.5), rises to a peak near (−1, 4.9), falls slowly through about (0, 3.4) to a shallow valley near (1, 2), rises to a peak near (2, 6.8), and then falls steeply to its right end near (3, −20).","xMin":-3.4,"xMax":3.4,"yMin":-22,"yMax":12,"xUnit":46,"yUnit":8,"grid":false,"tickLabels":true,"yTickStep":5,"polynomials":[{"coeffs":[3.4,-0.143278,-0.626852,-3.711134,1.548264,2.770028,-1.015972,-0.358542,0.14456,-0.007074],"from":-2.3103,"to":3,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has a local minimum, separated by commas."
  answer="-2,1"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-2$ and $x=1$"
  hint="Look for valleys inside the interval: points lower than every nearby point on both sides. An endpoint does not count."
>}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has a local maximum, separated by commas."
  answer="-1,2"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-1$ and $x=2$"
  hint="Look for peaks inside the interval: points higher than every nearby point on both sides. An endpoint does not count."
>}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has an absolute minimum, separated by commas."
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=3$"
  hint="Find the lowest point of the whole graph, checking both endpoints."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function on a closed interval from about x = −2.55 to x = 2.55, symmetric about the y-axis. It starts at height 1, falls to a low point near (−2, −1.2), rises to a peak near (−1, 0.27), dips to a flat low point near (0, 0.1), rises to a peak near (1, 0.27), falls to a low point near (2, −1.2), and rises to height 1 at its right end.","xMin":-3.4,"xMax":3.4,"yMin":-2.2,"yMax":1.2,"xUnit":46,"yUnit":80,"grid":false,"tickLabels":true,"yTickStep":0.5,"polynomials":[{"coeffs":[0.1,0.0,0.13507,0.0,0.316353,0.0,-0.364127,0.0,0.088915,0.0,-0.006211],"from":-2.55,"to":2.55,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has an absolute minimum, separated by commas."
  answer="-2,2"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-2$ and $x=2$"
  hint="Find the lowest point of the whole graph, checking both endpoints."
>}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has a local minimum, separated by commas."
  answer="-2,0,2"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-2,$ $x=0,$ and $x=2$"
  hint="Look for valleys inside the interval: points lower than every nearby point on both sides. An endpoint does not count."
>}}

{{< fillin
  question="For the graph above, enter the $x$-value(s) where the function has a local maximum, separated by commas."
  answer="-1,1"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-1$ and $x=1$"
  hint="Look for peaks inside the interval: points higher than every nearby point on both sides. An endpoint does not count."
>}}

### Explain how to find the critical points of a function over a closed interval

{{< multiplechoice
  question="Find the critical numbers in the domain of the function $y=4\sqrt{x}-x^2.$"
  answer="$x=1$"
  hint="Find where $y'$ is zero or undefined, and keep only the numbers that are interior points of the domain."
>}}
$x=0$
$x=1$
$x=0$ and $x=1$
none
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the critical numbers in the domain of the function $y=\ln(x-2).$"
  answer="none"
  hint="Find where $y'$ is zero or undefined, and keep only the numbers that are interior points of the domain."
>}}
$x=2$
$x=3$
$x=2$ and $x=3$
none
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the critical numbers in the domain of the function $y=\tfrac{x^2-1}{x^2+2x-3}.$"
  answer="none"
  hint="Find where $y'$ is zero or undefined, and keep only the numbers that are interior points of the domain."
>}}
$x=-3$
$x=-1$
$x=-3$ and $x=1$
none
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the critical numbers in the domain of the function $y=x+\tfrac{1}{x}.$"
  answer="$x=-1$ and $x=1$"
  hint="Find where $y'$ is zero or undefined, and keep only the numbers that are interior points of the domain."
>}}
$x=-1$ and $x=1$
$x=1$
$x=-1,$ $x=0,$ and $x=1$
none
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the critical points, maxima, and minima for the piecewise function $y=\begin{cases}x^2+1 & x\le1\\ x^2-4x+5 & x>1\end{cases}$"
  answer="absolute minima of $1$ at $x=0$ and $x=2;$ local maximum of $2$ at $x=1$"
  hint="Find where the derivative of each piece is zero, check the point $x=1$ where the pieces meet, and compare the values of $y$ at all of these points."
>}}
absolute minimum of $1$ at $x=0$ only; local maximum of $2$ at $x=1$
absolute minima of $1$ at $x=0$ and $x=2;$ absolute maximum of $2$ at $x=1$
absolute minima of $1$ at $x=0$ and $x=2;$ local maximum of $2$ at $x=1$
absolute minimum of $1$ at $x=0$ only; absolute maximum of $2$ at $x=1$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the critical points of the generic function $y=(x-1)^a,$ given that $a>1$ and $a$ is an integer. Are they maxima, minima, or neither? State the necessary conditions."
  answer="no maximum or minimum if $a$ is odd; minimum at $x=1$ if $a$ is even"
  hint="Find where $y'$ is zero, then test the sign of $y'$ on each side of that point when $a$ is odd and when $a$ is even."
>}}
no maximum or minimum if $a$ is even; minimum at $x=1$ if $a$ is odd
no maximum or minimum if $a$ is odd; minimum at $x=1$ if $a$ is even
no maximum or minimum if $a$ is even; maximum at $x=1$ if $a$ is odd
no maximum or minimum if $a$ is odd; maximum at $x=1$ if $a$ is even
{{< /multiplechoice >}}

### Describe how to use critical points to locate absolute extrema over a closed interval

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=x^2+\tfrac{2}{x}$ over the specified domain $[1,4].$ Enter the absolute maximum."
  answer="\frac{33}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{33}{2}$"
  hint="Evaluate $y$ at the endpoints and at every critical point in $[1,4],$ then compare the values."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=x^2+\tfrac{2}{x}$ over the specified domain $[1,4].$ Enter the $x$-value(s) where the absolute maximum occurs, separated by commas."
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=4$"
  hint="Evaluate $y$ at the endpoints and at every critical point in $[1,4],$ then compare the values."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=x^2+\tfrac{2}{x}$ over the specified domain $[1,4].$ Enter the absolute minimum."
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$3$"
  hint="Evaluate $y$ at the endpoints and at every critical point in $[1,4],$ then compare the values."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=x^2+\tfrac{2}{x}$ over the specified domain $[1,4].$ Enter the $x$-value(s) where the absolute minimum occurs, separated by commas."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=1$"
  hint="Evaluate $y$ at the endpoints and at every critical point in $[1,4],$ then compare the values."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=\sin x+\cos x$ over the specified domain $[0,2\pi].$ Enter the absolute maximum. Enter the exact value."
  answer="\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{2}$"
  hint="Find the critical points in $[0,2\pi]$ by solving $y'=0,$ then compare $y$ at those points and at the endpoints."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=\sin x+\cos x$ over the specified domain $[0,2\pi].$ Enter the $x$-value(s) where the absolute maximum occurs, separated by commas. Enter the exact value(s)."
  answer="\frac{\pi}{4}"
  answerForm="radians single-term"
  answerDisplay="$x=\tfrac{\pi}{4}$"
  hint="Find the critical points in $[0,2\pi]$ by solving $y'=0,$ then compare $y$ at those points and at the endpoints."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=\sin x+\cos x$ over the specified domain $[0,2\pi].$ Enter the absolute minimum. Enter the exact value."
  answer="-\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$-\sqrt{2}$"
  hint="Find the critical points in $[0,2\pi]$ by solving $y'=0,$ then compare $y$ at those points and at the endpoints."
>}}

{{< fillin
  question="Find the local and/or absolute extrema for the function $y=\sin x+\cos x$ over the specified domain $[0,2\pi].$ Enter the $x$-value(s) where the absolute minimum occurs, separated by commas. Enter the exact value(s)."
  answer="\frac{5\pi}{4}"
  answerForm="radians single-term"
  answerDisplay="$x=\tfrac{5\pi}{4}$"
  hint="Find the critical points in $[0,2\pi]$ by solving $y'=0,$ then compare $y$ at those points and at the endpoints."
>}}

{{< multiplechoice
  question="Find the local and/or absolute extrema for the function $y=|x+1|+|x-1|$ over the specified domain $[-3,2].$"
  answer="absolute maximum of $6$ at $x=-3;$ absolute minimum of $2$ at every $x$ with $-1\le x\le1$"
  hint="Write $y$ without absolute value bars on each of the intervals $[-3,-1],$ $[-1,1],$ and $[1,2],$ then compare the values."
>}}
absolute maximum of $4$ at $x=2;$ absolute minimum of $2$ at every $x$ with $-1\le x\le1$
absolute maximum of $6$ at $x=-3;$ absolute minimum of $2$ at $x=-1$ and $x=1$ only
absolute maximum of $4$ at $x=2;$ absolute minimum of $2$ at $x=-1$ and $x=1$ only
absolute maximum of $6$ at $x=-3;$ absolute minimum of $2$ at every $x$ with $-1\le x\le1$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.3: Maxima and Minima](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window and drawn in one color; the six graphs of absolute extrema and the five graphs of critical points are set as separate figures, each carrying its source label as a caption; the generic curves (the two-mountain function, the five critical-point sketches, and the graphs of the two graph-reading exercises) are fitted to formulas read off the source art. The key terms “critical point,” “local maximum,” and “local minimum” are completed from the section’s definitions (a note marks them). Theorem and equation numbers are dropped, and cross-references to numbered figures, equations, and theorems are reworded to point to them in place. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the yes-or-no exercise asks only for the verdict, not the graphical explanation; one yes-or-no item, on whether $f(x)=x^3-3x$ has an absolute maximum over $[0,2],$ is written for this page from the Extreme Value Theorem; extrema over an open or unbounded domain, of a piecewise or generic function, or attained over a whole interval are asked as one choice among complete descriptions, and over a closed interval as each extremum and where it occurs; the critical-number exercises are asked as one choice among lists, with none as an option; the graph-reading exercises ask for the $x$-values of each kind of extremum, except the absolute maximum of the first graph, an endpoint the source keys at $-2.2$ while its art ends near $-2.3$, and the absolute maxima of the second graph, endpoints the source keys at $\pm2.5$ while its art ends near $\pm2.55$; both graphs are drawn from the art; and the exercise on $y=e^{ax}$ asks for the value of $a.$</small>
