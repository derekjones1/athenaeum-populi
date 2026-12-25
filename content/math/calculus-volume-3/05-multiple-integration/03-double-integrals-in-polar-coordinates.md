---
title: Double Integrals in Polar Coordinates
description: >-
  Double integrals over polar rectangular regions and general polar regions, with areas and volumes in polar coordinates — adapted from OpenStax Calculus Volume 3, Section 5.3.
source_section: "5.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize the format of a double integral over a polar rectangular region.
- Evaluate a double integral in polar coordinates by using an iterated integral.
- Recognize the format of a double integral over a general polar region.
- Use double integrals in polar coordinates to calculate areas and volumes.
{{< /callout >}}

Double integrals are sometimes much easier to evaluate if we change rectangular coordinates to polar coordinates. However, before we describe how to make this change, we need to establish the concept of a double integral in a polar rectangular region.

## Polar Rectangular Regions of Integration

When we defined the double integral for a continuous function in rectangular coordinates—say, $g$ over a region $R$ in the $xy$-plane—we divided $R$ into subrectangles with sides parallel to the coordinate axes. These sides have either constant $x$-values and/or constant $y$-values. In polar coordinates, the shape we work with is a **polar rectangle**, whose sides have constant $r$-values and/or constant $\theta$-values. This means we can describe a polar rectangle as in the first of the three figures below, with $R=\{(r,\theta)\mid a\le r\le b,\,\alpha\le\theta\le\beta\}.$

In this section, we are looking to integrate over polar rectangles. Consider a function $f(r,\theta)$ over a polar rectangle $R.$ We divide the interval $[a,b]$ into $m$ subintervals $[r_{i-1},r_i]$ of length $\Delta r=(b-a)/m$ and divide the interval $[\alpha,\beta]$ into $n$ subintervals $[\theta_{j-1},\theta_j]$ of width $\Delta\theta=(\beta-\alpha)/n.$ This means that the circles $r=r_i$ and rays $\theta=\theta_j$ for $1\le i\le m$ and $1\le j\le n$ divide the polar rectangle $R$ into smaller polar subrectangles $R_{ij}$ (the second of the three figures below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A polar rectangle: the shaded region between the arcs r = a and r = b and between the rays θ = α and θ = β, which run from the origin O. Dashed lines join O to the inner arc. The angles α and β are measured from the ray θ = 0.","xMin":8.4,"xMax":14,"yMin":9.6,"yMax":14.2,"unit":62,"grid":false,"xAxis":false,"yAxis":false,"tickLabels":false,"circles":[{"at":[10,10],"r":1.53,"from":23,"to":108},{"at":[10,10],"r":4,"from":23,"to":108}],"segments":[{"from":[10,10],"to":[13.7,10],"arrows":"end"},{"from":[10,10],"to":[11.4084,10.5978],"dashed":true},{"from":[10,10],"to":[9.5272,11.4551],"dashed":true},{"from":[11.4084,10.5978],"to":[13.682,11.5629]},{"from":[9.5272,11.4551],"to":[8.7639,13.8042]}],"parametric":[{"x":"10+(0.8)*cos(t)","y":"10+(0.8)*sin(t)","from":"0pi/180","to":"23pi/180","arrows":"end"},{"x":"10+(0.52)*cos(t)","y":"10+(0.52)*sin(t)","from":"0pi/180","to":"108pi/180","arrows":"end"}],"areas":[{"parametric":{"x":"10+(4)*cos(t)","y":"10+(4)*sin(t)","from":"23pi/180","to":"108pi/180"},"inner":{"x":"10+(1.53)*cos(t)","y":"10+(1.53)*sin(t)","from":"23pi/180","to":"108pi/180"}}],"texts":[{"at":[10,10],"text":"O","dx":0,"dy":17,"italic":true,"anchor":"middle"},{"at":[13.3,10],"text":"\\mathit{θ} = 0","dy":18,"anchor":"middle"},{"at":[12.7615,11.1722],"text":"\\mathit{θ} = \\mathit{α}","dx":8,"dy":16},{"at":[9.1348,12.663],"text":"\\mathit{θ} = \\mathit{β}","dx":-8,"dy":0,"anchor":"end"},{"at":[10.167,11.1883],"text":"\\mathit{r} = \\mathit{a}","anchor":"middle","dy":2},{"at":[11.8614,13.6531],"text":"\\mathit{r} = \\mathit{b}","dx":4,"dy":-4},{"at":[10.9292,10.1975],"text":"α","italic":true,"dy":4},{"at":[10.2958,10.6344],"text":"β","italic":true,"dy":2,"dx":-2}]}
{{< /apfigure >}}

*A polar rectangle $R.$*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same polar rectangle cut into smaller polar rectangles by ten strips of equal width in r and fifteen equal strips in θ. One small piece, R_ij, is shaded. It lies between the arcs r = r_(i−1) and r = r_i and between the rays θ = θ_(j−1) and θ = θ_j, and a dot marks its middle point. Dashed lines continue the rays toward the origin O, and Δθ is the angle between two neighboring rays.","xMin":8.4,"xMax":14,"yMin":9.6,"yMax":14.6,"unit":62,"grid":false,"xAxis":false,"yAxis":false,"tickLabels":false,"circles":[{"at":[10,10],"r":1.53,"from":23,"to":108},{"at":[10,10],"r":1.777,"from":23,"to":108},{"at":[10,10],"r":2.024,"from":23,"to":108},{"at":[10,10],"r":2.271,"from":23,"to":108},{"at":[10,10],"r":2.518,"from":23,"to":108},{"at":[10,10],"r":2.765,"from":23,"to":108},{"at":[10,10],"r":3.012,"from":23,"to":108},{"at":[10,10],"r":3.259,"from":23,"to":108},{"at":[10,10],"r":3.506,"from":23,"to":108},{"at":[10,10],"r":3.753,"from":23,"to":108},{"at":[10,10],"r":4.0,"from":23,"to":108}],"segments":[{"from":[10,10],"to":[13.7,10],"arrows":"end"},{"from":[11.4084,10.5978],"to":[13.682,11.5629]},{"from":[11.3425,10.734],"to":[13.5097,11.9189]},{"from":[11.2634,10.8629],"to":[13.3031,12.256]},{"from":[11.172,10.9835],"to":[13.0642,12.5712]},{"from":[11.0692,11.0944],"to":[12.7953,12.8611]},{"from":[10.9559,11.1946],"to":[12.4992,13.1232]},{"from":[10.8333,11.2832],"to":[12.1786,13.3547]},{"from":[10.7025,11.3592],"to":[11.8367,13.5534]},{"from":[10.5649,11.4219],"to":[11.4768,13.7174]},{"from":[10.4217,11.4707],"to":[11.1025,13.845]},{"from":[10.2744,11.5052],"to":[10.7175,13.9351]},{"from":[10.1245,11.5249],"to":[10.3254,13.9867]},{"from":[9.9733,11.5298],"to":[9.9302,13.9994]},{"from":[9.8224,11.5197],"to":[9.5356,13.973]},{"from":[9.6732,11.4947],"to":[9.1456,13.9077]},{"from":[9.5272,11.4551],"to":[8.7639,13.8042]},{"from":[10.3866,10.1641],"to":[11.4084,10.5978],"dashed":true},{"from":[10.3685,10.2015],"to":[11.3425,10.734],"dashed":true},{"from":[10.3468,10.2369],"to":[11.2634,10.8629],"dashed":true},{"from":[10.3217,10.27],"to":[11.172,10.9835],"dashed":true},{"from":[10.2935,10.3004],"to":[11.0692,11.0944],"dashed":true},{"from":[10.2624,10.3279],"to":[10.9559,11.1946],"dashed":true},{"from":[10.2287,10.3522],"to":[10.8333,11.2832],"dashed":true},{"from":[10.1928,10.3731],"to":[10.7025,11.3592],"dashed":true},{"from":[10.1551,10.3903],"to":[10.5649,11.4219],"dashed":true},{"from":[10.1158,10.4037],"to":[10.4217,11.4707],"dashed":true},{"from":[10.0753,10.4132],"to":[10.2744,11.5052],"dashed":true},{"from":[10.0342,10.4186],"to":[10.1245,11.5249],"dashed":true},{"from":[9.9927,10.4199],"to":[9.9733,11.5298],"dashed":true},{"from":[9.9512,10.4172],"to":[9.8224,11.5197],"dashed":true},{"from":[9.9103,10.4103],"to":[9.6732,11.4947],"dashed":true},{"from":[9.8702,10.3994],"to":[9.5272,11.4551],"dashed":true},{"from":[12.1786,14.05],"to":[12.1949,13.3798],"arrows":"end"},{"from":[13.15,13.35],"to":[12.5179,13.1466],"arrows":"end"},{"from":[13.75,12.45],"to":[12.0502,12.7323],"arrows":"end"},{"from":[11.2,14.2],"to":[11.9108,12.8797],"arrows":"end"},{"from":[13.2273,10.75],"to":[13.2273,11.3399],"arrows":"end"},{"from":[12.9999,10.42],"to":[12.9999,11.243400000000001],"arrows":"end"},{"from":[9.62,10.72],"to":[10.2329,10.9931],"arrows":"end"}],"points":[{"at":[11.9802,12.7423]}],"areas":[{"parametric":{"x":"10+(3.506)*cos(t)","y":"10+(3.506)*sin(t)","from":"51.3333pi/180","to":"57.0pi/180"},"inner":{"x":"10+(3.259)*cos(t)","y":"10+(3.259)*sin(t)","from":"51.3333pi/180","to":"57.0pi/180"}}],"texts":[{"at":[10,10],"text":"O","dx":0,"dy":17,"italic":true,"anchor":"middle"},{"at":[13.3,10],"text":"\\mathit{θ} = 0","dy":18,"anchor":"middle"},{"at":[11.2,14.2],"text":"R_{ij}","italic":true,"dy":-5,"anchor":"end","dx":6},{"at":[12.1786,14.05],"text":"\\mathit{θ} = \\mathit{θ}_{\\mathit{j}}","dy":-6,"dx":-8},{"at":[13.15,13.35],"text":"\\mathit{θ} = \\mathit{θ}_{\\mathit{j}−1}","dx":4,"dy":2},{"at":[13.75,12.45],"text":"(\\mathit{r}_{\\mathit{ij}}^{∗}, \\mathit{θ}_{\\mathit{ij}}^{∗})","dx":4,"dy":6},{"at":[13.2273,10.75],"text":"\\mathit{r} = \\mathit{r}_{\\mathit{i}}","dx":-6,"dy":14},{"at":[12.9999,10.42],"text":"\\mathit{r} = \\mathit{r}_{\\mathit{i}−1}","dx":-10,"dy":14},{"at":[9.62,10.72],"text":"Δ\\mathit{θ}","anchor":"end","dx":-3,"dy":10}]}
{{< /apfigure >}}

*The polar rectangle $R$ divided into subrectangles $R_{ij}.$*

*Source note:* The source prints $r_{ij}^{*}$ for both coordinates of the point marked in this figure. The second coordinate is $\theta_{ij}^{*},$ as in the close-up that follows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Close-up of one small polar rectangle, shaded, with area ΔA = r*_ij Δr Δθ. A dot marks its middle point (r*_ij, θ*_ij). Its two straight sides point at the origin and make the angle Δθ there. The distance from the origin to its inner arc is r*_ij minus half of Δr, the distance to its outer arc is r*_ij plus half of Δr, and the distance between the arcs is Δr.","xMin":9.2,"xMax":14.4,"yMin":9.3,"yMax":14.4,"unit":62,"grid":false,"xAxis":false,"yAxis":false,"tickLabels":false,"circles":[{"at":[10,10],"r":1.53,"from":23,"to":67},{"at":[10,10],"r":4,"from":23,"to":67},{"at":[10,10],"r":0.85,"from":23,"to":67}],"segments":[{"from":[11.4084,10.5978],"to":[13.682,11.5629]},{"from":[10.5978,11.4084],"to":[11.5629,13.682]},{"from":[10,10],"to":[11.4084,10.5978],"dashed":true},{"from":[10,10],"to":[10.5978,11.4084],"dashed":true},{"from":[10.1016,9.7607],"to":[11.51,10.3585],"arrows":true},{"from":[11.51,10.3585],"to":[13.7836,11.3236],"arrows":true},{"from":[9.7607,10.1016],"to":[11.3236,13.7836],"arrows":true},{"from":[10.0313,9.9264],"to":[10.1563,9.6318]},{"from":[11.4397,10.5242],"to":[11.5647,10.2296]},{"from":[13.7133,11.4893],"to":[13.8383,11.1947]},{"from":[9.9264,10.0313],"to":[9.6318,10.1563]},{"from":[11.4893,13.7133],"to":[11.1947,13.8383]},{"from":[13.6,13.05],"to":[12.1136,11.8901],"arrows":"end"},{"from":[13.1,13.85],"to":[12.1548,12.758],"arrows":"end"}],"points":[{"at":[12.0436,11.8401]}],"areas":[{"parametric":{"x":"10+(4)*cos(t)","y":"10+(4)*sin(t)","from":"23pi/180","to":"67pi/180"},"inner":{"x":"10+(1.53)*cos(t)","y":"10+(1.53)*sin(t)","from":"23pi/180","to":"67pi/180"}}],"texts":[{"at":[13.0,13.85],"text":"Δ\\mathit{A} = \\mathit{r}_{\\mathit{ij}}^{∗}Δ\\mathit{r}Δ\\mathit{θ}","dy":-6,"dx":-14},{"at":[13.6,13.05],"text":"(\\mathit{r}_{\\mathit{ij}}^{∗}, \\mathit{θ}_{\\mathit{ij}}^{∗})","dx":3,"dy":0},{"at":[10.7071,10.7071],"text":"Δ\\mathit{θ}","dy":3,"dx":0},{"at":[12.6905,10.7509],"text":"Δ\\mathit{r}","dx":2,"dy":12},{"at":[10.8495,9.9695],"text":"\\mathit{r}_{\\mathit{ij}}^{∗} − \\frac{Δ\\mathit{r}}{2}","dx":0,"dy":18},{"at":[10.4501,11.9817],"text":"\\mathit{r}_{\\mathit{ij}}^{∗} + \\frac{Δ\\mathit{r}}{2}","dx":-4,"dy":0,"anchor":"end"}]}
{{< /apfigure >}}

*Close-up of a subrectangle.*

As before, we need to find the area $\Delta A$ of the polar subrectangle $R_{ij}$ and the “polar” volume of the thin box above $R_{ij}.$ Recall that, in a circle of radius $r,$ the length $s$ of an arc subtended by a central angle of $\theta$ radians is $s=r\theta.$ Notice that the polar rectangle $R_{ij}$ looks a lot like a trapezoid with parallel sides $r_{i-1}\Delta\theta$ and $r_i\Delta\theta$ and with a width $\Delta r.$ Hence the area of the polar subrectangle $R_{ij}$ is

$$\Delta A=\tfrac{1}{2}\Delta r(r_{i-1}\Delta\theta+r_i\Delta\theta).$$

Simplifying and letting $r_{ij}^{*}=\tfrac{1}{2}(r_{i-1}+r_i),$ we have $\Delta A=r_{ij}^{*}\Delta r\Delta\theta.$ Therefore, the polar volume of the thin box above $R_{ij}$ (the figure below) is

$$f(r_{ij}^{*},\theta_{ij}^{*})\Delta A=f(r_{ij}^{*},\theta_{ij}^{*})r_{ij}^{*}\Delta r\Delta\theta.$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A surface f(r, θ) above the xy-plane on x-, y-, and z-axes. In the plane below it, part of a ring centered at the origin is cut into small polar rectangles, with Δr the width of a strip in r and Δθ the angle of a strip in θ. Dashed lines rise from the corners of one of them, whose middle point is marked (r*_ij, θ*_ij), to the shaded piece of the surface directly above it.","unit":46,"projection":{"x":[222,0.72],"y":[0,1],"z":[90,0.95]},"axes":{"x":[0,6.6],"y":[0,6.4],"z":[0,6.6]},"circles":[{"at":[0,0,0],"r":3,"plane":"xy","from":20,"to":70},{"at":[0,0,0],"r":3.7,"plane":"xy","from":20,"to":70},{"at":[0,0,0],"r":4.4,"plane":"xy","from":20,"to":70},{"at":[0,0,0],"r":5.1,"plane":"xy","from":20,"to":70}],"segments":[{"from":[2.8191,1.0261,0],"to":[4.7924,1.7443,0]},{"from":[2.5302,1.6119,0],"to":[4.3013,2.7402,0]},{"from":[2.1213,2.1213,0],"to":[3.6062,3.6062,0]},{"from":[1.6119,2.5302,0],"to":[2.7402,4.3013,0]},{"from":[1.0261,2.8191,0],"to":[1.7443,4.7924,0]},{"from":[2.6163,2.6163,0],"to":[2.6163,2.6163,4.7308],"dashed":true,"width":"thin"},{"from":[1.988,3.1205,0],"to":[1.988,3.1205,4.5861],"dashed":true,"width":"thin"},{"from":[3.1113,3.1113,0],"to":[3.1113,3.1113,4.7556],"dashed":true,"width":"thin"},{"from":[2.3641,3.7109,0],"to":[2.3641,3.7109,4.5835],"dashed":true,"width":"thin"},{"from":[4.35,5.3,0],"to":[2.535,3.1585,0],"width":"thin"}],"curves":[{"x":"(2.9+(1.9+0.18cos(3t)+0.14sin(5t))*cos(t))","y":"(2.9+(2.5+0.2sin(2t)+0.15cos(5t))*sin(t))","z":"4.6+0.15*(2.9+(1.9+0.18cos(3t)+0.14sin(5t))*cos(t))-0.1*(2.9+(2.5+0.2sin(2t)+0.15cos(5t))*sin(t))","from":0,"to":"2pi"}],"surfaces":[{"x":"u*cos(v)","y":"u*sin(v)","z":"4.6+0.15*u*cos(v)-0.1*u*sin(v)","u":[3.7,4.4],"v":["45.0pi/180","57.5pi/180"],"samples":[8,8],"fill":0.45}],"points":[{"at":[2.535,3.1585,0]}],"texts":[{"at":[2.9,5.4,4.6],"text":"\\mathit{f}(\\mathit{r}, \\mathit{θ})","dx":6,"dy":-18},{"at":[4.35,5.3,0],"text":"(\\mathit{r}_{\\mathit{ij}}^{∗}, \\mathit{θ}_{\\mathit{ij}}^{∗})","dx":4,"dy":6},{"at":[1.3852,3.8058,0],"text":"Δ\\mathit{r}","dy":-7,"anchor":"middle"},{"at":[3.9774,3.1922,0],"text":"Δ\\mathit{θ}","dx":0,"dy":18}]}
{{< /apfigure >}}

*Finding the volume of the thin box above polar rectangle $R_{ij}.$*

Using the same idea for all the subrectangles and summing the volumes of the rectangular boxes, we obtain a double Riemann sum as

$$\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})r_{ij}^{*}\Delta r\Delta\theta.$$

As we have seen before, we obtain a better approximation to the polar volume of the solid above the region $R$ when we let $m$ and $n$ become larger. Hence, we define the polar volume as the limit of the double Riemann sum,

$$V=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})r_{ij}^{*}\Delta r\Delta\theta.$$

This becomes the expression for the double integral.

{{< callout type="info" >}}
**Definition.** The double integral of the function $f(r,\theta)$ over the polar rectangular region $R$ in the $r\theta$-plane is defined as

$$\begin{aligned}\iint_R f(r,\theta)\,dA&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})\Delta A\\[4pt]&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})r_{ij}^{*}\Delta r\Delta\theta.\end{aligned}$$
{{< /callout >}}

Again, just as in [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/), the double integral over a polar rectangular region can be expressed as an iterated integral in polar coordinates. Hence,

$$\iint_R f(r,\theta)\,dA=\iint_R f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=a}^{r=b}f(r,\theta)\,r\,dr\,d\theta.$$

Notice that the expression for $dA$ is replaced by $r\,dr\,d\theta$ when working in polar coordinates. Another way to look at the polar double integral is to change the double integral in rectangular coordinates by substitution. When the function $f$ is given in terms of $x$ and $y,$ using $x=r\cos\theta,$ $y=r\sin\theta,$ and $dA=r\,dr\,d\theta$ changes it to

$$\iint_R f(x,y)\,dA=\iint_R f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta.$$

Note that all the properties listed in [Double Integrals over Rectangular Regions](/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/) for the double integral in rectangular coordinates hold true for the double integral in polar coordinates as well, so we can use them without hesitation.

### Example: Sketching a Polar Rectangular Region

Sketch the polar rectangular region $R=\{(r,\theta)\mid 1\le r\le3,\,0\le\theta\le\pi\}.$

**Solution**

As we can see from the figure below, $r=1$ and $r=3$ are circles of radius $1$ and $3$ and $0\le\theta\le\pi$ covers the entire top half of the plane. Hence the region $R$ looks like a semicircular band.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The upper half of a ring, shaded and labeled R. Its inner edge is the upper half of the circle x² + y² = 1, and its outer edge is the upper half of the circle x² + y² = 9.","xMin":-3.6,"xMax":3.6,"yMin":-1.4,"yMax":4.3,"unit":46,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1,"from":0,"to":180},{"at":[0,0],"r":3,"from":0,"to":180}],"areas":[{"parametric":{"r":"3","from":0,"to":"pi"},"inner":{"r":"1","from":0,"to":"pi"}}],"segments":[{"from":[0.4,-0.32],"to":[0.4,0.6],"arrows":"end"}],"texts":[{"at":[0.7,3.25],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 9"},{"at":[0.2,-0.75],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 1"},{"at":[-1.6,1.4],"text":"R","italic":true}]}
{{< /apfigure >}}

*The polar region $R$ lies between two semicircles.*

Now that we have sketched a polar rectangular region, let us demonstrate how to evaluate a double integral over this region by using polar coordinates.

### Example: Evaluating a Double Integral over a Polar Rectangular Region

Evaluate the integral $\iint_R 3x\,dA$ over the region $R=\{(r,\theta)\mid 1\le r\le2,\,0\le\theta\le\pi\}.$

**Solution**

First we sketch a figure similar to the one in the previous example but with outer radius $2.$ From the figure we can see that we have

$$\begin{aligned}\iint_R 3x\,dA&=\int_{\theta=0}^{\theta=\pi}\int_{r=1}^{r=2}3r\cos\theta\,r\,dr\,d\theta&&\text{Use the correct limits.}\\[4pt]&=\int_{\theta=0}^{\theta=\pi}\cos\theta\left[r^3\Big|_{r=1}^{r=2}\right]d\theta&&\text{Integrate over }r\text{ first.}\\[4pt]&=\int_{\theta=0}^{\theta=\pi}7\cos\theta\,d\theta=7\sin\theta\Big|_{\theta=0}^{\theta=\pi}=0.\end{aligned}$$

{{< fillin
  question="Sketch the region $R=\{(r,\theta)\mid 1\le r\le2,\,-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}\}$ on paper, and evaluate $\iint_R x\,dA.$ Enter the exact value."
  answer="\frac{14}{3}"
  answerForm="decimal-or-fraction"
  hint="Follow the steps in the previous example."
>}}

### Example: Evaluating a Double Integral by Converting from Rectangular Coordinates

Evaluate the integral $\iint_R(1-x^2-y^2)\,dA$ where $R$ is the unit disk on the $xy$-plane.

**Solution**

The region $R$ is a unit disk, so we can describe it as $R=\{(r,\theta)\mid 0\le r\le1,\,0\le\theta\le2\pi\}.$

Using the conversion $x=r\cos\theta,$ $y=r\sin\theta,$ and $dA=r\,dr\,d\theta,$ we have

$$\begin{aligned}\iint_R(1-x^2-y^2)\,dA&=\int_0^{2\pi}\int_0^1(1-r^2)\,r\,dr\,d\theta=\int_0^{2\pi}\int_0^1(r-r^3)\,dr\,d\theta\\[4pt]&=\int_0^{2\pi}\left[\tfrac{r^2}{2}-\tfrac{r^4}{4}\right]_0^1d\theta=\int_0^{2\pi}\tfrac{1}{4}\,d\theta=\tfrac{\pi}{2}.\end{aligned}$$

### Example: Evaluating a Double Integral over Half of an Annulus by Converting from Rectangular Coordinates

Evaluate the integral $\iint_R(x+y)\,dA$ where $R=\{(x,y)\mid 1\le x^2+y^2\le4,\,x\le0\}.$

**Solution**

We can see that $R$ is an annular region that can be converted to polar coordinates and described as $R=\{(r,\theta)\mid 1\le r\le2,\,\tfrac{\pi}{2}\le\theta\le\tfrac{3\pi}{2}\}$ (see the following graph).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The left halves of the circles x² + y² = 1 and x² + y² = 4, both ending on the y-axis. The region between them, where x ≤ 0, is shaded and labeled R.","xMin":-3.4,"xMax":3.4,"yMin":-3,"yMax":3,"unit":50,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1,"from":90,"to":270},{"at":[0,0],"r":2,"from":90,"to":270}],"areas":[{"parametric":{"r":"2","from":"pi/2","to":"3pi/2"},"inner":{"r":"1","from":"pi/2","to":"3pi/2"}}],"segments":[{"from":[0.45,0.45],"to":[-0.86,0.45],"arrows":"end"}],"texts":[{"at":[-1.45,1.75],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 4","anchor":"end"},{"at":[0.5,0.45],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 1","dy":5},{"at":[-1.6,-1.9],"text":"\\mathit{x} ≤ 0","anchor":"end"},{"at":[-1.35,0.65],"text":"R","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The annular region of integration $R.$*

Hence, using the conversion $x=r\cos\theta,$ $y=r\sin\theta,$ and $dA=r\,dr\,d\theta,$ we have

$$\begin{aligned}\iint_R(x+y)\,dA&=\int_{\theta=\pi/2}^{\theta=3\pi/2}\int_{r=1}^{r=2}(r\cos\theta+r\sin\theta)\,r\,dr\,d\theta\\[4pt]&=\left(\int_{r=1}^{r=2}r^2\,dr\right)\left(\int_{\pi/2}^{3\pi/2}(\cos\theta+\sin\theta)\,d\theta\right)\\[4pt]&=\left[\tfrac{r^3}{3}\right]_1^2\left[\sin\theta-\cos\theta\right]\Big|_{\pi/2}^{3\pi/2}\\[4pt]&=-\tfrac{14}{3}.\end{aligned}$$

{{< fillin
  question="Evaluate the integral $\iint_R(4-x^2-y^2)\,dA$ where $R$ is the disk of radius $2$ centered at the origin of the $xy$-plane. Enter the exact value."
  answer="8\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Follow the steps in the previous example."
>}}

*Source note:* The source calls the region a circle and does not say where its center is. The region of integration is the disk inside the circle, centered at the origin.

## General Polar Regions of Integration

To evaluate the double integral of a continuous function by iterated integrals over general polar regions, we consider two types of regions, analogous to Type I and Type II as discussed for rectangular coordinates in [Double Integrals over General Regions](/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/). It is more common to write polar equations as $r=f(\theta)$ than $\theta=f(r),$ so we describe a general polar region as $D=\{(r,\theta)\mid\alpha\le\theta\le\beta,\,h_1(\theta)\le r\le h_2(\theta)\}$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A general polar region D, shaded. Its two straight sides lie on the rays θ = α and θ = β from the origin O. Its inner edge is the wavy curve r = h₁(θ) and its outer edge is the wavy curve r = h₂(θ). A double arrow crosses the region from the inner edge to the outer edge. The angles α and β are measured from the ray θ = 0.","xMin":8.4,"xMax":14,"yMin":9.4,"yMax":14.4,"unit":62,"grid":false,"xAxis":false,"yAxis":false,"tickLabels":false,"segments":[{"from":[10,10],"to":[13.7,10],"arrows":"end"},{"from":[10,10],"to":[11.3373,10.5676],"dashed":true},{"from":[10,10],"to":[9.6004,11.2299],"dashed":true},{"from":[11.3373,10.5676],"to":[13.4709,11.4733]},{"from":[9.6004,11.2299],"to":[8.9502,13.2309]},{"from":[10.0554,11.0579],"to":[10.2231,14.2567],"arrows":true},{"from":[11.5,9.75],"to":[10.9095,11.0839],"arrows":"end"}],"parametric":[{"x":"10+(1.0384+12.9634*t-20.2627*t^2+13.571*t^3-3.2455*t^4-0.4704*exp(-(((t-1.06)/0.13)^2)))*cos(t)","y":"10+(1.0384+12.9634*t-20.2627*t^2+13.571*t^3-3.2455*t^4-0.4704*exp(-(((t-1.06)/0.13)^2)))*sin(t)","from":"23pi/180","to":"108pi/180"},{"x":"10+(0.835+2.492*t-2.585*t^2+0.467*t^3+0.144*t^4)*cos(t)","y":"10+(0.835+2.492*t-2.585*t^2+0.467*t^3+0.144*t^4)*sin(t)","from":"23pi/180","to":"108pi/180"},{"x":"10+(0.8)*cos(t)","y":"10+(0.8)*sin(t)","from":"0pi/180","to":"23pi/180","arrows":"end"},{"x":"10+(0.52)*cos(t)","y":"10+(0.52)*sin(t)","from":"0pi/180","to":"108pi/180","arrows":"end"}],"areas":[{"parametric":{"x":"10+(1.0384+12.9634*t-20.2627*t^2+13.571*t^3-3.2455*t^4-0.4704*exp(-(((t-1.06)/0.13)^2)))*cos(t)","y":"10+(1.0384+12.9634*t-20.2627*t^2+13.571*t^3-3.2455*t^4-0.4704*exp(-(((t-1.06)/0.13)^2)))*sin(t)","from":"23pi/180","to":"108pi/180"},"inner":{"x":"10+(0.835+2.492*t-2.585*t^2+0.467*t^3+0.144*t^4)*cos(t)","y":"10+(0.835+2.492*t-2.585*t^2+0.467*t^3+0.144*t^4)*sin(t)","from":"23pi/180","to":"108pi/180"}}],"texts":[{"at":[10,10],"text":"O","dx":0,"dy":17,"italic":true,"anchor":"middle"},{"at":[13.4,10],"text":"\\mathit{θ} = 0","dy":18,"anchor":"middle"},{"at":[12.6695,11.1331],"text":"\\mathit{θ} = \\mathit{α}","dx":8,"dy":16},{"at":[9.2584,12.2825],"text":"\\mathit{θ} = \\mathit{β}","dx":-8,"dy":0,"anchor":"end"},{"at":[11.5,9.75],"text":"\\mathit{r} = \\mathit{h}_{1}(\\mathit{θ})","dy":14,"dx":0,"anchor":"middle"},{"at":[12.1529,13.1918],"text":"\\mathit{r} = \\mathit{h}_{2}(\\mathit{θ})","dx":6,"dy":-4},{"at":[10.9292,10.1975],"text":"α","italic":true,"dy":4},{"at":[10.2958,10.6344],"text":"β","italic":true,"dy":2,"dx":-2},{"at":[11.2206,12.2957],"text":"D","italic":true}]}
{{< /apfigure >}}

*A general polar region between $\alpha\le\theta\le\beta$ and $h_1(\theta)\le r\le h_2(\theta).$*

{{< callout type="info" >}}
**Double Integrals over General Polar Regions**

If $f(r,\theta)$ is continuous on a general polar region $D$ as described above, then

$$\iint_D f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=h_1(\theta)}^{r=h_2(\theta)}f(r,\theta)\,r\,dr\,d\theta.$$
{{< /callout >}}

### Example: Evaluating a Double Integral over a General Polar Region

Evaluate the integral $\iint_D r^2\cdot\sin\theta\cdot r\,dr\,d\theta$ where $D$ is the region bounded by the polar axis and the upper half of the cardioid $r=1+\cos\theta.$

**Solution**

We can describe the region $D$ as $\{(r,\theta)\mid 0\le\theta\le\pi,\,0\le r\le1+\cos\theta\}$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The upper half of the cardioid r = 1 + cos θ on a polar grid with rings at 0.5, 1.0, 1.5, and 2.0. It runs from the point 2.0 on the polar axis over the top and back to the pole. The region D between it and the polar axis is shaded.","xMin":-2.25,"xMax":2.25,"yMin":-2.25,"yMax":2.25,"unit":70,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","xMarks":[{"at":0.5,"label":"0.5","italic":false},{"at":1,"label":"1.0","italic":false},{"at":1.5,"label":"1.5","italic":false},{"at":2,"label":"2.0","italic":false}],"circles":[{"at":[0,0],"r":0.5,"faint":true},{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":1.5,"faint":true},{"at":[0,0],"r":2,"faint":true}],"segments":[{"from":[-1.4142,-1.4142],"to":[1.4142,1.4142],"faint":true},{"from":[-1.4142,1.4142],"to":[1.4142,-1.4142],"faint":true}],"parametric":[{"r":"1+cos(theta)","from":0,"to":"pi"}],"areas":[{"parametric":{"r":"1+cos(theta)","from":0,"to":"pi"},"toPole":true}],"texts":[{"at":[1.75,1.25],"text":"\\mathit{r} = 1 + cos \\mathit{θ}"},{"at":[0.95,0.6],"text":"D","italic":true}]}
{{< /apfigure >}}

*The region $D$ is the top half of a cardioid.*

Hence, we have

$$\begin{aligned}\iint_D r^2\cdot\sin\theta\cdot r\,dr\,d\theta&=\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=1+\cos\theta}r^3\cdot\sin\theta\,dr\,d\theta\\[4pt]&=\tfrac{1}{4}\int_{\theta=0}^{\theta=\pi}\left[r^4\right]_{r=0}^{r=1+\cos\theta}\sin\theta\,d\theta\\[4pt]&=\tfrac{1}{4}\int_{\theta=0}^{\theta=\pi}(1+\cos\theta)^4\sin\theta\,d\theta\\[4pt]&=-\tfrac{1}{4}\left[\tfrac{(1+\cos\theta)^5}{5}\right]_0^{\pi}=\tfrac{8}{5}.\end{aligned}$$

{{< fillin
  question="Evaluate the integral $\iint_D r^2\sin^2(2\theta)\,r\,dr\,d\theta$ where $D=\{(r,\theta)\mid-\tfrac{\pi}{4}\le\theta\le\tfrac{\pi}{4},\,0\le r\le2\sqrt{\cos2\theta}\}.$ Enter the exact value."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Graph the region and follow the steps in the previous example."
>}}

## Polar Areas and Volumes

As in rectangular coordinates, if a solid $S$ is bounded by the surface $z=f(r,\theta),$ as well as by the surfaces $r=a,$ $r=b,$ $\theta=\alpha,$ and $\theta=\beta,$ we can find the volume $V$ of $S$ by double integration, as

$$V=\iint_R f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=a}^{r=b}f(r,\theta)\,r\,dr\,d\theta.$$

If the base of the solid can be described as $D=\{(r,\theta)\mid\alpha\le\theta\le\beta,\,h_1(\theta)\le r\le h_2(\theta)\},$ then the double integral for the volume becomes

$$V=\iint_D f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=h_1(\theta)}^{r=h_2(\theta)}f(r,\theta)\,r\,dr\,d\theta.$$

We illustrate this idea with some examples.

### Example: Finding a Volume Using a Double Integral

Find the volume of the solid that lies under the paraboloid $z=1-x^2-y^2$ and above the unit disk on the $xy$-plane (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The paraboloid z = 1 − x² − y² in a box with x and y from −1 to 1 and z from 0 to 1. It is a dome whose highest point is at z = 1, above the center of the base, and whose lower edge is the circle of radius 1 at z = 0.","unit":64,"projection":{"x":[-8.1,2.0],"y":[30,1.05],"z":[90,2.15]},"boxes":[{"from":[-1,-1,0],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.2,"along":"-y","from":-1,"to":-1,"offset":[2,20]},{"edge":"*00","step":0.2,"along":"-y","from":-0.6,"to":-0.6},{"edge":"*00","step":0.2,"along":"-y","from":-0.2,"to":-0.2},{"edge":"*00","step":0.2,"along":"-y","from":0.2,"to":0.2},{"edge":"*00","step":0.2,"along":"-y","from":0.6,"to":0.6},{"edge":"*00","step":0.2,"along":"-y","from":1,"to":1,"offset":[-9,20]},{"edge":"1*0","step":0.2,"along":"x","from":-1,"to":-1},{"edge":"1*0","step":0.2,"along":"x","from":-0.6,"to":-0.6},{"edge":"1*0","step":0.2,"along":"x","from":-0.2,"to":-0.2},{"edge":"1*0","step":0.2,"along":"x","from":0.2,"to":0.2},{"edge":"1*0","step":0.2,"along":"x","from":0.6,"to":0.6},{"edge":"1*0","step":0.2,"along":"x","from":1,"to":1},{"edge":"*00","step":0.1,"along":"-y","labels":false,"length":2.5,"label":"x","labelOffset":[-6,30]},{"edge":"1*0","step":0.1,"along":"x","labels":false,"length":2.5,"label":"y","labelOffset":[42,20]},{"edge":"00*","step":0.2,"along":"-x"},{"edge":"00*","step":0.1,"along":"-x","labels":false,"length":2.5,"label":"z","labelOffset":[-32,0]}]}],"quadrics":[{"kind":"paraboloid","at":[0,0,1],"a":1,"b":1,"c":-1,"to":0,"mesh":[24,10],"samples":[36,9]}],"texts":[{"at":[0,0,1],"text":"\\mathit{z} = 1 − \\mathit{x}^{2} − \\mathit{y}^{2}","dy":-12,"anchor":"middle"}]}
{{< /apfigure >}}

*The paraboloid $z=1-x^2-y^2.$*

**Solution**

By the method of double integration, we can see that the volume is the iterated integral of the form $\iint_R(1-x^2-y^2)\,dA$ where $R=\{(r,\theta)\mid 0\le r\le1,\,0\le\theta\le2\pi\}.$

This integration was shown before in the first example on converting from rectangular coordinates, so the volume is $\tfrac{\pi}{2}$ cubic units.

### Example: Finding a Volume Using Double Integration

Find the volume of the solid that lies under the paraboloid $z=4-x^2-y^2$ and above the disk $(x-1)^2+y^2\le1$ on the $xy$-plane. See the paraboloid in the figure below intersecting the cylinder $(x-1)^2+y^2=1$ above the $xy$-plane.

{{< apfigure kind="space" >}}
{"ariaLabel":"The paraboloid z = 4 − x² − y², a dome above the disk of radius 2 in the xy-plane, with the cylinder (x − 1)² + y² = 1 standing inside its front part and rising through it. The base of the cylinder is a disk that touches the origin and reaches x = 2 on the edge of the dome.","unit":46,"projection":{"x":[218,0.75],"y":[-9.3,1],"z":[90,0.92]},"axes":{"x":[0,4.2],"y":[0,3.1],"z":[0,5.3]},"quadrics":[{"kind":"paraboloid","at":[0,0,4],"a":1,"b":1,"c":-1,"to":0,"fill":0.08,"opaque":"glass"},{"kind":"cylinder","at":[1,0,0],"r":1,"from":0,"to":4.1}],"circles":[{"at":[0,0,0],"r":2,"plane":"xy","fill":0.08,"hidden":"omit"},{"at":[1,0,0],"r":1,"plane":"xy"}],"segments":[{"from":[0,1.95,3.95],"to":[0,1.12,2.75],"arrows":"end","width":"thin","hidden":"show"},{"from":[2.9,1.5,0],"to":[1.8,0.62,0],"arrows":"end","width":"thin","hidden":"show"}],"curves":[{"x":"1+cos(t)","y":"sin(t)","z":"2-2cos(t)","hidden":"omit","from":0,"to":"2pi"}],"texts":[{"at":[0,1.95,3.95],"text":"\\mathit{z} = 4 − \\mathit{x}^{2} − \\mathit{y}^{2}","dx":0,"dy":-6},{"at":[2,0,0],"text":"2","dx":2,"dy":20},{"at":[0,0,0],"text":"0","dx":4,"dy":14},{"at":[2.9,1.5,0],"text":"(\\mathit{x} − 1)^{2} + \\mathit{y}^{2} = 1","dx":6,"dy":14,"anchor":"middle"}]}
{{< /apfigure >}}

*Finding the volume of a solid with a paraboloid cap and a circular base.*

*Source note:* The source writes the disk with an equals sign, which describes only the circle around it.

**Solution**

First change the circle $(x-1)^2+y^2=1,$ the edge of the disk, to polar coordinates. Expanding the square term, we have $x^2-2x+1+y^2=1.$ Then simplify to get $x^2+y^2=2x,$ which in polar coordinates becomes $r^2=2r\cos\theta$ and then either $r=0$ or $r=2\cos\theta.$ Similarly, the equation of the paraboloid changes to $z=4-r^2.$ Therefore we can describe the disk $(x-1)^2+y^2\le1$ on the $xy$-plane as the region

$$D=\{(r,\theta)\mid-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2},\,0\le r\le2\cos\theta\}.$$

Hence the volume of the solid below the paraboloid $z=4-x^2-y^2$ and above $r=2\cos\theta$ is

$$\begin{aligned}V&=\iint_D f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=-\pi/2}^{\theta=\pi/2}\int_{r=0}^{r=2\cos\theta}(4-r^2)\,r\,dr\,d\theta\\[4pt]&=\int_{\theta=-\pi/2}^{\theta=\pi/2}\left[4\tfrac{r^2}{2}-\tfrac{r^4}{4}\Big|_0^{2\cos\theta}\right]d\theta\\[4pt]&=\int_{-\pi/2}^{\pi/2}\left[8\cos^2\theta-4\cos^4\theta\right]d\theta\\[4pt]&=\left[\tfrac{5}{2}\theta+\sin2\theta-\tfrac{1}{8}\sin4\theta\right]_{-\pi/2}^{\pi/2}=\tfrac{5}{2}\pi.\end{aligned}$$

Notice in the next example that integration is not always easy with polar coordinates. Complexity of integration depends on the function and also on the region over which we need to perform the integration. If the region has a more natural expression in polar coordinates or if $f$ has a simpler antiderivative in polar coordinates, then the change to polar coordinates is appropriate; otherwise, use rectangular coordinates.

### Example: Finding a Volume over a Triangle Using a Double Integral

Find the volume of the region that lies under the paraboloid $z=x^2+y^2$ and above the triangle enclosed by the lines $y=x,$ $x=0,$ and $x+y=2$ in the $xy$-plane (the three figures below).

**Solution**

First examine the region over which we need to set up the double integral and the accompanying paraboloid.

{{< apfigure kind="space" >}}
{"ariaLabel":"A paraboloid opening upward, a bowl with its lowest point at the bottom and a circular rim.","unit":62,"projection":{"azimuth":30,"elevation":33},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"c":1,"to":4,"mesh":[24,10]}]}
{{< /apfigure >}}

*The paraboloid.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The triangle D, shaded, between the lines x = 0, y = x, and x + y = 2 in the xy-plane. The lines y = x and x + y = 2 cross at (1, 1). A vertical double arrow inside D runs from the line y = x up to the line x + y = 2.","xMin":-1.4,"xMax":4.1,"yMin":-1.3,"yMax":4.2,"unit":54,"grid":false,"tickLabels":false,"areas":[{"top":{"line":{"slope":-1,"intercept":2}},"bottom":{"line":{"slope":1,"intercept":0}},"from":0,"to":1}],"segments":[{"from":[-1,3],"to":[3,-1]},{"from":[0,0],"to":[4,4]},{"from":[0.62,0.62],"to":[0.62,1.38],"arrows":true}],"points":[{"at":[1,1],"label":"(1, 1)","labelSide":"e","labelNudge":[8,0]}],"texts":[{"at":[0.25,2.95],"text":"\\mathit{x} + \\mathit{y} = 2"},{"at":[3,2.5],"text":"\\mathit{y} = \\mathit{x}"},{"at":[-0.12,1],"text":"\\mathit{x} = 0","anchor":"end","dy":4},{"at":[0.14,0.95],"text":"D","italic":true}]}
{{< /apfigure >}}

*The given triangle, with its sides in rectangular coordinates.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same triangle D, shaded, with its edges labeled in polar coordinates: θ = π/2 along the y-axis, θ = π/4 along the line y = x, and r = 2/(cos θ + sin θ) along the line that joins the two axes. The positive x-axis is θ = 0. A double arrow inside D runs from the origin out to the line r = 2/(cos θ + sin θ).","xMin":-1.4,"xMax":4.1,"yMin":-1.3,"yMax":4.2,"unit":54,"grid":false,"tickLabels":false,"areas":[{"top":{"line":{"slope":-1,"intercept":2}},"bottom":{"line":{"slope":1,"intercept":0}},"from":0,"to":1}],"segments":[{"from":[0,0],"to":[4,4]},{"from":[0,2],"to":[2,0]},{"from":[0.03,0.06],"to":[0.66,1.32],"arrows":true}],"texts":[{"at":[0.3,2.95],"text":"\\mathit{r} = \\frac{2}{cos \\mathit{θ} + sin \\mathit{θ}}"},{"at":[2.55,1.9],"text":"\\mathit{θ} = \\frac{π}{4}"},{"at":[-0.15,1.9],"text":"\\mathit{θ} = \\frac{π}{2}","anchor":"end"},{"at":[1.6,0],"text":"\\mathit{θ} = 0","dy":20,"anchor":"middle"},{"at":[0.1,1.25],"text":"D","italic":true}]}
{{< /apfigure >}}

*The same triangle, with its sides in polar coordinates. We want the volume of the solid under the paraboloid and above this triangle.*

The region $D$ is $\{(x,y)\mid 0\le x\le1,\,x\le y\le2-x\}.$ Converting the lines $y=x,$ $x=0,$ and $x+y=2$ in the $xy$-plane to functions of $r$ and $\theta,$ we have $\theta=\pi/4,$ $\theta=\pi/2,$ and $r=2/(\cos\theta+\sin\theta),$ respectively. Graphing the region on the $xy$-plane, we see that it looks like $D=\{(r,\theta)\mid\pi/4\le\theta\le\pi/2,\,0\le r\le2/(\cos\theta+\sin\theta)\}.$ Now converting the equation of the surface gives $z=x^2+y^2=r^2.$ Therefore, the volume of the solid is given by the double integral

$$\begin{aligned}V&=\iint_D f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\pi/4}^{\theta=\pi/2}\int_{r=0}^{r=2/(\cos\theta+\sin\theta)}r^2\,r\,dr\,d\theta\\[4pt]&=\int_{\pi/4}^{\pi/2}\left[\tfrac{r^4}{4}\right]_0^{2/(\cos\theta+\sin\theta)}d\theta\\[4pt]&=\tfrac{1}{4}\int_{\pi/4}^{\pi/2}\left(\tfrac{2}{\cos\theta+\sin\theta}\right)^4d\theta=\tfrac{16}{4}\int_{\pi/4}^{\pi/2}\left(\tfrac{1}{\cos\theta+\sin\theta}\right)^4d\theta\\[4pt]&=4\int_{\pi/4}^{\pi/2}\left(\tfrac{1}{\cos\theta+\sin\theta}\right)^4d\theta.\end{aligned}$$

As you can see, this integral is very complicated. So, we can instead evaluate this double integral in rectangular coordinates as

$$V=\int_0^1\int_x^{2-x}(x^2+y^2)\,dy\,dx.$$

Evaluating gives

$$\begin{aligned}V&=\int_0^1\int_x^{2-x}(x^2+y^2)\,dy\,dx=\int_0^1\left[x^2y+\tfrac{y^3}{3}\right]\Big|_x^{2-x}dx\\[4pt]&=\int_0^1\left(\tfrac{8}{3}-4x+4x^2-\tfrac{8x^3}{3}\right)dx\\[4pt]&=\left[\tfrac{8x}{3}-2x^2+\tfrac{4x^3}{3}-\tfrac{2x^4}{3}\right]\Big|_0^1=\tfrac{4}{3}.\end{aligned}$$

To answer the question of how the formulas for the volumes of different standard solids such as a sphere, a cone, or a cylinder are found, we want to demonstrate an example and find the volume of an arbitrary cone.

### Example: Finding the Volume of a Cone Using a Double Integral

Use polar coordinates to find the volume inside the cone $z=2-\sqrt{x^2+y^2}$ and above the $xy$-plane.

**Solution**

The region $D$ for the integration is the base of the cone, which appears to be a circle on the $xy$-plane (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The cone z = 2 − √(x² + y²) on x-, y-, and z-axes. Its tip is at z = 2 on the z-axis, and its base is the circle x² + y² = 4 in the xy-plane. A circle marks the cone halfway up, and a straight line runs from the tip to the base.","unit":84,"projection":{"x":[190.2,0.78],"y":[-19.8,0.8],"z":[90,1.25]},"axes":{"x":{"from":-2.5,"to":2.6,"tickStep":1,"tickLabels":[2]},"y":{"from":-2.4,"to":2.7,"tickStep":1,"tickLabels":[2]},"z":{"from":-1.2,"to":2.6,"tickStep":1,"tickLabels":[2]}},"quadrics":[{"kind":"cone","at":[0,0,2],"a":1,"b":1,"c":1,"fill":false,"opaque":false,"from":0,"to":2}],"circles":[{"at":[0,0,1],"r":1,"plane":"xy"},{"at":[0,0,0],"r":2,"plane":"xy"}],"segments":[{"from":[0,0,2],"to":[1.0,1.7321,0]}],"texts":[{"at":[0,1,1],"text":"\\mathit{z} = 2 − √(\\mathit{x}^{2} + \\mathit{y}^{2})","dx":36,"dy":-26},{"at":[2,0.6,0],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 4","dx":-4,"dy":30,"anchor":"middle"}]}
{{< /apfigure >}}

*Finding the volume of a solid inside the cone and above the $xy$-plane.*

We find an equation of the circle by setting $z=0{:}$

$$\begin{aligned}0&=2-\sqrt{x^2+y^2}\\[4pt]2&=\sqrt{x^2+y^2}\\[4pt]x^2+y^2&=4.\end{aligned}$$

This means the radius of the circle is $2,$ so for the integration we have $0\le\theta\le2\pi$ and $0\le r\le2.$ Substituting $x=r\cos\theta$ and $y=r\sin\theta$ in the equation $z=2-\sqrt{x^2+y^2}$ we have $z=2-r.$ Therefore, the volume of the cone is

$$\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=2}(2-r)\,r\,dr\,d\theta=2\pi\cdot\tfrac{4}{3}=\tfrac{8\pi}{3}\ \text{cubic units.}$$

**Analysis**

Note that if we were to find the volume of an arbitrary cone with radius $a$ units and height $h$ units, then the equation of the cone would be $z=h-\tfrac{h}{a}\sqrt{x^2+y^2}.$

We can still use the figure above and set up the integral as

$$\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=a}\left(h-\tfrac{h}{a}r\right)r\,dr\,d\theta.$$

Evaluating the integral, we get $\tfrac{1}{3}\pi a^2h.$

{{< fillin
  question="Use polar coordinates to find the volume of the solid enclosed by the paraboloids $z=x^2+y^2$ and $z=16-x^2-y^2.$ Enter the exact value."
  answer="64\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Sketching the graphs can help."
>}}

As with rectangular coordinates, we can also use polar coordinates to find areas of certain regions using a double integral. As before, we need to understand the region whose area we want to compute. Sketching a graph and identifying the region can be helpful to realize the limits of integration. Generally, the area formula in double integration will look like

$$\text{Area}\ A=\int_{\alpha}^{\beta}\int_{h_1(\theta)}^{h_2(\theta)}1\,r\,dr\,d\theta.$$

### Example: Finding an Area Using a Double Integral in Polar Coordinates

Evaluate the area bounded by the curve $r=\cos4\theta.$

**Solution**

Sketching the graph of the function $r=\cos4\theta$ reveals that it is a polar rose with eight petals (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rose r = cos 4θ on a polar grid with rings at 0.25, 0.5, 0.75, and 1.0. It has eight equal petals of length 1, one along each half of the horizontal and vertical axes and one along each diagonal, and all of them meet at the pole.","xMin":-1.13,"xMax":1.13,"yMin":-1.13,"yMax":1.13,"unit":175,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","xMarks":[{"at":0.5,"label":"0.5","italic":false},{"at":1}],"circles":[{"at":[0,0],"r":0.25,"faint":true},{"at":[0,0],"r":0.5,"faint":true},{"at":[0,0],"r":0.75,"faint":true},{"at":[0,0],"r":1,"faint":true}],"segments":[{"from":[-0.7071,-0.7071],"to":[0.7071,0.7071],"faint":true},{"from":[-0.7071,0.7071],"to":[0.7071,-0.7071],"faint":true}],"parametric":[{"r":"cos(4theta)","from":0,"to":"2pi"}],"texts":[{"at":[0.3,0.98],"text":"\\mathit{r} = cos 4\\mathit{θ}"},{"at":[1,0],"text":"1.0","dx":4,"dy":17,"fontSize":11.27}]}
{{< /apfigure >}}

*Finding the area of a polar rose with eight petals.*

Using **symmetry**, we can see that we need to find the area of one petal and then multiply it by $8.$ Notice that the values of $\theta$ for which the graph passes through the origin are the zeros of the function $\cos4\theta,$ and these are odd multiples of $\pi/8.$ Thus, one of the petals corresponds to the values of $\theta$ in the interval $[-\pi/8,\pi/8].$ Therefore, the area bounded by the curve $r=\cos4\theta$ is

$$\begin{aligned}A&=8\int_{\theta=-\pi/8}^{\theta=\pi/8}\int_{r=0}^{r=\cos4\theta}1\,r\,dr\,d\theta\\[4pt]&=8\int_{-\pi/8}^{\pi/8}\left[\tfrac{1}{2}r^2\Big|_0^{\cos4\theta}\right]d\theta=8\int_{-\pi/8}^{\pi/8}\tfrac{1}{2}\cos^2 4\theta\,d\theta\\[4pt]&=8\left[\tfrac{1}{4}\theta+\tfrac{1}{16}\sin4\theta\cos4\theta\Big|_{-\pi/8}^{\pi/8}\right]=8\left[\tfrac{\pi}{16}\right]=\tfrac{\pi}{2}.\end{aligned}$$

### Example: Finding Area Between Two Polar Curves

Find the area enclosed by the circle $r=3\cos\theta$ and the cardioid $r=1+\cos\theta.$

**Solution**

First and foremost, sketch the graphs of the region (the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle r = 3 cos θ and the cardioid r = 1 + cos θ on a polar grid with rings from 0.5 to 3.0. The circle reaches 3.0 on the polar axis and the cardioid reaches 2.0, and they cross once above the axis and once below it. The region inside both curves is shaded, and a dashed line joins the pole to the upper crossing.","xMin":-3.3,"xMax":3.3,"yMin":-3.3,"yMax":3.3,"unit":52,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","xMarks":[{"at":0.5,"label":"0.5","italic":false},{"at":1,"label":"1.0","italic":false},{"at":1.5,"label":"1.5","italic":false},{"at":2,"label":"2.0","italic":false},{"at":2.5,"label":"2.5","italic":false},{"at":3,"label":"3.0","italic":false}],"circles":[{"at":[0,0],"r":0.5,"faint":true},{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":1.5,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":2.5,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[1.5,0],"r":1.5}],"segments":[{"from":[-2.1213,-2.1213],"to":[2.1213,2.1213],"faint":true},{"from":[-2.1213,2.1213],"to":[2.1213,-2.1213],"faint":true},{"from":[0,0],"to":[0.75,1.299],"dashed":true}],"parametric":[{"r":"1+cos(theta)","from":0,"to":"2pi"}],"areas":[{"parametric":{"r":"(1+4cos(theta)-abs(1-2cos(theta)))/2","from":"-pi/2","to":"pi/2"},"toPole":true}],"texts":[{"at":[2.62,1.35],"text":"\\mathit{r} = 3 cos \\mathit{θ}"},{"at":[-0.3,0.75],"text":"\\mathit{r} = 1 + cos \\mathit{θ}","anchor":"end"}]}
{{< /apfigure >}}

*Finding the area enclosed by both a circle and a cardioid.*

We can see from the symmetry of the graph that we need to find the points of intersection. Setting the two equations equal to each other gives

$$3\cos\theta=1+\cos\theta.$$

One of the points of intersection is $\theta=\pi/3.$ The area above the polar axis consists of two parts, with one part defined by the cardioid from $\theta=0$ to $\theta=\pi/3$ and the other part defined by the circle from $\theta=\pi/3$ to $\theta=\pi/2.$ By symmetry, the total area is twice the area above the polar axis. Thus, we have

$$A=2\left[\int_{\theta=0}^{\theta=\pi/3}\int_{r=0}^{r=1+\cos\theta}1\,r\,dr\,d\theta+\int_{\theta=\pi/3}^{\theta=\pi/2}\int_{r=0}^{r=3\cos\theta}1\,r\,dr\,d\theta\right].$$

Evaluating each piece separately, we find that the area is

$$A=2\left(\tfrac{1}{4}\pi+\tfrac{9}{16}\sqrt{3}+\tfrac{3}{8}\pi-\tfrac{9}{16}\sqrt{3}\right)=2\left(\tfrac{5}{8}\pi\right)=\tfrac{5}{4}\pi\ \text{square units.}$$

{{< fillin
  question="Find the area enclosed inside the cardioid $r=3-3\sin\theta$ and outside the cardioid $r=1+\sin\theta.$ Enter the exact value."
  answer="8\pi+9\sqrt{3}"
  answerForm="evaluated-trig radians exact"
  hint="Sketch the graph, and solve for the points of intersection."
>}}

### Example: Evaluating an Improper Double Integral in Polar Coordinates

Evaluate the integral $\iint_{\mathbb{R}^2}e^{-10(x^2+y^2)}\,dx\,dy.$

**Solution**

This is an improper integral because we are integrating over an unbounded region $\mathbb{R}^2.$ In polar coordinates, the entire plane $\mathbb{R}^2$ can be seen as $0\le\theta\le2\pi,$ $0\le r<\infty.$

Using the changes of variables from rectangular coordinates to polar coordinates, we have

$$\begin{aligned}\iint_{\mathbb{R}^2}e^{-10(x^2+y^2)}\,dx\,dy&=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=\infty}e^{-10r^2}\,r\,dr\,d\theta\\[4pt]&=\int_{\theta=0}^{\theta=2\pi}\left(\lim_{a\to\infty}\int_{r=0}^{r=a}e^{-10r^2}\,r\,dr\right)d\theta\\[4pt]&=\left(\int_{\theta=0}^{\theta=2\pi}d\theta\right)\left(\lim_{a\to\infty}\int_{r=0}^{r=a}e^{-10r^2}\,r\,dr\right)\\[4pt]&=2\pi\left(\lim_{a\to\infty}\int_{r=0}^{r=a}e^{-10r^2}\,r\,dr\right)\\[4pt]&=2\pi\lim_{a\to\infty}\left(-\tfrac{1}{20}\right)\left(e^{-10r^2}\Big|_0^a\right)\\[4pt]&=2\pi\left(-\tfrac{1}{20}\right)\lim_{a\to\infty}\left(e^{-10a^2}-1\right)\\[4pt]&=\tfrac{\pi}{10}.\end{aligned}$$

{{< fillin
  question="Evaluate the integral $\iint_{\mathbb{R}^2}e^{-4(x^2+y^2)}\,dx\,dy.$ Enter the exact value."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Convert to the polar coordinate system."
>}}

## Key concepts

- To apply a double integral to a situation with circular symmetry, it is often convenient to use a double integral in polar coordinates. We can apply these double integrals over a polar rectangular region or a general polar region, using an iterated integral similar to those used with rectangular double integrals.
- The area $dA$ in polar coordinates becomes $r\,dr\,d\theta.$
- Use $x=r\cos\theta,$ $y=r\sin\theta,$ and $dA=r\,dr\,d\theta$ to convert an integral in rectangular coordinates to an integral in polar coordinates.
- Use $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}$ to convert an integral in polar coordinates to an integral in rectangular coordinates, if needed.
- To find the volume in polar coordinates bounded above by a surface $z=f(r,\theta)$ over a region on the $xy$-plane, use a double integral in polar coordinates.

*Source note:* The source gives $\theta$ as $\tan^{-1}\left(\tfrac{y}{x}\right)$ in the fourth item. That is the angle only where $x>0.$

## Key equations

| | |
| :--- | :--- |
| **Double integral over a polar rectangular region $R$** | $\begin{aligned}\iint_R f(r,\theta)\,dA&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})\Delta A\\[4pt]&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(r_{ij}^{*},\theta_{ij}^{*})r_{ij}^{*}\Delta r\Delta\theta\end{aligned}$ |
| **Double integral over a general polar region** | $\iint_D f(r,\theta)\,r\,dr\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=h_1(\theta)}^{r=h_2(\theta)}f(r,\theta)\,r\,dr\,d\theta$ |

## Key terms

- **polar rectangle** — the region enclosed between the circles $r=a$ and $r=b$ and the angles $\theta=\alpha$ and $\theta=\beta;$ it is described as $R=\{(r,\theta)\mid a\le r\le b,\,\alpha\le\theta\le\beta\}$

## Practice

### Recognize the format of a double integral over a polar rectangular region

{{< fillin
  question="$D$ is the region between the circles of radius $4$ and radius $5$ centered at the origin that lies in the second quadrant. Express the region $D$ in polar coordinates. Enter the inequality for $r$ in the form $a\le r\le b.$"
  answer="4\le r\le5"
  answerForm="decimal"
  hint="The distance from the origin to a point of $D$ is at least one radius and at most the other."
>}}

*To enter $\theta,$ type theta.*

{{< fillin
  question="$D$ is the region between the circles of radius $4$ and radius $5$ centered at the origin that lies in the second quadrant. Express the region $D$ in polar coordinates. Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="\frac{\pi}{2}\le\theta\le\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Name the angle of each half-axis that borders the second quadrant."
>}}

{{< fillin
  question="$D$ is the region bounded by the $x$-axis and $y=\sqrt{2-x^2}.$ Express the region $D$ in polar coordinates. Enter the inequality for $r$ in the form $a\le r\le b,$ with exact values."
  answer="0\le r\le\sqrt{2}"
  answerForm="simplified-radical"
  hint="Square both sides of $y=\sqrt{2-x^2}$ to see which circle the curve belongs to."
>}}

{{< fillin
  question="$D$ is the region bounded by the $x$-axis and $y=\sqrt{2-x^2}.$ Express the region $D$ in polar coordinates. Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="0\le\theta\le\pi"
  answerForm="evaluated-trig radians single-term"
  hint="A square root is never negative, so decide which half of the circle the curve is."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Quarter circles of radius 3 and radius 5 centered at the origin, in the first quadrant, and the line y = x. The region D between the two quarter circles, above the line y = x and to the right of the y-axis, is shaded.","xMin":-0.5,"xMax":5.4,"yMin":-0.5,"yMax":5.4,"unit":52,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":3,"from":0,"to":90},{"at":[0,0],"r":5,"from":0,"to":90}],"segments":[{"from":[0,0],"to":[5,5]}],"areas":[{"parametric":{"r":"5","from":"pi/4","to":"pi/2"},"inner":{"r":"3","from":"pi/4","to":"pi/2"}}],"texts":[{"at":[4.6,5],"text":"\\mathit{y} = \\mathit{x}","anchor":"end"},{"at":[1.45,3.65],"text":"D","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="The polar rectangular region $D$ is shown in the graph above. Express $D$ in polar coordinates. Enter the inequality for $r$ in the form $a\le r\le b.$"
  answer="3\le r\le5"
  answerForm="decimal"
  hint="Read the radius of each circle where it meets an axis."
>}}

{{< fillin
  question="The polar rectangular region $D$ is shown in the graph above. Express $D$ in polar coordinates. Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="\frac{\pi}{4}\le\theta\le\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Find the angle that the line $y=x$ makes with the positive $x$-axis, and then the angle of the other straight side."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Circles of radius 3 and radius 5 centered at the origin, and the lines y = x and y = −x. The region D between the two circles that lies to the left of both lines, across the negative x-axis, is shaded.","xMin":-5.4,"xMax":5.4,"yMin":-5.4,"yMax":5.4,"unit":33,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":3},{"at":[0,0],"r":5}],"segments":[{"from":[-5,-5],"to":[5,5]},{"from":[-5,5],"to":[5,-5]}],"areas":[{"parametric":{"r":"5","from":"3pi/4","to":"5pi/4"},"inner":{"r":"3","from":"3pi/4","to":"5pi/4"}}],"texts":[{"at":[4.4,5.1],"text":"\\mathit{y} = \\mathit{x}","anchor":"end"},{"at":[-4.4,5.1],"text":"\\mathit{y} = −\\mathit{x}"},{"at":[-3.75,1.4],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="The polar rectangular region $D$ is shown in the graph above. Express $D$ in polar coordinates. Enter the inequality for $r$ in the form $a\le r\le b.$"
  answer="3\le r\le5"
  answerForm="decimal"
  hint="Read the radius of each circle where it meets an axis."
>}}

{{< fillin
  question="The polar rectangular region $D$ is shown in the graph above. Express $D$ in polar coordinates, with $0\le\theta\le2\pi.$ Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="\frac{3\pi}{4}\le\theta\le\frac{5\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Name the angle of the ray along each straight side of $D,$ measured counterclockwise from the positive $x$-axis."
>}}

### Evaluate a double integral in polar coordinates by using an iterated integral

{{< fillin
  question="Evaluate the double integral $\iint_D f(x,y)\,dA$ over the polar rectangular region $D,$ where $f(x,y)=x+y$ and $D=\{(r,\theta)\mid 3\le r\le5,\,0\le\theta\le2\pi\}.$"
  answer="0"
  answerForm="decimal"
  hint="Factor out the power of $r,$ and look at what the integral of the trigonometric factor is over a full turn."
>}}

{{< fillin
  question="Evaluate the double integral $\iint_D f(x,y)\,dA$ over the polar rectangular region $D,$ where $f(x,y)=x^4+y^4$ and $D=\{(r,\theta)\mid 1\le r\le2,\,\tfrac{3\pi}{2}\le\theta\le2\pi\}.$ Enter the exact value."
  answer="\frac{63\pi}{16}"
  answerForm="evaluated-trig radians single-term"
  hint="Rewrite $\cos^4\theta+\sin^4\theta$ with the power-reducing identities before you integrate."
>}}

{{< fillin
  question="Evaluate the double integral $\iint_D f(x,y)\,dA$ over the polar rectangular region $D,$ where $f(x,y)=x^4+2x^2y^2+y^4$ and $D=\{(r,\theta)\mid 3\le r\le4,\,\tfrac{\pi}{3}\le\theta\le\tfrac{2\pi}{3}\}.$ Enter the exact value."
  answer="\frac{3367\pi}{18}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{3{,}367\pi}{18}$"
  hint="The function is a perfect square, so it depends on $r$ alone."
>}}

{{< fillin
  question="Evaluate the double integral $\iint_D f(x,y)\,dA$ over the polar rectangular region $D,$ where $f(x,y)=\arctan\left(\tfrac{y}{x}\right)$ and $D=\{(r,\theta)\mid 2\le r\le3,\,\tfrac{\pi}{4}\le\theta\le\tfrac{\pi}{3}\}.$ Enter the exact value."
  answer="\frac{35\pi^{2}}{576}"
  answerForm="evaluated-trig radians single-term"
  hint="In the first quadrant, $\arctan\left(\tfrac{y}{x}\right)$ is one of the two polar coordinates."
>}}

{{< fillin
  question="Evaluate the double integral $\iint_D\left(e^{x^2+y^2}+x^4+2x^2y^2+y^4\right)\arctan\left(\tfrac{y}{x}\right)dA$ over the polar rectangular region $D=\{(r,\theta)\mid 1\le r\le2,\,\tfrac{\pi}{4}\le\theta\le\tfrac{\pi}{3}\}.$ Enter the exact value."
  answer="\frac{7\pi^{2}}{576}(21-e+e^{4})"
  answerForm="exact"
  hint="Write the integrand in polar coordinates, separate the two variables, and use the substitution $u=r^2$ for the exponential term."
>}}

*Source note:* One term of the source’s printed answer to this exercise is wrong. The answer checked here is the value of the integral as it is stated.

{{< fillin
  question="Convert the integral $\int_0^2\int_{-\sqrt{4-y^2}}^{\sqrt{4-y^2}}(x^2+y^2)^2\,dx\,dy$ to polar coordinates and evaluate it. Enter the exact value."
  answer="\frac{32\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Sketch the region first: $x$ runs from one side of a circle to the other while $y$ stays nonnegative."
>}}

{{< fillin
  question="Convert the integral $\int_0^4\int_{-\sqrt{16-x^2}}^{\sqrt{16-x^2}}\sin(x^2+y^2)\,dy\,dx$ to polar coordinates and evaluate it. Enter the exact value."
  answer="\pi\sin^{2}(8)"
  answerForm="exact"
  hint="Sketch the region to find the bounds, and then use the substitution $u=r^2.$"
>}}

{{< fillin
  question="A radial function $f$ is a function whose value at each point depends only on the distance between that point and the origin of the system of coordinates; that is, $f(x,y)=g(r),$ where $r=\sqrt{x^2+y^2}.$ If $f$ is a continuous radial function, then $\iint_D f(x,y)\,dA=(\theta_2-\theta_1)[G(R_2)-G(R_1)],$ where $G'(r)=rg(r)$ and $(x,y)\in D=\{(r,\theta)\mid R_1\le r\le R_2,\,\theta_1\le\theta\le\theta_2\},$ with $0\le R_1<R_2$ and $0\le\theta_1<\theta_2\le2\pi.$ Use this information to calculate the integral $\iint_D(x^2+y^2)^3\,dA,$ where $D$ is the unit disk. Enter the exact value."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Write $(x^2+y^2)^3$ as $g(r),$ and find an antiderivative of $rg(r).$"
>}}

{{< fillin
  question="Let $f(x,y)=\tfrac{F'(r)}{r}$ be a continuous radial function defined on the annular region $D=\{(r,\theta)\mid R_1\le r\le R_2,\,0\le\theta\le2\pi\},$ where $r=\sqrt{x^2+y^2},$ $0<R_1<R_2,$ and $F$ is a differentiable function. Then $\iint_D f(x,y)\,dA=2\pi[F(R_2)-F(R_1)].$ Apply this result to calculate the integral $\iint_D\tfrac{e^{\sqrt{x^2+y^2}}}{\sqrt{x^2+y^2}}\,dx\,dy,$ where $D$ is the annular region between the circles of radii $1$ and $2$ situated in the third quadrant. Enter the exact value."
  answer="\frac{1}{2}\pi e(e-1)"
  answerForm="exact"
  hint="The result is for a whole ring. Decide what fraction of the ring $D$ is; a radial function has the same integral over each equal sector."
>}}

{{< fillin
  question="Let $f$ be a continuous function that depends on $\theta$ only; that is, $f(x,y)=h(\theta),$ where $(x,y)\in D=\{(r,\theta)\mid R_1\le r\le R_2,\,\theta_1\le\theta\le\theta_2\},$ with $0\le R_1<R_2$ and $0\le\theta_1<\theta_2\le2\pi.$ Then $\iint_D f(x,y)\,dA=\tfrac{1}{2}(R_2^2-R_1^2)[H(\theta_2)-H(\theta_1)],$ where $H$ is an antiderivative of $h.$ Apply this result to calculate the integral $\iint_D\tfrac{y^2}{x^2}\,dA,$ where $D=\{(r,\theta)\mid 1\le r\le2,\,\tfrac{\pi}{6}\le\theta\le\tfrac{\pi}{3}\}.$ Enter the exact value."
  answer="\sqrt{3}-\frac{\pi}{4}"
  answerForm="evaluated-trig radians exact"
  hint="Write $\tfrac{y^2}{x^2}$ as a trigonometric function of $\theta,$ and use a Pythagorean identity to find its antiderivative."
>}}

*Source note:* The source describes this function as a product of a function of $r$ and a function of $\theta.$ The formula it gives is for a function of $\theta$ alone, and the question says so.

{{< fillin
  question="Evaluate $\iint_D\arctan\left(\tfrac{y}{x}\right)\sqrt{x^2+y^2}\,dA,$ where $D=\{(r,\theta)\mid 2\le r\le3,\,\tfrac{\pi}{4}\le\theta\le\tfrac{\pi}{3}\}.$ Enter the exact value."
  answer="\frac{133\pi^{2}}{864}"
  answerForm="evaluated-trig radians single-term"
  hint="In polar coordinates the integrand is a function of $r$ times a function of $\theta,$ so the double integral is a product of two single integrals."
>}}

### Recognize the format of a double integral over a general polar region

{{< fillin
  question="Express the region $D=\{(x,y)\mid x^2+y^2\le4y\}$ in polar coordinates. Enter the inequality for $r,$ in terms of $\theta,$ in the form $a\le r\le b.$"
  answer="0\le r\le4\sin\theta"
  answerForm="no-like-terms"
  hint="Substitute $x^2+y^2=r^2$ and $y=r\sin\theta,$ and divide by $r.$"
>}}

{{< fillin
  question="Express the region $D=\{(x,y)\mid x^2+y^2\le4y\}$ in polar coordinates. Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="0\le\theta\le\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Complete the square to see where the disk lies relative to the $x$-axis."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line y = x and the parabola y = x² from (0, 0) to (1, 1). The region D between them, below the line and above the parabola, is shaded.","xMin":-0.08,"xMax":1.08,"yMin":-0.08,"yMax":1.08,"unit":270,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.2,"xMarks":[{"at":0.1},{"at":0.3},{"at":0.5},{"at":0.7},{"at":0.9}],"yMarks":[{"at":0.1},{"at":0.3},{"at":0.5},{"at":0.7},{"at":0.9}],"segments":[{"from":[0,0],"to":[1,1]}],"quadratics":[{"a":1,"arrows":false,"from":0,"to":1}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"bottom":{"quadratic":{"a":1}},"from":0,"to":1}],"texts":[{"at":[0.55,0.42],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="In the graph above, the region $D$ is bounded by $y=x$ and $y=x^2.$ Express $D$ in polar coordinates. Enter the inequality for $r,$ in terms of $\theta,$ in the form $a\le r\le b.$"
  answer="0\le r\le\tan\theta\sec\theta"
  answerForm="no-like-terms"
  hint="A ray from the origin leaves $D$ where it meets the parabola. Write $y=x^2$ in polar coordinates and solve for $r.$"
>}}

{{< fillin
  question="In the graph above, the region $D$ is bounded by $y=x$ and $y=x^2.$ Express $D$ in polar coordinates. Enter the inequality for $\theta$ in the form $\alpha\le\theta\le\beta.$"
  answer="0\le\theta\le\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Turn a ray from the origin counterclockwise from the positive $x$-axis, and note the angles between which it passes through $D.$"
>}}

{{< fillin
  question="The integral has been converted to polar coordinates: $\int_2^3\int_0^x\tfrac{x}{\sqrt{x^2+y^2}}\,dy\,dx=\int_0^{\pi/4}\int_{2\sec\theta}^{3\sec\theta}r\cos\theta\,dr\,d\theta.$ Choose the easiest way to evaluate the integral, in rectangular or polar coordinates. Enter the exact value."
  answer="\frac{5}{2}\ln(1+\sqrt{2})"
  answerForm="exact"
  hint="In polar coordinates, integrate with respect to $r$ first; what is left is a constant times the integral of $\sec\theta.$"
>}}

{{< fillin
  question="Evaluate the integral $\int_0^1\int_{x^2}^x\tfrac{y}{\sqrt{x^2+y^2}}\,dy\,dx$ by converting to polar coordinates. Enter the exact value."
  answer="\frac{1}{6}(2-\sqrt{2})"
  answerForm="exact"
  hint="Sketch the region to find the bounds for $r$ and $\theta.$ After you integrate with respect to $r,$ use the substitution $u=\cos\theta.$"
>}}

### Use double integrals in polar coordinates to calculate areas and volumes

{{< fillin
  question="Find the area of the region $D$ bounded by the polar axis and the upper half of the cardioid $r=1+\cos\theta.$ Enter the exact value."
  answer="\frac{3\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Integrate $r\,dr\,d\theta$ from the pole out to the cardioid, for the angles of the upper half-plane."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The four-leaved rose r = sin 2θ on a polar grid with rings at 0.25, 0.5, 0.75, and 1.0. It has four equal petals of length 1, one along each diagonal, and all of them meet at the pole. The petal in the first quadrant is shaded and labeled D.","xMin":-1.13,"xMax":1.13,"yMin":-1.13,"yMax":1.13,"unit":175,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","xMarks":[{"at":-0.5,"label":"−0.5","italic":false,"side":"above"},{"at":0.5,"label":"0.5","italic":false}],"yMarks":[{"at":-0.5,"label":"−0.5","italic":false},{"at":0.5,"label":"0.5","italic":false}],"circles":[{"at":[0,0],"r":0.25,"faint":true},{"at":[0,0],"r":0.5,"faint":true},{"at":[0,0],"r":0.75,"faint":true},{"at":[0,0],"r":1,"faint":true}],"segments":[{"from":[-0.7071,-0.7071],"to":[0.7071,0.7071],"faint":true},{"from":[-0.7071,0.7071],"to":[0.7071,-0.7071],"faint":true}],"parametric":[{"r":"sin(2theta)","from":0,"to":"2pi"}],"areas":[{"parametric":{"r":"sin(2theta)","from":0,"to":"pi/2"},"toPole":true}],"texts":[{"at":[0.45,0.36],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Find the total area of the region enclosed by the four-leaved rose $r=\sin2\theta$ (see the figure above). Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Find the area of the shaded petal, and use symmetry."
>}}

{{< fillin
  question="Find the area of the region $D,$ which is the region inside the disk $x^2+y^2\le4$ and to the right of the line $x=1.$ Enter the exact value."
  answer="\frac{1}{3}(4\pi-3\sqrt{3})"
  answerForm="evaluated-trig radians exact"
  hint="Write the line $x=1$ as $r=\sec\theta,$ and find the angles where it meets the circle."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"One petal of the curve r = 3 sin 2θ, in the first quadrant. It leaves the origin along the x-axis, reaches its farthest point on the line y = x, and returns to the origin along the y-axis. The region D inside it is shaded.","xMin":-0.15,"xMax":2.7,"yMin":-0.15,"yMax":2.7,"unit":112,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.5,"xMarks":[{"at":0.25},{"at":0.75},{"at":1.25},{"at":1.75},{"at":2.25}],"yMarks":[{"at":0.25},{"at":0.75},{"at":1.25},{"at":1.75},{"at":2.25}],"parametric":[{"r":"3sin(2theta)","from":0,"to":"pi/2"}],"areas":[{"parametric":{"r":"3sin(2theta)","from":0,"to":"pi/2"},"toPole":true}],"texts":[{"at":[1.15,1.15],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Determine the average value of the function $f(x,y)=\sqrt{x^2+y^2}$ over the region $D$ bounded by the polar curve $r=3\sin2\theta,$ where $0\le\theta\le\tfrac{\pi}{2}$ (see the graph above). Enter the exact value."
  answer="\frac{16}{3\pi}"
  answerForm="no-like-terms"
  hint="Divide the double integral of $f$ over $D$ by the area of $D.$"
>}}

{{< fillin
  question="Find the volume of the solid bounded by the paraboloid $z=2-9x^2-9y^2$ and the plane $z=1.$ Enter the exact value."
  answer="\frac{\pi}{18}"
  answerForm="evaluated-trig radians single-term"
  hint="The curve where the two surfaces meet gives the region, and the height of the solid is the paraboloid minus the plane."
>}}

{{< fillin
  question="Find the volume of the solid $S_1$ inside the unit sphere $x^2+y^2+z^2=1$ and above the plane $z=0.$ Enter the exact value."
  answer="\frac{2\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Solve the sphere’s equation for $z,$ write it in terms of $r,$ and integrate over the unit disk."
>}}

{{< fillin
  question="Find the volume of the solid $S_2$ inside the double cone $(z-1)^2=x^2+y^2,$ above the plane $z=0,$ and below the vertex of the cone. Enter the exact value."
  answer="\frac{\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="On the lower half of the double cone, $z-1$ is negative. Solve for $z$ there in terms of $r.$"
>}}

*Source note:* The source does not say that $S_2$ lies below the vertex. The double cone also opens upward from its vertex without end, so the solid needs that bound.

{{< fillin
  question="Find the volume of the solid outside the double cone $(z-1)^2=x^2+y^2$ and inside the sphere $x^2+y^2+z^2=1.$ Enter the exact value."
  answer="\frac{\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Below the plane $z=0,$ every point inside the sphere is also inside the cone, so compare the solids $S_1$ and $S_2$ of the two previous questions."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere with a round cylindrical hole through its middle, turned so that the hole opens toward the viewer.","unit":30,"projection":{"azimuth":-23,"elevation":11},"quadrics":[{"kind":"sphere","r":5,"axis":"x","samples":[36,12],"from":-4,"to":4},{"kind":"cylinder","axis":"x","r":3,"from":-4,"to":4}]}
{{< /apfigure >}}

{{< fillin
  question="Consider a spherical ring, which is a sphere with a cylindrical hole cut so that the axis of the cylinder passes through the center of the sphere (see the figure above). A cylindrical hole of diameter $6$ cm is bored through a sphere of radius $5$ cm such that the axis of the cylinder passes through the center of the sphere. Find the volume of the resulting spherical ring. Enter the exact value, in cubic centimeters."
  answer="\frac{256\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Put the axis of the hole along the $z$-axis. The ring stands over the region between two circles, and its height at radius $r$ is twice the height of the upper half of the sphere."
>}}

{{< fillin
  question="Find the volume of the solid that lies under the paraboloid $z=x^2+y^2,$ inside the cylinder $x^2+y^2=x,$ and above the plane $z=0.$ Enter the exact value."
  answer="\frac{3\pi}{32}"
  answerForm="evaluated-trig radians single-term"
  hint="Write the cylinder’s equation in polar coordinates to find the bounds for $r$ and $\theta.$"
>}}

{{< fillin
  question="Find the volume of the solid that lies under the plane $2x+y+2z=8$ and above the unit disk $x^2+y^2\le1.$ Enter the exact value."
  answer="4\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Solve the plane’s equation for $z,$ and notice what the terms in $x$ and $y$ contribute over a full disk."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 5.3: Double Integrals in Polar Coordinates](https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, the solids in a parallel projection, and each figure with three parts is given as three figures with their own captions; the arrow that joins two of the parts is left out. In the figure of a divided polar rectangle, the second coordinate of the marked point is corrected, with a note in place. The region is shaded and labeled in the graph of the left half of an annulus, the surface in the figure of the thin box is drawn from a formula of our own, the curve where the cylinder meets the paraboloid is drawn from their equations, and the general polar region is drawn from curves fitted to the source’s. Cross-references to numbered examples and figures are reworded to name what they point to. Three worked examples that share a title with another have titles that say what they are about. Parentheses are added around the integrand in the volume over a triangle, a period is added after an equation, and the words of the sentence on symmetry in the example with a circle and a cardioid are put in order. Each checkpoint is an interactive component; the sketch in the first is left to paper, and the one on two paraboloids asks for the volume and not for the iterated integral. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; a region is asked as an inequality for each coordinate. The set of double integrals over a polar rectangular region names that region with one letter where the source uses two. The two exercises whose integrals the source has already converted ask for the value and not for a check of the conversion; one of them leaves out the converted integral and asks the reader to convert. The exercises that apply the result of the one before carry that result in the question; in one of these the function is described as depending on the angle only, with a note in place. The rose with four petals and the spherical ring stand above the exercises that use them. One term of the source’s answer to the integral with an exponential and an arctangent is corrected, and a bound is added to the solid inside a double cone, each with a note in place. A restriction on the angle is added to one region. Instructions on the form of an answer and on typing a Greek letter, and hints for the practice exercises, are added. The disks that the source calls a circle or writes with an equals sign are corrected, as is the formula for $\theta$ in the key concepts, each with a note in place, except that the disk in the last practice question has no note. “The change in polar coordinates” is corrected to “the change to polar coordinates,” and two reasons beside worked steps are shortened.</small>
