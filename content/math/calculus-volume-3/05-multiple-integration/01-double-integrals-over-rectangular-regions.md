---
title: Double Integrals over Rectangular Regions
description: >-
  Double Riemann sums, the double integral and its properties, iterated integrals and Fubini’s theorem, and area, volume, and average value over a rectangle — adapted from OpenStax Calculus Volume 3, Section 5.1.
source_section: "5.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize when a function of two variables is integrable over a rectangular region.
- Recognize and use some of the properties of double integrals.
- Evaluate a double integral over a rectangular region by writing it as an iterated integral.
- Use a double integral to calculate the area of a region, volume under a surface, or average value of a function over a plane region.
{{< /callout >}}

In this section we investigate double integrals and show how we can use them to find the volume of a solid over a rectangular region in the $xy$-plane. Many of the properties of double integrals are similar to those we have already discussed for single integrals.

## Volumes and Double Integrals

We begin by considering the space above a rectangular region $R.$ Consider a continuous function $f(x,y)\ge0$ of two variables defined on the closed rectangle $R\text{:}$

$$R=[a,b]\times[c,d]=\left\{(x,y)\in\mathbb{R}^2\mid a\le x\le b,\ c\le y\le d\right\}$$

Here $[a,b]\times[c,d]$ denotes the Cartesian product of the two closed intervals $[a,b]$ and $[c,d].$ It consists of ordered pairs $(x,y)$ such that $a\le x\le b$ and $c\le y\le d.$ The graph of $f$ represents a surface above the $xy$-plane with equation $z=f(x,y)$ where $z$ is the height of the surface at the point $(x,y).$ Let $S$ be the solid that lies above $R$ and under the graph of $f$ (see the following figure). The base of the solid is the rectangle $R$ in the $xy$-plane. We want to find the volume $V$ of the solid $S.$

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface z = f(x, y) over a rectangle R in the xy-plane. The rectangle runs from a to b along the x-axis and from c to d along the y-axis. Vertical edges join the corners of the rectangle to the surface, which sags in the middle, so the solid between them has four flat sides, a flat base, and a curved top.","unit":34,"projection":{"x":[222,1.27],"y":[-8.8,1.78],"z":[90,1]},"axes":{"x":[0,3.8],"y":{"from":0,"to":5,"hidden":"show"},"z":[0,6.6]},"surfaces":[{"x":"u","y":"v","z":"6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*(v-2)+0.47*(v-2)^2","u":[1,3],"v":[2,4.5],"samples":[14,20],"mesh":[6,8]},{"x":"3","y":"u","z":"v*(6.875-1.28*2+0.35*2^2-1.8*(u-2)+0.47*(u-2)^2)","u":[2,4.5],"v":[0,1],"samples":[40,2],"fill":0.1,"opaque":"glass","outline":false},{"x":"u","y":"4.5","z":"v*(6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*2.5+0.47*2.5^2)","u":[1,3],"v":[0,1],"samples":[40,2],"fill":0.1,"opaque":"glass","outline":false},{"x":"1","y":"u","z":"v*(6.875-1.28*0+0.35*0^2-1.8*(u-2)+0.47*(u-2)^2)","u":[2,4.5],"v":[0,1],"samples":[40,2],"fill":0.06,"opaque":"glass","outline":false},{"x":"u","y":"2","z":"v*(6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*0+0.47*0^2)","u":[1,3],"v":[0,1],"samples":[40,2],"fill":0.06,"opaque":"glass","outline":false}],"polygons":[{"points":[[1,2,0],[3,2,0],[3,4.5,0],[1,4.5,0]],"fill":0.25}],"segments":[{"from":[1,2,0],"to":[1,2,6.875]},{"from":[3,2,0],"to":[3,2,5.715]},{"from":[3,4.5,0],"to":[3,4.5,4.1525]},{"from":[1,4.5,0],"to":[1,4.5,5.3125]},{"from":[1,0,0],"to":[1,2,0],"dashed":true,"width":"thin"},{"from":[3,0,0],"to":[3,2,0],"dashed":true,"width":"thin"},{"from":[0,2,0],"to":[1,2,0],"dashed":true,"width":"thin"},{"from":[0,4.5,0],"to":[1,4.5,0],"dashed":true,"width":"thin"},{"from":[1,3.35,7.4],"to":[1.7,3.35,4.627],"arrows":"end","width":"thin","hidden":"show"}],"texts":[{"at":[1,0,0],"text":"a","italic":true,"anchor":"end","dx":-6,"dy":-4},{"at":[3,0,0],"text":"b","italic":true,"anchor":"end","dx":-6,"dy":-4},{"at":[0,2,0],"text":"c","italic":true,"dx":0,"dy":-10},{"at":[0,4.5,0],"text":"d","italic":true,"dx":0,"dy":-10},{"at":[0,0,0],"text":"0","anchor":"end","dx":-6,"dy":-4},{"at":[2,3.25,0],"text":"R","italic":true,"dx":-4,"dy":4},{"at":[1,3.2,7.6],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y})","dx":0,"dy":0}]}
{{< /apfigure >}}

*The graph of $f(x,y)$ over the rectangle $R$ in the $xy$-plane is a curved surface.*

*Source note:* The source has “rectangular pairs” for the elements $(x,y)$ of $[a,b]\times[c,d]$. The elements of a Cartesian product are ordered pairs.

We divide the region $R$ into small rectangles $R_{ij},$ each with area $\Delta A$ and with sides $\Delta x$ and $\Delta y$ (see the following figure). We do this by dividing the interval $[a,b]$ into $m$ subintervals and dividing the interval $[c,d]$ into $n$ subintervals. Hence $\Delta x=\tfrac{b-a}{m},$ $\Delta y=\tfrac{d-c}{n},$ and $\Delta A=\Delta x\,\Delta y.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rectangle R from a to b and from c to d, ruled by dashed lines into 8 columns and 9 rows of small rectangles, with one sample point marked in each. The columns are marked on the x-axis at a, x sub 1, x sub 2, and so on to x sub i minus 1, x sub i, and b; the rows on the y-axis at c, y sub 1, and so on to y sub j minus 1, y sub j, and d. The rectangle R sub ij, of width Δx and height Δy, is shaded, with its upper right corner (x sub i, y sub j) and its sample point labeled. The sample point of the rectangle in column 2 and row 3 is labeled too.","xMin":0,"xMax":24,"yMin":0,"yMax":14,"unit":20,"grid":false,"xMarks":[{"at":4,"label":"a"},{"at":6,"label":"x_{1}"},{"at":8,"label":"x_{2}"},{"at":14,"label":"x_{i−1}"},{"at":16,"label":"x_{i}"},{"at":20,"label":"b"}],"yMarks":[{"at":2,"label":"c"},{"at":3,"label":"y_{1}"},{"at":7,"label":"y_{j−1}"},{"at":8,"label":"y_{j}"},{"at":11,"label":"d"}],"segments":[{"from":[4,0],"to":[4,2],"faint":true},{"from":[6,0],"to":[6,2],"faint":true},{"from":[8,0],"to":[8,2],"faint":true},{"from":[10,0],"to":[10,2],"faint":true},{"from":[12,0],"to":[12,2],"faint":true},{"from":[14,0],"to":[14,2],"faint":true},{"from":[16,0],"to":[16,2],"faint":true},{"from":[18,0],"to":[18,2],"faint":true},{"from":[20,0],"to":[20,2],"faint":true},{"from":[0,2],"to":[4,2],"faint":true},{"from":[0,3],"to":[4,3],"faint":true},{"from":[0,4],"to":[4,4],"faint":true},{"from":[0,5],"to":[4,5],"faint":true},{"from":[0,6],"to":[4,6],"faint":true},{"from":[0,7],"to":[4,7],"faint":true},{"from":[0,8],"to":[4,8],"faint":true},{"from":[0,9],"to":[4,9],"faint":true},{"from":[0,10],"to":[4,10],"faint":true},{"from":[0,11],"to":[4,11],"faint":true},{"from":[6,2],"to":[6,11],"dashed":true},{"from":[8,2],"to":[8,11],"dashed":true},{"from":[10,2],"to":[10,11],"dashed":true},{"from":[12,2],"to":[12,11],"dashed":true},{"from":[14,2],"to":[14,11],"dashed":true},{"from":[16,2],"to":[16,11],"dashed":true},{"from":[18,2],"to":[18,11],"dashed":true},{"from":[4,3],"to":[20,3],"dashed":true},{"from":[4,4],"to":[20,4],"dashed":true},{"from":[4,5],"to":[20,5],"dashed":true},{"from":[4,6],"to":[20,6],"dashed":true},{"from":[4,7],"to":[20,7],"dashed":true},{"from":[4,8],"to":[20,8],"dashed":true},{"from":[4,9],"to":[20,9],"dashed":true},{"from":[4,10],"to":[20,10],"dashed":true},{"from":[4,2],"to":[20,2]},{"from":[20,2],"to":[20,11]},{"from":[20,11],"to":[4,11]},{"from":[4,11],"to":[4,2]},{"from":[12.9,12.6],"to":[14.4,7.55],"arrows":"end"},{"from":[18.2,12.6],"to":[16.1,8.15],"arrows":"end"},{"from":[20.7,6.75],"to":[15.85,7.38],"arrows":"end"},{"from":[3.1,1.95],"to":[6.75,4.42],"arrows":"end"},{"from":[14,1.1],"to":[16,1.1],"arrows":true},{"from":[2.2,5.6],"to":[2.2,7],"arrows":"end"},{"from":[2.2,9.4],"to":[2.2,8],"arrows":"end"}],"areas":[{"top":8,"bottom":7,"from":14,"to":16}],"points":[{"at":[4.27,10.52]},{"at":[7.0,10.52]},{"at":[9.28,10.52]},{"at":[11.35,10.52]},{"at":[12.55,10.52]},{"at":[14.52,10.52]},{"at":[16.71,10.52]},{"at":[18.84,10.52]},{"at":[7.38,9.57]},{"at":[13.36,9.57]},{"at":[15.6,9.57]},{"at":[19.31,9.57]},{"at":[5.25,9.46]},{"at":[8.88,9.46]},{"at":[10.68,9.46]},{"at":[17.08,9.46]},{"at":[9.8,8.78]},{"at":[11.43,8.73]},{"at":[17.56,8.65]},{"at":[14.41,8.63]},{"at":[5.51,8.55]},{"at":[6.8,8.55]},{"at":[19.8,8.43]},{"at":[12.44,8.21]},{"at":[4.67,7.83]},{"at":[11.28,7.6]},{"at":[7.27,7.53]},{"at":[8.81,7.49]},{"at":[13.59,7.49]},{"at":[19.53,7.49]},{"at":[15.56,7.43]},{"at":[17.67,7.4]},{"at":[8.52,6.6]},{"at":[6.69,6.57]},{"at":[10.68,6.57]},{"at":[18.39,6.57]},{"at":[5.36,6.54]},{"at":[17.51,6.44]},{"at":[13.59,6.32]},{"at":[15.49,6.35]},{"at":[17.32,5.59]},{"at":[7.08,5.56]},{"at":[10.91,5.55]},{"at":[12.55,5.55]},{"at":[15.01,5.52]},{"at":[9.32,5.48]},{"at":[18.96,5.47]},{"at":[4.49,5.25]},{"at":[5.75,4.79]},{"at":[17.07,4.77]},{"at":[11.35,4.6]},{"at":[15.44,4.61]},{"at":[18.96,4.61]},{"at":[6.88,4.55]},{"at":[9.07,4.55]},{"at":[12.8,4.55]},{"at":[5.19,3.72]},{"at":[12.38,3.72]},{"at":[17.48,3.72]},{"at":[6.66,3.61]},{"at":[14.37,3.61]},{"at":[10.27,3.57]},{"at":[18.96,3.56]},{"at":[8.71,3.42]},{"at":[5.41,2.77]},{"at":[8.99,2.73]},{"at":[15.33,2.6]},{"at":[17.07,2.59]},{"at":[7.2,2.38]},{"at":[13.25,2.32]},{"at":[10.31,2.28]},{"at":[19.35,2.25]}],"texts":[{"at":[12.1,13],"text":"R_{ij}","italic":true},{"at":[17.4,13],"text":"(\\mathit{x}_{\\mathit{i}}, \\mathit{y}_{\\mathit{j}})"},{"at":[20.8,6.4],"text":"(\\mathit{x}_{\\mathit{ij}}^{∗}, \\mathit{y}_{\\mathit{ij}}^{∗})"},{"at":[0.3,1],"text":"(\\mathit{x}_{23}^{∗}, \\mathit{y}_{23}^{∗})"},{"at":[16.3,0.9],"text":"Δ\\mathit{x}"},{"at":[2.6,8.9],"text":"Δ\\mathit{y}"}]}
{{< /apfigure >}}

*Rectangle $R$ is divided into small rectangles $R_{ij},$ each with area $\Delta A.$*

The volume of a thin rectangular box above $R_{ij}$ is $f(x_{ij}^*,y_{ij}^*)\,\Delta A,$ where $(x_{ij}^*,y_{ij}^*)$ is an arbitrary sample point in each $R_{ij}$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The same surface over the rectangle from a to b and from c to d, whose base is now ruled into small rectangles. A thin rectangular box stands on one of them, labeled R sub ij, and reaches up to the surface. A double arrow marks the height of the box, f at the sample point x sub ij star, y sub ij star.","unit":34,"projection":{"x":[222,1.27],"y":[-8.8,1.78],"z":[90,1]},"axes":{"x":[0,3.8],"y":{"from":0,"to":5,"hidden":"show"},"z":[0,6.6]},"surfaces":[{"x":"u","y":"v","z":"6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*(v-2)+0.47*(v-2)^2","u":[1,3],"v":[2,4.5],"samples":[14,20],"mesh":[6,8],"opaque":"glass","fill":0.08},{"x":"3","y":"u","z":"v*(6.875-1.28*2+0.35*2^2-1.8*(u-2)+0.47*(u-2)^2)","u":[2,4.5],"v":[0,1],"samples":[40,2],"fill":0.1,"opaque":"glass","outline":false},{"x":"u","y":"4.5","z":"v*(6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*2.5+0.47*2.5^2)","u":[1,3],"v":[0,1],"samples":[40,2],"fill":0.1,"opaque":"glass","outline":false},{"x":"1","y":"u","z":"v*(6.875-1.28*0+0.35*0^2-1.8*(u-2)+0.47*(u-2)^2)","u":[2,4.5],"v":[0,1],"samples":[40,2],"fill":0.06,"opaque":"glass","outline":false},{"x":"u","y":"2","z":"v*(6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*0+0.47*0^2)","u":[1,3],"v":[0,1],"samples":[40,2],"fill":0.06,"opaque":"glass","outline":false},{"x":"u","y":"v","z":"6.875-1.28*(u-1)+0.35*(u-1)^2-1.8*(v-2)+0.47*(v-2)^2","u":[2,2.25],"v":[2.9375,3.25],"samples":[3,3],"mesh":false,"fill":0.4}],"polygons":[{"points":[[1,2,0],[3,2,0],[3,4.5,0],[1,4.5,0]],"fill":false},{"points":[[2,2.9375,0],[2.25,2.9375,0],[2.25,3.25,0],[2,3.25,0]],"fill":0.35},{"points":[[2.25,2.9375,0],[2.25,3.25,0],[2.25,3.25,4.3063],[2.25,2.9375,4.5475]],"fill":0.2,"stroke":false},{"points":[[2,3.25,0],[2.25,3.25,0],[2.25,3.25,4.3063],[2,3.25,4.4294]],"fill":0.17,"stroke":false}],"segments":[{"from":[1,2,0],"to":[1,2,6.875],"dashed":[[0.3393,1]]},{"from":[3,2,0],"to":[3,2,5.715]},{"from":[3,4.5,0],"to":[3,4.5,4.1525]},{"from":[1,4.5,0],"to":[1,4.5,5.3125]},{"from":[1,0,0],"to":[1,2,0],"dashed":true,"width":"thin"},{"from":[3,0,0],"to":[3,2,0],"dashed":true,"width":"thin"},{"from":[0,2,0],"to":[1,2,0],"dashed":true,"width":"thin"},{"from":[0,4.5,0],"to":[1,4.5,0],"dashed":true,"width":"thin"},{"from":[1.25,2,0],"to":[1.25,4.5,0],"width":"thin","hidden":"show"},{"from":[1.5,2,0],"to":[1.5,4.5,0],"width":"thin","hidden":"show"},{"from":[1.75,2,0],"to":[1.75,4.5,0],"width":"thin","hidden":"show"},{"from":[2.0,2,0],"to":[2.0,4.5,0],"width":"thin","hidden":"show"},{"from":[2.25,2,0],"to":[2.25,4.5,0],"width":"thin","hidden":"show"},{"from":[2.5,2,0],"to":[2.5,4.5,0],"width":"thin","hidden":"show"},{"from":[2.75,2,0],"to":[2.75,4.5,0],"width":"thin","hidden":"show"},{"from":[1,2.3125,0],"to":[3,2.3125,0],"width":"thin","hidden":"show"},{"from":[1,2.625,0],"to":[3,2.625,0],"width":"thin","hidden":"show"},{"from":[1,2.9375,0],"to":[3,2.9375,0],"width":"thin","hidden":"show"},{"from":[1,3.25,0],"to":[3,3.25,0],"width":"thin","hidden":"show"},{"from":[1,3.5625,0],"to":[3,3.5625,0],"width":"thin","hidden":"show"},{"from":[1,3.875,0],"to":[3,3.875,0],"width":"thin","hidden":"show"},{"from":[1,4.1875,0],"to":[3,4.1875,0],"width":"thin","hidden":"show"},{"from":[1,2,0],"to":[1,4.5,0],"hidden":"show"},{"from":[2.25,2.9375,0],"to":[2.25,2.9375,4.5475],"width":"thin","dashed":true,"hidden":"show"},{"from":[2.25,3.25,0],"to":[2.25,3.25,4.3063],"width":"thin","dashed":true,"hidden":"show"},{"from":[2,3.25,0],"to":[2,3.25,4.4294],"width":"thin","dashed":true,"hidden":"show"},{"from":[2.125,3.09375,0],"to":[2.125,3.09375,4.4715],"dashed":true,"width":"thin","hidden":"show"},{"from":[2.125,3.464,0],"to":[2.125,3.464,4.4715],"arrows":true,"width":"thin","hidden":"show"},{"from":[2.125,3.36,4.4715],"to":[2.125,3.57,4.4715],"width":"thin","hidden":"show"},{"from":[2.125,3.36,0],"to":[2.125,3.57,0],"width":"thin","hidden":"show"},{"from":[2.125,5.02,3.2],"to":[2.125,3.51,2.78],"arrows":"end","width":"thin","hidden":"show"},{"from":[2.125,3.03,-2.4],"to":[2.125,3.03,-0.12],"arrows":"end","width":"thin","hidden":"show"}],"texts":[{"at":[1,0,0],"text":"a","italic":true,"anchor":"end","dx":-6,"dy":-4},{"at":[3,0,0],"text":"b","italic":true,"anchor":"end","dx":-6,"dy":-4},{"at":[0,2,0],"text":"c","italic":true,"dx":-28,"dy":-10},{"at":[0,4.5,0],"text":"d","italic":true,"dx":0,"dy":-10},{"at":[0,0,0],"text":"0","anchor":"end","dx":-6,"dy":-4},{"at":[2.125,4.12,2.95],"text":"\\mathit{f}(\\mathit{x}_{\\mathit{ij}}^{∗}, \\mathit{y}_{\\mathit{ij}}^{∗})","dx":68,"dy":5},{"at":[2.125,3.03,-2.4],"text":"\\mathit{R}_{\\mathit{ij}}","dx":-6,"dy":14}],"points":[{"at":[2.125,3.09375,0]},{"at":[2.125,3.09375,4.4715]}]}
{{< /apfigure >}}

*A thin rectangular box above $R_{ij}$ with height $f(x_{ij}^*,y_{ij}^*).$*

Using the same idea for all the subrectangles, we obtain an approximate volume of the solid $S$ as $V\approx\sum\limits_{i=1}^m\sum\limits_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A.$ This sum is known as a **double Riemann sum** and can be used to approximate the value of the volume of the solid. Here the double sum means that for each subrectangle we evaluate the function at the chosen point, multiply by the area of each rectangle, and then add all the results.

As we have seen in the single-variable case, we obtain a better approximation to the actual volume if $m$ and $n$ become larger.

$$V=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A\quad\text{or}\quad V=\lim_{\Delta x,\,\Delta y\to0}\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A.$$

Note that the sum approaches a limit in either case and the limit is the volume of the solid with the base $R.$ Now we are ready to define the double integral.

{{< callout type="info" >}}
**Definition.** The **double integral** of the function $f(x,y)$ over the rectangular region $R$ in the $xy$-plane is defined as

$$\iint_Rf(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A.$$
{{< /callout >}}

If $f(x,y)\ge0,$ then the volume $V$ of the solid $S,$ which lies above $R$ in the $xy$-plane and under the graph of $f,$ is the double integral of the function $f(x,y)$ over the rectangle $R.$ If the function is ever negative, then the double integral can be considered a “signed” volume in a manner similar to the way we defined net signed area in [The Definite Integral](/math/calculus-volume-2/01-integration/02-the-definite-integral/).

### Example: Setting up a Double Integral and Approximating It by Double Sums

Consider the function $z=f(x,y)=3x^2-y$ over the rectangular region $R=[0,2]\times[0,2]$ (see the following figure).

a. Set up a double integral for finding the value of the signed volume of the solid $S$ that lies above $R$ and “under” the graph of $f.$

b. Divide $R$ into four squares with $m=n=2,$ and choose the sample point as the upper right corner point of each square $(1,1),(2,1),(1,2),$ and $(2,2)$ to approximate the signed volume of the solid $S$ that lies above $R$ and “under” the graph of $f.$

c. Divide $R$ into four squares with $m=n=2,$ and choose the sample point as the midpoint of each square: $(1/2,1/2),(3/2,1/2),(1/2,3/2),$ and $(3/2,3/2)$ to approximate the signed volume.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = f(x, y) = 3x² − y over the square with x and y from 0 to 2. It is a curved sheet that is highest, at z = 12, above the point where x = 2 and y = 0, and falls below the xy-plane where x is near 0.","unit":88,"projection":{"x":[204,1.068],"y":[-20.4,1.147],"z":[90,0.087]},"boxes":[{"from":[0,0,-2],"to":[2,2,15],"omit":["*00","*01","*11","0*0","0*1","1*1","00*","01*","11*"],"ticks":[{"edge":"1*0","step":0.5,"from":0,"to":2,"along":"x","label":"y"},{"edge":"1*0","step":0.1,"along":"-x","labels":false,"length":3},{"edge":"*10","step":0.5,"from":0,"to":2,"along":"y","label":"x"},{"edge":"*10","step":0.1,"along":"-y","labels":false,"length":3},{"edge":"10*","step":5,"from":0,"to":15,"along":"-y","label":"z"},{"edge":"10*","step":1,"along":"y","labels":false,"length":3}]}],"surfaces":[{"x":"u","y":"v","z":"3u^2-v","u":[0,2],"v":[0,2],"samples":[32,8],"mesh":[16,16],"inside":0.24}],"texts":[{"at":[1,1,13],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y}) = 3\\mathit{x}² − \\mathit{y}","dx":-30,"dy":0}]}
{{< /apfigure >}}

*The function $z=f(x,y)$ graphed over the rectangular region $R=[0,2]\times[0,2].$*

**Solution**

a. As we can see, the function $z=f(x,y)=3x^2-y$ is both above and below the plane. To find the signed volume of $S,$ we need to divide the region $R$ into small rectangles $R_{ij},$ each with area $\Delta A$ and with sides $\Delta x$ and $\Delta y,$ and choose $(x_{ij}^*,y_{ij}^*)$ as sample points in each $R_{ij}.$ Hence, a double integral is set up as

$$V=\iint_R(3x^2-y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^n\left[3(x_{ij}^*)^2-y_{ij}^*\right]\Delta A.$$

b. Approximating the signed volume using a Riemann sum with $m=n=2$ we have $\Delta A=\Delta x\,\Delta y=1\times1=1.$ Also, the sample points are $(1,1),$ $(2,1),$ $(1,2),$ and $(2,2)$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The square from 0 to 2 on the x-axis and from 0 to 2 on the y-axis, cut by the lines x = 1 and y = 1 into four squares: R sub 11 at the lower left, R sub 21 at the lower right, R sub 12 at the upper left, and R sub 22 at the upper right. Each square has area ΔA = 1. The upper right corners of the squares are marked at (1, 1), (2, 1), (1, 2), and (2, 2).","xMin":0,"xMax":2.95,"yMin":0,"yMax":2.95,"unit":120,"grid":false,"tickLabels":true,"areas":[{"top":2,"bottom":0,"from":0,"to":2}],"segments":[{"from":[0,2],"to":[2,2],"dashed":true},{"from":[2,0],"to":[2,2],"dashed":true},{"from":[0,1],"to":[2,1],"dashed":true},{"from":[1,0],"to":[1,2],"dashed":true},{"from":[1.5,2.62],"to":[1.06,2.24],"arrows":"end"},{"from":[1.5,2.62],"to":[1.94,2.24],"arrows":"end"},{"from":[2.26,0.4],"to":[1.75,0.22],"arrows":"end"},{"from":[2.26,0.4],"to":[0.75,0.2],"arrows":"end"}],"points":[{"at":[1,1],"label":"(1, 1)","labelSide":"sw"},{"at":[2,1],"label":"(2, 1)","labelSide":"e"},{"at":[1,2],"label":"(1, 2)","labelSide":"n"},{"at":[2,2],"label":"(2, 2)","labelSide":"n"}],"texts":[{"at":[0.45,0.45],"text":"R_{11}","italic":true},{"at":[1.42,0.45],"text":"R_{21}","italic":true},{"at":[0.45,1.45],"text":"R_{12}","italic":true},{"at":[1.42,1.45],"text":"R_{22}","italic":true},{"at":[0.98,2.84],"text":"Choose upper right"},{"at":[1.03,2.69],"text":"corners of squares"},{"at":[2.3,0.5],"text":"Each square"},{"at":[2.3,0.36],"text":"has area Δ\\mathit{A} = 1"}]}
{{< /apfigure >}}

*Subrectangles for the rectangular region $R=[0,2]\times[0,2].$*

Hence,

$$
\begin{aligned}V&=\sum_{i=1}^2\sum_{j=1}^2f(x_{ij}^*,y_{ij}^*)\,\Delta A\\[4pt]&=\sum_{i=1}^2\left(f(x_{i1}^*,y_{i1}^*)+f(x_{i2}^*,y_{i2}^*)\right)\Delta A\\[4pt]&=f(x_{11}^*,y_{11}^*)\,\Delta A+f(x_{21}^*,y_{21}^*)\,\Delta A\\[4pt]&\quad+f(x_{12}^*,y_{12}^*)\,\Delta A+f(x_{22}^*,y_{22}^*)\,\Delta A\\[4pt]&=f(1,1)(1)+f(2,1)(1)+f(1,2)(1)+f(2,2)(1)\\[4pt]&=(3-1)(1)+(12-1)(1)+(3-2)(1)+(12-2)(1)\\[4pt]&=2+11+1+10=24.\end{aligned}
$$

c. Approximating the signed volume using a Riemann sum with $m=n=2,$ we have $\Delta A=\Delta x\,\Delta y=1\times1=1.$ In this case the sample points are $(1/2,1/2),$ $(3/2,1/2),$ $(1/2,3/2),$ and $(3/2,3/2).$

Hence

$$
\begin{aligned}V&=\sum_{i=1}^2\sum_{j=1}^2f(x_{ij}^*,y_{ij}^*)\,\Delta A\\[4pt]&=f(x_{11}^*,y_{11}^*)\,\Delta A+f(x_{21}^*,y_{21}^*)\,\Delta A\\[4pt]&\quad+f(x_{12}^*,y_{12}^*)\,\Delta A+f(x_{22}^*,y_{22}^*)\,\Delta A\\[4pt]&=f\left(\tfrac12,\tfrac12\right)(1)+f\left(\tfrac32,\tfrac12\right)(1)+f\left(\tfrac12,\tfrac32\right)(1)+f\left(\tfrac32,\tfrac32\right)(1)\\[4pt]&=\left(\tfrac34-\tfrac12\right)(1)+\left(\tfrac{27}{4}-\tfrac12\right)(1)+\left(\tfrac34-\tfrac32\right)(1)+\left(\tfrac{27}{4}-\tfrac32\right)(1)\\[4pt]&=\tfrac14+\tfrac{25}{4}+\left(-\tfrac34\right)+\tfrac{21}{4}=\tfrac{44}{4}=11.\end{aligned}
$$

**Analysis**

Notice that the approximate answers differ due to the choices of the sample points. In either case, we are introducing some error because we are using only a few sample points. Thus, we need to investigate how we can achieve an accurate answer.

{{< fillin
  question="Use the same function $z=f(x,y)=3x^2-y$ over the rectangular region $R=[0,2]\times[0,2].$ Divide $R$ into the same four squares with $m=n=2,$ and choose the sample points as the upper left corner point of each square $(0,1),(1,1),(0,2),$ and $(1,2)$ to approximate the signed volume of the solid $S$ that lies above $R$ and “under” the graph of $f.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Follow the steps of the previous example."
>}}

Note that we developed the concept of double integral using a rectangular region $R.$ This concept can be extended to any general region. However, when a region is not rectangular, the subrectangles may not all fit perfectly into $R,$ particularly if the base area is curved. We examine this situation in more detail in the next section, where we study regions that are not always rectangular and subrectangles may not fit perfectly in the region $R.$ Also, the heights may not be exact if the surface $z=f(x,y)$ is curved. However, the errors on the sides and the height where the pieces may not fit perfectly within the solid $S$ approach $0$ as $m$ and $n$ approach infinity. Also, the double integral of the function $z=f(x,y)$ exists provided that the function $f$ is not too discontinuous. If the function is bounded and continuous over $R$ except on a finite number of smooth curves, then the double integral exists and we say that $f$ is integrable over $R.$

Since $\Delta A=\Delta x\,\Delta y=\Delta y\,\Delta x,$ we can express $dA$ as $dx\,dy$ or $dy\,dx.$ This means that, when we are using rectangular coordinates, the double integral over a region $R$ denoted by $\iint_Rf(x,y)\,dA$ can be written as $\iint_Rf(x,y)\,dx\,dy$ or $\iint_Rf(x,y)\,dy\,dx.$

Now let’s list some of the properties that can be helpful to compute double integrals.

## Properties of Double Integrals

The properties of double integrals are very helpful when computing them or otherwise working with them. We list here six properties of double integrals. Properties i and ii are referred to as the linearity of the integral, property iii is the additivity of the integral, property iv is the monotonicity of the integral, and property v is used to find the bounds of the integral. Property vi is used if $f(x,y)$ is a product of two functions $g(x)$ and $h(y).$

{{< callout type="info" >}}
**Properties of Double Integrals**

Assume that the functions $f(x,y)$ and $g(x,y)$ are integrable over the rectangular region $R;$ $S$ and $T$ are subregions of $R;$ and assume that $m$ and $M$ are real numbers.

i. The sum $f(x,y)+g(x,y)$ is integrable and

$$\iint_R[f(x,y)+g(x,y)]\,dA=\iint_Rf(x,y)\,dA+\iint_Rg(x,y)\,dA.$$

ii. If $c$ is a constant, then $cf(x,y)$ is integrable and

$$\iint_Rcf(x,y)\,dA=c\iint_Rf(x,y)\,dA.$$

iii. If $R=S\cup T$ and $S\cap T=\varnothing$ except an overlap on the boundaries, then

$$\iint_Rf(x,y)\,dA=\iint_Sf(x,y)\,dA+\iint_Tf(x,y)\,dA.$$

iv. If $f(x,y)\ge g(x,y)$ for $(x,y)$ in $R,$ then

$$\iint_Rf(x,y)\,dA\ge\iint_Rg(x,y)\,dA.$$

v. If $m\le f(x,y)\le M,$ then

$$m\times A(R)\le\iint_Rf(x,y)\,dA\le M\times A(R).$$

vi. In the case where $f(x,y)$ can be factored as a product of a function $g(x)$ of $x$ only and a function $h(y)$ of $y$ only, then over the region $R=\left\{(x,y)\mid a\le x\le b,\ c\le y\le d\right\},$ the double integral can be written as

$$\iint_Rf(x,y)\,dA=\left(\int_a^bg(x)\,dx\right)\left(\int_c^dh(y)\,dy\right).$$
{{< /callout >}}

These properties are used in the evaluation of double integrals, as we will see later. We will become skilled in using these properties once we become familiar with the computational tools of double integrals. So let’s get to that now.

## Iterated Integrals

So far, we have seen how to set up a double integral and how to obtain an approximate value for it. We can also imagine that evaluating double integrals by using the definition can be a very lengthy process if we choose larger values for $m$ and $n.$ Therefore, we need a practical and convenient technique for computing double integrals. In other words, we need to learn how to compute double integrals without employing the definition that uses limits and double sums.

The basic idea is that the evaluation becomes easier if we can break a double integral into single integrals by integrating first with respect to one variable and then with respect to the other. The key tool we need is called an iterated integral.

{{< callout type="info" >}}
**Definition.** Assume $a,b,c,$ and $d$ are real numbers. We define an **iterated integral** for a function $f(x,y)$ over the rectangular region $R=[a,b]\times[c,d]$ as

a. $\displaystyle\int_a^b\int_c^df(x,y)\,dy\,dx=\int_a^b\left[\int_c^df(x,y)\,dy\right]dx$

b. $\displaystyle\int_c^d\int_a^bf(x,y)\,dx\,dy=\int_c^d\left[\int_a^bf(x,y)\,dx\right]dy.$
{{< /callout >}}

The notation $\displaystyle\int_a^b\left[\int_c^df(x,y)\,dy\right]dx$ means that we integrate $f(x,y)$ with respect to $y$ while holding $x$ constant. Similarly, the notation $\displaystyle\int_c^d\left[\int_a^bf(x,y)\,dx\right]dy$ means that we integrate $f(x,y)$ with respect to $x$ while holding $y$ constant. The fact that double integrals can be split into iterated integrals is expressed in Fubini’s theorem. Think of this theorem as an essential tool for evaluating double integrals.

{{< callout type="info" >}}
**Fubini’s Theorem**

Suppose that $f(x,y)$ is a function of two variables that is continuous over a rectangular region $R=\left\{(x,y)\in\mathbb{R}^2\mid a\le x\le b,\ c\le y\le d\right\}.$ Then we see from the two figures that follow that the double integral of $f$ over the region equals an iterated integral,

$$\begin{aligned}\iint_Rf(x,y)\,dA&=\iint_Rf(x,y)\,dx\,dy\\[4pt]&=\int_a^b\int_c^df(x,y)\,dy\,dx=\int_c^d\int_a^bf(x,y)\,dx\,dy.\end{aligned}$$

More generally, **Fubini’s theorem** is true if $f$ is bounded on $R$ and $f$ is discontinuous only on a finite number of continuous curves. In other words, $f$ has to be integrable over $R.$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"unit":90,"projection":{"x":[238,1.4],"y":[0,1],"z":[90,1]},"axes":{"x":[0,1.55],"y":[0,3.35],"z":[0,2.8]},"curves":[{"x":"0","y":"t","z":"2.2+0.15*(t/3)^4","from":0,"to":3,"hidden":"show"},{"x":"1","y":"t","z":"2.2+0.15*(t/3)^4","from":0,"to":3,"hidden":"show"},{"x":"t","y":"0","z":"2.2-0.44*t*(1-t)","from":0,"to":1,"hidden":"show"},{"x":"t","y":"3","z":"2.35-0.44*t*(1-t)","from":0,"to":1,"dashed":true}],"segments":[{"from":[1,0,0],"to":[1,0,2.2],"dashed":true},{"from":[1,3,0],"to":[1,3,2.35],"dashed":true},{"from":[0,3,0],"to":[0,3,2.35],"dashed":true},{"from":[0,3,0],"to":[1,3,0],"dashed":true},{"from":[1,0,0],"to":[1,3,0]},{"from":[0.75,0,0],"to":[0.75,3,0]},{"from":[0.25,0,0],"to":[0.25,3,0]},{"from":[0.42,1.2,2.097],"to":[0.06,1.2,2.179],"arrows":"end","width":"thin","hidden":"show"},{"from":[0.58,1.2,2.097],"to":[0.94,1.2,2.179],"arrows":"end","width":"thin","hidden":"show"}],"points":[{"at":[0.5,0,0]},{"at":[0.5,0,2.09]},{"at":[0.5,3,2.24]},{"at":[1,0,0]},{"at":[1,3,0]}],"texts":[{"at":[0,0,1.95],"text":"Height","anchor":"end","dx":-46,"dy":0},{"at":[0,0,1.95],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y})","anchor":"end","dx":-46,"dy":17},{"at":[0.5,3,1.1],"text":"V","italic":true,"dx":8,"dy":-20},{"at":[0.5,1.1,1.1],"text":"Area \\mathit{A}(\\mathit{x})","dx":0,"dy":0},{"at":[0.5,0,0],"text":"Fix \\mathit{x}","dx":4,"dy":15},{"at":[0.9,0,0],"text":"R","italic":true,"dx":14,"dy":5}],"ariaLabel":"A solid under a curved surface of height f(x, y) over a rectangle R. A vertical slice parallel to the yz-plane is shaded at one fixed x, and its area is labeled A(x). Arrows show the slice moving along the x-axis through the volume V.","surfaces":[{"x":"0.5","y":"u","z":"v*(2.09+0.15*(u/3)^4)","u":[0,3],"v":[0,1],"samples":[32,2],"fill":0.18,"mesh":false}]}
{{< /apfigure >}}

*(a) Integrating first with respect to $y$ and then with respect to $x$ to find the area $A(x)$ and then the volume $V.$*

{{< apfigure kind="space" >}}
{"unit":90,"projection":{"x":[238,1.4],"y":[0,1],"z":[90,1]},"axes":{"x":[0,1.55],"y":[0,3.35],"z":[0,2.8]},"curves":[{"x":"0","y":"t","z":"2.2+0.15*(t/3)^4","from":0,"to":3,"hidden":"show"},{"x":"1","y":"t","z":"2.2+0.15*(t/3)^4","from":0,"to":3,"hidden":"show"},{"x":"t","y":"0","z":"2.2-0.44*t*(1-t)","from":0,"to":1,"hidden":"show"},{"x":"t","y":"3","z":"2.35-0.44*t*(1-t)","from":0,"to":1,"dashed":true}],"segments":[{"from":[1,0,0],"to":[1,0,2.2],"dashed":true},{"from":[1,3,0],"to":[1,3,2.35],"dashed":true},{"from":[0,3,0],"to":[0,3,2.35],"dashed":true},{"from":[0,3,0],"to":[1,3,0],"dashed":true},{"from":[1,0,0],"to":[1,3,0]},{"from":[0,0.75,0],"to":[1,0.75,0]},{"from":[0,2.25,0],"to":[1,2.25,0]},{"from":[0.5,1.3,2.1],"to":[0.5,0.45,2.1],"arrows":"end","width":"thin","hidden":"show"},{"from":[0.5,1.7,2.1],"to":[0.5,2.7,2.1],"arrows":"end","width":"thin","hidden":"show"}],"points":[{"at":[0,1.5,0]},{"at":[0,1.5,2.209]},{"at":[1,1.5,2.209]},{"at":[1,1.5,0]}],"texts":[{"at":[0,0,1.95],"text":"Height","anchor":"end","dx":-46,"dy":0},{"at":[0,0,1.95],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y})","anchor":"end","dx":-46,"dy":17},{"at":[0.5,3,1.1],"text":"V","italic":true,"dx":8,"dy":-20},{"at":[0.5,1.5,1.1],"text":"Area","anchor":"middle","dx":0,"dy":-6},{"at":[0.5,1.5,1.1],"text":"\\mathit{A}(\\mathit{y})","anchor":"middle","dx":0,"dy":12},{"at":[1,1.5,0],"text":"Fix \\mathit{y}","anchor":"middle","dx":0,"dy":18},{"at":[0.9,0,0],"text":"R","italic":true,"dx":14,"dy":5}],"ariaLabel":"The same solid under the surface of height f(x, y) over the rectangle R. A vertical slice parallel to the xz-plane is shaded at one fixed y, and its area is labeled A(y). Arrows show the slice moving along the y-axis through the volume V.","surfaces":[{"x":"u","y":"1.5","z":"v*(2.2094-0.44*u*(1-u))","u":[0,1],"v":[0,1],"samples":[24,2],"fill":0.18,"mesh":false}]}
{{< /apfigure >}}

*(b) Integrating first with respect to $x$ and then with respect to $y$ to find the area $A(y)$ and then the volume $V.$*

### Example: Using Fubini’s Theorem

Use Fubini’s theorem to compute the double integral $\iint_Rf(x,y)\,dA$ where $f(x,y)=x$ and $R=[0,2]\times[0,1].$

**Solution**

Fubini’s theorem offers an easier way to evaluate the double integral by the use of an iterated integral. Note how the boundary values of the region $R$ become the upper and lower limits of integration.

$$
\begin{aligned}\iint_Rf(x,y)\,dA&=\iint_Rf(x,y)\,dx\,dy\\[4pt]&=\int_{y=0}^{y=1}\int_{x=0}^{x=2}x\,dx\,dy\\[4pt]&=\int_{y=0}^{y=1}\left[\tfrac{x^2}{2}\Big|_{x=0}^{x=2}\right]dy\\[4pt]&=\int_{y=0}^{y=1}2\,dy=2y\Big|_{y=0}^{y=1}=2.\end{aligned}
$$

The double integration in this example is simple enough to use Fubini’s theorem directly, allowing us to convert a double integral into an iterated integral. Consequently, we are now ready to convert all double integrals to iterated integrals and demonstrate how the properties listed earlier can help us evaluate double integrals when the function $f(x,y)$ is more complex. Note that the order of integration can be changed (see the example “Switching the Order of Integration” later in this section).

### Example: Illustrating Properties i and ii

Evaluate the double integral $\iint_R(xy-3xy^2)\,dA$ where $R=\left\{(x,y)\mid0\le x\le2,\ 1\le y\le2\right\}.$

**Solution**

This function has two pieces: one piece is $xy$ and the other is $3xy^2.$ Also, the second piece has a constant $3.$ Notice how we use properties i and ii to help evaluate the double integral.

$$
\begin{aligned}&\iint_R(xy-3xy^2)\,dA\\[4pt]&=\iint_Rxy\,dA+\iint_R(-3xy^2)\,dA&&\text{Property i: split the sum.}\\[4pt]&=\int_{y=1}^{y=2}\int_{x=0}^{x=2}xy\,dx\,dy-\int_{y=1}^{y=2}\int_{x=0}^{x=2}3xy^2\,dx\,dy&&\text{Iterated integrals.}\\[4pt]&=\int_{y=1}^{y=2}\left(\tfrac{x^2}{2}y\right)\Big|_{x=0}^{x=2}dy-3\int_{y=1}^{y=2}\left(\tfrac{x^2}{2}y^2\right)\Big|_{x=0}^{x=2}dy&&\text{Integrate over }x,\\&&&\text{with }y\text{ constant.}\\[4pt]&=\int_{y=1}^{y=2}2y\,dy-\int_{y=1}^{y=2}6y^2\,dy\\[4pt]&=2\int_1^2y\,dy-6\int_1^2y^2\,dy&&\text{Property ii: take}\\&&&\text{the constants out.}\\[4pt]&=2\,\tfrac{y^2}{2}\Big|_1^2-6\,\tfrac{y^3}{3}\Big|_1^2&&\text{Integrate over }y.\\[4pt]&=y^2\Big|_1^2-2y^3\Big|_1^2\\[4pt]&=(4-1)-2(8-1)\\[4pt]&=3-2(7)=3-14=-11.\end{aligned}
$$

*Source note:* The source prints the last two reasons one line higher than the steps they explain.

### Example: Illustrating Property v

Over the region $R=\left\{(x,y)\mid1\le x\le3,\ 1\le y\le2\right\},$ we have $2\le x^2+y^2\le13.$ Find a lower and an upper bound for the integral $\iint_R(x^2+y^2)\,dA.$

**Solution**

For a lower bound, integrate the constant function $2$ over the region $R.$ For an upper bound, integrate the constant function $13$ over the region $R.$

$$
\begin{aligned}\int_1^2\int_1^32\,dx\,dy&=\int_1^2\left[2x\Big|_1^3\right]dy=\int_1^22(2)\,dy=4y\Big|_1^2=4(2-1)=4\\[4pt]\int_1^2\int_1^313\,dx\,dy&=\int_1^2\left[13x\Big|_1^3\right]dy=\int_1^213(2)\,dy=26y\Big|_1^2=26(2-1)=26.\end{aligned}
$$

Hence, we obtain $4\le\iint_R(x^2+y^2)\,dA\le26.$

### Example: Illustrating Property vi

Evaluate the integral $\iint_Re^y\cos x\,dA$ over the region $R=\left\{(x,y)\mid0\le x\le\tfrac{\pi}{2},\ 0\le y\le1\right\}.$

**Solution**

This is a great example for property vi because the function $f(x,y)$ is clearly the product of two single-variable functions $e^y$ and $\cos x.$ Thus we can split the integral into two parts and then integrate each one as a single-variable integration problem.

$$
\begin{aligned}\iint_Re^y\cos x\,dA&=\int_0^1\int_0^{\pi/2}e^y\cos x\,dx\,dy\\[4pt]&=\left(\int_0^1e^y\,dy\right)\left(\int_0^{\pi/2}\cos x\,dx\right)\\[4pt]&=\left(e^y\Big|_0^1\right)\left(\sin x\Big|_0^{\pi/2}\right)\\[4pt]&=e-1.\end{aligned}
$$

{{< fillin
  question="Use the properties of the double integral and Fubini’s theorem to evaluate the integral $\displaystyle\int_0^1\int_{-1}^3(3-x+4y)\,dy\,dx.$"
  answer="26"
  answerForm="decimal"
  answerDisplay="$26$"
  hint="Use properties i and ii and evaluate the iterated integral."
>}}

{{< multiplechoice
  question="Property v can be used to show that $\displaystyle0\le\iint_R\sin\pi x\cos\pi y\,dA\le\tfrac{1}{32},$ where $R=\left[0,\tfrac14\right]\times\left[\tfrac14,\tfrac12\right].$ What are the smallest and the largest values of $\sin\pi x\cos\pi y$ on $R?$"
  answer="$0$ and $\tfrac12$"
  hint="Find the largest and smallest values of each factor on its own interval, and multiply."
>}}
$0$ and $\tfrac{\sqrt2}{2}$
$0$ and $\tfrac12$
$0$ and $1$
$-1$ and $1$
{{< /multiplechoice >}}

Property v then finishes the proof: multiply each bound by the area of $R.$

As we mentioned before, when we are using rectangular coordinates, the double integral over a region $R$ denoted by $\iint_Rf(x,y)\,dA$ can be written as $\iint_Rf(x,y)\,dx\,dy$ or $\iint_Rf(x,y)\,dy\,dx.$ The next example shows that the results are the same regardless of which order of integration we choose.

### Example: Evaluating an Iterated Integral in Two Ways

Let’s return to the function $f(x,y)=3x^2-y$ from the first example of this section, this time over the rectangular region $R=[0,2]\times[0,3].$ Use Fubini’s theorem to evaluate $\iint_Rf(x,y)\,dA$ in two different ways:

a. First integrate with respect to $y$ and then with respect to $x;$

b. First integrate with respect to $x$ and then with respect to $y.$

**Solution**

The two figures after Fubini’s theorem show how the calculation works in two different ways.

a. First integrate with respect to $y$ and then integrate with respect to $x\text{:}$

$$
\begin{aligned}\iint_Rf(x,y)\,dA&=\int_{x=0}^{x=2}\int_{y=0}^{y=3}(3x^2-y)\,dy\,dx\\[4pt]&=\int_{x=0}^{x=2}\left(\int_{y=0}^{y=3}(3x^2-y)\,dy\right)dx\\[4pt]&=\int_{x=0}^{x=2}\left[3x^2y-\tfrac{y^2}{2}\Big|_{y=0}^{y=3}\right]dx\\[4pt]&=\int_{x=0}^{x=2}\left(9x^2-\tfrac92\right)dx=3x^3-\tfrac92x\Big|_{x=0}^{x=2}=15.\end{aligned}
$$

b. First integrate with respect to $x$ and then integrate with respect to $y\text{:}$

$$
\begin{aligned}\iint_Rf(x,y)\,dA&=\int_{y=0}^{y=3}\int_{x=0}^{x=2}(3x^2-y)\,dx\,dy\\[4pt]&=\int_{y=0}^{y=3}\left(\int_{x=0}^{x=2}(3x^2-y)\,dx\right)dy\\[4pt]&=\int_{y=0}^{y=3}\left[x^3-xy\Big|_{x=0}^{x=2}\right]dy\\[4pt]&=\int_{y=0}^{y=3}(8-2y)\,dy=8y-y^2\Big|_{y=0}^{y=3}=15.\end{aligned}
$$

**Analysis**

With either order of integration, the double integral gives us an answer of $15.$ We might wish to interpret this answer as a volume in cubic units of the solid $S$ below the function $f(x,y)=3x^2-y$ over the region $R=[0,2]\times[0,3].$ However, remember that the interpretation of a double integral as a (non-signed) volume works only when the integrand $f$ is a nonnegative function over the base region $R.$

{{< fillin
  question="Evaluate $\displaystyle\int_{y=-3}^{y=2}\int_{x=3}^{x=5}(2-3x^2+y^2)\,dx\,dy.$ Enter the exact value."
  answer="-\frac{1340}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1{,}340}{3}$"
  hint="Use Fubini’s theorem."
>}}

In the next example we see that it can actually be beneficial to switch the order of integration to make the computation easier. We will come back to this idea several times in this chapter.

### Example: Switching the Order of Integration

Consider the double integral $\iint_Rx\sin(xy)\,dA$ over the region $R=\left\{(x,y)\mid0\le x\le\pi,\ 1\le y\le2\right\}$ (see the following figure).

a. Express the double integral in two different ways.

b. Analyze whether evaluating the double integral in one way is easier than the other and why.

c. Evaluate the integral.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = f(x, y) = x sin(xy) in a box with x from 0 to π and y from 1 to 2. It is level along the edge x = 0, rises to a ridge, and falls to a trough below the xy-plane near x = π.","unit":64,"projection":{"x":[-16.3,1.23],"y":[31,2.6],"z":[90,0.62]},"boxes":[{"from":[0,1,-3.2],"to":["pi",2,2],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"from":0,"to":3,"along":"-y","label":"x"},{"edge":"*00","step":0.2,"along":"-y","labels":false,"length":3},{"edge":"1*0","step":0.5,"from":1,"to":2,"along":"x","label":"y"},{"edge":"1*0","step":0.1,"along":"x","labels":false,"length":3},{"edge":"00*","step":2,"from":-2,"to":2,"along":"-x","label":"z"},{"edge":"00*","step":0.5,"along":"-x","labels":false,"length":3}]}],"surfaces":[{"x":"u","y":"v","z":"u*sin(u*v)","u":[0,"pi"],"v":[1,2],"samples":[24,24],"mesh":[20,10],"inside":0.24}],"texts":[{"at":["pi",1,-3.2],"text":"π","italic":true,"dx":-4,"dy":22},{"at":[1,2,2],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y}) = \\mathit{x} sin(\\mathit{xy})","dx":-30,"dy":-22}]}
{{< /apfigure >}}

*The function $z=f(x,y)=x\sin(xy)$ over the rectangular region $R=[0,\pi]\times[1,2].$*

**Solution**

a. We can express $\iint_Rx\sin(xy)\,dA$ in the following two ways: first by integrating with respect to $y$ and then with respect to $x;$ second by integrating with respect to $x$ and then with respect to $y.$

$$
\begin{aligned}&\iint_Rx\sin(xy)\,dA\\[4pt]&=\int_{x=0}^{x=\pi}\int_{y=1}^{y=2}x\sin(xy)\,dy\,dx&&\text{Integrate first with respect to }y.\\[4pt]&=\int_{y=1}^{y=2}\int_{x=0}^{x=\pi}x\sin(xy)\,dx\,dy&&\text{Integrate first with respect to }x.\end{aligned}
$$

b. If we want to integrate with respect to $y$ first and then integrate with respect to $x,$ we see that we can use the substitution $u=xy,$ which gives $du=x\,dy.$ Hence the inner integral is simply $\int\sin u\,du$ and we can change the limits to be functions of $x,$

$$\iint_Rx\sin(xy)\,dA=\int_{x=0}^{x=\pi}\int_{y=1}^{y=2}x\sin(xy)\,dy\,dx=\int_{x=0}^{x=\pi}\left[\int_{u=x}^{u=2x}\sin(u)\,du\right]dx.$$

However, integrating with respect to $x$ first and then integrating with respect to $y$ requires integration by parts for the inner integral, with $u=x$ and $dv=\sin(xy)\,dx.$

Then $du=dx$ and $v=-\tfrac{\cos(xy)}{y},$ so

$$
\begin{aligned}\iint_Rx\sin(xy)\,dA&=\int_{y=1}^{y=2}\int_{x=0}^{x=\pi}x\sin(xy)\,dx\,dy\\[4pt]&=\int_{y=1}^{y=2}\left[-\tfrac{x\cos(xy)}{y}\Big|_{x=0}^{x=\pi}+\tfrac1y\int_{x=0}^{x=\pi}\cos(xy)\,dx\right]dy.\end{aligned}
$$

Since the evaluation is getting complicated, we will only do the computation that is easier to do, which is clearly the first method.

c. Evaluate the double integral using the easier way.

$$
\begin{aligned}\iint_Rx\sin(xy)\,dA&=\int_{x=0}^{x=\pi}\int_{y=1}^{y=2}x\sin(xy)\,dy\,dx\\[4pt]&=\int_{x=0}^{x=\pi}\left[\int_{u=x}^{u=2x}\sin(u)\,du\right]dx=\int_{x=0}^{x=\pi}\left[-\cos u\Big|_{u=x}^{u=2x}\right]dx\\[4pt]&=\int_{x=0}^{x=\pi}(-\cos2x+\cos x)\,dx\\[4pt]&=-\tfrac12\sin2x+\sin x\Big|_{x=0}^{x=\pi}=0.\end{aligned}
$$

{{< fillin
  question="Evaluate the integral $\displaystyle\iint_Rxe^{xy}\,dA$ where $R=[0,1]\times[0,\ln5].$ Enter the exact value."
  answer="\frac{4-\ln5}{\ln5}"
  answerForm="exact"
  answerDisplay="$\tfrac{4-\ln5}{\ln5}$"
  hint="Integrate with respect to $y$ first."
>}}

## Applications of Double Integrals

Double integrals are very useful for finding the area of a region bounded by curves of functions. We describe this situation in more detail in the next section. However, if the region is a rectangular shape, we can find its area by integrating the constant function $f(x,y)=1$ over the region $R.$

{{< callout type="info" >}}
**Definition.** The area of the region $R$ is given by $\displaystyle A(R)=\iint_R1\,dA.$
{{< /callout >}}

This definition makes sense because using $f(x,y)=1$ and evaluating the integral make it a product of length and width. Let’s check this formula with an example and see how this works.

### Example: Finding Area Using a Double Integral

Find the area of the region $R=\left\{(x,y)\mid0\le x\le3,\ 0\le y\le2\right\}$ by using a double integral, that is, by integrating $1$ over the region $R.$

**Solution**

The region is rectangular with length $3$ and width $2,$ so we know that the area is $6.$ We get the same answer when we use a double integral:

$$A(R)=\int_0^2\int_0^31\,dx\,dy=\int_0^2\left[x\Big|_0^3\right]dy=\int_0^23\,dy=3\int_0^2dy=3y\Big|_0^2=3(2)=6.$$

We have already seen how double integrals can be used to find the volume of a solid bounded above by a function $f(x,y)$ over a region $R$ provided $f(x,y)\ge0$ for all $(x,y)$ in $R.$ Here is another example to illustrate this concept.

### Example: Volume of an Elliptic Paraboloid

Find the volume $V$ of the solid $S$ that is bounded by the elliptic paraboloid $2x^2+y^2+z=27,$ the planes $x=3$ and $y=3,$ and the three coordinate planes.

**Solution**

First notice the graph of the surface $z=27-2x^2-y^2$ in the following figure, above the square region $R_1=[-3,3]\times[-3,3].$ However, we need the volume of the solid bounded by the elliptic paraboloid $2x^2+y^2+z=27,$ the planes $x=3$ and $y=3,$ and the three coordinate planes.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = 27 − 2x² − y² in a box with x and y from −3 to 3 and z from 0 to 27. It is a dome whose top is at (0, 0, 27) and which reaches the xy-plane at the four corners of the square region R sub 1.","unit":40,"projection":{"x":[-14.9,1],"y":[23.5,0.72],"z":[90,0.115]},"boxes":[{"from":[-3,-3,0],"to":[3,3,27],"hidden":"dashed","ticks":[{"edge":"*00","step":3,"from":-3,"to":3,"along":"-y","label":"x"},{"edge":"*00","step":1,"along":"-y","labels":false,"length":3},{"edge":"1*0","step":3,"from":-3,"to":3,"along":"x","label":"y"},{"edge":"1*0","step":1,"along":"x","labels":false,"length":3},{"edge":"00*","step":27,"from":0,"to":27,"along":"-x","label":"z","offset":[-7,-3]},{"edge":"00*","step":3,"along":"-x","labels":false,"length":3}]}],"surfaces":[{"x":"u","y":"v","z":"27-2u^2-v^2","u":[-3,3],"v":[-3,3],"samples":[32,32],"mesh":[12,12],"inside":0.24}],"texts":[{"at":[0,3,27],"text":"\\mathit{z} = 27 − 2\\mathit{x}² − \\mathit{y}²","dx":-40,"dy":-40},{"at":[4.3,1,0],"text":"\\mathit{R}_{1}","dx":3,"dy":8}],"segments":[{"from":[4.2,1,0],"to":[3,1,0],"width":"thin","hidden":"show"}]}
{{< /apfigure >}}

*The surface $z=27-2x^2-y^2$ above the square region $R_1=[-3,3]\times[-3,3].$*

Now let’s look at the graph of the surface in the next figure. We determine the volume $V$ by evaluating the double integral over $R_2\text{:}$

{{< apfigure kind="space" >}}
{"ariaLabel":"The part of the surface z = 27 − 2x² − y² with x and y from 0 to 3, in a box with z from 0 to 27. It falls from (0, 0, 27) to the xy-plane at the corner (3, 3, 0) of the square region R sub 2. The solid S lies under it.","unit":85,"projection":{"x":[-14.9,1],"y":[23.5,0.72],"z":[90,0.068]},"boxes":[{"from":[0,0,0],"to":[3,3,27],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"from":0,"to":3,"along":"-y","label":"x"},{"edge":"*00","step":0.25,"along":"-y","labels":false,"length":3},{"edge":"1*0","step":1,"from":0,"to":3,"along":"x","label":"y"},{"edge":"1*0","step":0.25,"along":"x","labels":false,"length":3},{"edge":"00*","step":27,"from":0,"to":27,"along":"-x","label":"z","offset":[-7,-3]},{"edge":"00*","step":3,"along":"-x","labels":false,"length":3}]}],"surfaces":[{"x":"u","y":"v","z":"27-2u^2-v^2","u":[0,3],"v":[0,3],"samples":[32,32],"mesh":[12,12],"inside":0.24}],"texts":[{"at":[1.5,3,27],"text":"\\mathit{z} = 27 − 2\\mathit{x}² − \\mathit{y}²","dx":-30,"dy":-16},{"at":[1.5,-1,0],"text":"\\mathit{R}_{2}","anchor":"end","dx":-2,"dy":10},{"at":[2.2,-0.9,-5],"text":"Solid \\mathit{S}","anchor":"middle","dx":0,"dy":14}],"segments":[{"from":[1.5,-0.95,0],"to":[1.5,0.2,0],"width":"thin","hidden":"show"},{"from":[2.2,-0.9,-5],"to":[2.2,0.8,5],"width":"thin","hidden":"show"}]}
{{< /apfigure >}}

*The solid $S$ lies under the surface $z=27-2x^2-y^2$ above the square region $R_2=[0,3]\times[0,3].$*

*Source note:* The source draws the first of these two figures on left-handed axes, and leaves the subscript off $R_2$ in the integral that follows. Both are corrected here.

$$
\begin{aligned}V&=\iint_{R_2}z\,dA=\iint_{R_2}(27-2x^2-y^2)\,dA\\[4pt]&=\int_{y=0}^{y=3}\int_{x=0}^{x=3}(27-2x^2-y^2)\,dx\,dy&&\text{Convert to iterated integral.}\\[4pt]&=\int_{y=0}^{y=3}\left[27x-\tfrac23x^3-y^2x\right]\Big|_{x=0}^{x=3}dy&&\text{Integrate with respect to }x.\\[4pt]&=\int_{y=0}^{y=3}(63-3y^2)\,dy=63y-y^3\Big|_{y=0}^{y=3}=162.\end{aligned}
$$

{{< fillin
  question="Find the volume of the solid bounded above by the graph of $f(x,y)=xy\sin(x^2y)$ and below by the $xy$-plane on the rectangular region $R=[0,1]\times[0,\pi].$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="Graph the function, set up the integral, and use an iterated integral."
>}}

Recall that we defined the average value of a function of one variable on an interval $[a,b]$ as

$$f_{\text{ave}}=\tfrac{1}{b-a}\int_a^bf(x)\,dx.$$

Similarly, we can define the average value of a function of two variables over a region $R.$ The main difference is that we divide by an area instead of the width of an interval.

{{< callout type="info" >}}
**Definition.** The average value of a function of two variables over a region $R$ is

$$f_{\text{ave}}=\tfrac{1}{\text{Area }R}\iint_Rf(x,y)\,dA.$$
{{< /callout >}}

In the next example we find the average value of a function over a rectangular region. This is a good example of obtaining useful information for an integration by making individual measurements over a grid, instead of trying to find an algebraic expression for a function.

### Example: Calculating Average Storm Rainfall

An unusually moist storm system associated with the remnants of Hurricane Karl dumped 4–8 inches (100–200 mm) of rain in some parts of the Midwest on September 22–23, 2010. The area of rainfall measured $300$ miles east to west and $250$ miles north to south. Estimate the average rainfall over the entire area in those two days.

**Solution**

Place the origin at the southwest corner of the area so that all the values can be considered as being in the first quadrant and hence all are positive. Now divide the entire area into six rectangles ($m=3$ and $n=2$), as shown in the following figure. Assume $f(x,y)$ denotes the storm rainfall in inches at a point approximately $x$ miles to the east of the origin and $y$ miles to the north of the origin. Let $R$ represent the entire area of $250\times300=75{,}000$ square miles. Then the area of each subrectangle is

$$\Delta A=\tfrac16(75{,}000)=12{,}500.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The region from 0 to 300 on the x-axis and 0 to 250 on the y-axis, cut by the lines x = 100, x = 200, and y = 125 into six rectangles, three across and two up. A dot marks the midpoint of each rectangle.","xMin":0,"xMax":335,"yMin":0,"yMax":283,"unit":1.2,"xGridStep":100,"yGridStep":125,"grid":false,"tickLabels":true,"segments":[{"from":[100,0],"to":[100,250]},{"from":[200,0],"to":[200,250]},{"from":[300,0],"to":[300,250]},{"from":[0,125],"to":[300,125]},{"from":[0,250],"to":[300,250]}],"points":[{"at":[50,62.5]},{"at":[50,187.5]},{"at":[150,62.5]},{"at":[150,187.5]},{"at":[250,62.5]},{"at":[250,187.5]}]}
{{< /apfigure >}}

*The area of the storm with rectangular axes, showing the midpoints of each subrectangle.*

Assume $(x_{ij}^*,y_{ij}^*)$ are approximately the midpoints of each subrectangle $R_{ij}.$ The rainfall at each of these points, read from a weather map of the storm, can be estimated as:

At $(x_{11}^*,y_{11}^*)$ the rainfall is $0.08.$

At $(x_{21}^*,y_{21}^*)$ the rainfall is $0.08.$

At $(x_{31}^*,y_{31}^*)$ the rainfall is $0.01.$

At $(x_{12}^*,y_{12}^*)$ the rainfall is $1.70.$

At $(x_{22}^*,y_{22}^*)$ the rainfall is $1.74.$

At $(x_{32}^*,y_{32}^*)$ the rainfall is $3.00.$

According to our definition, the average storm rainfall in the entire area during those two days was

$$
\begin{aligned}f_{\text{ave}}&=\tfrac{1}{\text{Area }R}\iint_Rf(x,y)\,dx\,dy=\tfrac{1}{75{,}000}\iint_Rf(x,y)\,dx\,dy\\[4pt]&\approx\tfrac{1}{75{,}000}\sum_{i=1}^3\sum_{j=1}^2f(x_{ij}^*,y_{ij}^*)\,\Delta A\\[4pt]&=\tfrac{1}{75{,}000}\big[f(x_{11}^*,y_{11}^*)\,\Delta A+f(x_{21}^*,y_{21}^*)\,\Delta A+f(x_{31}^*,y_{31}^*)\,\Delta A\\[4pt]&\quad+f(x_{12}^*,y_{12}^*)\,\Delta A+f(x_{22}^*,y_{22}^*)\,\Delta A+f(x_{32}^*,y_{32}^*)\,\Delta A\big]\\[4pt]&\approx\tfrac{1}{75{,}000}[0.08+0.08+0.01+1.70+1.74+3.00]\,\Delta A\\[4pt]&=\tfrac{1}{75{,}000}[0.08+0.08+0.01+1.70+1.74+3.00](12{,}500)\\[4pt]&=\tfrac{5}{30}[0.08+0.08+0.01+1.70+1.74+3.00]\\[4pt]&\approx1.10.\end{aligned}
$$

During September 22–23, 2010 this area had an average storm rainfall of approximately $1.10$ inches.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A contour map of f on the rectangle from x = −3 to 6 and y = −1 to 4, with a unit grid. The level curves are labeled −4, −2, 0, 2, 4, 6, 8, 10, 12, 14, 16, and 18, and not every level curve is drawn. The curve for −4 is at the upper left, the curve for 2 is a small closed loop left of the y-axis, inside the curve for 4, and the levels rise toward the lower right, where the curve for 18 arches just below the x-axis.","xMin":-3,"xMax":6,"yMin":-1,"yMax":4,"unit":48,"tickLabels":true,"xBareTicks":[-2,-1,2,4,5],"yBareTicks":[-1,1,2,4],"parametric":[{"x":"-1.999+0.29*t-0.072*t^2+0.272*t^3+0.088*t^4+0.129*t^5+0.124*t^6-0.117*t^7-0.146*t^8","y":"3+1.154*t+0.012*t^2-0.047*t^3+0.035*t^4-0.247*t^5-0.209*t^6+0.137*t^7+0.163*t^8","from":-1,"to":1,"light":true},{"x":"-2.026+1.533*t+1.063*t^2-0.952*t^3-1.221*t^4+0.496*t^5+0.551*t^6-0.093*t^7","y":"1.661+2.261*t-0.581*t^2+0.423*t^3+0.817*t^4-0.231*t^5-0.389*t^6+0.043*t^7","from":-1,"to":1,"light":true},{"x":"-1.005+2.36*t+0.38*t^2-0.746*t^3-0.185*t^4-0.066*t^5-0.064*t^6+0.04*t^7","y":"1.619+1.948*t-0.395*t^2+0.9*t^3+0.433*t^4-0.477*t^5-0.147*t^6+0.126*t^7","from":-1,"to":1,"light":true},{"x":"-1.288+0.976*t+0.578*t^2-0.094*t^3-0.005*t^4+0.257*t^5-0.051*t^6-0.152*t^7","y":"0.789+1.573*t-0.365*t^2-0.162*t^3+0.002*t^4-0.07*t^5-0.102*t^6-0.031*t^7","from":-1,"to":1,"light":true},{"x":"-0.146-0.702*t+0.163*t^2+0.232*t^3+0.244*t^4-0.073*t^5-0.388*t^6+0.196*t^7","y":"0.398-1.266*t-0.126*t^2-0.046*t^3+0.227*t^4-0.22*t^5-0.174*t^6+0.222*t^7","from":-1,"to":1,"light":true},{"x":"1.055+2.293*t+0.219*t^2-4.29*t^3-3.389*t^4+8.78*t^5+9.829*t^6-9.67*t^7-11.475*t^8+3.806*t^9+4.568*t^10","y":"1.512+1.791*t-0.253*t^2+2.874*t^3+2.193*t^4-5.521*t^5-5.604*t^6+5.31*t^7+5.882*t^8-1.96*t^9-2.222*t^10","from":-1,"to":1,"light":true},{"x":"1.744+2.309*t+0.843*t^2-0.477*t^3-0.979*t^4-0.761*t^5+0.38*t^6+0.478*t^7","y":"1.705+2.014*t-0.779*t^2+0.417*t^3+1.01*t^4+0.401*t^5-0.427*t^6-0.336*t^7","from":-1,"to":1,"light":true},{"x":"3.024+3.204*t+0.072*t^2-1.723*t^3-0.01*t^4+1.137*t^5+0.152*t^6-0.385*t^7","y":"1.628+1.408*t-0.205*t^2+2.763*t^3+0.315*t^4-2.774*t^5-0.234*t^6+1.099*t^7","from":-1,"to":1,"light":true},{"x":"2.984+2.465*t+0.909*t^2-0.934*t^3-0.536*t^4+0.496*t^5+0.115*t^6-0.066*t^7","y":"1.238+1.199*t-1.636*t^2+0.434*t^3+1.865*t^4+0.386*t^5-0.791*t^6-0.35*t^7","from":-1,"to":1,"light":true},{"x":"3.102+2.078*t+0.932*t^2-0.48*t^3-0.686*t^4+0.339*t^5+0.26*t^6-0.116*t^7","y":"1.015+1.128*t-1.796*t^2-0.302*t^3+1.284*t^4+0.123*t^5-0.601*t^6-0.055*t^7","from":-1,"to":1,"light":true},{"x":"3.801+2.575*t-0.091*t^2-1.862*t^3+0.234*t^4+1.232*t^5-0.154*t^6-0.274*t^7","y":"0.64+0.11*t-2.217*t^2-0.599*t^3+0.609*t^4+1.013*t^5-0.018*t^6-0.524*t^7","from":-1,"to":1,"light":true},{"x":"3.731+1.465*t+0.488*t^2-0.965*t^3-1.252*t^4+0.938*t^5+1.163*t^6-0.332*t^7-0.435*t^8","y":"-0.201+0.126*t-1.029*t^2+0.465*t^3-0.2*t^4-1.184*t^5+0.853*t^6+0.599*t^7-0.414*t^8","from":-1,"to":1,"light":true},{"x":"-0.885-0.41*cos(t)-0.222*sin(t)+0.009*cos(2t)+0.021*sin(2t)-0.053*cos(3t)+0.007*sin(3t)","y":"0.188-0.616*cos(t)+0.392*sin(t)-0.008*cos(2t)-0.006*sin(2t)-0.01*cos(3t)+0.059*sin(3t)","from":0,"to":"2pi","light":true}],"texts":[{"at":[-2.03,2.77],"text":"−4","anchor":"middle","knockout":true},{"at":[-1.47,2.25],"text":"−2","anchor":"middle","knockout":true},{"at":[0.29,2.67],"text":"0","anchor":"middle","knockout":true},{"at":[-1.17,0.87],"text":"4","anchor":"middle","knockout":true},{"at":[-1.22,0.1],"text":"2","anchor":"middle","knockout":true},{"at":[1.76,2.28],"text":"6","anchor":"middle","knockout":true},{"at":[2.92,2.49],"text":"8","anchor":"middle","knockout":true},{"at":[3.53,1.76],"text":"10","anchor":"middle","knockout":true},{"at":[4.37,1.52],"text":"12","anchor":"middle","knockout":true},{"at":[3.8,1.1],"text":"14","anchor":"middle","knockout":true},{"at":[3.72,0.54],"text":"16","anchor":"middle","knockout":true},{"at":[4.43,-0.46],"text":"18","anchor":"middle","knockout":true},{"at":[-3.1,-1.06],"text":"−1","anchor":"end","fontSize":13},{"at":[-3.1,3.94],"text":"4","anchor":"end","fontSize":13}]}
{{< /apfigure >}}

*A contour map of a function $f(x,y).$ Each curve is labeled with the value of $f$ along it. Not every level curve is drawn.*

{{< multiplechoice
  question="The graph above is the contour map of a function $f(x,y)$ on the rectangle $R=[-3,6]\times[-1,4].$ Use the midpoint rule with $m=3$ and $n=2$ to estimate the value of $\displaystyle\iint_Rf(x,y)\,dA.$ Which value is closest to the estimate?"
  answer="$320$"
  hint="Divide the region into six rectangles, and use the contour lines to estimate the values for $f(x,y).$"
>}}
$7$
$43$
$320$
$1{,}900$
{{< /multiplechoice >}}

## Key concepts

- We can use a double Riemann sum to approximate the volume of a solid bounded above by a function of two variables over a rectangular region. By taking the limit, this becomes a double integral representing the volume of the solid.
- Properties of double integrals are useful to simplify computation and find bounds on their values.
- We can use Fubini’s theorem to write and evaluate a double integral as an iterated integral.
- Double integrals are used to calculate the area of a region, the volume under a surface, and the average value of a function of two variables over a rectangular region.

## Key equations

| | |
| :--- | :--- |
| **Double integral** | $\displaystyle\iint_Rf(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A$ |
| **Iterated integral** | $\displaystyle\int_a^b\int_c^df(x,y)\,dy\,dx=\int_a^b\left[\int_c^df(x,y)\,dy\right]dx$ or $\displaystyle\int_c^d\int_a^bf(x,y)\,dx\,dy=\int_c^d\left[\int_a^bf(x,y)\,dx\right]dy$ |
| **Average value of a function of two variables** | $\displaystyle f_{\text{ave}}=\tfrac{1}{\text{Area }R}\iint_Rf(x,y)\,dx\,dy$ |

*Source note:* In the row for the iterated integral, the source prints $dx\,dy$ on the left of the first equation, and the inner limits $b$ and $a$ in reverse order in the second. Both are printed here as in the definition above.

## Key terms

- **double integral** — of the function $f(x,y)$ over the region $R$ in the $xy$-plane is defined as the limit of a double Riemann sum, $\displaystyle\iint_Rf(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A.$
- **double Riemann sum** — of the function $f(x,y)$ over a rectangular region $R$ is $\displaystyle\sum_{i=1}^m\sum_{j=1}^nf(x_{ij}^*,y_{ij}^*)\,\Delta A$ where $R$ is divided into smaller subrectangles $R_{ij}$ and $(x_{ij}^*,y_{ij}^*)$ is an arbitrary point in $R_{ij}$
- **Fubini’s theorem** — if $f(x,y)$ is a function of two variables that is continuous over a rectangular region $R=\left\{(x,y)\in\mathbb{R}^2\mid a\le x\le b,\ c\le y\le d\right\},$ then the double integral of $f$ over the region equals an iterated integral, $\displaystyle\iint_Rf(x,y)\,dy\,dx=\int_a^b\int_c^df(x,y)\,dy\,dx=\int_c^d\int_a^bf(x,y)\,dx\,dy$
- **iterated integral** — for a function $f(x,y)$ over the region $R$ is $\displaystyle\int_a^b\int_c^df(x,y)\,dy\,dx=\int_a^b\left[\int_c^df(x,y)\,dy\right]dx$ or $\displaystyle\int_c^d\int_a^bf(x,y)\,dx\,dy=\int_c^d\left[\int_a^bf(x,y)\,dx\right]dy,$ where $a,b,c,$ and $d$ are any real numbers and $R=[a,b]\times[c,d]$

*Source note:* The last two terms repeat the misprints of the source’s key equations: $dx\,dy$ for $dy\,dx$ in both, and reversed inner limits in the second. They are printed here as in the theorem and the definition above.

## Practice

### Recognize when a function of two variables is integrable over a rectangular region

{{< multiplechoice
  question="Let $f(x,y)=5$ where $y\le x^2$ and $f(x,y)=-4$ where $y>x^2,$ on the rectangular region $R=[0,1]\times[0,1].$ Is $f$ integrable over $R?$"
  answer="Yes, because it is bounded and is discontinuous only on one smooth curve"
  hint="Check two things: whether the values of the function stay between two fixed numbers, and where the function is not continuous."
>}}
Yes, because it is bounded and is discontinuous only on one smooth curve
Yes, because it is continuous at every point of $R$
No, because it is not continuous at every point of $R$
No, because it takes a negative value
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $f(x,y)=\tfrac{1}{x^2}$ where $x>0$ and $f(x,y)=0$ where $x=0,$ on the rectangular region $R=[0,1]\times[0,1].$ Is $f$ integrable over $R?$"
  answer="No, because it is not bounded on $R$"
  hint="Check two things: whether the values of the function stay between two fixed numbers, and where the function is not continuous."
>}}
Yes, because it is discontinuous only on one smooth curve
Yes, because it is defined at every point of $R$
No, because it is discontinuous at some points of $R$
No, because it is not bounded on $R$
{{< /multiplechoice >}}

{{< fillin
  question="Use the midpoint rule with $m=4$ and $n=2$ to estimate the volume of the solid bounded by the surface $z=f(x,y),$ the vertical planes $x=1,$ $x=2,$ $y=1,$ and $y=2,$ and the horizontal plane $z=0,$ where $f(x,y)=4x+2y+8xy.$"
  answer="27"
  answerForm="decimal"
  answerDisplay="$27$"
  hint="Find the midpoints of the four subintervals of $[1,2]$ on the $x$-axis and of the two on the $y$-axis. Each of the eight rectangles has the same area."
>}}

{{< fillin
  question="Estimate $\displaystyle\iint_Rf(x,y)\,dA$ by using a Riemann sum with $m=n=2$ and the sample points to be the lower left corners of the subrectangles of the partition, where $f(x,y)=\sin x-\cos y$ and $R=[0,\pi]\times[0,\pi].$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="The sample points take $x$ and $y$ from the left ends of the two halves of $[0,\pi].$ Evaluate the function at all four points before adding."
>}}

The values of the function $f$ on $R=[8,10]\times[9,11]$ are given in the following table. Each row is a value of $x,$ and each column is a value of $y.$

| $x$ | $y=9$ | $y=9.5$ | $y=10$ | $y=10.5$ | $y=11$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $8$ | $9.8$ | $5$ | $6.7$ | $5$ | $5.6$ |
| $8.5$ | $9.4$ | $4.5$ | $8$ | $5.4$ | $3.4$ |
| $9$ | $8.7$ | $4.6$ | $6$ | $5.5$ | $3.4$ |
| $9.5$ | $6.7$ | $6$ | $4.5$ | $5.4$ | $6.7$ |
| $10$ | $6.8$ | $6.4$ | $5.5$ | $5.7$ | $6.8$ |

{{< fillin
  question="Use the midpoint rule with $m=n=2$ to estimate $\displaystyle\iint_Rf(x,y)\,dA,$ where the values of the function $f$ on $R=[8,10]\times[9,11]$ are given in the table above."
  answer="21.3"
  answerForm="decimal-or-fraction"
  answerDisplay="$21.3$"
  hint="With $m=n=2,$ each subrectangle is a square of side $1.$ Read the table at the center of each square."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Level curves of f in the first quadrant, with x and y from 0 to 1.2. The curve k = 0 is the line y = x. The curves for k = −1/8, −1/4, −1/2, and −1 start on the y-axis, each higher than the last, and rise to the right above the line. The curves for k = 1/8, 1/4, 1/2, and 1 start on the x-axis, each farther right than the last, and rise steeply below the line.","xMin":0,"xMax":1.2,"yMin":0,"yMax":1.2,"xUnit":330,"yUnit":330,"unit":330,"grid":false,"tickLabels":true,"tickStep":0.2,"xMarks":[{"at":1.2,"label":"1.2","italic":false}],"yMarks":[{"at":1.2,"label":"1.2","italic":false}],"hyperbolas":[{"at":[0,0],"a":1.0,"b":1.0,"arrows":false,"vertical":true},{"at":[0,0],"a":0.707107,"b":0.707107,"arrows":false,"vertical":true},{"at":[0,0],"a":0.5,"b":0.5,"arrows":false,"vertical":true},{"at":[0,0],"a":0.353553,"b":0.353553,"arrows":false,"vertical":true},{"at":[0,0],"a":0.353553,"b":0.353553,"arrows":false},{"at":[0,0],"a":0.5,"b":0.5,"arrows":false},{"at":[0,0],"a":0.707107,"b":0.707107,"arrows":false},{"at":[0,0],"a":1.0,"b":1.0,"arrows":false}],"lines":[{"slope":1,"intercept":0,"arrows":false}],"texts":[{"at":[0.03,1.045],"text":"\\mathit{k} = −1"},{"at":[0.03,0.752],"text":"\\mathit{k} = −1/2"},{"at":[0.03,0.545],"text":"\\mathit{k} = −1/4"},{"at":[0.03,0.299],"text":"\\mathit{k} = −1/8"},{"at":[1.215,1.188],"text":"\\mathit{k} = 0"},{"at":[1.215,1.135],"text":"\\mathit{k} = 1/8"},{"at":[1.215,1.079],"text":"\\mathit{k} = 1/4"},{"at":[1.215,0.958],"text":"\\mathit{k} = 1/2"},{"at":[1.215,0.651],"text":"\\mathit{k} = 1"}]}
{{< /apfigure >}}

*The level curves $f(x,y)=k$ of a function $f.$*

{{< multiplechoice
  question="The level curves $f(x,y)=k$ of the function $f$ are given in the graph above, where $k$ is a constant. Apply the midpoint rule with $m=n=2$ to estimate the double integral $\displaystyle\iint_Rf(x,y)\,dA,$ where $R=[0.2,1]\times[0,0.8].$ Which value is closest to the estimate?"
  answer="$0.11$"
  hint="Each subrectangle is a square of side $0.4.$ Estimate $f$ at each center from the level curves on either side of it, add the four values, and multiply by the area of one square."
>}}
$0.11$
$0.18$
$0.45$
$0.70$
{{< /multiplechoice >}}

### Recognize and use some of the properties of double integrals

{{< fillin
  question="Calculate the integral $\displaystyle\int_{\ln2}^{\ln3}\left(\int_0^1e^{x+y}\,dy\right)dx$ by interchanging the order of integration. Enter the exact value."
  answer="e-1"
  answerForm="exact"
  answerDisplay="$e-1$"
  hint="Write $e^{x+y}$ as a product of a function of $x$ and a function of $y,$ and use property vi."
>}}

*Source note:* The source prints the letter $l$ for the upper limit $1$ of the inner integral.

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_0^\pi\int_0^{\pi/2}\sin(2x)\cos(3y)\,dx\,dy$ by choosing the order of integration."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="The integrand is a product of a function of $x$ and a function of $y,$ so property vi splits the integral into two single integrals."
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_1^e\int_1^e\left[\tfrac1x\sin(\ln x)+\tfrac1y\cos(\ln y)\right]dx\,dy$ by choosing the order of integration. Enter the exact value."
  answer="(e-1)(1+\sin1-\cos1)"
  answerForm="exact"
  answerDisplay="$(e-1)(1+\sin1-\cos1)$"
  hint="Use property i to split the sum. In each piece one of the two single integrals is the length of an interval, and the other is a substitution."
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_0^1\int_1^2xe^{x+4y}\,dy\,dx$ by choosing the order of integration. Enter the exact value."
  answer="\frac{1}{4}e^{4}(e^{4}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac14e^4(e^4-1)$"
  hint="Factor the integrand as $\left(xe^x\right)\left(e^{4y}\right)$ and use property vi. The integral in $x$ needs integration by parts."
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_1^e\int_1^e\left(\tfrac{\ln y}{\sqrt y}+\tfrac{\ln x}{\sqrt x}\right)dy\,dx$ by choosing the order of integration. Enter the exact value."
  answer="4(e-1)(2-\sqrt{e})"
  answerForm="exact"
  answerDisplay="$4(e-1)(2-\sqrt e)$"
  hint="Use property i. The two pieces are equal, because one becomes the other when $x$ and $y$ trade places. Integrate $\tfrac{\ln x}{\sqrt x}$ by parts."
>}}

### Evaluate a double integral over a rectangular region by writing it as an iterated integral

{{< fillin
  question="Calculate the integral $\displaystyle\int_{-1}^1\left(\int_{-2}^2(2x+3y+5)\,dx\right)dy$ by interchanging the order of integration."
  answer="40"
  answerForm="decimal"
  answerDisplay="$40$"
  hint="Integrate with respect to $y$ from $-1$ to $1$ first, holding $x$ constant."
>}}

{{< fillin
  question="Calculate the integral $\displaystyle\int_1^{27}\left(\int_1^2\left(\sqrt[3]{x}+\sqrt[3]{y}\right)dy\right)dx$ by interchanging the order of integration. Enter the exact value."
  answer="\frac{81}{2}+39\sqrt[3]{2}"
  answerForm="exact"
  answerDisplay="$\tfrac{81}{2}+39\sqrt[3]{2}$"
  hint="Integrate with respect to $x$ from $1$ to $27$ first. Write each cube root as a power, and remember that $\sqrt[3]{y}$ is a constant in that step."
>}}

{{< fillin
  question="Calculate the integral $\displaystyle\int_1^6\left(\int_2^9\tfrac{\sqrt y}{x^2}\,dy\right)dx$ by interchanging the order of integration. Enter the exact value."
  answer="15-\frac{10\sqrt{2}}{9}"
  answerForm="exact"
  answerDisplay="$15-\tfrac{10\sqrt2}{9}$"
  hint="Integrate $x^{-2}$ from $1$ to $6$ first, with $\sqrt y$ held constant."
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_1^2\int_1^2\left(\tfrac{\ln y}{x}+\tfrac{x}{2y+1}\right)dy\,dx$ by choosing the order of integration. Enter the exact value."
  answer="\frac{3}{4}\ln(\frac{5}{3})+2(\ln2)^{2}-\ln2"
  answerForm="exact"
  answerDisplay="$\tfrac34\ln\left(\tfrac53\right)+2\ln^22-\ln2$"
  hint="Integrate $\ln y$ by parts, and use the substitution $u=2y+1$ in the second term."
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_1^{\sqrt3}\int_1^2y\arctan\left(\tfrac1x\right)dy\,dx$ by choosing the order of integration. Enter the exact value."
  answer="\frac{1}{8}((2\sqrt{3}-3)\pi+6\ln2)"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac18\left[(2\sqrt3-3)\pi+6\ln2\right]$"
  hint="Integrate with respect to $y$ first. For $\arctan\left(\tfrac1x\right),$ use integration by parts with $dv=dx.$"
>}}

{{< fillin
  question="Evaluate the iterated integral $\displaystyle\int_0^1\int_1^2\left(\tfrac{x}{x^2+y^2}\right)dy\,dx$ by choosing the order of integration. Enter the exact value."
  answer="-\frac{\pi}{4}+\ln(\frac{5}{4})-\frac{1}{2}\ln2+\arctan2"
  answerForm="exact"
  answerDisplay="$-\tfrac{\pi}{4}+\ln\left(\tfrac54\right)-\tfrac12\ln2+\arctan2$"
  hint="Integrate with respect to $x$ first, with the substitution $u=x^2+y^2.$ The integrals that remain are logarithms of $1+y^2$ and of $y,$ and need integration by parts."
>}}

### Use a double integral to calculate the area of a region, volume under a surface, or average value of a function over a plane region

The depth of a children’s 4-ft by 4-ft swimming pool, measured at 1-ft intervals, is given in the following table. Each row is a value of $x,$ and each column is a value of $y,$ in feet.

| $x$ | $y=0$ | $y=1$ | $y=2$ | $y=3$ | $y=4$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $1$ | $1.5$ | $2$ | $2.5$ | $3$ |
| $1$ | $1$ | $1.5$ | $2$ | $2.5$ | $3$ |
| $2$ | $1$ | $1.5$ | $1.5$ | $2.5$ | $3$ |
| $3$ | $1$ | $1$ | $1.5$ | $2$ | $2.5$ |
| $4$ | $1$ | $1$ | $1$ | $1.5$ | $2$ |

{{< fillin
  question="Estimate the volume of water in the swimming pool by using a Riemann sum with $m=n=2.$ Select the sample points using the midpoint rule on $R=[0,4]\times[0,4].$ Enter the volume in cubic feet."
  answer="28"
  answerForm="decimal"
  answerDisplay="$28\text{ ft}^3$"
  hint="Each of the four subrectangles is a square of side $2$ ft. Read the depth at the center of each one."
>}}

{{< fillin
  question="Approximate the average depth of the swimming pool, using the volume you estimated. Enter the depth in feet."
  answer="1.75"
  answerForm="decimal-or-fraction"
  answerDisplay="$1.75$ ft"
  hint="The average value of a function is its double integral divided by the area of the region."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A quarter of a cylinder in a cube with x, y, and z from 0 to 2. The curved surface z = √(4 − y²) starts along the top edge above the x-axis and falls to the xy-plane along the edge where y = 2. The flat front face, at x = 2, is a quarter of a disk.","unit":100,"projection":{"x":[214,0.75],"y":[-13,1.05],"z":[90,1.05]},"boxes":[{"from":[0,0,0],"to":[2,2,2],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.5,"from":0,"to":2,"along":"x","label":"y"},{"edge":"1*0","step":0.1,"along":"x","labels":false,"length":3},{"edge":"*10","step":0.5,"from":0,"to":2,"along":"y","label":"x"},{"edge":"*10","step":0.1,"along":"y","labels":false,"length":3},{"edge":"10*","step":0.5,"from":0,"to":2,"along":"-y","label":"z"},{"edge":"10*","step":0.1,"along":"-y","labels":false,"length":3}]}],"surfaces":[{"x":"v","y":"2*sin(u)","z":"2*cos(u)","u":[0,"pi/2"],"v":[0,2],"samples":[40,2],"fill":0.1},{"x":"2","y":"2*v*sin(u)","z":"2*v*cos(u)","u":[0,"pi/2"],"v":[0,1],"samples":[40,2],"fill":0.24}]}
{{< /apfigure >}}

*The solid lying under the surface $z=\sqrt{4-y^2}$ and above the rectangular region $R=[0,2]\times[0,2].$*

{{< fillin
  question="The solid lying under the surface $z=\sqrt{4-y^2}$ and above the rectangular region $R=[0,2]\times[0,2]$ is illustrated in the graph above. Evaluate the double integral $\displaystyle\iint_Rf(x,y)\,dA,$ where $f(x,y)=\sqrt{4-y^2},$ by finding the volume of the corresponding solid. Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$2\pi$"
  hint="The solid is part of a cylinder of radius $2$ whose axis is the $x$-axis. Decide what fraction of the full cylinder it is, and how long it is."
>}}

{{< fillin
  question="Find the average value of the function $f(x,y)=-x+2y$ over the rectangle $R=[0,1]\times[0,1].$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac12$"
  hint="Evaluate the double integral of $f$ over $R,$ and divide by the area of $R.$"
>}}

{{< fillin
  question="Find the average value of the function $f(x,y)=\sinh x+\sinh y$ over the rectangle $R=[0,1]\times[0,2].$ Enter the exact value."
  answer="\frac{1}{2}(2\cosh1+\cosh2-3)"
  answerForm="exact"
  answerDisplay="$\tfrac12(2\cosh1+\cosh2-3)$"
  hint="An antiderivative of $\sinh x$ is $\cosh x,$ and $\cosh0=1.$ Do not forget to divide by the area of $R.$"
>}}

{{< fillin
  question="The function $f$ is given in terms of double integrals as $\displaystyle f(x,y)=\int_0^y\int_0^x(xs+yt)\,ds\,dt,$ where $(x,y)\in R=[0,1]\times[0,1].$ Determine the explicit form of the function $f.$ Enter $f(x,y)$ as an expression in $x$ and $y.$"
  answer="\frac{1}{2}xy(x^{2}+y^{2})"
  answerDisplay="$f(x,y)=\tfrac12xy(x^2+y^2)$"
  hint="The variables of integration are $s$ and $t.$ Treat $x$ and $y$ as constants, and integrate with respect to $s$ first."
>}}

{{< fillin
  question="For the function $\displaystyle f(x,y)=\int_0^y\int_0^x(xs+yt)\,ds\,dt$ of the previous question, find the volume of the solid under the surface $z=f(x,y)$ and above the region $R=[0,1]\times[0,1].$"
  answer="\frac{1}{8}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac18$"
  hint="Integrate the explicit form you found over the square, one variable at a time."
>}}

{{< fillin
  question="Consider the function $f(x,y)=e^{-x^2-y^2},$ where $(x,y)\in R=[-1,1]\times[-1,1].$ Use the midpoint rule with $m=n=2$ to estimate the double integral $\displaystyle I=\iint_Re^{-x^2-y^2}\,dA.$ Round your answer to the nearest hundredth."
  answer="2.43"
  answerForm="decimal"
  answerDisplay="$2.43$"
  hint="The four squares have side $1.$ By symmetry the function has the same value at all four midpoints."
>}}

{{< fillin
  question="For the function $f(x,y)=e^{-x^2-y^2}$ and $m=n=2,$ use the midpoint estimate of the previous question to find the average value of $f$ over the region $R=[-1,1]\times[-1,1].$ Round your answer to the nearest hundredth."
  answer="0.61"
  answerForm="decimal"
  answerDisplay="$0.61$"
  hint="Divide the unrounded estimate of the integral by the area of $R.$"
>}}

{{< fillin
  question="The functions $f_n(x,y)=x^n+y^n+xy,$ $(x,y)\in R=[0,1]\times[0,1],$ are given, where $n\ge1$ is a natural number. Find the volume of the solids $S_n$ under the surfaces $z=f_n(x,y)$ and above the region $R.$ Enter the volume in terms of $n.$"
  answer="\frac{2}{n+1}+\frac{1}{4}"
  answerDisplay="$\tfrac{2}{n+1}+\tfrac14$"
  hint="Integrate the three terms separately. The first two give equal volumes."
>}}

{{< fillin
  question="For the functions $f_n(x,y)=x^n+y^n+xy$ of the previous question, determine the limit of the volumes of the solids $S_n$ as $n$ increases without bound."
  answer="\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac14$"
  hint="See which part of the volume depends on $n,$ and what happens to it as $n\to\infty.$"
>}}

{{< fillin
  question="An isotherm map is a chart connecting points having the same temperature at a given time for a given period of time. The midpoint rule with $m=n$ approximates the average value of a function on a rectangular region by the average of its values at the $n^2$ midpoints, $\displaystyle f_{\text{ave}}\approx\tfrac{1}{n^2}\sum_{i,j=1}^nf\left(\tfrac12(x_{i-1}+x_i),\tfrac12(y_{j-1}+y_j)\right).$ On an isotherm map of a rectangular region, the temperatures at the four midpoints for $m=n=2$ are $71,$ $72,$ $40,$ and $43$ degrees Fahrenheit. Apply the midpoint rule to find the average temperature over the region. Enter the temperature in degrees Fahrenheit."
  answer="56.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$56.5^\circ\text{F}$"
  hint="Here $n=2,$ so there are four midpoints, and each has the same weight in the average."
>}}

*Source note:* The source has the reader take the four temperatures from a printed weather map. They are given here in the question instead.

---

<small>This section is adapted from [Calculus Volume 3, Section 5.1: Double Integrals over Rectangular Regions](https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The surface over the rectangle, the solid cut by slices, and the contour map, which the source draws without formulas, are formulas fitted to its drawings. The two panels of the figure for Fubini’s theorem and of the figure of the elliptic paraboloid stand one under another, and the paraboloid over the larger square, which the source draws on left-handed axes, is drawn with its axes placed as in the panel over the smaller one. The decimal zeros of some tick labels are dropped, the marks of width and height in the figure of the divided rectangle stand beside its axes, the level curves are labeled on the graph instead of in a color key, and the labels of the contour map stand beside their curves. The two weather maps of the storm example are replaced by a plain grid with the six midpoints, and the example’s text no longer refers to the maps’ colors or to a caption naming the states. Cross-references to numbered figures and examples are reworded. “Rectangular pairs” is corrected to “ordered pairs,” the properties are referred to by the Roman numerals that number them, two reasons in the example on properties i and ii are moved down one line to the steps they explain, some approximation signs between equal quantities in the storm example are equals signs, the region of the integral in the paraboloid example is named with its subscript, and a missing plural is supplied in the key concepts. The order of the differentials and the limits of the iterated integrals are corrected in the key equations and the key terms. Checkpoints appear as interactive questions beside the examples they follow; the checkpoint that asks for a proof of an inequality asks for the bounds of the integrand instead, the source’s one hint is divided between its two parts, and an added sentence finishes the proof; and the checkpoint on the contour map asks which value is closest to the estimate and leaves out the average value. Practice uses a selection of the section’s exercises, grouped by objective, each with its set’s instruction written into the question; two of its questions are written for this page from the section’s own text, and the hints in Practice are original. In the exercise on $e^{x+y},$ the upper limit misprinted as a letter is corrected. The exercise on level curves asks which value is closest and leaves out the average value. The tables name the variables in their headers. The exercise on a function given by a double integral leaves out its average value and its plot, the exercise on $e^{-x^2-y^2}$ is asked for $m=n=2$ only and without its graph, and both drop the source’s technology mark. The isotherm map is omitted, its four temperatures are given in the question, and the formula of the exercise before it is folded in. Fubini’s theorem is printed on two lines, some of the reasons beside the steps in the example on properties i and ii are shortened, and the caption of the contour map says that not every level curve is drawn.</small>
