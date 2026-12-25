---
title: "Volumes of Revolution: Cylindrical Shells"
description: >-
  Volumes of solids of revolution by the method of cylindrical shells, around
  the y-axis, the x-axis, and other lines, and a comparison of the disk,
  washer, and shell methods — adapted from OpenStax Calculus Volume 1,
  Section 6.3.
source_section: "6.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the volume of a solid of revolution by using the method of cylindrical shells.
- Compare the different methods for calculating a volume of revolution.
{{< /callout >}}

In this section, we examine the method of cylindrical shells, the final method for finding the volume of a solid of revolution. We can use this method on the same kinds of solids as the disk method or the washer method; however, with the disk and washer methods, we integrate along the coordinate axis parallel to the axis of revolution. With the method of cylindrical shells, we integrate along the coordinate axis *perpendicular* to the axis of revolution. The ability to choose which variable of integration we want to use can be a significant advantage with more complicated functions. Also, the specific geometry of the solid sometimes makes the method of using cylindrical shells more appealing than using the washer method. In the last part of this section, we review all the methods for finding volume that we have studied and lay out some guidelines to help you determine which method to use in a given situation.

## The Method of Cylindrical Shells

Again, we are working with a solid of revolution. As before, we define a region $R,$ bounded above by the graph of a function $y=f(x),$ below by the $x$-axis, and on the left and right by the lines $x=a$ and $x=b,$ respectively, as shown in part (a) of the following figure. We then revolve this region around the $y$-axis, as shown in part (b). Note that this is different from what we have done before. Previously, regions defined in terms of functions of $x$ were revolved around the $x$-axis or a line parallel to it.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a curve labeled y = f(x) in the first quadrant that starts on the y-axis and rises to the right, leveling off at its right end. The region under it, down to the x-axis, is shaded and labeled R; a vertical segment closes it on the right. The point a, at the origin, and the point b, under the curve's right end, are marked on the x-axis.","caption":"(a)","xMin":-0.7,"xMax":3.9,"yMin":-0.7,"yMax":4.6,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":0},{"at":3,"label":"b"}],"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0,"to":3,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[2.4,0.711,-0.1317]}},"from":0,"to":3}],"segments":[{"from":[3,0],"to":[3,3.348]}],"texts":[{"at":[-0.24,-0.33],"text":"a","italic":true},{"at":[1.75,3.75],"text":"y = f(x)","italic":true},{"at":[1.4,1.45],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the solid formed by revolving that region around the y-axis, an upright cylinder whose top is dished: the top surface is lowest at the center, on the y-axis, and rises to the rim. The top rim and the base are drawn as ellipses, the back half of the base dashed. The curve y = f(x) is drawn from the center of the top out to the rim on the right, and is joined to its label by a line. Both axes are dashed where they run inside the solid.","caption":"(b)","xMin":-3.9,"xMax":3.9,"yMin":-1.7,"yMax":5.3,"unit":36,"grid":false,"tickLabels":false,"circles":[{"at":[0,3.55],"rx":3,"ry":0.745},{"at":[0,0],"rx":3,"ry":1.17,"from":180,"to":360},{"at":[0,0],"rx":3,"ry":0.945,"from":0,"to":180,"dashed":true}],"areas":[{"top":{"circle":{"at":[0,3.55],"rx":3,"ry":0.745,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":3,"ry":1.17,"arc":"lower"}},"from":-3,"to":3}],"segments":[{"from":[-3,0],"to":[-3,3.55]},{"from":[3,0],"to":[3,3.55]},{"from":[2.75,4.62],"to":[1.96,3.82]}],"polynomials":[{"coeffs":[2.96,0.867,-0.2235],"from":0,"to":3,"arrows":false}],"texts":[{"at":[2.3,4.78],"text":"y = f(x)","italic":true}],"xAxisDashed":[[-3,3]],"yAxisDashed":[[-1.17,2.96]]}
{{< /apfigure >}}

*(a) A region bounded by the graph of a function of $x.$ (b) The solid of revolution formed when the region is revolved around the $y$-axis.*

*Source note:* the source’s art sets $a$ and $b$ beside the two ends of the curve, where they read as heights; they are the $x$-values that bound the region, and they are marked on the $x$-axis here.

As we have done many times before, partition the interval $[a,b]$ using a regular partition, $P=\{x_0,x_1,\ldots,x_n\}$ and, for $i=1,2,\ldots,n,$ choose a point $x_i^*\in[x_{i-1},x_i].$ Then, construct a rectangle over the interval $[x_{i-1},x_i]$ of height $f(x_i^*)$ and width $\Delta x.$ A representative rectangle is shown in part (a) of the following figure. When that rectangle is revolved around the $y$-axis, instead of a disk or a washer, we get a cylindrical shell, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the curve y = f(x) rising from the y-axis, with one thin shaded rectangle standing on the x-axis about halfway along and reaching up to the curve.","caption":"(a)","xMin":-0.7,"xMax":3.9,"yMin":-1.3,"yMax":4.6,"unit":36,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0,"to":3,"arrows":false}],"areas":[{"top":3.196,"from":1.5,"to":1.67}],"segments":[{"from":[1.5,0],"to":[1.5,3.196]},{"from":[1.67,0],"to":[1.67,3.196]},{"from":[1.5,3.196],"to":[1.67,3.196]}],"texts":[{"at":[1.75,3.75],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the rectangle revolved around the y-axis: a cylindrical shell, a thin-walled upright tube centered on the y-axis and open at the top, where the inner and outer edges of its wall are drawn as two ellipses. Part of the curve y = f(x) is drawn across the opening and ends at the rim on the right. Both axes are dashed where they run inside the shell.","caption":"(b)","xMin":-2.6,"xMax":3.4,"yMin":-1.45,"yMax":4.6,"unit":36,"grid":false,"tickLabels":false,"circles":[{"at":[0,3.196],"rx":1.67,"ry":0.417},{"at":[0,3.196],"rx":1.5,"ry":0.375},{"at":[0,0],"rx":1.67,"ry":0.818,"from":180,"to":360}],"areas":[{"top":{"circle":{"at":[0,3.196],"rx":1.67,"ry":0.417,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1.67,"ry":0.818,"arc":"lower"}},"from":-1.67,"to":1.67}],"segments":[{"from":[-1.67,0],"to":[-1.67,3.196]},{"from":[1.67,0],"to":[1.67,3.196]}],"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0.78,"to":1.67,"arrows":false}],"texts":[{"at":[1.55,4.0],"text":"y = f(x)","italic":true}],"xAxisDashed":[[-1.67,1.67]],"yAxisDashed":[[-0.818,2.821]]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): eight cylindrical shells nested one inside the next around the y-axis, each a little taller than the one inside it, so that their tops, drawn as ellipses, step up from the center to the outer rim; the fronts of the inner rings, and the whole of the innermost, are hidden behind the taller shells in front of them. Together they fill out an upright cylinder with a stepped, dished top. Part of the curve y = f(x) is drawn across the steps to the rim on the right. Both axes are dashed where they run inside the solid.","caption":"(c)","xMin":-3.9,"xMax":3.9,"yMin":-2.1,"yMax":4.9,"unit":36,"grid":false,"tickLabels":false,"circles":[{"at":[0,2.758],"rx":0.75,"ry":0.165,"from":30.7,"to":149.3},{"at":[0,2.951],"rx":1.125,"ry":0.247,"from":-12.9,"to":192.9},{"at":[0,3.106],"rx":1.5,"ry":0.33,"from":-35.3,"to":215.3},{"at":[0,3.225],"rx":1.875,"ry":0.412},{"at":[0,3.306],"rx":2.25,"ry":0.495},{"at":[0,3.351],"rx":2.625,"ry":0.578},{"at":[0,3.358],"rx":3.0,"ry":0.66},{"at":[0,0],"rx":3,"ry":1.5,"from":180,"to":360}],"areas":[{"top":{"circle":{"at":[0,3.358],"rx":3,"ry":0.66,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":3,"ry":1.5,"arc":"lower"}},"from":-3,"to":3}],"segments":[{"from":[-3,0],"to":[-3,3.358]},{"from":[3,0],"to":[3,3.358]}],"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0.9,"to":3,"arrows":false}],"texts":[{"at":[2.3,4.5],"text":"y = f(x)","italic":true}],"xAxisDashed":[[-3,3]],"yAxisDashed":[[-1.5,2.698]]}
{{< /apfigure >}}

*(a) A representative rectangle. (b) When this rectangle is revolved around the $y$-axis, the result is a cylindrical shell. (c) When we put all the shells together, we get an approximation of the original solid.*

To calculate the volume of this shell, consider the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) rising from the y-axis, with one thin shaded rectangle standing on the x-axis and reaching up to the curve. The rectangle's left side is labeled x sub i minus 1 and its right side x sub i; its width, marked under the x-axis, is delta x. A dashed line runs from the top of the rectangle to the y-axis, where its height is marked f of x sub i star.","xMin":-1.6,"xMax":3.9,"yMin":-1.2,"yMax":4.6,"unit":44,"grid":false,"tickLabels":false,"yMarks":[{"at":3.196,"label":"f(xᵢ*)"}],"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0,"to":3,"arrows":false}],"areas":[{"top":3.196,"from":1.5,"to":1.67}],"segments":[{"from":[1.5,0],"to":[1.5,3.196]},{"from":[1.67,0],"to":[1.67,3.196]},{"from":[1.5,3.196],"to":[1.67,3.196]},{"from":[0,3.196],"to":[1.5,3.196],"dashed":true}],"texts":[{"at":[2.1,3.75],"text":"y = f(x)","italic":true},{"at":[0.67,1.6],"text":"xᵢ₋₁","italic":true},{"at":[1.8,1.6],"text":"xᵢ","italic":true},{"at":[1.585,-0.42],"text":"Δx","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Calculating the volume of the shell.*

*Source note:* the source’s art sets $f(x_i^*)$ at the height where the curve starts; it is the height of the rectangle, and it is marked at that height here.

The shell is a cylinder, so its volume is the cross-sectional area multiplied by the height of the cylinder. The cross-sections are annuli (ring-shaped regions—essentially, circles with a hole in the center), with outer radius $x_i$ and inner radius $x_{i-1}.$ Thus, the cross-sectional area is $\pi x_i^2-\pi x_{i-1}^2.$ The height of the cylinder is $f(x_i^*).$ Then the volume of the shell is

$$\begin{aligned}V_{\text{shell}}&=f(x_i^*)(\pi x_i^2-\pi x_{i-1}^2)\\[4pt]&=\pi f(x_i^*)(x_i^2-x_{i-1}^2)\\[4pt]&=\pi f(x_i^*)(x_i+x_{i-1})(x_i-x_{i-1})\\[4pt]&=2\pi f(x_i^*)\left(\tfrac{x_i+x_{i-1}}{2}\right)(x_i-x_{i-1}).\end{aligned}$$

Note that $x_i-x_{i-1}=\Delta x,$ so we have

$$V_{\text{shell}}=2\pi f(x_i^*)\left(\tfrac{x_i+x_{i-1}}{2}\right)\Delta x.$$

Furthermore, $\tfrac{x_i+x_{i-1}}{2}$ is both the midpoint of the interval $[x_{i-1},x_i]$ and the average radius of the shell, and we can approximate this by $x_i^*.$ We then have

$$V_{\text{shell}}\approx2\pi f(x_i^*)x_i^*\,\Delta x.$$

Another way to think of this is to think of making a vertical cut in the shell and then opening it up to form a flat plate (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a cylindrical shell, a thin-walled upright tube centered on the y-axis. Part of the curve f(x) is drawn from inside its opening, across the rim on the right, and on past the shell. A vertical line labeled Cut line runs down the front of the shell from its top rim to its base. Both axes are dashed where they run inside the shell.","caption":"(a)","xMin":-2.6,"xMax":3.4,"yMin":-1.45,"yMax":4.6,"unit":36,"grid":false,"tickLabels":false,"circles":[{"at":[0,3.196],"rx":1.67,"ry":0.417},{"at":[0,3.196],"rx":1.5,"ry":0.375},{"at":[0,0],"rx":1.67,"ry":0.818,"from":180,"to":360}],"areas":[{"top":{"circle":{"at":[0,3.196],"rx":1.67,"ry":0.417,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1.67,"ry":0.818,"arc":"lower"}},"from":-1.67,"to":1.67}],"segments":[{"from":[-1.67,0],"to":[-1.67,3.196]},{"from":[1.67,0],"to":[1.67,3.196]},{"from":[0.22,-0.811],"to":[0.22,2.783]},{"from":[2.05,1.95],"to":[0.22,1.35]}],"polynomials":[{"coeffs":[2.4,0.711,-0.1317],"from":0.78,"to":3,"arrows":false}],"texts":[{"at":[2.1,3.75],"text":"f(x)","italic":true},{"at":[2.12,1.88],"text":"Cut line"}],"xAxisDashed":[[-1.67,1.67]],"yAxisDashed":[[-0.818,2.821]]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): the shell opened out into a thin flat rectangular plate, seen from the front with its top and right edges showing its thickness. A dimension line above the plate marks its width, 2 pi x sub i star; one at the left marks its height, f of x sub i star; and two short opposed arrows at the right edge mark its thickness, delta x.","unit":44,"polygons":[{"points":[[0,0],[5.0,0],[5.0,2.6],[0,2.6]],"fill":true},{"points":[[0,2.6],[5.0,2.6],[5.09,2.67],[0.09,2.67]],"fill":true},{"points":[[5.0,0],[5.09,0.07],[5.09,2.67],[5.0,2.6]],"fill":true}],"segments":[{"from":[0,3.0500000000000003],"to":[5.0,3.0500000000000003],"arrow":"both","gapTexts":true},{"from":[0,2.9],"to":[0,3.2]},{"from":[5.0,2.9],"to":[5.0,3.2]},{"from":[-0.4,0],"to":[-0.4,2.6],"arrow":"both","gapTexts":true},{"from":[-0.55,0],"to":[-0.25,0]},{"from":[-0.55,2.6],"to":[-0.25,2.6]},{"from":[5.55,1.55],"to":[5.12,1.2],"arrow":true},{"from":[4.58,0.72],"to":[4.97,1.04],"arrow":true}],"texts":[{"at":[2.5,3.0500000000000003],"text":"2πxᵢ*","italic":true,"anchor":"middle","dy":5},{"at":[-0.4,1.3],"text":"f(xᵢ*)","italic":true,"anchor":"middle","dy":5},{"at":[5.62,1.6],"text":"Δx","italic":true},{"at":[2.5,3.6500000000000004],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) Make a vertical cut in a representative shell. (b) Open the shell up to form a flat plate.*

In reality, the outer radius of the shell is greater than the inner radius, and hence the back edge of the plate would be slightly longer than the front edge of the plate. However, we can approximate the flattened shell by a flat plate of height $f(x_i^*),$ width $2\pi x_i^*,$ and thickness $\Delta x$ (see the figure above). The volume of the shell, then, is approximately the volume of the flat plate. Multiplying the height, width, and depth of the plate, we get

$$V_{\text{shell}}\approx f(x_i^*)(2\pi x_i^*)\,\Delta x,$$

which is the same formula we had before.

To calculate the volume of the entire solid, we then add the volumes of all the shells and obtain

$$V\approx\sum_{i=1}^n(2\pi x_i^*f(x_i^*)\,\Delta x).$$

Here we have another Riemann sum, this time for the function $2\pi xf(x).$ Taking the limit as $n\to\infty$ gives us

$$V=\lim_{n\to\infty}\sum_{i=1}^n(2\pi x_i^*f(x_i^*)\,\Delta x)=\int_a^b(2\pi xf(x))\,dx.$$

This leads to the following rule for the **method of cylindrical shells.**

{{< callout type="info" >}}
**Rule: The Method of Cylindrical Shells**

Let $f(x)$ be continuous and nonnegative. Define $R$ as the region bounded above by the graph of $f(x),$ below by the $x$-axis, on the left by the line $x=a,$ and on the right by the line $x=b.$ Then the volume of the solid of revolution formed by revolving $R$ around the $y$-axis is given by

$$V=\int_a^b(2\pi xf(x))\,dx.$$
{{< /callout >}}

Now let’s consider an example.

### Example: The Method of Cylindrical Shells 1

Define $R$ as the region bounded above by the graph of $f(x)=1/x$ and below by the $x$-axis over the interval $[1,3].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y$-axis.

**Solution**

First we must graph the region $R$ and the associated solid of revolution, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"yMin":-1.3,"yMax":2.35,"xUnit":30,"yUnit":60,"grid":false,"tickLabels":true,"yTickStep":0.5,"ariaLabel":"Panel (a): the graph of f(x) = 1/x in the first quadrant, falling from the upper left toward the x-axis. The region R under it from x = 1 to x = 3 is shaded and closed by vertical segments at x = 1, of height 1, and at x = 3, of height one third.","caption":"(a)","xMin":-1.5,"xMax":4.6,"curves":[{"kind":"reciprocal","from":0.45,"to":4.1,"arrows":false}],"areas":[{"top":{"curve":{"kind":"reciprocal"}},"from":1,"to":3}],"segments":[{"from":[1,0],"to":[1,1]},{"from":[3,0],"to":[3,0.333]}],"texts":[{"at":[1.75,0.82],"text":"f(x) = 1/x","italic":true},{"at":[1.75,0.18],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"yMin":-1.3,"yMax":2.35,"xUnit":30,"yUnit":60,"grid":false,"tickLabels":true,"yTickSides":[{"at":1,"side":"nw"}],"yTickStep":0.5,"ariaLabel":"Panel (b): the curve f(x) = 1/x and the solid formed by revolving the region around the y-axis. The solid is a low cylinder of radius 3 and height one third at its outer wall, whose top surface rises along the curve, and along its mirror image on the left, to a circular rim of radius 1 at height 1; a cylindrical hole of radius 1, drawn with dashed sides, runs down its center. The rims and the base are drawn as ellipses, the back half of the base dashed. Both axes are dashed where they run inside the solid.","caption":"(b)","xMin":-4.6,"xMax":4.6,"curves":[{"kind":"reciprocal","from":0.45,"to":4.1,"arrows":false},{"kind":"reciprocal","a":-1,"from":-3,"to":-1,"arrows":false}],"circles":[{"at":[0,1],"rx":1,"ry":0.07},{"at":[0,0.333],"rx":3,"ry":0.2,"from":180,"to":360},{"at":[0,0.333],"rx":3,"ry":0.2,"from":0,"to":45.6},{"at":[0,0.333],"rx":3,"ry":0.2,"from":134.4,"to":180},{"at":[0,0],"rx":3,"ry":0.2,"from":180,"to":360},{"at":[0,0],"rx":3,"ry":0.2,"from":0,"to":180,"dashed":true}],"areas":[{"top":{"curve":{"kind":"reciprocal","a":-1}},"bottom":{"circle":{"at":[0,0],"rx":3,"ry":0.2,"arc":"lower"}},"from":-3,"to":-1},{"top":{"circle":{"at":[0,1],"rx":1,"ry":0.07,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":3,"ry":0.2,"arc":"lower"}},"from":-1,"to":1},{"top":{"curve":{"kind":"reciprocal"}},"bottom":{"circle":{"at":[0,0],"rx":3,"ry":0.2,"arc":"lower"}},"from":1,"to":3}],"segments":[{"from":[-3,0],"to":[-3,0.333]},{"from":[3,0],"to":[3,0.333]},{"from":[-1,0],"to":[-1,1],"dashed":true},{"from":[1,0],"to":[1,1],"dashed":true}],"texts":[{"at":[1.75,0.82],"text":"f(x) = 1/x","italic":true}],"xTickOffset":10,"xAxisDashed":[[-3,3]],"yAxisDashed":[[-0.2,1.07]]}
{{< /apfigure >}}

*(a) The region $R$ under the graph of $f(x)=1/x$ over the interval $[1,3].$ (b) The solid of revolution generated by revolving $R$ about the $y$-axis.*

Then the volume of the solid is given by

$$\begin{aligned}V&=\int_a^b(2\pi xf(x))\,dx\\[4pt]&=\int_1^3\left(2\pi x\left(\tfrac{1}{x}\right)\right)dx\\[4pt]&=\int_1^32\pi\,dx=2\pi x\Big|_1^3=4\pi\text{ units}^3.\end{aligned}$$

{{< fillin
  question="Define $R$ as the region bounded above by the graph of $f(x)=x^2$ and below by the $x$-axis over the interval $[1,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y$-axis. Enter the exact value."
  answer="\frac{15\pi}{2}"
  answerForm="single-term"
  answerDisplay="$\tfrac{15\pi}{2}$ units³"
  hint="Use the procedure from the example The Method of Cylindrical Shells 1."
>}}

### Example: The Method of Cylindrical Shells 2

Define $R$ as the region bounded above by the graph of $f(x)=2x-x^2$ and below by the $x$-axis over the interval $[0,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y$-axis.

**Solution**

First graph the region $R$ and the associated solid of revolution, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-3.5,"xMax":3.6,"yMin":-1.3,"yMax":2.35,"xUnit":30,"yUnit":60,"grid":false,"tickLabels":true,"xTickSides":[{"at":2,"side":"ne"}],"yTickStep":0.5,"ariaLabel":"Panel (a): the parabola f(x) = 2x − x², opening downward through the origin and (2, 0) with its vertex at (1, 1). The region R between it and the x-axis from x = 0 to x = 2 is shaded.","caption":"(a)","quadratics":[{"a":-1,"b":2,"c":0,"from":-0.41,"to":2.41,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"b":2,"c":0}},"from":0,"to":2}],"texts":[{"at":[0.75,1.2],"text":"f(x) = 2x − x²","italic":true},{"at":[0.85,0.42],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-3.5,"xMax":3.6,"yMin":-1.3,"yMax":2.35,"xUnit":30,"yUnit":60,"grid":false,"tickLabels":true,"xTickOffset":14,"yBareTicks":[1],"yTickSides":[{"at":-0.5,"side":"se"}],"yTickStep":0.5,"ariaLabel":"Panel (b): the parabola f(x) = 2x − x² and the solid formed by revolving the region around the y-axis: a rounded mound of radius 2 at its base that rises along the parabola from (2, 0), and along its mirror image from (−2, 0), to a circular rim of radius 1 at height 1, with a hollow inside the rim that dips back down to the origin. The arc of the parabola from the origin to (1, 1), inside the solid, is dashed. The rim and the base are drawn as ellipses, the back half of the base dashed. Both axes are dashed where they run inside the solid.","caption":"(b)","quadratics":[{"a":-1,"b":2,"c":0,"from":-0.41,"to":0,"arrows":false},{"a":-1,"b":2,"c":0,"from":0,"to":1,"dashed":true,"arrows":false},{"a":-1,"b":2,"c":0,"from":1,"to":2.41,"arrows":false},{"a":-1,"b":-2,"c":0,"from":-2,"to":-1,"arrows":false}],"circles":[{"at":[0,1],"rx":1,"ry":0.09},{"at":[0,0],"rx":2,"ry":0.25,"from":180,"to":360},{"at":[0,0],"rx":2,"ry":0.25,"from":0,"to":180,"dashed":true}],"areas":[{"top":{"quadratic":{"a":-1,"b":-2,"c":0}},"bottom":{"circle":{"at":[0,0],"rx":2,"ry":0.25,"arc":"lower"}},"from":-2,"to":-1},{"top":{"circle":{"at":[0,1],"rx":1,"ry":0.09,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":2,"ry":0.25,"arc":"lower"}},"from":-1,"to":1},{"top":{"quadratic":{"a":-1,"b":2,"c":0}},"bottom":{"circle":{"at":[0,0],"rx":2,"ry":0.25,"arc":"lower"}},"from":1,"to":2}],"texts":[{"at":[-0.2,1.13],"text":"1","anchor":"end","fontSize":11},{"at":[0.75,1.2],"text":"f(x) = 2x − x²","italic":true}],"xAxisDashed":[[-2,2]],"yAxisDashed":[[-0.25,1.09]]}
{{< /apfigure >}}

*(a) The region $R$ under the graph of $f(x)=2x-x^2$ over the interval $[0,2].$ (b) The volume of revolution obtained by revolving $R$ about the $y$-axis.*

Then the volume of the solid is given by

$$\begin{aligned}V&=\int_a^b(2\pi xf(x))\,dx\\[4pt]&=\int_0^2(2\pi x(2x-x^2))\,dx=2\pi\int_0^2(2x^2-x^3)\,dx\\[4pt]&=2\pi\left[\tfrac{2x^3}{3}-\tfrac{x^4}{4}\right]\Big|_0^2=\tfrac{8\pi}{3}\text{ units}^3.\end{aligned}$$

{{< fillin
  question="Define $R$ as the region bounded above by the graph of $f(x)=3x-x^2$ and below by the $x$-axis over the interval $[0,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y$-axis. Enter the exact value."
  answer="8\pi"
  answerForm="single-term"
  answerDisplay="$8\pi$ units³"
  hint="Use the process from the example The Method of Cylindrical Shells 2."
>}}

As with the disk method and the washer method, we can use the method of cylindrical shells with solids of revolution, revolved around the $x$-axis, when we want to integrate with respect to $y.$ The analogous rule for this type of solid is given here.

{{< callout type="info" >}}
**Rule: The Method of Cylindrical Shells for Solids of Revolution around the $x$-axis**

Let $g(y)$ be continuous and nonnegative. Define $Q$ as the region bounded on the right by the graph of $g(y),$ on the left by the $y$-axis, below by the line $y=c,$ and above by the line $y=d.$ Then, the volume of the solid of revolution formed by revolving $Q$ around the $x$-axis is given by

$$V=\int_c^d(2\pi yg(y))\,dy.$$
{{< /callout >}}

### Example: The Method of Cylindrical Shells for a Solid Revolved around the $x$-axis

Define $Q$ as the region bounded on the right by the graph of $g(y)=2\sqrt{y}$ and on the left by the $y$-axis for $y\in[0,4].$ Find the volume of the solid of revolution formed by revolving $Q$ around the $x$-axis.

**Solution**

First, we need to graph the region $Q$ and the associated solid of revolution, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-1.6,"xMax":6.6,"yMin":-5.5,"yMax":5.5,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"Panel (a): the curve g(y) = 2√y, which starts at the origin and rises to the right through (2, 1) and (4, 4). The region Q between the y-axis and the curve, from y = 0 up to the horizontal segment at y = 4, is shaded.","caption":"(a)","quadratics":[{"a":0.25,"b":0,"c":0,"from":0,"to":4.47,"arrows":false}],"areas":[{"top":4,"bottom":{"quadratic":{"a":0.25,"b":0,"c":0}},"from":0,"to":4}],"segments":[{"from":[0,4],"to":[4,4]}],"texts":[{"at":[1.8,4.75],"text":"g(y) = 2√y","italic":true},{"at":[1.25,2.6],"text":"Q","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-1.6,"xMax":6.6,"yMin":-5.5,"yMax":5.5,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"Panel (b): the solid formed by revolving the region around the x-axis: a cylinder lying on its side, of radius 4, from x = 0 to x = 4, with a bowl-shaped hollow opening to the right. Its top and bottom edges are the lines y = 4 and y = −4; its left end bulges as half an ellipse and its right end is a narrow ellipse at x = 4. The curve g(y) = 2√y, which bounds the hollow, is dashed inside the solid, and its reflection in the x-axis is drawn solid; both continue past the solid on the right. Both axes are dashed where they run inside the solid.","caption":"(b)","quadratics":[{"a":0.25,"b":0,"c":0,"from":0,"to":4,"dashed":true,"arrows":false},{"a":0.25,"b":0,"c":0,"from":4,"to":4.47,"arrows":false},{"a":-0.25,"b":0,"c":0,"from":0,"to":4.47,"arrows":false}],"circles":[{"at":[0,0],"rx":1.0,"ry":4,"from":90,"to":270},{"at":[4,0],"rx":0.28,"ry":4}],"areas":[{"top":{"circle":{"at":[0,0],"rx":1.0,"ry":4,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1.0,"ry":4,"arc":"lower"}},"from":-1,"to":0},{"top":4,"bottom":-4,"from":0,"to":4},{"top":{"circle":{"at":[4,0],"rx":0.28,"ry":4,"arc":"upper"}},"bottom":{"circle":{"at":[4,0],"rx":0.28,"ry":4,"arc":"lower"}},"from":4,"to":4.28}],"segments":[{"from":[0,4],"to":[4,4]},{"from":[0,-4],"to":[4,-4]}],"texts":[{"at":[1.8,4.75],"text":"g(y) = 2√y","italic":true}],"yTickOffset":24,"xAxisDashed":[[-1,3.72]],"yAxisDashed":[[-4,4]]}
{{< /apfigure >}}

*(a) The region $Q$ to the left of the function $g(y)$ over the interval $[0,4].$ (b) The solid of revolution generated by revolving $Q$ around the $x$-axis.*

Label the shaded region $Q.$ Then the volume of the solid is given by

$$\begin{aligned}V&=\int_c^d(2\pi yg(y))\,dy\\[4pt]&=\int_0^4(2\pi y(2\sqrt{y}))\,dy=4\pi\int_0^4y^{3/2}\,dy\\[4pt]&=4\pi\left[\tfrac{2y^{5/2}}{5}\right]\Big|_0^4=\tfrac{256\pi}{5}\text{ units}^3.\end{aligned}$$

{{< fillin
  question="Define $Q$ as the region bounded on the right by the graph of $g(y)=3/y$ and on the left by the $y$-axis for $y\in[1,3].$ Find the volume of the solid of revolution formed by revolving $Q$ around the $x$-axis. Enter the exact value."
  answer="12\pi"
  answerForm="single-term"
  answerDisplay="$12\pi$ units³"
  hint="Use the process from the example The Method of Cylindrical Shells for a Solid Revolved around the $x$-axis."
>}}

For the next example, we look at a solid of revolution for which the graph of a function is revolved around a line other than one of the two coordinate axes. To set this up, we need to revisit the development of the method of cylindrical shells. Recall that we found the volume of one of the shells to be given by

$$\begin{aligned}V_{\text{shell}}&=f(x_i^*)(\pi x_i^2-\pi x_{i-1}^2)\\[4pt]&=\pi f(x_i^*)(x_i^2-x_{i-1}^2)\\[4pt]&=\pi f(x_i^*)(x_i+x_{i-1})(x_i-x_{i-1})\\[4pt]&=2\pi f(x_i^*)\left(\tfrac{x_i+x_{i-1}}{2}\right)(x_i-x_{i-1}).\end{aligned}$$

This was based on a shell with an outer radius of $x_i$ and an inner radius of $x_{i-1}.$ If, however, we rotate the region around a line other than the $y$-axis, we have a different outer and inner radius. Suppose, for example, that we rotate the region around the line $x=-k,$ where $k$ is some positive constant. Then, the outer radius of the shell is $x_i+k$ and the inner radius of the shell is $x_{i-1}+k.$ Substituting these terms into the expression for volume, we see that when a plane region is rotated around the line $x=-k,$ the volume of a shell is given by

$$\begin{aligned}V_{\text{shell}}&=2\pi f(x_i^*)\left(\tfrac{(x_i+k)+(x_{i-1}+k)}{2}\right)((x_i+k)-(x_{i-1}+k))\\[4pt]&=2\pi f(x_i^*)\left(\left(\tfrac{x_i+x_{i-1}}{2}\right)+k\right)\Delta x.\end{aligned}$$

As before, we notice that $\tfrac{x_i+x_{i-1}}{2}$ is the midpoint of the interval $[x_{i-1},x_i]$ and can be approximated by $x_i^*.$ Then, the approximate volume of the shell is

$$V_{\text{shell}}\approx2\pi(x_i^*+k)f(x_i^*)\,\Delta x.$$

The remainder of the development proceeds as before, and we see that

$$V=\int_a^b(2\pi(x+k)f(x))\,dx.$$

We could also rotate the region around other horizontal or vertical lines, such as a vertical line in the right half plane. In each case, the volume formula must be adjusted accordingly. Specifically, the $x$-term in the integral must be replaced with an expression representing the radius of a shell. To see how this works, consider the following example.

### Example: A Region of Revolution Revolved around a Line

Define $R$ as the region bounded above by the graph of $f(x)=x$ and below by the $x$-axis over the interval $[1,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the line $x=-1.$

**Solution**

First, graph the region $R$ and the associated solid of revolution, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-5.5,"xMax":5.6,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":true,"xBareTicks":[-1],"ariaLabel":"Panel (a): the line f(x) = x through the origin and the vertical line x = −1. The region R under the line from x = 1 to x = 2 is shaded and closed by vertical segments at x = 1, of height 1, and at x = 2, of height 2.","caption":"(a)","segments":[{"from":[-5,-5],"to":[5,5]},{"from":[-1,-5],"to":[-1,5]},{"from":[1,0],"to":[1,1]},{"from":[2,0],"to":[2,2]}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"from":1,"to":2}],"texts":[{"at":[-3.2,4.1],"text":"x = −1","italic":true},{"at":[1.35,4.1],"text":"f(x) = x","italic":true},{"at":[1.3,0.45],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-5.5,"xMax":5.6,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":true,"xBareTicks":[-1],"ariaLabel":"Panel (b): the solid formed by revolving the region around the line x = −1: a ring whose outer wall, of radius 3 and height 2, reaches from x = −4 to x = 2, and whose top slopes down and inward, along the line f(x) = x from (2, 2) to (1, 1) and along its mirror image from (−4, 2) to (−3, 1), to an inner rim of radius 2 at height 1. The rims are drawn as ellipses centered on the line x = −1; the back half of the base, the foot of the inner wall, and the inner wall's two sides are dashed. The line f(x) = x is dashed from where it enters the solid, just below the origin, to (2, 2); the line x = −1 and both axes are dashed where they run inside the solid, up to the front of the top rim.","caption":"(b)","segments":[{"from":[-5,-5],"to":[-0.44,-0.44]},{"from":[-0.44,-0.44],"to":[2,2],"dashed":true},{"from":[2,2],"to":[5,5]},{"from":[-1,-5],"to":[-1,-0.45]},{"from":[-1,-0.45],"to":[-1,1.82],"dashed":true},{"from":[-1,1.82],"to":[-1,5]},{"from":[-4,0],"to":[-4,2]},{"from":[2,0],"to":[2,2]},{"from":[-3,1],"to":[-4,2]},{"from":[-3,0],"to":[-3,1],"dashed":true},{"from":[1,0],"to":[1,1],"dashed":true}],"circles":[{"at":[-1,2],"rx":3,"ry":0.18},{"at":[-1,1],"rx":2,"ry":0.12},{"at":[-1,0],"rx":3,"ry":0.45,"from":180,"to":360},{"at":[-1,0],"rx":3,"ry":0.45,"from":0,"to":180,"dashed":true},{"at":[-1,0],"rx":2,"ry":0.3,"from":0,"to":360,"dashed":true}],"areas":[{"top":{"circle":{"at":[-1,2],"rx":3,"ry":0.18,"arc":"upper"}},"bottom":{"circle":{"at":[-1,0],"rx":3,"ry":0.45,"arc":"lower"}},"from":-4,"to":2}],"texts":[{"at":[-3.2,4.1],"text":"x = −1","italic":true},{"at":[1.35,4.1],"text":"f(x) = x","italic":true}],"xTickOffset":10,"xAxisDashed":[[-4,2]],"yAxisDashed":[[-0.424,1.83]]}
{{< /apfigure >}}

*(a) The region $R$ between the graph of $f(x)$ and the $x$-axis over the interval $[1,2].$ (b) The solid of revolution generated by revolving $R$ around the line $x=-1.$*

Note that the radius of a shell is given by $x+1.$ Then the volume of the solid is given by

$$\begin{aligned}V&=\int_1^2(2\pi(x+1)f(x))\,dx\\[4pt]&=\int_1^2(2\pi(x+1)x)\,dx=2\pi\int_1^2(x^2+x)\,dx\\[4pt]&=2\pi\left[\tfrac{x^3}{3}+\tfrac{x^2}{2}\right]\Big|_1^2=\tfrac{23\pi}{3}\text{ units}^3.\end{aligned}$$

{{< fillin
  question="Define $R$ as the region bounded above by the graph of $f(x)=x^2$ and below by the $x$-axis over the interval $[0,1].$ Find the volume of the solid of revolution formed by revolving $R$ around the line $x=-2.$ Enter the exact value."
  answer="\frac{11\pi}{6}"
  answerForm="single-term"
  answerDisplay="$\tfrac{11\pi}{6}$ units³"
  hint="Use the process from the example A Region of Revolution Revolved around a Line."
>}}

For our final example in this section, let’s look at the volume of a solid of revolution for which the region of revolution is bounded by the graphs of two functions.

### Example: A Region of Revolution Bounded by the Graphs of Two Functions

Define $R$ as the region bounded above by the graph of the function $f(x)=\sqrt{x}$ and below by the graph of the function $g(x)=1/x$ over the interval $[1,4].$ Find the volume of the solid of revolution generated by revolving $R$ around the $y$-axis.

**Solution**

First, graph the region $R$ and the associated solid of revolution, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-5.5,"xMax":5.6,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":true,"ariaLabel":"Panel (a): the curve f(x) = √x rising from the origin and both branches of the curve g(x) = 1/x; the two meet at (1, 1). The region R between them from x = 1 to x = 4, under √x and above 1/x, is shaded and closed on the right by a vertical segment at x = 4 from height one quarter to height 2.","caption":"(a)","curves":[{"kind":"sqrt","from":0,"to":5,"arrows":false},{"kind":"reciprocal","from":0.2,"to":5,"arrows":false},{"kind":"reciprocal","from":-5,"to":-0.2,"arrows":false}],"areas":[{"top":{"curve":{"kind":"sqrt"}},"bottom":{"curve":{"kind":"reciprocal"}},"from":1,"to":4}],"segments":[{"from":[4,0.25],"to":[4,2]}],"texts":[{"at":[0.45,4.5],"text":"g(x) = 1/x","italic":true},{"at":[2.7,2.75],"text":"f(x) = √x","italic":true},{"at":[2.5,0.95],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-5.5,"xMax":5.6,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":true,"ariaLabel":"Panel (b): the solid formed by revolving the region around the y-axis: a wide ring of radius 4 whose outer wall reaches from height one quarter to height 2. Its top rim, at height 2, and its bottom rim, at height one quarter, are drawn as ellipses, the back half of the bottom one dashed. Inside the solid the curve f(x) = √x is dashed from the origin to about x = 2 and solid from there on, and the curve g(x) = 1/x is dashed from about x = 0.75 to x = 4. Both axes are dashed where they run inside the solid, the y-axis up to the front of the top rim.","caption":"(b)","curves":[{"kind":"sqrt","from":0,"to":2.1,"dashed":true,"arrows":false},{"kind":"sqrt","from":2.1,"to":5,"arrows":false},{"kind":"reciprocal","from":0.2,"to":0.75,"arrows":false},{"kind":"reciprocal","from":0.75,"to":4,"dashed":true,"arrows":false},{"kind":"reciprocal","from":4,"to":5,"arrows":false}],"circles":[{"at":[0,2],"rx":4,"ry":0.6,"from":0,"to":180},{"at":[0,2],"rx":4,"ry":0.43,"from":180,"to":360},{"at":[0,0.25],"rx":4,"ry":0.78,"from":180,"to":360},{"at":[0,0.25],"rx":4,"ry":0.45,"from":0,"to":180,"dashed":true}],"areas":[{"top":{"circle":{"at":[0,2],"rx":4,"ry":0.6,"arc":"upper"}},"bottom":{"circle":{"at":[0,0.25],"rx":4,"ry":0.78,"arc":"lower"}},"from":-4,"to":4}],"segments":[{"from":[-4,0.25],"to":[-4,2]},{"from":[4,0.25],"to":[4,2]}],"texts":[{"at":[0.45,4.5],"text":"g(x) = 1/x","italic":true},{"at":[2.7,3.05],"text":"f(x) = √x","italic":true}],"xTickOffset":12,"xAxisDashed":[[-4,4]],"yAxisDashed":[[-0.53,1.57]]}
{{< /apfigure >}}

*(a) The region $R$ between the graph of $f(x)$ and the graph of $g(x)$ over the interval $[1,4].$ (b) The solid of revolution generated by revolving $R$ around the $y$-axis.*

Note that the axis of revolution is the $y$-axis, so the radius of a shell is given simply by $x.$ We don’t need to make any adjustments to the $x$-term of our integrand. The height of a shell, though, is given by $f(x)-g(x),$ so in this case we need to adjust the $f(x)$ term of the integrand. Then the volume of the solid is given by

$$\begin{aligned}V&=\int_1^4(2\pi x(f(x)-g(x)))\,dx\\[4pt]&=\int_1^4\left(2\pi x\left(\sqrt{x}-\tfrac{1}{x}\right)\right)dx=2\pi\int_1^4(x^{3/2}-1)\,dx\\[4pt]&=2\pi\left[\tfrac{2x^{5/2}}{5}-x\right]\Big|_1^4=\tfrac{94\pi}{5}\text{ units}^3.\end{aligned}$$

{{< fillin
  question="Define $R$ as the region bounded above by the graph of $f(x)=x$ and below by the graph of $g(x)=x^2$ over the interval $[0,1].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y$-axis. Enter the exact value."
  answer="\frac{\pi}{6}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi}{6}$ units³"
  hint="Use the process from the example A Region of Revolution Bounded by the Graphs of Two Functions."
>}}

## Which Method Should We Use?

We have studied several methods for finding the volume of a solid of revolution, but how do we know which method to use? It often comes down to a choice of which integral is easiest to evaluate. The following table, with the graphs under it, describes the different approaches for solids of revolution around the $x$-axis. It’s up to you to develop the analogous table for solids of revolution around the $y$-axis.

*Comparing the Methods for Finding the Volume of a Solid of Revolution around the $x$-axis*

*Source note:* the source’s title for this table reads “a Solid Revolution”; the word “of” is supplied here.

| Compare | Disk Method | Washer Method | Shell Method |
| :--- | :--- | :--- | :--- |
| Volume formula | $V=\int_a^b\pi[f(x)]^2\,dx$ | $V=\int_a^b\pi\left[(f(x))^2-(g(x))^2\right]dx$ | $V=\int_c^d2\pi yg(y)\,dy$ |
| Solid | No cavity in the center | Cavity in the center | With or without a cavity in the center |
| Interval to partition | $[a,b]$ on $x$-axis | $[a,b]$ on $x$-axis | $[c,d]$ on $y$-axis |
| Rectangle | Vertical | Vertical | Horizontal |

{{< apfigure kind="graph" >}}
{"xMin":-0.9,"xMax":4.9,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"A curve labeled f(x) above the x-axis that dips to a low point and rises again, still rising at its right end. The region under it, between the points a and b marked on the x-axis, is shaded down to the axis.","caption":"Disk method: typical region","polynomials":[{"coeffs":[2.71,-0.9,-0.509884,0.496169,-0.104904,0.006859],"from":0,"to":4.3,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[2.71,-0.9,-0.509884,0.496169,-0.104904,0.006859]}},"from":0.7,"to":3.5}],"xMarks":[{"at":0.7,"label":"a"},{"at":3.5,"label":"b"}],"texts":[{"at":[2.95,3.1],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-0.9,"xMax":4.9,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"Two curves above the x-axis: f(x), which dips to a low point and rises again, leveling off at its right end, and below it g(x), a low arch. The region between the two curves, from a to b, is shaded; dashed vertical lines run from the points a and b marked on the x-axis up to the curve g(x).","caption":"Washer method: typical region","polynomials":[{"coeffs":[3.13,-1.0,-0.30323,0.331,-0.05266,0.00134],"from":0,"to":4.3,"arrows":false}],"quadratics":[{"a":-0.12,"b":0.624,"c":0.339,"from":0,"to":4.3,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[3.13,-1.0,-0.30323,0.331,-0.05266,0.00134]}},"bottom":{"quadratic":{"a":-0.12,"b":0.624,"c":0.339}},"from":0.7,"to":3.5}],"segments":[{"from":[0.7,0],"to":[0.7,0.717],"dashed":true},{"from":[3.5,0],"to":[3.5,1.053],"dashed":true}],"xMarks":[{"at":0.7,"label":"a"},{"at":3.5,"label":"b"}],"texts":[{"at":[1.75,2.35],"text":"f(x)","italic":true},{"at":[1.85,0.6],"text":"g(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":3.4,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"A curve labeled g(y) that starts on the y-axis at the height marked d and falls to the right, crossing the x-axis. The region between the y-axis and the curve is shaded from the top, at d, down to a horizontal segment at the height marked c, a little above the x-axis.","caption":"Shell method: typical region","quadratics":[{"a":-0.5,"b":0,"c":1.5,"from":0,"to":2.05,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-0.5,"b":0,"c":1.5}},"bottom":0.27,"from":0,"to":1.568}],"segments":[{"from":[0,0.27],"to":[1.568,0.27]}],"yMarks":[{"at":0.27,"label":"c"},{"at":1.5,"label":"d"}],"texts":[{"at":[1.45,0.95],"text":"g(y)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-0.9,"xMax":4.9,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"The same curve f(x), with one thin shaded vertical rectangle standing on the x-axis under the curve's low point and reaching up to the curve; the points a and b marked on the x-axis are the rectangle's two sides.","caption":"Disk method: typical element","polynomials":[{"coeffs":[2.71,-0.9,-0.509884,0.496169,-0.104904,0.006859],"from":0,"to":4.3,"arrows":false}],"areas":[{"top":1.365,"from":1.72,"to":2.08}],"segments":[{"from":[1.72,0],"to":[1.72,1.365]},{"from":[2.08,0],"to":[2.08,1.365]},{"from":[1.72,1.365],"to":[2.08,1.365]}],"xMarks":[{"at":1.72,"label":"a"},{"at":2.08,"label":"b"}],"texts":[{"at":[2.95,3.1],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-0.9,"xMax":4.9,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"The same two curves f(x) and g(x), with one thin shaded vertical rectangle reaching from the curve g(x) up to the low point of the curve f(x); dashed vertical lines run from the rectangle's two sides down to the points a and b marked on the x-axis.","caption":"Washer method: typical element","polynomials":[{"coeffs":[3.13,-1.0,-0.30323,0.331,-0.05266,0.00134],"from":0,"to":4.3,"arrows":false}],"quadratics":[{"a":-0.12,"b":0.624,"c":0.339,"from":0,"to":4.3,"arrows":false}],"areas":[{"top":1.753,"bottom":1.091,"from":1.72,"to":2.08}],"segments":[{"from":[1.72,1.091],"to":[1.72,1.753]},{"from":[2.08,1.091],"to":[2.08,1.753]},{"from":[1.72,1.753],"to":[2.08,1.753]},{"from":[1.72,0],"to":[1.72,1.091],"dashed":true},{"from":[2.08,0],"to":[2.08,1.091],"dashed":true}],"xMarks":[{"at":1.72,"label":"a"},{"at":2.08,"label":"b"}],"texts":[{"at":[1.75,2.35],"text":"f(x)","italic":true},{"at":[2.25,0.6],"text":"g(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.4,"xMax":3.4,"yMin":-0.8,"yMax":4.2,"unit":34,"grid":false,"tickLabels":false,"ariaLabel":"The same curve g(y), with one thin shaded horizontal rectangle reaching from the y-axis across to the curve.","caption":"Shell method: typical element","quadratics":[{"a":-0.5,"b":0,"c":1.5,"from":0,"to":2.05,"arrows":false}],"areas":[{"top":0.9,"bottom":0.72,"from":0,"to":1.175}],"segments":[{"from":[0,0.9],"to":[1.175,0.9]},{"from":[0,0.72],"to":[1.175,0.72]},{"from":[1.175,0.72],"to":[1.175,0.9]}],"texts":[{"at":[1.45,0.95],"text":"g(y)","italic":true}]}
{{< /apfigure >}}

Let’s take a look at a couple of additional problems and decide on the best approach to take for solving them.

### Example: Selecting the Best Method

For each of the following problems, select the best method to find the volume of a solid of revolution generated by revolving the given region around the $x$-axis, and set up the integral to find the volume (do not evaluate the integral).

a. The region bounded by the graphs of $y=x,$ $y=2-x,$ and the $x$-axis.

b. The region bounded by the graphs of $y=4x-x^2$ and the $x$-axis.

**Solution**

a. First, sketch the region and the solid of revolution as shown.

{{< apfigure kind="graph" >}}
{"xMin":-1.4,"xMax":3.5,"yMin":-2.4,"yMax":2.4,"unit":46,"grid":false,"tickLabels":true,"ariaLabel":"Panel (a): the lines y = x and y = 2 − x, which cross at (1, 1). The triangle R between the two lines and the x-axis, with corners at the origin, (1, 1), and (2, 0), is shaded.","caption":"(a)","segments":[{"from":[-1,-1],"to":[2.1,2.1]},{"from":[0,2],"to":[3,-1]}],"areas":[{"top":{"polyline":{"through":[[0,0],[1,1],[2,0]]}},"from":0,"to":2}],"texts":[{"at":[2.2,1.75],"text":"y = x","italic":true},{"at":[1.6,-1.15],"text":"y = 2 − x","italic":true},{"at":[0.9,0.35],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-1.4,"xMax":3.5,"yMin":-2.4,"yMax":2.4,"unit":46,"grid":false,"tickLabels":true,"ariaLabel":"Panel (b): the solid formed by revolving the triangle around the x-axis: two cones joined at their bases, with points at the origin and at (2, 0) and a shared circular base of radius 1 at x = 1, drawn as a narrow ellipse whose right half is dashed. Its lower edges run from the origin to (1, −1) and on to (2, 0). The x-axis is dashed where it runs inside the solid.","caption":"(b)","segments":[{"from":[-1,-1],"to":[2.1,2.1]},{"from":[0,2],"to":[3,-1]},{"from":[0,0],"to":[1,-1]},{"from":[1,-1],"to":[2,0]}],"circles":[{"at":[1,0],"rx":0.13,"ry":1,"from":90,"to":270},{"at":[1,0],"rx":0.13,"ry":1,"from":-90,"to":90,"dashed":true}],"areas":[{"top":{"polyline":{"through":[[0,0],[1,1],[2,0]]}},"bottom":{"polyline":{"through":[[0,0],[1,-1],[2,0]]}},"from":0,"to":2}],"texts":[{"at":[2.2,1.75],"text":"y = x","italic":true},{"at":[1.6,-1.15],"text":"y = 2 − x","italic":true}],"xAxisDashed":[[0,2]]}
{{< /apfigure >}}

*(a) The region $R$ bounded by two lines and the $x$-axis. (b) The solid of revolution generated by revolving $R$ about the $x$-axis.*

Looking at the region, if we want to integrate with respect to $x,$ we would have to break the integral into two pieces, because we have different functions bounding the region over $[0,1]$ and $[1,2].$ In this case, using the disk method, we would have

$$V=\int_0^1(\pi x^2)\,dx+\int_1^2(\pi(2-x)^2)\,dx.$$

If we used the shell method instead, we would use functions of $y$ to represent the curves, producing

$$\begin{aligned}V&=\int_0^1(2\pi y[(2-y)-y])\,dy\\[4pt]&=\int_0^1(2\pi y[2-2y])\,dy.\end{aligned}$$

Neither of these integrals is particularly onerous, but since the shell method requires only one integral, and the integrand requires less simplification, we should probably go with the shell method in this case.

b. First, sketch the region and the solid of revolution as shown.

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.6,"yMin":-6.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":"x","xTickSides":[{"at":4,"side":"ne"}],"yMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":-1,"label":"−1","side":"right","italic":false},{"at":-2,"label":"−2","side":"right","italic":false},{"at":-3,"label":"−3","side":"right","italic":false},{"at":-4,"label":"−4","side":"right","italic":false},{"at":-5,"label":"−5","side":"right","italic":false},{"at":-6,"label":"−6","side":"right","italic":false}],"ariaLabel":"Panel (a): the parabola y = 4x − x², opening downward through the origin and (4, 0) with its vertex at (2, 4). The region R between it and the x-axis from x = 0 to x = 4 is shaded.","caption":"(a)","quadratics":[{"a":-1,"b":4,"c":0,"from":-1.16,"to":5.16,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"b":4,"c":0}},"from":0,"to":4}],"texts":[{"at":[3.25,3.8],"text":"y = 4x − x²","italic":true},{"at":[1.8,1.5],"text":"R","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-2.5,"xMax":6.6,"yMin":-6.5,"yMax":6.5,"unit":38,"grid":false,"tickLabels":"x","xTickSides":[{"at":4,"side":"ne"}],"yMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":-1},{"at":-2},{"at":-3,"label":"−3","side":"right","italic":false},{"at":-4,"label":"−4","side":"right","italic":false},{"at":-5,"label":"−5","side":"right","italic":false},{"at":-6,"label":"−6","side":"right","italic":false}],"ariaLabel":"Panel (b): the solid formed by revolving the region around the x-axis: a solid shaped like a lemon, pointed at the origin and at (4, 0) and widest at x = 2, where it reaches from y = −4 to y = 4. Its upper edge is the parabola and its lower edge the parabola's reflection in the x-axis. The x-axis is dashed where it runs inside the solid.","caption":"(b)","quadratics":[{"a":-1,"b":4,"c":0,"from":-1.16,"to":5.16,"arrows":false},{"a":1,"b":-4,"c":0,"from":0,"to":4,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"b":4,"c":0}},"bottom":{"quadratic":{"a":1,"b":-4,"c":0}},"from":0,"to":4}],"texts":[{"at":[3.15,3.8],"text":"y = 4x − x²","italic":true}],"xAxisDashed":[[0,4]]}
{{< /apfigure >}}

*(a) The region $R$ between the curve and the $x$-axis. (b) The solid of revolution generated by revolving $R$ about the $x$-axis.*

Looking at the region, it would be problematic to define a horizontal rectangle; the region is bounded on the left and right by the same function. Therefore, we can dismiss the method of shells. The solid has no cavity in the middle, so we can use the method of disks. Then

$$V=\int_0^4\pi(4x-x^2)^2\,dx.$$

{{< multiplechoice
  question="Select the best method to find the volume of a solid of revolution generated by revolving the given region around the $x$-axis, and set up the integral to find the volume (do not evaluate the integral): the region bounded by the graphs of $y=2-x^2$ and $y=x^2.$"
  answer="Use the method of washers; $V=\int_{-1}^{1}\pi\left[(2-x^2)^2-(x^2)^2\right]dx$"
  hint="Sketch the region and use the table Comparing the Methods for Finding the Volume of a Solid of Revolution around the $x$-axis, above, to decide which integral is easiest to evaluate."
>}}
Use the method of disks; $V=\int_{-1}^{1}\pi\left[(2-x^2)-x^2\right]^2dx$
Use the method of washers; $V=\int_{0}^{1}\pi\left[(2-x^2)^2-(x^2)^2\right]dx$
Use the method of washers; $V=\int_{-1}^{1}\pi\left[(2-x^2)^2-(x^2)^2\right]dx$
Use the method of disks; $V=\int_{0}^{1}\pi\left[(2-x^2)-x^2\right]^2dx$
{{< /multiplechoice >}}

## Key concepts

- The method of cylindrical shells is another method for using a definite integral to calculate the volume of a solid of revolution. This method is sometimes preferable to either the method of disks or the method of washers because we integrate with respect to the other variable. In some cases, one integral is substantially more complicated than the other.
- The geometry of the functions and the difficulty of the integration are the main factors in deciding which integration method to use.

## Key equations

| | |
| :--- | :--- |
| **Method of Cylindrical Shells** | $V=\int_a^b(2\pi xf(x))\,dx$ |

## Key terms

- **method of cylindrical shells** — a method of calculating the volume of a solid of revolution by dividing the solid into nested cylindrical shells; this method is different from the methods of disks or washers in that we integrate with respect to the opposite variable

## Practice

### Calculate the volume of a solid of revolution by using the method of cylindrical shells

{{< fillin
  question="For $y=5x^3,$ $x=0,$ and $x=1,$ use shells to find the volume of the given solid. Note that the rotated region lies between the curve and the $x$-axis and is rotated around the $y$-axis. Enter the exact value."
  answer="2\pi"
  answerForm="single-term"
  answerDisplay="$2\pi$ units³"
  hint="The shell at $x$ has radius $x$ and the height of the curve there."
>}}

{{< fillin
  question="For $y=\sqrt{1-x^2},$ $x=0,$ and $x=1,$ use shells to find the volume of the given solid. Note that the rotated region lies between the curve and the $x$-axis and is rotated around the $y$-axis. Enter the exact value."
  answer="\frac{2\pi}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{2\pi}{3}$ units³"
  hint="The shell at $x$ has radius $x$ and the height of the curve there; a substitution for the expression under the root evaluates the integral."
>}}

{{< fillin
  question="For $y=\sin x^2,$ $x=0,$ and $x=\sqrt{\pi},$ use shells to find the volume of the given solid. Note that the rotated region lies between the curve and the $x$-axis and is rotated around the $y$-axis. Enter the exact value."
  answer="2\pi"
  answerForm="single-term"
  answerDisplay="$2\pi$ units³"
  hint="The shell at $x$ has radius $x$ and the height of the curve there; substitute $u=x^2.$"
>}}

{{< fillin
  question="For $y=\sqrt{x},$ $x=0,$ and $x=1,$ use shells to find the volume of the given solid. Note that the rotated region lies between the curve and the $x$-axis and is rotated around the $y$-axis. Enter the exact value."
  answer="\frac{4\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{4\pi}{5}$ units³"
  hint="The shell at $x$ has radius $x$ and the height of the curve there; write the integrand as one power of $x.$"
>}}

{{< fillin
  question="For $y=5x^3-2x^4,$ $x=0,$ and $x=2,$ use shells to find the volume of the given solid. Note that the rotated region lies between the curve and the $x$-axis and is rotated around the $y$-axis. Enter the exact value."
  answer="\frac{64\pi}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{64\pi}{3}$ units³"
  hint="The shell at $x$ has radius $x$ and the height of the curve there; multiply out before integrating."
>}}

{{< fillin
  question="For $y=x^2,$ $x=0,$ $x=2$ and the $x$-axis, use shells to find the volume generated by rotating the region between the given curve and $y=0$ around the $x$-axis. Enter the exact value."
  answer="\frac{32\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{32\pi}{5}$ units³"
  hint="Around the $x$-axis the shells lie on their sides: the shell at height $y$ has radius $y,$ and its length runs from the curve, where $x=\sqrt{y},$ to the line $x=2.$"
>}}

{{< fillin
  question="For $y=\tfrac{2}{x^2},$ $x=1,$ $x=2,$ and the $x$-axis, use shells to find the volume generated by rotating the region between the given curve and $y=0$ around the $x$-axis. Enter the exact value."
  answer="\frac{7\pi}{6}"
  answerForm="single-term"
  answerDisplay="$\tfrac{7\pi}{6}$ units³"
  hint="The shell at height $y$ has radius $y.$ Up to the height where the curve meets the line $x=2,$ its length is the whole distance between the two vertical lines; above that height it runs from $x=1$ to the curve. Split the integral there."
>}}

{{< fillin
  question="For $x=\tfrac{1+y^2}{y},$ $y=1,$ $y=4,$ and the $y$-axis, use shells to find the volume generated by rotating the region between the given curve and $y=0$ around the $x$-axis. Enter the exact value."
  answer="48\pi"
  answerForm="single-term"
  answerDisplay="$48\pi$ units³"
  hint="The shell at height $y$ has radius $y,$ and its length is the distance from the $y$-axis to the curve."
>}}

*Source note:* the instruction for this set of exercises names $y=0,$ which bounds no part of this region; the region lies between the curve and the $y$-axis, from $y=1$ to $y=4,$ as the exercise itself says.

{{< fillin
  question="For $x=y^3-2y^2,$ $x=0,$ $x=9,$ use shells to find the volume generated by rotating the region between the given curve and $y=0$ around the $x$-axis. Enter the exact value."
  answer="\frac{308\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{308\pi}{5}$ units³"
  hint="Find the height at which the curve crosses the line $x=0$ again and the height at which it reaches the line $x=9.$ Below the first of these the shell at height $y$ runs the whole way between the two vertical lines; above it, from the curve to $x=9.$"
>}}

{{< fillin
  question="For $x=\sqrt[3]{27y}$ and $x=\tfrac{3y}{4},$ use shells to find the volume generated by rotating the region between the two curves in the first quadrant around the $x$-axis. Enter the exact value."
  answer="\frac{512\pi}{7}"
  answerForm="single-term"
  answerDisplay="$\tfrac{512\pi}{7}$ units³"
  hint="Find where the two curves meet. The shell at height $y$ has radius $y,$ and its length is the horizontal distance between the curves."
>}}

*Source note:* the instruction for this set of exercises names $y=0,$ which bounds no part of this region either; the two curves enclose it by themselves.

For the following exercises, use the method of shells to approximate the volumes of some common objects, which are pictured in accompanying figures.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A cone standing on its point: its circular top is drawn as an ellipse, a segment labeled r runs from the center of the top to its edge, and a segment labeled h runs from the center of the top straight down to the point.","unit":60,"segments":[{"from":[1.25,2.3],"to":[1.249,2.313]},{"from":[1.249,2.313],"to":[1.245,2.326]},{"from":[1.245,2.326],"to":[1.239,2.339]},{"from":[1.239,2.339],"to":[1.231,2.352]},{"from":[1.231,2.352],"to":[1.22,2.365]},{"from":[1.22,2.365],"to":[1.207,2.378]},{"from":[1.207,2.378],"to":[1.192,2.39]},{"from":[1.192,2.39],"to":[1.175,2.403]},{"from":[1.175,2.403],"to":[1.155,2.415]},{"from":[1.155,2.415],"to":[1.133,2.427]},{"from":[1.133,2.427],"to":[1.109,2.439]},{"from":[1.109,2.439],"to":[1.083,2.45]},{"from":[1.083,2.45],"to":[1.054,2.461]},{"from":[1.054,2.461],"to":[1.024,2.472]},{"from":[1.024,2.472],"to":[0.992,2.483]},{"from":[0.992,2.483],"to":[0.958,2.493]},{"from":[0.958,2.493],"to":[0.922,2.503]},{"from":[0.922,2.503],"to":[0.884,2.512]},{"from":[0.884,2.512],"to":[0.844,2.521]},{"from":[0.844,2.521],"to":[0.803,2.53]},{"from":[0.803,2.53],"to":[0.761,2.538]},{"from":[0.761,2.538],"to":[0.717,2.546]},{"from":[0.717,2.546],"to":[0.672,2.553]},{"from":[0.672,2.553],"to":[0.625,2.56]},{"from":[0.625,2.56],"to":[0.577,2.566]},{"from":[0.577,2.566],"to":[0.528,2.572]},{"from":[0.528,2.572],"to":[0.478,2.577]},{"from":[0.478,2.577],"to":[0.428,2.582]},{"from":[0.428,2.582],"to":[0.376,2.586]},{"from":[0.376,2.586],"to":[0.324,2.59]},{"from":[0.324,2.59],"to":[0.271,2.593]},{"from":[0.271,2.593],"to":[0.217,2.595]},{"from":[0.217,2.595],"to":[0.163,2.597]},{"from":[0.163,2.597],"to":[0.109,2.599]},{"from":[0.109,2.599],"to":[0.055,2.6]},{"from":[0.055,2.6],"to":[0.0,2.6]},{"from":[0.0,2.6],"to":[-0.055,2.6]},{"from":[-0.055,2.6],"to":[-0.109,2.599]},{"from":[-0.109,2.599],"to":[-0.163,2.597]},{"from":[-0.163,2.597],"to":[-0.217,2.595]},{"from":[-0.217,2.595],"to":[-0.271,2.593]},{"from":[-0.271,2.593],"to":[-0.324,2.59]},{"from":[-0.324,2.59],"to":[-0.376,2.586]},{"from":[-0.376,2.586],"to":[-0.428,2.582]},{"from":[-0.428,2.582],"to":[-0.478,2.577]},{"from":[-0.478,2.577],"to":[-0.528,2.572]},{"from":[-0.528,2.572],"to":[-0.577,2.566]},{"from":[-0.577,2.566],"to":[-0.625,2.56]},{"from":[-0.625,2.56],"to":[-0.672,2.553]},{"from":[-0.672,2.553],"to":[-0.717,2.546]},{"from":[-0.717,2.546],"to":[-0.761,2.538]},{"from":[-0.761,2.538],"to":[-0.803,2.53]},{"from":[-0.803,2.53],"to":[-0.844,2.521]},{"from":[-0.844,2.521],"to":[-0.884,2.512]},{"from":[-0.884,2.512],"to":[-0.922,2.503]},{"from":[-0.922,2.503],"to":[-0.958,2.493]},{"from":[-0.958,2.493],"to":[-0.992,2.483]},{"from":[-0.992,2.483],"to":[-1.024,2.472]},{"from":[-1.024,2.472],"to":[-1.054,2.461]},{"from":[-1.054,2.461],"to":[-1.083,2.45]},{"from":[-1.083,2.45],"to":[-1.109,2.439]},{"from":[-1.109,2.439],"to":[-1.133,2.427]},{"from":[-1.133,2.427],"to":[-1.155,2.415]},{"from":[-1.155,2.415],"to":[-1.175,2.403]},{"from":[-1.175,2.403],"to":[-1.192,2.39]},{"from":[-1.192,2.39],"to":[-1.207,2.378]},{"from":[-1.207,2.378],"to":[-1.22,2.365]},{"from":[-1.22,2.365],"to":[-1.231,2.352]},{"from":[-1.231,2.352],"to":[-1.239,2.339]},{"from":[-1.239,2.339],"to":[-1.245,2.326]},{"from":[-1.245,2.326],"to":[-1.249,2.313]},{"from":[-1.249,2.313],"to":[-1.25,2.3]},{"from":[-1.25,2.3],"to":[-1.249,2.287]},{"from":[-1.249,2.287],"to":[-1.245,2.274]},{"from":[-1.245,2.274],"to":[-1.239,2.261]},{"from":[-1.239,2.261],"to":[-1.231,2.248]},{"from":[-1.231,2.248],"to":[-1.22,2.235]},{"from":[-1.22,2.235],"to":[-1.207,2.222]},{"from":[-1.207,2.222],"to":[-1.192,2.21]},{"from":[-1.192,2.21],"to":[-1.175,2.197]},{"from":[-1.175,2.197],"to":[-1.155,2.185]},{"from":[-1.155,2.185],"to":[-1.133,2.173]},{"from":[-1.133,2.173],"to":[-1.109,2.161]},{"from":[-1.109,2.161],"to":[-1.083,2.15]},{"from":[-1.083,2.15],"to":[-1.054,2.139]},{"from":[-1.054,2.139],"to":[-1.024,2.128]},{"from":[-1.024,2.128],"to":[-0.992,2.117]},{"from":[-0.992,2.117],"to":[-0.958,2.107]},{"from":[-0.958,2.107],"to":[-0.922,2.097]},{"from":[-0.922,2.097],"to":[-0.884,2.088]},{"from":[-0.884,2.088],"to":[-0.844,2.079]},{"from":[-0.844,2.079],"to":[-0.803,2.07]},{"from":[-0.803,2.07],"to":[-0.761,2.062]},{"from":[-0.761,2.062],"to":[-0.717,2.054]},{"from":[-0.717,2.054],"to":[-0.672,2.047]},{"from":[-0.672,2.047],"to":[-0.625,2.04]},{"from":[-0.625,2.04],"to":[-0.577,2.034]},{"from":[-0.577,2.034],"to":[-0.528,2.028]},{"from":[-0.528,2.028],"to":[-0.478,2.023]},{"from":[-0.478,2.023],"to":[-0.428,2.018]},{"from":[-0.428,2.018],"to":[-0.376,2.014]},{"from":[-0.376,2.014],"to":[-0.324,2.01]},{"from":[-0.324,2.01],"to":[-0.271,2.007]},{"from":[-0.271,2.007],"to":[-0.217,2.005]},{"from":[-0.217,2.005],"to":[-0.163,2.003]},{"from":[-0.163,2.003],"to":[-0.109,2.001]},{"from":[-0.109,2.001],"to":[-0.055,2.0]},{"from":[-0.055,2.0],"to":[-0.0,2.0]},{"from":[-0.0,2.0],"to":[0.055,2.0]},{"from":[0.055,2.0],"to":[0.109,2.001]},{"from":[0.109,2.001],"to":[0.163,2.003]},{"from":[0.163,2.003],"to":[0.217,2.005]},{"from":[0.217,2.005],"to":[0.271,2.007]},{"from":[0.271,2.007],"to":[0.324,2.01]},{"from":[0.324,2.01],"to":[0.376,2.014]},{"from":[0.376,2.014],"to":[0.428,2.018]},{"from":[0.428,2.018],"to":[0.478,2.023]},{"from":[0.478,2.023],"to":[0.528,2.028]},{"from":[0.528,2.028],"to":[0.577,2.034]},{"from":[0.577,2.034],"to":[0.625,2.04]},{"from":[0.625,2.04],"to":[0.672,2.047]},{"from":[0.672,2.047],"to":[0.717,2.054]},{"from":[0.717,2.054],"to":[0.761,2.062]},{"from":[0.761,2.062],"to":[0.803,2.07]},{"from":[0.803,2.07],"to":[0.844,2.079]},{"from":[0.844,2.079],"to":[0.884,2.088]},{"from":[0.884,2.088],"to":[0.922,2.097]},{"from":[0.922,2.097],"to":[0.958,2.107]},{"from":[0.958,2.107],"to":[0.992,2.117]},{"from":[0.992,2.117],"to":[1.024,2.128]},{"from":[1.024,2.128],"to":[1.054,2.139]},{"from":[1.054,2.139],"to":[1.083,2.15]},{"from":[1.083,2.15],"to":[1.109,2.161]},{"from":[1.109,2.161],"to":[1.133,2.173]},{"from":[1.133,2.173],"to":[1.155,2.185]},{"from":[1.155,2.185],"to":[1.175,2.197]},{"from":[1.175,2.197],"to":[1.192,2.21]},{"from":[1.192,2.21],"to":[1.207,2.222]},{"from":[1.207,2.222],"to":[1.22,2.235]},{"from":[1.22,2.235],"to":[1.231,2.248]},{"from":[1.231,2.248],"to":[1.239,2.261]},{"from":[1.239,2.261],"to":[1.245,2.274]},{"from":[1.245,2.274],"to":[1.249,2.287]},{"from":[1.249,2.287],"to":[1.25,2.3]},{"from":[0,0],"to":[1.239,2.261]},{"from":[0,0],"to":[-1.239,2.261]},{"from":[0,2.3],"to":[1.25,2.3]},{"from":[0,2.3],"to":[0,0]}],"texts":[{"at":[0.55,2.36],"text":"r","italic":true},{"at":[-0.2,1.15],"text":"h","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Use the method of shells to find the volume of a cone with radius $r$ and height $h.$ Enter the volume in terms of $r$ and $h.$"
  answer="\frac{1}{3}\pi r^2h"
  answerForm="single-term"
  answerDisplay="$\tfrac{1}{3}\pi r^2h$ units³"
  hint="Stand the cone on its point at the origin with its axis along the $y$-axis, so that its side is the line $y=\tfrac{h}{r}x.$ Rotate the region between that line and the line $y=h,$ for $0\le x\le r,$ around the $y$-axis."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"An upright cylinder: its circular top is drawn as an ellipse and the back half of its base is dashed. A segment labeled r runs from the center of the top to its edge, and a segment labeled h runs from the center of the top straight down to the center of the base.","unit":60,"segments":[{"from":[1.0,2.4],"to":[0.999,2.407]},{"from":[0.999,2.407],"to":[0.996,2.415]},{"from":[0.996,2.415],"to":[0.991,2.422]},{"from":[0.991,2.422],"to":[0.985,2.43]},{"from":[0.985,2.43],"to":[0.976,2.437]},{"from":[0.976,2.437],"to":[0.966,2.444]},{"from":[0.966,2.444],"to":[0.954,2.451]},{"from":[0.954,2.451],"to":[0.94,2.458]},{"from":[0.94,2.458],"to":[0.924,2.465]},{"from":[0.924,2.465],"to":[0.906,2.472]},{"from":[0.906,2.472],"to":[0.887,2.478]},{"from":[0.887,2.478],"to":[0.866,2.485]},{"from":[0.866,2.485],"to":[0.843,2.491]},{"from":[0.843,2.491],"to":[0.819,2.498]},{"from":[0.819,2.498],"to":[0.793,2.503]},{"from":[0.793,2.503],"to":[0.766,2.509]},{"from":[0.766,2.509],"to":[0.737,2.515]},{"from":[0.737,2.515],"to":[0.707,2.52]},{"from":[0.707,2.52],"to":[0.676,2.525]},{"from":[0.676,2.525],"to":[0.643,2.53]},{"from":[0.643,2.53],"to":[0.609,2.535]},{"from":[0.609,2.535],"to":[0.574,2.539]},{"from":[0.574,2.539],"to":[0.537,2.543]},{"from":[0.537,2.543],"to":[0.5,2.547]},{"from":[0.5,2.547],"to":[0.462,2.551]},{"from":[0.462,2.551],"to":[0.423,2.554]},{"from":[0.423,2.554],"to":[0.383,2.557]},{"from":[0.383,2.557],"to":[0.342,2.56]},{"from":[0.342,2.56],"to":[0.301,2.562]},{"from":[0.301,2.562],"to":[0.259,2.564]},{"from":[0.259,2.564],"to":[0.216,2.566]},{"from":[0.216,2.566],"to":[0.174,2.567]},{"from":[0.174,2.567],"to":[0.131,2.569]},{"from":[0.131,2.569],"to":[0.087,2.569]},{"from":[0.087,2.569],"to":[0.044,2.57]},{"from":[0.044,2.57],"to":[0.0,2.57]},{"from":[0.0,2.57],"to":[-0.044,2.57]},{"from":[-0.044,2.57],"to":[-0.087,2.569]},{"from":[-0.087,2.569],"to":[-0.131,2.569]},{"from":[-0.131,2.569],"to":[-0.174,2.567]},{"from":[-0.174,2.567],"to":[-0.216,2.566]},{"from":[-0.216,2.566],"to":[-0.259,2.564]},{"from":[-0.259,2.564],"to":[-0.301,2.562]},{"from":[-0.301,2.562],"to":[-0.342,2.56]},{"from":[-0.342,2.56],"to":[-0.383,2.557]},{"from":[-0.383,2.557],"to":[-0.423,2.554]},{"from":[-0.423,2.554],"to":[-0.462,2.551]},{"from":[-0.462,2.551],"to":[-0.5,2.547]},{"from":[-0.5,2.547],"to":[-0.537,2.543]},{"from":[-0.537,2.543],"to":[-0.574,2.539]},{"from":[-0.574,2.539],"to":[-0.609,2.535]},{"from":[-0.609,2.535],"to":[-0.643,2.53]},{"from":[-0.643,2.53],"to":[-0.676,2.525]},{"from":[-0.676,2.525],"to":[-0.707,2.52]},{"from":[-0.707,2.52],"to":[-0.737,2.515]},{"from":[-0.737,2.515],"to":[-0.766,2.509]},{"from":[-0.766,2.509],"to":[-0.793,2.503]},{"from":[-0.793,2.503],"to":[-0.819,2.498]},{"from":[-0.819,2.498],"to":[-0.843,2.491]},{"from":[-0.843,2.491],"to":[-0.866,2.485]},{"from":[-0.866,2.485],"to":[-0.887,2.478]},{"from":[-0.887,2.478],"to":[-0.906,2.472]},{"from":[-0.906,2.472],"to":[-0.924,2.465]},{"from":[-0.924,2.465],"to":[-0.94,2.458]},{"from":[-0.94,2.458],"to":[-0.954,2.451]},{"from":[-0.954,2.451],"to":[-0.966,2.444]},{"from":[-0.966,2.444],"to":[-0.976,2.437]},{"from":[-0.976,2.437],"to":[-0.985,2.43]},{"from":[-0.985,2.43],"to":[-0.991,2.422]},{"from":[-0.991,2.422],"to":[-0.996,2.415]},{"from":[-0.996,2.415],"to":[-0.999,2.407]},{"from":[-0.999,2.407],"to":[-1.0,2.4]},{"from":[-1.0,2.4],"to":[-0.999,2.393]},{"from":[-0.999,2.393],"to":[-0.996,2.385]},{"from":[-0.996,2.385],"to":[-0.991,2.378]},{"from":[-0.991,2.378],"to":[-0.985,2.37]},{"from":[-0.985,2.37],"to":[-0.976,2.363]},{"from":[-0.976,2.363],"to":[-0.966,2.356]},{"from":[-0.966,2.356],"to":[-0.954,2.349]},{"from":[-0.954,2.349],"to":[-0.94,2.342]},{"from":[-0.94,2.342],"to":[-0.924,2.335]},{"from":[-0.924,2.335],"to":[-0.906,2.328]},{"from":[-0.906,2.328],"to":[-0.887,2.322]},{"from":[-0.887,2.322],"to":[-0.866,2.315]},{"from":[-0.866,2.315],"to":[-0.843,2.309]},{"from":[-0.843,2.309],"to":[-0.819,2.302]},{"from":[-0.819,2.302],"to":[-0.793,2.297]},{"from":[-0.793,2.297],"to":[-0.766,2.291]},{"from":[-0.766,2.291],"to":[-0.737,2.285]},{"from":[-0.737,2.285],"to":[-0.707,2.28]},{"from":[-0.707,2.28],"to":[-0.676,2.275]},{"from":[-0.676,2.275],"to":[-0.643,2.27]},{"from":[-0.643,2.27],"to":[-0.609,2.265]},{"from":[-0.609,2.265],"to":[-0.574,2.261]},{"from":[-0.574,2.261],"to":[-0.537,2.257]},{"from":[-0.537,2.257],"to":[-0.5,2.253]},{"from":[-0.5,2.253],"to":[-0.462,2.249]},{"from":[-0.462,2.249],"to":[-0.423,2.246]},{"from":[-0.423,2.246],"to":[-0.383,2.243]},{"from":[-0.383,2.243],"to":[-0.342,2.24]},{"from":[-0.342,2.24],"to":[-0.301,2.238]},{"from":[-0.301,2.238],"to":[-0.259,2.236]},{"from":[-0.259,2.236],"to":[-0.216,2.234]},{"from":[-0.216,2.234],"to":[-0.174,2.233]},{"from":[-0.174,2.233],"to":[-0.131,2.231]},{"from":[-0.131,2.231],"to":[-0.087,2.231]},{"from":[-0.087,2.231],"to":[-0.044,2.23]},{"from":[-0.044,2.23],"to":[-0.0,2.23]},{"from":[-0.0,2.23],"to":[0.044,2.23]},{"from":[0.044,2.23],"to":[0.087,2.231]},{"from":[0.087,2.231],"to":[0.131,2.231]},{"from":[0.131,2.231],"to":[0.174,2.233]},{"from":[0.174,2.233],"to":[0.216,2.234]},{"from":[0.216,2.234],"to":[0.259,2.236]},{"from":[0.259,2.236],"to":[0.301,2.238]},{"from":[0.301,2.238],"to":[0.342,2.24]},{"from":[0.342,2.24],"to":[0.383,2.243]},{"from":[0.383,2.243],"to":[0.423,2.246]},{"from":[0.423,2.246],"to":[0.462,2.249]},{"from":[0.462,2.249],"to":[0.5,2.253]},{"from":[0.5,2.253],"to":[0.537,2.257]},{"from":[0.537,2.257],"to":[0.574,2.261]},{"from":[0.574,2.261],"to":[0.609,2.265]},{"from":[0.609,2.265],"to":[0.643,2.27]},{"from":[0.643,2.27],"to":[0.676,2.275]},{"from":[0.676,2.275],"to":[0.707,2.28]},{"from":[0.707,2.28],"to":[0.737,2.285]},{"from":[0.737,2.285],"to":[0.766,2.291]},{"from":[0.766,2.291],"to":[0.793,2.297]},{"from":[0.793,2.297],"to":[0.819,2.302]},{"from":[0.819,2.302],"to":[0.843,2.309]},{"from":[0.843,2.309],"to":[0.866,2.315]},{"from":[0.866,2.315],"to":[0.887,2.322]},{"from":[0.887,2.322],"to":[0.906,2.328]},{"from":[0.906,2.328],"to":[0.924,2.335]},{"from":[0.924,2.335],"to":[0.94,2.342]},{"from":[0.94,2.342],"to":[0.954,2.349]},{"from":[0.954,2.349],"to":[0.966,2.356]},{"from":[0.966,2.356],"to":[0.976,2.363]},{"from":[0.976,2.363],"to":[0.985,2.37]},{"from":[0.985,2.37],"to":[0.991,2.378]},{"from":[0.991,2.378],"to":[0.996,2.385]},{"from":[0.996,2.385],"to":[0.999,2.393]},{"from":[0.999,2.393],"to":[1.0,2.4]},{"from":[-1.0,0.0],"to":[-0.999,-0.007]},{"from":[-0.999,-0.007],"to":[-0.996,-0.015]},{"from":[-0.996,-0.015],"to":[-0.991,-0.022]},{"from":[-0.991,-0.022],"to":[-0.985,-0.03]},{"from":[-0.985,-0.03],"to":[-0.976,-0.037]},{"from":[-0.976,-0.037],"to":[-0.966,-0.044]},{"from":[-0.966,-0.044],"to":[-0.954,-0.051]},{"from":[-0.954,-0.051],"to":[-0.94,-0.058]},{"from":[-0.94,-0.058],"to":[-0.924,-0.065]},{"from":[-0.924,-0.065],"to":[-0.906,-0.072]},{"from":[-0.906,-0.072],"to":[-0.887,-0.078]},{"from":[-0.887,-0.078],"to":[-0.866,-0.085]},{"from":[-0.866,-0.085],"to":[-0.843,-0.091]},{"from":[-0.843,-0.091],"to":[-0.819,-0.098]},{"from":[-0.819,-0.098],"to":[-0.793,-0.103]},{"from":[-0.793,-0.103],"to":[-0.766,-0.109]},{"from":[-0.766,-0.109],"to":[-0.737,-0.115]},{"from":[-0.737,-0.115],"to":[-0.707,-0.12]},{"from":[-0.707,-0.12],"to":[-0.676,-0.125]},{"from":[-0.676,-0.125],"to":[-0.643,-0.13]},{"from":[-0.643,-0.13],"to":[-0.609,-0.135]},{"from":[-0.609,-0.135],"to":[-0.574,-0.139]},{"from":[-0.574,-0.139],"to":[-0.537,-0.143]},{"from":[-0.537,-0.143],"to":[-0.5,-0.147]},{"from":[-0.5,-0.147],"to":[-0.462,-0.151]},{"from":[-0.462,-0.151],"to":[-0.423,-0.154]},{"from":[-0.423,-0.154],"to":[-0.383,-0.157]},{"from":[-0.383,-0.157],"to":[-0.342,-0.16]},{"from":[-0.342,-0.16],"to":[-0.301,-0.162]},{"from":[-0.301,-0.162],"to":[-0.259,-0.164]},{"from":[-0.259,-0.164],"to":[-0.216,-0.166]},{"from":[-0.216,-0.166],"to":[-0.174,-0.167]},{"from":[-0.174,-0.167],"to":[-0.131,-0.169]},{"from":[-0.131,-0.169],"to":[-0.087,-0.169]},{"from":[-0.087,-0.169],"to":[-0.044,-0.17]},{"from":[-0.044,-0.17],"to":[-0.0,-0.17]},{"from":[-0.0,-0.17],"to":[0.044,-0.17]},{"from":[0.044,-0.17],"to":[0.087,-0.169]},{"from":[0.087,-0.169],"to":[0.131,-0.169]},{"from":[0.131,-0.169],"to":[0.174,-0.167]},{"from":[0.174,-0.167],"to":[0.216,-0.166]},{"from":[0.216,-0.166],"to":[0.259,-0.164]},{"from":[0.259,-0.164],"to":[0.301,-0.162]},{"from":[0.301,-0.162],"to":[0.342,-0.16]},{"from":[0.342,-0.16],"to":[0.383,-0.157]},{"from":[0.383,-0.157],"to":[0.423,-0.154]},{"from":[0.423,-0.154],"to":[0.462,-0.151]},{"from":[0.462,-0.151],"to":[0.5,-0.147]},{"from":[0.5,-0.147],"to":[0.537,-0.143]},{"from":[0.537,-0.143],"to":[0.574,-0.139]},{"from":[0.574,-0.139],"to":[0.609,-0.135]},{"from":[0.609,-0.135],"to":[0.643,-0.13]},{"from":[0.643,-0.13],"to":[0.676,-0.125]},{"from":[0.676,-0.125],"to":[0.707,-0.12]},{"from":[0.707,-0.12],"to":[0.737,-0.115]},{"from":[0.737,-0.115],"to":[0.766,-0.109]},{"from":[0.766,-0.109],"to":[0.793,-0.103]},{"from":[0.793,-0.103],"to":[0.819,-0.098]},{"from":[0.819,-0.098],"to":[0.843,-0.091]},{"from":[0.843,-0.091],"to":[0.866,-0.085]},{"from":[0.866,-0.085],"to":[0.887,-0.078]},{"from":[0.887,-0.078],"to":[0.906,-0.072]},{"from":[0.906,-0.072],"to":[0.924,-0.065]},{"from":[0.924,-0.065],"to":[0.94,-0.058]},{"from":[0.94,-0.058],"to":[0.954,-0.051]},{"from":[0.954,-0.051],"to":[0.966,-0.044]},{"from":[0.966,-0.044],"to":[0.976,-0.037]},{"from":[0.976,-0.037],"to":[0.985,-0.03]},{"from":[0.985,-0.03],"to":[0.991,-0.022]},{"from":[0.991,-0.022],"to":[0.996,-0.015]},{"from":[0.996,-0.015],"to":[0.999,-0.007]},{"from":[0.999,-0.007],"to":[1.0,-0.0]},{"from":[1.0,0.0],"to":[0.983,0.031]},{"from":[0.983,0.031],"to":[0.953,0.052]},{"from":[0.953,0.052],"to":[0.919,0.067]},{"from":[0.838,0.093],"to":[0.803,0.101]},{"from":[0.803,0.101],"to":[0.767,0.109]},{"from":[0.767,0.109],"to":[0.731,0.116]},{"from":[0.647,0.13],"to":[0.611,0.135]},{"from":[0.611,0.135],"to":[0.574,0.139]},{"from":[0.574,0.139],"to":[0.538,0.143]},{"from":[0.453,0.152],"to":[0.417,0.155]},{"from":[0.417,0.155],"to":[0.38,0.157]},{"from":[0.38,0.157],"to":[0.343,0.16]},{"from":[0.259,0.164],"to":[0.222,0.166]},{"from":[0.222,0.166],"to":[0.185,0.167]},{"from":[0.185,0.167],"to":[0.149,0.168]},{"from":[0.064,0.17],"to":[0.027,0.17]},{"from":[0.027,0.17],"to":[-0.01,0.17]},{"from":[-0.01,0.17],"to":[-0.046,0.17]},{"from":[-0.131,0.169],"to":[-0.168,0.168]},{"from":[-0.168,0.168],"to":[-0.205,0.166]},{"from":[-0.205,0.166],"to":[-0.241,0.165]},{"from":[-0.326,0.161],"to":[-0.363,0.158]},{"from":[-0.363,0.158],"to":[-0.399,0.156]},{"from":[-0.399,0.156],"to":[-0.436,0.153]},{"from":[-0.521,0.145],"to":[-0.557,0.141]},{"from":[-0.557,0.141],"to":[-0.593,0.137]},{"from":[-0.593,0.137],"to":[-0.63,0.132]},{"from":[-0.714,0.119],"to":[-0.75,0.112]},{"from":[-0.75,0.112],"to":[-0.786,0.105]},{"from":[-0.786,0.105],"to":[-0.821,0.097]},{"from":[-0.903,0.073],"to":[-0.937,0.059]},{"from":[-0.937,0.059],"to":[-0.969,0.042]},{"from":[-0.969,0.042],"to":[-0.995,0.016]},{"from":[-1.0,0],"to":[-1.0,2.4]},{"from":[1.0,0],"to":[1.0,2.4]},{"from":[0,2.4],"to":[1.0,2.4]},{"from":[0,2.4],"to":[0,0]},{"from":[0.55,2.42],"to":[0.8,2.78]}],"texts":[{"at":[0.84,2.82],"text":"r","italic":true},{"at":[-0.2,1.2],"text":"h","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Use the method of shells to find the volume of a cylinder with radius $r$ and height $h.$ Enter the volume in terms of $r$ and $h.$"
  answer="\pi r^2h"
  answerForm="single-term"
  answerDisplay="$\pi r^2h$ units³"
  hint="Rotate the region under the horizontal line $y=h$ over the interval $[0,r]$ around the $y$-axis."
>}}

{{< fillin
  question="Consider the region enclosed by the graphs of $y=f(x),$ $y=1+f(x),$ $x=0,$ and $x=a>0.$ What is the volume of the solid generated when this region is rotated around the $y$-axis? Assume that the function is defined over the interval $[0,a].$ Enter the volume in terms of $a.$"
  answer="\pi a^2"
  answerForm="single-term"
  answerDisplay="$\pi a^2$ units³"
  hint="The height of the shell at $x$ is the vertical distance between the two graphs."
>}}

### Compare the different methods for calculating a volume of revolution

{{< fillin
  question="Find the volume generated when the region between the two curves is rotated around the given axis. Use both the shell method and the washer method. Use technology to graph the functions and draw a typical slice by hand. Bounded by the curves $y=3x,$ $y=0,$ and $x=3$ rotated around the $y$-axis. Enter the exact value."
  answer="54\pi"
  answerForm="single-term"
  answerDisplay="$54\pi$ units³"
  hint="By shells, the slice at $x$ is vertical, with radius $x$ and the height of the line there. By washers, the slice at height $y$ is horizontal and runs from the line out to $x=3.$"
>}}

{{< fillin
  question="Find the volume generated when the region between the two curves is rotated around the given axis. Use both the shell method and the washer method. Use technology to graph the functions and draw a typical slice by hand. Bounded by the curves $y=3x,$ $y=0,$ and $x=3$ rotated around the $x$-axis. Enter the exact value."
  answer="81\pi"
  answerForm="single-term"
  answerDisplay="$81\pi$ units³"
  hint="The vertical slice at $x$ turns into a disk, a washer with no hole, whose radius is the height of the line. By shells, the horizontal slice at height $y$ has radius $y$ and runs from the line out to $x=3.$"
>}}

{{< fillin
  question="Find the volume generated when the region between the two curves is rotated around the given axis. Use both the shell method and the washer method. Use technology to graph the functions and draw a typical slice by hand. Bounded by the curves $y=2x^3,$ $y=0,$ and $x=2$ rotated around the $x$-axis. Enter the exact value."
  answer="\frac{512\pi}{7}"
  answerForm="single-term"
  answerDisplay="$\tfrac{512\pi}{7}$ units³"
  hint="The vertical slice at $x$ turns into a disk, a washer with no hole, whose radius is the height of the curve. By shells, the horizontal slice at height $y$ has radius $y$ and runs from the curve, where $x=\sqrt[3]{y/2},$ out to $x=2.$"
>}}

{{< fillin
  question="Find the volume generated when the region between the curves is rotated around the given axis: $y=x^3,$ $x=0,$ and $y=8$ rotated around the $y$-axis. Enter the exact value."
  answer="\frac{96\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{96\pi}{5}$ units³"
  hint="The region lies between the $y$-axis and the curve, below the line $y=8.$ A horizontal slice at height $y$ turns into a disk whose radius is the $x$-value of the curve there; a vertical slice at $x$ turns into a shell that reaches from the curve up to the line."
>}}

{{< fillin
  question="Find the volume generated when the region between the curves is rotated around the given axis: $y=\sqrt{x},$ $y=0,$ and $x=1$ rotated around the line $x=2.$ Enter the exact value."
  answer="\frac{28\pi}{15}"
  answerForm="single-term"
  answerDisplay="$\tfrac{28\pi}{15}$ units³"
  hint="The shell at $x$ has the height of the curve there, and its radius is the distance from $x$ to the line $x=2.$"
>}}

{{< fillin
  question="Find the volume generated when the region between the curves is rotated around the given axis: $y=\sqrt{x}$ and $y=x^2$ rotated around the $y$-axis. Enter the exact value."
  answer="\frac{3\pi}{10}"
  answerForm="single-term"
  answerDisplay="$\tfrac{3\pi}{10}$ units³"
  hint="Find where the curves meet. The shell at $x$ has radius $x,$ and its height is the vertical distance between the curves."
>}}

{{< fillin
  question="Find the volume generated when the region between the curves is rotated around the given axis: $x=y^3,$ $x=\tfrac{1}{y},$ $x=1,$ and $x=2$ rotated around the $x$-axis. Enter the exact value."
  answer="\pi\left(\frac{6\cdot2^{2/3}}{5}-\frac{11}{10}\right)"
  answerForm="exact"
  answerDisplay="$\pi\left(\tfrac{6\cdot2^{2/3}}{5}-\tfrac{11}{10}\right)=\tfrac{\pi}{10}\left(12\cdot2^{2/3}-11\right)\approx2.5286$ units³"
  hint="The two curves meet on the line $x=1.$ Write each as $y$ in terms of $x,$ decide which is the outer radius between $x=1$ and $x=2,$ and use washers."
>}}

{{< fillin
  question="Find the volume generated when the region between the curves is rotated around the given axis: left of $x=\sin(\pi y),$ right of $y=x,$ around the $y$-axis. Round to four decimal places."
  answer="0.9876"
  answerForm="decimal"
  answerDisplay="$0.9876$ units³"
  hint="The region runs from the origin up to the point where the two curves meet again; find that point with a calculator. The horizontal slice at height $y$ turns into a washer whose outer radius reaches the sine curve and whose inner radius reaches the line."
>}}

{{< fillin
  question="Use technology to graph the region. Determine which method you think would be easiest to use to calculate the volume generated when the function is rotated around the specified axis. Then, use your chosen method to find the volume. $y=\cos(\pi x),$ $y=\sin(\pi x),$ $x=\tfrac{1}{4},$ and $x=\tfrac{5}{4}$ rotated around the $y$-axis. This exercise requires advanced technique. You may use technology to perform the integration. Enter the exact value."
  answer="3\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$3\sqrt{2}$ units³"
  hint="The two curves cross at both ends of the interval; decide which is on top between them. The shell at $x$ has radius $x,$ and its height is the vertical distance between the curves."
>}}

{{< fillin
  question="Use technology to graph the region. Determine which method you think would be easiest to use to calculate the volume generated when the function is rotated around the specified axis. Then, use your chosen method to find the volume. $y=x^2-2x,$ $x=2,$ and $x=4$ rotated around the $x$-axis. Enter the exact value."
  answer="\frac{496\pi}{15}"
  answerForm="single-term"
  answerDisplay="$\tfrac{496\pi}{15}$ units³"
  hint="The curve leaves the $x$-axis at $x=2$ and stays above it to $x=4.$ The vertical slice at $x$ turns into a disk whose radius is the height of the curve."
>}}

{{< fillin
  question="Use technology to graph the region. Determine which method you think would be easiest to use to calculate the volume generated when the function is rotated around the specified axis. Then, use your chosen method to find the volume. $y=3x^3-2,$ $y=x,$ and $x=2$ rotated around the $y$-axis. Enter the exact value."
  answer="\frac{398\pi}{15}"
  answerForm="single-term"
  answerDisplay="$\tfrac{398\pi}{15}$ units³"
  hint="Find where the line meets the cubic. From there to $x=2$ the shell at $x$ has radius $x,$ and its height is the vertical distance between the cubic and the line."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 6.3: Volumes of Revolution: Cylindrical Shells](https://openstax.org/books/calculus-volume-1/pages/6-3-volumes-of-revolution-cylindrical-shells) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source figure is recreated as an apfigure spec, drawn in one color, and each multi-panel figure is drawn as separate panels. The solids of revolution are drawn on the source’s axes, each circular rim as an ellipse and the hidden edges dashed; the source’s graded shading of curved surfaces is drawn as flat shading, and the cut-away wedge shaded into the solid of the last shell example is not drawn. The generic curve $y=f(x)$ of the first four figures, and the curves of the comparison table’s graphs, are fitted to formulas read off the source art; the nested shells are drawn as eight shells. The flat plate is drawn under an oblique projection. The comparison of the three methods, which the source prints as one figure, is a table for its four rows of text, and its last two rows, the typical region and the typical element of each method, are the six graphs under it, each captioned with its method and its row; the letters $a,$ $b,$ $c,$ and $d$ of those graphs are set at tick marks, and the thin rectangle of each typical element is drawn wide enough for its two letters to stand apart. The table’s title is printed “a Solid Revolution” in the source; the missing “of” is supplied. Equation numbers are dropped, and cross-references to numbered figures and examples are reworded to point to them in place or by title. Each checkpoint is an interactive component with an exact-value instruction; the checkpoint that selects a method and sets up an integral is one multiple choice among four complete answers, of which the three wrong ones are integrals that common mistakes reach. Selected end-of-section exercises are adapted into interactive practice, each exercise’s instruction carried in its own stem, and the [T] technology marker is dropped. An exact-value instruction is added to each exercise whose volume is exact, and a rounding instruction to the exercise whose volume the source gives as a decimal; the units³ of the answers are not typed. In the exercises that say to use both the shell method and the washer method, to graph the functions with technology, and to draw a typical slice by hand, only the volume is asked, and the exercise’s answer graph is not drawn; in the exercises that say to determine which method would be easiest, only the volume is asked, not the choice of method, and the answer graphs are not drawn. The instruction for the exercises that rotate a region around the $x$-axis by shells names $y=0,$ which bounds no part of the region of the exercise on $x=\tfrac{1+y^2}{y};$ a source note under that exercise says so. The exercise on $x=y^2,$ $x=y^2-2y+1,$ and $x=2$ is not asked: those three curves enclose more than one region, and the exercise does not say which is meant. Of the figures printed beside the exercises on common objects, the cone and the cylinder are drawn and the photographs beside them are omitted. In a few graphs the tick digits are moved clear of a curve or of a solid’s outline, and the reflected curve the source draws as a thin line in the solid lying on its side is drawn at the engine’s one line weight. In the first figure $a$ and $b,$ and in the figure of the rectangle’s height $f(x_i^*),$ are marked where the text places them, not where the source’s art does (source notes there say so), and a dashed line joins the rectangle to its height. In the shell method’s typical region of the comparison, the shading stops at $y=c,$ the lower end of the interval the table names. The exercise on $x=\sqrt[3]{27y}$ and $x=\tfrac{3y}{4}$ asks for the region between the two curves in the first quadrant, since the curves enclose a second region where $x$ and $y$ are negative, and the exercise on $y=f(x)$ and $y=1+f(x)$ does not name $y=0,$ because $y=0$ bounds no part of either region. The $-1$ under the line $x=-1,$ and the $-1$ and $-2$ on the $y$-axis beside the lemon-shaped solid, are left as unnumbered ticks.</small>
