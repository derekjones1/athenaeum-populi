---
title: Line Integrals
description: >-
  Scalar and vector line integrals along curves in the plane and in space, their properties, and their use for arc length, mass, work, flux, and circulation — adapted from OpenStax Calculus Volume 3, Section 6.2.
source_section: "6.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate a scalar line integral along a curve.
- Calculate a vector line integral along an oriented curve in space.
- Use a line integral to compute the work done in moving an object along a curve in a vector field.
- Describe the flux and circulation of a vector field.
{{< /callout >}}

We are familiar with single-variable integrals of the form $\int_a^b f(x)\,dx,$ where the domain of integration is an interval $[a,b].$ Such an interval can be thought of as a curve in the $xy$-plane, since the interval defines a line segment with endpoints $(a,0)$ and $(b,0)$—in other words, a line segment located on the $x$-axis. Suppose we want to integrate over *any* curve in the plane, not just over a line segment on the $x$-axis. Such a task requires a new kind of integral, called a *line integral*.

Line integrals have many applications to engineering and physics. They also allow us to make several useful generalizations of the Fundamental Theorem of Calculus. And, they are closely connected to the properties of vector fields, as we shall see.

## Scalar Line Integrals

A **line integral** gives us the ability to integrate multivariable functions and vector fields over arbitrary curves in a plane or in space. There are two types of line integrals: scalar line integrals and vector line integrals. Scalar line integrals are integrals of a scalar function over a curve in a plane or in space. Vector line integrals are integrals of a vector field over a curve in a plane or in space. Let’s look at scalar line integrals first.

A scalar line integral is defined just as a single-variable integral is defined, except that for a scalar line integral, the integrand is a function of more than one variable and the domain of integration is a curve in a plane or in space, as opposed to a curve on the $x$-axis.

For a scalar line integral, we let $C$ be a smooth curve in a plane or in space and let $f$ be a function with a domain that includes $C.$ We chop the curve into small pieces. For each piece, we choose point $P$ in that piece and evaluate $f$ at $P.$ (We can do this because all the points in the curve are in the domain of $f.$) We multiply $f(P)$ by the arc length of the piece $\Delta s,$ add the product $f(P)\Delta s$ over all the pieces, and then let the arc length of the pieces shrink to zero by taking a limit. The result is the scalar line integral of the function over the curve.

For a formal description of a scalar line integral, let $C$ be a smooth curve in space given by the parameterization $\mathbf{r}(t)=\langle x(t),y(t),z(t)\rangle,$ $a\le t\le b.$ Let $f(x,y,z)$ be a function with a domain that includes curve $C.$ To define the line integral of the function $f$ over $C,$ we begin as most definitions of an integral begin: we chop the curve into small pieces. Partition the parameter interval $[a,b]$ into $n$ subintervals $[t_{i-1},t_i]$ of equal width for $1\le i\le n,$ where $t_0=a$ and $t_n=b$ (see the following figure). Let $t_i^*$ be a value in the $i$th interval $[t_{i-1},t_i].$ Denote the endpoints of $\mathbf{r}(t_0),\mathbf{r}(t_1),\ldots,\mathbf{r}(t_n)$ by $P_0,\ldots,P_n.$ Points $P_i$ divide curve $C$ into $n$ pieces $C_1,C_2,\ldots,C_n,$ with lengths $\Delta s_1,\Delta s_2,\ldots,\Delta s_n,$ respectively. Let $P_i^*$ denote the endpoint of $\mathbf{r}(t_i^*)$ for $1\le i\le n.$ Now, we evaluate the function $f$ at point $P_i^*$ for $1\le i\le n.$ Note that $P_i^*$ is in piece $C_i,$ and therefore $P_i^*$ is in the domain of $f.$ Multiply $f(P_i^*)$ by the length $\Delta s_i$ of $C_i,$ which gives the area of the “sheet” with base $C_i$ and height $f(P_i^*).$ This is analogous to using rectangles to approximate area in a single-variable integral. Now, we form the sum $\sum_{i=1}^n f(P_i^*)\Delta s_i.$ Note the similarity of this sum versus a Riemann sum; in fact, this definition is a generalization of a Riemann sum to arbitrary curves in space. Just as with Riemann sums and integrals of form $\int_a^b g(x)\,dx,$ we define an integral by letting the width of the pieces of the curve shrink to zero by taking a limit. The result is the scalar line integral of $f$ along $C.$

{{< apfigure kind="graph" >}}
{"ariaLabel": "A curve in the first quadrant rises steeply, levels off, falls gently, and rises again. From its lower left end to its upper right end it carries the points P0, P1, Pi−1, Pi, Pi+1, Pn−1, and Pn. The starred point Pi* lies between Pi−1 and Pi, and the starred point Pi+1* lies between Pi and Pi+1. Measuring lines beside the curve mark the lengths Δs1 from P0 to P1, Δsi from Pi−1 to Pi, Δsi+1 from Pi to Pi+1, and Δsn from Pn−1 to Pn.", "xMin": 0, "xMax": 52, "yMin": 0, "yMax": 29, "unit": 10, "grid": false, "tickLabels": false, "parametric": [{"x": "9.83+37.05t-2.76sin(pi*t)-2.21sin(2pi*t)-0.56sin(3pi*t)-0.44sin(4pi*t)", "y": "8.04+14.37t+0.54sin(pi*t)+5.44sin(2pi*t)+1.29sin(3pi*t)-0.17sin(4pi*t)", "from": 0, "to": 1}], "points": [{"at": [9.83, 8.04]}, {"at": [10.6333, 14.1664]}, {"at": [18.9601, 17.9438]}, {"at": [22.7185, 16.2738]}, {"at": [26.9239, 14.119]}, {"at": [30.9149, 13.0342]}, {"at": [34.8809, 13.5526]}, {"at": [43.3725, 18.9521]}, {"at": [46.88, 22.41]}], "segments": [{"from": [9.1359, 8.131], "to": [6.0623, 8.534]}, {"from": [9.9392, 14.2574], "to": [6.8656, 14.6604]}, {"from": [7.2521, 8.378], "to": [8.0554, 14.5044]}, {"from": [19.2632, 18.5748], "to": [20.6918, 21.5495]}, {"from": [27.1035, 14.7956], "to": [27.9628, 18.0339]}, {"from": [34.9306, 14.2508], "to": [35.1649, 17.5425]}, {"from": [20.1723, 20.4678], "to": [27.655, 16.874]}, {"from": [27.655, 16.874], "to": [35.0797, 16.3455]}, {"from": [42.8811, 19.4506], "to": [40.8451, 21.5157]}, {"from": [46.3886, 22.9085], "to": [44.3526, 24.9736]}, {"from": [41.6876, 20.6612], "to": [45.1951, 24.1191]}], "texts": [{"at": [9.83, 8.04], "text": "P_{0}", "italic": true, "dx": 8, "dy": 8}, {"at": [10.6333, 14.1664], "text": "P_{1}", "italic": true, "dx": 9, "dy": 8}, {"at": [18.9601, 17.9438], "text": "P_{i−1}", "italic": true, "dx": -10, "dy": 20}, {"at": [22.7185, 16.2738], "text": "P_{i}^{*}", "italic": true, "dx": -8, "dy": 28}, {"at": [26.9239, 14.119], "text": "P_{i}", "italic": true, "dx": -10, "dy": 20}, {"at": [30.9149, 13.0342], "text": "P_{i+1}^{*}", "italic": true, "dx": -14, "dy": 24}, {"at": [34.8809, 13.5526], "text": "P_{i+1}", "italic": true, "dx": -2, "dy": 22}, {"at": [43.3725, 18.9521], "text": "P_{n−1}", "italic": true, "dx": 0, "dy": 20}, {"at": [46.88, 22.41], "text": "P_{n}", "italic": true, "dx": 0, "dy": 20}, {"at": [7.654, 11.441], "text": "Δs_{1}", "italic": true, "dx": -39, "dy": -2}, {"at": [23.91365, 18.6709], "text": "Δs_{i}", "italic": true, "dx": 2, "dy": -8}, {"at": [31.367350000000002, 16.60975], "text": "Δs_{i+1}", "italic": true, "dx": -15, "dy": -10}, {"at": [43.441, 22.39], "text": "Δs_{n}", "italic": true, "dx": -33, "dy": -8}]}
{{< /apfigure >}}

*Curve $C$ has been divided into $n$ pieces, and a point inside each piece has been chosen.*

You may have noticed a difference between this definition of a scalar line integral and a single-variable integral. In this definition, the arc lengths $\Delta s_1,\Delta s_2,\ldots,\Delta s_n$ aren’t necessarily the same; in the definition of a single-variable integral, the curve in the $x$-axis is partitioned into pieces of equal length. This difference does not have any effect in the limit. As we shrink the arc lengths to zero, their values become close enough that any small difference becomes irrelevant.

{{< callout type="info" >}}
**Definition.** Let $f$ be a function with a domain that includes the smooth curve $C$ that is parameterized by $\mathbf{r}(t)=\langle x(t),y(t),z(t)\rangle,$ $a\le t\le b.$ The **scalar line integral** of $f$ along $C$ is

$$\int_C f(x,y,z)\,ds=\lim_{n\to\infty}\sum_{i=1}^n f(P_i^*)\Delta s_i$$

if this limit exists ($t_i^*$ and $\Delta s_i$ are defined as in the previous paragraphs). If $C$ is a planar curve, then $C$ can be represented by the parametric equations $x=x(t),$ $y=y(t),$ and $a\le t\le b.$ If $C$ is smooth and $f(x,y)$ is a function of two variables, then the scalar line integral of $f$ along $C$ is defined similarly as

$$\int_C f(x,y)\,ds=\lim_{n\to\infty}\sum_{i=1}^n f(P_i^*)\Delta s_i,$$

if this limit exists.
{{< /callout >}}

If $f$ is a continuous function on a smooth curve $C,$ then $\int_C f\,ds$ always exists. Since $\int_C f\,ds$ is defined as a limit of Riemann sums, the continuity of $f$ is enough to guarantee the existence of the limit, just as the integral $\int_a^b g(x)\,dx$ exists if $g$ is continuous over $[a,b].$

Before looking at how to compute a line integral, we need to examine the geometry captured by these integrals. Suppose that $f(x,y)\ge0$ for all points $(x,y)$ on a smooth planar curve $C.$ Imagine taking curve $C$ and projecting it “up” to the surface defined by $f(x,y),$ thereby creating a new curve $C'$ that lies in the graph of $f(x,y)$ (see the following figure). Now we drop a “sheet” from $C'$ down to the $xy$-plane. The area of this sheet is $\int_C f(x,y)\,ds.$ If $f(x,y)\le0$ for some points in $C,$ then the value of $\int_C f(x,y)\,ds$ is the area above the $xy$-plane less the area below the $xy$-plane. (Note the similarity with integrals of the form $\int_a^b g(x)\,dx.$)

{{< apfigure kind="space" >}}
{"ariaLabel": "An arched surface labeled f(x, y) above the x y-plane, with x-, y-, and z-axes and the z-axis numbered to 10. In the x y-plane, a curve C leaves the y-axis at y = 1, bends out toward positive x, and returns to the y-axis at y = 2. A vertical sheet rises from C to a curve C prime on the surface, directly above C.", "projection": {"x": [211, 0.69], "y": [-14.5, 1.24], "z": [90, 0.263]}, "unit": 95, "axes": {"x": {"from": -1.2, "to": 2, "tickStep": 0.5, "tickLabels": true}, "y": {"from": 0, "to": 2.4, "tickStep": 0.5, "tickLabels": true, "tickLabelOffset": [6, 18], "dashed": [[1, 2]]}, "z": {"from": 0, "to": 11.5, "tickStep": 0.5, "tickLabels": [2.5, 5, 7.5, 10]}}, "surfaces": [{"x": "u", "y": "v", "z": "(10-1.4*(u)^2-0.35*(v)-0.85*(v)^2)", "u": [-1.2, 1.4], "v": [0, 2], "mesh": [13, 10], "samples": [26, 20], "opaque": "glass", "hidden": "omit", "fill": 0.08}, {"x": "4u*(1-u)", "y": "1+u", "z": "v*(10-1.4*(4u*(1-u))^2-0.35*(1+u)-0.85*(1+u)^2)", "u": [0, 1], "v": [0, 1], "samples": [40, 2], "opaque": false, "fill": 0.22}], "texts": [{"at": [-0.6, 0, 10], "text": "\\mathit{f}(\\mathit{x}, \\mathit{y})", "dx": -10, "dy": -14}, {"at": [0, 2, 5.9], "text": "C′", "italic": true, "dx": 8, "dy": 20}, {"at": [1, 1.5, 0], "text": "C", "italic": true, "dx": 20, "dy": 14}]}
{{< /apfigure >}}

*The area of the sheet between $C$ and $C'$ is $\int_C f(x,y)\,ds.$*

*Source note:* The numbers on the $z$-axis of the source’s drawing, 2.5, 5.5, 8.5, and 10, do not fit the marks they stand at: the small marks on the axis are equal steps apart. The axis is numbered 2.5, 5, 7.5, and 10 here.

From this geometry, we can see that line integral $\int_C f(x,y)\,ds$ does not depend on the parameterization $\mathbf{r}(t)$ of $C.$ As long as the curve is traversed exactly once by the parameterization, the area of the sheet formed by the function and the curve is the same. This same kind of geometric argument can be extended to show that the line integral of a three-variable function over a curve in space does not depend on the parameterization of the curve.

### Example: Finding the Value of a Line Integral

Find the value of integral $\int_C 2\,ds,$ where $C$ is the upper half of the unit circle.

**Solution**

The integrand is $f(x,y)=2.$ The following figure shows the graph of $f(x,y)=2,$ curve $C,$ and the sheet formed by them. Notice that this sheet has the same area as a rectangle with width $\pi$ and length 2. Therefore, $\int_C 2\,ds=2\pi.$

{{< apfigure kind="space" >}}
{"ariaLabel": "A horizontal plane drawn above the x y-plane, with x-, y-, and z-axes. A vertical sheet in the shape of half a cylinder stands on the half of a circle about the origin where y is positive and reaches up to the plane.", "projection": {"azimuth": 35, "elevation": 22}, "unit": 52, "axes": {"x": {"from": -3.4, "to": 3.6, "tickStep": 1, "hidden": "omit"}, "y": {"from": -3.4, "to": 3.6, "tickStep": 1, "hidden": "omit"}, "z": {"from": -4.4, "to": 4.6, "tickStep": 1, "hidden": "omit"}}, "planes": [{"z": 2, "within": {"x": [-2.4, 2.4], "y": [-2.4, 2.4], "z": [0, 3]}, "opaque": "glass", "fill": 0.07}], "quadrics": [{"kind": "cylinder", "r": 1, "from": 0, "to": 2, "turn": [0, 180], "fill": 0.2}]}
{{< /apfigure >}}

*The sheet that is formed by the upper half of the unit circle in a plane and the graph of $f(x,y)=2.$*

To see that $\int_C 2\,ds=2\pi$ using the definition of line integral, we let $\mathbf{r}(t)$ be a parameterization of $C.$ Then, $f(\mathbf{r}(t_i))=2$ for any number $t_i$ in the domain of $\mathbf{r}.$ Therefore,

$$\begin{aligned}\int_C f\,ds&=\lim_{n\to\infty}\sum_{i=1}^n f(\mathbf{r}(t_i^*))\Delta s_i\\[4pt]&=\lim_{n\to\infty}\sum_{i=1}^n 2\Delta s_i\\[4pt]&=2\lim_{n\to\infty}\sum_{i=1}^n\Delta s_i\\[4pt]&=2(\text{length of }C)\\[4pt]&=2\pi.\end{aligned}$$

{{< fillin
  question="Find the value of $\int_C(x+y)\,ds,$ where $C$ is the curve parameterized by $x=t,$ $y=t,$ $0\le t\le1.$ Enter the exact value."
  answer="\sqrt{2}"
  answerForm="exact"
  hint="Find the shape formed by $C$ and the graph of function $f(x,y)=x+y.$"
>}}

Note that in a scalar line integral, the integration is done with respect to arc length $s,$ which can make a scalar line integral difficult to calculate. To make the calculations easier, we can translate $\int_C f\,ds$ to an integral with a variable of integration that is $t.$

Let $\mathbf{r}(t)=\langle x(t),y(t),z(t)\rangle$ for $a\le t\le b$ be a parameterization of $C.$ Since we are assuming that $C$ is smooth, $\mathbf{r}'(t)=\langle x'(t),y'(t),z'(t)\rangle$ is continuous for all $t$ in $[a,b].$ In particular, $x'(t),$ $y'(t),$ and $z'(t)$ exist for all $t$ in $[a,b].$ According to the arc length formula, we have

$$\text{length}(C_i)=\Delta s_i=\int_{t_{i-1}}^{t_i}\lVert\mathbf{r}'(t)\rVert\,dt.$$

If width $\Delta t_i=t_i-t_{i-1}$ is small, then function $\lVert\mathbf{r}'(t)\rVert$ is almost constant over the interval $[t_{i-1},t_i].$ Therefore,

$$\int_{t_{i-1}}^{t_i}\lVert\mathbf{r}'(t)\rVert\,dt\approx\lVert\mathbf{r}'(t_i^*)\rVert\Delta t_i,$$

and we have

$$\sum_{i=1}^n f(\mathbf{r}(t_i^*))\Delta s_i=\sum_{i=1}^n f(\mathbf{r}(t_i^*))\lVert\mathbf{r}'(t_i^*)\rVert\Delta t_i.$$

*Source note:* In the sentence on a small width, the source prints the approximation of the integral as well, in the place where the function is named. It is left to the display, where the source has it again.

See the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel": "A curve C rises from the lower left, bending to the right and leveling off. A small square labeled Δti is drawn around a piece of the curve, and an arrow leads from it to a larger square that shows the same piece enlarged, almost straight, with the words Small segment of curve is almost linear.", "axes": false, "xMin": 0, "xMax": 43, "yMin": 0, "yMax": 21, "unit": 10, "parametric": [{"x": "4.99+8.04t+33.83t^2-12.81t^3", "y": "1.66+37.86t-12.59t^2-7.55t^3", "from": 0, "to": 1, "light": true}, {"x": "24.1+1.6*(4.99+8.04t+33.83t^2-12.81t^3-12.9151)", "y": "5.5+1.6*(1.66+37.86t-12.59t^2-7.55t^3-13.8267)", "from": 0.404, "to": 0.522}], "polylines": [{"through": [[12.915, 13.827], [16.583, 13.827], [16.583, 17.495], [12.915, 17.495], [12.915, 13.827]]}, {"through": [[24.1, 5.5], [29.969, 5.5], [29.969, 11.369], [24.1, 11.369], [24.1, 5.5]]}], "segments": [{"from": [16.583, 13.827], "to": [24.1, 11.369], "arrows": "end"}], "texts": [{"at": [13, 18], "text": "Δt_{i}", "italic": true, "dy": -6}, {"at": [0.6, 10], "text": "Curve \\mathit{C}"}, {"at": [24.1, 5.5], "dy": 18, "text": "Small segment of"}, {"at": [24.1, 5.5], "dy": 34, "text": "curve is almost linear"}]}
{{< /apfigure >}}

*If we zoom in on the curve enough by making $\Delta t_i$ very small, then the corresponding piece of the curve is approximately linear.*

Note that

$$\lim_{n\to\infty}\sum_{i=1}^n f(\mathbf{r}(t_i^*))\lVert\mathbf{r}'(t_i^*)\rVert\Delta t_i=\int_a^b f(\mathbf{r}(t))\lVert\mathbf{r}'(t)\rVert\,dt.$$

In other words, as the widths of intervals $[t_{i-1},t_i]$ shrink to zero, the sum $\sum_{i=1}^n f(\mathbf{r}(t_i^*))\lVert\mathbf{r}'(t_i^*)\rVert\Delta t_i$ converges to the integral $\int_a^b f(\mathbf{r}(t))\lVert\mathbf{r}'(t)\rVert\,dt.$ Therefore, we have the following theorem.

{{< callout type="info" >}}
**Evaluating a Scalar Line Integral**

Let $f$ be a continuous function with a domain that includes the smooth curve $C$ with parameterization $\mathbf{r}(t),$ $a\le t\le b.$ Then

$$\int_C f\,ds=\int_a^b f(\mathbf{r}(t))\lVert\mathbf{r}'(t)\rVert\,dt.$$
{{< /callout >}}

Although we have labeled the equation of the two sums before the last figure as an equation, it is more accurately considered an approximation because we can show that its left-hand side approaches its right-hand side as $n\to\infty.$ In other words, letting the widths of the pieces shrink to zero makes the right-hand sum arbitrarily close to the left-hand sum. Since

$$\lVert\mathbf{r}'(t)\rVert=\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2},$$

we obtain the following theorem, which we use to compute scalar line integrals.

{{< callout type="info" >}}
**Scalar Line Integral Calculation**

Let $f$ be a continuous function with a domain that includes the smooth curve $C$ with parameterization $\mathbf{r}(t)=\langle x(t),y(t),z(t)\rangle,$ $a\le t\le b.$ Then

$$\int_C f(x,y,z)\,ds=\int_a^b f(\mathbf{r}(t))\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}\,dt.$$

Similarly,

$$\int_C f(x,y)\,ds=\int_a^b f(\mathbf{r}(t))\sqrt{(x'(t))^2+(y'(t))^2}\,dt$$

if $C$ is a planar curve and $f$ is a function of two variables.
{{< /callout >}}

Note that a consequence of this theorem is the equation $ds=\lVert\mathbf{r}'(t)\rVert\,dt.$ In other words, the change in arc length can be viewed as a change in the $t$ domain, scaled by the magnitude of vector $\mathbf{r}'(t).$

### Example: Evaluating a Line Integral

Find the value of integral $\int_C(x^2+y^2+z)\,ds,$ where $C$ is part of the helix parameterized by $\mathbf{r}(t)=\langle\cos t,\sin t,t\rangle,$ $0\le t\le2\pi.$

**Solution**

To compute a scalar line integral, we start by converting the variable of integration from arc length $s$ to $t.$ Then, we can use the first formula in the theorem on scalar line integral calculation to compute the integral with respect to $t.$ Note that $f(\mathbf{r}(t))=\cos^2t+\sin^2t+t=1+t$ and

$$\begin{aligned}\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}&=\sqrt{(-\sin(t))^2+\cos^2(t)+1}\\[4pt]&=\sqrt{2}.\end{aligned}$$

Therefore,

$$\int_C(x^2+y^2+z)\,ds=\int_0^{2\pi}(1+t)\sqrt{2}\,dt.$$

Notice that the formula translated the original difficult line integral into a manageable single-variable integral. Since

$$\begin{aligned}\int_0^{2\pi}(1+t)\sqrt{2}\,dt&=\left[\sqrt{2}t+\tfrac{\sqrt{2}t^2}{2}\right]_0^{2\pi}\\[4pt]&=2\sqrt{2}\pi+2\sqrt{2}\pi^2,\end{aligned}$$

we have

$$\int_C(x^2+y^2+z)\,ds=2\sqrt{2}\pi+2\sqrt{2}\pi^2.$$

*To enter $\pi,$ type pi.*

{{< fillin
  question="Evaluate $\int_C(x^2+y^2+z)\,ds,$ where $C$ is the curve with parameterization $\mathbf{r}(t)=\langle\sin(3t),\cos(3t),t\rangle,$ $0\le t\le2\pi.$ Enter the exact value."
  answer="2\sqrt{10}\pi+2\sqrt{10}\pi^2"
  answerForm="evaluated-trig radians exact"
  hint="Use the three-variable version of the formula in the theorem on scalar line integral calculation. After typing a square root, press the right-arrow key before typing what follows it."
>}}

*Source note:* The source’s hint for this question names the two-variable version of the formula. The function and the curve here have three coordinates.

### Example: Independence of Parameterization

Find the value of integral $\int_C(x^2+y^2+z)\,ds,$ where $C$ is part of the helix parameterized by $\mathbf{r}(t)=\langle\cos(2t),\sin(2t),2t\rangle,$ $0\le t\le\pi.$ Notice that this function and curve are the same as in the previous example; the only difference is that the curve has been reparameterized so that time runs twice as fast.

**Solution**

As with the previous example, we use the first formula in the theorem on scalar line integral calculation to compute the integral with respect to $t.$ Note that $f(\mathbf{r}(t))=\cos^2(2t)+\sin^2(2t)+2t=2t+1$ and

$$\begin{aligned}\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}&=\sqrt{(-2\sin(2t))^2+(2\cos(2t))^2+2^2}\\[4pt]&=\sqrt{4\sin^2(2t)+4\cos^2(2t)+4}\\[4pt]&=2\sqrt{2},\end{aligned}$$

so we have

$$\begin{aligned}\int_C(x^2+y^2+z)\,ds&=2\sqrt{2}\int_0^{\pi}(1+2t)\,dt\\[4pt]&=2\sqrt{2}\left[t+t^2\right]_0^{\pi}\\[4pt]&=2\sqrt{2}(\pi+\pi^2).\end{aligned}$$

Notice that this agrees with the answer in the previous example. Changing the parameterization did not change the value of the line integral. Scalar line integrals are independent of parameterization, as long as the curve is traversed exactly once by the parameterization.

{{< fillin
  question="Evaluate line integral $\int_C(x^2+yz)\,ds,$ where $C$ is the line with parameterization $\mathbf{r}(t)=\langle2t,5t,-t\rangle,$ $0\le t\le10.$ Reparameterize $C$ with parameterization $\mathbf{s}(t)=\langle4t,10t,-2t\rangle,$ $0\le t\le5,$ recalculate line integral $\int_C(x^2+yz)\,ds,$ and notice that the change of parameterization had no effect on the value of the integral. Enter the exact value of the integral."
  answer="-\frac{1000\sqrt{30}}{3}"
  answerForm="exact"
  answerDisplay="$-\tfrac{1{,}000\sqrt{30}}{3}$"
  hint="Use the formula in the theorem on evaluating a scalar line integral. After typing a square root, press the right-arrow key before typing what follows it."
>}}

Now that we can evaluate line integrals, we can use them to calculate arc length. If $f(x,y,z)=1,$ then

$$\begin{aligned}\int_C f(x,y,z)\,ds&=\lim_{n\to\infty}\sum_{i=1}^n f(P_i^*)\Delta s_i\\[4pt]&=\lim_{n\to\infty}\sum_{i=1}^n\Delta s_i\\[4pt]&=\lim_{n\to\infty}\text{length}(C)\\[4pt]&=\text{length}(C).\end{aligned}$$

Therefore, $\int_C 1\,ds$ is the arc length of $C.$

### Example: Calculating Arc Length

A wire has a shape that can be modeled with the parameterization $\mathbf{r}(t)=\langle\cos t,\sin t,\tfrac{2}{3}t^{3/2}\rangle,$ $0\le t\le4\pi.$ Find the length of the wire.

**Solution**

The length of the wire is given by $\int_C 1\,ds,$ where $C$ is the curve with parameterization $\mathbf{r}.$ Therefore,

$$\begin{aligned}\text{The length of the wire}&=\int_C 1\,ds\\[4pt]&=\int_0^{4\pi}\lVert\mathbf{r}'(t)\rVert\,dt\\[4pt]&=\int_0^{4\pi}\sqrt{(-\sin t)^2+\cos^2t+t}\,dt\\[4pt]&=\int_0^{4\pi}\sqrt{1+t}\,dt\\[4pt]&=\left[\tfrac{2(1+t)^{3/2}}{3}\right]_0^{4\pi}\\[4pt]&=\tfrac{2}{3}\left((1+4\pi)^{3/2}-1\right).\end{aligned}$$

{{< fillin
  question="Find the length of a wire with parameterization $\mathbf{r}(t)=\langle3t+1,4-2t,5+2t\rangle,$ $0\le t\le4.$ Enter the exact value."
  answer="4\sqrt{17}"
  answerForm="exact"
  hint="Find the line integral of one over the corresponding curve."
>}}

## Vector Line Integrals

The second type of line integrals are vector line integrals, in which we integrate along a curve through a vector field. For example, let

$$\mathbf{F}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k}$$

be a continuous vector field in $\mathbb{R}^3$ that represents a force on a particle, and let $C$ be a smooth curve in $\mathbb{R}^3$ contained in the domain of $\mathbf{F}.$ How would we compute the work done by $\mathbf{F}$ in moving a particle along $C$?

To answer this question, first note that a particle could travel in two directions along a curve: a forward direction and a backward direction. The work done by the vector field depends on the direction in which the particle is moving. Therefore, we must specify a direction along curve $C;$ such a specified direction is called an **orientation of a curve**. The specified direction is the *positive* direction along $C;$ the opposite direction is the *negative* direction along $C.$ When $C$ has been given an orientation, $C$ is called an *oriented curve* (see the following two figures). The work done on the particle depends on the direction along the curve in which the particle is moving.

A **closed curve** is one for which there exists a parameterization $\mathbf{r}(t),$ $a\le t\le b,$ such that $\mathbf{r}(a)=\mathbf{r}(b),$ and the curve is traversed exactly once. In other words, the parameterization is one-to-one on the domain $(a,b).$

{{< apfigure kind="graph" >}}
{"ariaLabel": "A smooth wavy curve C from a point at the lower left to a point at the upper right. An arrowhead on the curve points to the right.", "axes": false, "xMin": 0, "xMax": 22, "yMin": 4, "yMax": 14, "unit": 12, "parametric": [{"x": "0.67+20.63t-0.02sin(pi*t)-0.41sin(2pi*t)", "y": "7.45+4.98t-0.2sin(pi*t)+1.94sin(2pi*t)", "from": 0, "to": 1, "orientation": [0.42], "light": true}], "points": [{"at": [0.67, 7.45]}, {"at": [21.3, 12.43]}], "texts": [{"at": [1, 12], "text": "Curve \\mathit{C}"}]}
{{< /apfigure >}}

*(a) An oriented curve between two points.*

{{< apfigure kind="graph" >}}
{"ariaLabel": "A smooth closed curve C with a dent in its upper side. An arrowhead on the lower side points to the right and one on the upper side points to the left, so the curve runs counterclockwise.", "axes": false, "xMin": 28, "xMax": 52, "yMin": 3, "yMax": 20, "unit": 12, "parametric": [{"x": "39.86-10.16cos(t)+0.95sin(t)-0.36cos(2t)-0.24sin(2t)-0.55cos(3t)+0.18sin(3t)", "y": "11.11-2.23cos(t)-5.2sin(t)+2.24cos(2t)+0.04sin(2t)+0.02cos(3t)-1.52sin(3t)", "from": 0, "to": "2pi", "orientation": [1.55, 4.75], "light": true}], "texts": [{"at": [34, 16.4], "text": "Curve \\mathit{C}"}]}
{{< /apfigure >}}

*(b) A closed oriented curve.*

Let $\mathbf{r}(t)$ be a parameterization of $C$ for $a\le t\le b$ such that the curve is traversed exactly once by the particle and the particle moves in the positive direction along $C.$ Divide the parameter interval $[a,b]$ into $n$ subintervals $[t_{i-1},t_i],$ $1\le i\le n,$ of equal width. Denote the endpoints of $\mathbf{r}(t_0),\mathbf{r}(t_1),\ldots,\mathbf{r}(t_n)$ by $P_0,\ldots,P_n.$ Points $P_i$ divide $C$ into $n$ pieces. Denote the length of the piece from $P_{i-1}$ to $P_i$ by $\Delta s_i.$ For each $i,$ choose a value $t_i^*$ in the subinterval $[t_{i-1},t_i].$ Then, the endpoint of $\mathbf{r}(t_i^*)$ is a point in the piece of $C$ between $P_{i-1}$ and $P_i$ (see the following figure). Let $P_i^*$ denote the endpoint of $\mathbf{r}(t_i^*).$ If $\Delta s_i$ is small, then as the particle moves from $P_{i-1}$ to $P_i$ along $C,$ it moves approximately in the direction of $\mathbf{T}(P_i^*),$ the unit tangent vector at the endpoint of $\mathbf{r}(t_i^*).$ Then, the work done by the force vector field in moving the particle from $P_{i-1}$ to $P_i$ is $\mathbf{F}(P_i^*)\cdot(\Delta s_i\mathbf{T}(P_i^*)),$ so the total work done along $C$ is

$$\sum_{i=1}^n\mathbf{F}(P_i^*)\cdot(\Delta s_i\mathbf{T}(P_i^*))=\sum_{i=1}^n\mathbf{F}(P_i^*)\cdot\mathbf{T}(P_i^*)\Delta s_i.$$

*Source note:* The source numbers the subintervals from $i=0,$ although the first one is $[t_0,t_1],$ with $i=1.$ It also writes $\mathbf{T}(P_i)$ for the unit tangent vector at the endpoint of $\mathbf{r}(t_i^*),$ the point it names $P_i^*$ one sentence later. That sentence stands before the tangent vector here.

{{< apfigure kind="graph" >}}
{"ariaLabel": "An arch-shaped curve with arrowheads pointing from left to right. In that order it carries the points P0, P1, Pi−1, Pi*, Pi, Pn−1, and Pn. Two arrows start at Pi*: one along the tangent of the curve, labeled T of Pi*, and a steeper one, pointing up and slightly to the right, labeled F of Pi*.", "axes": false, "xMin": 0, "xMax": 35, "yMin": 0, "yMax": 31, "unit": 11, "parametric": [{"x": "2.7+2.48t+30.84t^2+18.96t^3-23.43t^4", "y": "1.2+38.24t+18.31t^2-65.3t^3+22.98t^4", "from": 0, "to": 1, "orientation": [0.12, 0.9], "light": true}], "points": [{"at": [2.7, 1.2]}, {"at": [4.9934, 10.0836]}, {"at": [9.826, 16.3419]}, {"at": [13.8753, 18.7982]}, {"at": [17.7149, 19.8758]}, {"at": [24.5322, 19.4894]}, {"at": [31.55, 15.43]}], "texts": [{"at": [2.7, 1.2], "text": "P_{0}", "italic": true, "dx": -26, "dy": 4}, {"at": [4.9934, 10.0836], "text": "P_{1}", "italic": true, "dx": -26, "dy": 2}, {"at": [9.826, 16.3419], "text": "P_{i−1}", "italic": true, "dx": 4, "dy": 18}, {"at": [13.8753, 18.7982], "text": "P_{i}^{*}", "italic": true, "dx": 2, "dy": 20}, {"at": [17.7149, 19.8758], "text": "P_{i}", "italic": true, "dx": 2, "dy": 20}, {"at": [24.5322, 19.4894], "text": "P_{n−1}", "italic": true, "dx": -2, "dy": -10}, {"at": [31.55, 15.43], "text": "P_{n}", "italic": true, "dx": 8, "dy": -4}, {"at": [25.8596, 23.8357], "text": "\\mathbf{T}(\\mathit{P}_{\\mathit{i}}^{*})", "dx": 6, "dy": 2}, {"at": [17.8753, 29.7982], "text": "\\mathbf{F}(\\mathit{P}_{\\mathit{i}}^{*})", "dx": -52, "dy": 6}], "segments": [{"from": [13.8753, 18.7982], "to": [25.8596, 23.8357], "arrows": "end"}, {"from": [13.8753, 18.7982], "to": [17.875, 29.798], "arrows": "end"}]}
{{< /apfigure >}}

*Curve $C$ is divided into $n$ pieces, and a point inside each piece is chosen. The dot product of any tangent vector in the $i$th piece with the corresponding vector $\mathbf{F}$ is approximated by $\mathbf{F}(P_i^*)\cdot\mathbf{T}(P_i^*).$*

Letting the arc length of the pieces of $C$ get arbitrarily small by taking a limit as $n\to\infty$ gives us the work done by the field in moving the particle along $C.$ Therefore, the work done by $\mathbf{F}$ in moving the particle in the positive direction along $C$ is defined as

$$W=\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$$

which gives us the concept of a vector line integral.

{{< callout type="info" >}}
**Definition.** The **vector line integral** of vector field $\mathbf{F}$ along oriented smooth curve $C$ is

$$\int_C\mathbf{F}\cdot\mathbf{T}\,ds=\lim_{n\to\infty}\sum_{i=1}^n\mathbf{F}(P_i^*)\cdot\mathbf{T}(P_i^*)\Delta s_i$$

if that limit exists.
{{< /callout >}}

With scalar line integrals, neither the orientation nor the parameterization of the curve matters. As long as the curve is traversed exactly once by the parameterization, the value of the line integral is unchanged. With vector line integrals, the orientation of the curve does matter. If we think of the line integral as computing work, then this makes sense: if you hike up a mountain, then the gravitational force of Earth does negative work on you. If you walk down the mountain by the exact same path, then Earth’s gravitational force does positive work on you. In other words, reversing the path changes the work value from negative to positive in this case. Note that if $C$ is an oriented curve, then we let $-C$ represent the same curve but with opposite orientation.

As with scalar line integrals, it is easier to compute a vector line integral if we express it in terms of the parameterization function $\mathbf{r}$ and the variable $t.$ To translate the integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds$ in terms of $t,$ note that unit tangent vector $\mathbf{T}$ along $C$ is given by $\mathbf{T}=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}$ (assuming $\lVert\mathbf{r}'(t)\rVert\ne0$). Since $ds=\lVert\mathbf{r}'(t)\rVert\,dt,$ as we saw when discussing scalar line integrals, we have

$$\mathbf{F}\cdot\mathbf{T}\,ds=\mathbf{F}(\mathbf{r}(t))\cdot\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}\lVert\mathbf{r}'(t)\rVert\,dt=\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt.$$

Thus, we have the following formula for computing vector line integrals:

$$\int_C\mathbf{F}\cdot\mathbf{T}\,ds=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt.$$

Because of this formula, we often use the notation $\int_C\mathbf{F}\cdot d\mathbf{r}$ for the line integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds.$

If $\mathbf{r}(t)=\langle x(t),y(t),z(t)\rangle,$ then $d\mathbf{r}$ denotes vector differential $\langle x'(t),y'(t),z'(t)\rangle\,dt.$

### Example: Evaluating a Vector Line Integral

Find the value of integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $C$ is the semicircle parameterized by $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ $0\le t\le\pi$ and $\mathbf{F}=\langle-y,x\rangle.$

**Solution**

We can use the formula for computing vector line integrals to convert the variable of integration from $\mathbf{r}$ to $t.$ We then have

$$\mathbf{F}(\mathbf{r}(t))=\langle-\sin t,\cos t\rangle\text{ and }\mathbf{r}'(t)=\langle-\sin t,\cos t\rangle.$$

Therefore,

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_0^{\pi}\langle-\sin t,\cos t\rangle\cdot\langle-\sin t,\cos t\rangle\,dt\\[4pt]&=\int_0^{\pi}(\sin^2t+\cos^2t)\,dt\\[4pt]&=\int_0^{\pi}1\,dt=\pi.\end{aligned}$$

See the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel": "A vector field on x- and y-axes from −2.4 to 2.4. The arrows run counterclockwise around the origin and are longer farther from it. The upper half of the unit circle is drawn with arrowheads that point counterclockwise, from (1, 0) toward (−1, 0).", "xMin": -2.6, "xMax": 2.6, "yMin": -2.6, "yMax": 2.6, "unit": 88, "grid": false, "tickLabels": true, "tickStep": 0.4, "vectorField": {"P": "-y", "Q": "x", "xStep": 0.3, "yStep": 0.3, "xFrom": -2.25, "xTo": 2.25, "yFrom": -2.25, "yTo": 2.25}, "parametric": [{"x": "cos(t)", "y": "sin(t)", "from": 0, "to": "pi", "orientation": ["pi/4", "3pi/4"], "light": true}]}
{{< /apfigure >}}

*This figure shows curve $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ $0\le t\le\pi$ in vector field $\mathbf{F}=\langle-y,x\rangle.$*

### Example: Reversing Orientation

Find the value of integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $C$ is the semicircle parameterized by $\mathbf{r}(t)=\langle\cos(t+\pi),\sin t\rangle,$ $0\le t\le\pi$ and $\mathbf{F}=\langle-y,x\rangle.$

**Solution**

Notice that this is the same problem as the preceding example, except the orientation of the curve has been reversed. In this example, the parameterization starts at $\mathbf{r}(0)=\langle-1,0\rangle$ and ends at $\mathbf{r}(\pi)=\langle1,0\rangle.$ By the formula for computing vector line integrals,

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_0^{\pi}\langle-\sin t,\cos(t+\pi)\rangle\cdot\langle-\sin(t+\pi),\cos t\rangle\,dt\\[4pt]&=\int_0^{\pi}\langle-\sin t,-\cos t\rangle\cdot\langle\sin t,\cos t\rangle\,dt\\[4pt]&=\int_0^{\pi}(-\sin^2t-\cos^2t)\,dt\\[4pt]&=\int_0^{\pi}-1\,dt\\[4pt]&=-\pi.\end{aligned}$$

Notice that this is the negative of the answer in the preceding example. It makes sense that this answer is negative because the orientation of the curve goes against the “flow” of the vector field.

Let $C$ be an oriented curve and let $-C$ denote the same curve but with the orientation reversed. Then, the previous two examples illustrate the following fact:

$$\int_{-C}\mathbf{F}\cdot d\mathbf{r}=-\int_C\mathbf{F}\cdot d\mathbf{r}.$$

That is, reversing the orientation of a curve changes the sign of a line integral.

{{< multiplechoice
  question="Let $\mathbf{F}=x\mathbf{i}+y\mathbf{j}$ be a vector field and let $C$ be the curve with parameterization $\langle t,t^2\rangle$ for $0\le t\le2.$ Which is greater: $\int_C\mathbf{F}\cdot\mathbf{T}\,ds$ or $\int_{-C}\mathbf{F}\cdot\mathbf{T}\,ds$?"
  answer="$\int_C\mathbf{F}\cdot\mathbf{T}\,ds$"
  hint="Imagine moving along the path and computing the dot product $\mathbf{F}\cdot\mathbf{T}$ as you go."
>}}
$\int_C\mathbf{F}\cdot\mathbf{T}\,ds$
$\int_{-C}\mathbf{F}\cdot\mathbf{T}\,ds$
{{< /multiplechoice >}}

Another standard notation for integral $\int_C\mathbf{F}\cdot d\mathbf{r}$ is $\int_C P\,dx+Q\,dy+R\,dz.$ In this notation, $P,$ $Q,$ and $R$ are functions, and we think of $d\mathbf{r}$ as vector $\langle dx,dy,dz\rangle.$ To justify this convention, recall that $d\mathbf{r}=\mathbf{T}\,ds=\mathbf{r}'(t)\,dt=\left\langle\tfrac{dx}{dt},\tfrac{dy}{dt},\tfrac{dz}{dt}\right\rangle dt.$ Therefore,

$$\mathbf{F}\cdot d\mathbf{r}=\langle P,Q,R\rangle\cdot\langle dx,dy,dz\rangle=P\,dx+Q\,dy+R\,dz.$$

If $d\mathbf{r}=\langle dx,dy,dz\rangle,$ then $\tfrac{d\mathbf{r}}{dt}=\left\langle\tfrac{dx}{dt},\tfrac{dy}{dt},\tfrac{dz}{dt}\right\rangle,$ which implies that $d\mathbf{r}=\left\langle\tfrac{dx}{dt},\tfrac{dy}{dt},\tfrac{dz}{dt}\right\rangle dt.$ Therefore

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_C P\,dx+Q\,dy+R\,dz\\[4pt]&=\int_a^b\left(P(\mathbf{r}(t))\tfrac{dx}{dt}+Q(\mathbf{r}(t))\tfrac{dy}{dt}+R(\mathbf{r}(t))\tfrac{dz}{dt}\right)dt.\end{aligned}$$

*Source note:* The source prints the last integral without its limits. They are $a$ and $b,$ as in its list of key equations.

### Example: Finding the Value of an Integral of the Form $\int_C P\,dx+Q\,dy+R\,dz$

Find the value of integral $\int_C z\,dx+x\,dy+y\,dz,$ where $C$ is the curve parameterized by $\mathbf{r}(t)=\langle t^2,\sqrt{t},t\rangle,$ $1\le t\le4.$

**Solution**

As with our previous examples, to compute this line integral we should perform a change of variables to write everything in terms of $t.$ In this case, the last formula above allows us to make this change:

$$\begin{aligned}\int_C z\,dx+x\,dy+y\,dz&=\int_1^4\left(t(2t)+t^2\left(\tfrac{1}{2\sqrt{t}}\right)+\sqrt{t}\right)dt\\[4pt]&=\int_1^4\left(2t^2+\tfrac{t^{3/2}}{2}+\sqrt{t}\right)dt\\[4pt]&=\left[\tfrac{2t^3}{3}+\tfrac{t^{5/2}}{5}+\tfrac{2t^{3/2}}{3}\right]_{t=1}^{t=4}\\[4pt]&=\tfrac{793}{15}.\end{aligned}$$

{{< fillin
  question="Find the value of $\int_C 4x\,dx+z\,dy+4y^2\,dz,$ where $C$ is the curve parameterized by $\mathbf{r}(t)=\langle4\cos(2t),2\sin(2t),3\rangle,$ $0\le t\le\frac{\pi}{4}.$"
  answer="-26"
  answerForm="decimal"
  hint="Write the integral in terms of $t$ using the formula for computing vector line integrals."
>}}

We have learned how to integrate smooth oriented curves. Now, suppose that $C$ is an oriented curve that is not smooth, but can be written as the union of finitely many smooth curves. In this case, we say that $C$ is a **piecewise smooth curve**. To be precise, curve $C$ is piecewise smooth if $C$ can be written as a union of $n$ smooth curves $C_1,C_2,\ldots,C_n$ such that the endpoint of $C_i$ is the starting point of $C_{i+1}$ (see the following figure). When curves $C_i$ satisfy the condition that the endpoint of $C_i$ is the starting point of $C_{i+1},$ we write their union as $C_1+C_2+\cdots+C_n.$

{{< apfigure kind="graph" >}}
{"ariaLabel": "Three curves joined end to end. C1 is a segment from a marked point down to the right. C2 starts where C1 ends and bends up to the right. C3 is a segment from the end of C2 up to the left, to a second marked point. An arrowhead on each piece points in the direction from the first marked point to the second.", "axes": false, "xMin": 0, "xMax": 10, "yMin": 0, "yMax": 9.8, "unit": 24, "segments": [{"from": [0.2, 2.5], "to": [5.9, 0.2], "orientation": true}, {"from": [9.8, 5.4], "to": [5.1, 9], "orientation": true}], "parametric": [{"x": "10.526-4.626cos(t)", "y": "0.2+5.265sin(t)", "from": 0, "to": 1.413, "orientation": [0.75], "light": true}], "points": [{"at": [0.2, 2.5]}, {"at": [5.1, 9]}], "texts": [{"at": [2.3, 0.4], "text": "C_{1}", "italic": true}, {"at": [7.4, 2.9], "text": "C_{2}", "italic": true}, {"at": [7.4, 7.8], "text": "C_{3}", "italic": true}]}
{{< /apfigure >}}

*The union of $C_1,C_2,C_3$ is a piecewise smooth curve.*

The next theorem summarizes several key properties of vector line integrals.

{{< callout type="info" >}}
**Properties of Vector Line Integrals**

Let $\mathbf{F}$ and $\mathbf{G}$ be continuous vector fields with domains that include the oriented smooth curve $C.$ Then

i. $\int_C(\mathbf{F}+\mathbf{G})\cdot d\mathbf{r}=\int_C\mathbf{F}\cdot d\mathbf{r}+\int_C\mathbf{G}\cdot d\mathbf{r}$

ii. $\int_C k\mathbf{F}\cdot d\mathbf{r}=k\int_C\mathbf{F}\cdot d\mathbf{r},$ where $k$ is a constant

iii. $\int_{-C}\mathbf{F}\cdot d\mathbf{r}=-\int_C\mathbf{F}\cdot d\mathbf{r}$

iv. Suppose instead that $C$ is a piecewise smooth curve in the domains of $\mathbf{F}$ and $\mathbf{G},$ where $C=C_1+C_2+\cdots+C_n$ and $C_1,C_2,\ldots,C_n$ are smooth curves such that the endpoint of $C_i$ is the starting point of $C_{i+1}.$ Then

$$\int_C\mathbf{F}\cdot d\mathbf{r}=\int_{C_1}\mathbf{F}\cdot d\mathbf{r}+\int_{C_2}\mathbf{F}\cdot d\mathbf{r}+\cdots+\int_{C_n}\mathbf{F}\cdot d\mathbf{r}.$$
{{< /callout >}}

Notice the similarities between these items and the properties of single-variable integrals. Properties i. and ii. say that line integrals are linear, which is true of single-variable integrals as well. Property iii. says that reversing the orientation of a curve changes the sign of the integral. If we think of the integral as computing the work done on a particle traveling along $C,$ then this makes sense. If the particle moves backward rather than forward, then the value of the work done has the opposite sign. This is analogous to the equation $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx.$ Finally, if $[a_1,a_2],[a_2,a_3],\ldots,[a_{n-1},a_n]$ are intervals, then

$$\int_{a_1}^{a_n}f(x)\,dx=\int_{a_1}^{a_2}f(x)\,dx+\int_{a_2}^{a_3}f(x)\,dx+\cdots+\int_{a_{n-1}}^{a_n}f(x)\,dx,$$

which is analogous to property iv.

### Example: Using Properties to Compute a Vector Line Integral

Find the value of integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$ where $C$ is the rectangle (oriented counterclockwise) in a plane with vertices $(0,0),(2,0),(2,1),$ and $(0,1),$ and where $\mathbf{F}=\langle x-2y,y-x\rangle$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel": "A vector field with arrows of equal length around a rectangle with corners (0, 0), (2, 0), (2, 1), and (0, 1). Its bottom side is C1, its right side C2, its top side C3, and its left side C4, with arrowheads that run counterclockwise. Below the rectangle the arrows point down and to the right; to its upper left they point up and to the left.", "xMin": -1.15, "xMax": 3.2, "yMin": -0.95, "yMax": 2.15, "unit": 110, "grid": false, "tickLabels": true, "xTickStep": 0.25, "yTickStep": 0.2, "xBareTicks": [-0.75, -0.25, 0.25, 0.75, 1.25, 1.75, 2.25, 2.75], "yBareTicks": [-0.6, -0.2, 0.2, 0.6, 1, 1.4, 1.8], "vectorField": {"P": "x-2y", "Q": "y-x", "xStep": 0.25, "yStep": 0.25, "xFrom": -0.875, "xTo": 2.875, "yFrom": -0.625, "yTo": 1.875, "centered": true, "unitLength": 0.2}, "polylines": [{"through": [[0, 0], [2, 0], [2, 1], [0, 1], [0, 0]], "orientation": true}], "texts": [{"at": [0.92, 0.1], "text": "C_{1}", "italic": true}, {"at": [2.07, 0.6], "text": "C_{2}", "italic": true}, {"at": [0.92, 1.1], "text": "C_{3}", "italic": true}, {"at": [0.07, 0.6], "text": "C_{4}", "italic": true}]}
{{< /apfigure >}}

*Rectangle and vector field for this example. The arrows show directions only; their lengths are not to scale.*

**Solution**

Note that curve $C$ is the union of its four sides, and each side is smooth. Therefore $C$ is piecewise smooth. Let $C_1$ represent the side from $(0,0)$ to $(2,0),$ let $C_2$ represent the side from $(2,0)$ to $(2,1),$ let $C_3$ represent the side from $(2,1)$ to $(0,1),$ and let $C_4$ represent the side from $(0,1)$ to $(0,0)$ (see the figure above). Then,

$$\int_C\mathbf{F}\cdot\mathbf{T}\,ds=\int_{C_1}\mathbf{F}\cdot\mathbf{T}\,ds+\int_{C_2}\mathbf{F}\cdot\mathbf{T}\,ds+\int_{C_3}\mathbf{F}\cdot\mathbf{T}\,ds+\int_{C_4}\mathbf{F}\cdot\mathbf{T}\,ds.$$

We want to compute each of the four integrals on the right-hand side using the formula for computing vector line integrals. Before doing this, we need a parameterization of each side of the rectangle. Here are four parameterizations (note that they traverse $C$ counterclockwise):

$$\begin{aligned}&C_1\text{: }\langle t,0\rangle,\ 0\le t\le2\\[4pt]&C_2\text{: }\langle2,t\rangle,\ 0\le t\le1\\[4pt]&C_3\text{: }\langle2-t,1\rangle,\ 0\le t\le2\\[4pt]&C_4\text{: }\langle0,1-t\rangle,\ 0\le t\le1.\end{aligned}$$

Therefore,

$$\begin{aligned}\int_{C_1}\mathbf{F}\cdot\mathbf{T}\,ds&=\int_0^2\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]&=\int_0^2\langle t-2(0),0-t\rangle\cdot\langle1,0\rangle\,dt=\int_0^2t\,dt\\[4pt]&=\left[\tfrac{t^2}{2}\right]_0^2=2.\end{aligned}$$

*Source note:* The source sends the reader to the formula for scalar line integrals at this place, and in both displays it writes the integrals of $\mathbf{F}\cdot\mathbf{T}$ with $d\mathbf{r}.$ These are vector line integrals, written $\int_C\mathbf{F}\cdot\mathbf{T}\,ds$ or $\int_C\mathbf{F}\cdot d\mathbf{r}.$

Notice that the value of this integral is positive, which should not be surprising. As we move along curve $C_1$ from left to right, our movement flows in the general direction of the vector field itself. At any point along $C_1,$ the tangent vector to the curve and the corresponding vector in the field form an angle that is less than $90^\circ.$ Therefore, the tangent vector and the force vector have a positive dot product all along $C_1,$ and the line integral will have positive value.

The calculations for the three other line integrals are done similarly:

$$\begin{aligned}\int_{C_2}\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\langle2-2t,t-2\rangle\cdot\langle0,1\rangle\,dt\\[4pt]&=\int_0^1(t-2)\,dt\\[4pt]&=\left[\tfrac{t^2}{2}-2t\right]_0^1=-\tfrac{3}{2},\end{aligned}$$

$$\begin{aligned}\int_{C_3}\mathbf{F}\cdot\mathbf{T}\,ds&=\int_0^2\langle(2-t)-2,1-(2-t)\rangle\cdot\langle-1,0\rangle\,dt\\[4pt]&=\int_0^2t\,dt=2,\end{aligned}$$

and

$$\begin{aligned}\int_{C_4}\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\langle-2(1-t),1-t\rangle\cdot\langle0,-1\rangle\,dt\\[4pt]&=\int_0^1(t-1)\,dt\\[4pt]&=\left[\tfrac{t^2}{2}-t\right]_0^1=-\tfrac{1}{2}.\end{aligned}$$

Thus, we have $\int_C\mathbf{F}\cdot d\mathbf{r}=2.$

{{< fillin
  question="Calculate line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}$ is vector field $\langle y^2,2xy+1\rangle$ and $C$ is a triangle with vertices $(0,0),$ $(4,0),$ and $(0,5),$ oriented counterclockwise."
  answer="0"
  answerForm="decimal"
  hint="Write the triangle as a union of its three sides, then calculate three separate line integrals."
>}}

## Applications of Line Integrals

Scalar line integrals have many applications. They can be used to calculate the length or mass of a wire, the surface area of a sheet of a given height, or the electric potential of a charged wire given a linear charge density. Vector line integrals are extremely useful in physics. They can be used to calculate the work done on a particle as it moves through a force field, or the flow rate of a fluid across a curve. Here, we calculate the mass of a wire using a scalar line integral and the work done by a force using a vector line integral.

Suppose that a piece of wire is modeled by curve $C$ in space. The mass per unit length (the linear density) of the wire is a continuous function $\rho(x,y,z).$ We can calculate the total mass of the wire using the scalar line integral $\int_C\rho(x,y,z)\,ds.$ The reason is that mass is density multiplied by length, and therefore the mass of a small piece of the wire can be approximated by $\rho(x^*,y^*,z^*)\Delta s$ for some point $(x^*,y^*,z^*)$ in the piece. Letting the length of the pieces shrink to zero with a limit yields the line integral $\int_C\rho(x,y,z)\,ds.$

*Source note:* The source writes “the density of a small piece of the wire” for the product $\rho(x^*,y^*,z^*)\Delta s.$ Density multiplied by length is mass.

### Example: Calculating the Mass of a Wire

Calculate the mass of a spring in the shape of a curve parameterized by $\langle t,2\cos t,2\sin t\rangle,$ $0\le t\le\tfrac{\pi}{2},$ with a density function given by $\rho(x,y,z)=e^x+yz$ kg/m (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel": "A box in space with x from 0 to π/2, y from 0 to 2, and z from 0 to 2. A curve starts at the point (0, 2, 0) on the floor of the box, rises steeply at first and then levels off, and ends at the point (π/2, 0, 2) at the top of the box. An arrowhead points toward that end.", "projection": {"x": [-19.3, 1.5], "y": [55, 0.95], "z": [90, 1.3]}, "unit": 95, "boxes": [{"from": [0, 0, 0], "to": ["pi/2", 2, 2], "hidden": "show", "ticks": [{"edge": "*00", "step": 0.5, "along": "-y"}, {"edge": "*00", "step": 0.1, "along": "-y", "labels": false, "length": 2.5}, {"edge": "1*0", "step": 0.5, "along": "x"}, {"edge": "1*0", "step": 0.1, "along": "x", "labels": false, "length": 2.5}, {"edge": "00*", "step": 0.5, "along": "-x"}, {"edge": "00*", "step": 0.1, "along": "-x", "labels": false, "length": 2.5}]}], "curves": [{"x": "t", "y": "2cos(t)", "z": "2sin(t)", "from": 0, "to": "pi/2", "orientation": [1.2]}], "points": [{"at": [0, 2, 0], "label": "(0, 2, 0)", "labelOffset": [-9, 2]}, {"at": ["pi/2", 0, 2], "label": "(\\frac{π}{2}, 0, 2)", "labelOffset": [-6, 26]}], "texts": [{"at": ["pi/4", 0, 0], "text": "x", "italic": true, "dx": -14, "dy": 38}, {"at": ["pi/2", 1, 0], "text": "y", "italic": true, "dx": 44, "dy": 20}, {"at": [0, 0, 1], "text": "z", "italic": true, "dx": -52, "dy": 4}]}
{{< /apfigure >}}

*The wire from this example.*

**Solution**

To calculate the mass of the spring, we must find the value of the scalar line integral $\int_C(e^x+yz)\,ds,$ where $C$ is the given helix. To calculate this integral, we write it in terms of $t$ using the first formula in the theorem on scalar line integral calculation:

$$\begin{aligned}\int_C(e^x+yz)\,ds&=\int_0^{\pi/2}\left((e^t+4\cos t\sin t)\sqrt{1+(-2\sin t)^2+(2\cos t)^2}\right)dt\\[4pt]&=\int_0^{\pi/2}\left((e^t+4\cos t\sin t)\sqrt{5}\right)dt\\[4pt]&=\sqrt{5}\left[e^t+2\sin^2t\right]_{t=0}^{t=\pi/2}\\[4pt]&=\sqrt{5}(e^{\pi/2}+1).\end{aligned}$$

Therefore, the mass is $\sqrt{5}(e^{\pi/2}+1)$ kg.

*Source note:* Under the first radical, the source has $(-2\cos t)^2+(2\sin t)^2.$ The derivative of $2\cos t$ is $-2\sin t$ and that of $2\sin t$ is $2\cos t,$ as written here. The sum is 4 either way.

{{< fillin
  question="Calculate the mass of a spring in the shape of a helix parameterized by $\mathbf{r}(t)=\langle\cos t,\sin t,t\rangle,$ $0\le t\le6\pi,$ with a density function given by $\rho(x,y,z)=x+y+z$ kg/m. Enter the exact value in kilograms."
  answer="18\sqrt{2}\pi^2"
  answerForm="evaluated-trig radians single-term"
  hint="Calculate the line integral of $\rho$ over the curve with parameterization $\mathbf{r}.$ After typing a square root, press the right-arrow key before typing what follows it."
>}}

When we first defined vector line integrals, we used the concept of work to motivate the definition. Therefore, it is not surprising that calculating the work done by a vector field representing a force is a standard use of vector line integrals. Recall that if an object moves along curve $C$ in force field $\mathbf{F},$ then the work required to move the object is given by $\int_C\mathbf{F}\cdot d\mathbf{r}.$

### Example: Calculating Work

How much work is required to move an object in vector force field $\mathbf{F}=\langle yz,xy,xz\rangle$ along path $\mathbf{r}(t)=\langle t^2,t,t^4\rangle,$ $0\le t\le1?$ See the following figure.

**Solution**

Let $C$ denote the given path. We need to find the value of $\int_C\mathbf{F}\cdot d\mathbf{r}.$ To do this, we use the formula for computing vector line integrals:

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\left(\langle t^5,t^3,t^6\rangle\cdot\langle2t,1,4t^3\rangle\right)dt\\[4pt]&=\int_0^1(2t^6+t^3+4t^9)\,dt\\[4pt]&=\left[\tfrac{2t^7}{7}+\tfrac{t^4}{4}+\tfrac{2t^{10}}{5}\right]_{t=0}^{t=1}=\tfrac{131}{140}.\end{aligned}$$

{{< apfigure kind="space" >}}
{"ariaLabel": "A vector field in a box in space with x, y, and z from 0 to 1. A curve starts at the origin, stays low at first, then climbs steeply to the opposite corner (1, 1, 1), with an arrowhead pointing that way. The arrows are tiny near the origin.", "projection": {"x": [238, 0.55], "y": [-7, 1], "z": [90, 0.95]}, "unit": 250, "boxes": [{"from": [0, 0, 0], "to": [1, 1, 1], "hidden": "show", "ticks": [{"edge": "*10", "step": 0.5, "along": "y"}, {"edge": "*10", "step": 0.1, "along": "y", "labels": false, "length": 2.5}, {"edge": "1*0", "step": 0.5, "along": "x"}, {"edge": "1*0", "step": 0.1, "along": "x", "labels": false, "length": 2.5}, {"edge": "10*", "step": 0.5, "along": "-y"}, {"edge": "10*", "step": 0.1, "along": "-y", "labels": false, "length": 2.5}]}], "curves": [{"x": "t^2", "y": "t", "z": "t^4", "from": 0, "to": 1, "orientation": [0.8]}], "vectorField": {"P": "y*z", "Q": "x*y", "R": "x*z", "xFrom": 0.1, "xTo": 0.775, "xStep": 0.225, "yFrom": 0.1, "yTo": 0.775, "yStep": 0.225, "zFrom": 0.1, "zTo": 0.775, "zStep": 0.225}, "texts": [{"at": [1, 0.5, 0], "text": "y", "italic": true, "dx": -8, "dy": 36}, {"at": [0.5, 1, 0], "text": "x", "italic": true, "dx": 36, "dy": 14}, {"at": [1, 0, 0.5], "text": "z", "italic": true, "dx": -40, "dy": 4}]}
{{< /apfigure >}}

*The curve and vector field for this example.*

*Source note:* The curve in the source’s drawing passes through points with $y=x^2,$ and it runs on past $z=1$ to about $z=6.$ On the path of this example $x=y^2,$ and the path ends at $(1,1,1).$ That path is drawn here.

## Flux and Circulation

We close this section by discussing two key concepts related to line integrals: flux across a plane curve and circulation along a plane curve. Flux is used in applications to calculate fluid flow across a curve, and the concept of circulation is important for characterizing conservative gradient fields in terms of line integrals. Both these concepts are used heavily throughout the rest of this chapter. The idea of flux is especially important for Green’s theorem, and in higher dimensions for Stokes’ theorem and the divergence theorem.

Let $C$ be a plane curve and let $\mathbf{F}$ be a vector field in the plane. Imagine $C$ is a membrane across which fluid flows, but $C$ does not impede the flow of the fluid. In other words, $C$ is an idealized membrane invisible to the fluid. Suppose $\mathbf{F}$ represents the velocity field of the fluid. How could we quantify the rate at which the fluid is crossing $C$?

Recall that the line integral of $\mathbf{F}$ along $C$ is $\int_C\mathbf{F}\cdot\mathbf{T}\,ds$—in other words, the line integral is the dot product of the vector field with the unit tangential vector with respect to arc length. If we replace the unit tangential vector with unit normal vector $\mathbf{N}(t)$ and instead compute integral $\int_C\mathbf{F}\cdot\mathbf{N}\,ds,$ we determine the flux across $C.$ To be precise, the definition of integral $\int_C\mathbf{F}\cdot\mathbf{N}\,ds$ is the same as integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$ except the $\mathbf{T}$ in the Riemann sum is replaced with $\mathbf{N}.$ Therefore, the flux across $C$ is defined as

$$\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\lim_{n\to\infty}\sum_{i=1}^n\mathbf{F}(P_i^*)\cdot\mathbf{N}(P_i^*)\Delta s_i,$$

where $P_i^*$ and $\Delta s_i$ are defined as they were for integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds.$ Therefore, a flux integral is an integral that is *perpendicular* to a vector line integral, because $\mathbf{N}$ and $\mathbf{T}$ are perpendicular vectors.

If $\mathbf{F}$ is a velocity field of a fluid and $C$ is a curve that represents a membrane, then the flux of $\mathbf{F}$ across $C$ is the quantity of fluid flowing across $C$ per unit time, or the rate of flow.

More formally, let $C$ be a plane curve parameterized by $\mathbf{r}(t)=\langle x(t),y(t)\rangle,$ $a\le t\le b.$ Let $\mathbf{n}(t)=\langle y'(t),-x'(t)\rangle$ be the vector that is normal to $C$ at the endpoint of $\mathbf{r}(t)$ and points to the right as we traverse $C$ in the positive direction (see the following figure). Then, $\mathbf{N}(t)=\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}$ is the unit normal vector to $C$ at the endpoint of $\mathbf{r}(t)$ that points to the right as we traverse $C.$

{{< callout type="info" >}}
**Definition.** The **flux** of $\mathbf{F}$ across $C$ is line integral $\int_C\mathbf{F}\cdot\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}\,ds.$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel": "A curve C without axes, with arrowheads that point from its upper right end down to its lower left end. The arrows of a vector field F point upward, those at the right leaning to the right. At one point of the curve two arrows start: the normal vector n, at a right angle to the curve and pointing up to the left, and the longer vector F, pointing up and slightly to the right.", "axes": false, "xMin": 0, "xMax": 53, "yMin": 0, "yMax": 50, "unit": 8, "parametric": [{"x": "2.75+17.58(1-t)+44.32(1-t)^2-12.86(1-t)^3", "y": "0.24+65.96(1-t)-16.4(1-t)^2-9.38(1-t)^3", "from": 0, "to": 1, "orientation": [0.18, 0.8], "light": true}], "vectorField": {"P": "0.17+0.17*arctan((x-22)/4)/1.5708", "Q": "1", "xStep": 8, "yStep": 8, "xFrom": 2, "xTo": 50, "yFrom": 3, "yTo": 43, "scale": 5.6, "exclude": [{"at": [25.6, 33], "r": 4.5}, {"at": [24, 38], "r": 4.5}, {"at": [50, 35], "r": 1}, {"at": [26, 27], "r": 1}]}, "segments": [{"from": [25.4025, 31.1871], "to": [20.9622, 37.8417], "arrows": "end"}, {"from": [25.4025, 31.1871], "to": [28.358, 43.187], "arrows": "end"}, {"from": [9.2, 26.6], "to": [14.2227, 21.4225], "arrows": "end"}], "polylines": [{"through": [[24.6809, 32.2685], [23.5995, 31.5469], [24.3211, 30.4655]]}], "texts": [{"at": [4.5, 27.6], "text": "Curve \\mathit{C}"}, {"at": [20.9622, 37.8417], "text": "n", "bold": true, "dx": -13, "dy": 2}, {"at": [28.35789843773434, 43.1871], "text": "F", "bold": true, "dx": -14, "dy": 2}, {"at": [31, 17], "text": "Vector field \\mathbf{F}"}]}
{{< /apfigure >}}

*The flux of vector field $\mathbf{F}$ across curve $C$ is computed by an integral similar to a vector line integral.*

We now give a formula for calculating the flux across a curve. This formula is analogous to the formula used to calculate a vector line integral (see the formula for computing vector line integrals).

{{< callout type="info" >}}
**Calculating Flux across a Curve**

Let $\mathbf{F}$ be a vector field and let $C$ be a smooth curve with parameterization $\mathbf{r}(t)=\langle x(t),y(t)\rangle,$ $a\le t\le b.$ Let $\mathbf{n}(t)=\langle y'(t),-x'(t)\rangle.$ The flux of $\mathbf{F}$ across $C$ is

$$\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{n}(t)\,dt.$$
{{< /callout >}}

**Proof**

The proof of this formula is similar to the proof of the formula for scalar line integral calculation. Before deriving the formula, note that $\lVert\mathbf{n}(t)\rVert=\lVert\langle y'(t),-x'(t)\rangle\rVert=\sqrt{(y'(t))^2+(x'(t))^2}=\lVert\mathbf{r}'(t)\rVert.$ Therefore,

$$\begin{aligned}\int_C\mathbf{F}\cdot\mathbf{N}\,ds&=\int_C\mathbf{F}\cdot\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}\,ds\\[4pt]&=\int_a^b\mathbf{F}\cdot\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}\lVert\mathbf{r}'(t)\rVert\,dt\\[4pt]&=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{n}(t)\,dt.\end{aligned}$$

□

### Example: Flux across a Curve

Calculate the flux of $\mathbf{F}=\langle2x,2y\rangle$ across a unit circle oriented counterclockwise (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel": "A vector field on x- and y-axes. The arrows point straight away from the origin and are longer farther from it. The unit circle is drawn around the origin with arrowheads that run counterclockwise.", "xMin": -3.25, "xMax": 3.25, "yMin": -1.7, "yMax": 1.7, "unit": 74, "grid": false, "tickLabels": true, "tickStep": 0.5, "vectorField": {"P": "2x", "Q": "2y", "xStep": 0.3, "yStep": 0.3, "xFrom": -2.85, "xTo": 2.85, "yFrom": -1.35, "yTo": 1.35}, "xBareTicks": [-1, 1], "yBareTicks": [-1, 1], "texts": [{"at": [1, 0], "text": "1", "dx": 6, "dy": 16, "anchor": "start"}, {"at": [-1, 0], "text": "−1", "dx": 5, "dy": -6, "anchor": "start"}, {"at": [0, 1], "text": "1", "dx": -7, "dy": -7, "anchor": "end"}, {"at": [0, -1], "text": "−1", "dx": -7, "dy": 17, "anchor": "end"}], "circles": [{"at": [0, 0], "r": 1, "orientation": [45, 135, 225, 315]}]}
{{< /apfigure >}}

*A unit circle in vector field $\mathbf{F}=\langle2x,2y\rangle.$*

**Solution**

To compute the flux, we first need a parameterization of the unit circle. We can use the standard parameterization $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ $0\le t\le2\pi.$ The normal vector to a unit circle is $\langle\cos t,\sin t\rangle.$ Therefore, the flux is

$$\begin{aligned}\int_C\mathbf{F}\cdot\mathbf{N}\,ds&=\int_0^{2\pi}\langle2\cos t,2\sin t\rangle\cdot\langle\cos t,\sin t\rangle\,dt\\[4pt]&=\int_0^{2\pi}(2\cos^2t+2\sin^2t)\,dt=2\int_0^{2\pi}(\cos^2t+\sin^2t)\,dt\\[4pt]&=2\int_0^{2\pi}dt=4\pi.\end{aligned}$$

{{< fillin
  question="Calculate the flux of $\mathbf{F}=\langle x+y,2y\rangle$ across the line segment from $(0,0)$ to $(2,3),$ where the curve is oriented from left to right."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  hint="Use the formula in the theorem on calculating flux across a curve."
>}}

Let $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle$ be a two-dimensional vector field. Recall that integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds$ is sometimes written as $\int_C P\,dx+Q\,dy.$ Analogously, flux $\int_C\mathbf{F}\cdot\mathbf{N}\,ds$ is sometimes written in the notation $\int_C-Q\,dx+P\,dy,$ because the unit normal vector $\mathbf{N}$ is perpendicular to the unit tangent $\mathbf{T}.$ Rotating the vector $d\mathbf{r}=\langle dx,dy\rangle$ by $90^\circ$ results in vector $\langle dy,-dx\rangle.$ Therefore, the line integral in the example on the flux across a unit circle can be written as $\int_C-2y\,dx+2x\,dy.$

*Source note:* For this last integral, the source refers to the example with the rectangle. Its field is $\langle x-2y,y-x\rangle;$ the integral belongs to the field $\langle2x,2y\rangle$ and the unit circle.

Now that we have defined flux, we can turn our attention to circulation. The line integral of vector field $\mathbf{F}$ along an oriented closed curve is called the **circulation** of $\mathbf{F}$ along $C.$ Circulation line integrals have their own notation: $\oint_C\mathbf{F}\cdot\mathbf{T}\,ds.$ The circle on the integral symbol denotes that $C$ is “circular” in that it has no endpoints. An example below shows a calculation of circulation.

*Source note:* The source prints this integral with a plain integral sign, without the circle that the next sentence describes. It also refers to the example on a semicircle for a calculation of circulation; a semicircle is not a closed curve.

To see where the term *circulation* comes from and what it measures, let $\mathbf{v}$ represent the velocity field of a fluid and let $C$ be an oriented closed curve. At a particular point $P,$ the closer the direction of $\mathbf{v}(P)$ is to the direction of $\mathbf{T}(P),$ the larger the value of the dot product $\mathbf{v}(P)\cdot\mathbf{T}(P).$ The maximum value of $\mathbf{v}(P)\cdot\mathbf{T}(P)$ occurs when the two vectors are pointing in the exact same direction; the minimum value of $\mathbf{v}(P)\cdot\mathbf{T}(P)$ occurs when the two vectors are pointing in opposite directions. Thus, the value of the circulation $\oint_C\mathbf{v}\cdot\mathbf{T}\,ds$ measures the tendency of the fluid to move in the direction of $C.$

### Example: Calculating Circulation

Let $\mathbf{F}=\langle-y,x\rangle$ be the vector field from the example on evaluating a vector line integral and let $C$ represent the unit circle oriented counterclockwise. Calculate the circulation of $\mathbf{F}$ along $C.$

**Solution**

We use the standard parameterization of the unit circle: $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ $0\le t\le2\pi.$ Then, $\mathbf{F}(\mathbf{r}(t))=\langle-\sin t,\cos t\rangle$ and $\mathbf{r}'(t)=\langle-\sin t,\cos t\rangle.$ Therefore, the circulation of $\mathbf{F}$ along $C$ is

$$\begin{aligned}\oint_C\mathbf{F}\cdot\mathbf{T}\,ds&=\int_0^{2\pi}\langle-\sin t,\cos t\rangle\cdot\langle-\sin t,\cos t\rangle\,dt\\[4pt]&=\int_0^{2\pi}(\sin^2t+\cos^2t)\,dt\\[4pt]&=\int_0^{2\pi}dt=2\pi.\end{aligned}$$

Notice that the circulation is positive. The reason for this is that the orientation of $C$ “flows” with the direction of $\mathbf{F}.$ At any point along the circle, the tangent vector and the vector from $\mathbf{F}$ form an angle of less than $90^\circ,$ and therefore the corresponding dot product is positive.

*Source note:* The source gives this as the vector field from the example on independence of parameterization, which has no vector field.

In the preceding example, what if we had oriented the unit circle clockwise? We denote the unit circle oriented clockwise by $-C.$ Then

$$\oint_{-C}\mathbf{F}\cdot\mathbf{T}\,ds=-\oint_C\mathbf{F}\cdot\mathbf{T}\,ds=-2\pi.$$

Notice that the circulation is negative in this case. The reason for this is that the orientation of the curve flows against the direction of $\mathbf{F}.$

{{< fillin
  question="Calculate the circulation of $\mathbf{F}(x,y)=\left\langle-\frac{y}{x^2+y^2},\frac{x}{x^2+y^2}\right\rangle$ along a unit circle oriented counterclockwise. Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Use the formula for computing vector line integrals."
>}}

### Example: Calculating Work

Calculate the work done on a particle that traverses circle $C$ of radius 2 centered at the origin, oriented counterclockwise, by field $\mathbf{F}(x,y)=\langle-2,y\rangle.$ Assume the particle starts its movement at $(2,0).$

**Solution**

The work done by $\mathbf{F}$ on the particle is the circulation of $\mathbf{F}$ along $C$: $\oint_C\mathbf{F}\cdot\mathbf{T}\,ds.$ We use the parameterization $\mathbf{r}(t)=\langle2\cos t,2\sin t\rangle,$ $0\le t\le2\pi$ for $C.$ Then, $\mathbf{r}'(t)=\langle-2\sin t,2\cos t\rangle$ and $\mathbf{F}(\mathbf{r}(t))=\langle-2,2\sin t\rangle.$ Therefore, the circulation of $\mathbf{F}$ along $C$ is

$$\begin{aligned}\oint_C\mathbf{F}\cdot\mathbf{T}\,ds&=\int_0^{2\pi}\langle-2,2\sin t\rangle\cdot\langle-2\sin t,2\cos t\rangle\,dt\\[4pt]&=\int_0^{2\pi}(4\sin t+4\sin t\cos t)\,dt\\[4pt]&=\left[-4\cos t+2\sin^2t\right]_0^{2\pi}\\[4pt]&=(-4\cos(2\pi)+2\sin^2(2\pi))-(-4\cos(0)+2\sin^2(0))\\[4pt]&=-4+4=0.\end{aligned}$$

The force field does zero work on the particle.

*Source note:* The source writes $4\sin^2t$ in the antiderivative and in its value at 0. An antiderivative of $4\sin t\cos t$ is $2\sin^2t,$ which the source has in the value at $2\pi.$ The result is the same.

Notice that the circulation of $\mathbf{F}$ along $C$ is zero. Furthermore, notice that since $\mathbf{F}$ is the gradient of $f(x,y)=-2x+\tfrac{y^2}{2},$ $\mathbf{F}$ is conservative. We prove in a later section that under certain broad conditions, the circulation of a conservative vector field along a closed curve is zero.

{{< fillin
  question="Calculate the work done by field $\mathbf{F}(x,y)=\langle2x,3y\rangle$ on a particle that traverses the unit circle. Assume the particle begins its movement at $(-1,0).$"
  answer="0"
  answerForm="decimal"
  hint="Use the formula for computing vector line integrals."
>}}

## Key concepts

- Line integrals generalize the notion of a single-variable integral to higher dimensions. The domain of integration in a single-variable integral is a line segment along the $x$-axis, but the domain of integration in a line integral is a curve in a plane or in space.
- If $C$ is a curve, then the length of $C$ is $\int_C ds.$
- There are two kinds of line integral: scalar line integrals and vector line integrals. Scalar line integrals can be used to calculate the mass of a wire; vector line integrals can be used to calculate the work done on a particle traveling through a field.
- Scalar line integrals can be calculated using the first of the key equations below; vector line integrals can be calculated using the second.
- Two key concepts expressed in terms of line integrals are flux and circulation. Flux measures the rate that a field crosses a given line; circulation measures the tendency of a field to move in the same direction as a given closed curve.

## Key equations

| | |
| :--- | :--- |
| **Calculating a scalar line integral** | $\int_C f(x,y,z)\,ds=\int_a^b f(\mathbf{r}(t))\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}\,dt$ |
| **Calculating a vector line integral** | $\begin{aligned}&\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C\mathbf{F}\cdot\mathbf{T}\,ds=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]&\text{or}\\[4pt]&\int_C P\,dx+Q\,dy+R\,dz\\[4pt]&\quad=\int_a^b\left(P(\mathbf{r}(t))\tfrac{dx}{dt}+Q(\mathbf{r}(t))\tfrac{dy}{dt}+R(\mathbf{r}(t))\tfrac{dz}{dt}\right)dt\end{aligned}$ |
| **Calculating flux** | $\int_C\mathbf{F}\cdot\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}\,ds=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{n}(t)\,dt$ |

## Key terms

- **circulation** — the tendency of a fluid to move in the direction of curve $C.$ If $C$ is a closed curve, then the circulation of $\mathbf{F}$ along $C$ is line integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$ which we also denote $\oint_C\mathbf{F}\cdot\mathbf{T}\,ds$
- **closed curve** — a curve for which there exists a parameterization $\mathbf{r}(t),$ $a\le t\le b,$ such that $\mathbf{r}(a)=\mathbf{r}(b),$ and the curve is traversed exactly once
- **flux** — the rate of a fluid flowing across a curve in a vector field; the flux of vector field $\mathbf{F}$ across plane curve $C$ is line integral $\int_C\mathbf{F}\cdot\tfrac{\mathbf{n}(t)}{\lVert\mathbf{n}(t)\rVert}\,ds$
- **line integral** — the integral of a function along a curve in a plane or in space
- **orientation of a curve** — the orientation of a curve $C$ is a specified direction of $C$
- **piecewise smooth curve** — an oriented curve that is not smooth, but can be written as the union of finitely many smooth curves
- **scalar line integral** — the scalar line integral of a function $f$ along a curve $C$ with respect to arc length is the integral $\int_C f\,ds;$ it is the integral of a scalar function $f$ along a curve in a plane or in space; such an integral is defined in terms of a Riemann sum, as is a single-variable integral
- **vector line integral** — the vector line integral of vector field $\mathbf{F}$ along curve $C$ is the integral of the dot product of $\mathbf{F}$ with unit tangent vector $\mathbf{T}$ of $C$ with respect to arc length, $\int_C\mathbf{F}\cdot\mathbf{T}\,ds;$ such an integral is defined in terms of a Riemann sum, similar to a single-variable integral

## Practice

### Calculate a scalar line integral along a curve

{{< multiplechoice
  question="Determine whether the statement is true or false: Line integral $\int_C f(x,y)\,ds$ is equal to a definite integral if $C$ is a smooth curve defined on $[a,b]$ and if function $f$ is continuous on some region that contains curve $C.$"
  answer="true"
  hint="Look at the two sides of the formula in the theorem on evaluating a scalar line integral, and at the conditions the theorem sets."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the statement is true or false: If $C$ is given by $x(t)=t,$ $y(t)=t,$ $0\le t\le1,$ then $\int_C xy\,ds=\int_0^1t^2\,dt.$"
  answer="false"
  hint="Write $ds$ in terms of $dt$ for this curve, then compare the two sides."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the line integral $\int_C(x-y)\,ds$ over the path $C\text{: }\mathbf{r}(t)=4t\mathbf{i}+3t\mathbf{j}$ when $0\le t\le2.$"
  answer="10"
  answerForm="decimal"
  hint="Find $\lVert\mathbf{r}'(t)\rVert$ first; it is the same for every $t$ on a straight line."
>}}

{{< fillin
  question="Evaluate $\int_C xy^4\,ds,$ where $C$ is the right half of circle $x^2+y^2=16$ and is traversed in the clockwise direction."
  answer="\frac{8192}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{8{,}192}{5}$"
  hint="Write $x$ and $y$ with the cosine and sine of an angle and choose the limits for the right half. A scalar line integral does not depend on the direction, so you may take the angle increasing."
>}}

{{< fillin
  question="Evaluate $\int_C\frac{y}{2x^2-y^2}\,ds,$ where $C$ is $x=t,$ $y=t,$ $1\le t\le5.$ Enter the exact value."
  answer="\sqrt{2}\ln(5)"
  answerForm="exact"
  answerDisplay="$\sqrt{2}\ln5$"
  hint="Substitute $x=t$ and $y=t$ and simplify the fraction before you integrate. After typing a square root, press the right-arrow key before typing what follows it."
>}}

{{< fillin
  question="Evaluate the line integral of scalar function $xy$ along parabolic path $y=x^2$ connecting the origin to point $(1,1).$ Enter the exact value."
  answer="\frac{25\sqrt{5}+1}{120}"
  answerForm="exact"
  hint="Parameterize the path with $x=t,$ $y=t^2,$ then use the substitution $u=1+4t^2.$ After typing a square root, press the right-arrow key before typing what follows it."
>}}

{{< fillin
  question="Evaluate line integral $\int_{\gamma}xe^y\,ds$ where $\gamma$ is the arc of curve $x=e^y$ from $(1,0)$ to $(e,1).$ Use a calculator or a computer. Round to three decimal places."
  answer="7.157"
  answerForm="decimal"
  hint="Use $y=t$ as the parameter, so $x=e^t,$ and write the integral in terms of $t.$ The substitution $u=e^{2t}$ helps if you integrate by hand."
>}}

{{< fillin
  question="Evaluate line integral $\int_{\gamma}(y^2-xy)\,ds,$ where $\gamma$ is curve $y=\ln x$ from $(1,0)$ toward $(e,1).$ Use a calculator or a computer. Round to three decimal places."
  answer="-1.538"
  answerForm="decimal"
  hint="Use $x=t$ as the parameter, so $y=\ln t,$ and include the factor $\lVert\mathbf{r}'(t)\rVert$ for $ds.$"
>}}

*Source note:* The value the source prints for this exercise is that of the integral with $dx$ in the place of $ds.$ The answer checked here is for the integral as stated, with $ds.$

*To enter $\rho,$ type rho.*

{{< fillin
  question="A spring is made of a thin wire twisted into the shape of a circular helix $x=2\cos t,$ $y=2\sin t,$ $z=t.$ Find the mass of two turns of the spring if the wire has constant mass density. Enter the exact mass in terms of the density $\rho.$"
  answer="4\pi\rho\sqrt{5}"
  answerForm="single-term"
  hint="The parameter $t$ increases by $2\pi$ in each turn. Multiply the length of the wire by its density."
>}}

### Calculate a vector line integral along an oriented curve in space

{{< multiplechoice
  question="Determine whether the statement is true or false: $\int_{-C}(P\,dx+Q\,dy)=\int_C(P\,dx-Q\,dy)$"
  answer="false"
  hint="Write each side as an integral of the form $\int_C\mathbf{F}\cdot d\mathbf{r},$ and compare them with property iii of vector line integrals."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y)=-1\mathbf{j},$ and $C$ is the part of the graph of $y=\frac{1}{2}x^3-x$ from $(2,2)$ to $(-2,-2).$"
  answer="4"
  answerForm="decimal"
  hint="Write $\mathbf{F}\cdot d\mathbf{r}$ in terms of $dx$ and $dy,$ and watch the direction in which the curve is traversed."
>}}

{{< fillin
  question="Evaluate $\int_C yz\,dx+xz\,dy+xy\,dz$ over the line segment from $(1,1,1)$ to $(3,2,0).$"
  answer="-1"
  answerForm="decimal"
  hint="Parameterize the segment as $(1-t)\langle1,1,1\rangle+t\langle3,2,0\rangle,$ $0\le t\le1.$"
>}}

{{< fillin
  question="Evaluate the line integral $\int_C y^2\,dx+x\,dy,$ where $C$ is the arc of the parabola $x=4-y^2$ from $(-5,-3)$ to $(0,2).$ Enter the exact value."
  answer="\frac{245}{6}"
  answerForm="decimal-or-fraction"
  hint="Use $y=t$ as the parameter; then $dx=-2t\,dt.$"
>}}

{{< fillin
  question="Evaluate line integral $\int_C xy\,dx+y\,dy$ over path $C$ given by $x=2t,$ $y=10t,$ where $0\le t\le1.$ Enter the exact value."
  answer="\frac{190}{3}"
  answerForm="decimal-or-fraction"
  hint="Replace $dx$ by $2\,dt$ and $dy$ by $10\,dt,$ and write $x$ and $y$ in terms of $t.$"
>}}

{{< fillin
  question="Find $\int_C y^2\,dx+(xy-x^2)\,dy$ along $C\text{: }y^2=9x$ from $(0,0)$ to $(1,3).$"
  answer="6.15"
  answerForm="decimal-or-fraction"
  hint="Use $y=t$ as the parameter, so $x=\frac{t^2}{9}.$"
>}}

{{< fillin
  question="Evaluate $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y,z)=x^2y\mathbf{i}+(x-z)\mathbf{j}+xyz\mathbf{k}$ and $C\text{: }\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}+2\mathbf{k},$ $0\le t\le1.$ Round to three decimal places."
  answer="-1.133"
  answerForm="decimal"
  hint="The third component of $\mathbf{r}(t)$ is constant, so the third component of $\mathbf{r}'(t)$ is 0."
>}}

{{< fillin
  question="Find the line integral of $\mathbf{F}(x,y,z)=12x^2\mathbf{i}-5xy\mathbf{j}+xz\mathbf{k}$ over path $C$ defined by $y=x^2,$ $z=x^3$ from point $(0,0,0)$ to point $(2,4,8).$ Round to three decimal places."
  answer="22.857"
  answerForm="decimal"
  hint="Use $x=t$ as the parameter and write $\mathbf{r}(t)$ and $\mathbf{r}'(t).$"
>}}

### Use a line integral to compute the work done in moving an object along a curve in a vector field

{{< fillin
  question="Find the work done by vector field $\mathbf{F}(x,y,z)=x\mathbf{i}+3xy\mathbf{j}-(x+z)\mathbf{k}$ on a particle moving along a line segment that goes from $(1,4,2)$ to $(0,5,1).$"
  answer="8"
  answerForm="decimal"
  hint="Parameterize the segment for $0\le t\le1$ and substitute all three components into $\mathbf{F}.$"
>}}

*To enter $\pi,$ type pi.*

{{< fillin
  question="Find the work done by force field $\mathbf{F}(x,y,z)=-\frac{1}{2}x\mathbf{i}-\frac{1}{2}y\mathbf{j}+\frac{1}{4}\mathbf{k}$ on a particle as it moves along the helix $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}+t\,\mathbf{k}$ from point $(1,0,0)$ to point $(-1,0,3\pi).$ Enter the exact value."
  answer="\frac{3\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Read the limits for $t$ from the third coordinates of the two points."
>}}

{{< fillin
  question="Find the work done by force $\mathbf{F}(x,y)=2y\mathbf{i}+3x\mathbf{j}+(x+y)\mathbf{k}$ in moving an object along curve $\mathbf{r}(t)=\cos(t)\mathbf{i}+\sin(t)\mathbf{j}+\frac{1}{6}\mathbf{k},$ where $0\le t\le2\pi.$ Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  hint="The third component of $\mathbf{r}(t)$ is constant. For the squares of sine and cosine, use the power-reducing formulas."
>}}

{{< fillin
  question="Find the work done by force field $\mathbf{F}(x,y)=-x\mathbf{i}-2y\mathbf{j}$ on an object moving along the path $C\text{: }y=x^3$ from $(0,0)$ to $(2,8).$"
  answer="-66"
  answerForm="decimal"
  hint="Use $x=t$ as the parameter, so $\mathbf{r}(t)=\langle t,t^3\rangle.$"
>}}

{{< fillin
  question="Find the work done by force field $\mathbf{F}(x,y,z)=x\mathbf{i}+y\mathbf{j}-5z\mathbf{k}$ on an object moving along the path $C\text{: }\mathbf{r}(t)=2\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}+t\,\mathbf{k},$ $0\le t\le2\pi.$ Enter the exact value."
  answer="-10\pi^2"
  answerForm="evaluated-trig radians single-term"
  hint="Compute $\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)$ and simplify it before you integrate."
>}}

{{< fillin
  question="Compute the work done by force $\mathbf{F}(x,y,z)=2x\mathbf{i}+3y\mathbf{j}-z\mathbf{k}$ along path $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}+t^3\mathbf{k},$ where $0\le t\le1.$"
  answer="2"
  answerForm="decimal"
  hint="Find $\mathbf{F}(\mathbf{r}(t))$ and $\mathbf{r}'(t),$ take their dot product, and integrate over $0\le t\le1.$"
>}}

{{< fillin
  question="Force $\mathbf{F}(x,y,z)=zy\mathbf{i}+x\mathbf{j}+z^2x\mathbf{k}$ acts on a particle that travels from the origin to point $(1,2,3).$ Calculate the work done if the particle travels along the path $(0,0,0)\to(1,0,0)\to(1,2,0)\to(1,2,3)$ along straight-line segments joining each pair of endpoints."
  answer="11"
  answerForm="decimal"
  hint="Add three line integrals, one for each segment. On each segment only one of the coordinates changes."
>}}

{{< fillin
  question="Force $\mathbf{F}(x,y,z)=zy\mathbf{i}+x\mathbf{j}+z^2x\mathbf{k}$ acts on a particle that travels from the origin to point $(1,2,3).$ Calculate the work done if the particle travels along the straight line joining the initial and final points."
  answer="\frac{39}{4}"
  answerForm="decimal-or-fraction"
  hint="Parameterize the line as $\langle t,2t,3t\rangle,$ $0\le t\le1.$"
>}}

{{< fillin
  question="How much work is required to move an object in vector field $\mathbf{F}(x,y)=y\mathbf{i}+3x\mathbf{j}$ along the upper part of ellipse $\frac{x^2}{4}+y^2=1$ from $(2,0)$ to $(-2,0)$? Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Parameterize the ellipse with $x=2\cos t$ and $y=\sin t,$ and find the values of $t$ at the two points."
>}}

{{< fillin
  question="An object moves in force field $\mathbf{F}(x,y,z)=y^2\mathbf{i}+2(x+1)y\mathbf{j}$ counterclockwise from point $(2,0)$ along elliptical path $x^2+4y^2=4$ to $(-2,0),$ and back to point $(2,0)$ along the $x$-axis. How much work is done by the force field on the object?"
  answer="0"
  answerForm="decimal"
  hint="Find the work along the ellipse and the work along the $x$-axis separately, then add them."
>}}

{{< fillin
  question="If an inverse force field $\mathbf{F}$ is given by $\mathbf{F}(x,y,z)=\frac{k}{\lVert\mathbf{r}\rVert^3}\mathbf{r},$ where $k$ is a constant, find the work done by $\mathbf{F}$ as its point of application moves along the $x$-axis from $A(1,0,0)$ to $B(2,0,0).$ Enter the work in terms of $k.$"
  answer="\frac{k}{2}"
  answerForm="single-term"
  hint="On the $x$-axis, $\mathbf{r}=\langle x,0,0\rangle.$ Write $\mathbf{F}$ there as a function of $x$ alone."
>}}

### Describe the flux and circulation of a vector field

{{< fillin
  question="Compute the flux of $\mathbf{F}=x^2\mathbf{i}+y\mathbf{j}$ across a line segment from $(0,0)$ to $(1,2),$ where the segment is oriented from $(0,0)$ to $(1,2).$ Enter the exact value."
  answer="-\frac{1}{3}"
  answerForm="decimal-or-fraction"
  hint="With $\mathbf{r}(t)=\langle t,2t\rangle,$ find $\mathbf{n}(t)=\langle y'(t),-x'(t)\rangle.$"
>}}

{{< fillin
  question="Let $\mathbf{F}=5\mathbf{j}$ and let $C$ be curve $y=0,$ $0\le x\le4,$ oriented from left to right. Find the flux across $C.$"
  answer="-20"
  answerForm="decimal"
  hint="Parameterize $C$ from left to right and find $\mathbf{n}(t)=\langle y'(t),-x'(t)\rangle,$ which points to the right of the direction of travel."
>}}

*Source note:* The source does not give this curve an orientation. The sign of the flux depends on it, so the question states the orientation that the source’s answer requires.

{{< fillin
  question="Let $\mathbf{F}=(x^2+y^3)\mathbf{i}+(2xy)\mathbf{j}.$ Calculate the flux of $\mathbf{F}$ across curve $C\text{: }x^2+y^2=9,$ oriented counterclockwise."
  answer="0"
  answerForm="decimal"
  hint="With $x=3\cos t$ and $y=3\sin t,$ the vector $\mathbf{n}(t)$ is $\langle3\cos t,3\sin t\rangle.$ Integrate over one full turn, term by term."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.2: Line Integrals](https://openstax.org/books/calculus-volume-3/pages/6-2-line-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The curves and the surface that the source draws without a formula are formulas fitted to its drawings. A source figure with two panels is drawn as two figures, one under another. The vector fields are drawn with fewer arrows than in the source; around the rectangle, the arrows have one length and arrowheads show the direction of travel, and the caption says that the lengths are not to scale. Around the curve that illustrates flux, the arrows of the field stand in even rows, and some of them cross the curve. The box around the wire has its axes named. The figure for the example on calculating work with a path in space shows the path of the example, with a note in place. The caption of the first figure in space says “the sheet between $C$ and $C'$” where the source names a color, and its $z$-axis is numbered anew, with a note in place. Cross-references to numbered equations, examples, and figures are reworded to name what they point to; four of them pointed to the wrong formula or example and are corrected, each with a note in place. The letter l in place of the number 1 in the range of an index and in a subscript, a comma in a subscript, a comma under a radical, a missing equals sign, two missing pairs of parentheses, and a few missing punctuation marks are corrected, and $\mathbf{r}$ is set in bold in the first example on a vector line integral and in the key equations. A sentence on a small width is shortened to what it says of the function; the range of an index and the point of a tangent vector are corrected in the paragraph on work, with one sentence moved up; limits are added to one integral; the mass of a small piece of wire is called its mass; two entries under a radical and the coefficient in an antiderivative are corrected; $ds$ stands for $d\mathbf{r}$ after $\mathbf{F}\cdot\mathbf{T}$ in the example with the rectangle; and the integrals of circulation have the sign with a circle, each with a note in place. Each checkpoint is an interactive component. The one with two parameterizations asks for the value once, and the hint of the one on the curve with $\sin(3t)$ names the three-variable formula, with a note in place. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The $[\mathrm{T}]$ marker and the computer algebra system are dropped; two questions say to use a calculator or a computer. The exercise on two paths to $(1,2,3)$ is asked in two parts, without its drawing and without the last question, whether the work is the same. The answer to the exercise with $y=\ln x$ is corrected, with a note in place. The two exercises on flux across a segment state an orientation, one of them with a note in place. The spring’s mass is asked in terms of $\rho.$ A comma in the key term on scalar line integrals is a semicolon, and the exercise on the flux across a circle is reworded to say that the curve is what is oriented. Lines on typing Greek letters, instructions on the form of an answer, hints for the practice exercises, and, in the hints of five questions, a sentence on typing past a square root are added.</small>
