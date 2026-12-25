---
title: Double Integrals over General Regions
description: >-
  Type I and Type II regions, iterated integrals over them, changing the order of integration, volumes, areas, average values, and improper double integrals — adapted from OpenStax Calculus Volume 3, Section 5.2.
source_section: "5.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize when a function of two variables is integrable over a general region.
- Evaluate a double integral by computing an iterated integral over a region bounded by two vertical lines and two functions of $x,$ or two horizontal lines and two functions of $y.$
- Simplify the calculation of an iterated integral by changing the order of integration.
- Use double integrals to calculate the volume of a region between two surfaces or the area of a plane region.
- Solve problems involving double improper integrals.
{{< /callout >}}

In [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/), we studied the concept of double integrals and examined the tools needed to compute them. We learned techniques and properties to integrate functions of two variables over rectangular regions. We also discussed several applications, such as finding the volume bounded above by a function over a rectangular region, finding area by integration, and calculating the average value of a function of two variables.

In this section we consider double integrals of functions defined over a general bounded region $D$ on the plane. Most of the previous results hold in this situation as well, but some techniques need to be extended to cover this more general case.

## General Regions of Integration

An example of a general bounded region $D$ on a plane is shown in the following figure. Since $D$ is bounded on the plane, there must exist a rectangular region $R$ on the same plane that encloses the region $D,$ that is, a rectangular region $R$ exists such that $D$ is a subset of $R$ $(D\subseteq R).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A rectangle R in the first quadrant with a rounded region D inside it. A point inside D is marked g(x, y) = f(x, y), and a point inside R but outside D is marked g(x, y) = 0.","xMin":0,"xMax":9.9,"yMin":0,"yMax":6.6,"unit":36,"grid":false,"tickLabels":false,"polylines":[{"through":[[0.95,0.925],[8.45,0.925],[8.45,5.625],[0.95,5.625],[0.95,0.925]]}],"parametric":[{"x":"4.7+(1.9552+(0.0015)*cos(1t)+(0.004)*sin(1t)+(-0.0005)*cos(2t)+(0.0885)*sin(2t)+(-0.0123)*cos(3t)+(0.0112)*sin(3t)+(0.0052)*cos(4t)+(-0.03)*sin(4t))*cos(t)","y":"3.275+(1.9552+(0.0015)*cos(1t)+(0.004)*sin(1t)+(-0.0005)*cos(2t)+(0.0885)*sin(2t)+(-0.0123)*cos(3t)+(0.0112)*sin(3t)+(0.0052)*cos(4t)+(-0.03)*sin(4t))*sin(t)","from":0,"to":"2pi"}],"areas":[{"top":5.625,"bottom":0.925,"from":0.95,"to":8.45},{"parametric":{"x":"4.7+(1.9552+(0.0015)*cos(1t)+(0.004)*sin(1t)+(-0.0005)*cos(2t)+(0.0885)*sin(2t)+(-0.0123)*cos(3t)+(0.0112)*sin(3t)+(0.0052)*cos(4t)+(-0.03)*sin(4t))*cos(t)","y":"3.275+(1.9552+(0.0015)*cos(1t)+(0.004)*sin(1t)+(-0.0005)*cos(2t)+(0.0885)*sin(2t)+(-0.0123)*cos(3t)+(0.0112)*sin(3t)+(0.0052)*cos(4t)+(-0.03)*sin(4t))*sin(t)","from":0,"to":"2pi"}}],"points":[{"at":[5.85,3.45]},{"at":[6.77,1.75]}],"segments":[{"from":[5.85,3.45],"to":[6.15,5.85]},{"from":[6.77,1.75],"to":[6.3,0.8]}],"texts":[{"at":[6.15,6.1],"text":"g(x, y) = f(x, y)","anchor":"middle","italic":true},{"at":[6.1,0.33],"text":"g(x, y) = 0","anchor":"middle","italic":true},{"at":[2.1,4.75],"text":"R","anchor":"middle","italic":true},{"at":[4.7,3.3],"text":"D","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*For a region $D$ that is a subset of $R,$ we can define a function $g(x,y)$ to equal $f(x,y)$ at every point in $D$ and $0$ at every point of $R$ not in $D.$*

Suppose $z=f(x,y)$ is defined on a general planar bounded region $D$ as in the preceding figure. In order to develop double integrals of $f$ over $D,$ we extend the definition of the function to include all points on the rectangular region $R$ and then use the concepts and tools from the preceding section. But how do we extend the definition of $f$ to include all the points on $R?$ We do this by defining a new function $g(x,y)$ on $R$ as follows:

$$g(x,y)=\begin{cases}f(x,y)&\text{if }(x,y)\text{ is in }D\\[4pt]0&\text{if }(x,y)\text{ is in }R\text{ but not in }D.\end{cases}$$

Note that we might have some technical difficulties if the boundary of $D$ is complicated. So we assume the boundary to be a piecewise smooth and continuous simple closed curve. Also, since all the results developed in Double Integrals over Rectangular Regions used an integrable function $f(x,y),$ we must be careful about $g(x,y)$ and verify that $g(x,y)$ is an integrable function over the rectangular region $R.$ This happens as long as the region $D$ is bounded by simple closed curves. For now we will concentrate on the descriptions of the regions rather than the function and extend our theory appropriately for integration.

We consider two types of planar bounded regions.

{{< callout type="info" >}}
**Definition.** A region $D$ in the $(x,y)$-plane is of **Type I** if it lies between two vertical lines and the graphs of two continuous functions $g_1(x)$ and $g_2(x).$ That is,

$$D=\{(x,y)\mid a\le x\le b,\,g_1(x)\le y\le g_2(x)\}.$$

A region $D$ in the $xy$-plane is of **Type II** if it lies between two horizontal lines and the graphs of two continuous functions $h_1(y)$ and $h_2(y).$ That is,

$$D=\{(x,y)\mid c\le y\le d,\,h_1(y)\le x\le h_2(y)\}.$$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"First panel: a region D above the x-axis between x = a and x = b. Its top is the curve y = g₂(x), its bottom is the curve y = g₁(x), and vertical segments close it at both ends. A vertical double arrow runs from the bottom curve to the top curve.","xMin":0,"xMax":7.4,"yMin":0,"yMax":5.9,"unit":36,"grid":false,"tickLabels":false,"xMarks":[{"at":1.4,"label":"a"},{"at":6.4,"label":"b"}],"polynomials":[{"coeffs":[1.1761,0.6268,0.1529,-0.0596,0.0038],"from":1.4,"to":6.4,"arrows":false},{"coeffs":[1.733,2.1848,-0.528,0.0628,-0.004],"from":1.4,"to":6.4,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[1.733,2.1848,-0.528,0.0628,-0.004]}},"bottom":{"polynomial":{"coeffs":[1.1761,0.6268,0.1529,-0.0596,0.0038]}},"from":1.4,"to":6.4}],"segments":[{"from":[1.4,0],"to":[1.4,2.2044],"dashed":true},{"from":[6.4,0],"to":[6.4,2.202],"dashed":true},{"from":[2.5,2.9159],"to":[2.5,4.72],"arrows":true},{"from":[1.4,2.2044],"to":[1.4,3.9138]},{"from":[6.4,2.202],"to":[6.4,3.8406]}],"texts":[{"at":[4,4.1],"text":"D","anchor":"middle","italic":true},{"at":[3.9,5.45],"text":"y = g₂(x)","anchor":"middle","italic":true},{"at":[3.9,2.65],"text":"y = g₁(x)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second panel: a region D above the x-axis between x = a and x = b. The curves y = g₂(x) above and y = g₁(x) below meet at x = a, and a vertical segment closes the region at x = b. A vertical double arrow runs from the bottom curve to the top curve.","xMin":0,"xMax":6.2,"yMin":0,"yMax":5.9,"unit":36,"grid":false,"tickLabels":false,"xMarks":[{"at":0.93,"label":"a"},{"at":4.85,"label":"b"}],"functions":[{"f":"3.1175-0.1731*x-0.0148*x^2-0.0003*x^3+1.4029*sqrt(x-0.93)","from":0.93,"to":4.85,"arrows":false},{"f":"2.943475-0.845276*sqrt(x-0.93)+4.507203*((x-0.93)/4)^1-32.146888*((x-0.93)/4)^2+153.789033*((x-0.93)/4)^3-316.561872*((x-0.93)/4)^4+281.123622*((x-0.93)/4)^5-89.766585*((x-0.93)/4)^6","from":0.93,"to":4.85,"arrows":false}],"areas":[{"top":{"function":{"f":"3.1175-0.1731*x-0.0148*x^2-0.0003*x^3+1.4029*sqrt(x-0.93)"}},"bottom":{"function":{"f":"2.943475-0.845276*sqrt(x-0.93)+4.507203*((x-0.93)/4)^1-32.146888*((x-0.93)/4)^2+153.789033*((x-0.93)/4)^3-316.561872*((x-0.93)/4)^4+281.123622*((x-0.93)/4)^5-89.766585*((x-0.93)/4)^6"}},"from":0.93,"to":4.85}],"segments":[{"from":[0.93,0],"to":[0.93,2.9435],"dashed":true},{"from":[4.85,0],"to":[4.85,2.166],"dashed":true},{"from":[2.2,2.7017],"to":[2.2,4.2428],"arrows":true},{"from":[4.85,2.166],"to":[4.85,4.6732]}],"texts":[{"at":[3.4,3.55],"text":"D","anchor":"middle","italic":true},{"at":[2.6,5.0],"text":"y = g₂(x)","anchor":"middle","italic":true},{"at":[2.3,2.2],"text":"y = g₁(x)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Third panel: a region D above the x-axis between x = a and x = b. The curves y = g₂(x) above and y = g₁(x) below meet at both ends, x = a and x = b. A vertical double arrow runs from the bottom curve to the top curve.","xMin":0,"xMax":7.1,"yMin":0,"yMax":5.9,"unit":36,"grid":false,"tickLabels":false,"xMarks":[{"at":0.8272,"label":"a"},{"at":5.7999,"label":"b"}],"polynomials":[{"coeffs":[4.6893,-2.6628,0.644,-0.0619,0.0036],"from":0.8272,"to":5.7999,"arrows":false},{"coeffs":[2.0965,1.2203,-0.3607,0.0666,-0.0063],"from":0.8272,"to":5.7999,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[2.0965,1.2203,-0.3607,0.0666,-0.0063]}},"bottom":{"polynomial":{"coeffs":[4.6893,-2.6628,0.644,-0.0619,0.0036]}},"from":0.8272,"to":5.7999}],"segments":[{"from":[0.8272,0],"to":[0.8272,2.8939],"dashed":true},{"from":[5.7999,0],"to":[5.7999,2.9056],"dashed":true},{"from":[2.55,1.2126],"to":[2.55,3.7008],"arrows":true}],"texts":[{"at":[3.6,2.6],"text":"D","anchor":"middle","italic":true},{"at":[2.7,4.3],"text":"y = g₂(x)","anchor":"middle","italic":true},{"at":[2.7,0.55],"text":"y = g₁(x)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*A Type I region lies between two vertical lines and the graphs of two functions of $x.$*

{{< apfigure kind="graph" >}}
{"ariaLabel":"First panel: a region D to the right of the y-axis between the horizontal lines y = c and y = d. Its left side is the curve x = h₁(y), its right side is the curve x = h₂(y), and horizontal segments close it at the top and the bottom. A horizontal double arrow runs from the left curve to the right curve.","xMin":0,"xMax":7.6,"yMin":0,"yMax":7.3,"unit":36,"grid":false,"tickLabels":false,"yMarks":[{"at":1.6,"label":"c"},{"at":6.05,"label":"d"}],"parametric":[{"x":"(4.4373)+(-2.2235)*t^1+(1.2645)*t^2+(-0.3581)*t^3+(0.047)*t^4+(-0.0022)*t^5","y":"t","from":1.6,"to":6.05},{"x":"(20.0213418)+(-36.8097615)*t^1+(35.1219417)*t^2+(-17.1558617)*t^3+(4.6773604)*t^4+(-0.7195767)*t^5+(0.0584552)*t^6+(-0.0019519)*t^7","y":"t","from":1.6,"to":6.05}],"areas":[{"parametric":{"x":"(20.0213418)+(-36.8097615)*t^1+(35.1219417)*t^2+(-17.1558617)*t^3+(4.6773604)*t^4+(-0.7195767)*t^5+(0.0584552)*t^6+(-0.0019519)*t^7","y":"t","from":1.6,"to":6.05},"inner":{"x":"(4.4373)+(-2.2235)*t^1+(1.2645)*t^2+(-0.3581)*t^3+(0.047)*t^4+(-0.0022)*t^5","y":"t","from":1.6,"to":6.05}}],"segments":[{"from":[0,1.6],"to":[2.935,1.6],"dashed":true},{"from":[0,6.05],"to":[3.1054,6.05],"dashed":true},{"from":[2.6457,4.85],"to":[5.0381,4.85],"arrows":true},{"from":[2.935,1.6],"to":[4.804,1.6]},{"from":[3.1054,6.05],"to":[5.1966,6.05]}],"texts":[{"at":[3.85,3.7],"text":"D","anchor":"middle","italic":true},{"at":[1.35,3.7],"text":"x = h₁(y)","anchor":"middle","italic":true},{"at":[6.1,3.7],"text":"x = h₂(y)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second panel: a region D to the right of the y-axis between the horizontal lines y = c, below the x-axis, and y = d, above it. The curves x = h₁(y) on the left and x = h₂(y) on the right meet at y = c, and a horizontal segment closes the region at y = d. A horizontal double arrow runs from the left curve to the right curve.","xMin":0,"xMax":6.8,"yMin":-2.6,"yMax":5.0,"unit":36,"grid":false,"tickLabels":false,"yMarks":[{"at":-1.4612,"label":"c"},{"at":3.7,"label":"d"}],"parametric":[{"x":"(2.6044)+(-0.2665)*t^1+(0.0701)*t^2+(0.0132)*t^3+(-0.0068)*t^4+(0.0006)*t^5","y":"t","from":-1.4612,"to":3.7},{"x":"(3.8611)+(0.4112)*t^1+(-0.0812)*t^2+(0.0028)*t^3+(-0.0018)*t^4+(0.0004)*t^5","y":"t","from":-1.4612,"to":3.7}],"areas":[{"parametric":{"x":"(3.8611)+(0.4112)*t^1+(-0.0812)*t^2+(0.0028)*t^3+(-0.0018)*t^4+(0.0004)*t^5","y":"t","from":-1.4612,"to":3.7},"inner":{"x":"(2.6044)+(-0.2665)*t^1+(0.0701)*t^2+(0.0132)*t^3+(-0.0068)*t^4+(0.0006)*t^5","y":"t","from":-1.4612,"to":3.7}}],"segments":[{"from":[0,-1.4612],"to":[3.0673,-1.4612],"dashed":true},{"from":[0,3.7],"to":[2.3883,3.7],"dashed":true},{"from":[2.3732,2.4],"to":[4.3911,2.4],"arrows":true},{"from":[2.3883,3.7],"to":[4.3528,3.7]}],"texts":[{"at":[3.3,1.5],"text":"D","anchor":"middle","italic":true},{"at":[1.2,1.5],"text":"x = h₁(y)","anchor":"middle","italic":true},{"at":[5.55,1.5],"text":"x = h₂(y)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*A Type II region lies between two horizontal lines and the graphs of two functions of $y.$*

### Example: Describing a Region as Type I and Also as Type II

Consider the region in the first quadrant between the functions $y=\sqrt{x}$ and $y=x^3,$ shown in the following figure. Describe the region first as Type I and then as Type II.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curves y = √x and y = x³ drawn from the origin, crossing at the point (1, 1). The region between them from x = 0 to x = 1 is shaded and labeled D; y = √x is on top.","xMin":0,"xMax":1.3,"yMin":0,"yMax":1.3,"unit":270,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.2,"xMarks":[{"at":0.1},{"at":0.3},{"at":0.5},{"at":0.7},{"at":0.9},{"at":1.1}],"functions":[{"f":"sqrt(x)","from":0,"to":1.2,"arrows":false}],"cubics":[{"a":1,"b":0,"c":0,"d":0,"from":0,"to":1.0627,"arrows":false}],"areas":[{"top":{"function":{"f":"sqrt(x)"}},"bottom":{"function":{"f":"x^3"}},"from":0,"to":1}],"texts":[{"at":[0.36,0.72],"text":"y = √x","anchor":"middle","italic":true},{"at":[0.92,0.45],"text":"y = x³","anchor":"middle","italic":true},{"at":[0.5,0.42],"text":"D","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*Region $D$ can be described as Type I or as Type II.*

**Solution**

When describing a region as Type I, we need to identify the function that lies above the region and the function that lies below the region. Here, region $D$ is bounded above by $y=\sqrt{x}$ and below by $y=x^3$ in the interval for $x$ in $[0,1].$ Hence, as Type I, $D$ is described as the set $\{(x,y)\mid0\le x\le1,\,x^3\le y\le\sqrt{x}\}.$

However, when describing a region as Type II, we need to identify the function that lies on the left of the region and the function that lies on the right of the region. Here, the region $D$ is bounded on the left by $x=y^2$ and on the right by $x=\sqrt[3]{y}$ in the interval for $y$ in $[0,1].$ Hence, as Type II, $D$ is described as the set $\{(x,y)\mid0\le y\le1,\,y^2\le x\le\sqrt[3]{y}\}.$

{{< fillin
  question="Consider the region in the first quadrant between the functions $y=2x$ and $y=x^2.$ Describe the region as Type I. Enter the inequality for $x,$ in the form $a\le x\le b.$"
  answer="0\le x\le2"
  answerForm="decimal"
  answerDisplay="$0\le x\le2$"
  hint="Graph the functions, and draw vertical and horizontal lines."
>}}

{{< fillin
  question="Consider the region in the first quadrant between the functions $y=2x$ and $y=x^2.$ Describe the region as Type I. Enter the inequality for $y$ in terms of $x,$ in the form $a\le y\le b.$"
  answer="x^{2}\le y\le2x"
  answerForm="no-like-terms"
  answerDisplay="$x^2\le y\le2x$"
  hint="Follow a vertical line through the region from bottom to top."
>}}

{{< fillin
  question="Consider the region in the first quadrant between the functions $y=2x$ and $y=x^2.$ Describe the region as Type II. Enter the inequality for $y,$ in the form $a\le y\le b.$"
  answer="0\le y\le4"
  answerForm="decimal"
  answerDisplay="$0\le y\le4$"
  hint="Find the lowest and the highest points of the region."
>}}

{{< fillin
  question="Consider the region in the first quadrant between the functions $y=2x$ and $y=x^2.$ Describe the region as Type II. Enter the inequality for $x$ in terms of $y,$ in the form $a\le x\le b.$"
  answer="\frac{y}{2}\le x\le\sqrt{y}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{y}{2}\le x\le\sqrt{y}$"
  hint="Follow a horizontal line through the region from left to right, and solve each equation for $x.$"
>}}

## Double Integrals over Nonrectangular Regions

To develop the concept and tools for evaluation of a double integral over a general, nonrectangular region, we need to first understand the region and be able to express it as Type I or Type II or a combination of both. Without understanding the regions, we will not be able to decide the limits of integration in double integrals. As a first step, let us look at the following theorem.

{{< callout type="info" >}}
**Double Integrals over Nonrectangular Regions**

Suppose $g(x,y)$ is the extension to the rectangle $R$ of the integrable function $f(x,y)$ defined on the region $D,$ where $D$ is inside $R.$ A sample region is shown in the first figure of this section. Then $g(x,y)$ is integrable and we define the double integral of $f(x,y)$ over $D$ by

$$\iint_{D}f(x,y)\,dA=\iint_{R}g(x,y)\,dA.$$
{{< /callout >}}

The right-hand side of this equation is what we have seen before, so this theorem is reasonable because $R$ is a rectangle and $\iint_{R}g(x,y)\,dA$ has been discussed in the preceding section. Also, the equality works because the values of $g(x,y)$ are $0$ for any point $(x,y)$ that lies outside $D,$ and hence these points do not add anything to the integral. However, it is important that the rectangle $R$ contains the region $D.$

As a matter of fact, if the region $D$ is bounded by smooth curves on a plane and we are able to describe it as Type I or Type II or a mix of both, then we can use the following theorem and not have to find a rectangle $R$ containing the region.

{{< callout type="info" >}}
**Fubini’s Theorem (Strong Form)**

For a function $f(x,y)$ that is continuous on a region $D$ of Type I, we have

$$\iint_{D}f(x,y)\,dA=\iint_{D}f(x,y)\,dy\,dx=\int_{a}^{b}\left[\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\right]dx.$$

Similarly, for a function $f(x,y)$ that is continuous on a region $D$ of Type II, we have

$$\iint_{D}f(x,y)\,dA=\iint_{D}f(x,y)\,dx\,dy=\int_{c}^{d}\left[\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\right]dy.$$
{{< /callout >}}

The integral in each of these expressions is an iterated integral, similar to those we have seen before. Notice that, in the inner integral in the first expression, we integrate $f(x,y)$ with $x$ being held constant and the limits of integration being $g_1(x)$ and $g_2(x).$ In the inner integral in the second expression, we integrate $f(x,y)$ with $y$ being held constant and the limits of integration are $h_1(y)$ and $h_2(y).$

### Example: Evaluating an Iterated Integral over a Type I Region

Evaluate the integral $\iint_{D}x^2e^{xy}\,dA$ where $D$ is shown in the following figure.

**Solution**

First construct the region $D$ as a Type I region, as the figure shows. Here $D=\{(x,y)\mid0\le x\le2,\,\tfrac12x\le y\le1\}.$ Then we have

$$\iint_{D}x^2e^{xy}\,dA=\int_{x=0}^{x=2}\int_{y=\tfrac12x}^{y=1}x^2e^{xy}\,dy\,dx.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The triangle with vertices (0, 0), (2, 1), and (0, 1), shaded and labeled D. Its top side is on the line y = 1 and its bottom side is on the line y = ½x. A vertical double arrow runs from the bottom side to the top side.","xMin":0,"xMax":2.75,"yMin":0,"yMax":1.75,"unit":105,"grid":false,"tickLabels":false,"polylines":[{"through":[[0,0],[2,1],[0,1],[0,0]]}],"areas":[{"top":1,"bottom":{"line":{"slope":0.5,"intercept":0}},"from":0,"to":2}],"segments":[{"from":[0.55,0.275],"to":[0.55,1],"arrows":true}],"texts":[{"at":[1,1.13],"text":"y = 1","anchor":"middle","italic":true},{"at":[1.42,0.42],"text":"y = \\frac{1}{2}x","anchor":"middle","italic":true},{"at":[0.27,0.72],"text":"D","anchor":"middle","italic":true},{"at":[2.3,1.0],"text":"(2, 1)","anchor":"middle"},{"at":[0.05,-0.17],"text":"(0, 0)","anchor":"start"}]}
{{< /apfigure >}}

*We can express region $D$ as a Type I region and integrate from $y=\tfrac12x$ to $y=1,$ between the lines $x=0$ and $x=2.$*

Therefore, we have

$$
\begin{aligned}&\int_{x=0}^{x=2}\int_{y=\tfrac12x}^{y=1}x^2e^{xy}\,dy\,dx\\[4pt]&=\int_{x=0}^{x=2}\left[\int_{y=\tfrac12x}^{y=1}x^2e^{xy}\,dy\right]dx&&\text{Iterated integral, Type I region.}\\[4pt]&=\int_{x=0}^{x=2}\left[x^2\,\tfrac{e^{xy}}{x}\right]\Big|_{y=\tfrac12x}^{y=1}\,dx&&\text{Integrate with respect to }y,\text{ with}\\&&&u=xy\text{ and }x\text{ held constant.}\\[4pt]&=\int_{x=0}^{x=2}\left[xe^x-xe^{x^2/2}\right]dx&&\text{Integrate with respect to }x\text{ by parts and}\\&&&\text{by }u\text{-substitution, with }u=\tfrac12x^2.\\[4pt]&=\left[xe^x-e^x-e^{\tfrac12x^2}\right]\Big|_{x=0}^{x=2}=2.\end{aligned}
$$

*Source note:* The source’s label for the last integration names $u$-substitution alone. The term $xe^x$ needs integration by parts, so the label here names both.

In this example, we could have looked at the region in another way, such as $D=\{(x,y)\mid0\le y\le1,\,0\le x\le2y\},$ shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The triangle with vertices (0, 0), (2, 1), and (0, 1), shaded and labeled D. Its top side is on the line y = 1 and its slanted side is on the line x = 2y. A horizontal double arrow runs from the y-axis to the slanted side.","xMin":0,"xMax":2.75,"yMin":0,"yMax":1.75,"unit":105,"grid":false,"tickLabels":false,"polylines":[{"through":[[0,0],[2,1],[0,1],[0,0]]}],"areas":[{"top":1,"bottom":{"line":{"slope":0.5,"intercept":0}},"from":0,"to":2}],"segments":[{"from":[0,0.45],"to":[0.9,0.45],"arrows":true}],"texts":[{"at":[1,1.13],"text":"y = 1","anchor":"middle","italic":true},{"at":[1.6,0.42],"text":"x = 2y","anchor":"middle","italic":true},{"at":[0.42,0.72],"text":"D","anchor":"middle","italic":true},{"at":[2.3,1.0],"text":"(2, 1)","anchor":"middle"}]}
{{< /apfigure >}}

This is a Type II region and the integral would then look like

$$\iint_{D}x^2e^{xy}\,dA=\int_{y=0}^{y=1}\int_{x=0}^{x=2y}x^2e^{xy}\,dx\,dy.$$

However, if we integrate first with respect to $x,$ this integral is lengthy to compute because we have to use integration by parts twice.

### Example: Evaluating an Iterated Integral over a Type II Region

Evaluate the integral $\iint_{D}(3x^2+y^2)\,dA$ where $D=\{(x,y)\mid-2\le y\le3,\,y^2-3\le x\le y+3\}.$

**Solution**

Notice that $D$ can be seen as either a Type I or a Type II region, as shown in the following figure. However, in this case describing $D$ as Type I is more complicated than describing it as Type II. Therefore, we use $D$ as a Type II region for the integration.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a), Type I: the shaded region D between the curves y = √(x + 3) above and y = −√(x + 3) below from x = −3 to x = 1, and between y = √(x + 3) and the line y = x − 3 from x = 1 to x = 6. The points (−3, 0), (1, −2), and (6, 3) are marked. One vertical double arrow runs between the two square root curves, and another runs from the line up to the top curve.","xMin":-4.9,"xMax":7.7,"yMin":-3.6,"yMax":5.6,"unit":34,"grid":false,"tickLabels":false,"quadratics":[{"a":1,"b":0,"c":-3,"sideways":true,"from":-2,"to":3.2,"arrows":false}],"segments":[{"from":[0,-3],"to":[7,4]},{"from":[-1,-1.4142],"to":[-1,1.4142],"arrows":true},{"from":[3,0],"to":[3,2.4495],"arrows":true}],"points":[{"at":[-3,0]},{"at":[6,3]},{"at":[1,-2]}],"texts":[{"at":[5.3,3.5],"text":"(6, 3)","anchor":"middle"},{"at":[1.35,-2.15],"text":"(1, −2)","anchor":"start"},{"at":[2.0,2.95],"text":"y = √(x + 3)","anchor":"middle","italic":true},{"at":[-1.9,-2.25],"text":"y = −√(x + 3)","anchor":"middle","italic":true},{"at":[3.5,-0.7],"text":"y = x − 3","anchor":"start","italic":true},{"at":[2.4,5.2],"text":"(a) Type I region: integrate","anchor":"start"},{"at":[2.4,4.55],"text":"first with respect to \\mathit{y}","anchor":"start"},{"at":[-3.15,0.35],"text":"(−3, 0)","anchor":"end"},{"at":[1.2,0.75],"text":"D","anchor":"middle","italic":true}],"areas":[{"parametric":{"x":"t+3","y":"t","from":-2,"to":3},"inner":{"x":"t^2-3","y":"t","from":-2,"to":3}}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b), Type II: the same shaded region D between the curve x = y² − 3 on the left and the line x = y + 3 on the right. The points (−3, 0), (1, −2), and (6, 3) are marked. A horizontal double arrow runs from the curve to the line.","xMin":-4.9,"xMax":7.7,"yMin":-3.6,"yMax":5.6,"unit":34,"grid":false,"tickLabels":false,"quadratics":[{"a":1,"b":0,"c":-3,"sideways":true,"from":-2,"to":3.2,"arrows":false}],"segments":[{"from":[0,-3],"to":[7,4]},{"from":[-2,1],"to":[4,1],"arrows":true}],"points":[{"at":[-3,0]},{"at":[6,3]},{"at":[1,-2]}],"texts":[{"at":[5.3,3.5],"text":"(6, 3)","anchor":"middle"},{"at":[1.35,-2.15],"text":"(1, −2)","anchor":"start"},{"at":[1.9,2.85],"text":"x = y² − 3","anchor":"middle","italic":true},{"at":[3.5,-0.7],"text":"x = y + 3","anchor":"start","italic":true},{"at":[2.4,5.2],"text":"(b) Type II region: integrate","anchor":"start"},{"at":[2.4,4.55],"text":"first with respect to \\mathit{x}","anchor":"start"},{"at":[-3.15,0.35],"text":"(−3, 0)","anchor":"end"},{"at":[0.55,-1.2],"text":"D","anchor":"middle","italic":true}],"areas":[{"parametric":{"x":"t+3","y":"t","from":-2,"to":3},"inner":{"x":"t^2-3","y":"t","from":-2,"to":3}}]}
{{< /apfigure >}}

*The region $D$ in this example can be either (a) Type I or (b) Type II.*

Choosing this order of integration, we have

$$
\begin{aligned}&\iint_{D}(3x^2+y^2)\,dA\\[4pt]&=\int_{y=-2}^{y=3}\int_{x=y^2-3}^{x=y+3}(3x^2+y^2)\,dx\,dy&&\text{Type II iterated integral.}\\[4pt]&=\int_{y=-2}^{y=3}\left(x^3+xy^2\right)\Big|_{y^2-3}^{y+3}\,dy&&\text{Integrate with respect to }x.\\[4pt]&=\int_{y=-2}^{y=3}\big((y+3)^3+(y+3)y^2\\&\qquad\qquad-(y^2-3)^3-(y^2-3)y^2\big)\,dy\\[4pt]&=\int_{-2}^{3}\left(54+27y-12y^2+2y^3+8y^4-y^6\right)dy&&\text{Integrate over }y.\\[4pt]&=\left[54y+\tfrac{27y^2}{2}-4y^3+\tfrac{y^4}{2}+\tfrac{8y^5}{5}-\tfrac{y^7}{7}\right]\Big|_{-2}^{3}\\[4pt]&=\tfrac{2{,}375}{7}.\end{aligned}
$$

{{< fillin
  question="Evaluate the iterated integral $\iint_{D}xy\,dy\,dx$ where $D$ is the region bounded by the curves $y=\cos x$ and $y=\sin x$ in the interval $[-3\pi/4,\pi/4].$ Enter the exact value."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{4}$"
  hint="Express $D$ as a Type I region, and integrate with respect to $y$ first."
>}}

Recall from Double Integrals over Rectangular Regions the properties of double integrals. As we have seen from the examples here, all these properties are also valid for a function defined on a nonrectangular bounded region on a plane. In particular, property iii states:

If $R=S\cup T$ and $S\cap T=\varnothing$ except at their boundaries, then

$$\iint_{R}f(x,y)\,dA=\iint_{S}f(x,y)\,dA+\iint_{T}f(x,y)\,dA.$$

Similarly, we have the following property of double integrals over a nonrectangular bounded region on a plane.

{{< callout type="info" >}}
**Decomposing Regions into Smaller Regions**

Suppose the region $D$ can be expressed as $D=D_1\cup D_2$ where $D_1$ and $D_2$ do not overlap except at their boundaries. Then

$$\iint_{D}f(x,y)\,dA=\iint_{D_1}f(x,y)\,dA+\iint_{D_2}f(x,y)\,dA.$$
{{< /callout >}}

This theorem is particularly useful for nonrectangular regions because it allows us to split a region into a union of regions of Type I and Type II. Then we can compute the double integral on each piece in a convenient way, as in the next example.

### Example: Decomposing Regions

Express the region $D$ shown in the following figure as a union of regions of Type I or Type II, and evaluate the integral

$$\iint_{D}(2x+5y)\,dA.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded region D. Above the x-axis it lies between the curve y = (x + 2)², from (−2, 0) to (0, 4), on the left and the curve x = y − y³/16, from (0, 4) to the origin, on the right. Below the x-axis it lies between the vertical line x = −2 and the same curve x = y − y³/16, from the origin to (0, −4), and the horizontal line y = −4 closes it.","xMin":-4.7,"xMax":4.7,"yMin":-4.6,"yMax":4.7,"unit":40,"grid":false,"tickLabels":false,"quadratics":[{"a":1,"b":4,"c":4,"from":-2,"to":0,"arrows":false}],"parametric":[{"x":"t-t^3/16","y":"t","from":-4,"to":4}],"polylines":[{"through":[[-2,0],[-2,-4],[0,-4]]}],"areas":[{"top":{"quadratic":{"a":1,"b":4,"c":4}},"from":-2,"to":0},{"parametric":{"x":"t-t^3/16","y":"t","from":0,"to":4}},{"parametric":{"x":"t-t^3/16","y":"t","from":-4,"to":0},"inner":{"x":"-2","y":"t","from":-4,"to":0}}],"points":[{"at":[0,4]},{"at":[-2,0]},{"at":[0,-4]}],"texts":[{"at":[0.3,4.2],"text":"(0, 4)","anchor":"start"},{"at":[-2.85,0.4],"text":"(−2, 0)","anchor":"middle"},{"at":[0.2,-3.65],"text":"(0, −4)","anchor":"start"},{"at":[1.75,1.75],"text":"x = y − \\frac{1}{16}y³","anchor":"start","italic":true},{"at":[-2.35,2.1],"text":"y = (x + 2)²","anchor":"middle","italic":true},{"at":[-0.45,0.65],"text":"D","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*This region can be decomposed into a union of three regions of Type I or Type II.*

*Source note:* The source draws the curve $x=y-\tfrac{1}{16}y^3$ too close to the $y$-axis: at $y=\pm2$ its curve is about $1$ unit from the axis. Here it is drawn from its equation, which gives $\tfrac32$ units there, in this figure and the next.

**Solution**

The region $D$ is not easy to decompose into any one type; it is actually a combination of different types. So we can write it as a union of three regions $D_1,$ $D_2,$ and $D_3$ where

$$\begin{aligned}D_1&=\{(x,y)\mid-2\le x\le0,\,0\le y\le(x+2)^2\},\\[4pt]D_2&=\left\{(x,y)\mid0\le y\le4,\,0\le x\le y-\tfrac{1}{16}y^3\right\},\\[4pt]D_3&=\left\{(x,y)\mid-4\le y\le0,\,-2\le x\le y-\tfrac{1}{16}y^3\right\}.\end{aligned}$$

These regions are illustrated more clearly in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same region divided into three parts. D₁, a Type I region, lies left of the y-axis and above the x-axis, with a vertical double arrow. D₂, a Type II region, lies right of the y-axis and above the x-axis, with a horizontal double arrow. D₃, a Type II region, lies below the x-axis, with a horizontal double arrow.","xMin":-4.7,"xMax":4.7,"yMin":-4.6,"yMax":4.7,"unit":40,"grid":false,"tickLabels":false,"quadratics":[{"a":1,"b":4,"c":4,"from":-2,"to":0,"arrows":false}],"parametric":[{"x":"t-t^3/16","y":"t","from":-4,"to":4}],"polylines":[{"through":[[-2,0],[-2,-4],[0,-4]]}],"areas":[{"top":{"quadratic":{"a":1,"b":4,"c":4}},"from":-2,"to":0},{"parametric":{"x":"t-t^3/16","y":"t","from":0,"to":4}},{"parametric":{"x":"t-t^3/16","y":"t","from":-4,"to":0},"inner":{"x":"-2","y":"t","from":-4,"to":0}}],"points":[{"at":[0,4]},{"at":[-2,0]},{"at":[0,-4]}],"segments":[{"from":[-1,0],"to":[-1,1],"arrows":true},{"from":[0,2],"to":[1.5,2],"arrows":true},{"from":[-2,-1],"to":[-0.9375,-1],"arrows":true},{"from":[-1.75,1.7],"to":[-0.5,1.3]},{"from":[2.15,3.3],"to":[0.5,2.7]},{"from":[-2.55,-2.75],"to":[-1.7,-2.5]}],"texts":[{"at":[0.3,4.2],"text":"(0, 4)","anchor":"start"},{"at":[-2.85,0.4],"text":"(−2, 0)","anchor":"middle"},{"at":[0.2,-3.65],"text":"(0, −4)","anchor":"start"},{"at":[1.75,1.75],"text":"x = y − \\frac{1}{16}y³","anchor":"start","italic":true},{"at":[-2.0,3.1],"text":"y = (x + 2)²","anchor":"middle","italic":true},{"at":[-0.45,0.5],"text":"D₁","anchor":"middle","italic":true},{"at":[0.55,1.55],"text":"D₂","anchor":"middle","italic":true},{"at":[-1.62,-3.2],"text":"D₃","anchor":"middle","italic":true},{"at":[-2.6,2.05],"text":"Type I","anchor":"middle"},{"at":[-2.6,1.55],"text":"region","anchor":"middle"},{"at":[3.0,3.65],"text":"Type II","anchor":"middle"},{"at":[3.0,3.15],"text":"region","anchor":"middle"},{"at":[-3.2,-2.7],"text":"Type II","anchor":"middle"},{"at":[-3.2,-3.2],"text":"region","anchor":"middle"}]}
{{< /apfigure >}}

*Breaking the region into three subregions makes it easier to set up the integration.*

Here $D_1$ is Type I and $D_2$ and $D_3$ are both of Type II. Hence,

$$
\begin{aligned}&\iint_{D}(2x+5y)\,dA\\[4pt]&=\iint_{D_1}(2x+5y)\,dA+\iint_{D_2}(2x+5y)\,dA+\iint_{D_3}(2x+5y)\,dA\\[4pt]&=\int_{x=-2}^{x=0}\int_{y=0}^{y=(x+2)^2}(2x+5y)\,dy\,dx\\[4pt]&\quad+\int_{y=0}^{y=4}\int_{x=0}^{x=y-(1/16)y^3}(2x+5y)\,dx\,dy\\[4pt]&\quad+\int_{y=-4}^{y=0}\int_{x=-2}^{x=y-(1/16)y^3}(2x+5y)\,dx\,dy\\[4pt]&=\int_{x=-2}^{x=0}\left[\tfrac12(2+x)^2(20+24x+5x^2)\right]dx\\[4pt]&\quad+\int_{y=0}^{y=4}\left[\tfrac{1}{256}y^6-\tfrac{7}{16}y^4+6y^2\right]dy\\[4pt]&\quad+\int_{y=-4}^{y=0}\left[\tfrac{1}{256}y^6-\tfrac{7}{16}y^4+6y^2+10y-4\right]dy\\[4pt]&=\tfrac{40}{3}+\tfrac{1{,}664}{35}-\tfrac{1{,}696}{35}=\tfrac{1{,}304}{105}.\end{aligned}
$$

*Source note:* The source prints the integrand of the iterated integral over $D_2$ as $2+5y$ at first; it is $2x+5y,$ and the lines after it use that.

Now we could redo this example using a union of two Type II regions, as a question below asks.

{{< fillin
  question="Consider the region bounded by the curves $y=\ln x$ and $y=e^x$ in the interval $[1,2]$ for $x.$ Decompose the region into smaller regions of Type II, one for each of the intervals $0\le y\le\ln2,$ $\ln2\le y\le e,$ and $e\le y\le e^2.$ The middle piece is $1\le x\le2.$ For $0\le y\le\ln2,$ enter the inequality for $x$ in terms of $y,$ in the form $a\le x\le b.$"
  answer="1\le x\le e^{y}"
  answerForm="decimal no-like-terms"
  answerDisplay="$1\le x\le e^y$"
  hint="Sketch the region, and follow a horizontal line through this piece from left to right."
>}}

{{< fillin
  question="Consider the region bounded by the curves $y=\ln x$ and $y=e^x$ in the interval $[1,2]$ for $x.$ Decompose the region into smaller regions of Type II, one for each of the intervals $0\le y\le\ln2,$ $\ln2\le y\le e,$ and $e\le y\le e^2.$ The middle piece is $1\le x\le2.$ For $e\le y\le e^2,$ enter the inequality for $x$ in terms of $y,$ in the form $a\le x\le b.$"
  answer="\ln(y)\le x\le2"
  answerForm="decimal no-like-terms"
  answerDisplay="$\ln y\le x\le2$"
  hint="Sketch the region, and solve the equation of the curve on the left of this piece for $x.$"
>}}

*Source note:* The source asks for all three pieces at once. Here the three intervals for $y$ and the whole middle piece are given, and each question asks for the inequality for $x$ on one of the other two.

{{< multiplechoice
  question="Let $D$ be the region of the preceding example: above the $x$-axis it lies between $y=(x+2)^2$ on the left and $x=y-\tfrac{1}{16}y^3$ on the right, up to $(0,4),$ and below the $x$-axis it lies between $x=-2$ and $x=y-\tfrac{1}{16}y^3,$ down to $y=-4.$ Redo the example using a union of two Type II regions. Which sum of integrals equals $\iint_{D}(2x+5y)\,dA?$"
  answer="$\int_{0}^{4}\int_{-2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx\,dy+\int_{-4}^{0}\int_{-2}^{y-y^3/16}(2x+5y)\,dx\,dy$"
  hint="On the upper piece, solve $y=(x+2)^2$ for $x,$ and choose the root that gives the part of the parabola from $(-2,0)$ to $(0,4).$"
>}}
$\int_{0}^{4}\int_{2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx\,dy+\int_{-4}^{0}\int_{-2}^{y-y^3/16}(2x+5y)\,dx\,dy$
$\int_{0}^{4}\int_{-2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx\,dy+\int_{-4}^{0}\int_{0}^{y-y^3/16}(2x+5y)\,dx\,dy$
$\int_{0}^{4}\int_{2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx\,dy+\int_{-4}^{0}\int_{0}^{y-y^3/16}(2x+5y)\,dx\,dy$
$\int_{0}^{4}\int_{-2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx\,dy+\int_{-4}^{0}\int_{-2}^{y-y^3/16}(2x+5y)\,dx\,dy$
{{< /multiplechoice >}}

## Changing the Order of Integration

As we have already seen when we evaluate an iterated integral, sometimes one order of integration leads to a computation that is significantly simpler than the other order of integration. Sometimes the order of integration does not matter, but it is important to learn to recognize when a change in order will simplify our work.

### Example: Changing the Order of Integration

Reverse the order of integration in the iterated integral $\int_{x=0}^{x=\sqrt2}\int_{y=0}^{y=2-x^2}xe^{x^2}\,dy\,dx.$ Then evaluate the new iterated integral.

**Solution**

The region as presented is of Type I. To reverse the order of integration, we must first express the region as Type II. Refer to the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"First panel, Type I: the region in the first quadrant under the curve y = 2 − x², from (0, 2) to (√2, 0), shaded. A vertical double arrow runs from the x-axis to the curve.","xMin":0,"xMax":2.7,"yMin":0,"yMax":2.75,"unit":95,"grid":false,"tickLabels":false,"quadratics":[{"a":-1,"b":0,"c":2,"from":0,"to":1.4142,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"b":0,"c":2}},"from":0,"to":1.4142}],"segments":[{"from":[0.5,0],"to":[0.5,1.75],"arrows":true}],"texts":[{"at":[0.08,2.14],"text":"(0, 2)","anchor":"start"},{"at":[0.05,-0.17],"text":"(0, 0)","anchor":"start"},{"at":[1.42,-0.17],"text":"(√2, 0)","anchor":"middle"},{"at":[1.0,1.45],"text":"y = 2 − x²","anchor":"start","italic":true},{"at":[1.3,2.5],"text":"Type I","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second panel, Type II: the same region with the curve written as x = √(2 − y). A horizontal double arrow runs from the y-axis to the curve.","xMin":0,"xMax":2.7,"yMin":0,"yMax":2.75,"unit":95,"grid":false,"tickLabels":false,"quadratics":[{"a":-1,"b":0,"c":2,"from":0,"to":1.4142,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"b":0,"c":2}},"from":0,"to":1.4142}],"segments":[{"from":[0,0.75],"to":[1.118,0.75],"arrows":true}],"texts":[{"at":[0.08,2.14],"text":"(0, 2)","anchor":"start"},{"at":[0.05,-0.17],"text":"(0, 0)","anchor":"start"},{"at":[1.42,-0.17],"text":"(√2, 0)","anchor":"middle"},{"at":[1.0,1.45],"text":"x = √(2 − y)","anchor":"start","italic":true},{"at":[1.3,2.5],"text":"Type II","anchor":"middle"}]}
{{< /apfigure >}}

*Converting a region from Type I to Type II.*

We can see from the limits of integration that the region is bounded above by $y=2-x^2$ and below by $y=0,$ where $x$ is in the interval $[0,\sqrt2].$ By reversing the order, we have the region bounded on the left by $x=0$ and on the right by $x=\sqrt{2-y}$ where $y$ is in the interval $[0,2].$ We solved $y=2-x^2$ for $x$ to obtain $x=\sqrt{2-y}.$

Hence

$$
\begin{aligned}&\int_{0}^{\sqrt2}\int_{0}^{2-x^2}xe^{x^2}\,dy\,dx\\[4pt]&=\int_{0}^{2}\int_{0}^{\sqrt{2-y}}xe^{x^2}\,dx\,dy&&\text{Reverse the order of}\\&&&\text{integration, then use}\\&&&\text{substitution.}\\[4pt]&=\int_{0}^{2}\left[\tfrac12e^{x^2}\Big|_{0}^{\sqrt{2-y}}\right]dy=\int_{0}^{2}\tfrac12\left(e^{2-y}-1\right)dy\\[4pt]&=-\tfrac12\left(e^{2-y}+y\right)\Big|_{0}^{2}=\tfrac12(e^2-3).\end{aligned}
$$

### Example: Evaluating an Iterated Integral by Reversing the Order of Integration

Consider the iterated integral $\iint_{R}f(x,y)\,dx\,dy$ where $z=f(x,y)=x-2y$ over a triangular region $R$ that has sides on $x=0,$ $y=0,$ and the line $x+y=1.$ Sketch the region, and then evaluate the iterated integral by

1. integrating first with respect to $y$ and then
2. integrating first with respect to $x.$

**Solution**

A sketch of the region appears in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded triangle R with vertices (0, 0), (1, 0), and (0, 1). Its sides are marked x = 0, y = 0, and, on the slanted side, y = 1 − x and x = 1 − y. A horizontal double arrow runs from the y-axis to the slanted side, and a vertical double arrow runs from the x-axis to the slanted side.","xMin":-0.35,"xMax":1.45,"yMin":-0.25,"yMax":1.4,"unit":190,"grid":false,"tickLabels":false,"polylines":[{"through":[[0,0],[1,0],[0,1],[0,0]]}],"points":[{"at":[0,0]},{"at":[1,0]},{"at":[0,1]}],"segments":[{"from":[0,0.6],"to":[0.4,0.6],"arrows":true},{"from":[0.4,0],"to":[0.4,0.6],"arrows":true}],"texts":[{"at":[-0.18,1],"text":"y = 1","anchor":"middle","italic":true},{"at":[-0.18,0.6],"text":"x = 0","anchor":"middle","italic":true},{"at":[0.36,0.76],"text":"x = 1 − y","anchor":"start","italic":true},{"at":[0.62,0.5],"text":"y = 1 − x","anchor":"start","italic":true},{"at":[0.4,-0.11],"text":"y = 0","anchor":"middle","italic":true},{"at":[1,-0.11],"text":"x = 1","anchor":"middle","italic":true},{"at":[0.2,0.28],"text":"R","anchor":"middle","italic":true}],"areas":[{"top":{"line":{"slope":-1,"intercept":1}},"from":0,"to":1}]}
{{< /apfigure >}}

*A triangular region $R$ for integrating in two ways.*

We can complete this integration in two different ways.

1. One way to look at it is by first integrating $y$ from $y=0$ to $y=1-x$ vertically and then integrating $x$ from $x=0$ to $x=1\text{:}$

   $$
   \begin{aligned}\iint_{R}f(x,y)\,dx\,dy&=\int_{x=0}^{x=1}\int_{y=0}^{y=1-x}(x-2y)\,dy\,dx=\int_{x=0}^{x=1}\left[xy-y^2\right]_{y=0}^{y=1-x}\,dx\\[4pt]&=\int_{x=0}^{x=1}\left[x(1-x)-(1-x)^2\right]dx=\int_{x=0}^{x=1}\left[-1+3x-2x^2\right]dx\\[4pt]&=\left[-x+\tfrac32x^2-\tfrac23x^3\right]_{x=0}^{x=1}=-\tfrac16.\end{aligned}
   $$

2. The other way to do this problem is by first integrating $x$ from $x=0$ to $x=1-y$ horizontally and then integrating $y$ from $y=0$ to $y=1\text{:}$

   $$
   \begin{aligned}\iint_{R}f(x,y)\,dx\,dy&=\int_{y=0}^{y=1}\int_{x=0}^{x=1-y}(x-2y)\,dx\,dy=\int_{y=0}^{y=1}\left[\tfrac12x^2-2xy\right]_{x=0}^{x=1-y}\,dy\\[4pt]&=\int_{y=0}^{y=1}\left[\tfrac12(1-y)^2-2y(1-y)\right]dy=\int_{y=0}^{y=1}\left[\tfrac12-3y+\tfrac52y^2\right]dy\\[4pt]&=\left[\tfrac12y-\tfrac32y^2+\tfrac56y^3\right]_{y=0}^{y=1}=-\tfrac16.\end{aligned}
   $$

{{< fillin
  question="Evaluate the iterated integral $\iint_{D}(x^2+y^2)\,dA$ over the region $D$ in the first quadrant between the functions $y=2x$ and $y=x^2.$ Evaluate the iterated integral by integrating first with respect to $y$ and then integrating first with respect to $x.$ Both orders give one value. Enter the exact value."
  answer="\frac{216}{35}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{216}{35}$"
  hint="Sketch the region and follow the preceding example."
>}}

## Calculating Volumes, Areas, and Average Values

We can use double integrals over general regions to compute volumes, areas, and average values. The methods are the same as those in Double Integrals over Rectangular Regions, but without the restriction to a rectangular region, we can now solve a wider variety of problems.

### Example: Finding the Volume of a Tetrahedron

Find the volume of the solid bounded by the planes $x=0,$ $y=0,$ $z=0,$ and $2x+3y+z=6.$

**Solution**

The solid is a tetrahedron with the base on the $xy$-plane and a height $z=6-2x-3y.$ The base is the region $D$ bounded by the lines $x=0,$ $y=0,$ and $2x+3y=6$ where $z=0,$ as the following figure shows. Note that we can consider the region $D$ as Type I or as Type II, and we can integrate in both ways.

{{< apfigure kind="space" >}}
{"ariaLabel":"First panel: a tetrahedron in a box that runs from the origin to (3, 2, 6). Its corners are the origin and the points (3, 0, 0), (0, 2, 0), and (0, 0, 6). The slanted face is labeled z = 6 − 2x − 3y.","unit":40,"projection":{"x":[-20,1.1],"y":[38,1.45],"z":[90,0.9]},"axes":{"x":{"from":0,"to":3.5,"tickStep":1,"tickAlong":"z"},"y":{"from":0,"to":2.5},"z":{"from":0,"to":6.7,"tickStep":1}},"boxes":[{"from":[0,0,0],"to":[3,2,6],"faint":true,"omit":["*00","0*0","00*"]}],"polygons":[{"points":[[0,0,0],[3,0,0],[0,2,0]],"fill":0.12},{"points":[[0,0,0],[0,2,0],[0,0,6]],"fill":0.12},{"points":[[0,0,0],[3,0,0],[0,0,6]],"fill":0.32},{"points":[[3,0,0],[0,2,0],[0,0,6]],"fill":0.16}],"segments":[{"from":[1,0.95,1.15],"to":[2.2,0.95,7.9],"hidden":"show","width":"thin"}],"texts":[{"at":[2.2,0.95,7.9],"text":"z = 6 − 2x − 3y","dy":-10,"anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second panel: the base of the tetrahedron in the xy-plane, the shaded triangle with vertices (0, 0), (3, 0), and (0, 2). Its slanted side is on the line 2x + 3y = 6.","xMin":0,"xMax":3.3,"yMin":0,"yMax":2.3,"unit":110,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.5,"polylines":[{"through":[[0,2],[3,0]]}],"areas":[{"top":{"line":{"slope":-0.6666666666666666,"intercept":2}},"from":0,"to":3}],"texts":[{"at":[1.75,1.1],"text":"2x + 3y = 6","anchor":"start","italic":true}]}
{{< /apfigure >}}

*A tetrahedron bounded by the three coordinate planes and the plane $z=6-2x-3y,$ with its base bounded by $x=0,$ $y=0,$ and $2x+3y=6.$*

First, consider $D$ as a Type I region, and hence $D=\left\{(x,y)\mid0\le x\le3,\,0\le y\le2-\tfrac23x\right\}.$

Therefore, the volume is

$$
\begin{aligned}V&=\int_{x=0}^{x=3}\int_{y=0}^{y=2-(2x/3)}(6-2x-3y)\,dy\,dx=\int_{x=0}^{x=3}\left[\left(6y-2xy-\tfrac32y^2\right)\Big|_{y=0}^{y=2-(2x/3)}\right]dx\\[4pt]&=\int_{x=0}^{x=3}\left[\tfrac23(x-3)^2\right]dx=6.\end{aligned}
$$

Now consider $D$ as a Type II region, so $D=\left\{(x,y)\mid0\le y\le2,\,0\le x\le3-\tfrac32y\right\}.$ In this calculation, the volume is

$$
\begin{aligned}V&=\int_{y=0}^{y=2}\int_{x=0}^{x=3-(3y/2)}(6-2x-3y)\,dx\,dy=\int_{y=0}^{y=2}\left[\left(6x-x^2-3xy\right)\Big|_{x=0}^{x=3-(3y/2)}\right]dy\\[4pt]&=\int_{y=0}^{y=2}\left[\tfrac94(y-2)^2\right]dy=6.\end{aligned}
$$

Therefore, the volume is 6 cubic units.

{{< fillin
  question="Find the volume of the solid bounded above by $f(x,y)=10-2x+y$ over the region enclosed by the curves $y=0$ and $y=e^x,$ where $x$ is in the interval $[0,1].$ Enter the exact value, in cubic units."
  answer="\frac{e^{2}}{4}+10e-\frac{49}{4}"
  answerForm="exact"
  answerDisplay="$\tfrac{e^2}{4}+10e-\tfrac{49}{4}$ cubic units"
  hint="Sketch the region, and describe it as Type I."
>}}

Finding the area of a rectangular region is easy, but finding the area of a nonrectangular region is not so easy. As we have seen, we can use double integrals to find a rectangular area. As a matter of fact, this comes in very handy for finding the area of a general nonrectangular region, as stated in the next definition.

{{< callout type="info" >}}
**Definition.** The area of a plane-bounded region $D$ is defined as the double integral $\iint_{D}1\,dA.$
{{< /callout >}}

We have already seen how to find areas in terms of single integration. Here we are seeing another way of finding areas by using double integrals, which can be very useful, as we will see in the later sections of this chapter.

### Example: Finding the Area of a Region

Find the area of the region bounded below by the curve $y=x^2$ and above by the line $y=2x$ in the first quadrant, shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line y = 2x, also marked x = y/2, and the curve y = x², also marked x = √y, both drawn from the origin to the point (2, 4). The region D between them is shaded. In it, a vertical double arrow runs from the curve up to the line, and a horizontal double arrow runs from the line across to the curve.","xMin":0,"xMax":2.8,"yMin":0,"yMax":4.5,"xUnit":120,"yUnit":80,"grid":false,"tickLabels":true,"xMarks":[{"at":0.5},{"at":1.5}],"yMarks":[{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5}],"polylines":[{"through":[[0,0],[2,4]]}],"quadratics":[{"a":1,"b":0,"c":0,"from":0,"to":2,"arrows":false}],"points":[{"at":[0,0]},{"at":[2,4]}],"segments":[{"from":[0.9,0.81],"to":[0.9,1.8],"arrows":true},{"from":[0.9,1.8],"to":[1.3416,1.8],"arrows":true}],"texts":[{"at":[1.0,2.9],"text":"y = 2x","anchor":"middle","italic":true},{"at":[0.6,2.3],"text":"x = \\frac{y}{2}","anchor":"middle","italic":true},{"at":[1.45,1.8],"text":"x = √y","anchor":"start","italic":true},{"at":[1.35,1.35],"text":"y = x²","anchor":"start","italic":true},{"at":[1.42,2.4],"text":"D","anchor":"middle","italic":true}],"areas":[{"top":{"line":{"slope":2,"intercept":0}},"bottom":{"quadratic":{"a":1,"b":0,"c":0}},"from":0,"to":2}]}
{{< /apfigure >}}

*The region bounded by $y=x^2$ and $y=2x.$*

*Source note:* The source’s figure numbers its $y$-axis unevenly, with the 1 half as far from the origin as each number is from the next. The axis here is numbered evenly, and the line and the curve are drawn to that scale.

**Solution**

We just have to integrate the constant function $f(x,y)=1$ over the region. Thus, the area $A$ of the bounded region is $\int_{x=0}^{x=2}\int_{y=x^2}^{y=2x}dy\,dx$ or $\int_{y=0}^{y=4}\int_{x=y/2}^{x=\sqrt{y}}dx\,dy\text{:}$

$$
\begin{aligned}A&=\iint_{D}1\,dx\,dy=\int_{x=0}^{x=2}\int_{y=x^2}^{y=2x}1\,dy\,dx=\int_{x=0}^{x=2}\left[y\Big|_{y=x^2}^{y=2x}\right]dx\\[4pt]&=\int_{x=0}^{x=2}(2x-x^2)\,dx=\left(x^2-\tfrac{x^3}{3}\right)\Big|_{0}^{2}=\tfrac43.\end{aligned}
$$

*Source note:* The source prints the upper limit of the outer integral with respect to $y$ as $x=4;$ it is $y=4.$

{{< fillin
  question="Find the area of a region bounded above by the curve $y=x^3$ and below by $y=0$ over the interval $[0,3].$ Enter the exact value, in square units."
  answer="\frac{81}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{81}{4}$ square units"
  hint="Sketch the region."
>}}

We can also use a double integral to find the average value of a function over a general region. The definition is a direct extension of the earlier formula.

{{< callout type="info" >}}
**Definition.** If $f(x,y)$ is integrable over a plane-bounded region $D$ with positive area $A(D),$ then the average value of the function is

$$f_{\text{ave}}=\tfrac{1}{A(D)}\iint_{D}f(x,y)\,dA.$$

Note that the area is $A(D)=\iint_{D}1\,dA.$
{{< /callout >}}

### Example: Finding an Average Value

Find the average value of the function $f(x,y)=7xy^2$ on the region bounded by the line $x=y$ and the curve $x=\sqrt{y},$ shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded region between the line x = y and the curve x = √y, which meet at the origin and at (1, 1). Evenly spaced horizontal dashed segments cross the region from the line to the curve, and one of them is a double arrow.","xMin":-0.2,"xMax":1.15,"yMin":-0.2,"yMax":1.15,"unit":300,"grid":false,"tickLabels":true,"xTickStep":0.25,"yTickStep":0.25,"xMarks":[{"at":-0.125},{"at":0.125},{"at":0.375},{"at":0.625},{"at":0.875}],"yMarks":[{"at":-0.125},{"at":0.125},{"at":0.375},{"at":0.625},{"at":0.875}],"polylines":[{"through":[[0,0],[1,1]]}],"quadratics":[{"a":1,"b":0,"c":0,"from":0,"to":1,"arrows":false}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"bottom":{"quadratic":{"a":1,"b":0,"c":0}},"from":0,"to":1}],"segments":[{"from":[0.0625,0.0625],"to":[0.25,0.0625],"dashed":true},{"from":[0.125,0.125],"to":[0.3536,0.125],"dashed":true},{"from":[0.1875,0.1875],"to":[0.433,0.1875],"dashed":true},{"from":[0.25,0.25],"to":[0.5,0.25],"dashed":true},{"from":[0.3125,0.3125],"to":[0.559,0.3125],"dashed":true},{"from":[0.375,0.375],"to":[0.6124,0.375],"dashed":true},{"from":[0.5,0.5],"to":[0.7071,0.5],"dashed":true},{"from":[0.5625,0.5625],"to":[0.75,0.5625],"dashed":true},{"from":[0.625,0.625],"to":[0.7906,0.625],"dashed":true},{"from":[0.6875,0.6875],"to":[0.8292,0.6875],"dashed":true},{"from":[0.75,0.75],"to":[0.866,0.75],"dashed":true},{"from":[0.8125,0.8125],"to":[0.9014,0.8125],"dashed":true},{"from":[0.875,0.875],"to":[0.9354,0.875],"dashed":true},{"from":[0.9375,0.9375],"to":[0.9682,0.9375],"dashed":true},{"from":[0.4375,0.4375],"to":[0.6614,0.4375],"arrows":true}],"texts":[{"at":[1.0,1.06],"text":"(1, 1)","anchor":"middle"},{"at":[0.38,0.56],"text":"x = y","anchor":"middle","italic":true},{"at":[0.72,0.28],"text":"x = √y","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*The region bounded by $x=y$ and $x=\sqrt{y}.$*

**Solution**

First find the area $A(D)$ where the region $D$ is given by the figure. We have

$$
\begin{aligned}A(D)&=\iint_{D}1\,dA=\int_{y=0}^{y=1}\int_{x=y}^{x=\sqrt{y}}1\,dx\,dy=\int_{y=0}^{y=1}\left[x\Big|_{x=y}^{x=\sqrt{y}}\right]dy\\[4pt]&=\int_{y=0}^{y=1}\left(\sqrt{y}-y\right)dy=\left(\tfrac23y^{3/2}-\tfrac{y^2}{2}\right)\Big|_{0}^{1}=\tfrac16.\end{aligned}
$$

Then the average value of the given function over this region is

$$
\begin{aligned}f_{\text{ave}}&=\tfrac{1}{A(D)}\iint_{D}f(x,y)\,dA=\tfrac{1}{A(D)}\int_{y=0}^{y=1}\int_{x=y}^{x=\sqrt{y}}7xy^2\,dx\,dy\\[4pt]&=\tfrac{1}{1/6}\int_{y=0}^{y=1}\left[\tfrac72x^2y^2\Big|_{x=y}^{x=\sqrt{y}}\right]dy\\[4pt]&=6\int_{y=0}^{y=1}\left[\tfrac72y^2(y-y^2)\right]dy=6\int_{y=0}^{y=1}\left[\tfrac72(y^3-y^4)\right]dy\\[4pt]&=\tfrac{42}{2}\left(\tfrac{y^4}{4}-\tfrac{y^5}{5}\right)\Big|_{0}^{1}=\tfrac{42}{40}=\tfrac{21}{20}.\end{aligned}
$$

{{< fillin
  question="Find the average value of the function $f(x,y)=xy$ over the triangle with vertices $(0,0),$ $(1,0),$ and $(1,3).$"
  answer="\frac{3}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac34$"
  hint="Express the line joining $(0,0)$ and $(1,3)$ as a function $y=g(x).$"
>}}

## Improper Double Integrals

An **improper double integral** is an integral $\iint_{D}f\,dA$ where either $D$ is an unbounded region or $f$ is an unbounded function. For example, $D=\{(x,y)\mid|x-y|\ge2\}$ is an unbounded region, and the function $f(x,y)=1/(1-x^2-2y^2)$ over the ellipse $x^2+2y^2\le1$ is an unbounded function. Hence, both of the following integrals are improper integrals:

1. $\iint_{D}xy\,dA$ where $D=\{(x,y)\mid|x-y|\ge2\};$
2. $\iint_{D}\tfrac{1}{1-x^2-2y^2}\,dA$ where $D=\{(x,y)\mid x^2+2y^2\le1\}.$

In this section we would like to deal with improper integrals of functions over rectangles or simple regions such that $f$ has only finitely many discontinuities inside the region or is discontinuous on its boundary. Not all such improper integrals can be evaluated; however, a form of Fubini’s theorem does apply for some types of improper integrals.

{{< callout type="info" >}}
**Fubini’s Theorem for Improper Integrals**

If $D$ is a bounded rectangle or simple region in the plane defined by $\{(x,y):a\le x\le b,\,g(x)\le y\le h(x)\}$ and also by $\{(x,y):c\le y\le d,\,j(y)\le x\le k(y)\}$ and $f$ is a nonnegative function on $D$ that is continuous except at finitely many points of $D$ or on the boundary of $D,$ then

$$\iint_{D}f\,dA=\int_{x=a}^{x=b}\int_{y=g(x)}^{y=h(x)}f(x,y)\,dy\,dx=\int_{y=c}^{y=d}\int_{x=j(y)}^{x=k(y)}f(x,y)\,dx\,dy.$$
{{< /callout >}}

It is very important to note that we required that the function be nonnegative on $D$ for the theorem to work. We consider only cases where the function has finitely many discontinuities inside $D$ or is discontinuous on the boundary of $D.$

*Source note:* The source allows only finitely many discontinuities in the interior of $D.$ That leaves out the example and the question that follow, where the function is discontinuous on the boundary: at the corner $(0,0)$ in the one, and along an arc in the other.

### Example: Evaluating a Double Improper Integral over a Bounded Region

Consider the function $f(x,y)=\tfrac{e^y}{y}$ over the region $D=\{(x,y):0\le x\le1,\,x\le y\le\sqrt{x}\}.$

Notice that the function is nonnegative and continuous at all points on $D$ except $(0,0).$ Use Fubini’s theorem to evaluate the improper integral.

**Solution**

First we plot the region $D,$ as in the following figure; then we express it in another way.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = √x and the line y = x, both drawn from the origin to the point (1, 1). The curve is above the line between those points, and the region D between them is shaded.","xMin":-0.17,"xMax":1.15,"yMin":-0.17,"yMax":1.15,"unit":300,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.2,"xMarks":[{"at":-0.1},{"at":0.1},{"at":0.3},{"at":0.5},{"at":0.7},{"at":0.9}],"yMarks":[{"at":-0.1},{"at":0.1},{"at":0.3},{"at":0.5},{"at":0.7},{"at":0.9}],"functions":[{"f":"sqrt(x)","from":0,"to":1,"arrows":false}],"polylines":[{"through":[[0,0],[1,1]]}],"texts":[{"at":[0.3,0.67],"text":"y = √x","anchor":"middle","italic":true},{"at":[0.6,0.46],"text":"y = x","anchor":"middle","italic":true},{"at":[0.33,0.43],"text":"D","anchor":"middle","italic":true}],"areas":[{"top":{"function":{"f":"sqrt(x)"}},"bottom":{"line":{"slope":1,"intercept":0}},"from":0,"to":1}]}
{{< /apfigure >}}

*The function $f$ is continuous at all points of the region $D$ except $(0,0).$*

The other way to express the same region $D$ is

$$D=\{(x,y):0\le y\le1,\,y^2\le x\le y\}.$$

Thus we can use Fubini’s theorem for improper integrals and evaluate the integral as

$$\int_{y=0}^{y=1}\int_{x=y^2}^{x=y}\tfrac{e^y}{y}\,dx\,dy.$$

Therefore, we have

$$
\begin{aligned}\int_{y=0}^{y=1}\int_{x=y^2}^{x=y}\tfrac{e^y}{y}\,dx\,dy&=\int_{y=0}^{y=1}\tfrac{e^y}{y}x\Big|_{x=y^2}^{x=y}\,dy=\int_{y=0}^{y=1}\tfrac{e^y}{y}(y-y^2)\,dy\\[4pt]&=\int_{0}^{1}\left(e^y-ye^y\right)dy=e-2.\end{aligned}
$$

As mentioned before, we also have an improper integral if the region of integration is unbounded. Suppose now that the function $f$ is continuous in an unbounded rectangle $R.$

{{< callout type="info" >}}
**Improper Integrals on an Unbounded Region**

If $R$ is an unbounded rectangle such as $R=\{(x,y):a\le x<\infty,\,c\le y<\infty\},$ then when the limit exists, we have

$$\begin{aligned}\iint_{R}f(x,y)\,dA&=\lim_{(b,d)\to(\infty,\infty)}\int_{a}^{b}\left(\int_{c}^{d}f(x,y)\,dy\right)dx\\[10pt]&=\lim_{(b,d)\to(\infty,\infty)}\int_{c}^{d}\left(\int_{a}^{b}f(x,y)\,dx\right)dy.\end{aligned}$$
{{< /callout >}}

The following example shows how this theorem can be used in certain cases of improper integrals.

### Example: Evaluating a Double Improper Integral over an Unbounded Region

Evaluate the integral $\iint_{R}xye^{-x^2-y^2}\,dA$ where $R$ is the first quadrant of the plane.

**Solution**

The region $R$ is the first quadrant of the plane, which is unbounded. So

$$
\begin{aligned}&\iint_{R}xye^{-x^2-y^2}\,dA\\[4pt]&=\lim_{(b,d)\to(\infty,\infty)}\int_{x=0}^{x=b}\left(\int_{y=0}^{y=d}xye^{-x^2-y^2}\,dy\right)dx\\[4pt]&=\lim_{(b,d)\to(\infty,\infty)}\int_{y=0}^{y=d}\left(\int_{x=0}^{x=b}xye^{-x^2-y^2}\,dx\right)dy\\[4pt]&=\lim_{(b,d)\to(\infty,\infty)}\tfrac14\left(1-e^{-b^2}\right)\left(1-e^{-d^2}\right)=\tfrac14.\end{aligned}
$$

Thus, $\iint_{R}xye^{-x^2-y^2}\,dA$ is convergent and the value is $\tfrac14.$

{{< fillin
  question="Evaluate the improper integral $\iint_{D}\tfrac{y}{\sqrt{1-x^2-y^2}}\,dA$ where $D=\{(x,y)\mid x\ge0,\,y\ge0,\,x^2+y^2\le1\}.$ Enter the exact value."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{4}$"
  hint="Notice that the integrand is nonnegative on $D$ and discontinuous on $x^2+y^2=1.$ Express the region $D$ as $D=\{(x,y):0\le x\le1,\,0\le y\le\sqrt{1-x^2}\}$ and integrate using the method of substitution."
>}}

In some situations in probability theory, we can gain insight into a problem when we are able to use double integrals over general regions. Before we go over an example with a double integral, we need to set a few definitions and become familiar with some important properties.

{{< callout type="info" >}}
**Definition.** Consider a pair of continuous random variables $X$ and $Y.$ The **joint density function** $f$ of $X$ and $Y$ satisfies the probability that $(X,Y)$ lies in a certain region $D\text{:}$

$$P((X,Y)\in D)=\iint_{D}f(x,y)\,dA.$$

Since the probabilities can never be negative and must lie between $0$ and $1,$ the joint density function satisfies the following inequality and equation:

$$f(x,y)\ge0\quad\text{and}\quad\iint_{\mathbb{R}^2}f(x,y)\,dA=1.$$
{{< /callout >}}

*Source note:* The source’s examples of continuous random variables, the birthdays of two people and the number of sunny and rainy days in a month, are left out of this definition: a birthday and a number of days are both counted in whole days, so they are discrete, not continuous. The waiting times in the next example are continuous.

{{< callout type="info" >}}
**Definition.** The variables $X$ and $Y$ are said to be **independent random variables** if their joint density function is the product of their individual density functions:

$$f(x,y)=f_1(x)f_2(y).$$
{{< /callout >}}

### Example: Application to Probability

At Sydney’s Restaurant, customers must wait an average of 15 minutes for a table. From the time they are seated until they have finished their meal requires an additional 40 minutes, on average. What is the probability that a customer spends less than an hour and a half at the diner, assuming that waiting for a table and completing the meal are independent events?

**Solution**

Waiting times are mathematically modeled by exponential density functions, with $m$ being the average waiting time, as

$$f(t)=\begin{cases}0&\text{if }t<0,\\[4pt]\tfrac1me^{-t/m}&\text{if }t\ge0.\end{cases}$$

If $X$ and $Y$ are random variables for ‘waiting for a table’ and ‘completing the meal,’ then the probability density functions are, respectively,

$$f_1(x)=\begin{cases}0&\text{if }x<0,\\[4pt]\tfrac{1}{15}e^{-x/15}&\text{if }x\ge0\end{cases}\quad\text{and}\quad f_2(y)=\begin{cases}0&\text{if }y<0,\\[4pt]\tfrac{1}{40}e^{-y/40}&\text{if }y\ge0.\end{cases}$$

Clearly, the events are independent and hence the joint density function is the product of the individual functions

$$f(x,y)=f_1(x)f_2(y)=\begin{cases}0&\text{if }x<0\text{ or }y<0,\\[4pt]\tfrac{1}{600}e^{-x/15}e^{-y/40}&\text{if }x,y\ge0.\end{cases}$$

*Source note:* The source prints the second exponential in this product as $e^{-y/60};$ it is $e^{-y/40},$ as in $f_2(y)$ and in the integrals that follow.

We want to find the probability that the combined time $X+Y$ is less than 90 minutes. In terms of geometry, it means that the region $D$ is in the first quadrant bounded by the line $x+y=90,$ shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line x + y = 90 in the first quadrant, from the point (0, 90) on the y-axis to the point (90, 0) on the x-axis. The triangle D between the line and the two axes is shaded.","xMin":-17,"xMax":110,"yMin":-17,"yMax":110,"unit":3.1,"grid":false,"tickLabels":true,"xTickStep":20,"yTickStep":20,"xMarks":[{"at":-10.0},{"at":10.0},{"at":30.0},{"at":50.0},{"at":70.0},{"at":90.0}],"yMarks":[{"at":-10.0},{"at":10.0},{"at":30.0},{"at":50.0},{"at":70.0},{"at":90.0}],"polylines":[{"through":[[0,90],[90,0]]}],"texts":[{"at":[49,45],"text":"x + y = 90","anchor":"start","italic":true},{"at":[28,28],"text":"D","anchor":"middle","italic":true}],"areas":[{"top":{"line":{"slope":-1,"intercept":90}},"from":0,"to":90}]}
{{< /apfigure >}}

*The region of integration for a joint probability density function.*

Hence, the probability that $(X,Y)$ is in the region $D$ is

$$P(X+Y\le90)=P((X,Y)\in D)=\iint_{D}f(x,y)\,dA=\iint_{D}\tfrac{1}{600}e^{-x/15}e^{-y/40}\,dA.$$

Since $x+y=90$ is the same as $y=90-x,$ we have a region of Type I, so

$$
\begin{aligned}D&=\{(x,y)\mid0\le x\le90,\,0\le y\le90-x\},\\[4pt]P(X+Y\le90)&=\tfrac{1}{600}\int_{x=0}^{x=90}\int_{y=0}^{y=90-x}e^{-x/15}e^{-y/40}\,dy\,dx\\[4pt]&=\tfrac{1}{600}\int_{x=0}^{x=90}\int_{y=0}^{y=90-x}e^{-(x/15+y/40)}\,dy\,dx\approx0.8328.\end{aligned}
$$

Thus, there is an $83.28\%$ chance that a customer spends less than an hour and a half at the restaurant.

Another important application in probability that can involve improper double integrals is the calculation of expected values. First we define this concept and then show an example of a calculation.

{{< callout type="info" >}}
**Definition.** In probability theory, we denote the **expected values** $E(X)$ and $E(Y),$ respectively, as the average outcomes of the events. The expected values $E(X)$ and $E(Y)$ are given by

$$E(X)=\iint_{S}xf(x,y)\,dA\quad\text{and}\quad E(Y)=\iint_{S}yf(x,y)\,dA,$$

where $S$ is the sample space of the random variables $X$ and $Y.$
{{< /callout >}}

*Source note:* The source calls the expected values “the most likely outcomes.” These integrals give averages, which need not be the most likely values: the density $\tfrac{1}{15}e^{-x/15}$ of the example above is largest at $x=0,$ not at its average.

### Example: Finding Expected Value

Find the expected time for the events ‘waiting for a table’ and ‘completing the meal’ in the preceding example.

**Solution**

Using the first quadrant of the rectangular coordinate plane as the sample space, we have improper integrals for $E(X)$ and $E(Y).$ The expected time for a table is

$$
\begin{aligned}E(X)&=\iint_{S}x\,\tfrac{1}{600}e^{-x/15}e^{-y/40}\,dA=\tfrac{1}{600}\int_{x=0}^{x=\infty}\int_{y=0}^{y=\infty}xe^{-x/15}e^{-y/40}\,dy\,dx\\[4pt]&=\tfrac{1}{600}\lim_{(a,b)\to(\infty,\infty)}\int_{x=0}^{x=a}\int_{y=0}^{y=b}xe^{-x/15}e^{-y/40}\,dy\,dx\\[4pt]&=\tfrac{1}{600}\left(\lim_{a\to\infty}\int_{x=0}^{x=a}xe^{-x/15}\,dx\right)\left(\lim_{b\to\infty}\int_{y=0}^{y=b}e^{-y/40}\,dy\right)\\[4pt]&=\tfrac{1}{600}\left(\lim_{a\to\infty}\left(-15e^{-x/15}(x+15)\right)\Big|_{x=0}^{x=a}\right)\left(\lim_{b\to\infty}\left(-40e^{-y/40}\right)\Big|_{y=0}^{y=b}\right)\\[4pt]&=\tfrac{1}{600}\left(\lim_{a\to\infty}\left(-15e^{-a/15}(a+15)+225\right)\right)\left(\lim_{b\to\infty}\left(-40e^{-b/40}+40\right)\right)\\[4pt]&=\tfrac{1}{600}(225)(40)\\[4pt]&=15.\end{aligned}
$$

*Source note:* The source writes $dA$ and then $dx\,dy$ in the iterated integrals of the first two lines, where the limits call for $dy\,dx,$ and it leaves $(x+15)$ in the fifth line, where substituting $x=a$ gives $(a+15).$

A similar calculation shows that $E(Y)=40.$ This means that the expected values of the two random events are the average waiting time and the average dining time, respectively.

{{< fillin
  question="The joint density function for two random variables $X$ and $Y$ is given by $f(x,y)=\begin{cases}\tfrac{1}{16{,}250}(x^2+y^2)&\text{if }0\le x\le15,\,0\le y\le10\\0&\text{otherwise.}\end{cases}$ Find the probability that $X$ is at most $10$ and $Y$ is at least $5.$ Enter the exact value."
  answer="\frac{11}{39}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{11}{39}$"
  hint="Compute the probability $P(X\le10,Y\ge5)=\int_{x=0}^{x=10}\int_{y=5}^{y=10}\tfrac{1}{16{,}250}(x^2+y^2)\,dy\,dx.$"
>}}

*Source note:* The source’s hint prints $\tfrac{1}{6{,}000}$ for $\tfrac{1}{16{,}250}$ and starts the outer integral at $-\infty;$ the density is $0$ for $x<0,$ so the integral starts at $x=0.$

## Key concepts

- A general bounded region $D$ on the plane is a region that can be enclosed inside a rectangular region. We can use this idea to define a double integral over a general bounded region.
- To evaluate an iterated integral of a function over a general nonrectangular region, we sketch the region and express it as a Type I or as a Type II region or as a union of several Type I or Type II regions that overlap only on their boundaries.
- We can use double integrals to find volumes, areas, and average values of a function over general regions, similarly to calculations over rectangular regions.
- We can use Fubini’s theorem for improper integrals to evaluate some types of improper integrals.

## Key equations

| | |
| :--- | :--- |
| **Iterated integral over a Type I region** | $\iint_{D}f(x,y)\,dA=\iint_{D}f(x,y)\,dy\,dx=\int_{a}^{b}\left[\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\right]dx$ |
| **Iterated integral over a Type II region** | $\iint_{D}f(x,y)\,dA=\iint_{D}f(x,y)\,dx\,dy=\int_{c}^{d}\left[\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\right]dy$ |

## Key terms

- **improper double integral** — a double integral over an unbounded region or of an unbounded function
- **Type I** — a region $D$ in the $xy$-plane is Type I if it lies between two vertical lines and the graphs of two continuous functions $g_1(x)$ and $g_2(x)$
- **Type II** — a region $D$ in the $xy$-plane is Type II if it lies between two horizontal lines and the graphs of two continuous functions $h_1(y)$ and $h_2(y)$

## Practice

### Recognize when a function of two variables is integrable over a general region

The figure for the first question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded region between the horizontal line y = 0 above and the curve y = −1 + x² below, from x = −1 to x = 1. The curve’s lowest point is (0, −1).","xMin":-1.35,"xMax":1.35,"yMin":-1.15,"yMax":0.32,"xUnit":120,"yUnit":230,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.2,"yBareTicks":[0.2],"quadratics":[{"a":1,"b":0,"c":-1,"from":-1.05,"to":1.05,"arrows":false}],"segments":[{"from":[-1,0],"to":[1,0]}],"areas":[{"top":0,"bottom":{"quadratic":{"a":1,"b":0,"c":-1}},"from":-1,"to":1}],"texts":[{"at":[-0.5,0.1],"text":"y = 0","anchor":"middle","italic":true},{"at":[0.95,0.2],"text":"y = −1 + x²","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Specify whether the region is of Type I or Type II: the region $D$ bounded by $y=0$ and $y=x^2-1,$ as given in the preceding figure."
  answer="both Type I and Type II"
  hint="Test the region with vertical lines and with horizontal lines. For each type, every line that crosses the region has to meet it in one piece."
>}}
Type I only
Type II only
both Type I and Type II
neither
{{< /multiplechoice >}}

{{< multiplechoice
  question="Specify whether the region is of Type I or Type II: the region $D$ between $y=0$ and $y=2+\cos x$ for $0\le x\le2\pi.$"
  answer="Type I only"
  hint="Sketch the region. Then test it with vertical lines and with horizontal lines at several heights."
>}}
Type I only
Type II only
both Type I and Type II
neither
{{< /multiplechoice >}}

### Evaluate a double integral by computing an iterated integral over a region bounded by two vertical lines and two functions of $x,$ or two horizontal lines and two functions of $y$

{{< fillin
  question="Evaluate the double integral $\iint_{D}f(x,y)\,dA$ over the region $D,$ where $f(x,y)=1$ and $D=\{(x,y)\mid0\le x\le\tfrac{\pi}{2},\,\sin x\le y\le1+\sin x\}.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="The region is given as Type I, so integrate with respect to $y$ first."
>}}

{{< fillin
  question="Evaluate the double integral $\iint_{D}f(x,y)\,dA$ over the region $D,$ where $f(x,y)=xy$ and $D=\{(x,y)\mid-1\le y\le1,\,y^2-1\le x\le\sqrt{1-y^2}\}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="The region is given as Type II, so integrate with respect to $x$ first. Then look at the symmetry of the integrand in $y.$"
>}}

{{< fillin
  question="Evaluate the double integral $\iint_{D}f(x,y)\,dA$ over the region $D,$ where $f(x,y)=-x+1$ and $D$ is the triangular region with vertices $(0,0),$ $(0,2),$ and $(2,2).$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac23$"
  hint="Sketch the triangle, and write the equation of its slanted side to find the limits of the inner integral."
>}}

{{< fillin
  question="Evaluate the iterated integral $\int_{0}^{1}\int_{2\sqrt{x}}^{2\sqrt{x}+1}(xy+1)\,dy\,dx.$"
  answer="\frac{41}{20}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{41}{20}$"
  hint="Hold $x$ constant in the inner integral, substitute both limits, and simplify before you integrate with respect to $x.$"
>}}

{{< fillin
  question="Evaluate the iterated integral $\int_{1}^{2}\int_{-u^2-1}^{-u}(8uv)\,dv\,du.$"
  answer="-63"
  answerForm="decimal"
  answerDisplay="$-63$"
  hint="Hold $u$ constant and integrate with respect to $v.$ Square each limit with care for its sign."
>}}

{{< fillin
  question="Evaluate the iterated integral $\int_{0}^{1/2}\int_{-\sqrt{1-4y^2}}^{\sqrt{1-4y^2}}4\,dx\,dy.$ Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="After the inner integral, use a trigonometric substitution or compare what is left with the area of a familiar shape."
>}}

{{< fillin
  question="Let $D$ be the region bounded by $y=1,$ $y=x,$ $y=\ln x,$ and the $x$-axis. Dividing $D$ into two regions of Type I gives $\iint_{D}y\,dA=\int_{0}^{1}\int_{0}^{x}y\,dy\,dx+\int_{1}^{e}\int_{\ln x}^{1}y\,dy\,dx.$ Evaluate the integral $\iint_{D}y\,dA.$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac23$"
  hint="Evaluate the two integrals and add. The second one needs integration by parts; describing $D$ as one Type II region avoids most of it."
>}}

{{< fillin
  question="Let $D=\{(x,y)\mid y\ge x^2,\,y\ge-x,\,y\le x+2\}$ be the region bounded by $y=x^2,$ $y=x+2,$ and $y=-x.$ Dividing $D$ into two regions of Type II gives $\iint_{D}x\,dA=\int_{0}^{1}\int_{-y}^{\sqrt{y}}x\,dx\,dy+\int_{1}^{4}\int_{y-2}^{\sqrt{y}}x\,dx\,dy.$ Evaluate the integral $\iint_{D}x\,dA.$ Enter the exact value."
  answer="\frac{7}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac73$"
  hint="Integrate each piece with respect to $x$ first, and then add the two results."
>}}

### Simplify the calculation of an iterated integral by changing the order of integration

{{< fillin
  question="Change the order of integration and evaluate the integral $\int_{0}^{1}\int_{x-1}^{1-x}x\,dy\,dx.$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac13$"
  hint="Sketch the region. With $dx$ inside, the right boundary changes at one height, so split the region there."
>}}

{{< fillin
  question="Change the order of integration and evaluate the integral $\int_{-1}^{1}\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}y\,dx\,dy.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Sketch the region, and write its lower and upper boundaries as functions of $x.$"
>}}

The figure for the next question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curves y⁴ = 1 + x, which opens to the right, and y⁴ = 1 − x, which opens to the left. They cross at (0, 1) and (0, −1), and the region between them is shaded.","xMin":-5,"xMax":5,"yMin":-1.8,"yMax":1.8,"xUnit":36,"yUnit":100,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":0.5,"parametric":[{"x":"t^4-1","y":"t","from":-1.4953,"to":1.4953},{"x":"1-t^4","y":"t","from":-1.4953,"to":1.4953}],"areas":[{"parametric":{"x":"1-t^4","y":"t","from":-1,"to":1},"inner":{"x":"t^4-1","y":"t","from":-1,"to":1}}],"texts":[{"at":[1.5,1.0],"text":"y⁴ = 1 + x","anchor":"start","italic":true},{"at":[-1.5,1.0],"text":"y⁴ = 1 − x","anchor":"end","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="The region $D$ between the curves $y^4=1-x$ and $y^4=1+x$ is given in the preceding figure. Evaluate the double integral $\iint_{D}(x^2-y^2)\,dA$ by using the easier order of integration. Enter the exact value."
  answer="\frac{464}{4095}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{464}{4{,}095}$"
  hint="Decide which variable is easier to solve for in the two equations, and integrate with respect to that variable first."
>}}

### Use double integrals to calculate the volume of a region between two surfaces or the area of a plane region

The figure for the next question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded region between the curve y = x³ below and the curve y = 1 + x³ above, from the y-axis to the vertical segment at x = 1.","xMin":-0.35,"xMax":1.35,"yMin":-0.4,"yMax":2.25,"xUnit":200,"yUnit":150,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.5,"yMarks":[{"at":-0.25},{"at":0.25},{"at":0.75},{"at":1.25},{"at":1.75}],"cubics":[{"a":1,"b":0,"c":0,"d":0,"from":0,"to":1,"arrows":false},{"a":1,"b":0,"c":0,"d":1,"from":0,"to":1,"arrows":false}],"areas":[{"top":{"cubic":{"a":1,"b":0,"c":0,"d":1}},"bottom":{"cubic":{"a":1,"b":0,"c":0,"d":0}},"from":0,"to":1}],"segments":[{"from":[1,1],"to":[1,2]}],"texts":[{"at":[0.4,1.4],"text":"y = 1 + x³","anchor":"middle","italic":true},{"at":[0.88,0.35],"text":"y = x³","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find the average value of the function $f(x,y)=3xy$ on the region $D$ bounded by $y=x^3,$ $y=x^3+1,$ $x=0,$ and $x=1,$ graphed in the preceding figure."
  answer="\frac{27}{20}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{27}{20}$"
  hint="Find the area of $D$ first, then divide the double integral of $f$ over $D$ by it."
>}}

The figure for the next question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded region between the curve x = −1 + y² on the left and the curve x = √(1 − y²), a half circle, on the right. The two curves meet at (0, 1) and (0, −1), and the curve x = −1 + y² continues to the right past those points.","xMin":-1.45,"xMax":1.45,"yMin":-1.65,"yMax":1.65,"unit":125,"grid":false,"tickLabels":true,"tickStep":0.5,"xMarks":[{"at":-1.25},{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75},{"at":1.25}],"yMarks":[{"at":-1.25},{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75},{"at":1.25}],"quadratics":[{"a":1,"b":0,"c":-1,"sideways":true,"from":-1.5,"to":1.5,"arrows":false}],"parametric":[{"r":"1","from":"-pi/2","to":"pi/2"}],"areas":[{"parametric":{"r":"1","from":"-pi/2","to":"pi/2"}},{"parametric":{"x":"t^2-1","y":"t","from":-1,"to":1}}],"texts":[{"at":[0.62,1.47],"text":"x = −1 + y²","anchor":"middle","italic":true},{"at":[1.05,-0.95],"text":"x = √(1 − y²)","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find the volume of the solid under the graph of the function $f(x,y)=xy+1$ and above the region $D$ bounded by $x=y^2-1$ and $x=\sqrt{1-y^2},$ shown in the preceding figure. Enter the exact value."
  answer="\frac{1}{6}(8+3\pi)"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac16(8+3\pi)$"
  hint="Describe $D$ as a Type II region. Symmetry in $y$ takes care of one of the two terms of $f.$"
>}}

The figure for the next question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded triangle with its base on the x-axis from (−10, 0) to (10, 0) and its top corner at (0, 10). Its sides are on the lines x = −10 + y on the left, x = 10 − y on the right, and y = 0; the two slanted lines continue past the corners.","xMin":-14,"xMax":14,"yMin":-2.8,"yMax":13,"xUnit":12,"yUnit":27,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":2,"yMarks":[{"at":-1.0},{"at":1.0},{"at":3.0},{"at":5.0},{"at":7.0},{"at":9.0},{"at":11.0}],"xMarks":[{"at":-12.5},{"at":-7.5},{"at":-2.5},{"at":2.5},{"at":7.5},{"at":12.5}],"segments":[{"from":[-12,-2],"to":[2,12]},{"from":[12,-2],"to":[-2,12]}],"areas":[{"top":{"line":{"slope":1,"intercept":10}},"from":-10,"to":0},{"top":{"line":{"slope":-1,"intercept":10}},"from":0,"to":10}],"texts":[{"at":[-9.2,6],"text":"x = −10 + y","anchor":"middle","italic":true},{"at":[8.6,6],"text":"x = 10 − y","anchor":"middle","italic":true},{"at":[-6,0.9],"text":"y = 0","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find the signed volume of the solid under the graph of the function $f(x,y)=x+y$ and above the region $D$ bounded by $y=0,$ $x=-10+y,$ and $x=10-y,$ shown in the preceding figure. Enter the exact value."
  answer="\frac{1000}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1{,}000}{3}$"
  hint="Integrate with respect to $x$ first, so that one iterated integral covers the whole triangle."
>}}

The figure for the next question:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curves y = 4 + cos x above and y = cos x below, drawn from x = −1.5 to x = 1.5. The region between them from x = −π/3 to x = π/3 is shaded, with a vertical segment at each end, labeled x = −π/3 and x = π/3.","xMin":-1.8,"xMax":1.95,"yMin":-1.4,"yMax":5.7,"xUnit":90,"yUnit":42,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"functions":[{"f":"4+cos(x)","from":-1.5,"to":1.5,"arrows":false},{"f":"cos(x)","from":-1.5,"to":1.5,"arrows":false}],"areas":[{"top":{"function":{"f":"4+cos(x)"}},"bottom":{"function":{"f":"cos(x)"}},"from":-1.0472,"to":1.0472}],"texts":[{"at":[1.2,5.0],"text":"y = 4 + cos x","anchor":"start","italic":true},{"at":[1.2,1.0],"text":"y = cos x","anchor":"start","italic":true},{"at":[-1.12,2.5],"text":"\\mathit{x} = −\\frac{π}{3}","anchor":"end"},{"at":[1.12,2.5],"text":"\\mathit{x} = \\frac{π}{3}","anchor":"start"}],"segments":[{"from":[-1.0471975512,0.5],"to":[-1.0471975512,4.5]},{"from":[1.0471975512,0.5],"to":[1.0471975512,4.5]}]}
{{< /apfigure >}}

{{< fillin
  question="The region $D$ bounded by $y=\cos x,$ $y=4+\cos x,$ and $x=\pm\tfrac{\pi}{3}$ is shown in the preceding figure. Find the area $A(D)$ of the region $D.$ Enter the exact value."
  answer="\frac{8\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{8\pi}{3}$"
  hint="Integrate the constant function $1$ over $D$ as a Type I region."
>}}

{{< fillin
  question="Let $D$ be the region bounded by $y=1,$ $y=x,$ $y=\ln x,$ and the $x$-axis. Find the area $A(D)$ of the region $D.$ Enter the exact value."
  answer="e-\frac{3}{2}"
  answerForm="exact"
  answerDisplay="$e-\tfrac32$"
  hint="Solve the equations of the two side boundaries for $x,$ and describe $D$ as one Type II region."
>}}

{{< fillin
  question="Find the average value of the function $f(x,y)=-x+1$ on the triangular region with vertices $(0,0),$ $(0,2),$ and $(2,2).$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac13$"
  hint="Divide the double integral of $f$ over the triangle by the area of the triangle."
>}}

{{< fillin
  question="Find the volume in the first octant of the solid under the plane $z=3x+y$ and above the region determined by $y=x^7$ and $y=x.$"
  answer="\frac{4}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac45$"
  hint="Find where the two curves meet, decide which one is on top between those points, and set up a Type I region."
>}}

{{< fillin
  question="Find the volume of the solid under the surface $z=x^3$ and above the plane region bounded by $x=\sin y,$ $x=-\sin y,$ and $x=1$ for values of $y$ between $y=-\tfrac{\pi}{2}$ and $y=\tfrac{\pi}{2}.$ Enter the exact value."
  answer="\frac{5\pi}{32}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{5\pi}{32}$"
  hint="Use symmetry about the $x$-axis: for $y\ge0,$ integrate with respect to $x$ from the sine curve to the vertical line."
>}}

{{< fillin
  question="Find the volume of the solid situated in the first octant and bounded by the planes $x+2y=1,$ $x=0,$ $y=0,$ $z=4,$ and $z=0.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="The height of this solid is constant, so integrate that constant over the triangle in the $xy$-plane."
>}}

{{< fillin
  question="Find the volume of the solid bounded by the planes $x+y=1,$ $x-y=1,$ $x+y=-1,$ $x-y=-1,$ $z=1,$ and $z=0.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Sketch the region that the four vertical planes cut out of the $xy$-plane, and split it into two regions of one type."
>}}

{{< fillin
  question="Let $S_1$ and $S_2$ be the solids situated in the first octant under the planes $2x+2y+z=2$ and $x+y+z=1,$ respectively, and let $S$ be the solid situated between $S_1,$ $S_2,$ $x=0,$ and $y=0.$ Find the volume of the solid $S_1.$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac13$"
  hint="Set $z=0$ to find the base of the solid, and integrate the height of the plane over it."
>}}

{{< fillin
  question="Let $S_1$ and $S_2$ be the solids situated in the first octant under the planes $2x+2y+z=2$ and $x+y+z=1,$ respectively, and let $S$ be the solid situated between $S_1,$ $S_2,$ $x=0,$ and $y=0.$ Find the volume of the solid $S_2.$ Enter the exact value."
  answer="\frac{1}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac16$"
  hint="Solve the equation of the second plane for $z,$ and integrate over the triangle where that height is not negative."
>}}

{{< fillin
  question="Let $S_1$ and $S_2$ be the solids situated in the first octant under the planes $2x+2y+z=2$ and $x+y+z=1,$ respectively, and let $S$ be the solid situated between $S_1,$ $S_2,$ $x=0,$ and $y=0.$ Find the volume of the solid $S$ by subtracting the volumes of the solids $S_1$ and $S_2.$ Enter the exact value."
  answer="\frac{1}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac16$"
  hint="Both solids stand on the same base, and one plane lies above the other over it."
>}}

{{< fillin
  question="Consider the plane $x+y+z=2$ and the cylinder $x^2+y^2=4$ in the first octant. Find the volume under the plane. Enter the exact value."
  answer="\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac43$"
  hint="Integrate the height of the plane over the triangle that it cuts off in the first quadrant of the $xy$-plane."
>}}

{{< fillin
  question="Consider the plane $x+y+z=2$ and the cylinder $x^2+y^2=4$ in the first octant. Find the volume inside the cylinder under the plane $z=2.$ Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$2\pi$"
  hint="The height is constant over a quarter of a disk."
>}}

{{< fillin
  question="Consider the plane $x+y+z=2$ and the cylinder $x^2+y^2=4$ in the first octant. Find the volume above the plane, inside the cylinder, and below the plane $z=2.$ Enter the exact value."
  answer="\frac{6\pi-4}{3}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{6\pi-4}{3}$"
  hint="Take the solid inside the cylinder under $z=2,$ and remove the part that lies under the slanted plane."
>}}

The figure for the next two questions:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The shaded region to the right of the y-axis, below the curve y = cos x and above the curve y = x³, up to the point where the two curves cross, between x = 0.8 and x = 1.","xMin":-0.32,"xMax":1.15,"yMin":-0.3,"yMax":1.17,"unit":250,"grid":false,"tickLabels":true,"tickStep":0.2,"functions":[{"f":"cos(x)","from":-0.2,"to":1,"arrows":false}],"cubics":[{"a":1,"b":0,"c":0,"d":0,"from":-0.2,"to":1,"arrows":false}],"areas":[{"top":{"function":{"f":"cos(x)"}},"bottom":{"cubic":{"a":1,"b":0,"c":0,"d":0}},"from":0,"to":0.865474}],"texts":[{"at":[0.42,1.07],"text":"y = cos x","anchor":"middle","italic":true},{"at":[0.78,0.2],"text":"y = x³","anchor":"middle","italic":true},{"at":[-0.2,0.5],"text":"x = 0","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="The region $D$ bounded by the curves $y=\cos x,$ $x=0,$ and $y=x^3$ is shown in the preceding figure. Use a graphing calculator or CAS to find the $x$-coordinates of the intersection points of the curves. Enter the two $x$-coordinates, separated by a comma. Round to six decimal places."
  answer="0,0.865474"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$0,0.865474$"
  hint="One side of the region is the line $x=0.$ For the other corner, set the two functions of $x$ equal and solve numerically."
>}}

{{< fillin
  question="The region $D$ bounded by the curves $y=\cos x,$ $x=0,$ and $y=x^3$ is shown in the preceding figure. Use a graphing calculator or CAS to determine the area of the region $D.$ Round to six decimal places."
  answer="0.621135"
  answerForm="decimal"
  answerDisplay="$0.621135$"
  hint="Integrate the upper curve minus the lower curve between the $x$-coordinates of the corners, and keep extra decimal places until the end."
>}}

### Solve problems involving double improper integrals

{{< fillin
  question="Evaluate the improper integral $\iint_{R}e^{-2x-5y}\,dA$ where $R$ is the first quadrant of the plane."
  answer="\frac{1}{10}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{10}$"
  hint="Integrate over the rectangle $0\le x\le b,$ $0\le y\le d,$ and let $b$ and $d$ grow without bound."
>}}

{{< fillin
  question="Consider the function $f(x,y)=\tfrac1y$ over the region $D=\{(x,y):0\le x\le9,\,\sqrt{x}\le y\le3\}.$ The function is nonnegative and continuous at all points on $D$ except $(0,0).$ Use Fubini’s theorem to evaluate the improper integral $\iint_{D}f\,dA.$"
  answer="\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac92$"
  hint="Express the region in the other way, so that the inner integral is with respect to $x.$"
>}}

{{< fillin
  question="Consider $X$ and $Y$ two random variables of probability densities $p_1(x)$ and $p_2(y),$ respectively. The random variables $X$ and $Y$ are said to be independent if their joint density function is given by $p(x,y)=p_1(x)p_2(y).$ At a drive-thru restaurant, customers spend, on average, $3$ minutes placing their orders and an additional $5$ minutes paying for and picking up their meals. Assume that placing the order and paying for/picking up the meal are two independent events $X$ and $Y.$ The waiting times are modeled by the exponential probability densities $p_1(x)=\begin{cases}\tfrac13e^{-x/3}&x\ge0,\\0&\text{otherwise}\end{cases}$ and $p_2(y)=\begin{cases}\tfrac15e^{-y/5}&y\ge0,\\0&\text{otherwise,}\end{cases}$ respectively. The probability that a customer will spend less than $6$ minutes in the drive-thru line is given by $P[X+Y\le6]=\iint_{D}p(x,y)\,dx\,dy,$ where $D=\{(x,y)\mid x\ge0,\,y\ge0,\,x+y\le6\}.$ Find $P[X+Y\le6].$ Round to two decimal places."
  answer="0.45"
  answerForm="decimal"
  answerDisplay="$0.45$"
  hint="Describe the triangle $D$ as a Type I region, integrate the product of the two exponentials with respect to $y$ first, and combine the exponents before the second integration."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 5.2: Double Integrals over General Regions](https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, with the panels of a figure one under another; the tetrahedron is redrawn in parallel projection, and the regions the source draws without formulas are formulas fitted to its drawings. In the figures of the region decomposed into three parts, the curve $x=y-\tfrac{1}{16}y^3$ is drawn from its equation, and the figure for the area example has an evenly numbered *y*-axis, each with a note in place; in practice, the region between $y=x^3$ and $y=x^3+1$ is drawn to $x=1,$ where the source’s drawing stops just short of it. In the example on decomposing regions, the integrand over the second region is corrected; in the area example, the upper limit $x=4$ is $y=4;$ in the probability example, the exponent in the joint density is corrected; and in the example on expected value, the order of the differentials and one leftover $x$ are corrected, each with a note in place. The expected values are called average outcomes, not most likely outcomes, and the examples of continuous random variables are dropped from the definition of a joint density, each with a note in place. The region’s name $D,$ missing from the example on a Type II region, is supplied; “property 3” is “property iii,” as the preceding section numbers it; “resect” in the checkpoint on two orders of integration is “respect;” a stray brace in the region of the drive-thru exercise is dropped; the slashed fraction $1/2x$ is written $\tfrac12x;$ parentheses are added around two antiderivatives before their limits; the limits in the expected value are written before the evaluation bars; the plane is $\mathbb{R}^2;$ the computed probability $0.8328$ is marked as approximate; and the reason given for the last integration in the example on a Type I region names integration by parts as well as substitution, with a note in place. The two examples titled “Evaluating a Double Improper Integral” have titles that tell them apart. Cross-references to figures, examples, and checkpoints are reworded to name what they point to. Each checkpoint is an interactive component: descriptions of regions are asked one inequality at a time, the decomposition into three pieces gives the intervals for $y$ and the middle piece, and its hint, which says to sketch the region and split it, is replaced by a hint for each question, the redone example is a choice among four sums of integrals, and sketches are not asked for. The source’s hint for the redone example, which gives its answer with a wrong sign, is replaced, and the constant and the lower limit in the hint for the joint density are corrected, with a note in place. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with several answers are asked in parts, exercises that point to a region in an earlier exercise carry that region and its figure, and parts that ask the learner to show or interpret something are not asked, with the two decompositions to be shown given instead. The exercise on the drive-thru restaurant asks for the rounded value only. The $[\mathrm{T}]$ markers are dropped. The second question on Type I and Type II regions and the first two questions on improper integrals were written for this page. The regions of integration that the source’s drawings leave white are shaded and named. Fubini’s theorem for improper integrals, and the sentences before and after it, allow discontinuities on the boundary of the region, with a note in place. The caption of the tetrahedron says that the planes bound it, the hint on an improper integral speaks of the integrand, and two slips of wording, on the limits of integration and on solving an equation for $x,$ are corrected. Some reasons beside worked steps are shortened, and some long calculations are broken over more lines.</small>
