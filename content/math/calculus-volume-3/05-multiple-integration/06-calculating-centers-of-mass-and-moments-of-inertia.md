---
title: Calculating Centers of Mass and Moments of Inertia
description: >-
  Mass, moments, centers of mass, moments of inertia, and radii of gyration of laminas by double integrals, and of solids by triple integrals — adapted from OpenStax Calculus Volume 3, Section 5.6.
source_section: "5.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use double integrals to locate the center of mass of a two-dimensional object.
- Use double integrals to find the moment of inertia of a two-dimensional object.
- Use triple integrals to locate the center of mass of a three-dimensional object.
{{< /callout >}}

We have already discussed a few applications of multiple integrals, such as finding areas, volumes, and the average value of a function over a bounded region. In this section we develop computational techniques for finding the center of mass and moments of inertia of several types of physical objects, using double integrals for a lamina (flat plate) and triple integrals for a three-dimensional object with variable density. The density is usually considered to be a constant number when the lamina or the object is homogeneous; that is, the object has uniform density.

## Center of Mass in Two Dimensions

The center of mass is also known as the center of gravity if the object is in a uniform gravitational field. If the object has uniform density, the center of mass is the geometric center of the object, which is called the centroid. The following figure shows a point $P$ as the center of mass of a lamina. The lamina is perfectly balanced about its center of mass.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A thin flat plate, wider at its right end than at its left, seen from slightly above. It rests on the point of an upright spindle. The point of the spindle touches the plate at a point labeled P.","xMin":0.3,"xMax":12,"yMin":0.3,"yMax":6.5,"unit":32,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"areas":[{"parametric":{"x":"6.242+4.852cos(t-3.072)+0.048cos(2t-2.006)+0.514cos(3t-2.941)+0.029cos(4t-1.524)+0.156cos(5t-2.81)+0.059cos(6t-1.8)+0.097cos(7t-2.26)+0.043cos(8t-3.06)","y":"5.071+1.165cos(t-1.492)+0.244cos(2t+2.232)+0.354cos(3t-1.238)+0.036cos(4t-0.345)+0.093cos(5t-1.21)+0.017cos(6t-2.6)+0.033cos(7t-1.26)+0.007cos(8t+2.86)","from":0,"to":"2pi","light":true}},{"parametric":{"x":"6.242+4.852cos(t-3.072)+0.048cos(2t-2.006)+0.514cos(3t-2.941)+0.029cos(4t-1.524)+0.156cos(5t-2.81)+0.059cos(6t-1.8)+0.097cos(7t-2.26)+0.043cos(8t-3.06)","y":"5.071+1.165cos(t-1.492)+0.244cos(2t+2.232)+0.354cos(3t-1.238)+0.036cos(4t-0.345)+0.093cos(5t-1.21)+0.017cos(6t-2.6)+0.033cos(7t-1.26)+0.007cos(8t+2.86)-0.26","from":3.0781,"to":6.1883,"light":true},"inner":{"x":"6.242+4.852cos(t-3.072)+0.048cos(2t-2.006)+0.514cos(3t-2.941)+0.029cos(4t-1.524)+0.156cos(5t-2.81)+0.059cos(6t-1.8)+0.097cos(7t-2.26)+0.043cos(8t-3.06)","y":"5.071+1.165cos(t-1.492)+0.244cos(2t+2.232)+0.354cos(3t-1.238)+0.036cos(4t-0.345)+0.093cos(5t-1.21)+0.017cos(6t-2.6)+0.033cos(7t-1.26)+0.007cos(8t+2.86)","from":3.0781,"to":6.1883,"light":true}},{"top":{"polyline":{"through":[[6.6063,0.55],[6.8738,4.0149],[7.1048,3.968],[7.3688,0.55]]}},"bottom":0.55,"from":6.6063,"to":7.3688}],"parametric":[{"x":"6.242+4.852cos(t-3.072)+0.048cos(2t-2.006)+0.514cos(3t-2.941)+0.029cos(4t-1.524)+0.156cos(5t-2.81)+0.059cos(6t-1.8)+0.097cos(7t-2.26)+0.043cos(8t-3.06)","y":"5.071+1.165cos(t-1.492)+0.244cos(2t+2.232)+0.354cos(3t-1.238)+0.036cos(4t-0.345)+0.093cos(5t-1.21)+0.017cos(6t-2.6)+0.033cos(7t-1.26)+0.007cos(8t+2.86)","from":0,"to":"2pi","light":true},{"x":"6.242+4.852cos(t-3.072)+0.048cos(2t-2.006)+0.514cos(3t-2.941)+0.029cos(4t-1.524)+0.156cos(5t-2.81)+0.059cos(6t-1.8)+0.097cos(7t-2.26)+0.043cos(8t-3.06)","y":"5.071+1.165cos(t-1.492)+0.244cos(2t+2.232)+0.354cos(3t-1.238)+0.036cos(4t-0.345)+0.093cos(5t-1.21)+0.017cos(6t-2.6)+0.033cos(7t-1.26)+0.007cos(8t+2.86)-0.26","from":3.0781,"to":6.1883,"light":true}],"segments":[{"from":[0.5169,4.943],"to":[0.5169,4.683]},{"from":[11.7472,4.887],"to":[11.7472,4.627]},{"from":[6.9875,5.4875],"to":[6.8738,4.0149],"dashed":true},{"from":[6.9875,5.4875],"to":[7.1048,3.968],"dashed":true},{"from":[6.8738,4.0149],"to":[6.6063,0.55]},{"from":[7.1048,3.968],"to":[7.3688,0.55]},{"from":[6.6063,0.55],"to":[7.3688,0.55]}],"points":[{"at":[6.9875,5.4875]}],"texts":[{"at":[6.6375,5.3875],"text":"P","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*A lamina is perfectly balanced on a spindle if the lamina’s center of mass sits on the spindle.*

To find the coordinates of the center of mass $P(\overline{x},\overline{y})$ of a lamina, we need to find the moment $M_x$ of the lamina about the $x$-axis and the moment $M_y$ about the $y$-axis. We also need to find the mass $m$ of the lamina. Then

$$
\overline{x}=\tfrac{M_y}{m}\ \text{ and }\ \overline{y}=\tfrac{M_x}{m}.
$$

Refer to [Moments and Centers of Mass](/math/calculus-volume-1/06-applications-of-integration/06-moments-and-centers-of-mass/) for the definitions and the methods of single integration to find the center of mass of a one-dimensional object (for example, a thin rod). We are going to use a similar idea here except that the object is a two-dimensional lamina and we use a double integral.

If we allow a constant density function, then $\overline{x}=\tfrac{M_y}{m}$ and $\overline{y}=\tfrac{M_x}{m}$ give the *centroid* of the lamina.

Suppose that the lamina occupies a region $R$ in the $xy$-plane, and let $\rho(x,y)$ be its density (in units of mass per unit area) at any point $(x,y).$ Hence, $\rho(x,y)=\lim_{\Delta A\to0}\tfrac{\Delta m}{\Delta A},$ where $\Delta m$ and $\Delta A$ are the mass and area of a small rectangle containing the point $(x,y)$ and the limit is taken as the dimensions of the rectangle go to $0$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A lamina R with a rounded outline in the first quadrant, on a square grid. A small rectangle inside it holds a point labeled (x, y). An arrow leads to the rectangle from the words Mass = Δm and Area = ΔA, and another arrow leads to the region from the word Lamina.","xMin":-1,"xMax":10,"yMin":-1,"yMax":8,"unit":34,"gridStep":1,"tickLabels":false,"parametric":[{"x":"5.031+3.307cos(t+0.078)+0.028cos(2t+1.677)+0.167cos(3t+0.111)+0.03cos(4t+2.559)+0.02cos(5t-0.61)+0.021cos(6t+2.57)","y":"3.842+2.052cos(t-1.42)+0.348cos(2t-2.736)+0.341cos(3t-1.153)+0.127cos(4t+0.751)+0.031cos(5t-2.78)+0.018cos(6t-0.14)","from":0,"to":"2pi","light":true}],"areas":[{"parametric":{"x":"5.031+3.307cos(t+0.078)+0.028cos(2t+1.677)+0.167cos(3t+0.111)+0.03cos(4t+2.559)+0.02cos(5t-0.61)+0.021cos(6t+2.57)","y":"3.842+2.052cos(t-1.42)+0.348cos(2t-2.736)+0.341cos(3t-1.153)+0.127cos(4t+0.751)+0.031cos(5t-2.78)+0.018cos(6t-0.14)","from":0,"to":"2pi","light":true}},{"top":4.83,"bottom":4.17,"from":4.5,"to":5.5}],"polylines":[{"through":[[4.5,4.17],[5.5,4.17],[5.5,4.83],[4.5,4.83],[4.5,4.17]]}],"points":[{"at":[5,4.5]}],"segments":[{"from":[3.62,6.32],"to":[4.93,4.6],"arrows":"end"},{"from":[4.28,1.55],"to":[4.97,4.25],"arrows":"end"},{"from":[8.4,2.05],"to":[7,3],"arrows":"end"}],"texts":[{"at":[3.55,6.5],"text":"(\\mathit{x}, \\mathit{y})","anchor":"middle"},{"at":[3,1],"text":"Mass = Δ\\mathit{m}"},{"at":[3,0.42],"text":"Area = Δ\\mathit{A}"},{"at":[8.4,1.6],"text":"Lamina"},{"at":[3.85,3.55],"text":"R","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The density of a lamina at a point is the limit of its mass per area in a small rectangle about the point as the area goes to zero.*

Just as before, we divide the region $R$ into tiny rectangles $R_{ij}$ with area $\Delta A$ and choose $(x_{ij}^*,y_{ij}^*)$ as sample points. Then the mass $m_{ij}$ of each $R_{ij}$ is equal to $\rho(x_{ij}^*,y_{ij}^*)\Delta A$ (see the following figure). Let $k$ and $l$ be the number of subintervals in $x$ and $y,$ respectively. Also, note that the shape might not always be rectangular but the limit works anyway, as seen in previous sections.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A lamina with a rounded outline in the first quadrant. A small square inside it, labeled R with subscript ij, holds a point labeled with the sample point (x sub ij star, y sub ij star).","xMin":-1,"xMax":10,"yMin":-1,"yMax":8,"unit":34,"grid":false,"tickLabels":false,"parametric":[{"x":"4.743+3.214cos(t+0.217)+0.16cos(2t-2.048)+0.25cos(3t+0.829)+0.069cos(4t-2.543)+0.014cos(5t+1.68)+0.038cos(6t-0.91)+0.032cos(7t+1.87)+0.017cos(8t-2.1)+0.008cos(9t-0.86)+0.018cos(10t+1.07)","y":"3.537+2.168cos(t-1.688)+0.274cos(2t-1.403)+0.221cos(3t-0.419)+0.075cos(4t+2.125)+0.015cos(5t-0.24)+0.018cos(6t-3.09)+0.007cos(7t+0.29)+0.009cos(8t-2.12)+0.004cos(10t-1.46)","from":0,"to":"2pi","light":true}],"areas":[{"parametric":{"x":"4.743+3.214cos(t+0.217)+0.16cos(2t-2.048)+0.25cos(3t+0.829)+0.069cos(4t-2.543)+0.014cos(5t+1.68)+0.038cos(6t-0.91)+0.032cos(7t+1.87)+0.017cos(8t-2.1)+0.008cos(9t-0.86)+0.018cos(10t+1.07)","y":"3.537+2.168cos(t-1.688)+0.274cos(2t-1.403)+0.221cos(3t-0.419)+0.075cos(4t+2.125)+0.015cos(5t-0.24)+0.018cos(6t-3.09)+0.007cos(7t+0.29)+0.009cos(8t-2.12)+0.004cos(10t-1.46)","from":0,"to":"2pi","light":true}},{"top":4.52,"bottom":4,"from":4.99,"to":5.51}],"polylines":[{"through":[[4.99,4],[5.51,4],[5.51,4.52],[4.99,4.52],[4.99,4]]}],"points":[{"at":[5.25,4.26]}],"segments":[{"from":[4.56,6.85],"to":[5.21,4.38],"arrows":"end"},{"from":[6.04,6.85],"to":[5.39,4.46],"arrows":"end"}],"texts":[{"at":[4.5,7.08],"text":"(\\mathit{x}_{\\mathit{ij}}^{*}, \\mathit{y}_{\\mathit{ij}}^{*})","anchor":"middle"},{"at":[6.15,7.08],"text":"R_{ij}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Subdividing the lamina into tiny rectangles $R_{ij},$ each containing a sample point $(x_{ij}^*,y_{ij}^*).$*

Hence, the mass of the lamina is

$$
m=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}m_{ij}=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R\rho(x,y)\,dA.
$$

Let’s see an example now of finding the total mass of a triangular lamina.

### Example: Finding the Total Mass of a Lamina

Consider a triangular lamina $R$ with vertices $(0,0),(0,3),(3,0)$ and with density $\rho(x,y)=xy\ \text{kg/m}^2.$ Find the total mass.

**Solution**

A sketch of the region $R$ is always helpful, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A triangular lamina in the first quadrant with vertices (0, 0), (0, 3), and (3, 0). Its slanted side is labeled x + y = 3. A small square about the point (1, 1) is labeled dm = ρ(x, y) dA, and dashed lines run from the square to the two axes at 1.","xMin":-0.75,"xMax":4.75,"yMin":-0.75,"yMax":3.75,"unit":70,"grid":false,"tickLabels":false,"tickStep":1,"areas":[{"top":{"line":{"slope":-1,"intercept":3}},"from":0,"to":3},{"top":1.25,"bottom":0.75,"from":0.75,"to":1.25}],"polylines":[{"through":[[0,0],[3,0],[0,3],[0,0]]},{"through":[[0.75,0.75],[1.25,0.75],[1.25,1.25],[0.75,1.25],[0.75,0.75]]}],"xMarks":[{"at":1},{"at":2}],"yMarks":[{"at":1},{"at":2}],"segments":[{"from":[0,1],"to":[0.75,1],"dashed":true},{"from":[1,0],"to":[1,0.75],"dashed":true},{"from":[2.5,2.5],"to":[1.5,1.5],"arrows":"end"},{"from":[2.5,1.5],"to":[1.26,1],"arrows":"end"}],"points":[{"at":[1,1]},{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[3,0],"label":"(3, 0)","labelSide":"ne"},{"at":[0,3],"label":"(0, 3)","labelSide":"ne"}],"texts":[{"at":[2.5,2.62],"text":"\\mathit{x} + \\mathit{y} = 3"},{"at":[2.58,1.5],"text":"\\mathit{dm} = \\mathit{ρ}(\\mathit{x}, \\mathit{y}) \\mathit{dA}"}]}
{{< /apfigure >}}

*A lamina in the $xy$-plane with density $\rho(x,y)=xy.$*

*Source note:* In the label of the small square, the source prints the letter $p$ for the density $\rho.$

Using the expression developed for mass, we see that

$$
\begin{aligned}m&=\iint_R dm=\iint_R\rho(x,y)\,dA=\int_{x=0}^{x=3}\int_{y=0}^{y=3-x}xy\,dy\,dx\\[4pt]&=\int_{x=0}^{x=3}\left[x\tfrac{y^2}{2}\Big|_{y=0}^{y=3-x}\right]dx\\[4pt]&=\int_{x=0}^{x=3}\tfrac12x(3-x)^2\,dx=\left[\tfrac{9x^2}{4}-x^3+\tfrac{x^4}{8}\right]\Big|_{x=0}^{x=3}\\[4pt]&=\tfrac{27}{8}.\end{aligned}
$$

The computation is straightforward, giving the answer $m=\tfrac{27}{8}\ \text{kg}.$

{{< fillin
  question="Consider the same region $R$ as in the previous example, the triangle with vertices $(0,0),(0,3),(3,0),$ and use the density function $\rho(x,y)=\sqrt{xy}.$ Find the total mass. Enter the exact mass in kilograms."
  answer="\frac{9\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{9\pi}{8}$ kg"
  hint="Use trigonometric substitution $\sqrt{x}=\sqrt{3}\sin\theta$ and then use the power reducing formulas for trigonometric functions."
>}}

Now that we have established the expression for mass, we have the tools we need for calculating moments and centers of mass. The moment $M_x$ about the $x$-axis for $R$ is the limit of the sums of moments of the regions $R_{ij}$ about the $x$-axis. Hence

$$
M_x=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(y_{ij}^*)m_{ij}=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(y_{ij}^*)\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R y\rho(x,y)\,dA.
$$

Similarly, the moment $M_y$ about the $y$-axis for $R$ is the limit of the sums of moments of the regions $R_{ij}$ about the $y$-axis. Hence

$$
M_y=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(x_{ij}^*)m_{ij}=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(x_{ij}^*)\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R x\rho(x,y)\,dA.
$$

*Source note:* In the second double sum for $M_y,$ the source prints $(y_{ij}^*)$ for the factor $(x_{ij}^*).$ The first sum, the integral, and the source’s own key equations have $x.$

### Example: Finding Moments

Consider the same triangular lamina $R$ with vertices $(0,0),(0,3),(3,0)$ and with density $\rho(x,y)=xy.$ Find the moments $M_x$ and $M_y.$

**Solution**

Use double integrals for each moment and compute their values:

$$
M_x=\iint_R y\rho(x,y)\,dA=\int_{x=0}^{x=3}\int_{y=0}^{y=3-x}xy^2\,dy\,dx=\tfrac{81}{20},
$$

$$
M_y=\iint_R x\rho(x,y)\,dA=\int_{x=0}^{x=3}\int_{y=0}^{y=3-x}x^2y\,dy\,dx=\tfrac{81}{20}.
$$

The computation is quite straightforward.

{{< fillin
  question="Consider the same lamina $R$ as above, the triangle with vertices $(0,0),(0,3),(3,0),$ and use the density function $\rho(x,y)=\sqrt{xy}.$ Find the moments $M_x$ and $M_y.$ Enter the exact values of $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="\frac{81\pi}{64},\frac{81\pi}{64}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$M_x=\tfrac{81\pi}{64}$ and $M_y=\tfrac{81\pi}{64}$"
  hint="Set up each moment as in the previous example, and use the substitution that gave the mass. Compare the two integrals before you work out the second."
>}}

Finally we are ready to restate the expressions for the center of mass in terms of integrals. We denote the *x*-coordinate of the center of mass by $\overline{x}$ and the *y*-coordinate by $\overline{y}.$ Specifically,

$$
\overline{x}=\tfrac{M_y}{m}=\cfrac{\iint_R x\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}\ \text{ and }\ \overline{y}=\tfrac{M_x}{m}=\cfrac{\iint_R y\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}.
$$

### Example: Finding the Center of Mass

Again consider the same triangular region $R$ with vertices $(0,0),(0,3),(3,0)$ and with density function $\rho(x,y)=xy.$ Find the center of mass.

**Solution**

Using the formulas we developed, we have

$$
\overline{x}=\tfrac{M_y}{m}=\cfrac{\iint_R x\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}=\tfrac{81/20}{27/8}=\tfrac65,
$$

$$
\overline{y}=\tfrac{M_x}{m}=\cfrac{\iint_R y\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}=\tfrac{81/20}{27/8}=\tfrac65.
$$

Therefore, the center of mass is the point $\left(\tfrac65,\tfrac65\right).$

**Analysis**

If we choose the density $\rho(x,y)$ instead to be uniform throughout the region (i.e., constant), such as the value 1 (any constant will do), then we can compute the centroid,

$$
\begin{aligned}x_c&=\tfrac{M_y}{m}=\cfrac{\iint_R x\,dA}{\iint_R dA}=\tfrac{9/2}{9/2}=1,\\[4pt]y_c&=\tfrac{M_x}{m}=\cfrac{\iint_R y\,dA}{\iint_R dA}=\tfrac{9/2}{9/2}=1.\end{aligned}
$$

Notice that the center of mass $\left(\tfrac65,\tfrac65\right)$ is not exactly the same as the centroid $(1,1)$ of the triangular region. This is due to the variable density of $R.$ If the density is constant, then we just use $\rho(x,y)=c$ (constant). This value cancels out from the formulas, so for a constant density, the center of mass coincides with the centroid of the lamina.

{{< fillin
  question="Again use the same region $R$ as above, the triangle with vertices $(0,0),(0,3),(3,0),$ and the density function $\rho(x,y)=\sqrt{xy}.$ Find the center of mass. Enter the center of mass as an ordered pair."
  answer="(\frac{9}{8},\frac{9}{8})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac98,\tfrac98\right)$"
  hint="You have found the mass and both moments of this lamina above. Check which moment goes with which coordinate, and divide."
>}}

Once again, based on the comments at the end of the previous example, we have expressions for the centroid of a region on the plane:

$$
x_c=\tfrac{M_y}{m}=\cfrac{\iint_R x\,dA}{\iint_R dA}\ \text{ and }\ y_c=\tfrac{M_x}{m}=\cfrac{\iint_R y\,dA}{\iint_R dA}.
$$

We should use these formulas and verify the centroid of the triangular region $R$ referred to in the last three examples.

### Example: Finding Mass, Moments, and Center of Mass

Find the mass, moments, and the center of mass of the lamina of density $\rho(x,y)=x+y$ occupying the region $R$ under the curve $y=x^2$ in the interval $0\le x\le2$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A lamina R in the first quadrant under the curve y = x², from the origin to the vertical line x = 2. Its corners are (0, 0), (2, 0), and (2, 4).","xMin":-0.75,"xMax":3.75,"yMin":-0.75,"yMax":5.25,"unit":70,"grid":false,"tickLabels":false,"areas":[{"top":{"quadratic":{"a":1}},"from":0,"to":2}],"quadratics":[{"a":1,"from":0,"to":2,"arrows":false}],"segments":[{"from":[2,0],"to":[2,4]},{"from":[0,0],"to":[2,0]}],"points":[{"at":[2,0],"label":"(2, 0)","labelSide":"ne"},{"at":[2,4],"label":"(2, 4)","labelSide":"ne"}],"texts":[{"at":[1.2,2],"text":"\\mathit{y} = \\mathit{x}^{2}","anchor":"end"},{"at":[2.1,2],"text":"\\mathit{x} = 2"},{"at":[1.55,0.8],"text":"R","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Locating the center of mass of a lamina $R$ with density $\rho(x,y)=x+y.$*

**Solution**

First we compute the mass $m.$ We need to describe the region between the graph of $y=x^2$ and the vertical lines $x=0$ and $x=2\text{:}$

$$
\begin{aligned}m&=\iint_R dm=\iint_R\rho(x,y)\,dA=\int_{x=0}^{x=2}\int_{y=0}^{y=x^2}(x+y)\,dy\,dx\\[4pt]&=\int_{x=0}^{x=2}\left[xy+\tfrac{y^2}{2}\Big|_{y=0}^{y=x^2}\right]dx\\[4pt]&=\int_{x=0}^{x=2}\left[x^3+\tfrac{x^4}{2}\right]dx=\left[\tfrac{x^4}{4}+\tfrac{x^5}{10}\right]\Big|_{x=0}^{x=2}=\tfrac{36}{5}.\end{aligned}
$$

Now compute the moments $M_x$ and $M_y\text{:}$

$$
M_x=\iint_R y\rho(x,y)\,dA=\int_{x=0}^{x=2}\int_{y=0}^{y=x^2}y(x+y)\,dy\,dx=\tfrac{80}{7},
$$

$$
M_y=\iint_R x\rho(x,y)\,dA=\int_{x=0}^{x=2}\int_{y=0}^{y=x^2}x(x+y)\,dy\,dx=\tfrac{176}{15}.
$$

Finally, evaluate the center of mass,

$$
\begin{aligned}\overline{x}&=\tfrac{M_y}{m}=\cfrac{\iint_R x\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}=\tfrac{176/15}{36/5}=\tfrac{44}{27},\\[4pt]\overline{y}&=\tfrac{M_x}{m}=\cfrac{\iint_R y\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}=\tfrac{80/7}{36/5}=\tfrac{100}{63}.\end{aligned}
$$

Hence the center of mass is $(\overline{x},\overline{y})=\left(\tfrac{44}{27},\tfrac{100}{63}\right).$

{{< fillin
  question="Calculate the mass, moments, and the center of mass of the region between the curves $y=x$ and $y=x^2$ with the density function $\rho(x,y)=x$ in the interval $0\le x\le1.$ Enter the exact value of the mass."
  answer="\frac{1}{12}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{12}$"
  hint="Decide which of the two curves is the upper one on this interval, and integrate with respect to $y$ first."
>}}

{{< fillin
  question="Calculate the mass, moments, and the center of mass of the region between the curves $y=x$ and $y=x^2$ with the density function $\rho(x,y)=x$ in the interval $0\le x\le1.$ Enter the exact values of the moments $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="\frac{1}{24},\frac{1}{20}"
  answerForm="decimal-or-fraction"
  answerDisplay="$M_x=\tfrac{1}{24}$ and $M_y=\tfrac{1}{20}$"
  hint="Keep the limits you used for the mass. For the moment about an axis, the extra factor is the distance from that axis."
>}}

{{< fillin
  question="Calculate the mass, moments, and the center of mass of the region between the curves $y=x$ and $y=x^2$ with the density function $\rho(x,y)=x$ in the interval $0\le x\le1.$ Enter the center of mass as an ordered pair."
  answer="(\frac{3}{5},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac35,\tfrac12\right)$"
  hint="Divide each moment by the mass, and check which moment gives which coordinate."
>}}

### Example: Finding a Centroid

Find the centroid of the region under the curve $y=e^x$ over the interval $1\le x\le3$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = e to the x for x from 0 to 3, ending at the point (3, e cubed). The points (1, 0) and (3, 0) are marked on the x-axis. A line rises from (1, 0) to the curve and is labeled x = 1, and another rises from (3, 0) to the end of the curve and is labeled x = 3. The region under the curve between these two lines is shaded. The heights e and e cubed are marked on the y-axis.","xMin":-0.75,"xMax":4.25,"yMin":-7,"yMax":28,"xUnit":75,"yUnit":11.2,"grid":false,"tickLabels":false,"curves":[{"kind":"exp","b":2.718281828459045,"from":0,"to":3,"arrows":false}],"segments":[{"from":[1,0],"to":[1,2.7183]},{"from":[3,0],"to":[3,20.0855]}],"yMarks":[{"at":2.718281828459045,"label":"e"},{"at":20.085536923187668,"label":"e^{3}"}],"points":[{"at":[1,0],"label":"(1, 0)","labelSide":"s"},{"at":[3,0],"label":"(3, 0)","labelSide":"s"},{"at":[3,20.085536923187668],"label":"(3, \\mathit{e}^{3})","labelSide":"n"}],"texts":[{"at":[2.2,11.5],"text":"\\mathit{y} = \\mathit{e}^{\\mathit{x}}","anchor":"end"},{"at":[0.95,4.2],"text":"\\mathit{x} = 1","anchor":"end"},{"at":[3.1,9.5],"text":"\\mathit{x} = 3"}],"areas":[{"top":{"function":{"f":"e^x"}},"from":1,"to":3}]}
{{< /apfigure >}}

*Finding a centroid of a region below the curve $y=e^x.$*

**Solution**

To compute the centroid, we assume that the density function is constant and hence it cancels out:

$$
\begin{aligned}x_c&=\tfrac{M_y}{m}=\cfrac{\iint_R x\,dA}{\iint_R dA}\ \text{ and }\ y_c=\tfrac{M_x}{m}=\cfrac{\iint_R y\,dA}{\iint_R dA},\\[6pt]x_c&=\tfrac{M_y}{m}=\cfrac{\iint_R x\,dA}{\iint_R dA}=\cfrac{\int_{x=1}^{x=3}\int_{y=0}^{y=e^x}x\,dy\,dx}{\int_{x=1}^{x=3}\int_{y=0}^{y=e^x}dy\,dx}\\[6pt]&=\cfrac{\int_{x=1}^{x=3}xe^x\,dx}{\int_{x=1}^{x=3}e^x\,dx}=\tfrac{2e^3}{e^3-e}=\tfrac{2e^2}{e^2-1},\\[6pt]y_c&=\tfrac{M_x}{m}=\cfrac{\iint_R y\,dA}{\iint_R dA}=\cfrac{\int_{x=1}^{x=3}\int_{y=0}^{y=e^x}y\,dy\,dx}{\int_{x=1}^{x=3}\int_{y=0}^{y=e^x}dy\,dx}\\[6pt]&=\cfrac{\int_{x=1}^{x=3}\tfrac{e^{2x}}{2}\,dx}{\int_{x=1}^{x=3}e^x\,dx}=\cfrac{\tfrac14e^2(e^4-1)}{e(e^2-1)}=\tfrac14e(e^2+1).\end{aligned}
$$

Thus the centroid of the region is

$$
(x_c,y_c)=\left(\tfrac{2e^2}{e^2-1},\tfrac14e(e^2+1)\right).
$$

{{< fillin
  question="Calculate the centroid of the region between the curves $y=x$ and $y=\sqrt{x}$ with uniform density in the interval $0\le x\le1.$ Enter the centroid as an ordered pair."
  answer="(\frac{2}{5},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac25,\tfrac12\right)$"
  hint="Take the density to be $1.$ Find the area of the region, then the two moments, with $y$ running from the line up to the root curve."
>}}

## Moments of Inertia

For a clear understanding of how to calculate moments of inertia using double integrals, we need to go back to the general definition of moments and centers of mass in Section 6.6 of Volume 1. The moment of inertia of a particle of mass $m$ about an axis is $mr^2,$ where $r$ is the distance of the particle from the axis. We can see from the figure above of a lamina subdivided into tiny rectangles that the moment of inertia of the subrectangle $R_{ij}$ about the $x$-axis is $(y_{ij}^*)^2\rho(x_{ij}^*,y_{ij}^*)\Delta A.$ Similarly, the moment of inertia of the subrectangle $R_{ij}$ about the $y$-axis is $(x_{ij}^*)^2\rho(x_{ij}^*,y_{ij}^*)\Delta A.$ The moment of inertia is related to the rotation of the mass; specifically, it measures the tendency of the mass to resist a change in rotational motion about an axis.

The moment of inertia $I_x$ about the $x$-axis for the region $R$ is the limit of the sum of moments of inertia of the regions $R_{ij}$ about the $x$-axis. Hence

$$
I_x=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(y_{ij}^*)^2m_{ij}=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(y_{ij}^*)^2\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R y^2\rho(x,y)\,dA.
$$

Similarly, the moment of inertia $I_y$ about the $y$-axis for $R$ is the limit of the sum of moments of inertia of the regions $R_{ij}$ about the $y$-axis. Hence

$$
I_y=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(x_{ij}^*)^2m_{ij}=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(x_{ij}^*)^2\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R x^2\rho(x,y)\,dA.
$$

Sometimes, we need to find the moment of inertia of an object about the origin, which is known as the polar moment of inertia. We denote this by $I_0$ and obtain it by adding the moments of inertia $I_x$ and $I_y.$ Hence

$$
I_0=I_x+I_y=\iint_R(x^2+y^2)\rho(x,y)\,dA.
$$

All these expressions can be written in polar coordinates by substituting $x=r\cos\theta,$ $y=r\sin\theta,$ and $dA=r\,dr\,d\theta.$ For example, $I_0=\iint_R r^2\rho(r\cos\theta,r\sin\theta)\,dA.$

### Example: Finding Moments of Inertia for a Triangular Lamina

Use the triangular region $R$ with vertices $(0,0),(2,2),$ and $(2,0)$ and with density $\rho(x,y)=xy$ as in previous examples. Find the moments of inertia.

**Solution**

Using the expressions established above for the moments of inertia, we have

$$
\begin{aligned}I_x&=\iint_R y^2\rho(x,y)\,dA=\int_{x=0}^{x=2}\int_{y=0}^{y=x}xy^3\,dy\,dx=\tfrac83,\\[4pt]I_y&=\iint_R x^2\rho(x,y)\,dA=\int_{x=0}^{x=2}\int_{y=0}^{y=x}x^3y\,dy\,dx=\tfrac{16}{3},\\[4pt]I_0&=\iint_R(x^2+y^2)\rho(x,y)\,dA=\int_0^2\int_0^x(x^2+y^2)xy\,dy\,dx\\[4pt]&=I_x+I_y=8.\end{aligned}
$$

{{< fillin
  question="Again use the same region $R$ as above, the triangle with vertices $(0,0),(2,2),$ and $(2,0),$ and the density function $\rho(x,y)=\sqrt{xy}.$ Find the moments of inertia. Enter the exact values of $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{64}{35},\frac{64}{15},\frac{128}{21}"
  answerForm="decimal-or-fraction"
  answerDisplay="$I_x=\tfrac{64}{35},$ $I_y=\tfrac{64}{15},$ and $I_0=\tfrac{128}{21}$"
  hint="Write $\sqrt{xy}$ as $x^{1/2}y^{1/2},$ and add the exponents of each variable before you integrate."
>}}

*Source note:* Two of the three values the source prints for this exercise, those of $I_y$ and $I_0,$ are wrong. The answer checked here is found from the integrals the source itself sets up.

As mentioned earlier, the moment of inertia of a particle of mass $m$ about an axis is $mr^2$ where $r$ is the distance of the particle from the axis, also known as the **radius of gyration**.

Hence the radii of gyration with respect to the $x$-axis, the $y$-axis, and the origin are

$$
R_x=\sqrt{\tfrac{I_x}{m}},\ R_y=\sqrt{\tfrac{I_y}{m}},\ \text{ and }\ R_0=\sqrt{\tfrac{I_0}{m}},
$$

respectively. In each case, the radius of gyration tells us how far (perpendicular distance) from the axis of rotation the entire mass of an object might be concentrated. The moments of an object are useful for finding information on the balance and torque of the object about an axis, but radii of gyration are used to describe the distribution of mass around its centroidal axis. There are many applications in engineering and physics. Sometimes it is necessary to find the radius of gyration, as in the next example.

### Example: Finding the Radius of Gyration for a Triangular Lamina

Consider the same triangular lamina $R$ with vertices $(0,0),(2,2),$ and $(2,0)$ and with density $\rho(x,y)=xy$ as in previous examples. Find the radii of gyration with respect to the $x$-axis, the $y$-axis, and the origin.

**Solution**

If we compute the mass of this region we find that $m=2.$ We found the moments of inertia of this lamina in the previous example. From these data, the radii of gyration with respect to the $x$-axis, $y$-axis, and the origin are, respectively,

$$
\begin{aligned}R_x&=\sqrt{\tfrac{I_x}{m}}=\sqrt{\tfrac{8/3}{2}}=\sqrt{\tfrac86}=\tfrac{2\sqrt3}{3},\\[4pt]R_y&=\sqrt{\tfrac{I_y}{m}}=\sqrt{\tfrac{16/3}{2}}=\sqrt{\tfrac83}=\tfrac{2\sqrt6}{3},\\[4pt]R_0&=\sqrt{\tfrac{I_0}{m}}=\sqrt{\tfrac82}=\sqrt4=2.\end{aligned}
$$

{{< fillin
  question="Use the same region $R$ from the previous example, the triangle with vertices $(0,0),(2,2),$ and $(2,0),$ and the density function $\rho(x,y)=\sqrt{xy}.$ Find the radii of gyration with respect to the $x$-axis, the $y$-axis, and the origin. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{6\sqrt{35}}{35},\frac{2\sqrt{15}}{5},\frac{2\sqrt{42}}{7}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{6\sqrt{35}}{35},$ $R_y=\tfrac{2\sqrt{15}}{5},$ and $R_0=\tfrac{2\sqrt{42}}{7}$"
  hint="Follow the steps shown in the previous example."
>}}

*Source note:* The source’s printed values of $R_y$ and $R_0$ rest on its wrong values of $I_y$ and $I_0$ in the exercise before the example. The answer checked here uses the corrected moments.

## Center of Mass and Moments of Inertia in Three Dimensions

All the expressions of double integrals discussed so far can be modified to become triple integrals.

{{< callout type="info" >}}
**Definition.** If we have a solid object $Q$ with a density function $\rho(x,y,z)$ at any point $(x,y,z)$ in space, then its mass is

$$
m=\iiint_Q\rho(x,y,z)\,dV.
$$

Its moments about the $xy$-plane, the $xz$-plane, and the $yz$-plane are

$$
\begin{aligned}M_{xy}&=\iiint_Q z\rho(x,y,z)\,dV,\ M_{xz}=\iiint_Q y\rho(x,y,z)\,dV,\\[4pt]M_{yz}&=\iiint_Q x\rho(x,y,z)\,dV.\end{aligned}
$$

If the center of mass of the object is the point $(\overline{x},\overline{y},\overline{z}),$ then

$$
\overline{x}=\tfrac{M_{yz}}{m},\ \overline{y}=\tfrac{M_{xz}}{m},\ \overline{z}=\tfrac{M_{xy}}{m}.
$$

Also, if the solid object is homogeneous (with constant density), then the center of mass becomes the centroid of the solid. Finally, the moments of inertia about the $x$-axis, the $y$-axis, and the $z$-axis are

$$
\begin{aligned}I_x&=\iiint_Q(y^2+z^2)\rho(x,y,z)\,dV,\\[4pt]I_y&=\iiint_Q(x^2+z^2)\rho(x,y,z)\,dV,\\[4pt]I_z&=\iiint_Q(x^2+y^2)\rho(x,y,z)\,dV.\end{aligned}
$$
{{< /callout >}}

*Source note:* The source calls $I_x,$ $I_y,$ and $I_z$ the moments of inertia about the $yz$-plane, the $xz$-plane, and the $xy$-plane. But $y^2+z^2$ is the square of the distance from the $x$-axis, and likewise for the other two, so these integrals are the moments of inertia about the axes. This page says “axis” for them throughout.

### Example: Finding the Mass of a Solid

Suppose that $Q$ is a solid region bounded by $x+2y+3z=6$ and the coordinate planes and has density $\rho(x,y,z)=x^2yz.$ Find the total mass.

**Solution**

The region $Q$ is a tetrahedron (see the following figure) meeting the axes at the points $(6,0,0),(0,3,0),$ and $(0,0,2).$ To find the limits of integration, let $z=0$ in the slanted plane $z=\tfrac13(6-x-2y).$ Then for $x$ and $y$ find the projection of $Q$ onto the $xy$-plane, which is bounded by the axes and the line $x+2y=6.$ Hence the mass is

$$
\begin{aligned}m&=\iiint_Q\rho(x,y,z)\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}x^2yz\,dz\,dy\,dx=\tfrac{108}{35}\approx3.086.\end{aligned}
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid Q in space with corners at the origin, (6, 0, 0), (0, 3, 0), and (0, 0, 2). Its slanted face, shaded and part of the plane x + 2y + 3z = 6, meets the x-, y-, and z-axes at the last three of these points.","projection":{"x":[225,0.603],"y":[-14.6,0.553],"z":[90,0.932]},"unit":58,"axes":{"x":[0,7.4],"y":[0,4.6],"z":[0,3]},"polygons":[{"points":[[6,0,0],[0,3,0],[0,0,2]],"fill":0.14}],"points":[{"at":[6,0,0],"label":"(6, 0, 0)","labelOffset":[-8,-8],"labelAnchor":"end"},{"at":[0,3,0],"label":"(0, 3, 0)","labelOffset":[4,-12],"labelAnchor":"start"},{"at":[0,0,2],"label":"(0, 0, 2)","labelOffset":[8,-8],"labelAnchor":"start"}],"segments":[{"from":[0,2.2,2.05],"to":[0.9,1.2,0.9],"width":"thin","arrows":"end","hidden":"show"}],"texts":[{"at":[0,2.25,2.05],"text":"\\mathit{x} + 2\\mathit{y} + 3\\mathit{z} = 6","dx":4,"dy":-4},{"at":[3.4,0,1.35],"text":"Q","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Finding the mass of a three-dimensional solid $Q.$*

{{< fillin
  question="Consider the same region $Q,$ the tetrahedron in the figure above, and use the density function $\rho(x,y,z)=xy^2z.$ Find the mass. Enter the exact value."
  answer="\frac{54}{35}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{54}{35}$"
  hint="Follow the steps in the previous example."
>}}

### Example: Finding the Center of Mass of a Solid

Suppose $Q$ is a solid region bounded by the plane $x+2y+3z=6$ and the coordinate planes with density $\rho(x,y,z)=x^2yz$ (see the figure above). Find the center of mass using decimal approximation. Use the mass found in the previous example.

**Solution**

We have used this tetrahedron before and know the limits of integration, so we can proceed to the computations right away. First, we need to find the moments about the $xy$-plane, the $xz$-plane, and the $yz$-plane:

$$
\begin{aligned}M_{xy}&=\iiint_Q z\rho(x,y,z)\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}x^2yz^2\,dz\,dy\,dx=\tfrac{54}{35}\approx1.543,\\[4pt]M_{xz}&=\iiint_Q y\rho(x,y,z)\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}x^2y^2z\,dz\,dy\,dx=\tfrac{81}{35}\approx2.314,\\[4pt]M_{yz}&=\iiint_Q x\rho(x,y,z)\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}x^3yz\,dz\,dy\,dx=\tfrac{243}{35}\approx6.943.\end{aligned}
$$

Hence the center of mass is

$$
\begin{aligned}&\overline{x}=\tfrac{M_{yz}}{m},\ \overline{y}=\tfrac{M_{xz}}{m},\ \overline{z}=\tfrac{M_{xy}}{m},\\[4pt]&\overline{x}=\tfrac{M_{yz}}{m}=\tfrac{243/35}{108/35}=\tfrac{243}{108}=2.25,\\[4pt]&\overline{y}=\tfrac{M_{xz}}{m}=\tfrac{81/35}{108/35}=\tfrac{81}{108}=0.75,\\[4pt]&\overline{z}=\tfrac{M_{xy}}{m}=\tfrac{54/35}{108/35}=\tfrac{54}{108}=0.5.\end{aligned}
$$

The center of mass for the tetrahedron $Q$ is the point $(2.25,0.75,0.5).$

{{< fillin
  question="Consider the same region $Q,$ the tetrahedron in the figure above, and use the density function $\rho(x,y,z)=xy^2z.$ Find the center of mass. Enter the center of mass as an ordered triple."
  answer="(\frac{3}{2},\frac{9}{8},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac32,\tfrac98,\tfrac12\right)$"
  hint="Find $M_{xy},$ $M_{xz},$ and $M_{yz}$ first. Then use $m$ from a previous checkpoint question."
>}}

We conclude this section with an example of finding moments of inertia $I_x,I_y,$ and $I_z.$

### Example: Finding the Moments of Inertia of a Solid

Suppose that $Q$ is a solid region and is bounded by $x+2y+3z=6$ and the coordinate planes with density $\rho(x,y,z)=x^2yz$ (see the figure above). Find the moments of inertia of the tetrahedron $Q$ about the $x$-axis, the $y$-axis, and the $z$-axis.

**Solution**

Once again, we can almost immediately write the limits of integration and hence we can quickly proceed to evaluating the moments of inertia. Using the formula stated before, the moments of inertia of the tetrahedron $Q$ about the $x$-axis, the $y$-axis, and the $z$-axis are

$$
\begin{aligned}I_x&=\iiint_Q(y^2+z^2)\rho(x,y,z)\,dV,\\[4pt]I_y&=\iiint_Q(x^2+z^2)\rho(x,y,z)\,dV,\end{aligned}
$$

and

$$
I_z=\iiint_Q(x^2+y^2)\rho(x,y,z)\,dV\ \text{ with }\ \rho(x,y,z)=x^2yz.
$$

Proceeding with the computations, we have

$$
\begin{aligned}I_x&=\iiint_Q(y^2+z^2)x^2yz\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}(y^2+z^2)x^2yz\,dz\,dy\,dx=\tfrac{117}{35}\approx3.343,\\[4pt]I_y&=\iiint_Q(x^2+z^2)x^2yz\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}(x^2+z^2)x^2yz\,dz\,dy\,dx=\tfrac{684}{35}\approx19.543,\\[4pt]I_z&=\iiint_Q(x^2+y^2)x^2yz\,dV\\[4pt]&=\int_{x=0}^{x=6}\int_{y=0}^{y=\frac12(6-x)}\int_{z=0}^{z=\frac13(6-x-2y)}(x^2+y^2)x^2yz\,dz\,dy\,dx=\tfrac{729}{35}\approx20.829.\end{aligned}
$$

Thus, the moments of inertia of the tetrahedron $Q$ about the $x$-axis, the $y$-axis, and the $z$-axis are $117/35,684/35,$ and $729/35,$ respectively.

{{< fillin
  question="Consider the same region $Q,$ the tetrahedron in the figure above, and use the density function $\rho(x,y,z)=xy^2z.$ Find the moments of inertia about the three coordinate axes. Enter the exact values of $I_x,$ $I_y,$ and $I_z,$ in that order, separated by commas."
  answer="\frac{99}{35},\frac{36}{7},\frac{243}{35}"
  answerForm="decimal-or-fraction"
  answerDisplay="$I_x=\tfrac{99}{35},$ $I_y=\tfrac{36}{7},$ and $I_z=\tfrac{243}{35}$"
  hint="Each moment of inertia is a sum of two integrals, and every one of the squares appears in two of the moments. Work out the integral for each square once."
>}}

## Key concepts

Finding the mass, center of mass, moments, and moments of inertia in double integrals:

- For a lamina $R$ with a density function $\rho(x,y)$ at any point $(x,y)$ in the plane, the mass is $m=\iint_R\rho(x,y)\,dA.$
- The moments about the $x$-axis and $y$-axis are

  $$
  M_x=\iint_R y\rho(x,y)\,dA\ \text{ and }\ M_y=\iint_R x\rho(x,y)\,dA.
  $$

- The center of mass is given by $\overline{x}=\tfrac{M_y}{m},\overline{y}=\tfrac{M_x}{m}.$
- The center of mass becomes the centroid of the lamina when the density is constant.
- The moments of inertia about the $x$-axis, $y$-axis, and the origin are

  $$
  \begin{aligned}I_x&=\iint_R y^2\rho(x,y)\,dA,\ I_y=\iint_R x^2\rho(x,y)\,dA,\ \text{ and }\\[4pt]I_0&=I_x+I_y=\iint_R(x^2+y^2)\rho(x,y)\,dA.\end{aligned}
  $$

*Source note:* In the fourth item of this list, the source has “the centroid of the plane.” A lamina has a centroid, and a plane has none.

Finding the mass, center of mass, moments, and moments of inertia in triple integrals:

- For a solid object $Q$ with a density function $\rho(x,y,z)$ at any point $(x,y,z)$ in space, the mass is $m=\iiint_Q\rho(x,y,z)\,dV.$
- The moments about the $xy$-plane, the $xz$-plane, and the $yz$-plane are

  $$
  \begin{aligned}M_{xy}&=\iiint_Q z\rho(x,y,z)\,dV,\ M_{xz}=\iiint_Q y\rho(x,y,z)\,dV,\\[4pt]M_{yz}&=\iiint_Q x\rho(x,y,z)\,dV.\end{aligned}
  $$

- The center of mass is given by $\overline{x}=\tfrac{M_{yz}}{m},\overline{y}=\tfrac{M_{xz}}{m},\overline{z}=\tfrac{M_{xy}}{m}.$
- The center of mass becomes the centroid of the solid when the density is constant.
- The moments of inertia about the $x$-axis, the $y$-axis, and the $z$-axis are

  $$
  \begin{aligned}I_x&=\iiint_Q(y^2+z^2)\rho(x,y,z)\,dV,\ I_y=\iiint_Q(x^2+z^2)\rho(x,y,z)\,dV,\\[4pt]I_z&=\iiint_Q(x^2+y^2)\rho(x,y,z)\,dV.\end{aligned}
  $$

## Key equations

Here $m_{ij}=\rho(x_{ij}^*,y_{ij}^*)\Delta A$ is the approximate mass of one small rectangle.

| Name | Equation |
| :--- | :--- |
| Mass of a lamina | $m=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}\rho(x_{ij}^*,y_{ij}^*)\Delta A=\iint_R\rho(x,y)\,dA$ |
| Moment about the *x*-axis | $M_x=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(y_{ij}^*)m_{ij}=\iint_R y\rho(x,y)\,dA$ |
| Moment about the *y*-axis | $M_y=\lim_{k,l\to\infty}\sum_{i=1}^{k}\sum_{j=1}^{l}(x_{ij}^*)m_{ij}=\iint_R x\rho(x,y)\,dA$ |
| Center of mass of a lamina | $\overline{x}=\tfrac{M_y}{m}=\cfrac{\iint_R x\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}$ and $\overline{y}=\tfrac{M_x}{m}=\cfrac{\iint_R y\rho(x,y)\,dA}{\iint_R\rho(x,y)\,dA}$ |

## Key terms

- **radius of gyration** — the distance between the rotational axis of the object and the point where the entire mass of the object can be concentrated and have the same moment of inertia

## Practice

### Use double integrals to locate the center of mass of a two-dimensional object

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded right triangle R with vertices (0, 0), (0, 3), and (6, 0).","xMin":-0.5,"xMax":6.5,"yMin":-0.5,"yMax":3.5,"unit":46,"grid":false,"tickLabels":true,"areas":[{"top":{"line":{"slope":-0.5,"intercept":3}},"from":0,"to":6}],"polylines":[{"through":[[0,0],[6,0],[0,3],[0,0]]}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the triangular region with vertices $(0,0),(0,3),$ and $(6,0).$ Find the mass of $R$ with the density function $\rho(x,y)=xy.$ Enter the exact value."
  answer="\frac{27}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{27}{2}$"
  hint="Write the slanted side as $y$ in terms of $x,$ and integrate the density with respect to $y$ first."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded rectangle R with vertices (0, 0), (0, 3), (6, 3), and (6, 0).","xMin":-0.5,"xMax":6.5,"yMin":-0.5,"yMax":3.5,"unit":46,"grid":false,"tickLabels":true,"areas":[{"top":3,"from":0,"to":6}],"polylines":[{"through":[[0,0],[6,0],[6,3],[0,3],[0,0]]}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the rectangular region with vertices $(0,0),(0,3),(6,3),$ and $(6,0).$ Find the mass of $R$ with the density function $\rho(x,y)=\sqrt{xy}.$ Enter the exact value."
  answer="24\sqrt{2}"
  answerForm="exact"
  answerDisplay="$24\sqrt2$"
  hint="The limits are constants and the density is a function of $x$ times a function of $y,$ so the double integral is a product of two single integrals."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded trapezoid R with vertices (0, 0), (0, 2), (2, 2), and (10, 0).","xMin":-0.5,"xMax":10.5,"yMin":-0.5,"yMax":3.5,"unit":34,"grid":false,"tickLabels":true,"xBareTicks":[1,3,5,7,9],"areas":[{"top":{"polyline":{"through":[[0,2],[2,2],[10,0]]}},"from":0,"to":10}],"polylines":[{"through":[[0,0],[10,0],[2,2],[0,2],[0,0]]}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the trapezoidal region determined by the lines $y=-\tfrac14x+\tfrac52,y=0,y=2,$ and $x=0.$ Find the mass of $R$ with the density function $\rho(x,y)=3xy.$"
  answer="76"
  answerForm="decimal"
  answerDisplay="$76$"
  hint="The region is simpler as one of Type II. Solve the equation of the slanted line for $x,$ and integrate with respect to $x$ first."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded disk R with center (1, 2) and radius 2. It touches the x-axis at (1, 0).","xMin":-1.25,"xMax":3.25,"yMin":-0.25,"yMax":4.25,"unit":72,"grid":false,"tickLabels":true,"tickStep":0.5,"circles":[{"at":[1,2],"r":2}],"areas":[{"top":{"circle":{"at":[1,2],"r":2,"arc":"upper"}},"bottom":{"circle":{"at":[1,2],"r":2,"arc":"lower"}},"from":-1,"to":3}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the disk of radius $2$ centered at $(1,2).$ Find the mass of $R$ with the density function $\rho(x,y)=x^2+y^2-2x-4y+5.$ Enter the exact value."
  answer="8\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$8\pi$"
  hint="Complete the squares in the density, and then use polar coordinates centered at the center of the disk."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded ellipse R centered at the origin. It meets the x-axis at −1 and 1 and the y-axis at −0.5 and 0.5.","xMin":-1.17,"xMax":1.17,"yMin":-0.7,"yMax":0.7,"unit":160,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.2,"xBareTicks":[-1,1],"yBareTicks":[],"texts":[{"at":[-1.015,-0.098],"text":"−1","anchor":"end","fontSize":11},{"at":[1.02,-0.098],"text":"1","anchor":"start","fontSize":11}],"parametric":[{"x":"cos(t)","y":"0.5*sin(t)","from":0,"to":"2pi","light":true}],"areas":[{"parametric":{"x":"cos(t)","y":"0.5*sin(t)","from":0,"to":"2pi","light":true}}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the region enclosed by the ellipse $x^2+4y^2=1.$ Find the mass of $R$ with the density function $\rho(x,y)=1.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="What does the integral of the constant density $1$ over a region measure? Read the semiaxes from the equation of the ellipse."
>}}

*Source note:* The source’s graph of this region draws the ellipse half as tall as its equation makes it. The graph here is drawn from the equation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded square R standing on one corner, with vertices (0, 0), (1, 1), (0, 2), and (−1, 1).","xMin":-1.15,"xMax":1.15,"yMin":-0.12,"yMax":2.12,"unit":150,"grid":false,"tickLabels":true,"tickStep":0.25,"xBareTicks":[-0.75,-0.25,0.25,0.75],"yBareTicks":[0.25,0.75,1.25,1.75],"areas":[{"top":{"polyline":{"through":[[-1,1],[0,2],[1,1]]}},"bottom":{"polyline":{"through":[[-1,1],[0,0],[1,1]]}},"from":-1,"to":1}],"polylines":[{"through":[[0,0],[1,1],[0,2],[-1,1],[0,0]]}]}
{{< /apfigure >}}

{{< fillin
  question="The region $R$ occupied by a lamina, shown in the graph above, is the region bounded by $y=x,$ $y=-x,$ $y=x+2,$ and $y=-x+2.$ Find the mass of $R$ with the density function $\rho(x,y)=1.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="What does the integral of the constant density $1$ over a region measure? Find the four corners from the equations of the lines."
>}}

{{< fillin
  question="Consider a lamina occupying the triangular region $R$ with vertices $(0,0),(0,3),$ and $(6,0)$ and having the density function $\rho(x,y)=xy.$ Find the moments $M_x$ and $M_y$ about the $x$-axis and $y$-axis, respectively. Enter $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="\frac{81}{5},\frac{162}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$M_x=\tfrac{81}{5}$ and $M_y=\tfrac{162}{5}$"
  hint="Put the extra factor in the integral for the mass: the distance from the $x$-axis for one moment and the distance from the $y$-axis for the other."
>}}

{{< fillin
  question="Consider a lamina occupying the triangular region $R$ with vertices $(0,0),(0,3),$ and $(6,0)$ and having the density function $\rho(x,y)=xy.$ Find the center of mass of the lamina. Enter the center of mass as an ordered pair."
  answer="(\frac{12}{5},\frac{6}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{12}{5},\tfrac65\right)$"
  hint="You need the mass as well as both moments. Check which moment gives which coordinate."
>}}

{{< fillin
  question="Consider a lamina occupying the rectangular region $R$ with vertices $(0,0),(0,3),(6,3),$ and $(6,0)$ and having the density function $\rho(x,y)=\sqrt{xy}.$ Find the moments $M_x$ and $M_y$ about the $x$-axis and $y$-axis, respectively. Enter the exact values of $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="\frac{216\sqrt{2}}{5},\frac{432\sqrt{2}}{5}"
  answerForm="exact"
  answerDisplay="$M_x=\tfrac{216\sqrt2}{5}$ and $M_y=\tfrac{432\sqrt2}{5}$"
  hint="Each moment is a product of a single integral in $x$ and a single integral in $y.$ Add the exponents before you integrate."
>}}

{{< fillin
  question="Consider a lamina occupying the rectangular region $R$ with vertices $(0,0),(0,3),(6,3),$ and $(6,0)$ and having the density function $\rho(x,y)=\sqrt{xy}.$ Find the center of mass of the lamina. Enter the center of mass as an ordered pair."
  answer="(\frac{18}{5},\frac{9}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{18}{5},\tfrac95\right)$"
  hint="Divide each moment by the mass. The radicals cancel."
>}}

{{< fillin
  question="Consider a lamina occupying the trapezoidal region $R$ determined by the lines $y=-\tfrac14x+\tfrac52,y=0,y=2,$ and $x=0$ and having the density function $\rho(x,y)=3xy.$ Find the moments $M_x$ and $M_y$ about the $x$-axis and $y$-axis, respectively. Enter $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="\frac{368}{5},\frac{1552}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$M_x=\tfrac{368}{5}$ and $M_y=\tfrac{1{,}552}{5}$"
  hint="Take $x$ from the $y$-axis to the slanted line, and integrate with respect to $y$ last."
>}}

{{< fillin
  question="Consider a lamina occupying the trapezoidal region $R$ determined by the lines $y=-\tfrac14x+\tfrac52,y=0,y=2,$ and $x=0$ and having the density function $\rho(x,y)=3xy.$ Find the center of mass of the lamina. Enter the exact coordinates of the center of mass as an ordered pair."
  answer="(\frac{388}{95},\frac{92}{95})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{388}{95},\tfrac{92}{95}\right)$"
  hint="You need the mass as well as both moments. Reduce each quotient at the end."
>}}

{{< fillin
  question="Consider a lamina occupying the disk $R$ of radius $2$ centered at $(1,2)$ and having the density function $\rho(x,y)=x^2+y^2-2x-4y+5.$ Find the moments $M_x$ and $M_y$ about the $x$-axis and $y$-axis, respectively. Enter the exact values of $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="16\pi,8\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$M_x=16\pi$ and $M_y=8\pi$"
  hint="Complete the squares in the density, and substitute $x=1+r\cos\theta$ and $y=2+r\sin\theta.$"
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ bounded by $y=x,$ $y=-x,$ $y=x+2,$ and $y=-x+2$ and having the density function $\rho(x,y)=1.$ Find the moments $M_x$ and $M_y$ about the $x$-axis and $y$-axis, respectively. Enter $M_x$ and $M_y,$ in that order, separated by a comma."
  answer="2,0"
  answerForm="decimal"
  answerDisplay="$M_x=2$ and $M_y=0$"
  hint="Look for a symmetry of the region before you integrate. Where an integral is left, split the region at $x=0.$"
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ bounded by $y=x,$ $y=-x,$ $y=x+2,$ and $y=-x+2$ and having the density function $\rho(x,y)=1.$ Find the center of mass of the lamina. Enter the center of mass as an ordered pair."
  answer="(0,1)"
  answerForm="decimal"
  answerDisplay="$(0,1)$"
  hint="Divide each moment by the mass, and check which moment gives which coordinate."
>}}

### Use double integrals to find the moment of inertia of a two-dimensional object

{{< fillin
  question="Consider a lamina occupying the triangular region $R$ with vertices $(0,0),(0,3),$ and $(6,0)$ and having the density function $\rho(x,y)=xy.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{243}{10},\frac{486}{5},\frac{243}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$I_x=\tfrac{243}{10},$ $I_y=\tfrac{486}{5},$ and $I_0=\tfrac{243}{2}$"
  hint="The extra factor is the square of the distance from the axis. Get the last of the three from the first two."
>}}

{{< fillin
  question="Consider a lamina occupying the triangular region $R$ with vertices $(0,0),(0,3),$ and $(6,0)$ and having the density function $\rho(x,y)=xy.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{3\sqrt{5}}{5},\frac{6\sqrt{5}}{5},3"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{3\sqrt5}{5},$ $R_y=\tfrac{6\sqrt5}{5},$ and $R_0=3$"
  hint="Divide each moment of inertia by the mass of the lamina, and take the square root."
>}}

{{< fillin
  question="Consider a lamina occupying the rectangular region $R$ with vertices $(0,0),(0,3),(6,3),$ and $(6,0)$ and having the density function $\rho(x,y)=\sqrt{xy}.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{648\sqrt{2}}{7},\frac{2592\sqrt{2}}{7},\frac{3240\sqrt{2}}{7}"
  answerForm="exact"
  answerDisplay="$I_x=\tfrac{648\sqrt2}{7},$ $I_y=\tfrac{2{,}592\sqrt2}{7},$ and $I_0=\tfrac{3{,}240\sqrt2}{7}$"
  hint="Separate each double integral into an integral in $x$ times an integral in $y.$"
>}}

{{< fillin
  question="Consider a lamina occupying the rectangular region $R$ with vertices $(0,0),(0,3),(6,3),$ and $(6,0)$ and having the density function $\rho(x,y)=\sqrt{xy}.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{3\sqrt{21}}{7},\frac{6\sqrt{21}}{7},\frac{3\sqrt{105}}{7}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{3\sqrt{21}}{7},$ $R_y=\tfrac{6\sqrt{21}}{7},$ and $R_0=\tfrac{3\sqrt{105}}{7}$"
  hint="Find the mass, and divide before you take a square root: a common factor of the two numbers cancels."
>}}

*Source note:* The source’s printed answer gives the names $R_x$ and $R_y$ to each other’s values. They are the right way round here.

{{< fillin
  question="Consider a lamina occupying the trapezoidal region $R$ determined by the lines $y=-\tfrac14x+\tfrac52,y=0,y=2,$ and $x=0$ and having the density function $\rho(x,y)=3xy.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="88,1560,1648"
  answerForm="decimal"
  answerDisplay="$I_x=88,$ $I_y=1{,}560,$ and $I_0=1{,}648$"
  hint="Take $x$ from the $y$-axis to the slanted line, and integrate with respect to $y$ last. Get $I_0$ from the other two."
>}}

{{< fillin
  question="Consider a lamina occupying the trapezoidal region $R$ determined by the lines $y=-\tfrac14x+\tfrac52,y=0,y=2,$ and $x=0$ and having the density function $\rho(x,y)=3xy.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{\sqrt{418}}{19},\frac{\sqrt{7410}}{19},\frac{2\sqrt{1957}}{19}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{\sqrt{418}}{19},$ $R_y=\tfrac{\sqrt{7{,}410}}{19},$ and $R_0=\tfrac{2\sqrt{1{,}957}}{19}$"
  hint="Divide each moment of inertia by the mass of the lamina, and take the square root. The root of a quotient may be left as it stands."
>}}

{{< fillin
  question="Consider a lamina occupying the disk $R$ of radius $2$ centered at $(1,2)$ and having the density function $\rho(x,y)=x^2+y^2-2x-4y+5.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{128\pi}{3},\frac{56\pi}{3},\frac{184\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$I_x=\tfrac{128\pi}{3},$ $I_y=\tfrac{56\pi}{3},$ and $I_0=\tfrac{184\pi}{3}$"
  hint="Substitute $x=1+r\cos\theta$ and $y=2+r\sin\theta.$ When you expand each square, the terms with a single sine or cosine integrate to zero."
>}}

{{< fillin
  question="Consider a lamina occupying the disk $R$ of radius $2$ centered at $(1,2)$ and having the density function $\rho(x,y)=x^2+y^2-2x-4y+5.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{4\sqrt{3}}{3},\frac{\sqrt{21}}{3},\frac{\sqrt{69}}{3}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{4\sqrt3}{3},$ $R_y=\tfrac{\sqrt{21}}{3},$ and $R_0=\tfrac{\sqrt{69}}{3}$"
  hint="Find the mass by completing the squares in the density, and divide before you take each square root."
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ enclosed by the ellipse $x^2+4y^2=1$ and having the density function $\rho(x,y)=1.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{\pi}{32},\frac{\pi}{8},\frac{5\pi}{32}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$I_x=\tfrac{\pi}{32},$ $I_y=\tfrac{\pi}{8},$ and $I_0=\tfrac{5\pi}{32}$"
  hint="Substitute $x=r\cos\theta$ and $y=\tfrac12r\sin\theta,$ with $dA=\tfrac12r\,dr\,d\theta,$ or integrate with respect to one variable and use a trigonometric substitution for the other."
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ enclosed by the ellipse $x^2+4y^2=1$ and having the density function $\rho(x,y)=1.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{1}{4},\frac{1}{2},\frac{\sqrt{5}}{4}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac14,$ $R_y=\tfrac12,$ and $R_0=\tfrac{\sqrt5}{4}$"
  hint="With constant density $1,$ the mass is the area of the ellipse. Divide each moment of inertia by it, and take the square root."
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ bounded by $y=x,$ $y=-x,$ $y=x+2,$ and $y=-x+2$ and having the density function $\rho(x,y)=1.$ Find the moments of inertia $I_x,I_y,$ and $I_0$ about the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas."
  answer="\frac{7}{3},\frac{1}{3},\frac{8}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$I_x=\tfrac73,$ $I_y=\tfrac13,$ and $I_0=\tfrac83$"
  hint="Split the region at $x=0.$ Both halves give the same integral of a square."
>}}

{{< fillin
  question="Consider a lamina occupying the region $R$ bounded by $y=x,$ $y=-x,$ $y=x+2,$ and $y=-x+2$ and having the density function $\rho(x,y)=1.$ Find the radii of gyration with respect to the $x$-axis, $y$-axis, and origin, respectively. Enter the exact values of $R_x,$ $R_y,$ and $R_0,$ in that order, separated by commas."
  answer="\frac{\sqrt{42}}{6},\frac{\sqrt{6}}{6},\frac{2\sqrt{3}}{3}"
  answerForm="exact"
  answerDisplay="$R_x=\tfrac{\sqrt{42}}{6},$ $R_y=\tfrac{\sqrt6}{6},$ and $R_0=\tfrac{2\sqrt3}{3}$"
  hint="With constant density $1,$ the mass is the area of the region. Divide each moment of inertia by it, and take the square root."
>}}

### Use triple integrals to locate the center of mass of a three-dimensional object

{{< fillin
  question="Let $Q$ be the solid unit cube $[0,1]\times[0,1]\times[0,1].$ Find the mass of the solid if its density $\rho$ is equal to the square of the distance of an arbitrary point of $Q$ to the $xy$-plane. Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac13$"
  hint="Write the density as a function of $z$ alone, and set up the triple integral with constant limits."
>}}

*Source note:* The source does not say where the unit cube lies. The mass depends on it, so the question places the cube as the source’s answer requires.

{{< fillin
  question="The solid $Q=\{(x,y,z)\mid x^2+y^2\le9,0\le z\le1,x\ge0,y\ge0\}$ has density equal to the distance to the $xy$-plane. Find the mass of $Q.$ Enter the exact value."
  answer="\frac{9\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{9\pi}{8}$"
  hint="The solid is a quarter of a cylinder, so use cylindrical coordinates. Write the density in terms of $z.$"
>}}

{{< fillin
  question="The solid $Q=\{(x,y,z)\mid x^2+y^2\le9,0\le z\le1,x\ge0,y\ge0\}$ has density equal to the distance to the $xy$-plane. Find the moments $M_{xy},M_{xz},$ and $M_{yz}$ about the $xy$-plane, $xz$-plane, and $yz$-plane, respectively. Enter the exact values of $M_{xy},$ $M_{xz},$ and $M_{yz},$ in that order, separated by commas."
  answer="\frac{3\pi}{4},\frac{9}{2},\frac{9}{2}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$M_{xy}=\tfrac{3\pi}{4},$ $M_{xz}=\tfrac92,$ and $M_{yz}=\tfrac92$"
  hint="The extra factor is the distance from the plane: $z,$ $y=r\sin\theta,$ or $x=r\cos\theta.$"
>}}

{{< fillin
  question="The solid $Q=\{(x,y,z)\mid x^2+y^2\le9,0\le z\le1,x\ge0,y\ge0\}$ has density equal to the distance to the $xy$-plane. Find the center of mass of $Q.$ Enter the exact coordinates of the center of mass as an ordered triple."
  answer="(\frac{4}{\pi},\frac{4}{\pi},\frac{2}{3})"
  answerForm="no-like-terms"
  answerDisplay="$\left(\tfrac{4}{\pi},\tfrac{4}{\pi},\tfrac23\right)$"
  hint="Divide each moment by the mass. The moment about a plane gives the coordinate measured from that plane."
>}}

{{< fillin
  question="The solid $Q$ has the mass given, in cylindrical coordinates, by the triple integral $\int_{-1}^1\int_0^{\pi/4}\int_0^1r^2\,dr\,d\theta\,dz.$ The center of mass of $Q$ is located in the $xy$-plane. Find its other two coordinates. Enter the exact values of $\overline{x}$ and $\overline{y},$ in that order, separated by a comma."
  answer="\frac{3\sqrt{2}}{2\pi},\frac{3(2-\sqrt{2})}{2\pi}"
  answerForm="exact"
  answerDisplay="$\overline{x}=\tfrac{3\sqrt2}{2\pi}$ and $\overline{y}=\tfrac{3(2-\sqrt2)}{2\pi}$"
  hint="The integrand already holds the factor $r$ of $dV.$ Put $r\cos\theta$ or $r\sin\theta$ into the integral for each moment, and divide by the mass."
>}}

{{< fillin
  question="The mass of a solid $Q$ is given by $\int_0^{2\sqrt2}\int_0^{\sqrt{8-x^2}}\int_{\sqrt{x^2+y^2}}^{\sqrt{16-x^2-y^2}}(x^2+y^2+z^2)^n\,dz\,dy\,dx,$ where $n$ is an integer. Determine $n$ such that the mass of the solid is $(2-\sqrt2)\pi.$ Enter $n.$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Convert to spherical coordinates, and find the mass as a function of $n.$ Then compare it with the mass you are given."
>}}

{{< fillin
  question="The solid $Q$ has the moment of inertia $I_x$ about the $x$-axis given by the triple integral $\int_0^2\int_{-\sqrt{4-y^2}}^{\sqrt{4-y^2}}\int_{\frac12(x^2+y^2)}^{\sqrt{x^2+y^2}}(y^2+z^2)(x^2+y^2)\,dz\,dx\,dy.$ Find the density of $Q.$ Enter $\rho(x,y,z).$"
  answer="x^{2}+y^{2}"
  answerDisplay="$\rho(x,y,z)=x^2+y^2$"
  hint="Compare the integrand with the one in the definition of $I_x.$"
>}}

{{< fillin
  question="The solid $Q$ has the moment of inertia $I_x$ about the $x$-axis given by the triple integral $\int_0^2\int_{-\sqrt{4-y^2}}^{\sqrt{4-y^2}}\int_{\frac12(x^2+y^2)}^{\sqrt{x^2+y^2}}(y^2+z^2)(x^2+y^2)\,dz\,dx\,dy.$ Find the moment of inertia $I_z$ about the $z$-axis. Enter the exact value."
  answer="\frac{16\pi}{7}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{16\pi}{7}$"
  hint="Read the density from the integral, set up $I_z$ over the same solid, and convert to cylindrical coordinates. Look at which part of the $xy$-plane the limits of $x$ and $y$ cover."
>}}

*Source note:* The source says “about the $yz$-plane” for $I_x$ and “about the $xy$-plane” for $I_z.$ As in the definition above, the integrals are about the axes.

{{< multiplechoice
  question="Let $Q$ be the solid bounded by the $xy$-plane, the cylinder $x^2+y^2=a^2,$ and the plane $z=1,$ where $a>1$ is a real number. Find the moment $M_{xy}$ of the solid about the $xy$-plane if its density given in cylindrical coordinates is $\rho(r,\theta,z)=\tfrac{d^2f}{dr^2}(r),$ where $f$ is a differentiable function with the first and second derivatives continuous and differentiable on $(0,a).$"
  answer="$\pi\left(f(0)-f(a)+af'(a)\right)$"
  hint="Integrate with respect to $z$ and $\theta$ first. Then integrate $r$ times the second derivative by parts, and watch the sign at each limit."
>}}
$2\pi\left(f(0)-f(a)+af'(a)\right)$
$\pi\left(f(a)-f(0)+af'(a)\right)$
$\pi\left(f(0)-f(a)+af'(a)\right)$
$2\pi\left(f(a)-f(0)+af'(a)\right)$
{{< /multiplechoice >}}

{{< fillin
  question="The moments of inertia $I_x,I_y,$ and $I_z$ about the $x$-axis, $y$-axis, and $z$-axis, respectively, of the unit ball centered at the origin whose density is $\rho(x,y,z)=e^{-x^2-y^2-z^2}$ are the same. Find their common value. Round your answer to two decimal places."
  answer="0.84"
  answerForm="decimal"
  answerDisplay="$0.84$"
  hint="Add the three integrals: the sum of the integrands is twice the square of the distance from the origin times the density. Use spherical coordinates, and a calculator for the integral that is left."
>}}

*Source note:* The source says “about the $yz$-plane, $xz$-plane, and $xy$-plane” in this exercise too.

---

<small>This section is adapted from [Calculus Volume 3, Section 5.6: Calculating Centers of Mass and Moments of Inertia](https://openstax.org/books/calculus-volume-3/pages/5-6-calculating-centers-of-mass-and-moments-of-inertia) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The three laminas that the source draws without formulas are formulas fitted to its drawings, and the part of the spindle under the first lamina is dashed. The curves $y=x^2$ and $y=e^x$ and the ellipse are drawn from their equations, which the source’s drawings do not follow, and the letter for the density in the label of the small square is corrected. Cross-references to figures and examples are reworded to name what they point to, and the one in the example on the radii of gyration, which points to the wrong example in the source, is corrected. A factor in the second sum for the moment $M_y$ is corrected, with a note in place, and an equals sign missing from the formulas for the centroid is supplied, as is the period after “Use the mass found in the previous example.” The moments of inertia of a solid are said to be about the axes, where the source says planes, in the definition, the last example, the key concepts, and the exercises, with a note at the definition. The key concepts speak of the centroid of the lamina, where the source has “of the plane.” Some long calculations are broken over more lines. Each checkpoint is an interactive component, and the one on the region between a line and a parabola is asked in three parts. Five checkpoints on a triangular lamina repeat its vertices from the examples before them. The answers to the checkpoints on the moments of inertia and the radii of gyration of the triangular lamina, and to the exercise on the radii of gyration of the rectangular lamina, are corrected, with notes in place. The hint of the checkpoint on the center of mass of the tetrahedron no longer gives the values of the moments. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The $[\mathrm{T}]$ marker and the instructions to use a computer algebra system are dropped, and the plots and graphs that some exercises ask for are not asked. The exercises on the moments of the disk do not ask for its center of mass, and the exercise on the moments $M_x$ and $M_y$ and the center of mass of the ellipse is left out. The exercise on the unit cube says where the cube lies, with a note in place. The exercise on the solid whose center of mass lies in the $xy$-plane states that fact, says that the integral is in cylindrical coordinates, and asks for the other two coordinates, the one on the unit ball asks for the common value of the three moments and not for a proof that they are equal, and the one on a density given by a second derivative is a multiple choice. Instructions on the form of an answer, and hints for the checkpoints that have none and for the practice exercises, are added. The region of the centroid example and the slanted face of the tetrahedron are shaded. The key equations for the mass and the two moments leave out a middle step, and a line above the table says what $m_{ij}$ is.</small>
