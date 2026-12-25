---
title: Triple Integrals
description: >-
  Triple integrals over rectangular boxes and general bounded regions, changing the order of integration, volume, and the average value of a function of three variables — adapted from OpenStax Calculus Volume 3, Section 5.4.
source_section: "5.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize when a function of three variables is integrable over a rectangular box.
- Evaluate a triple integral by expressing it as an iterated integral.
- Recognize when a function of three variables is integrable over a closed and bounded region.
- Simplify a calculation by changing the order of integration of a triple integral.
- Calculate the average value of a function of three variables.
{{< /callout >}}

In [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/), we discussed the double integral of a function $f(x,y)$ of two variables over a rectangular region in the plane. In this section we define the triple integral of a function $f(x,y,z)$ of three variables over a rectangular solid box in space, $\mathbb{R}^3.$ Later in this section we extend the definition to more general regions in $\mathbb{R}^3.$

## Integrable Functions of Three Variables

We can define a rectangular box $B$ in $\mathbb{R}^3$ as $B=\{(x,y,z)\mid a\le x\le b,\,c\le y\le d,\,e\le z\le f\}.$ We follow a similar procedure to what we did in [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/). We divide the interval $[a,b]$ into $l$ subintervals $[x_{i-1},x_i]$ of equal length $\Delta x=\tfrac{b-a}{l},$ divide the interval $[c,d]$ into $m$ subintervals $[y_{j-1},y_j]$ of equal length $\Delta y=\tfrac{d-c}{m},$ and divide the interval $[e,f]$ into $n$ subintervals $[z_{k-1},z_k]$ of equal length $\Delta z=\tfrac{f-e}{n}.$ Then the rectangular box $B$ is subdivided into $lmn$ subboxes $B_{ijk}=[x_{i-1},x_i]\times[y_{j-1},y_j]\times[z_{k-1},z_k],$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"A rectangular box B in space with one corner at the origin and edges along the x-, y-, and z-axes. A small box inside it is circled, and an arrow leads to an enlarged view of the small box, labeled B with subscript ijk, with sides Δx, Δy, and Δz.","unit":28,"projection":{"x":[213.5,1.186],"y":[-6,1],"z":[90,1]},"axes":{"x":{"from":0,"to":4},"y":{"from":0,"to":10},"z":{"from":0,"to":5.5,"dashed":[[0,4]]}},"boxes":[{"from":[0,0,0],"to":[2,8,4],"fill":0.08,"hidden":"show","opaque":"glass","omit":["00*"]},{"from":[1,2.91,1.79],"to":[1.34,3.6,2.48],"fill":0.25,"hidden":"show"},{"from":[1,5.26,11.04],"to":[2.28,7.9,13.72],"fill":0.25,"hidden":"show"}],"circles":[{"at":[1,3.102,2.004],"u":[0,0.91,0.095],"v":[0,0,0.905],"hidden":"show"},{"at":[1,6.359,11.63],"u":[0,3.737,0.391],"v":[0,0,3.714],"hidden":"show"}],"segments":[{"from":[1,3.437,2.872],"to":[1,5.329,7.927],"hidden":"show","arrows":"end","width":"thin"},{"from":[1,8.371,13.722],"to":[1,8.371,11.056],"hidden":"show","arrows":true,"width":"thin"},{"from":[1,8.132,13.697],"to":[1,8.611,13.747],"hidden":"show","width":"thin"},{"from":[1,8.132,11.03],"to":[1,8.611,11.081],"hidden":"show","width":"thin"},{"from":[1,4.06,9.532],"to":[1,6.695,9.499],"hidden":"show","arrows":true,"width":"thin"},{"from":[1,4.084,9.773],"to":[1,4.036,9.268],"hidden":"show","width":"thin"},{"from":[1,6.719,9.763],"to":[1,6.671,9.258],"hidden":"show","width":"thin"},{"from":[1,7.03,9.606],"to":[1,8.204,10.681],"hidden":"show","arrows":true,"width":"thin"},{"from":[1,6.862,9.778],"to":[1,7.198,9.433],"hidden":"show","width":"thin"},{"from":[1,8.036,10.854],"to":[1,8.371,10.508],"hidden":"show","width":"thin"}],"texts":[{"at":[1,6.599,14.179],"text":"B_{ijk}","italic":true,"anchor":"middle","dy":0},{"at":[1,8.515,5.285],"text":"Box \\mathit{B}","anchor":"middle"},{"at":[1,8.754,12.453],"text":"Δ\\mathit{z}","anchor":"start","dy":5},{"at":[1,5.281,8.803],"text":"Δ\\mathit{y}","anchor":"middle"},{"at":[1,7.796,9.638],"text":"Δ\\mathit{x}","anchor":"start"}]}
{{< /apfigure >}}

*A rectangular box in $\mathbb{R}^3$ divided into subboxes by planes parallel to the coordinate planes.*

For each $i,j,$ and $k,$ consider a sample point $(x_{ijk}^*,y_{ijk}^*,z_{ijk}^*)$ in each subbox $B_{ijk}.$ We see that its volume is $\Delta V=\Delta x\Delta y\Delta z.$ Form the triple Riemann sum

$$
\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(x_{ijk}^*,y_{ijk}^*,z_{ijk}^*)\Delta x\Delta y\Delta z.
$$

We define the triple integral in terms of the limit of a triple Riemann sum, as we did for the double integral in terms of a double Riemann sum.

{{< callout type="info" >}}
**Definition.** The **triple integral** of a function $f(x,y,z)$ over a rectangular box $B$ is defined as

$$
\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(x_{ijk}^*,y_{ijk}^*,z_{ijk}^*)\Delta x\Delta y\Delta z=\iiint_B f(x,y,z)\,dV
$$

if this limit exists.
{{< /callout >}}

When the triple integral exists on $B,$ the function $f(x,y,z)$ is said to be integrable on $B.$ Also, the triple integral exists if $f(x,y,z)$ is continuous on $B.$ Therefore, we will use continuous functions for our examples. However, continuity is sufficient but not necessary; for example, it is enough that $f$ is bounded on $B$ and continuous except possibly on the boundary of $B.$ The sample point $(x_{ijk}^*,y_{ijk}^*,z_{ijk}^*)$ can be any point in the rectangular subbox $B_{ijk}$ and all the properties of a double integral apply to a triple integral. Just as the double integral has many practical applications, the triple integral also has many applications, which we discuss in later sections.

*Source note:* The source joins the two halves of the sentence on continuity with “in other words.” The second half is a weaker condition that is still enough, not the first half said again.

Now that we have developed the concept of the triple integral, we need to know how to compute it. Just as in the case of the double integral, we can have an iterated triple integral, and consequently, a version of **Fubini’s theorem** for triple integrals exists.

{{< callout type="info" >}}
**Fubini’s Theorem for Triple Integrals**

If $f(x,y,z)$ is continuous on a rectangular box $B=[a,b]\times[c,d]\times[r,s],$ then

$$
\iiint_B f(x,y,z)\,dV=\int_r^s\int_c^d\int_a^b f(x,y,z)\,dx\,dy\,dz.
$$

This integral is also equal to any of the other five possible orderings for the iterated triple integral.
{{< /callout >}}

For $a,b,c,d,r,$ and $s$ real numbers, the iterated triple integral can be expressed in six different orderings:

$$
\begin{aligned}\int_r^s\int_c^d\int_a^b f(x,y,z)\,dx\,dy\,dz&=\int_r^s\left(\int_c^d\left(\int_a^b f(x,y,z)\,dx\right)dy\right)dz\\[4pt]&=\int_c^d\left(\int_r^s\left(\int_a^b f(x,y,z)\,dx\right)dz\right)dy\\[4pt]&=\int_a^b\left(\int_r^s\left(\int_c^d f(x,y,z)\,dy\right)dz\right)dx\\[4pt]&=\int_r^s\left(\int_a^b\left(\int_c^d f(x,y,z)\,dy\right)dx\right)dz\\[4pt]&=\int_c^d\left(\int_a^b\left(\int_r^s f(x,y,z)\,dz\right)dx\right)dy\\[4pt]&=\int_a^b\left(\int_c^d\left(\int_r^s f(x,y,z)\,dz\right)dy\right)dx.\end{aligned}
$$

For a rectangular box, the limits are constants in every order, so the order of integration often makes little difference in the level of difficulty in computation, though for some integrands, such as $x\sin(xy),$ one order is much easier. We compute triple integrals using Fubini’s Theorem rather than using the Riemann sum definition. We follow the order of integration in the same way as we did for double integrals (that is, from inside to outside).

*Source note:* The source says that the order never makes a significant difference for a rectangular box. The double integral of $x\sin(xy)$ over a rectangle, in [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/), shows that it can.

### Example: Evaluating a Triple Integral

Evaluate the triple integral $\int_{z=0}^{z=1}\int_{y=2}^{y=4}\int_{x=-1}^{x=5}(x+yz^2)\,dx\,dy\,dz.$

**Solution**

The order of integration is specified in the problem, so integrate with respect to $x$ first, then $y,$ and then $z.$

$$
\begin{aligned}&\int_{z=0}^{z=1}\int_{y=2}^{y=4}\int_{x=-1}^{x=5}(x+yz^2)\,dx\,dy\,dz\\[4pt]&\quad=\int_{z=0}^{z=1}\int_{y=2}^{y=4}\left[\tfrac{x^2}{2}+xyz^2\Big|_{x=-1}^{x=5}\right]dy\,dz&&\text{Integrate with respect to }x.\\[4pt]&\quad=\int_{z=0}^{z=1}\int_{y=2}^{y=4}\left[12+6yz^2\right]dy\,dz&&\text{Evaluate.}\\[4pt]&\quad=\int_{z=0}^{z=1}\left[12y+6\tfrac{y^2}{2}z^2\Big|_{y=2}^{y=4}\right]dz&&\text{Integrate with respect to }y.\\[4pt]&\quad=\int_{z=0}^{z=1}\left[24+36z^2\right]dz&&\text{Evaluate.}\\[4pt]&\quad=\left[24z+36\tfrac{z^3}{3}\right]_{z=0}^{z=1}=36.&&\text{Integrate with respect to }z.\end{aligned}
$$

### Example: Evaluating a Triple Integral

Evaluate the triple integral $\iiint_B x^2yz\,dV$ where $B=\{(x,y,z)\mid-2\le x\le1,\,0\le y\le3,\,1\le z\le5\}$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"A box in space with corners (1, 0, 5), (1, 0, 1), (1, 3, 1), (1, 3, 5), (−2, 0, 5), (−2, 0, 1), (−2, 3, 1), and (−2, 3, 5).","unit":46,"projection":{"x":[214,0.49],"y":[0,1],"z":[90,0.72]},"axes":{"x":{"from":-1.65,"to":2.8},"y":{"from":0,"to":4.8},"z":{"from":0,"to":6.8}},"boxes":[{"from":[-2,0,1],"to":[1,3,5],"fill":0.15,"hidden":"show"}],"texts":[{"at":[1,0,5],"text":"(1, 0, 5)","anchor":"end","dx":-6,"dy":4},{"at":[1,0,1],"text":"(1, 0, 1)","anchor":"end","dx":-6,"dy":4},{"at":[-2,0,5],"text":"(−2, 0, 5)","dx":4,"dy":-8},{"at":[-2,3,5],"text":"(−2, 3, 5)","dx":6,"dy":4},{"at":[1,3,5],"text":"(1, 3, 5)","dx":6,"dy":15},{"at":[-2,0,1],"text":"(−2, 0, 1)","dx":4,"dy":-7},{"at":[-2,3,1],"text":"(−2, 3, 1)","dx":6,"dy":4},{"at":[1,3,1],"text":"(1, 3, 1)","dx":4,"dy":15}]}
{{< /apfigure >}}

*Evaluating a triple integral over a given rectangular box.*

**Solution**

The order is not specified, but we can use the iterated integral in any order without changing the level of difficulty. Choose, say, to integrate $y$ first, then $x,$ and then $z.$

$$
\begin{aligned}\iiint_B x^2yz\,dV&=\int_1^5\int_{-2}^1\int_0^3\left[x^2yz\right]dy\,dx\,dz=\int_1^5\int_{-2}^1\left[x^2\tfrac{y^2}{2}z\Big|_0^3\right]dx\,dz\\[4pt]&=\int_1^5\int_{-2}^1\tfrac92x^2z\,dx\,dz=\int_1^5\left[\tfrac92\tfrac{x^3}{3}z\Big|_{-2}^1\right]dz\\[4pt]&=\int_1^5\tfrac{27}{2}z\,dz=\tfrac{27}{2}\tfrac{z^2}{2}\Big|_1^5=162.\end{aligned}
$$

Now try to integrate in a different order just to see that we get the same answer. Choose to integrate with respect to $x$ first, then $z,$ and then $y.$

$$
\begin{aligned}\iiint_B x^2yz\,dV&=\int_0^3\int_1^5\int_{-2}^1\left[x^2yz\right]dx\,dz\,dy=\int_0^3\int_1^5\left[\tfrac{x^3}{3}yz\Big|_{-2}^1\right]dz\,dy\\[4pt]&=\int_0^3\int_1^5 3yz\,dz\,dy=\int_0^3\left[3y\tfrac{z^2}{2}\Big|_1^5\right]dy\\[4pt]&=\int_0^3 36y\,dy=36\tfrac{y^2}{2}\Big|_0^3=18(9-0)=162.\end{aligned}
$$

{{< fillin
  question="Evaluate the triple integral $\iiint_B z\sin x\cos y\,dV$ where $B=\{(x,y,z)\mid0\le x\le\pi,\,\tfrac{3\pi}{2}\le y\le2\pi,\,1\le z\le3\}.$"
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$"
  hint="Follow the steps in the previous example."
>}}

## Triple Integrals over a General Bounded Region

We now expand the definition of the triple integral to compute a triple integral over a more **general bounded region** $E$ in $\mathbb{R}^3.$ The general bounded regions we will consider are of three types. First, let $D$ be the bounded region that is a projection of $E$ onto the $xy$-plane. Suppose the region $E$ in $\mathbb{R}^3$ has the form

$$
E=\{(x,y,z)\mid(x,y)\in D,\,u_1(x,y)\le z\le u_2(x,y)\}
$$

for two functions $z=u_1(x,y)$ and $z=u_2(x,y),$ such that $u_1(x,y)\le u_2(x,y)$ for all $(x,y)$ in $D$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid E in space, like a cylinder with a wavy top. Its top surface is z = u₂(x, y) and its bottom surface is z = u₁(x, y). Dashed vertical lines lead down from it to an oval region D in the xy‐plane.","unit":30,"projection":{"x":[218.5,0.647],"y":[-6,1],"z":[90,1]},"axes":{"x":{"from":0,"to":5.1},"y":{"from":0,"to":9.9},"z":{"from":0,"to":6.9}},"surfaces":[{"x":"3.57+2.58*sin(u)","y":"5.16+2.8*cos(u)+1.32*sin(u)","z":"3.4+v*(3.25+0.4*((1+sin(u))/2)^2*exp(-6*(cos(u)+0.15)^2))","u":[0,"2pi"],"v":[0,1],"fill":0.22,"samples":[64,2]},{"x":"3.57+2.58*v*sin(u)","y":"5.16+2.8*v*cos(u)+1.32*v*sin(u)","z":"6.65+0.4*((1+v*sin(u))/2)^2*exp(-6*(v*cos(u)+0.15)^2)","u":[0,"2pi"],"v":[0,1],"fill":0.1,"samples":[48,8]}],"circles":[{"at":[3.57,5.16,3.4],"u":[0,2.8,0],"v":[2.58,1.32,0],"hidden":"dashed"},{"at":[3.57,5.16,0],"u":[0,2.8,0],"v":[2.58,1.32,0],"fill":0.25}],"segments":[{"from":[3.57,2.36,3.4],"to":[3.57,2.36,0],"dashed":true,"width":"thin"},{"from":[3.57,7.96,3.4],"to":[3.57,7.96,0],"dashed":true,"width":"thin"},{"from":[5.839,7.654,3.4],"to":[5.839,7.654,0],"dashed":true,"width":"thin"},{"from":[9,11.237,10.813],"to":[9,9.728,9.01],"hidden":"show","arrows":"end","width":"thin"},{"from":[9,11.68,6.741],"to":[9,10.112,5.932],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[9,7.923,9.236],"text":"E","italic":true,"anchor":"middle"},{"at":[9,7.923,2.324],"text":"D","italic":true,"anchor":"middle"},{"at":[9,11.385,10.828],"text":"\\mathit{z} = \\mathit{u}_{2}(\\mathit{x}, \\mathit{y})"},{"at":[9,11.858,6.729],"text":"\\mathit{z} = \\mathit{u}_{1}(\\mathit{x}, \\mathit{y})"}]}
{{< /apfigure >}}

*We can describe region $E$ as the space between $u_1(x,y)$ and $u_2(x,y)$ above the projection $D$ of $E$ onto the $xy$-plane.*

{{< callout type="info" >}}
**Triple Integral over a General Region**

The triple integral of a continuous function $f(x,y,z)$ over a general three-dimensional region

$$
E=\{(x,y,z)\mid(x,y)\in D,\,u_1(x,y)\le z\le u_2(x,y)\}
$$

in $\mathbb{R}^3,$ where $D$ is the projection of $E$ onto the $xy$-plane, is

$$
\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\right]dA.
$$
{{< /callout >}}

Similarly, we can consider a general bounded region $D$ in the $xz$-plane and two functions $y=u_1(x,z)$ and $y=u_2(x,z)$ such that $u_1(x,z)\le u_2(x,z)$ for all $(x,z)$ in $D.$ Then we can describe the solid region $E$ in $\mathbb{R}^3$ as

$$
E=\{(x,y,z)\mid(x,z)\in D,\,u_1(x,z)\le y\le u_2(x,z)\}
$$

where $D$ is the projection of $E$ onto the $xz$-plane and the triple integral is

$$
\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(x,z)}^{u_2(x,z)}f(x,y,z)\,dy\right]dA.
$$

Finally, if $D$ is a general bounded region in the $yz$-plane and we have two functions $x=u_1(y,z)$ and $x=u_2(y,z)$ such that $u_1(y,z)\le u_2(y,z)$ for all $(y,z)$ in $D,$ then the solid region $E$ in $\mathbb{R}^3$ can be described as

$$
E=\{(x,y,z)\mid(y,z)\in D,\,u_1(y,z)\le x\le u_2(y,z)\}
$$

where $D$ is the projection of $E$ onto the $yz$-plane and the triple integral is

$$
\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(y,z)}^{u_2(y,z)}f(x,y,z)\,dx\right]dA.
$$

Note that the region $D$ in any of the planes may be of Type I or Type II as described in [Double Integrals over General Regions](/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/). If $D$ in the $xy$-plane is of Type I (shown in the following figure), then

$$
E=\{(x,y,z)\mid a\le x\le b,\,g_1(x)\le y\le g_2(x),\,u_1(x,y)\le z\le u_2(x,y)\}.
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid E in space with top surface z = u₂(x, y) and bottom surface z = u₁(x, y). Dashed vertical lines lead down to its projection D in the xy‐plane, a region between x = a and x = b bounded by the curves y = g₁(x) and y = g₂(x).","unit":29,"projection":{"x":[215,1.03],"y":[-5,1],"z":[90,1]},"axes":{"x":{"from":0,"to":4.5},"y":{"from":0,"to":10.3},"z":{"from":0,"to":7.8}},"surfaces":[{"x":"u","y":"(2.42+0.67*(u-1)+0.21*(u-1)^2)+v*((7.77+0.913*(u-1)-0.401*(u-1)^2)-(2.42+0.67*(u-1)+0.21*(u-1)^2))","z":"0","u":[1,3.4],"v":[0,1],"fill":0.25,"samples":[32,2]},{"x":"u","y":"(2.42+0.67*(u-1)+0.21*(u-1)^2)+v*((7.77+0.913*(u-1)-0.401*(u-1)^2)-(2.42+0.67*(u-1)+0.21*(u-1)^2))","z":"4.08","u":[1,3.4],"v":[0,1],"fill":0.1,"samples":[32,2],"hidden":"dashed"},{"x":"u","y":"(2.42+0.67*(u-1)+0.21*(u-1)^2)","z":"v","u":[1,3.4],"v":[4.08,7.05],"fill":0.24,"samples":[32,2]},{"x":"u","y":"(7.77+0.913*(u-1)-0.401*(u-1)^2)","z":"v","u":[1,3.4],"v":[4.08,7.05],"fill":0.24,"samples":[32,2]},{"x":"u","y":"(2.42+0.67*(u-1)+0.21*(u-1)^2)+v*((7.77+0.913*(u-1)-0.401*(u-1)^2)-(2.42+0.67*(u-1)+0.21*(u-1)^2))","z":"7.05","u":[1,3.4],"v":[0,1],"fill":0.1,"samples":[32,2]}],"polygons":[{"points":[[3.4,5.238,4.08],[3.4,7.651,4.08],[3.4,7.651,7.05],[3.4,5.238,7.05]],"fill":0.15}],"segments":[{"from":[1,2.42,4.08],"to":[1,2.42,0],"dashed":true,"width":"thin"},{"from":[1,7.77,4.08],"to":[1,7.77,0],"dashed":true,"width":"thin"},{"from":[3.4,7.651,4.08],"to":[3.4,7.651,0],"dashed":true,"width":"thin"},{"from":[3.4,5.238,4.08],"to":[3.4,5.238,0],"dashed":true,"width":"thin"},{"from":[1,-0.25,0],"to":[1,2.42,0],"dashed":true,"width":"thin"},{"from":[3.4,-0.25,0],"to":[3.4,5.238,0],"dashed":true,"width":"thin"},{"from":[8,12.547,12.723],"to":[8,11.292,11.188],"hidden":"show","arrows":"end","width":"thin"},{"from":[8,14.73,7.814],"to":[8,12.346,8.03],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[8,10.439,3.813],"text":"D","italic":true,"anchor":"middle"},{"at":[8,12.748,9.515],"text":"E","italic":true,"anchor":"middle"},{"at":[1,-0.35,0],"text":"a","italic":true,"anchor":"end","dy":4},{"at":[3.4,-0.35,0],"text":"b","italic":true,"anchor":"end","dy":4},{"at":[8,12.647,12.782],"text":"\\mathit{z} = \\mathit{u}_{2}(\\mathit{x}, \\mathit{y})"},{"at":[8,14.856,7.675],"text":"\\mathit{z} = \\mathit{u}_{1}(\\mathit{x}, \\mathit{y})"},{"at":[8,8.181,3.541],"text":"\\mathit{y} = \\mathit{g}_{1}(\\mathit{x})","anchor":"end"},{"at":[8,13.4,3.548],"text":"\\mathit{y} = \\mathit{g}_{2}(\\mathit{x})"}]}
{{< /apfigure >}}

*A solid $E$ where the projection $D$ in the $xy$-plane is of Type I.*

*Source note:* The source calls $E$ a box in this caption and in the next one. Neither solid is a rectangular box.

Then the triple integral becomes

$$
\iiint_E f(x,y,z)\,dV=\int_a^b\int_{g_1(x)}^{g_2(x)}\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\,dy\,dx.
$$

If $D$ in the $xy$-plane is of Type II (shown in the following figure), then

$$
E=\{(x,y,z)\mid c\le y\le d,\,h_1(y)\le x\le h_2(y),\,u_1(x,y)\le z\le u_2(x,y)\}.
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid E in space with top surface z = u₂(x, y) and bottom surface z = u₁(x, y). Dashed vertical lines lead down to its projection D in the xy‐plane, a region between y = c and y = d bounded by the curves x = h₁(y) and x = h₂(y).","unit":33,"projection":{"x":[216.7,1],"y":[-5.5,1],"z":[90,1]},"axes":{"x":{"from":0,"to":4.75},"y":{"from":0,"to":10},"z":{"from":0,"to":7.3}},"surfaces":[{"x":"(1.25-0.162*u+0.096*u^2+v*(2.45+0.912*u-0.393*u^2))","y":"3.23+u","z":"0","u":[0,3.67],"v":[0,1],"fill":0.25,"samples":[32,2]},{"x":"(1.25-0.162*u+0.096*u^2+v*(2.45+0.912*u-0.393*u^2))","y":"3.23+u","z":"4.47","u":[0,3.67],"v":[0,1],"fill":0.1,"samples":[32,2],"hidden":"dashed"},{"x":"(1.25-0.162*u+0.096*u^2)","y":"3.23+u","z":"4.47+v*(6+0.239*u+((1.25-0.162*u+0.096*u^2)-1.25)*(0.257-0.15*sin(pi*u/3.67)-0.03*sin(2*pi*u/3.67))-4.47)","u":[0,3.67],"v":[0,1],"fill":0.24,"samples":[32,2],"hidden":"dashed"},{"x":"(3.7+0.75*u-0.297*u^2)","y":"3.23+u","z":"4.47+v*(6+0.239*u+((3.7+0.75*u-0.297*u^2)-1.25)*(0.257-0.15*sin(pi*u/3.67)-0.03*sin(2*pi*u/3.67))-4.47)","u":[0,3.67],"v":[0,1],"fill":0.15,"samples":[32,2]},{"x":"(1.25-0.162*u+0.096*u^2+v*(2.45+0.912*u-0.393*u^2))","y":"3.23+u","z":"6+0.239*u+((1.25-0.162*u+0.096*u^2+v*(2.45+0.912*u-0.393*u^2))-1.25)*(0.257-0.15*sin(pi*u/3.67)-0.03*sin(2*pi*u/3.67))","u":[0,3.67],"v":[0,1],"fill":0.08,"samples":[32,8]}],"polygons":[{"points":[[1.25,3.23,4.47],[3.7,3.23,4.47],[3.7,3.23,6.63],[1.25,3.23,6]],"fill":0.24,"hidden":"dashed"},{"points":[[1.948,6.9,4.47],[2.452,6.9,4.47],[2.452,6.9,7.186],[1.948,6.9,7.057]],"fill":0.24,"hidden":"dashed"}],"segments":[{"from":[1.25,3.23,4.47],"to":[1.25,3.23,0],"dashed":true,"width":"thin"},{"from":[3.7,3.23,4.47],"to":[3.7,3.23,0],"dashed":true,"width":"thin"},{"from":[1.948,6.9,4.47],"to":[1.948,6.9,0],"dashed":true,"width":"thin"},{"from":[2.452,6.9,4.47],"to":[2.452,6.9,0],"dashed":true,"width":"thin"},{"from":[0,3.23,0],"to":[1.25,3.23,0],"dashed":true,"width":"thin"},{"from":[0,6.9,0],"to":[1.948,6.9,0],"dashed":true,"width":"thin"},{"from":[0,3.23,0],"to":[-0.22,3.23,0],"width":"thin"},{"from":[0,6.9,0],"to":[-0.22,6.9,0],"width":"thin"},{"from":[8,10.587,12.332],"to":[8,9.802,10.6],"hidden":"show","arrows":"end","width":"thin"},{"from":[8,12.848,10.488],"to":[8,10.462,8.226],"hidden":"show","arrows":"end","width":"thin"},{"from":[8,12.973,7.032],"to":[8,11.133,4.385],"hidden":"show","arrows":"end","width":"thin"},{"from":[8,10.995,1.496],"to":[8,10.163,3.237],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[8,9.488,3.6],"text":"D","italic":true,"anchor":"middle"},{"at":[8,9.834,9.446],"text":"E","italic":true,"anchor":"middle"},{"at":[-0.22,3.23,0],"text":"c","italic":true,"anchor":"middle","dx":4,"dy":-5},{"at":[-0.22,6.9,0],"text":"d","italic":true,"anchor":"middle","dx":4,"dy":-5},{"at":[8,10.587,12.582],"text":"\\mathit{z} = \\mathit{u}_{2}(\\mathit{x}, \\mathit{y})"},{"at":[8,12.973,10.626],"text":"\\mathit{z} = \\mathit{u}_{1}(\\mathit{x}, \\mathit{y})"},{"at":[8,13.036,7.163],"text":"\\mathit{x} = \\mathit{h}_{1}(\\mathit{y})"},{"at":[8,11.121,1.196],"text":"\\mathit{x} = \\mathit{h}_{2}(\\mathit{y})"}]}
{{< /apfigure >}}

*A solid $E$ where the projection $D$ in the $xy$-plane is of Type II.*

Then the triple integral becomes

$$
\iiint_E f(x,y,z)\,dV=\int_{y=c}^{y=d}\int_{x=h_1(y)}^{x=h_2(y)}\int_{z=u_1(x,y)}^{z=u_2(x,y)}f(x,y,z)\,dz\,dx\,dy.
$$

### Example: Evaluating a Triple Integral over a General Bounded Region

Evaluate the triple integral of the function $f(x,y,z)=5x-3y$ over the solid tetrahedron bounded by the planes $x=0,\,y=0,\,z=0,$ and $x+y+z=1.$

**Solution**

The following figures show the solid tetrahedron $E$ and its projection $D$ on the $xy$-plane.

{{< apfigure kind="space" >}}
{"ariaLabel":"The solid tetrahedron E with vertices at the origin, (1, 0, 0), (0, 1, 0), and (0, 0, 1). Its slanted face is labeled z = 1 − x − y, and its bottom face is labeled z = 0.","unit":130,"projection":{"x":[219,0.692],"y":[-5.8,1],"z":[90,1]},"axes":{"x":{"from":0,"to":1.47,"hidden":"show"},"y":{"from":0,"to":1.48,"hidden":"show"},"z":{"from":0,"to":1.37,"hidden":"show"}},"polygons":[{"points":[[1,0,0],[0,1,0],[0,0,1]],"fill":0.14}],"points":[{"at":[1,0,0],"label":"(1, 0, 0)","labelOffset":[-8,-8],"labelAnchor":"end"},{"at":[0,1,0],"label":"(0, 1, 0)","labelOffset":[6,-10],"labelAnchor":"start"},{"at":[0,0,1],"label":"(0, 0, 1)","labelOffset":[8,-8],"labelAnchor":"start"}],"segments":[{"from":[1.2,1.162,1.355],"to":[1.2,0.883,1.102],"hidden":"show","arrows":"end","width":"thin"},{"from":[1.2,1.087,0.137],"to":[1.2,0.788,0.467],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[1.2,0.264,0.842],"text":"E","italic":true,"anchor":"middle"},{"at":[1.2,1.189,1.372],"text":"\\mathit{z} = 1 − \\mathit{x} − \\mathit{y}"},{"at":[1.2,1.121,0.093],"text":"\\mathit{z} = 0"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A triangle D in the xy‐plane, bounded by the y-axis, the line y = 0, and the line y = 1 − x, with vertices at the origin, (1, 0), and (0, 1). A vertical arrow with two heads runs inside the triangle from y = 0 up to the line y = 1 − x.","xMin":-0.12,"xMax":1.2,"yMin":-0.12,"yMax":1.2,"unit":190,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"areas":[{"top":{"line":{"slope":-1,"intercept":1}},"from":0,"to":1}],"segments":[{"from":[0,1],"to":[1,0]},{"from":[0.5,0],"to":[0.5,0.5],"arrows":true}],"texts":[{"at":[0.24,0.3],"text":"D","italic":true},{"at":[0.55,0.56],"text":"\\mathit{y} = 1 − \\mathit{x}"},{"at":[0.4,-0.09],"text":"\\mathit{y} = 0"}]}
{{< /apfigure >}}

*The solid $E$ has a projection $D$ on the $xy$-plane of Type I.*

We can describe the solid region tetrahedron as

$$
E=\{(x,y,z)\mid0\le x\le1,\,0\le y\le1-x,\,0\le z\le1-x-y\}.
$$

Hence, the triple integral is

$$
\iiint_E f(x,y,z)\,dV=\int_{x=0}^{x=1}\int_{y=0}^{y=1-x}\int_{z=0}^{z=1-x-y}(5x-3y)\,dz\,dy\,dx.
$$

To simplify the calculation, first evaluate the integral $\int_{z=0}^{z=1-x-y}(5x-3y)\,dz.$ We have

$$
\int_{z=0}^{z=1-x-y}(5x-3y)\,dz=(5x-3y)(1-x-y).
$$

Now evaluate the integral $\int_{y=0}^{y=1-x}(5x-3y)(1-x-y)\,dy,$ obtaining

$$
\int_{y=0}^{y=1-x}(5x-3y)(1-x-y)\,dy=\tfrac12(x-1)^2(6x-1).
$$

Finally, evaluate

$$
\int_{x=0}^{x=1}\tfrac12(x-1)^2(6x-1)\,dx=\tfrac{1}{12}.
$$

Putting it all together, we have

$$
\iiint_E f(x,y,z)\,dV=\int_{x=0}^{x=1}\int_{y=0}^{y=1-x}\int_{z=0}^{z=1-x-y}(5x-3y)\,dz\,dy\,dx=\tfrac{1}{12}.
$$

Just as we used the double integral $\iint_D 1\,dA$ to find the area of a general bounded region $D,$ we can use $\iiint_E 1\,dV$ to find the volume of a general solid bounded region $E.$ The next example illustrates the method.

### Example: Finding a Volume by Evaluating a Triple Integral

Find the volume of a right pyramid that has the square base in the $xy$-plane $[-1,1]\times[-1,1]$ and vertex at the point $(0,0,1)$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"A pyramid whose square base lies in the xy‐plane with its center at the origin, and whose apex is the point (0, 0, 1).","unit":88,"projection":{"x":[191.1,1.536],"y":[-64.8,1.058],"z":[94.7,1.954]},"axes":{"x":{"from":-1,"to":1.37},"y":{"from":-1,"to":1.47},"z":{"from":0,"to":1.24}},"polygons":[{"points":[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],"hidden":"dashed","fill":0.1},{"points":[[1,-1,0],[1,1,0],[0,0,1]],"fill":0.12},{"points":[[1,1,0],[-1,1,0],[0,0,1]],"fill":0.2},{"points":[[-1,1,0],[-1,-1,0],[0,0,1]],"fill":0.26,"hidden":"dashed"},{"points":[[-1,-1,0],[1,-1,0],[0,0,1]],"fill":0.1,"hidden":"dashed"}],"texts":[{"at":[0,0,1],"text":"(0, 0, 1)","dx":8,"dy":-8}]}
{{< /apfigure >}}

*Finding the volume of a pyramid with a square base.*

**Solution**

In this pyramid the value of $z$ changes from $0$ to $1,$ and at each height $z,$ the cross section of the pyramid for any value of $z$ is the square $[-1+z,1-z]\times[-1+z,1-z].$ Hence, the volume of the pyramid is $\iiint_E 1\,dV$ where

$$
E=\{(x,y,z)\mid0\le z\le1,\,-1+z\le y\le1-z,\,-1+z\le x\le1-z\}.
$$

Thus, we have

$$
\begin{aligned}\iiint_E 1\,dV&=\int_{z=0}^{z=1}\int_{y=-1+z}^{y=1-z}\int_{x=-1+z}^{x=1-z}1\,dx\,dy\,dz\\[4pt]&=\int_{z=0}^{z=1}\int_{y=-1+z}^{y=1-z}(2-2z)\,dy\,dz=\int_{z=0}^{z=1}(2-2z)^2\,dz=\tfrac43.\end{aligned}
$$

Hence, the volume of the pyramid is $\tfrac43$ cubic units.

{{< multiplechoice
  question="Consider the solid sphere $E=\{(x,y,z)\mid x^2+y^2+z^2\le9\}.$ Write the triple integral $\iiint_E f(x,y,z)\,dV$ for an arbitrary function $f$ as an iterated integral."
  answer="$\int_{x=-3}^{x=3}\int_{y=-\sqrt{9-x^2}}^{y=\sqrt{9-x^2}}\int_{z=-\sqrt{9-x^2-y^2}}^{z=\sqrt{9-x^2-y^2}}\allowbreak f(x,y,z)\,dz\,dy\,dx$"
  hint="Follow the steps in the previous example. Use symmetry."
>}}
$\int_{x=-3}^{x=3}\int_{y=-\sqrt{9-x^2}}^{y=\sqrt{9-x^2}}\int_{z=0}^{z=\sqrt{9-x^2-y^2}}\allowbreak f(x,y,z)\,dz\,dy\,dx$
$\int_{x=-3}^{x=3}\int_{y=-\sqrt{9-x^2}}^{y=\sqrt{9-x^2}}\int_{z=-\sqrt{9-x^2-y^2}}^{z=\sqrt{9-x^2-y^2}}\allowbreak f(x,y,z)\,dz\,dy\,dx$
$\int_{x=-3}^{x=3}\int_{y=0}^{y=\sqrt{9-x^2}}\int_{z=0}^{z=\sqrt{9-x^2-y^2}}\allowbreak f(x,y,z)\,dz\,dy\,dx$
$\int_{x=-3}^{x=3}\int_{y=0}^{y=\sqrt{9-x^2}}\int_{z=-\sqrt{9-x^2-y^2}}^{z=\sqrt{9-x^2-y^2}}\allowbreak f(x,y,z)\,dz\,dy\,dx$
{{< /multiplechoice >}}

{{< fillin
  question="Consider the solid sphere $E=\{(x,y,z)\mid x^2+y^2+z^2\le9\}.$ Evaluate the triple integral $\iiint_E f(x,y,z)\,dV$ with $f(x,y,z)=1.$ Notice that this gives the volume of a sphere using a triple integral. Enter the exact value."
  answer="36\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$36\pi$"
  hint="Follow the steps in the previous example. Use symmetry."
>}}

## Changing the Order of Integration

As we have already seen in double integrals over general bounded regions, changing the order of the integration is done quite often to simplify the computation. With a triple integral over a rectangular box, the order of integration often does not change the level of difficulty of the calculation. However, with a triple integral over a general bounded region, choosing an appropriate order of integration can simplify the computation quite a bit. Sometimes making the change to polar coordinates can also be very helpful. We demonstrate two examples here.

### Example: Changing the Order of Integration

Consider the iterated integral

$$
\int_{x=0}^{x=1}\int_{y=0}^{y=x^2}\int_{z=0}^{z=y^2}f(x,y,z)\,dz\,dy\,dx.
$$

The order of integration here is first with respect to $z,$ then $y,$ and then $x.$ Express this integral by changing the order of integration to be first with respect to $x,$ then $z,$ and then $y.$ Verify that the value of the integral is the same if we let $f(x,y,z)=xyz.$

**Solution**

The best way to do this is to sketch the region $E$ and its projections onto each of the three coordinate planes. Thus, let

$$
E=\{(x,y,z)\mid0\le x\le1,\,0\le y\le x^2,\,0\le z\le y^2\}
$$

and

$$
\int_{x=0}^{x=1}\int_{y=0}^{y=x^2}\int_{z=0}^{z=y^2}f(x,y,z)\,dz\,dy\,dx=\iiint_E f(x,y,z)\,dV.
$$

We need to express this triple integral as

$$
\int_{y=c}^{y=d}\int_{z=v_1(y)}^{z=v_2(y)}\int_{x=u_1(y,z)}^{x=u_2(y,z)}f(x,y,z)\,dx\,dz\,dy.
$$

Knowing the region $E$ we can draw the following projections (shown in the figures below):

on the $xy$-plane is $D_1=\{(x,y)\mid0\le x\le1,\,0\le y\le x^2\}=\{(x,y)\mid0\le y\le1,\,\sqrt y\le x\le1\},$

on the $yz$-plane is $D_2=\{(y,z)\mid0\le y\le1,\,0\le z\le y^2\},$ and

on the $xz$-plane is $D_3=\{(x,z)\mid0\le x\le1,\,0\le z\le x^4\}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"In the xy‐plane, the region D₁ bounded by the x-axis, the line x = 1, and the curve y = x², which is also x = √y. Its corners are (0, 0), (1, 0), and (1, 1).","xMin":-0.35,"xMax":1.45,"yMin":-0.32,"yMax":1.25,"unit":165,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xLabel":"x","yLabel":"y","functions":[{"f":"x^2","from":0,"to":1,"arrows":false}],"areas":[{"top":{"function":{"f":"x^2"}},"from":0,"to":1}],"segments":[{"from":[1,0],"to":[1,1]}],"points":[{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[1,0],"label":"(1, 0)","labelSide":"ne"},{"at":[1,1],"label":"(1, 1)","labelSide":"n"}],"texts":[{"at":[0.24,0.56],"text":"\\mathit{x} = √\\mathit{y}"},{"at":[0.24,0.43],"text":"\\mathit{y} = \\mathit{x}^{2}"},{"at":[0.72,0.16],"text":"\\mathit{D}_{1}"},{"at":[1.05,0.45],"text":"\\mathit{x} = 1"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"In the yz‐plane, the region D₂ bounded by the y-axis, the line y = 1, and the curve z = y². Its corners are (0, 0), (1, 0), and (1, 1).","xMin":-0.35,"xMax":1.45,"yMin":-0.32,"yMax":1.25,"unit":165,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xLabel":"y","yLabel":"z","functions":[{"f":"x^2","from":0,"to":1,"arrows":false}],"areas":[{"top":{"function":{"f":"x^2"}},"from":0,"to":1}],"segments":[{"from":[1,0],"to":[1,1]}],"points":[{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[1,0],"label":"(1, 0)","labelSide":"ne"},{"at":[1,1],"label":"(1, 1)","labelSide":"n"}],"texts":[{"at":[0.24,0.43],"text":"\\mathit{z} = \\mathit{y}^{2}"},{"at":[0.72,0.16],"text":"\\mathit{D}_{2}"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"In the xz‐plane, the region D₃ bounded by the x-axis, the line x = 1, and the curve z = x⁴. Its corners are (0, 0), (1, 0), and (1, 1).","xMin":-0.35,"xMax":1.45,"yMin":-0.32,"yMax":1.25,"unit":165,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xLabel":"x","yLabel":"z","functions":[{"f":"x^4","from":0,"to":1,"arrows":false}],"areas":[{"top":{"function":{"f":"x^4"}},"from":0,"to":1}],"segments":[{"from":[1,0],"to":[1,1]}],"points":[{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[1,0],"label":"(1, 0)","labelSide":"ne"},{"at":[1,1],"label":"(1, 1)","labelSide":"n"}],"texts":[{"at":[0.4,0.43],"text":"\\mathit{z} = \\mathit{x}^{4}"},{"at":[0.82,0.14],"text":"\\mathit{D}_{3}"}]}
{{< /apfigure >}}

*The projections of $E$ onto the three coordinate planes.*

*Source note:* The source’s caption calls these regions cross sections of $E.$ They are its projections, as the text before the figures says.

Now we can describe the same region $E$ as $\{(x,y,z)\mid0\le y\le1,\,0\le z\le y^2,\,\sqrt y\le x\le1\},$ and consequently, the triple integral becomes

$$
\int_{y=c}^{y=d}\int_{z=v_1(y)}^{z=v_2(y)}\int_{x=u_1(y,z)}^{x=u_2(y,z)}f(x,y,z)\,dx\,dz\,dy=\int_{y=0}^{y=1}\int_{z=0}^{z=y^2}\int_{x=\sqrt y}^{x=1}f(x,y,z)\,dx\,dz\,dy.
$$

Now assume that $f(x,y,z)=xyz$ in each of the integrals. Then we have

$$
\begin{aligned}&\int_{x=0}^{x=1}\int_{y=0}^{y=x^2}\int_{z=0}^{z=y^2}xyz\,dz\,dy\,dx\\[4pt]&\quad=\int_{x=0}^{x=1}\int_{y=0}^{y=x^2}\left[xy\tfrac{z^2}{2}\Big|_{z=0}^{z=y^2}\right]dy\,dx=\int_{x=0}^{x=1}\int_{y=0}^{y=x^2}\left(x\tfrac{y^5}{2}\right)dy\,dx\\[4pt]&\quad=\int_{x=0}^{x=1}\left[x\tfrac{y^6}{12}\Big|_{y=0}^{y=x^2}\right]dx=\int_{x=0}^{x=1}\tfrac{x^{13}}{12}\,dx=\tfrac{1}{168},\\[4pt]&\int_{y=0}^{y=1}\int_{z=0}^{z=y^2}\int_{x=\sqrt y}^{x=1}xyz\,dx\,dz\,dy\\[4pt]&\quad=\int_{y=0}^{y=1}\int_{z=0}^{z=y^2}\left[yz\tfrac{x^2}{2}\Big|_{\sqrt y}^{1}\right]dz\,dy\\[4pt]&\quad=\int_{y=0}^{y=1}\int_{z=0}^{z=y^2}\left(\tfrac{yz}{2}-\tfrac{y^2z}{2}\right)dz\,dy=\int_{y=0}^{y=1}\left[\tfrac{yz^2}{4}-\tfrac{y^2z^2}{4}\Big|_{z=0}^{z=y^2}\right]dy\\[4pt]&\quad=\int_{y=0}^{y=1}\left(\tfrac{y^5}{4}-\tfrac{y^6}{4}\right)dy=\tfrac{1}{168}.\end{aligned}
$$

The answers match.

{{< multiplechoice
  question="Write an iterated integral equal to the given integral $\int_{z=0}^{z=4}\int_{y=0}^{y=4-z}\int_{x=0}^{x=\sqrt y}f(x,y,z)\,dx\,dy\,dz.$ Integrate first with respect to $y,$ then $x,$ and then $z.$"
  answer="$\int_{z=0}^{z=4}\int_{x=0}^{x=\sqrt{4-z}}\int_{y=x^2}^{y=4-z}f(x,y,z)\,dy\,dx\,dz$"
  hint="Follow the steps in the previous example, using the region $E$ as $\{(x,y,z)\mid0\le z\le4,\,0\le y\le4-z,\,0\le x\le\sqrt y\},$ and describe and sketch the projections onto each of the three planes."
>}}
$\int_{z=0}^{z=4}\int_{x=0}^{x=2}\int_{y=x^2}^{y=4-z}f(x,y,z)\,dy\,dx\,dz$
$\int_{z=0}^{z=4}\int_{x=0}^{x=\sqrt{4-z}}\int_{y=0}^{y=4-z}f(x,y,z)\,dy\,dx\,dz$
$\int_{z=0}^{z=4}\int_{x=0}^{x=2}\int_{y=0}^{y=4-z}f(x,y,z)\,dy\,dx\,dz$
$\int_{z=0}^{z=4}\int_{x=0}^{x=\sqrt{4-z}}\int_{y=x^2}^{y=4-z}f(x,y,z)\,dy\,dx\,dz$
{{< /multiplechoice >}}

### Example: Changing Integration Order and Coordinate Systems

Evaluate the triple integral $\iiint_E\sqrt{x^2+z^2}\,dV,$ where $E$ is the region bounded by the paraboloid $y=x^2+z^2$ (shown in the following figure) and the plane $y=4.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The paraboloid y = x² + z² opening along the positive y-axis from the origin, cut off by the plane y = 4 in a disk.","unit":33,"projection":{"x":[193.8,0.99],"y":[-8,1.49],"z":[90,1.01]},"axes":{"x":{"from":0,"to":2.25},"y":{"from":-0.44,"to":6.36},"z":{"from":-1.85,"to":3.5}},"quadrics":[{"kind":"paraboloid","axis":"y","a":1,"b":1,"c":1,"to":4,"mesh":[24,8],"fill":0.2}],"circles":[{"at":[0,4,0],"r":2,"plane":"xz","fill":0.1,"opaque":false}],"texts":[{"at":[0,2.7,2.05],"text":"\\mathit{y} = \\mathit{x}^{2} + \\mathit{z}^{2}","anchor":"middle","dy":-8},{"at":[0,2.5,-2.05],"text":"\\mathit{y} = 4","anchor":"middle","dy":14}]}
{{< /apfigure >}}

*Integrating a triple integral over a paraboloid.*

**Solution**

The projection of the solid region $E$ onto the $xy$-plane is the region bounded above by $y=4$ and below by the parabola $y=x^2$ as shown.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola y = x² and the horizontal line y = 4, which meet at the points (−2, 4) and (2, 4).","xMin":-5.4,"xMax":5.4,"yMin":-1.4,"yMax":5.4,"unit":36,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"functions":[{"f":"x^2","from":-2.236,"to":2.236,"arrows":false}],"segments":[{"from":[-5,4],"to":[5,4]}],"points":[{"at":[-2,4],"label":"(−2, 4)","labelSide":"sw"},{"at":[2,4],"label":"(2, 4)","labelSide":"se"}],"texts":[{"at":[0.4,4.4],"text":"\\mathit{y} = 4"},{"at":[1.4,1.1],"text":"\\mathit{y} = \\mathit{x}^{2}"}]}
{{< /apfigure >}}

*Cross section in the $xy$-plane of the paraboloid in the previous figure.*

Thus, we have

$$
E=\{(x,y,z)\mid-2\le x\le2,\,x^2\le y\le4,\,-\sqrt{y-x^2}\le z\le\sqrt{y-x^2}\}.
$$

The triple integral becomes

$$
\iiint_E\sqrt{x^2+z^2}\,dV=\int_{x=-2}^{x=2}\int_{y=x^2}^{y=4}\int_{z=-\sqrt{y-x^2}}^{z=\sqrt{y-x^2}}\sqrt{x^2+z^2}\,dz\,dy\,dx.
$$

This expression is difficult to compute, so consider the projection of $E$ onto the $xz$-plane. This is a circular disc $x^2+z^2\le4.$ So we obtain

$$
\begin{aligned}\iiint_E\sqrt{x^2+z^2}\,dV&=\int_{x=-2}^{x=2}\int_{y=x^2}^{y=4}\int_{z=-\sqrt{y-x^2}}^{z=\sqrt{y-x^2}}\sqrt{x^2+z^2}\,dz\,dy\,dx\\[4pt]&=\int_{x=-2}^{x=2}\int_{z=-\sqrt{4-x^2}}^{z=\sqrt{4-x^2}}\int_{y=x^2+z^2}^{y=4}\sqrt{x^2+z^2}\,dy\,dz\,dx.\end{aligned}
$$

Here the order of integration changes from being first with respect to $z,$ then $y,$ and then $x$ to being first with respect to $y,$ then to $z,$ and then to $x.$ It will soon be clear how this change can be beneficial for computation. We have

$$
\begin{aligned}&\int_{x=-2}^{x=2}\int_{z=-\sqrt{4-x^2}}^{z=\sqrt{4-x^2}}\int_{y=x^2+z^2}^{y=4}\sqrt{x^2+z^2}\,dy\,dz\,dx\\[4pt]&\quad=\int_{x=-2}^{x=2}\int_{z=-\sqrt{4-x^2}}^{z=\sqrt{4-x^2}}(4-x^2-z^2)\sqrt{x^2+z^2}\,dz\,dx.\end{aligned}
$$

Now use the polar substitution $x=r\cos\theta,\,z=r\sin\theta,$ and $dz\,dx=r\,dr\,d\theta$ in the $xz$-plane. This is essentially the same thing as when we used polar coordinates in the $xy$-plane, except we are replacing $y$ by $z.$ Consequently the limits of integration change and we have, by using $r^2=x^2+z^2,$

$$
\begin{aligned}&\int_{x=-2}^{x=2}\int_{z=-\sqrt{4-x^2}}^{z=\sqrt{4-x^2}}(4-x^2-z^2)\sqrt{x^2+z^2}\,dz\,dx\\[4pt]&\quad=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=2}(4-r^2)rr\,dr\,d\theta\\[4pt]&\quad=\int_0^{2\pi}\left[\tfrac{4r^3}{3}-\tfrac{r^5}{5}\Big|_0^2\right]d\theta=\int_0^{2\pi}\tfrac{64}{15}\,d\theta=\tfrac{128\pi}{15}.\end{aligned}
$$

## Average Value of a Function of Three Variables

Recall that we found the average value of a function of two variables by evaluating the double integral over a region on the plane and then dividing by the area of the region. Similarly, we can find the average value of a function in three variables by evaluating the triple integral over a solid region and then dividing by the volume of the solid.

{{< callout type="info" >}}
**Average Value of a Function of Three Variables**

If $f(x,y,z)$ is integrable over a solid bounded region $E$ with positive volume $V(E),$ then the average value of the function is

$$
f_{\text{ave}}=\tfrac{1}{V(E)}\iiint_E f(x,y,z)\,dV.
$$

Note that the volume is $V(E)=\iiint_E 1\,dV.$
{{< /callout >}}

### Example: Finding an Average Temperature

The temperature at a point $(x,y,z)$ of a solid $E$ bounded by the coordinate planes and the plane $x+y+z=1$ is $T(x,y,z)=(xy+8z+20)^\circ\text{C}.$ Find the average temperature over the solid.

**Solution**

Use the theorem given above and the triple integral to find the numerator and the denominator. Then do the division. Notice that the plane $x+y+z=1$ has intercepts $(1,0,0),(0,1,0),$ and $(0,0,1).$ The region $E$ looks like

$$
E=\{(x,y,z)\mid0\le x\le1,\,0\le y\le1-x,\,0\le z\le1-x-y\}.
$$

Hence the triple integral of the temperature is

$$
\iiint_E f(x,y,z)\,dV=\int_{x=0}^{x=1}\int_{y=0}^{y=1-x}\int_{z=0}^{z=1-x-y}(xy+8z+20)\,dz\,dy\,dx=\tfrac{147}{40}.
$$

The volume evaluation is $V(E)=\iiint_E 1\,dV=\int_{x=0}^{x=1}\int_{y=0}^{y=1-x}\int_{z=0}^{z=1-x-y}1\,dz\,dy\,dx=\tfrac16.$

Hence the average value is $T_{\text{ave}}=\tfrac{147/40}{1/6}=\tfrac{6(147)}{40}=\tfrac{441}{20}$ degrees Celsius.

{{< fillin
  question="Find the average value of the function $f(x,y,z)=xyz$ over the cube with sides of length $4$ units in the first octant with one vertex at the origin and edges parallel to the coordinate axes."
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$"
  hint="Follow the steps in the previous example."
>}}

## Key concepts

- To compute a triple integral we use Fubini’s theorem, which states that if $f(x,y,z)$ is continuous on a rectangular box $B=[a,b]\times[c,d]\times[e,f],$ then

  $$
  \iiint_B f(x,y,z)\,dV=\int_e^f\int_c^d\int_a^b f(x,y,z)\,dx\,dy\,dz
  $$

  and is also equal to any of the other five possible orderings for the iterated triple integral.
- To compute the volume of a general solid bounded region $E$ we use the triple integral

  $$
  V(E)=\iiint_E 1\,dV.
  $$

- Interchanging the order of the iterated integrals does not change the answer. As a matter of fact, interchanging the order of integration can help simplify the computation.
- To compute the average value of a function over a general three-dimensional region, we use

  $$
  f_{\text{ave}}=\tfrac{1}{V(E)}\iiint_E f(x,y,z)\,dV.
  $$

## Key equations

| Name | Equation |
| :--- | :--- |
| Triple integral | $\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(x_{ijk}^*,y_{ijk}^*,z_{ijk}^*)\Delta x\Delta y\Delta z=\iiint_B f(x,y,z)\,dV$ |

## Key terms

- **triple integral** — the triple integral of a continuous function $f(x,y,z)$ over a rectangular solid box $B$ is the limit of a Riemann sum for a function of three variables, if this limit exists

## Practice

### Recognize when a function of three variables is integrable over a rectangular box

{{< multiplechoice
  question="Let $B=\{(x,y,z)\mid1\le x\le2,\,0\le y\le2,\,1\le z\le3\}.$ Which function is continuous at every point of $B,$ and therefore certain to be integrable on $B?$"
  answer="$f(x,y,z)=\tfrac{z}{x^2+y}$"
  hint="Look for a point of the box at which the formula has no value."
>}}
$f(x,y,z)=\tfrac{xz}{y-1}$
$f(x,y,z)=\tfrac{1}{x+y-z}$
$f(x,y,z)=\tfrac{z}{x^2+y}$
$f(x,y,z)=\ln(xz-y)$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $f(x,y,z)=\tfrac{\ln(x+y)}{z-2}.$ On which rectangular box is $f$ continuous, and therefore certain to be integrable?"
  answer="$[1,2]\times[0,3]\times[3,5]$"
  hint="Find where the logarithm is defined and where the denominator is zero, and test each box against both."
>}}
$[-1,1]\times[0,3]\times[3,5]$
$[1,2]\times[0,3]\times[3,5]$
$[1,2]\times[0,3]\times[0,4]$
$[-1,1]\times[0,3]\times[0,4]$
{{< /multiplechoice >}}

{{< fillin
  question="The midpoint rule for the triple integral $\iiint_B f(x,y,z)\,dV$ over the rectangular solid box $B$ is a generalization of the midpoint rule for double integrals. The region $B$ is divided into subboxes of equal sizes and the integral is approximated by the triple Riemann sum $\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(\overline{x_i},\overline{y_j},\overline{z_k})\Delta V,$ where $(\overline{x_i},\overline{y_j},\overline{z_k})$ is the center of the box $B_{ijk}$ and $\Delta V$ is the volume of each subbox. Apply the midpoint rule to approximate $\iiint_B x^2\,dV$ over the solid $B=\{(x,y,z)\mid0\le x\le1,\,0\le y\le1,\,0\le z\le1\}$ by using a partition of eight cubes of equal size. Round your answer to three decimal places."
  answer="0.313"
  accept="0.3125"
  answerForm="decimal"
  answerDisplay="$0.313$"
  hint="Each cube has side $\tfrac12.$ The function depends on $x$ alone, so the centers give only two different function values."
>}}

{{< fillin
  question="Evaluate the triple integral over the rectangular solid box $B\text{:}$ $\iiint_B(2x+3y^2+4z^3)\,dV,$ where $B=\{(x,y,z)\mid0\le x\le1,\,0\le y\le2,\,0\le z\le3\}.$"
  answer="192"
  answerForm="decimal"
  answerDisplay="$192$"
  hint="Use Fubini’s theorem to write an iterated integral with constant limits, and work from the inside out."
>}}

{{< fillin
  question="Evaluate the triple integral over the rectangular solid box $B\text{:}$ $\iiint_B(x\cos y+z)\,dV,$ where $B=\{(x,y,z)\mid0\le x\le1,\,0\le y\le\pi,\,-1\le z\le1\}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Integrate the two terms separately, and look at the interval for $y$ and the interval for $z.$"
>}}

### Evaluate a triple integral by expressing it as an iterated integral

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E(2x+5y+7z)\,dV,$ where $E=\{(x,y,z)\mid0\le x\le1,\,0\le y\le-x+1,\,1\le z\le2\}.$ Enter the exact value."
  answer="\frac{77}{12}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{77}{12}$"
  hint="The limits of $y$ depend on $x,$ so integrate with respect to $x$ last."
>}}

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E(\sin x+\sin y)\,dV,$ where $E=\{(x,y,z)\mid0\le x\le\tfrac{\pi}{2},\,-\cos x\le y\le\cos x,\,-1\le z\le1\}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="For each $x,$ the interval for $y$ is symmetric about $0.$ Use this on the second term."
>}}

{{< fillin
  question="Evaluate the triple integral over the indicated bounded region $E\text{:}$ $\iiint_E(x+2yz)\,dV,$ where $E=\{(x,y,z)\mid0\le x\le1,\,0\le y\le x,\,0\le z\le5-x-y\}.$ Enter the exact value."
  answer="\frac{439}{120}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{439}{120}$"
  hint="Integrate with respect to $z$ first, then $y,$ and then $x.$ Expand the square before the second step."
>}}

{{< fillin
  question="Evaluate the triple integral over the indicated bounded region $E\text{:}$ $\iiint_E y\,dV,$ where $E=\{(x,y,z)\mid-1\le x\le1,\,-\sqrt{1-x^2}\le y\le\sqrt{1-x^2},\,0\le z\le1-x^2-y^2\}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Compare the integrand at $(x,y,z)$ and at $(x,-y,z),$ and look at how the region lies about the plane $y=0.$"
>}}

{{< fillin
  question="Evaluate the triple integral $\iint_D\left(\int_1^2(x+z)\,dz\right)dA,$ where $D=\{(x,y)\mid x^2+y^2\le1\}$ is the projection of the bounded region $E$ onto the $xy$-plane. Enter the exact value."
  answer="\frac{3\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{3\pi}{2}$"
  hint="Work out the inner integral first. Then use the symmetry of the disk for one term and its area for the other."
>}}

{{< fillin
  question="Evaluate the triple integral $\iint_D\left(\int_0^{10-x-y}(x+2z)\,dz\right)dA,$ where $D=\{(x,y)\mid y\ge0,\,x\ge0,\,x+y\le10\}$ is the projection of the bounded region $E$ onto the $xy$-plane."
  answer="1250"
  answerForm="decimal"
  answerDisplay="$1{,}250$"
  hint="Work out the inner integral first. Then describe the triangle $D$ as a region of Type I."
>}}

{{< fillin
  question="The volume of a solid $E$ is given by the integral $\int_{-2}^0\int_x^0\int_0^{x^2+y^2}dz\,dy\,dx.$ Find its volume. Round your answer to two decimal places."
  answer="5.33"
  answerForm="decimal"
  answerDisplay="$5.33$"
  hint="Integrate from the inside out, and round only at the end."
>}}

### Recognize when a function of three variables is integrable over a closed and bounded region

{{< multiplechoice
  question="Let $f(x,y,z)=\tfrac{1}{x^2+y^2+z^2}.$ On which region is $f$ certain to be integrable because the region is closed and bounded and $f$ is continuous at each of its points?"
  answer="$\{(x,y,z)\mid1\le x^2+y^2+z^2\le4\}$"
  hint="Find the point at which $f$ is not defined. Then check each region for that point and for its extent in every direction."
>}}
$\{(x,y,z)\mid x^2+y^2+z^2\le4\}$
$\{(x,y,z)\mid x^2+y^2+z^2\ge1\}$
$\{(x,y,z)\mid1\le x^2+y^2+z^2\le4\}$
$\{(x,y,z)\mid x^2+y^2\le4,\,-1\le z\le1\}$
{{< /multiplechoice >}}

{{< multiplechoice
  question="The function $f(x,y,z)=e^{x+y+z}$ is continuous at every point of $\mathbb{R}^3.$ Which region is closed and bounded, so that $f$ is certain to be integrable over it?"
  answer="$\{(x,y,z)\mid x^2+y^2\le1,\,0\le z\le1-x^2-y^2\}$"
  hint="Check whether each of the three variables is held between two numbers."
>}}
$\{(x,y,z)\mid x^2+y^2\le1,\,0\le z\le1-x^2-y^2\}$
$\{(x,y,z)\mid x^2+y^2\le1,\,z\ge x^2+y^2\}$
$\{(x,y,z)\mid0\le y\le1,\,0\le z\le1-y\}$
$\{(x,y,z)\mid x^2+z^2\le4,\,y\ge0\}$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E x^2\,dV,$ where $E=\{(x,y,z)\mid y^2-1\le x\le1-y^2,\,-1\le y\le1,\,1\le z\le2\}.$ Enter the exact value."
  answer="\frac{64}{105}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{64}{105}$"
  hint="The limits of $x$ depend on $y,$ so integrate with respect to $x$ before $y.$ Expand the cube and use symmetry."
>}}

*Source note:* The source prints the two bounds of $x$ in this exercise in the opposite order. For $-1<y<1$ no number $x$ lies between them in that order, so they are interchanged here.

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E(x-yz)\,dV,$ where $E=\{(x,y,z)\mid-y^6\le x\le\sqrt y,\,0\le y\le1,\,-1\le z\le1\}.$ Enter the exact value."
  answer="\frac{11}{26}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{11}{26}$"
  hint="Integrate with respect to $z$ first. One of the two terms drops out."
>}}

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E z\,dV,$ where $E=\{(x,y,z)\mid-y\le x\le y,\,0\le y\le1,\,0\le z\le1-x^4-y^4\}.$ Enter the exact value."
  answer="\frac{113}{450}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{113}{450}$"
  hint="Integrate with respect to $z,$ expand the square, and then integrate with respect to $x$ before $y.$"
>}}

{{< fillin
  question="Evaluate the triple integral over the bounded region $E\text{:}$ $\iiint_E(x-z)\,dV,$ where $E=\{(x,y,z)\mid-\sqrt{1-y^2}\le x\le0,\,0\le y\le\tfrac12,\,0\le z\le1-x^2-y^2\}.$ Round to five decimal places."
  answer="-0.21431"
  answerForm="decimal"
  answerDisplay="$-0.21431$"
  hint="Integrate with respect to $z,$ then $x,$ and then $y.$ Powers of $\sqrt{1-y^2}$ remain at the last step, and a trigonometric substitution handles them."
>}}

{{< fillin
  question="Find the volume of the solid $E$ that lies under the plane $x+y+z=9,$ above the $xy$-plane, and whose projection onto the $xy$-plane is bounded by $x=\sqrt{y-1},\,x=0,$ and $x+y=7.$ Enter the exact value."
  answer="\frac{156}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{156}{5}$"
  hint="Sketch the projection. Solve the first equation for $y,$ and find where the parabola meets the line $x+y=7.$"
>}}

*Source note:* The source does not name the lower surface of the solid. The words “above the $xy$-plane” are added.

{{< fillin
  question="Consider the pyramid with the base in the $xy$-plane of $[-2,2]\times[-2,2]$ and the vertex at the point $(0,0,8).$ The equations of the planes of the lateral faces of the pyramid are $4y+z=8,$ $4y-z=-8,$ $4x+z=8,$ and $-4x+z=8.$ Find the volume of the pyramid. Enter the exact value."
  answer="\frac{128}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{128}{3}$"
  hint="Solve the four equations for $x$ and $y$ in terms of $z,$ and integrate with respect to $z$ last."
>}}

{{< fillin
  question="Find the volume of the prism with vertices $(0,0,0),(2,0,0),(2,3,0),$ $(0,3,0),(0,0,1),$ and $(2,0,1).$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
  hint="The base is a rectangle in the $xy$-plane. Find the equation of the slanted plane that is the top of the solid."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A tetrahedron in a box frame, bounded by the coordinate planes and the triangle with vertices (5, 0, 0), (0, 10, 0), and (0, 0, 10).","unit":26,"projection":{"x":[251.2,0.83],"y":[-2.5,1.07],"z":[90,1]},"boxes":[{"from":[0,0,0],"to":[5,10,10],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.5,"along":"-z","labels":false},{"edge":"1*0","step":2.5,"along":"-z","labels":true,"label":"y"},{"edge":"*10","step":0.2,"along":"y","labels":false},{"edge":"*10","step":1,"along":"y","labels":true,"label":"x"},{"edge":"10*","step":0.5,"along":"-y","labels":false},{"edge":"10*","step":2.5,"along":"-y","labels":true,"label":"z"}]}],"polygons":[{"points":[[5,0,0],[0,10,0],[0,0,10]],"fill":0.2},{"points":[[0,0,0],[5,0,0],[0,0,10]],"fill":0.1}]}
{{< /apfigure >}}

{{< fillin
  question="The solid $E$ bounded by $z=10-2x-y$ and situated in the first octant is given in the figure above. Find the volume of the solid. Enter the exact value."
  answer="\frac{250}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{250}{3}$"
  hint="Set $z=0$ to find the line that bounds the projection of $E$ onto the $xy$-plane."
>}}

### Simplify a calculation by changing the order of integration of a triple integral

{{< fillin
  question="Change the order of integration by integrating first with respect to $z,$ then $x,$ then $y,$ and evaluate the integral: $\int_0^1\int_1^2\int_2^3(x^2+\ln y+z)\,dx\,dy\,dz.$ Enter the exact value."
  answer="\frac{35}{6}+2\ln 2"
  answerForm="exact"
  answerDisplay="$\tfrac{35}{6}+2\ln2$"
  hint="All the limits are constants, so each variable keeps its own pair. The antiderivative of $\ln y$ comes from integration by parts."
>}}

{{< fillin
  question="Change the order of integration by integrating first with respect to $z,$ then $x,$ then $y,$ and evaluate the integral: $\int_{-1}^2\int_1^3\int_0^4\left(x^2z+\tfrac1y\right)dx\,dy\,dz.$ Enter the exact value."
  answer="64+12\ln 3"
  answerForm="exact"
  answerDisplay="$64+12\ln3$"
  hint="All the limits are constants, so each variable keeps its own pair."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A half cylinder in a box frame. Its arch reaches from y = −3 to y = 3 with greatest height z = 3, and it runs from x = 0 to x = 5.","unit":32,"projection":{"x":[203.7,0.81],"y":[-9.6,1],"z":[90,1.17]},"boxes":[{"from":[0,-3,0],"to":[5,3,3],"hidden":"dashed","ticks":[{"edge":"1*0","step":1,"along":"-z","labels":true,"label":"y"},{"edge":"*10","step":1,"along":"y","labels":true,"label":"x"},{"edge":"10*","step":1,"along":"-y","labels":true,"label":"z"}]}],"quadrics":[{"kind":"cylinder","axis":"x","r":3,"from":0,"to":5,"turn":[0,180],"mesh":[8,5]}],"circles":[{"at":[5,0,0],"r":3,"plane":"yz","from":0,"to":180,"fill":0.25}]}
{{< /apfigure >}}

{{< fillin
  question="The solid $E$ bounded by $y^2+z^2=9,\,z=0,\,x=0,$ and $x=5$ is shown in the figure above. Evaluate the integral $\iiint_E z\,dV$ by integrating first with respect to $z,$ then $y,$ and then $x.$"
  answer="90"
  answerForm="decimal"
  answerDisplay="$90$"
  hint="Solve $y^2+z^2=9$ for $z$ to find the upper limit of the inner integral."
>}}

{{< multiplechoice
  question="A circular permutation of $x,y,$ and $z$ is the arrangement of the letters in one of the following orders: $y,z,$ and $x$ or $z,x,$ and $y.$ Use a circular permutation of the variables to write a new integral, in the order $dz\,dx\,dy,$ whose value equals the value of the original integral $\int_0^1\int_1^3\int_2^4(x^2z^2+1)\,dx\,dy\,dz.$"
  answer="$\int_0^1\int_1^3\int_2^4(y^2z^2+1)\,dz\,dx\,dy$"
  hint="Write down which letter takes the place of $x,$ which of $y,$ and which of $z.$ Make the same replacement in the integrand and in the differentials."
>}}
$\int_0^1\int_2^4\int_1^3(y^2z^2+1)\,dz\,dx\,dy$
$\int_0^1\int_1^3\int_2^4(x^2z^2+1)\,dz\,dx\,dy$
$\int_0^1\int_1^3\int_2^4(y^2z^2+1)\,dz\,dx\,dy$
$\int_0^1\int_2^4\int_1^3(x^2z^2+1)\,dz\,dx\,dy$
{{< /multiplechoice >}}

*Source note:* The source has “the arrangement of the numbers” here and in the next exercise. What is arranged is the three letters $x,y,$ and $z.$

{{< multiplechoice
  question="A circular permutation of $x,y,$ and $z$ is the arrangement of the letters in one of the following orders: $y,z,$ and $x$ or $z,x,$ and $y.$ Use a circular permutation of the variables to write a new integral, in the order $dx\,dy\,dz,$ whose value equals the value of the original integral $\int_0^1\int_{-y}^y\int_0^{1-x^4-y^4}e^x\,dz\,dx\,dy.$"
  answer="$\int_0^1\int_{-z}^z\int_0^{1-y^4-z^4}e^y\,dx\,dy\,dz$"
  hint="Write down which letter takes the place of $x,$ which of $y,$ and which of $z.$ Make the same replacement in the integrand, in the limits, and in the differentials."
>}}
$\int_0^1\int_{-z}^z\int_0^{1-y^4-z^4}e^y\,dx\,dy\,dz$
$\int_0^1\int_{-z}^z\int_0^{1-y^4-z^4}e^x\,dx\,dy\,dz$
$\int_0^1\int_0^z\int_0^{1-y^4-z^4}e^y\,dx\,dy\,dz$
$\int_0^1\int_0^z\int_0^{1-y^4-z^4}e^x\,dx\,dy\,dz$
{{< /multiplechoice >}}

*Source note:* The integrands in the source’s answer to this exercise do not follow from the permutations of the variables. The answer here is worked out from the original integral.

{{< multiplechoice
  question="Set up the integral that gives the volume of the solid $E$ bounded by $y^2=x^2+z^2$ and $y=a,$ where $a>0$ and $y\ge0.$"
  answer="$V=\int_{-a}^a\int_{-\sqrt{a^2-z^2}}^{\sqrt{a^2-z^2}}\int_{\sqrt{x^2+z^2}}^a dy\,dx\,dz$"
  hint="Describe the solid between two surfaces in the $y$ direction, and then describe its projection onto the $xz$-plane."
>}}
$V=\int_{-a}^a\int_0^{\sqrt{a^2-z^2}}\int_0^a dy\,dx\,dz$
$V=\int_{-a}^a\int_{-\sqrt{a^2-z^2}}^{\sqrt{a^2-z^2}}\int_0^a dy\,dx\,dz$
$V=\int_{-a}^a\int_0^{\sqrt{a^2-z^2}}\int_{\sqrt{x^2+z^2}}^a dy\,dx\,dz$
$V=\int_{-a}^a\int_{-\sqrt{a^2-z^2}}^{\sqrt{a^2-z^2}}\int_{\sqrt{x^2+z^2}}^a dy\,dx\,dz$
{{< /multiplechoice >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The eighth of a ball with center at the origin that lies in the first octant, drawn in a box frame for radius 2.","unit":82,"projection":{"azimuth":45,"elevation":21.7},"boxes":[{"from":[0,0,0],"to":[2,2,2],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.1,"along":"-z","labels":false},{"edge":"1*0","step":0.5,"along":"-z","labels":true,"label":"y"},{"edge":"*10","step":0.1,"along":"y","labels":false},{"edge":"*10","step":0.5,"along":"y","labels":true,"label":"x"},{"edge":"10*","step":0.1,"along":"-y","labels":false},{"edge":"10*","step":0.5,"along":"-y","labels":true,"label":"z"}]}],"quadrics":[{"kind":"sphere","r":2,"from":0,"turn":[0,90],"fill":0.18}]}
{{< /apfigure >}}

*The figure is drawn for $r=2.$*

{{< multiplechoice
  question="The solid $E$ bounded by the sphere of equation $x^2+y^2+z^2=r^2$ with $r>0$ and located in the first octant is represented in the figure above. Write the triple integral that gives the volume of $E$ by integrating first with respect to $z,$ then with $y,$ and then with $x.$"
  answer="$\int_0^r\int_0^{\sqrt{r^2-x^2}}\int_0^{\sqrt{r^2-x^2-y^2}}dz\,dy\,dx$"
  hint="Note the signs of the coordinates in the first octant, and use them for the lower limits."
>}}
$\int_0^r\int_{-\sqrt{r^2-x^2}}^{\sqrt{r^2-x^2}}\int_0^{\sqrt{r^2-x^2-y^2}}dz\,dy\,dx$
$\int_0^r\int_0^{\sqrt{r^2-x^2}}\int_0^{\sqrt{r^2-x^2-y^2}}dz\,dy\,dx$
$\int_0^r\int_0^{\sqrt{r^2-x^2}}\int_{-\sqrt{r^2-x^2-y^2}}^{\sqrt{r^2-x^2-y^2}}dz\,dy\,dx$
$\int_0^r\int_{-\sqrt{r^2-x^2}}^{\sqrt{r^2-x^2}}\int_{-\sqrt{r^2-x^2-y^2}}^{\sqrt{r^2-x^2-y^2}}dz\,dy\,dx$
{{< /multiplechoice >}}

### Calculate the average value of a function of three variables

{{< fillin
  question="Find the average value of the function $f(x,y,z)=x+y+z$ over the parallelepiped determined by $x=0,\,x=1,\,y=0,\,y=3,\,z=0,$ and $z=5.$ Enter the exact value."
  answer="\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac92$"
  hint="Divide the triple integral by the volume of the box."
>}}

{{< fillin
  question="Suppose that the temperature in degrees Celsius at a point $(x,y,z)$ of a solid $E$ bounded by the coordinate planes and $x+y+z=5$ is $T(x,y,z)=xz+5z+10.$ Find the average temperature over the solid, in degrees Celsius. Enter the exact value."
  answer="\frac{35}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{35}{2}$"
  hint="Find the volume of the solid as well as the triple integral of the temperature, and divide."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 5.4: Triple Integrals](https://openstax.org/books/calculus-volume-3/pages/5-4-triple-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The three general solids, which the source draws without formulas, are formulas fitted to its drawings, and a source figure with more than one panel is drawn as separate figures, one under another. Two captions call the general solids $E$ solids and not boxes, with a note in place. The spelling of “theorem” is corrected in the sentence that introduces Fubini’s theorem. Cross-references to figures are reworded to name what they point to, and the solution to the example on the tetrahedron opens with “The following figures show.” Some long calculations are broken over more lines, and a period after one displayed set is dropped where the sentence goes on. Each checkpoint is an interactive component: the one on the solid sphere is asked in two parts, and the one on five other orders of integration asks for one of them, with “five different times” dropped from its hint. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, without the general form of the region that some instructions print. The bounds of $x$ in the exercise on $\iiint_E x^2\,dV$ are put in order, with a note in place. The exercises on a new order of integration for a box ask for the value alone. The exercises on circular permutations ask for one new integral each and speak of an arrangement of the letters, where the source has “numbers,” with a note in place, and another note says that the source’s answer to the second is wrong. The exercise on the pyramid states the equations of its lateral faces and does not ask for a proof of them. The exercise on the eighth of a sphere does not ask for the five other orders, and its caption is added. The $[\mathrm{T}]$ marker is dropped, and the graph that its exercise asks for is not asked. The answer to the exercise on $\iiint_E(x-z)\,dV$ is asked as a rounded value. Four practice questions are written for this page from the section’s own text. Instructions on the form of an answer, and hints for the practice exercises, are added. The sentences on continuity and on the order of integration over a box, and the caption of the three projections, are corrected, and the lower surface of one solid is named, each with a note in place. “Subbox” is spelled one way.</small>
