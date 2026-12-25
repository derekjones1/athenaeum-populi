---
title: "Arc Length of a Curve and Surface Area"
description: >-
  The arc length of a curve given as a function of x or of y, approximated by
  line segments and computed with a definite integral, and the surface area of
  a surface of revolution — adapted from OpenStax Calculus Volume 2, Section
  2.4.
source_section: "2.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the length of a curve, $y=f(x),$ between two points.
- Determine the length of a curve, $x=g(y),$ between two points.
- Find the surface area of a solid of revolution.
{{< /callout >}}

In this section, we use definite integrals to find the arc length of a curve. We can think of **arc length** as the distance you would travel if you were walking along the path of the curve. Many real-world applications involve arc length. If a rocket is launched along a parabolic path, we might want to know how far the rocket travels. Or, if a curve on a map represents a road, we might want to know how far we have to drive to reach our destination.

We begin by calculating the arc length of curves defined as functions of $x,$ then we examine the same process for curves defined as functions of $y.$ (The process is identical, with the roles of $x$ and $y$ reversed.) The techniques we use to find arc length can be extended to find the surface area of a surface of revolution, and we close the section with an examination of this concept.

## Arc Length of the Curve $y=f(x)$

In previous applications of integration, we required the function $f(x)$ to be integrable, or at most continuous. However, for calculating arc length we have a more stringent requirement for $f(x).$ Here, we require $f(x)$ to be differentiable, and furthermore we require its derivative, $f'(x),$ to be continuous. Functions like this, which have continuous derivatives, are called *smooth*. (This property comes up again in later chapters.)

Let $f(x)$ be a smooth function defined over $[a,b].$ We want to calculate the length of the curve from the point $(a,f(a))$ to the point $(b,f(b)).$ We start by using line segments to approximate the length of the curve. For $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of $[a,b].$ Then, for $i=1,2,\ldots,n,$ construct a line segment from the point $(x_{i-1},f(x_{i-1}))$ to the point $(x_i,f(x_i)).$ Although it might seem logical to use either horizontal or vertical line segments, we want our line segments to approximate the curve as closely as possible. The following figure depicts this construct for $n=5.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve above the x-axis that rises steeply from its left end to a high point, falls to a low point, and rises again to its right end. The interval under it is divided by six equally spaced points, a = x₀, x₁, x₂, x₃, x₄, and x₅ = b, from each of which a dashed vertical line runs up to the curve; the points of the curve above them are marked and labeled f(x₀) through f(x₅), and consecutive marked points are joined by straight line segments.","xMin":-0.8,"xMax":6.9,"yMin":-0.9,"yMax":4.3,"unit":44,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[-13.62685411,33.59084383,-29.35823234,14.82640619,-4.643940217,0.8626774,-0.08529484376,0.003429107714],"from":1,"to":6,"arrows":false}],"segments":[{"from":[1,1.569],"to":[2,3.016]},{"from":[2,3.016],"to":[3,2.026]},{"from":[3,2.026],"to":[4,1.243]},{"from":[4,1.243],"to":[5,2.244]},{"from":[5,2.244],"to":[6,3.573]},{"from":[1,0],"to":[1,1.569],"dashed":true},{"from":[2,0],"to":[2,3.016],"dashed":true},{"from":[3,0],"to":[3,2.026],"dashed":true},{"from":[4,0],"to":[4,1.243],"dashed":true},{"from":[5,0],"to":[5,2.244],"dashed":true},{"from":[6,0],"to":[6,3.573],"dashed":true}],"points":[{"at":[1,1.569]},{"at":[2,3.016]},{"at":[3,2.026]},{"at":[4,1.243]},{"at":[5,2.244]},{"at":[6,3.573]}],"xMarks":[{"at":1,"label":"a = x₀"},{"at":2,"label":"x₁"},{"at":3,"label":"x₂"},{"at":4,"label":"x₃"},{"at":5,"label":"x₄"},{"at":6,"label":"x₅ = b"}],"texts":[{"at":[-0.3,-0.45],"text":"0"},{"at":[0.08,1.569],"text":"f(x₀)","italic":true},{"at":[1.2,3.316],"text":"f(x₁)","italic":true},{"at":[3.05,2.3259999999999996],"text":"f(x₂)","italic":true},{"at":[3.63,1.67],"text":"f(x₃)","italic":true},{"at":[4.2,2.564],"text":"f(x₄)","italic":true},{"at":[5.35,3.893],"text":"f(x₅)","italic":true}]}
{{< /apfigure >}}

*We can approximate the length of a curve by adding line segments.*

To help us find the length of each line segment, we look at the change in vertical distance as well as the change in horizontal distance over each interval. Because we have used a regular partition, the change in horizontal distance over each interval is given by $\Delta x.$ The change in vertical distance varies from interval to interval, though, so we use $\Delta y_i=f(x_i)-f(x_{i-1})$ to represent the change in vertical distance over the interval $[x_{i-1},x_i],$ as shown in the following figure. Note that some (or all) $\Delta y_i$ may be negative.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that starts at a point labeled f of x sub i minus 1, to the left of the y-axis, rises steeply, levels off above the y-axis, and falls slightly to a point labeled f of x sub i, to the right of it. A straight line segment joins the two points and is the hypotenuse of a right triangle whose other sides are a horizontal segment from the left point and a vertical segment up to the right point. The horizontal side is marked Δx and the vertical side Δy sub i. Dashed lines run down from the two points to x sub i minus 1 and x sub i on the x-axis.","xMin":-3.4,"xMax":3.7,"yMin":-0.7,"yMax":5.1,"unit":44,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[4.27988,0.02345,-0.16059,0.11777,-0.04053],"from":-2,"to":2,"arrows":false}],"segments":[{"from":[-2,2.0],"to":[2,3.978]},{"from":[-2,2.0],"to":[2,2.0]},{"from":[2,2.0],"to":[2,3.978]},{"from":[-2,0],"to":[-2,1.35],"dashed":true},{"from":[-2,1.35],"to":[-2,2.0]},{"from":[2,0],"to":[2,1.35],"dashed":true},{"from":[2,1.35],"to":[2,2.0]},{"from":[0.04,1.55],"to":[-2,1.55],"arrows":"end"},{"from":[0.86,1.55],"to":[2,1.55],"arrows":"end"},{"from":[2,3.978],"to":[2.66,3.978]},{"from":[2,2.0],"to":[2.66,2.0]},{"from":[2.45,3.35],"to":[2.45,3.978],"arrows":"end"},{"from":[2.45,2.62],"to":[2.45,2.0],"arrows":"end"}],"points":[{"at":[-2,2.0]},{"at":[2,3.978]}],"xMarks":[{"at":-2,"label":"xᵢ₋₁"},{"at":2,"label":"xᵢ"}],"texts":[{"at":[-0.25,-0.42],"text":"0"},{"at":[0.45,1.55],"text":"Δx","italic":true,"anchor":"middle","dy":5},{"at":[2.28,2.88],"text":"Δyᵢ","italic":true},{"at":[-3.3,1.9],"text":"f(xᵢ₋₁)","italic":true},{"at":[1.55,4.3580000000000005],"text":"f(xᵢ)","italic":true}]}
{{< /apfigure >}}

*A representative line segment approximates the curve over the interval $[x_{i-1},x_i].$*

By the Pythagorean theorem, the length of the line segment is $\sqrt{(\Delta x)^2+(\Delta y_i)^2}.$ We can also write this as $\Delta x\sqrt{1+((\Delta y_i)/(\Delta x))^2}.$ Now, by the Mean Value Theorem, there is a point $x_i^*\in[x_{i-1},x_i]$ such that $f'(x_i^*)=(\Delta y_i)/(\Delta x).$ Then the length of the line segment is given by $\Delta x\sqrt{1+[f'(x_i^*)]^2}.$ Adding up the lengths of all the line segments, we get

$$\text{Arc Length}\approx\sum_{i=1}^n\sqrt{1+[f'(x_i^*)]^2}\,\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to\infty,$ we have

$$\text{Arc Length}=\lim_{n\to\infty}\sum_{i=1}^n\sqrt{1+[f'(x_i^*)]^2}\,\Delta x=\int_a^b\sqrt{1+[f'(x)]^2}\,dx.$$

We summarize these findings in the following theorem.

{{< callout type="info" >}}
**Arc Length for $y=f(x)$**

Let $f(x)$ be a smooth function over the interval $[a,b].$ Then the arc length of the portion of the graph of $f(x)$ from the point $(a,f(a))$ to the point $(b,f(b))$ is given by

$$\text{Arc Length}=\int_a^b\sqrt{1+[f'(x)]^2}\,dx.$$
{{< /callout >}}

Note that we are integrating an expression involving $f'(x),$ so we need to be sure $f'(x)$ is integrable. This is why we require $f(x)$ to be smooth. The following example shows how to apply the theorem.

### Example: Calculating the Arc Length of a Function of $x$

Let $f(x)=2x^{3/2}.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,1].$ Round the answer to three decimal places.

**Solution**

We have $f'(x)=3x^{1/2},$ so $[f'(x)]^2=9x.$ Then, the arc length is

$$\begin{aligned}\text{Arc Length}&=\int_a^b\sqrt{1+[f'(x)]^2}\,dx\\[4pt]&=\int_0^1\sqrt{1+9x}\,dx.\end{aligned}$$

Substitute $u=1+9x.$ Then, $du=9\,dx.$ When $x=0,$ then $u=1,$ and when $x=1,$ then $u=10.$ Thus,

$$\begin{aligned}\text{Arc Length}&=\int_0^1\sqrt{1+9x}\,dx\\[4pt]&=\tfrac{1}{9}\int_0^1\sqrt{1+9x}\,9\,dx=\tfrac{1}{9}\int_1^{10}\sqrt{u}\,du\\[4pt]&=\tfrac{1}{9}\cdot\tfrac{2}{3}u^{3/2}\Big|_1^{10}=\tfrac{2}{27}\left[10\sqrt{10}-1\right]\approx2.268\text{ units}.\end{aligned}$$

{{< fillin
  question="Let $f(x)=(4/3)x^{3/2}.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,1].$ Round the answer to three decimal places."
  answer="1.697"
  answerForm="decimal"
  answerDisplay="$\tfrac{1}{6}(5\sqrt{5}-1)\approx1.697$"
  hint="Use the process from the previous example. Don’t forget to change the limits of integration."
>}}

Although it is nice to have a formula for calculating arc length, this particular theorem can generate expressions that are difficult to integrate. We study some techniques for integration in [Techniques of Integration](/math/calculus-volume-2/03-techniques-of-integration/). In some cases, we may have to use a computer or calculator to approximate the value of the integral.

### Example: Using a Computer or Calculator to Determine the Arc Length of a Function of $x$

Let $f(x)=x^2.$ Calculate the arc length of the graph of $f(x)$ over the interval $[1,3].$

**Solution**

We have $f'(x)=2x,$ so $[f'(x)]^2=4x^2.$ Then the arc length is given by

$$\text{Arc Length}=\int_a^b\sqrt{1+[f'(x)]^2}\,dx=\int_1^3\sqrt{1+4x^2}\,dx.$$

Using a computer to approximate the value of this integral, we get

$$\int_1^3\sqrt{1+4x^2}\,dx\approx8.26815.$$

{{< fillin
  question="Let $f(x)=\sin x.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,\pi].$ Use a computer or calculator to approximate the value of the integral. Round to four decimal places."
  answer="3.8202"
  answerForm="decimal"
  answerDisplay="$\text{Arc Length}\approx3.8202$"
  hint="Use the process from the previous example."
>}}

## Arc Length of the Curve $x=g(y)$

We have just seen how to approximate the length of a curve with line segments. If we want to find the arc length of the graph of a function of $y,$ we can repeat the same process, except we partition the $y$-axis instead of the $x$-axis. The following figure shows a representative line segment.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve to the right of the y-axis that starts at a point labeled g of y sub i minus 1, below the x-axis, rises steeply, crosses the x-axis, and bends to the right to a point labeled g of y sub i, above the x-axis. A straight line segment joins the two points and is the hypotenuse of a right triangle whose other sides are a horizontal segment from the lower point and a vertical segment up to the upper point. The horizontal side is marked Δx sub i. Dashed lines run from the y-axis at the heights y sub i minus 1 and y sub i to the two points, and the distance between those heights is marked Δy.","xMin":-1.5,"xMax":8.4,"yMin":-3.2,"yMax":3.5,"unit":40,"grid":false,"tickLabels":false,"curves":[{"kind":"sqrt","a":2,"h":3,"k":-2,"from":3,"to":7,"arrows":false}],"segments":[{"from":[3,-2],"to":[7,2]},{"from":[3,-2],"to":[7,-2]},{"from":[7,-2],"to":[7,2]},{"from":[0,2],"to":[7,2],"dashed":true},{"from":[0,-2],"to":[3,-2],"dashed":true},{"from":[1.03,-2],"to":[1.03,2],"arrows":true},{"from":[0.85,2],"to":[1.21,2]},{"from":[0.85,-2],"to":[1.21,-2]},{"from":[3,-2.15],"to":[3,-2.68]},{"from":[7,-2],"to":[7,-2.68]},{"from":[4.5,-2.42],"to":[3,-2.42],"arrows":"end"},{"from":[5.55,-2.42],"to":[7,-2.42],"arrows":"end"}],"points":[{"at":[3,-2]},{"at":[7,2]}],"yMarks":[{"at":2,"label":"yᵢ"},{"at":-2,"label":"yᵢ₋₁"}],"texts":[{"at":[-0.32,-0.42],"text":"0"},{"at":[1.2,0.7],"text":"Δy","italic":true},{"at":[5.02,-2.42],"text":"Δxᵢ","italic":true,"anchor":"middle","dy":5},{"at":[6.5,2.42],"text":"g(yᵢ)","italic":true},{"at":[1.55,-1.57],"text":"g(yᵢ₋₁)","italic":true}]}
{{< /apfigure >}}

*A representative line segment over the interval $[y_{i-1},y_i].$*

Then the length of the line segment is $\sqrt{(\Delta y)^2+(\Delta x_i)^2},$ which can also be written as $\Delta y\sqrt{1+((\Delta x_i)/(\Delta y))^2}.$ If we now follow the same development we did earlier, we get a formula for arc length of a function $x=g(y).$

{{< callout type="info" >}}
**Arc Length for $x=g(y)$**

Let $g(y)$ be a smooth function over a $y$ interval $[c,d].$ Then, the arc length of the graph of $g(y)$ from the point $(g(d),d)$ to the point $(g(c),c)$ is given by

$$\text{Arc Length}=\int_c^d\sqrt{1+[g'(y)]^2}\,dy.$$
{{< /callout >}}

### Example: Calculating the Arc Length of a Function of $y$

Let $g(y)=3y^3.$ Calculate the arc length of the graph of $g(y)$ over the interval $[1,2].$

**Solution**

We have $g'(y)=9y^2,$ so $[g'(y)]^2=81y^4.$ Then the arc length is

$$\text{Arc Length}=\int_c^d\sqrt{1+[g'(y)]^2}\,dy=\int_1^2\sqrt{1+81y^4}\,dy.$$

Using a computer to approximate the value of this integral, we obtain

$$\int_1^2\sqrt{1+81y^4}\,dy\approx21.0277.$$

{{< fillin
  question="Let $g(y)=1/y.$ Calculate the arc length of the graph of $g(y)$ over the interval $[1,4].$ Use a computer or calculator to approximate the value of the integral. Round to five decimal places."
  answer="3.15018"
  answerForm="decimal"
  answerDisplay="$\text{Arc Length}=3.15018$"
  hint="Use the process from the previous example."
>}}

## Area of a Surface of Revolution

The concepts we used to find the arc length of a curve can be extended to find the surface area of a surface of revolution. **Surface area** is the total area of the outer layer of an object. For objects such as cubes or bricks, the surface area of the object is the sum of the areas of all of its faces. For curved surfaces, the situation is a little more complex. Let $f(x)$ be a nonnegative smooth function over the interval $[a,b].$ We wish to find the surface area of the surface of revolution created by revolving the graph of $y=f(x)$ around the $x$-axis as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":8.8,"yMin":-4.6,"yMax":4.9,"unit":26,"grid":false,"tickLabels":false,"ariaLabel":"Panel (a): a wavy curve labeled y = f(x) above the x-axis, starting on the y-axis at a high point, falling to a low point, rising to a second high point, and falling again at its right end.","caption":"(a)","curves":[{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":0,"to":7.6,"arrows":false}],"texts":[{"at":[4.9,4.35],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":8.8,"yMin":-4.6,"yMax":4.9,"unit":26,"grid":false,"tickLabels":false,"ariaLabel":"Panel (b): the same curve y = f(x) and the surface formed by revolving it around the x-axis: a waisted, spool-like surface whose upper edge is the curve and whose lower edge is the curve's reflection in the x-axis. Its left end, on the y-axis, is drawn as an ellipse whose back half is dashed, and its right end as a narrow ellipse. Both axes are dashed where they run inside the surface.","caption":"(b)","curves":[{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":0,"to":7.6,"arrows":false},{"kind":"cosine","a":-1.3,"b":1.0471975512,"k":-2.6,"from":0,"to":7.6,"arrows":false}],"circles":[{"at":[0,0],"rx":1.92,"ry":3.9,"from":90,"to":270},{"at":[0,0],"rx":0.98,"ry":3.9,"from":-90,"to":90,"dashed":true},{"at":[7.6,0],"rx":0.15,"ry":2.464,"from":0,"to":360}],"areas":[{"top":{"circle":{"at":[0,0],"rx":1.92,"ry":3.9,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1.92,"ry":3.9,"arc":"lower"}},"from":-1.92,"to":0},{"top":{"curve":{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6}},"bottom":{"curve":{"kind":"cosine","a":-1.3,"b":1.0471975512,"k":-2.6}},"from":0,"to":7.6},{"top":{"circle":{"at":[7.6,0],"rx":0.15,"ry":2.464,"arc":"upper"}},"bottom":{"circle":{"at":[7.6,0],"rx":0.15,"ry":2.464,"arc":"lower"}},"from":7.6,"to":7.75}],"texts":[{"at":[4.9,4.35],"text":"y = f(x)","italic":true}],"xAxisDashed":[[-1.92,7.45]],"yAxisDashed":[[-3.9,3.9]]}
{{< /apfigure >}}

*(a) A curve representing the function $f(x).$ (b) The surface of revolution formed by revolving the graph of $f(x)$ around the $x$-axis.*

As we have done many times before, we are going to partition the interval $[a,b]$ and approximate the surface area by calculating the surface area of simpler shapes. We start by using line segments to approximate the curve, as we did earlier in this section. For $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of $[a,b].$ Then, for $i=1,2,\ldots,n,$ construct a line segment from the point $(x_{i-1},f(x_{i-1}))$ to the point $(x_i,f(x_i)).$ Now, revolve these line segments around the $x$-axis to generate an approximation of the surface of revolution as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":8.8,"yMin":-4.6,"yMax":4.9,"unit":26,"grid":false,"tickLabels":false,"ariaLabel":"Panel (a): the curve y = f(x) with the interval under it divided into five equal parts by vertical segments from the x-axis up to the curve. The points where those segments meet the curve are joined by straight line segments, which follow the curve closely.","caption":"(a)","curves":[{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":0,"to":7.6,"arrows":false}],"polylines":[{"through":[[0,3.9],[1.52,2.573],[3.04,1.301],[4.56,2.682],[6.08,3.895],[7.6,2.464]]}],"segments":[{"from":[0,0],"to":[0,3.9]},{"from":[1.52,0],"to":[1.52,2.573]},{"from":[3.04,0],"to":[3.04,1.301]},{"from":[4.56,0],"to":[4.56,2.682]},{"from":[6.08,0],"to":[6.08,3.895]},{"from":[7.6,0],"to":[7.6,2.464]}],"texts":[{"at":[4.9,4.35],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":8.8,"yMin":-4.6,"yMax":4.9,"unit":26,"grid":false,"tickLabels":false,"ariaLabel":"Panel (b): the surface formed by revolving the line segments around the x-axis: five bands, each a piece of a cone, joined end to end, whose upper edge is the broken line of segments and whose lower edge is its reflection in the x-axis; the second and fourth bands are shaded darker. The curve y = f(x) is drawn above the segments where it runs outside the surface and dashed where it dips inside, over the second and third bands. The left end, on the y-axis, is an ellipse whose back half is dashed, and the right end a narrow ellipse. Both axes are dashed where they run inside the surface.","caption":"(b)","curves":[{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":0,"to":1.52,"arrows":false},{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":1.52,"to":4.56,"dashed":true,"arrows":false},{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":4.56,"to":7.6,"arrows":false}],"polylines":[{"through":[[0,3.9],[1.52,2.573],[3.04,1.301],[4.56,2.682],[6.08,3.895],[7.6,2.464]]},{"through":[[0,-3.9],[1.52,-2.573],[3.04,-1.301],[4.56,-2.682],[6.08,-3.895],[7.6,-2.464]]}],"circles":[{"at":[0,0],"rx":1.54,"ry":3.9,"from":90,"to":270},{"at":[0,0],"rx":0.62,"ry":3.9,"from":-90,"to":90,"dashed":true},{"at":[7.6,0],"rx":0.15,"ry":2.464,"from":0,"to":360}],"areas":[{"top":{"circle":{"at":[0,0],"rx":1.54,"ry":3.9,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1.54,"ry":3.9,"arc":"lower"}},"from":-1.54,"to":0},{"top":{"polyline":{"through":[[0,3.9],[1.52,2.573],[3.04,1.301],[4.56,2.682],[6.08,3.895],[7.6,2.464]]}},"bottom":{"polyline":{"through":[[0,-3.9],[1.52,-2.573],[3.04,-1.301],[4.56,-2.682],[6.08,-3.895],[7.6,-2.464]]}},"from":0,"to":7.6},{"top":{"polyline":{"through":[[0,3.9],[1.52,2.573],[3.04,1.301],[4.56,2.682],[6.08,3.895],[7.6,2.464]]}},"bottom":{"polyline":{"through":[[0,-3.9],[1.52,-2.573],[3.04,-1.301],[4.56,-2.682],[6.08,-3.895],[7.6,-2.464]]}},"from":1.52,"to":3.04},{"top":{"polyline":{"through":[[0,3.9],[1.52,2.573],[3.04,1.301],[4.56,2.682],[6.08,3.895],[7.6,2.464]]}},"bottom":{"polyline":{"through":[[0,-3.9],[1.52,-2.573],[3.04,-1.301],[4.56,-2.682],[6.08,-3.895],[7.6,-2.464]]}},"from":4.56,"to":6.08},{"top":{"circle":{"at":[7.6,0],"rx":0.15,"ry":2.464,"arc":"upper"}},"bottom":{"circle":{"at":[7.6,0],"rx":0.15,"ry":2.464,"arc":"lower"}},"from":7.6,"to":7.75}],"texts":[{"at":[4.9,4.35],"text":"y = f(x)","italic":true}],"xAxisDashed":[[-1.54,7.45]],"yAxisDashed":[[-3.9,3.9]]}
{{< /apfigure >}}

*(a) Approximating $f(x)$ with line segments. (b) The surface of revolution formed by revolving the line segments around the $x$-axis.*

Notice that when each line segment is revolved around the axis, it produces a band. These bands are actually pieces of cones (think of an ice cream cone with the pointy end cut off). A piece of a cone like this is called a **frustum** of a cone.

To find the surface area of the band, we need to find the lateral surface area, $S,$ of the frustum (the area of just the slanted outside surface of the frustum, not including the areas of the top or bottom faces). Let $r_1$ and $r_2$ be the radii of the wide end and the narrow end of the frustum, respectively, and let $l$ be the slant height of the frustum as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A frustum of a cone standing on its wide end, centered on the y-axis above the x-axis. Its top and bottom rims are drawn as ellipses, the back half of the bottom one dashed. A dashed segment joined by a short line to its label r sub 2 runs from the y-axis to the edge of the top, a dashed segment labeled r sub 1 from the y-axis to the edge of the bottom, and the slanted side is labeled l. The y-axis is dashed where it runs inside the frustum.","xMin":-4.2,"xMax":4.6,"yMin":-0.6,"yMax":6.2,"unit":34,"grid":false,"tickLabels":false,"circles":[{"at":[0,4.5],"rx":2.1,"ry":0.39,"from":0,"to":360},{"at":[0,2.45],"rx":3,"ry":0.92,"from":180,"to":360},{"at":[0,2.45],"rx":3,"ry":0.87,"from":0,"to":180,"dashed":true}],"segments":[{"from":[-3,2.45],"to":[-2.1,4.5]},{"from":[3,2.45],"to":[2.1,4.5]},{"from":[0,4.5],"to":[2.1,4.5],"dashed":true},{"from":[0,2.45],"to":[3,2.45],"dashed":true},{"from":[1.25,5.2],"to":[1.0,4.55]}],"areas":[{"top":{"line":{"slope":2.2778,"intercept":9.2834}},"bottom":{"circle":{"at":[0,2.45],"rx":3,"ry":0.92,"arc":"lower"}},"from":-3,"to":-2.1},{"top":{"circle":{"at":[0,4.5],"rx":2.1,"ry":0.39,"arc":"upper"}},"bottom":{"circle":{"at":[0,2.45],"rx":3,"ry":0.92,"arc":"lower"}},"from":-2.1,"to":2.1},{"top":{"line":{"slope":-2.2778,"intercept":9.2834}},"bottom":{"circle":{"at":[0,2.45],"rx":3,"ry":0.92,"arc":"lower"}},"from":2.1,"to":3}],"texts":[{"at":[1.2,5.3],"text":"r₂","italic":true},{"at":[1.3,2.62],"text":"r₁","italic":true},{"at":[2.75,3.55],"text":"l","italic":true}],"yAxisDashed":[[1.53,4.11]]}
{{< /apfigure >}}

*A frustum of a cone can approximate a small part of surface area.*

We know the lateral surface area of a cone is given by

$$\text{Lateral Surface Area}=\pi rs,$$

where $r$ is the radius of the base of the cone and $s$ is the slant height (see the following figure).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A cone standing on its circular base, which is drawn as an ellipse with its back half dashed. A dashed segment labeled h runs from the apex straight down to the center of the base, a dashed segment labeled r runs from the center of the base to its edge, and the slanted side is labeled s.","unit":40,"segments":[{"from":[-2.876,0.159],"to":[-2.894,0.129]},{"from":[-2.894,0.129],"to":[-2.909,0.099]},{"from":[-2.909,0.099],"to":[-2.92,0.069]},{"from":[-2.92,0.069],"to":[-2.927,0.038]},{"from":[-2.927,0.038],"to":[-2.93,0.008]},{"from":[-2.93,0.008],"to":[-2.929,-0.023]},{"from":[-2.929,-0.023],"to":[-2.924,-0.053]},{"from":[-2.924,-0.053],"to":[-2.915,-0.084]},{"from":[-2.915,-0.084],"to":[-2.902,-0.114]},{"from":[-2.902,-0.114],"to":[-2.885,-0.144]},{"from":[-2.885,-0.144],"to":[-2.865,-0.174]},{"from":[-2.865,-0.174],"to":[-2.84,-0.204]},{"from":[-2.84,-0.204],"to":[-2.812,-0.233]},{"from":[-2.812,-0.233],"to":[-2.78,-0.262]},{"from":[-2.78,-0.262],"to":[-2.744,-0.291]},{"from":[-2.744,-0.291],"to":[-2.704,-0.319]},{"from":[-2.704,-0.319],"to":[-2.661,-0.347]},{"from":[-2.661,-0.347],"to":[-2.614,-0.375]},{"from":[-2.614,-0.375],"to":[-2.564,-0.402]},{"from":[-2.564,-0.402],"to":[-2.51,-0.428]},{"from":[-2.51,-0.428],"to":[-2.453,-0.454]},{"from":[-2.453,-0.454],"to":[-2.392,-0.479]},{"from":[-2.392,-0.479],"to":[-2.329,-0.504]},{"from":[-2.329,-0.504],"to":[-2.262,-0.528]},{"from":[-2.262,-0.528],"to":[-2.192,-0.551]},{"from":[-2.192,-0.551],"to":[-2.119,-0.573]},{"from":[-2.119,-0.573],"to":[-2.043,-0.595]},{"from":[-2.043,-0.595],"to":[-1.965,-0.616]},{"from":[-1.965,-0.616],"to":[-1.883,-0.636]},{"from":[-1.883,-0.636],"to":[-1.8,-0.655]},{"from":[-1.8,-0.655],"to":[-1.713,-0.673]},{"from":[-1.713,-0.673],"to":[-1.625,-0.691]},{"from":[-1.625,-0.691],"to":[-1.534,-0.707]},{"from":[-1.534,-0.707],"to":[-1.442,-0.723]},{"from":[-1.442,-0.723],"to":[-1.347,-0.737]},{"from":[-1.347,-0.737],"to":[-1.25,-0.751]},{"from":[-1.25,-0.751],"to":[-1.152,-0.763]},{"from":[-1.152,-0.763],"to":[-1.053,-0.775]},{"from":[-1.053,-0.775],"to":[-0.951,-0.785]},{"from":[-0.951,-0.785],"to":[-0.849,-0.794]},{"from":[-0.849,-0.794],"to":[-0.745,-0.803]},{"from":[-0.745,-0.803],"to":[-0.641,-0.81]},{"from":[-0.641,-0.81],"to":[-0.535,-0.816]},{"from":[-0.535,-0.816],"to":[-0.429,-0.821]},{"from":[-0.429,-0.821],"to":[-0.322,-0.825]},{"from":[-0.322,-0.825],"to":[-0.215,-0.828]},{"from":[-0.215,-0.828],"to":[-0.108,-0.829]},{"from":[-0.108,-0.829],"to":[-0.0,-0.83]},{"from":[-0.0,-0.83],"to":[0.108,-0.829]},{"from":[0.108,-0.829],"to":[0.215,-0.828]},{"from":[0.215,-0.828],"to":[0.322,-0.825]},{"from":[0.322,-0.825],"to":[0.429,-0.821]},{"from":[0.429,-0.821],"to":[0.535,-0.816]},{"from":[0.535,-0.816],"to":[0.641,-0.81]},{"from":[0.641,-0.81],"to":[0.745,-0.803]},{"from":[0.745,-0.803],"to":[0.849,-0.794]},{"from":[0.849,-0.794],"to":[0.951,-0.785]},{"from":[0.951,-0.785],"to":[1.053,-0.775]},{"from":[1.053,-0.775],"to":[1.152,-0.763]},{"from":[1.152,-0.763],"to":[1.25,-0.751]},{"from":[1.25,-0.751],"to":[1.347,-0.737]},{"from":[1.347,-0.737],"to":[1.442,-0.723]},{"from":[1.442,-0.723],"to":[1.534,-0.707]},{"from":[1.534,-0.707],"to":[1.625,-0.691]},{"from":[1.625,-0.691],"to":[1.713,-0.673]},{"from":[1.713,-0.673],"to":[1.8,-0.655]},{"from":[1.8,-0.655],"to":[1.883,-0.636]},{"from":[1.883,-0.636],"to":[1.965,-0.616]},{"from":[1.965,-0.616],"to":[2.043,-0.595]},{"from":[2.043,-0.595],"to":[2.119,-0.573]},{"from":[2.119,-0.573],"to":[2.192,-0.551]},{"from":[2.192,-0.551],"to":[2.262,-0.528]},{"from":[2.262,-0.528],"to":[2.329,-0.504]},{"from":[2.329,-0.504],"to":[2.392,-0.479]},{"from":[2.392,-0.479],"to":[2.453,-0.454]},{"from":[2.453,-0.454],"to":[2.51,-0.428]},{"from":[2.51,-0.428],"to":[2.564,-0.402]},{"from":[2.564,-0.402],"to":[2.614,-0.375]},{"from":[2.614,-0.375],"to":[2.661,-0.347]},{"from":[2.661,-0.347],"to":[2.704,-0.319]},{"from":[2.704,-0.319],"to":[2.744,-0.291]},{"from":[2.744,-0.291],"to":[2.78,-0.262]},{"from":[2.78,-0.262],"to":[2.812,-0.233]},{"from":[2.812,-0.233],"to":[2.84,-0.204]},{"from":[2.84,-0.204],"to":[2.865,-0.174]},{"from":[2.865,-0.174],"to":[2.885,-0.144]},{"from":[2.885,-0.144],"to":[2.902,-0.114]},{"from":[2.902,-0.114],"to":[2.915,-0.084]},{"from":[2.915,-0.084],"to":[2.924,-0.053]},{"from":[2.924,-0.053],"to":[2.929,-0.023]},{"from":[2.929,-0.023],"to":[2.93,0.008]},{"from":[2.93,0.008],"to":[2.927,0.038]},{"from":[2.927,0.038],"to":[2.92,0.069]},{"from":[2.92,0.069],"to":[2.909,0.099]},{"from":[2.909,0.099],"to":[2.894,0.129]},{"from":[2.894,0.129],"to":[2.876,0.159]},{"from":[2.876,0.159],"to":[2.839,0.206],"dashed":true},{"from":[2.839,0.206],"to":[2.792,0.251],"dashed":true},{"from":[2.792,0.251],"to":[2.737,0.296],"dashed":true},{"from":[2.737,0.296],"to":[2.672,0.34],"dashed":true},{"from":[2.672,0.34],"to":[2.599,0.383],"dashed":true},{"from":[2.599,0.383],"to":[2.517,0.425],"dashed":true},{"from":[2.517,0.425],"to":[2.427,0.465],"dashed":true},{"from":[2.427,0.465],"to":[2.329,0.504],"dashed":true},{"from":[2.329,0.504],"to":[2.223,0.541],"dashed":true},{"from":[2.223,0.541],"to":[2.11,0.576],"dashed":true},{"from":[2.11,0.576],"to":[1.989,0.609],"dashed":true},{"from":[1.989,0.609],"to":[1.863,0.641],"dashed":true},{"from":[1.863,0.641],"to":[1.73,0.67],"dashed":true},{"from":[1.73,0.67],"to":[1.591,0.697],"dashed":true},{"from":[1.591,0.697],"to":[1.448,0.722],"dashed":true},{"from":[1.448,0.722],"to":[1.299,0.744],"dashed":true},{"from":[1.299,0.744],"to":[1.146,0.764],"dashed":true},{"from":[1.146,0.764],"to":[0.989,0.781],"dashed":true},{"from":[0.989,0.781],"to":[0.83,0.796],"dashed":true},{"from":[0.83,0.796],"to":[0.667,0.808],"dashed":true},{"from":[0.667,0.808],"to":[0.502,0.818],"dashed":true},{"from":[0.502,0.818],"to":[0.336,0.825],"dashed":true},{"from":[0.336,0.825],"to":[0.168,0.829],"dashed":true},{"from":[0.168,0.829],"to":[0.0,0.83],"dashed":true},{"from":[0.0,0.83],"to":[-0.168,0.829],"dashed":true},{"from":[-0.168,0.829],"to":[-0.336,0.825],"dashed":true},{"from":[-0.336,0.825],"to":[-0.502,0.818],"dashed":true},{"from":[-0.502,0.818],"to":[-0.667,0.808],"dashed":true},{"from":[-0.667,0.808],"to":[-0.83,0.796],"dashed":true},{"from":[-0.83,0.796],"to":[-0.989,0.781],"dashed":true},{"from":[-0.989,0.781],"to":[-1.146,0.764],"dashed":true},{"from":[-1.146,0.764],"to":[-1.299,0.744],"dashed":true},{"from":[-1.299,0.744],"to":[-1.448,0.722],"dashed":true},{"from":[-1.448,0.722],"to":[-1.591,0.697],"dashed":true},{"from":[-1.591,0.697],"to":[-1.73,0.67],"dashed":true},{"from":[-1.73,0.67],"to":[-1.863,0.641],"dashed":true},{"from":[-1.863,0.641],"to":[-1.989,0.609],"dashed":true},{"from":[-1.989,0.609],"to":[-2.11,0.576],"dashed":true},{"from":[-2.11,0.576],"to":[-2.223,0.541],"dashed":true},{"from":[-2.223,0.541],"to":[-2.329,0.504],"dashed":true},{"from":[-2.329,0.504],"to":[-2.427,0.465],"dashed":true},{"from":[-2.427,0.465],"to":[-2.517,0.425],"dashed":true},{"from":[-2.517,0.425],"to":[-2.599,0.383],"dashed":true},{"from":[-2.599,0.383],"to":[-2.672,0.34],"dashed":true},{"from":[-2.672,0.34],"to":[-2.737,0.296],"dashed":true},{"from":[-2.737,0.296],"to":[-2.792,0.251],"dashed":true},{"from":[-2.792,0.251],"to":[-2.839,0.206],"dashed":true},{"from":[-2.839,0.206],"to":[-2.876,0.159],"dashed":true},{"from":[0,4.33],"to":[-2.876,0.159]},{"from":[0,4.33],"to":[2.876,0.159]},{"from":[0,4.33],"to":[0,0],"dashed":true},{"from":[0,0],"to":[2.93,0],"dashed":true}],"texts":[{"at":[-0.42,2.05],"text":"h","italic":true},{"at":[1.62,2.3],"text":"s","italic":true},{"at":[1.35,-0.48],"text":"r","italic":true}]}
{{< /apfigure >}}

*The lateral surface area of the cone is given by $\pi rs.$*

Since a frustum can be thought of as a piece of a cone, the lateral surface area of the frustum is given by the lateral surface area of the whole cone less the lateral surface area of the smaller cone (the pointy tip) that was cut off (see the following figure).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A frustum of a cone standing on its wide end, with the small cone that was cut off its top drawn in dashed lines above it, up to the apex. The rims are drawn as ellipses, the back half of the bottom one dashed. A vertical line runs down the axis from the apex; from the center of the top rim an L-shaped line runs down the axis to the center of the base and out along the base to its edge, and a short segment runs from the center of the top rim to its edge. Dimension lines mark the top radius r sub 2 and the bottom radius r sub 1, the slant height l of the frustum along its side, and beside it the slant height s of the whole cone, from the apex to the base.","unit":40,"segments":[{"from":[-2.3,0.0],"to":[-2.299,-0.021]},{"from":[-2.299,-0.021],"to":[-2.295,-0.043]},{"from":[-2.295,-0.043],"to":[-2.289,-0.064]},{"from":[-2.289,-0.064],"to":[-2.28,-0.085]},{"from":[-2.28,-0.085],"to":[-2.269,-0.106]},{"from":[-2.269,-0.106],"to":[-2.256,-0.127]},{"from":[-2.256,-0.127],"to":[-2.24,-0.148]},{"from":[-2.24,-0.148],"to":[-2.222,-0.168]},{"from":[-2.222,-0.168],"to":[-2.201,-0.189]},{"from":[-2.201,-0.189],"to":[-2.178,-0.209]},{"from":[-2.178,-0.209],"to":[-2.153,-0.229]},{"from":[-2.153,-0.229],"to":[-2.125,-0.249]},{"from":[-2.125,-0.249],"to":[-2.095,-0.268]},{"from":[-2.095,-0.268],"to":[-2.063,-0.287]},{"from":[-2.063,-0.287],"to":[-2.028,-0.306]},{"from":[-2.028,-0.306],"to":[-1.992,-0.325]},{"from":[-1.992,-0.325],"to":[-1.953,-0.343]},{"from":[-1.953,-0.343],"to":[-1.912,-0.361]},{"from":[-1.912,-0.361],"to":[-1.87,-0.379]},{"from":[-1.87,-0.379],"to":[-1.825,-0.396]},{"from":[-1.825,-0.396],"to":[-1.778,-0.412]},{"from":[-1.778,-0.412],"to":[-1.729,-0.429]},{"from":[-1.729,-0.429],"to":[-1.679,-0.444]},{"from":[-1.679,-0.444],"to":[-1.626,-0.46]},{"from":[-1.626,-0.46],"to":[-1.572,-0.474]},{"from":[-1.572,-0.474],"to":[-1.516,-0.489]},{"from":[-1.516,-0.489],"to":[-1.459,-0.502]},{"from":[-1.459,-0.502],"to":[-1.4,-0.516]},{"from":[-1.4,-0.516],"to":[-1.34,-0.528]},{"from":[-1.34,-0.528],"to":[-1.278,-0.54]},{"from":[-1.278,-0.54],"to":[-1.215,-0.552]},{"from":[-1.215,-0.552],"to":[-1.15,-0.563]},{"from":[-1.15,-0.563],"to":[-1.084,-0.573]},{"from":[-1.084,-0.573],"to":[-1.017,-0.583]},{"from":[-1.017,-0.583],"to":[-0.949,-0.592]},{"from":[-0.949,-0.592],"to":[-0.88,-0.601]},{"from":[-0.88,-0.601],"to":[-0.81,-0.608]},{"from":[-0.81,-0.608],"to":[-0.739,-0.616]},{"from":[-0.739,-0.616],"to":[-0.668,-0.622]},{"from":[-0.668,-0.622],"to":[-0.595,-0.628]},{"from":[-0.595,-0.628],"to":[-0.522,-0.633]},{"from":[-0.522,-0.633],"to":[-0.449,-0.638]},{"from":[-0.449,-0.638],"to":[-0.375,-0.641]},{"from":[-0.375,-0.641],"to":[-0.3,-0.644]},{"from":[-0.3,-0.644],"to":[-0.225,-0.647]},{"from":[-0.225,-0.647],"to":[-0.15,-0.649]},{"from":[-0.15,-0.649],"to":[-0.075,-0.65]},{"from":[-0.075,-0.65],"to":[-0.0,-0.65]},{"from":[-0.0,-0.65],"to":[0.075,-0.65]},{"from":[0.075,-0.65],"to":[0.15,-0.649]},{"from":[0.15,-0.649],"to":[0.225,-0.647]},{"from":[0.225,-0.647],"to":[0.3,-0.644]},{"from":[0.3,-0.644],"to":[0.375,-0.641]},{"from":[0.375,-0.641],"to":[0.449,-0.638]},{"from":[0.449,-0.638],"to":[0.522,-0.633]},{"from":[0.522,-0.633],"to":[0.595,-0.628]},{"from":[0.595,-0.628],"to":[0.668,-0.622]},{"from":[0.668,-0.622],"to":[0.739,-0.616]},{"from":[0.739,-0.616],"to":[0.81,-0.608]},{"from":[0.81,-0.608],"to":[0.88,-0.601]},{"from":[0.88,-0.601],"to":[0.949,-0.592]},{"from":[0.949,-0.592],"to":[1.017,-0.583]},{"from":[1.017,-0.583],"to":[1.084,-0.573]},{"from":[1.084,-0.573],"to":[1.15,-0.563]},{"from":[1.15,-0.563],"to":[1.215,-0.552]},{"from":[1.215,-0.552],"to":[1.278,-0.54]},{"from":[1.278,-0.54],"to":[1.34,-0.528]},{"from":[1.34,-0.528],"to":[1.4,-0.516]},{"from":[1.4,-0.516],"to":[1.459,-0.502]},{"from":[1.459,-0.502],"to":[1.516,-0.489]},{"from":[1.516,-0.489],"to":[1.572,-0.474]},{"from":[1.572,-0.474],"to":[1.626,-0.46]},{"from":[1.626,-0.46],"to":[1.679,-0.444]},{"from":[1.679,-0.444],"to":[1.729,-0.429]},{"from":[1.729,-0.429],"to":[1.778,-0.412]},{"from":[1.778,-0.412],"to":[1.825,-0.396]},{"from":[1.825,-0.396],"to":[1.87,-0.379]},{"from":[1.87,-0.379],"to":[1.912,-0.361]},{"from":[1.912,-0.361],"to":[1.953,-0.343]},{"from":[1.953,-0.343],"to":[1.992,-0.325]},{"from":[1.992,-0.325],"to":[2.028,-0.306]},{"from":[2.028,-0.306],"to":[2.063,-0.287]},{"from":[2.063,-0.287],"to":[2.095,-0.268]},{"from":[2.095,-0.268],"to":[2.125,-0.249]},{"from":[2.125,-0.249],"to":[2.153,-0.229]},{"from":[2.153,-0.229],"to":[2.178,-0.209]},{"from":[2.178,-0.209],"to":[2.201,-0.189]},{"from":[2.201,-0.189],"to":[2.222,-0.168]},{"from":[2.222,-0.168],"to":[2.24,-0.148]},{"from":[2.24,-0.148],"to":[2.256,-0.127]},{"from":[2.256,-0.127],"to":[2.269,-0.106]},{"from":[2.269,-0.106],"to":[2.28,-0.085]},{"from":[2.28,-0.085],"to":[2.289,-0.064]},{"from":[2.289,-0.064],"to":[2.295,-0.043]},{"from":[2.295,-0.043],"to":[2.299,-0.021]},{"from":[2.299,-0.021],"to":[2.3,-0.0]},{"from":[2.3,0.0],"to":[2.295,0.039],"dashed":true},{"from":[2.295,0.039],"to":[2.28,0.078],"dashed":true},{"from":[2.28,0.078],"to":[2.256,0.117],"dashed":true},{"from":[2.256,0.117],"to":[2.222,0.155],"dashed":true},{"from":[2.222,0.155],"to":[2.178,0.193],"dashed":true},{"from":[2.178,0.193],"to":[2.125,0.23],"dashed":true},{"from":[2.125,0.23],"to":[2.063,0.265],"dashed":true},{"from":[2.063,0.265],"to":[1.992,0.3],"dashed":true},{"from":[1.992,0.3],"to":[1.912,0.333],"dashed":true},{"from":[1.912,0.333],"to":[1.825,0.365],"dashed":true},{"from":[1.825,0.365],"to":[1.729,0.396],"dashed":true},{"from":[1.729,0.396],"to":[1.626,0.424],"dashed":true},{"from":[1.626,0.424],"to":[1.516,0.451],"dashed":true},{"from":[1.516,0.451],"to":[1.4,0.476],"dashed":true},{"from":[1.4,0.476],"to":[1.278,0.499],"dashed":true},{"from":[1.278,0.499],"to":[1.15,0.52],"dashed":true},{"from":[1.15,0.52],"to":[1.017,0.538],"dashed":true},{"from":[1.017,0.538],"to":[0.88,0.554],"dashed":true},{"from":[0.88,0.554],"to":[0.739,0.568],"dashed":true},{"from":[0.739,0.568],"to":[0.595,0.58],"dashed":true},{"from":[0.595,0.58],"to":[0.449,0.588],"dashed":true},{"from":[0.449,0.588],"to":[0.3,0.595],"dashed":true},{"from":[0.3,0.595],"to":[0.15,0.599],"dashed":true},{"from":[0.15,0.599],"to":[0.0,0.6],"dashed":true},{"from":[0.0,0.6],"to":[-0.15,0.599],"dashed":true},{"from":[-0.15,0.599],"to":[-0.3,0.595],"dashed":true},{"from":[-0.3,0.595],"to":[-0.449,0.588],"dashed":true},{"from":[-0.449,0.588],"to":[-0.595,0.58],"dashed":true},{"from":[-0.595,0.58],"to":[-0.739,0.568],"dashed":true},{"from":[-0.739,0.568],"to":[-0.88,0.554],"dashed":true},{"from":[-0.88,0.554],"to":[-1.017,0.538],"dashed":true},{"from":[-1.017,0.538],"to":[-1.15,0.52],"dashed":true},{"from":[-1.15,0.52],"to":[-1.278,0.499],"dashed":true},{"from":[-1.278,0.499],"to":[-1.4,0.476],"dashed":true},{"from":[-1.4,0.476],"to":[-1.516,0.451],"dashed":true},{"from":[-1.516,0.451],"to":[-1.626,0.424],"dashed":true},{"from":[-1.626,0.424],"to":[-1.729,0.396],"dashed":true},{"from":[-1.729,0.396],"to":[-1.825,0.365],"dashed":true},{"from":[-1.825,0.365],"to":[-1.912,0.333],"dashed":true},{"from":[-1.912,0.333],"to":[-1.992,0.3],"dashed":true},{"from":[-1.992,0.3],"to":[-2.063,0.265],"dashed":true},{"from":[-2.063,0.265],"to":[-2.125,0.23],"dashed":true},{"from":[-2.125,0.23],"to":[-2.178,0.193],"dashed":true},{"from":[-2.178,0.193],"to":[-2.222,0.155],"dashed":true},{"from":[-2.222,0.155],"to":[-2.256,0.117],"dashed":true},{"from":[-2.256,0.117],"to":[-2.28,0.078],"dashed":true},{"from":[-2.28,0.078],"to":[-2.295,0.039],"dashed":true},{"from":[-2.295,0.039],"to":[-2.3,0.0],"dashed":true},{"from":[1.15,2.55],"to":[1.148,2.572]},{"from":[1.148,2.572],"to":[1.14,2.593]},{"from":[1.14,2.593],"to":[1.128,2.614]},{"from":[1.128,2.614],"to":[1.111,2.635]},{"from":[1.111,2.635],"to":[1.089,2.656]},{"from":[1.089,2.656],"to":[1.062,2.676]},{"from":[1.062,2.676],"to":[1.031,2.696]},{"from":[1.031,2.696],"to":[0.996,2.715]},{"from":[0.996,2.715],"to":[0.956,2.733]},{"from":[0.956,2.733],"to":[0.912,2.751]},{"from":[0.912,2.751],"to":[0.865,2.768]},{"from":[0.865,2.768],"to":[0.813,2.783]},{"from":[0.813,2.783],"to":[0.758,2.798]},{"from":[0.758,2.798],"to":[0.7,2.812]},{"from":[0.7,2.812],"to":[0.639,2.824]},{"from":[0.639,2.824],"to":[0.575,2.836]},{"from":[0.575,2.836],"to":[0.509,2.846]},{"from":[0.509,2.846],"to":[0.44,2.855]},{"from":[0.44,2.855],"to":[0.37,2.862]},{"from":[0.37,2.862],"to":[0.298,2.869]},{"from":[0.298,2.869],"to":[0.224,2.874]},{"from":[0.224,2.874],"to":[0.15,2.877]},{"from":[0.15,2.877],"to":[0.075,2.879]},{"from":[0.075,2.879],"to":[0.0,2.88]},{"from":[0.0,2.88],"to":[-0.075,2.879]},{"from":[-0.075,2.879],"to":[-0.15,2.877]},{"from":[-0.15,2.877],"to":[-0.224,2.874]},{"from":[-0.224,2.874],"to":[-0.298,2.869]},{"from":[-0.298,2.869],"to":[-0.37,2.862]},{"from":[-0.37,2.862],"to":[-0.44,2.855]},{"from":[-0.44,2.855],"to":[-0.509,2.846]},{"from":[-0.509,2.846],"to":[-0.575,2.836]},{"from":[-0.575,2.836],"to":[-0.639,2.824]},{"from":[-0.639,2.824],"to":[-0.7,2.812]},{"from":[-0.7,2.812],"to":[-0.758,2.798]},{"from":[-0.758,2.798],"to":[-0.813,2.783]},{"from":[-0.813,2.783],"to":[-0.865,2.768]},{"from":[-0.865,2.768],"to":[-0.912,2.751]},{"from":[-0.912,2.751],"to":[-0.956,2.733]},{"from":[-0.956,2.733],"to":[-0.996,2.715]},{"from":[-0.996,2.715],"to":[-1.031,2.696]},{"from":[-1.031,2.696],"to":[-1.062,2.676]},{"from":[-1.062,2.676],"to":[-1.089,2.656]},{"from":[-1.089,2.656],"to":[-1.111,2.635]},{"from":[-1.111,2.635],"to":[-1.128,2.614]},{"from":[-1.128,2.614],"to":[-1.14,2.593]},{"from":[-1.14,2.593],"to":[-1.148,2.572]},{"from":[-1.148,2.572],"to":[-1.15,2.55]},{"from":[-1.15,2.55],"to":[-1.148,2.528]},{"from":[-1.148,2.528],"to":[-1.14,2.507]},{"from":[-1.14,2.507],"to":[-1.128,2.486]},{"from":[-1.128,2.486],"to":[-1.111,2.465]},{"from":[-1.111,2.465],"to":[-1.089,2.444]},{"from":[-1.089,2.444],"to":[-1.062,2.424]},{"from":[-1.062,2.424],"to":[-1.031,2.404]},{"from":[-1.031,2.404],"to":[-0.996,2.385]},{"from":[-0.996,2.385],"to":[-0.956,2.367]},{"from":[-0.956,2.367],"to":[-0.912,2.349]},{"from":[-0.912,2.349],"to":[-0.865,2.332]},{"from":[-0.865,2.332],"to":[-0.813,2.317]},{"from":[-0.813,2.317],"to":[-0.758,2.302]},{"from":[-0.758,2.302],"to":[-0.7,2.288]},{"from":[-0.7,2.288],"to":[-0.639,2.276]},{"from":[-0.639,2.276],"to":[-0.575,2.264]},{"from":[-0.575,2.264],"to":[-0.509,2.254]},{"from":[-0.509,2.254],"to":[-0.44,2.245]},{"from":[-0.44,2.245],"to":[-0.37,2.238]},{"from":[-0.37,2.238],"to":[-0.298,2.231]},{"from":[-0.298,2.231],"to":[-0.224,2.226]},{"from":[-0.224,2.226],"to":[-0.15,2.223]},{"from":[-0.15,2.223],"to":[-0.075,2.221]},{"from":[-0.075,2.221],"to":[-0.0,2.22]},{"from":[-0.0,2.22],"to":[0.075,2.221]},{"from":[0.075,2.221],"to":[0.15,2.223]},{"from":[0.15,2.223],"to":[0.224,2.226]},{"from":[0.224,2.226],"to":[0.298,2.231]},{"from":[0.298,2.231],"to":[0.37,2.238]},{"from":[0.37,2.238],"to":[0.44,2.245]},{"from":[0.44,2.245],"to":[0.509,2.254]},{"from":[0.509,2.254],"to":[0.575,2.264]},{"from":[0.575,2.264],"to":[0.639,2.276]},{"from":[0.639,2.276],"to":[0.7,2.288]},{"from":[0.7,2.288],"to":[0.758,2.302]},{"from":[0.758,2.302],"to":[0.813,2.317]},{"from":[0.813,2.317],"to":[0.865,2.332]},{"from":[0.865,2.332],"to":[0.912,2.349]},{"from":[0.912,2.349],"to":[0.956,2.367]},{"from":[0.956,2.367],"to":[0.996,2.385]},{"from":[0.996,2.385],"to":[1.031,2.404]},{"from":[1.031,2.404],"to":[1.062,2.424]},{"from":[1.062,2.424],"to":[1.089,2.444]},{"from":[1.089,2.444],"to":[1.111,2.465]},{"from":[1.111,2.465],"to":[1.128,2.486]},{"from":[1.128,2.486],"to":[1.14,2.507]},{"from":[1.14,2.507],"to":[1.148,2.528]},{"from":[1.148,2.528],"to":[1.15,2.55]},{"from":[-1.15,2.55],"to":[-2.3,0]},{"from":[1.15,2.55],"to":[2.3,0]},{"from":[0,5.1],"to":[-1.15,2.55],"dashed":true},{"from":[0,5.1],"to":[1.15,2.55],"dashed":true},{"from":[0,5.1],"to":[0,2.22]},{"from":[1.15,2.55],"to":[0,2.55]},{"from":[0,2.55],"to":[0,0]},{"from":[0,0],"to":[2.3,0]},{"from":[0,-0.15],"to":[0,-1.82]},{"from":[2.3,-0.12],"to":[2.3,-1.82]},{"from":[0,-1.64],"to":[2.3,-1.64],"arrow":"both","gapTexts":true},{"from":[1.15,2.67],"to":[1.15,3.4]},{"from":[0,3.16],"to":[1.15,3.16],"arrow":"both","gapTexts":true},{"from":[1.67,2.784],"to":[2.82,0.234],"arrow":"both"},{"from":[1.488,2.702],"to":[1.852,2.866]},{"from":[2.638,0.152],"to":[3.002,0.316]},{"from":[1.258,5.667],"to":[3.558,0.567],"arrow":"both"},{"from":[1.076,5.585],"to":[1.44,5.749]},{"from":[3.376,0.485],"to":[3.74,0.649]}],"texts":[{"at":[1.15,-1.64],"text":"r₁","italic":true,"anchor":"middle","dy":5},{"at":[0.575,3.16],"text":"r₂","italic":true,"anchor":"middle","dy":5},{"at":[2.525,1.659],"text":"l","italic":true},{"at":[2.708,3.317],"text":"s","italic":true}]}
{{< /apfigure >}}

*Calculating the lateral surface area of a frustum of a cone.*

The cross-sections of the small cone and the large cone are similar triangles, so we see that

$$\tfrac{r_2}{r_1}=\tfrac{s-l}{s}.$$

Solving for $s,$ we get

$$\begin{aligned}\tfrac{r_2}{r_1}&=\tfrac{s-l}{s}\\[4pt]r_2s&=r_1(s-l)\\[4pt]r_2s&=r_1s-r_1l\\[4pt]r_1l&=r_1s-r_2s\\[4pt]r_1l&=(r_1-r_2)s\end{aligned}$$

Then the lateral surface area (SA) of the frustum is

$$\begin{aligned}S&=(\text{Lateral SA of large cone})-(\text{Lateral SA of small cone})\\[4pt]&=\pi r_1s-\pi r_2(s-l)\\[4pt]&=\pi r_1s-\pi r_2s+\pi r_2l\\[4pt]&=\pi(r_1-r_2)s+\pi r_2l\\[4pt]&=\pi r_1l+\pi r_2l\\[4pt]&=\pi(r_1+r_2)l.\end{aligned}$$

Let’s now use this formula to calculate the surface area of each of the bands formed by revolving the line segments around the $x$-axis. A representative band is shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The wavy curve y = f(x) above the x-axis, and one band of a surface of revolution around the x-axis: a piece of a cone lying on its side between x sub i minus 1 and x sub i, its wide left end, of radius f of x sub i minus 1, drawn as an ellipse whose back half is dashed, and its narrow right end, of radius f of x sub i, as a narrow ellipse. Its upper edge runs straight from the point of the curve above x sub i minus 1 to the point above x sub i. Dashed lines run from the y-axis at the heights f of x sub i minus 1 and f of x sub i to those points, and the width of the band is marked Δx under it. The x-axis is dashed where it runs inside the band.","xMin":-1.8,"xMax":8.6,"yMin":-4.6,"yMax":5.6,"xUnit":32,"yUnit":27,"grid":false,"tickLabels":false,"curves":[{"kind":"cosine","a":1.3,"b":1.0471975512,"k":2.6,"from":0,"to":7.6,"arrows":false}],"circles":[{"at":[1.52,0],"rx":0.46,"ry":2.573,"from":90,"to":270},{"at":[1.52,0],"rx":0.31,"ry":2.573,"from":-90,"to":90,"dashed":true},{"at":[3.04,0],"rx":0.12,"ry":1.301,"from":0,"to":360}],"segments":[{"from":[1.52,2.573],"to":[3.04,1.301]},{"from":[1.52,-2.573],"to":[3.04,-1.301]},{"from":[0,2.573],"to":[1.52,2.573],"dashed":true},{"from":[0,1.301],"to":[3.04,1.301],"dashed":true},{"from":[1.52,-2.95],"to":[1.52,-3.45]},{"from":[3.04,-2.95],"to":[3.04,-3.45]},{"from":[1.52,-3.2],"to":[3.04,-3.2],"arrows":true}],"areas":[{"top":{"circle":{"at":[1.52,0],"rx":0.46,"ry":2.573,"arc":"upper"}},"bottom":{"circle":{"at":[1.52,0],"rx":0.46,"ry":2.573,"arc":"lower"}},"from":1.06,"to":1.52},{"top":{"line":{"slope":-0.8368,"intercept":3.8449}},"bottom":{"line":{"slope":0.8368,"intercept":-3.8449}},"from":1.52,"to":3.04},{"top":{"circle":{"at":[3.04,0],"rx":0.12,"ry":1.301,"arc":"upper"}},"bottom":{"circle":{"at":[3.04,0],"rx":0.12,"ry":1.301,"arc":"lower"}},"from":3.04,"to":3.16}],"yMarks":[{"at":2.573,"label":"f(xᵢ₋₁)"},{"at":1.301,"label":"f(xᵢ)"}],"texts":[{"at":[2.28,-4.05],"text":"Δx","italic":true,"anchor":"middle"},{"at":[5.7,4.6],"text":"y = f(x)","italic":true}],"xAxisDashed":[[1.06,3.04]]}
{{< /apfigure >}}

*A representative band used for determining surface area.*

Note that the slant height of this frustum is just the length of the line segment used to generate it. So, applying the surface area formula, we have

$$\begin{aligned}S&=\pi(r_1+r_2)l\\[4pt]&=\pi(f(x_{i-1})+f(x_i))\sqrt{\Delta x^2+(\Delta y_i)^2}\\[4pt]&=\pi(f(x_{i-1})+f(x_i))\Delta x\sqrt{1+\left(\tfrac{\Delta y_i}{\Delta x}\right)^2}.\end{aligned}$$

Now, as we did in the development of the arc length formula, we apply the Mean Value Theorem to select $x_i^*\in[x_{i-1},x_i]$ such that $f'(x_i^*)=(\Delta y_i)/\Delta x.$ This gives us

$$S=\pi(f(x_{i-1})+f(x_i))\Delta x\sqrt{1+(f'(x_i^*))^2}.$$

Furthermore, since $f(x)$ is continuous, by the Intermediate Value Theorem, there is a point $x_i^{**}\in[x_{i-1},x_i]$ such that $f(x_i^{**})=(1/2)[f(x_{i-1})+f(x_i)],$ so we get

$$S=2\pi f(x_i^{**})\Delta x\sqrt{1+(f'(x_i^*))^2}.$$

Then the approximate surface area of the whole surface of revolution is given by

$$\text{Surface Area}\approx\sum_{i=1}^n2\pi f(x_i^{**})\Delta x\sqrt{1+(f'(x_i^*))^2}.$$

This *almost* looks like a Riemann sum, except we have functions evaluated at two different points, $x_i^*$ and $x_i^{**},$ over the interval $[x_{i-1},x_i].$ Although we do not examine the details here, it turns out that because $f(x)$ is smooth, if we let $n\to\infty,$ the limit works the same as a Riemann sum even with the two different evaluation points. This makes sense intuitively. Both $x_i^*$ and $x_i^{**}$ are in the interval $[x_{i-1},x_i],$ so it makes sense that as $n\to\infty,$ both $x_i^*$ and $x_i^{**}$ approach $x.$ Those of you who are interested in the details should consult an advanced calculus text.

Taking the limit as $n\to\infty,$ we get

$$\begin{aligned}\text{Surface Area}&=\lim_{n\to\infty}\sum_{i=1}^n2\pi f(x_i^{**})\Delta x\sqrt{1+(f'(x_i^*))^2}\\[8pt]&=\int_a^b\left(2\pi f(x)\sqrt{1+(f'(x))^2}\right)dx.\end{aligned}$$

As with arc length, we can conduct a similar development for functions of $y$ to get a formula for the surface area of surfaces of revolution about the $y$-axis. These findings are summarized in the following theorem.

{{< callout type="info" >}}
**Surface Area of a Surface of Revolution**

Let $f(x)$ be a nonnegative smooth function over the interval $[a,b].$ Then, the surface area of the surface of revolution formed by revolving the graph of $f(x)$ around the $x$-axis is given by

$$\text{Surface Area}=\int_a^b\left(2\pi f(x)\sqrt{1+(f'(x))^2}\right)dx.$$

Similarly, let $g(y)$ be a nonnegative smooth function over the interval $[c,d].$ Then, the surface area of the surface of revolution formed by revolving the graph of $g(y)$ around the $y$-axis is given by

$$\text{Surface Area}=\int_c^d\left(2\pi g(y)\sqrt{1+(g'(y))^2}\right)dy.$$
{{< /callout >}}

### Example: Calculating the Surface Area of a Surface of Revolution 1

Let $f(x)=\sqrt{x}$ over the interval $[1,4].$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $x$-axis. Round the answer to three decimal places.

**Solution**

The graph of $f(x)$ and the surface of rotation are shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.7,"yMin":-4.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"ariaLabel":"Panel (a): the graph of f(x) = √x, rising from the origin through (1, 1) and (4, 2), with vertical segments from the x-axis up to the curve at x = 1 and x = 4.","caption":"(a)","curves":[{"kind":"sqrt","from":0,"to":6,"arrows":false}],"segments":[{"from":[1,0],"to":[1,1]},{"from":[4,0],"to":[4,2]}],"texts":[{"at":[4.3,2.9],"text":"f(x) = √x","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.7,"yMin":-4.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"ariaLabel":"Panel (b): the curve f(x) = √x and the surface formed by revolving it around the x-axis from x = 1 to x = 4: a funnel-like surface lying on its side, of radius 1 at x = 1 and radius 2 at x = 4, whose upper edge is the curve and whose lower edge is its reflection in the x-axis. Its ends are drawn as narrow ellipses, the back half of the left one dashed. The x-axis is dashed where it runs inside the surface.","caption":"(b)","curves":[{"kind":"sqrt","from":0,"to":6,"arrows":false},{"kind":"sqrt","a":-1,"from":1,"to":4,"arrows":false}],"circles":[{"at":[1,0],"rx":0.15,"ry":1,"from":90,"to":270},{"at":[1,0],"rx":0.15,"ry":1,"from":-90,"to":90,"dashed":true},{"at":[4,0],"rx":0.12,"ry":2,"from":0,"to":360}],"areas":[{"top":{"circle":{"at":[1,0],"rx":0.15,"ry":1,"arc":"upper"}},"bottom":{"circle":{"at":[1,0],"rx":0.15,"ry":1,"arc":"lower"}},"from":0.85,"to":1},{"top":{"curve":{"kind":"sqrt"}},"bottom":{"curve":{"kind":"sqrt","a":-1}},"from":1,"to":4},{"top":{"circle":{"at":[4,0],"rx":0.12,"ry":2,"arc":"upper"}},"bottom":{"circle":{"at":[4,0],"rx":0.12,"ry":2,"arc":"lower"}},"from":4,"to":4.12}],"texts":[{"at":[4.3,2.9],"text":"f(x) = √x","italic":true}],"xAxisDashed":[[0.85,3.88]]}
{{< /apfigure >}}

*(a) The graph of $f(x).$ (b) The surface of revolution.*

We have $f(x)=\sqrt{x}.$ Then, $f'(x)=1/(2\sqrt{x})$ and $(f'(x))^2=1/(4x).$ Then,

$$\begin{aligned}\text{Surface Area}&=\int_a^b\left(2\pi f(x)\sqrt{1+(f'(x))^2}\right)dx\\[4pt]&=\int_1^4\left(2\pi\sqrt{x}\sqrt{1+\tfrac{1}{4x}}\right)dx\\[4pt]&=\int_1^4\left(2\pi\sqrt{x+\tfrac{1}{4}}\right)dx.\end{aligned}$$

Let $u=x+1/4.$ Then, $du=dx.$ When $x=1,$ $u=5/4,$ and when $x=4,$ $u=17/4.$ This gives us

$$\begin{aligned}\int_1^4\left(2\pi\sqrt{x+\tfrac{1}{4}}\right)dx&=\int_{5/4}^{17/4}2\pi\sqrt{u}\,du\\[4pt]&=2\pi\left[\tfrac{2}{3}u^{3/2}\right]\Big|_{5/4}^{17/4}=\tfrac{\pi}{6}\left[17\sqrt{17}-5\sqrt{5}\right]\approx30.846.\end{aligned}$$

{{< fillin
  question="Let $f(x)=\sqrt{1-x}$ over the interval $[0,1/2].$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $x$-axis. Round the answer to three decimal places."
  answer="3.133"
  answerForm="decimal"
  answerDisplay="$\tfrac{\pi}{6}(5\sqrt{5}-3\sqrt{3})\approx3.133$"
  hint="Use the process from the previous example."
>}}

### Example: Calculating the Surface Area of a Surface of Revolution 2

Let $f(x)=y=\sqrt[3]{3x}.$ Consider the portion of the curve where $0\le y\le2.$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $y$-axis.

**Solution**

Notice that we are revolving the curve around the $y$-axis, and the interval is in terms of $y,$ so we want to rewrite the function as a function of $y.$ We get $x=g(y)=(1/3)y^3.$ The graph of $g(y)$ and the surface of rotation are shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.7,"yMin":-4.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"yTickSides":[{"at":2,"side":"nw"}],"ariaLabel":"Panel (a): the graph of g(y) = (1/3)y³, drawn as the curve x = (1/3)y³, which rises through the origin, where it is vertical, and bends to the right; it meets the horizontal line y = 2 at x = 8/3. The horizontal lines y = 0 and y = 2 are drawn from x = −2 to x = 6, and y = 2 is labeled.","caption":"(a)","curves":[{"kind":"cbrt","a":1.44225,"from":-2,"to":6,"arrows":false}],"segments":[{"from":[-2,2],"to":[6,2]},{"from":[-2,0],"to":[6,0]}],"texts":[{"at":[4.4,1.25],"text":"y = 2","italic":true},{"at":[3.3,3.1],"text":"g(y) = (1/3)y³","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.7,"yMin":-4.6,"yMax":4.6,"unit":24,"grid":false,"tickLabels":true,"yTickSides":[{"at":2,"side":"nw"},{"at":1,"side":"sw"}],"ariaLabel":"Panel (b): the curve g(y) = (1/3)y³ and the surface formed by revolving the part of it from y = 0 to y = 2 around the y-axis: a bowl that narrows to a point at the origin and opens upward to a circular rim of radius 8/3 at height 2, drawn as an ellipse. The y-axis is dashed where it runs inside the bowl.","caption":"(b)","curves":[{"kind":"cbrt","a":1.44225,"from":-2,"to":6,"arrows":false},{"kind":"cbrt","a":-1.44225,"from":-2.667,"to":0,"arrows":false}],"circles":[{"at":[0,2],"rx":2.667,"ry":0.12,"from":0,"to":360}],"areas":[{"top":{"circle":{"at":[0,2],"rx":2.667,"ry":0.12,"arc":"upper"}},"bottom":{"curve":{"kind":"cbrt","a":-1.44225}},"from":-2.667,"to":0},{"top":{"circle":{"at":[0,2],"rx":2.667,"ry":0.12,"arc":"upper"}},"bottom":{"curve":{"kind":"cbrt","a":1.44225}},"from":0,"to":2.667}],"texts":[{"at":[3.3,3.1],"text":"g(y) = (1/3)y³","italic":true}],"yAxisDashed":[[0,1.88]]}
{{< /apfigure >}}

*(a) The graph of $g(y).$ (b) The surface of revolution.*

We have $g(y)=(1/3)y^3,$ so $g'(y)=y^2$ and $(g'(y))^2=y^4.$ Then

$$\begin{aligned}\text{Surface Area}&=\int_c^d\left(2\pi g(y)\sqrt{1+(g'(y))^2}\right)dy\\[4pt]&=\int_0^2\left(2\pi\left(\tfrac{1}{3}y^3\right)\sqrt{1+y^4}\right)dy\\[4pt]&=\tfrac{2\pi}{3}\int_0^2\left(y^3\sqrt{1+y^4}\right)dy.\end{aligned}$$

Let $u=y^4+1.$ Then $du=4y^3\,dy.$ When $y=0,$ $u=1,$ and when $y=2,$ $u=17.$ Then

$$\begin{aligned}\tfrac{2\pi}{3}\int_0^2\left(y^3\sqrt{1+y^4}\right)dy&=\tfrac{2\pi}{3}\int_1^{17}\tfrac{1}{4}\sqrt{u}\,du\\[4pt]&=\tfrac{\pi}{6}\left[\tfrac{2}{3}u^{3/2}\right]\Big|_1^{17}=\tfrac{\pi}{9}\left[(17)^{3/2}-1\right]\approx24.118.\end{aligned}$$

{{< fillin
  question="Let $g(y)=\sqrt{9-y^2}$ over the interval $y\in[0,2].$ Find the surface area of the surface generated by revolving the graph of $g(y)$ around the $y$-axis. Enter the exact value."
  answer="12\pi"
  answerForm="single-term"
  answerDisplay="$12\pi$"
  hint="Use the process from the previous example."
>}}

## Key concepts

- The arc length of a curve can be calculated using a definite integral.
- The arc length is first approximated using line segments, which generates a Riemann sum. Taking a limit then gives us the definite integral formula. The same process can be applied to functions of $y.$
- The concepts used to calculate the arc length can be generalized to find the surface area of a surface of revolution.
- The integrals generated by both the arc length and surface area formulas are often difficult to evaluate. It may be necessary to use a computer or calculator to approximate the values of the integrals.

## Key equations

| | |
| :--- | :--- |
| **Arc Length of a Function of $x$** | $\text{Arc Length}=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$ |
| **Arc Length of a Function of $y$** | $\text{Arc Length}=\int_c^d\sqrt{1+[g'(y)]^2}\,dy$ |
| **Surface Area of a Function of $x$** | $\text{Surface Area}=\int_a^b\left(2\pi f(x)\sqrt{1+(f'(x))^2}\right)dx$ |

## Key terms

- **arc length** — the arc length of a curve can be thought of as the distance a person would travel along the path of the curve
- **frustum** — a portion of a cone; a frustum is constructed by cutting the cone with a plane parallel to the base
- **surface area** — the surface area of a solid is the total area of the outer layer of the object; for objects such as cubes or bricks, the surface area of the object is the sum of the areas of all of its faces

## Practice

### Determine the length of a curve, $y=f(x),$ between two points

{{< fillin
  question="Find the length of the function over the given interval: $y=5x$ from $x=0$ to $x=2.$ Enter the exact value."
  answer="2\sqrt{26}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{26}$"
  hint="The derivative is a constant, so the integrand of the arc length formula is constant."
>}}

{{< fillin
  question="Find the length of the function of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=x^{3/2}$ from $(0,0)$ to $(1,1).$ Enter the exact value."
  answer="\frac{13\sqrt{13}-8}{27}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{13\sqrt{13}-8}{27}$"
  hint="Square the derivative, then substitute for the expression under the root."
>}}

{{< fillin
  question="Find the length of the function of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=\tfrac{1}{3}(x^2+2)^{3/2}$ from $x=0$ to $x=1.$ Enter the exact value."
  answer="\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{4}{3}$"
  hint="After you square the derivative, the expression under the root is a perfect square."
>}}

{{< fillin
  question="Find the length of the function of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=e^x$ on $x=0$ to $x=1.$ Round to four decimal places."
  answer="2.0035"
  answerForm="decimal"
  answerDisplay="$2.0035$"
  hint="Set up the arc length integral and approximate it with a calculator."
>}}

{{< fillin
  question="Find the length of the function of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=\tfrac{x^4}{4}+\tfrac{1}{8x^2}$ from $x=1$ to $x=2.$ Enter the exact value."
  answer="\frac{123}{32}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{123}{32}$"
  hint="Expand $1+[f'(x)]^2$: it is the square of a sum of two terms."
>}}

{{< fillin
  question="Find the length of the function of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=\tfrac{1}{27}(9x^2+6)^{3/2}$ from $x=0$ to $x=2.$ Enter the exact value."
  answer="10"
  answerForm="decimal-or-fraction"
  answerDisplay="$10$"
  hint="Simplify $1+[f'(x)]^2$ before taking the root; it is a perfect square."
>}}

{{< fillin
  question="You are building a bridge that will span $10$ ft. You intend to add decorative rope in the shape of $y=5\left|\sin((x\pi)/5)\right|,$ where $x$ is the distance in feet from one end of the bridge. Find out how much rope you need to buy, measured in a whole number of feet. Enter the number of feet."
  answer="24"
  answerForm="decimal"
  answerDisplay="$24$ ft"
  hint="The rope follows the curve across the whole span, so use a calculator to find the arc length from $x=0$ to $x=10$; the length you buy cannot be less than the length you need."
>}}

{{< fillin
  question="Draw graphs of $y=x^2,$ $y=x^6,$ and $y=x^{10}.$ For $y=x^n,$ as $n$ increases, formulate a prediction on the arc length from $(0,0)$ to $(1,1).$ Now, compute the lengths of these three functions and determine whether your prediction is correct. Enter the number the arc length approaches as $n$ increases."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="For large $n,$ think about the path that the graph of $y=x^n$ from $(0,0)$ to $(1,1)$ hugs, and compare it with the lengths a calculator gives for the three curves."
>}}

### Determine the length of a curve, $x=g(y),$ between two points

{{< fillin
  question="Find the length of the function over the given interval: $x=4y$ from $y=-1$ to $y=1.$ Enter the exact value."
  answer="2\sqrt{17}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{17}$"
  hint="Use the arc length formula for $x=g(y)$; the derivative is a constant."
>}}

{{< fillin
  question="Find the length of the function of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $y=\tfrac{5-3x}{4}$ from $y=0$ to $y=4.$ Enter the exact value."
  answer="\frac{20}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{20}{3}$"
  hint="Solve the equation for $x$ in terms of $y,$ then use the arc length formula for $x=g(y).$"
>}}

{{< fillin
  question="Find the length of the function of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $x=5y^{3/2}$ from $y=0$ to $y=1.$ Enter the exact value."
  answer="\frac{1}{675}(229\sqrt{229}-8)"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{1}{675}(229\sqrt{229}-8)$"
  hint="Square $g'(y),$ then substitute for the expression under the root."
>}}

{{< fillin
  question="Find the length of the function of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $x=\sqrt{y}$ from $y=0$ to $y=1.$ Enter the exact value."
  answer="\frac{1}{8}(4\sqrt{5}+\ln(9+4\sqrt{5}))"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{8}\left(4\sqrt{5}+\ln\left(9+4\sqrt{5}\right)\right)$"
  hint="The same arc is the graph of $y=x^2$ from $x=0$ to $x=1,$ which avoids the integrand’s blow-up at $y=0.$ An antiderivative of $\sqrt{1+u^2}$ is $\tfrac{1}{2}\left(u\sqrt{1+u^2}+\ln\left(u+\sqrt{1+u^2}\right)\right).$"
>}}

{{< fillin
  question="Find the length of the function of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $x=\tan y$ from $y=0$ to $y=\tfrac{3}{4}.$ Round to three decimal places."
  answer="1.201"
  answerForm="decimal"
  answerDisplay="$1.201$"
  hint="Set up the arc length integral for $x=g(y)$ and approximate it with a calculator."
>}}

{{< fillin
  question="Find the length of the function of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it. $x=4^y$ from $y=0$ to $y=2.$ Round to four decimal places."
  answer="15.2341"
  answerForm="decimal"
  answerDisplay="$15.2341$"
  hint="The derivative of $4^y$ is $4^y\ln4.$ Set up the arc length integral and approximate it with a calculator."
>}}

### Find the surface area of a solid of revolution

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $x$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=\sqrt{x}$ from $x=2$ to $x=6.$ Enter the exact value."
  answer="\frac{49\pi}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{49\pi}{3}$"
  hint="Multiply $\sqrt{x}$ into the root before integrating."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $x$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=7x$ from $x=-1$ to $x=1.$ Enter the exact value."
  answer="70\pi\sqrt{2}"
  answerForm="single-term"
  answerDisplay="$70\pi\sqrt{2}$"
  hint="The radius of each band is the distance from the curve to the $x$-axis, which is never negative."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $x$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=\sqrt{4-x^2}$ from $x=0$ to $x=2.$ Enter the exact value."
  answer="8\pi"
  answerForm="single-term"
  answerDisplay="$8\pi$"
  hint="Simplify $f(x)\sqrt{1+(f'(x))^2}$ before integrating; the root cancels."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $x$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=5x$ from $x=1$ to $x=5.$ Enter the exact value."
  answer="120\pi\sqrt{26}"
  answerForm="single-term"
  answerDisplay="$120\pi\sqrt{26}$"
  hint="The factor $\sqrt{1+(f'(x))^2}$ is a constant; integrate what remains."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $y$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=x^2$ from $x=0$ to $x=2.$ Enter the exact value."
  answer="\frac{\pi}{6}(17\sqrt{17}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{\pi}{6}(17\sqrt{17}-1)$"
  hint="Around the $y$-axis the radius of the band at $x$ is $x$ and its slant length is $\sqrt{1+(y')^2}\,dx;$ then substitute for the expression under the root."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $y$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=x+1$ from $x=0$ to $x=3.$ Enter the exact value."
  answer="9\sqrt{2}\pi"
  answerForm="single-term"
  answerDisplay="$9\sqrt{2}\pi$"
  hint="Around the $y$-axis the radius of the band at $x$ is $x;$ the slope of the line is constant."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $y$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=\sqrt[3]{x}$ from $x=1$ to $x=27.$ Enter the exact value."
  answer="\frac{10\sqrt{10}\pi}{27}(73\sqrt{73}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{10\sqrt{10}\pi}{27}(73\sqrt{73}-1)$"
  hint="Write the curve as $x=y^3$ for $y$ from $1$ to $3,$ so that the radius of the band at height $y$ is $y^3;$ then substitute for the expression under the root."
>}}

{{< fillin
  question="Find the surface area of the volume generated when the curve revolves around the $y$-axis. If you cannot evaluate the integral exactly, use your calculator to approximate it. $y=\tfrac{1}{\sqrt{x}}$ from $x=1$ to $x=3.$ Round to three decimal places."
  answer="25.645"
  answerForm="decimal"
  answerDisplay="$25.645$"
  hint="Around the $y$-axis the radius of the band at $x$ is $x.$ Set up the integral and approximate it with a calculator."
>}}

{{< fillin
  question="The base of a lamp is constructed by revolving a quarter circle $y=\sqrt{2x-x^2}$ around the $y$-axis from $x=1$ to $x=2.$ Create an integral for the surface area of this curve and compute it. Enter the exact value."
  answer="\pi(2+\pi)"
  answerForm="no-like-terms"
  answerDisplay="$\pi(2+\pi)$"
  hint="Around the $y$-axis the radius of the band at $x$ is $x.$ Write $1+(y')^2$ over a common denominator, then complete the square under the remaining root."
>}}

{{< fillin
  question="A lampshade is constructed by rotating $y=1/x$ around the $x$-axis from $y=1$ to $y=2.$ Determine how much material you would need to construct this lampshade—that is, the surface area—accurate to four decimal places."
  answer="10.5017"
  answerForm="decimal"
  answerDisplay="$10.5017$"
  hint="Find the $x$-values at which $y=1$ and $y=2,$ set up the surface area integral in $x$ between them, and approximate it with a calculator."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 2.4: Arc Length of a Curve and Surface Area](https://openstax.org/books/calculus-volume-2/pages/2-4-arc-length-of-a-curve-and-surface-area) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source figure is recreated as an apfigure spec, drawn in one color, and each two-panel figure is drawn as separate panels. The generic curves of the figures that build the arc length formula are fitted to formulas read off the source art, and the wavy curve of the surface figures to one cosine curve; the surfaces of revolution are drawn on the source’s axes, each circular rim as an ellipse and the hidden edges dashed, and the source’s graded shading of curved surfaces is drawn as flat shading, the alternate bands of the surface built from line segments shaded darker. The cone and the frustum with its cut-off tip are drawn under an oblique projection; in the representative band, the width marked $\Delta x$ is drawn between the two ends of the band. In the two figures of a representative line segment, the source breaks an axis around the $\Delta x$ and $\Delta y$ labels; here each axis is drawn unbroken, the $\Delta x$ label standing in the gap of its dimension line just right of the $y$-axis, and the $\Delta y$ label beside its unbroken dimension line, above the $x$-axis. The surface of the second surface area example is drawn down to its tip at the origin, which the source art stops short of. Theorem and equation numbers are dropped, and cross-references to numbered figures are reworded to point to the figure that follows. Each checkpoint is an interactive component; a rounding instruction is added to the two checkpoints that say to use a computer or calculator, and an exact-value instruction to the checkpoint whose surface area is exact; the exact form the source gives beside a rounded answer is shown with the answer. Selected end-of-section exercises are adapted into interactive practice, each exercise’s instruction carried in its own stem, and the [T] technology marker is dropped. An exact-value or a rounding instruction is added to each exercise except the lampshade exercise, which keeps its own instruction to give four decimal places, and the bridge and $y=x^n$ exercises, whose entry instructions are described below; and the units of the answers are not typed. The exercise on the surface generated by $y=\sqrt{x}$ from $(1,1)$ to $(4,2)$ is not asked, because it repeats the first surface area example; the exercise keyed “Answers may vary” and the exercise on the surface area and volume of the horn $y=1/x,$ whose printed answer is a reference rather than an argument, are not asked. In the bridge exercise the answer is entered as a number of feet; in the exercise on $y=x^n,$ only the number the arc lengths approach is asked, not the graphs, the prediction, or the three lengths. The pictures beside the exercises on surfaces, the lamp base, the light bulb, and the lampshade, photographs and computer-drawn surfaces, are omitted, and the words “as seen here” that point to them are dropped from the lamp base and lampshade exercises. In the frustum figure the label $r_2$ stands above the top, joined to its radius by a line; in the figure of $x=\tfrac{1}{3}y^3$ the line $y=2$ is labeled, and a few tick numbers are moved clear of it and of the surface. The reference to the chapter on techniques of integration is a link to this site’s chapter, by its title.</small>
