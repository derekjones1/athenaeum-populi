---
title: "Moments and Centers of Mass"
description: >-
  The center of mass of point masses on a line and in the plane, the centroid
  of a thin plate by integration and by symmetry, and volumes by the theorem
  of Pappus — adapted from OpenStax Calculus Volume 1, Section 6.6.
source_section: "6.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the center of mass of objects distributed along a line.
- Locate the center of mass of a thin plate.
- Use symmetry to help locate the centroid of a thin plate.
- Apply the theorem of Pappus for volume.
{{< /callout >}}

In this section, we consider centers of mass (also called *centroids*, under certain conditions) and moments. The basic idea of the center of mass is the notion of a balancing point. Many of us have seen performers who spin plates on the ends of sticks. The performers try to keep several of them spinning without allowing any of them to drop. If we look at a single plate (without spinning it), there is a sweet spot on the plate where it balances perfectly on the stick. If we put the stick anywhere other than that sweet spot, the plate does not balance and it falls to the ground. (That is why performers spin the plates; the spin helps keep the plates from falling even if the stick is not exactly in the right place.) Mathematically, that sweet spot is called the *center of mass of the plate*.

In this section, we first examine these concepts in a one-dimensional context, then expand our development to consider centers of mass of two-dimensional regions and symmetry. Last, we use centroids to find the volume of certain solids by applying the theorem of Pappus.

## Center of Mass and Moments

Let’s begin by looking at the center of mass in a one-dimensional context. Consider a long, thin wire or rod of negligible mass resting on a fulcrum, as shown in panel (a) of the following figure. Now suppose we place objects having masses $m_1$ and $m_2$ at distances $d_1$ and $d_2$ from the fulcrum, respectively, as shown in panel (b).

{{< apfigure kind="figure" >}}
{"unit":30,"segments":[{"from":[0,0],"to":[10.967,0]}],"polygons":[{"points":[[5.467,0],[6.0,-1.1],[4.933,-1.1]],"fill":true}],"texts":[{"at":[5.467,-1.85],"text":"(a)","anchor":"middle"}],"ariaLabel":"Panel (a): a thin horizontal rod resting on the point of a triangular fulcrum at its middle."}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"unit":30,"segments":[{"from":[0,0],"to":[10.967,0]},{"from":[1.933,1.033],"to":[1.933,3.3]},{"from":[7.267,1.033],"to":[7.267,3.3]},{"from":[5.467,0],"to":[5.467,3.3]},{"from":[1.933,2.533],"to":[5.467,2.533],"arrow":"both","gapTexts":true},{"from":[5.467,2.533],"to":[7.267,2.533],"arrow":"both","gapTexts":true}],"polygons":[{"points":[[5.467,0],[6.0,-1.13],[4.933,-1.13]],"fill":true},{"points":[[1.4,0],[2.433,0],[2.433,1.033],[1.4,1.033]],"fill":true},{"points":[[6.767,0],[7.8,0],[7.8,1.033],[6.767,1.033]],"fill":true}],"texts":[{"at":[1.917,0.3],"text":"m₁","italic":true,"anchor":"middle"},{"at":[7.283,0.3],"text":"m₂","italic":true,"anchor":"middle"},{"at":[3.7,2.363],"text":"d₁","italic":true,"anchor":"middle"},{"at":[6.367,2.363],"text":"d₂","italic":true,"anchor":"middle"},{"at":[5.467,-1.85],"text":"(b)","anchor":"middle"}],"ariaLabel":"Panel (b): the same rod and fulcrum with two square masses resting on the rod, m sub 1 to the left of the fulcrum and m sub 2, nearer to it, to the right. Vertical lines rise from each mass and from the fulcrum, and dimension arrows between them mark the distance d sub 1 from m sub 1 to the fulcrum and the shorter distance d sub 2 from the fulcrum to m sub 2."}
{{< /apfigure >}}

*(a) A thin rod rests on a fulcrum. (b) Masses are placed on the rod.*

The most common real-life example of a system like this is a playground seesaw, or teeter-totter, with children of different weights sitting at different distances from the center. On a seesaw, if one child sits at each end, the heavier child sinks down and the lighter child is lifted into the air. If the heavier child slides in toward the center, though, the seesaw balances. Applying this concept to the masses on the rod, we note that the masses balance each other if and only if $m_1d_1=m_2d_2.$

In the seesaw example, we balanced the system by moving the masses (children) with respect to the fulcrum. However, we are really interested in systems in which the masses are not allowed to move, and instead we balance the system by moving the fulcrum. Suppose we have two point masses, $m_1$ and $m_2,$ located on a number line at points $x_1$ and $x_2,$ respectively (see the following figure). The center of mass, $\overline{x},$ is the point where the fulcrum should be placed to make the system balance.

{{< apfigure kind="figure" >}}
{"unit":30,"segments":[{"from":[0.0,0],"to":[9.333,0],"arrow":"both"},{"from":[5.55,-0.15],"to":[5.55,0.15]}],"polygons":[{"points":[[2.917,0],[3.917,0],[3.917,1],[2.917,1]],"fill":true},{"points":[[6.467,0],[7.467,0],[7.467,1],[6.467,1]],"fill":true}],"points":[{"at":[3.417,0]},{"at":[6.967,0]}],"texts":[{"at":[3.417,0.38],"text":"m₁","italic":true,"anchor":"middle"},{"at":[6.967,0.38],"text":"m₂","italic":true,"anchor":"middle"},{"at":[3.417,-0.75],"text":"x₁","italic":true,"anchor":"middle"},{"at":[5.55,-0.75],"text":"x̄","italic":true,"anchor":"middle"},{"at":[6.967,-0.75],"text":"x₂","italic":true,"anchor":"middle"},{"at":[9.533,-0.12],"text":"x","italic":true}],"ariaLabel":"A horizontal x-axis with arrowheads at both ends. Square mass m sub 1 sits on the axis at the point x sub 1, and square mass m sub 2 sits farther right at the point x sub 2; a tick between them, nearer to x sub 2, is labeled x bar."}
{{< /apfigure >}}

*The center of mass $\overline{x}$ is the balance point of the system.*

Thus, we have

$$\begin{aligned}m_1\lvert\overline{x}-x_1\rvert&=m_2\lvert x_2-\overline{x}\rvert\\[4pt]m_1(\overline{x}-x_1)&=m_2(x_2-\overline{x})\\[4pt]m_1\overline{x}-m_1x_1&=m_2x_2-m_2\overline{x}\\[4pt]\overline{x}(m_1+m_2)&=m_1x_1+m_2x_2\\[4pt]\overline{x}&=\tfrac{m_1x_1+m_2x_2}{m_1+m_2}.\end{aligned}$$

The expression in the numerator, $m_1x_1+m_2x_2,$ is called the *first moment of the system with respect to the origin.* If the context is clear, we often drop the word *first* and just refer to this expression as the **moment** of the system. The expression in the denominator, $m_1+m_2,$ is the total mass of the system. Thus, the **center of mass** of the system is the point at which the total mass of the system could be concentrated without changing the moment.

This idea is not limited just to two point masses. In general, if $n$ masses, $m_1,m_2,\ldots,m_n,$ are placed on a number line at points $x_1,x_2,\ldots,x_n,$ respectively, then the center of mass of the system is given by

$$\overline{x}=\frac{\sum_{i=1}^nm_ix_i}{\sum_{i=1}^nm_i}.$$

{{< callout type="info" >}}
**Center of Mass of Objects on a Line**

Let $m_1,m_2,\ldots,m_n$ be point masses placed on a number line at points $x_1,x_2,\ldots,x_n,$ respectively, and let $m=\sum_{i=1}^nm_i$ denote the total mass of the system. Then, the moment of the system with respect to the origin is given by

$$M=\sum_{i=1}^nm_ix_i$$

and the center of mass of the system is given by

$$\overline{x}=\frac{M}{m}.$$
{{< /callout >}}

We apply this theorem in the following example.

### Example: Finding the Center of Mass of Objects along a Line

Suppose four point masses are placed on a number line as follows:

$$\begin{array}{ll}m_1=30\text{ kg, placed at }x_1=-2\text{ m}\qquad&m_2=5\text{ kg, placed at }x_2=3\text{ m}\\[4pt]m_3=10\text{ kg, placed at }x_3=6\text{ m}\qquad&m_4=15\text{ kg, placed at }x_4=-3\text{ m.}\end{array}$$

Find the moment of the system with respect to the origin and find the center of mass of the system.

**Solution**

First, we need to calculate the moment of the system:

$$\begin{aligned}M&=\sum_{i=1}^4m_ix_i\\[4pt]&=-60+15+60-45=-30.\end{aligned}$$

Now, to find the center of mass, we need the total mass of the system:

$$\begin{aligned}m&=\sum_{i=1}^4m_i\\[4pt]&=30+5+10+15=60\text{ kg.}\end{aligned}$$

Then we have

$$\overline{x}=\frac{M}{m}=\frac{-30}{60}=-\frac{1}{2}.$$

The center of mass is located 1/2 m to the left of the origin.

Suppose four point masses are placed on a number line as follows:

$$\begin{array}{ll}m_1=12\text{ kg, placed at }x_1=-4\text{ m}\qquad&m_2=12\text{ kg, placed at }x_2=4\text{ m}\\[4pt]m_3=30\text{ kg, placed at }x_3=2\text{ m}\qquad&m_4=6\text{ kg, placed at }x_4=-6\text{ m.}\end{array}$$

{{< fillin
  question="Find the moment of the system with respect to the origin. Enter the moment in kilogram-meters."
  answer="24"
  answerForm="decimal"
  answerDisplay="$M=24$"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Find the center of mass of the system. Enter the center of mass in meters."
  answer="\frac{2}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\overline{x}=\tfrac{2}{5}$ m"
  hint="Use the process from the previous example."
>}}

We can generalize this concept to find the center of mass of a system of point masses in a plane. Let $m_1$ be a point mass located at point $(x_1,y_1)$ in the plane. Then the moment $M_x$ of the mass with respect to the $x$-axis is given by $M_x=m_1y_1.$ Similarly, the moment $M_y$ with respect to the $y$-axis is given by $M_y=m_1x_1.$ Notice that the $x$-coordinate of the point is used to calculate the moment with respect to the $y$-axis, and vice versa. The reason is that the $x$-coordinate gives the distance from the point mass to the $y$-axis, and the $y$-coordinate gives the distance to the $x$-axis (see the following figure).

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":5.3,"yMin":-1.5,"yMax":4.4,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":3,"label":"x₁"}],"yMarks":[{"at":2,"label":"y₁"}],"segments":[{"from":[0,2],"to":[3,2],"dashed":true},{"from":[3,0],"to":[3,2],"dashed":true}],"points":[{"at":[3,2],"label":"\\mathit{m}₁","labelSide":"e"}],"ariaLabel":"The x- and y-axes with a point mass m sub 1 plotted in the first quadrant. Dashed lines run from the point straight down to x sub 1 on the x-axis and straight across to y sub 1 on the y-axis."}
{{< /apfigure >}}

*Point mass $m_1$ is located at point $(x_1,y_1)$ in the plane.*

If we have several point masses in the $xy$-plane, we can use the moments with respect to the $x$- and $y$-axes to calculate the $x$- and $y$-coordinates of the center of mass of the system.

{{< callout type="info" >}}
**Center of Mass of Objects in a Plane**

Let $m_1,m_2,\ldots,m_n$ be point masses located in the $xy$-plane at points $(x_1,y_1),(x_2,y_2),\ldots,(x_n,y_n),$ respectively, and let $m=\sum_{i=1}^nm_i$ denote the total mass of the system. Then the moments $M_x$ and $M_y$ of the system with respect to the $x$- and $y$-axes, respectively, are given by

$$M_x=\sum_{i=1}^nm_iy_i\quad\text{and}\quad M_y=\sum_{i=1}^nm_ix_i.$$

Also, the coordinates of the center of mass $(\overline{x},\overline{y})$ of the system are

$$\overline{x}=\frac{M_y}{m}\quad\text{and}\quad\overline{y}=\frac{M_x}{m}.$$
{{< /callout >}}

The next example demonstrates how to apply this theorem.

### Example: Finding the Center of Mass of Objects in a Plane

Suppose three point masses are placed in the $xy$-plane as follows (assume coordinates are given in meters):

$$\begin{array}{l}m_1=2\text{ kg, placed at }(-1,3),\\[4pt]m_2=6\text{ kg, placed at }(1,1),\\[4pt]m_3=4\text{ kg, placed at }(2,-2).\end{array}$$

Find the center of mass of the system.

**Solution**

First we calculate the total mass of the system:

$$m=\sum_{i=1}^3m_i=2+6+4=12\text{ kg.}$$

Next we find the moments with respect to the $x$- and $y$-axes:

$$\begin{aligned}M_y&=\sum_{i=1}^3m_ix_i=-2+6+8=12,\\[4pt]M_x&=\sum_{i=1}^3m_iy_i=6+6-8=4.\end{aligned}$$

Then we have

$$\overline{x}=\frac{M_y}{m}=\frac{12}{12}=1\quad\text{and}\quad\overline{y}=\frac{M_x}{m}=\frac{4}{12}=\frac{1}{3}.$$

The center of mass of the system is $(1,1/3),$ in meters.

Suppose three point masses are placed in the plane as follows (assume coordinates are given in meters):

$$\begin{array}{l}m_1=5\text{ kg, placed at }(-2,-3),\\[4pt]m_2=3\text{ kg, placed at }(2,3),\\[4pt]m_3=2\text{ kg, placed at }(-3,-2).\end{array}$$

{{< fillin
  question="Find the center of mass of the system. Enter its coordinates in meters."
  answer="(-1,-1)"
  answerForm="decimal"
  answerDisplay="$(-1,-1)$ m"
  hint="Use the process from the previous example."
>}}

*Source note:* the source says these three masses are placed “on a number line”; each is given a point of the plane, and the page says they are placed in the plane.

## Center of Mass of Thin Plates

So far we have looked at systems of point masses on a line and in a plane. Now, instead of having the mass of a system concentrated at discrete points, we want to look at systems in which the mass of the system is distributed continuously across a thin sheet of material. For our purposes, we assume the sheet is thin enough that it can be treated as if it is two-dimensional. Such a sheet is called a **lamina**. Next we develop techniques to find the center of mass of a lamina. In this section, we also assume the density of the lamina is constant.

Laminas are often represented by a two-dimensional region in a plane. The geometric center of such a region is called its **centroid**. Since we have assumed the density of the lamina is constant, the center of mass of the lamina depends only on the shape of the corresponding region in the plane; it does not depend on the density. In this case, the center of mass of the lamina corresponds to the centroid of the delineated region in the plane. As with systems of point masses, we need to find the total mass of the lamina, as well as the moments of the lamina with respect to the $x$- and $y$-axes.

We first consider a lamina in the shape of a rectangle. Recall that the center of mass of a lamina is the point where the lamina balances. For a rectangle, that point is both the horizontal and vertical center of the rectangle. Based on this understanding, it is clear that the center of mass of a rectangular lamina is the point where the diagonals intersect, which is a result of the **symmetry principle**, and it is stated here without proof.

{{< callout type="info" >}}
**The Symmetry Principle**

If a region $R$ is symmetric about a line $l,$ then the centroid of $R$ lies on $l.$
{{< /callout >}}

Let’s turn to more general laminas. Suppose we have a lamina bounded above by the graph of a continuous function $f(x),$ below by the $x$-axis, and on the left and right by the lines $x=a$ and $x=b,$ respectively, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-1.3,"xMax":6.2,"yMin":-1.4,"yMax":5.1,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":0.96,"label":"a"},{"at":4.6,"label":"b"}],"curves":[{"kind":"cosine","a":-1.18,"b":0.85,"h":2.485,"k":2.918,"from":0,"to":5.54,"arrows":false}],"areas":[{"top":{"curve":{"kind":"cosine","a":-1.18,"b":0.85,"h":2.485,"k":2.918}},"from":0.96,"to":4.6}],"texts":[{"at":[2.78,3.62],"text":"y = f(x)","italic":true},{"at":[2.5,0.78],"text":"R","italic":true}],"ariaLabel":"A curve labeled y = f(x) above the x-axis, starting on the y-axis, dipping to a low point and rising again to the right. The region under it, between x = a and x = b on the x-axis, is shaded and labeled R."}
{{< /apfigure >}}

*A region in the plane representing a lamina.*

As with systems of point masses, to find the center of mass of the lamina, we need to find the total mass of the lamina, as well as the moments of the lamina with respect to the $x$- and $y$-axes. As we have done many times before, we approximate these quantities by partitioning the interval $[a,b]$ and constructing rectangles.

For $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of $[a,b].$ Recall that we can choose any point within the interval $[x_{i-1},x_i]$ as our $x_i^*.$ In this case, we want $x_i^*$ to be the $x$-coordinate of the centroid of our rectangles. Thus, for $i=1,2,\ldots,n,$ we select $x_i^*\in[x_{i-1},x_i]$ such that $x_i^*$ is the midpoint of the interval. That is, $x_i^*=(x_{i-1}+x_i)/2.$ Now, for $i=1,2,\ldots,n,$ construct a rectangle of height $f(x_i^*)$ on $[x_{i-1},x_i].$ The center of mass of this rectangle is $(x_i^*,(f(x_i^*))/2),$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-1.3,"xMax":6.2,"yMin":-1.4,"yMax":5.1,"unit":26,"grid":false,"tickLabels":false,"curves":[{"kind":"cosine","a":-1.18,"b":0.85,"h":2.485,"k":2.918,"from":0,"to":5.54,"arrows":false}],"areas":[{"top":1.745,"from":2.44,"to":2.78}],"segments":[{"from":[2.44,0],"to":[2.44,1.745]},{"from":[2.78,0],"to":[2.78,1.745]},{"from":[2.44,1.745],"to":[2.78,1.745]},{"from":[2.1,2.9],"to":[2.51,1.073],"arrows":"end"},{"from":[3.08,0],"to":[3.08,1.745],"arrows":true}],"points":[{"at":[2.61,0.873]}],"texts":[{"at":[0.75,3.15],"text":"(xᵢ*, f(xᵢ*)/2)","italic":true},{"at":[1.56,0.74],"text":"xᵢ*","italic":true},{"at":[3.28,0.74],"text":"f(xᵢ*)","italic":true},{"at":[4.0,3.7],"text":"f(x)","italic":true},{"at":[1.0,-0.72],"text":"(xᵢ* = (xᵢ₋₁ + xᵢ)/2)","italic":true}],"ariaLabel":"The same curve f(x), with one thin shaded rectangle standing on the x-axis near the curve's low point and reaching up to the curve. A dot at the center of the rectangle, labeled x sub i star, is also pointed to by an arrow from the label (x sub i star, f of x sub i star over 2); a double-headed arrow beside the rectangle marks its height, f of x sub i star. Below the axis: x sub i star equals x sub i minus 1 plus x sub i, over 2."}
{{< /apfigure >}}

*A representative rectangle of the lamina.*

*Source note:* the source’s art labels the center of the rectangle $(x_i^*,y_i^*);$ it is labeled here with the coordinates the text gives.

Next, we need to find the total mass of the rectangle. Let $\rho$ represent the density of the lamina (note that $\rho$ is a constant). In this case, $\rho$ is expressed in terms of mass per unit area. Thus, to find the total mass of the rectangle, we multiply the area of the rectangle by $\rho.$ Then, the mass of the rectangle is given by $\rho f(x_i^*)\,\Delta x.$

To get the approximate mass of the lamina, we add the masses of all the rectangles to get

$$m\approx\sum_{i=1}^n\rho f(x_i^*)\,\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to\infty$ gives the exact mass of the lamina:

$$m=\lim_{n\to\infty}\sum_{i=1}^n\rho f(x_i^*)\,\Delta x=\rho\int_a^bf(x)\,dx.$$

Next, we calculate the moment of the lamina with respect to the $x$-axis. Returning to the representative rectangle, recall its center of mass is $(x_i^*,(f(x_i^*))/2).$ Recall also that treating the rectangle as if it is a point mass located at the center of mass does not change the moment. Thus, the moment of the rectangle with respect to the $x$-axis is given by the mass of the rectangle, $\rho f(x_i^*)\,\Delta x,$ multiplied by the distance from the center of mass to the $x$-axis: $(f(x_i^*))/2.$ Therefore, the moment with respect to the $x$-axis of the rectangle is $\rho\left([f(x_i^*)]^2/2\right)\Delta x.$ Adding the moments of the rectangles and taking the limit of the resulting Riemann sum, we see that the moment of the lamina with respect to the $x$-axis is

$$M_x=\lim_{n\to\infty}\sum_{i=1}^n\rho\frac{[f(x_i^*)]^2}{2}\,\Delta x=\rho\int_a^b\frac{[f(x)]^2}{2}\,dx.$$

We derive the moment with respect to the $y$-axis similarly, noting that the distance from the center of mass of the rectangle to the $y$-axis is $x_i^*.$ Then the moment of the lamina with respect to the $y$-axis is given by

$$M_y=\lim_{n\to\infty}\sum_{i=1}^n\rho x_i^*f(x_i^*)\,\Delta x=\rho\int_a^bxf(x)\,dx.$$

We find the coordinates of the center of mass by dividing the moments by the total mass to give $\overline{x}=M_y/m$ and $\overline{y}=M_x/m.$ If we look closely at the expressions for $M_x,$ $M_y,$ and $m,$ we notice that the constant $\rho$ cancels out when $\overline{x}$ and $\overline{y}$ are calculated.

We summarize these findings in the following theorem.

{{< callout type="info" >}}
**Center of Mass of a Thin Plate in the $xy$-Plane**

Let $R$ denote a region bounded above by the graph of a continuous function $f(x),$ below by the $x$-axis, and on the left and right by the lines $x=a$ and $x=b,$ respectively. Let $\rho$ denote the density of the associated lamina. Then we can make the following statements:

i. The mass of the lamina is

$$m=\rho\int_a^bf(x)\,dx.$$

ii. The moments $M_x$ and $M_y$ of the lamina with respect to the $x$- and $y$-axes, respectively, are

$$M_x=\rho\int_a^b\frac{[f(x)]^2}{2}\,dx\quad\text{and}\quad M_y=\rho\int_a^bxf(x)\,dx.$$

iii. The coordinates of the center of mass $(\overline{x},\overline{y})$ are

$$\overline{x}=\frac{M_y}{m}\quad\text{and}\quad\overline{y}=\frac{M_x}{m}.$$
{{< /callout >}}

In the next example, we use this theorem to find the center of mass of a lamina.

### Example: Finding the Center of Mass of a Lamina

Let $R$ be the region bounded above by the graph of the function $f(x)=\sqrt{x}$ and below by the $x$-axis over the interval $[0,4].$ Find the centroid of the region.

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-1.3,"xMax":5.5,"yMin":-1.5,"yMax":5.5,"unit":26,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","from":0,"to":5.1,"arrows":false}],"areas":[{"top":{"curve":{"kind":"sqrt"}},"from":0,"to":4}],"texts":[{"at":[1.35,2.05],"text":"f(x) = √x","italic":true}],"ariaLabel":"The curve f(x) = √x rising from the origin through (1, 1) and (4, 2). The region under it and above the x-axis, from x = 0 to x = 4, is shaded."}
{{< /apfigure >}}

*Finding the center of mass of a lamina.*

Since we are only asked for the centroid of the region, rather than the mass or moments of the associated lamina, we know the density constant $\rho$ cancels out of the calculations eventually. Therefore, for the sake of convenience, let’s assume $\rho=1.$

First, we need to calculate the total mass:

$$\begin{aligned}m&=\rho\int_a^bf(x)\,dx=\int_0^4\sqrt{x}\,dx\\[4pt]&=\tfrac{2}{3}x^{3/2}\Big|_0^4=\tfrac{2}{3}[8-0]=\tfrac{16}{3}.\end{aligned}$$

Next, we compute the moments:

$$\begin{aligned}M_x&=\rho\int_a^b\tfrac{[f(x)]^2}{2}\,dx\\[4pt]&=\int_0^4\tfrac{x}{2}\,dx=\tfrac{1}{4}x^2\Big|_0^4=4\end{aligned}$$

and

$$\begin{aligned}M_y&=\rho\int_a^bxf(x)\,dx\\[4pt]&=\int_0^4x\sqrt{x}\,dx=\int_0^4x^{3/2}\,dx\\[4pt]&=\tfrac{2}{5}x^{5/2}\Big|_0^4=\tfrac{2}{5}[32-0]=\tfrac{64}{5}.\end{aligned}$$

Thus, we have

$$\overline{x}=\frac{M_y}{m}=\frac{64/5}{16/3}=\frac{64}{5}\cdot\frac{3}{16}=\frac{12}{5}\quad\text{and}\quad\overline{y}=\frac{M_x}{m}=\frac{4}{16/3}=4\cdot\frac{3}{16}=\frac{3}{4}.$$

The centroid of the region is $(12/5,3/4).$

{{< fillin
  question="Let $R$ be the region bounded above by the graph of the function $f(x)=x^2$ and below by the $x$-axis over the interval $[0,2].$ Find the centroid of the region."
  answer="(\frac{3}{2},\frac{6}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{3}{2},\tfrac{6}{5}\right)$"
  hint="Use the process from the previous example."
>}}

We can adapt this approach to find centroids of more complex regions as well. Suppose our region is bounded above by the graph of a continuous function $f(x),$ as before, but now, instead of having the lower bound for the region be the $x$-axis, suppose the region is bounded below by the graph of a second continuous function, $g(x),$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":0,"xMax":6.0,"yMin":0,"yMax":5.5,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":1.1,"label":"a"},{"at":4.4,"label":"b"}],"curves":[{"kind":"cosine","a":1.102,"b":0.935,"h":0.07,"k":3.294,"from":0,"to":5.44,"arrows":false}],"quadratics":[{"a":-0.0988,"b":0.665,"c":0.507,"from":0,"to":5.44,"arrows":false}],"areas":[{"top":{"curve":{"kind":"cosine","a":1.102,"b":0.935,"h":0.07,"k":3.294}},"bottom":{"quadratic":{"a":-0.0988,"b":0.665,"c":0.507}},"from":1.1,"to":4.4}],"segments":[{"from":[1.1,0],"to":[1.1,1.119]},{"from":[4.4,0],"to":[4.4,1.52]}],"texts":[{"at":[4.54,3.82],"text":"f(x)","italic":true},{"at":[5.0,1.6],"text":"g(x)","italic":true},{"at":[2.5,1.9],"text":"R","italic":true}],"ariaLabel":"Two curves in the first quadrant: f(x) above, falling from the y-axis to a low point and rising again, and g(x) below, a low arch. The region between them from x = a to x = b is shaded and labeled R, and vertical segments rise from a and b on the x-axis to g(x)."}
{{< /apfigure >}}

*A region between two functions.*

Again, we partition the interval $[a,b]$ and construct rectangles. A representative rectangle is shown in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":6.0,"yMin":-1.5,"yMax":5.2,"unit":26,"grid":false,"tickLabels":false,"curves":[{"kind":"cosine","a":-1.189,"b":0.89,"h":2.37,"k":3.505,"from":0,"to":5.5,"arrows":false}],"quadratics":[{"a":-0.0937,"b":0.655,"c":0.556,"from":0,"to":5.5,"arrows":false}],"areas":[{"top":2.33,"bottom":1.615,"from":2.42,"to":2.66}],"segments":[{"from":[2.42,1.615],"to":[2.42,2.33]},{"from":[2.66,1.615],"to":[2.66,2.33]},{"from":[2.42,2.33],"to":[2.66,2.33]},{"from":[2.42,1.615],"to":[2.66,1.615]}],"texts":[{"at":[2.12,2.75],"text":"f(x)","italic":true},{"at":[2.3,0.95],"text":"g(x)","italic":true}],"ariaLabel":"The curve f(x) above the curve g(x), both to the right of the y-axis and above the x-axis, with one thin shaded rectangle standing between them near the low point of f(x), its bottom on g(x) and its top on f(x)."}
{{< /apfigure >}}

*A representative rectangle of the region between two functions.*

Note that the centroid of this rectangle is $(x_i^*,(f(x_i^*)+g(x_i^*))/2).$ We won’t go through all the details of the Riemann sum development, but let’s look at some of the key steps. In the development of the formulas for the mass of the lamina and the moment with respect to the $y$-axis, the height of each rectangle is given by $f(x_i^*)-g(x_i^*),$ which leads to the expression $f(x)-g(x)$ in the integrands.

In the development of the formula for the moment with respect to the $x$-axis, the moment of each rectangle is found by multiplying the area of the rectangle, $\rho[f(x_i^*)-g(x_i^*)]\,\Delta x,$ by the distance of the centroid from the $x$-axis, $(f(x_i^*)+g(x_i^*))/2,$ which gives $\rho(1/2)\{[f(x_i^*)]^2-[g(x_i^*)]^2\}\,\Delta x.$ Summarizing these findings, we arrive at the following theorem.

{{< callout type="info" >}}
**Center of Mass of a Lamina Bounded by Two Functions**

Let $R$ denote a region bounded above by the graph of a continuous function $f(x),$ below by the graph of the continuous function $g(x),$ and on the left and right by the lines $x=a$ and $x=b,$ respectively. Let $\rho$ denote the density of the associated lamina. Then we can make the following statements:

i. The mass of the lamina is

$$m=\rho\int_a^b[f(x)-g(x)]\,dx.$$

ii. The moments $M_x$ and $M_y$ of the lamina with respect to the $x$- and $y$-axes, respectively, are

$$M_x=\rho\int_a^b\frac{1}{2}\left([f(x)]^2-[g(x)]^2\right)dx\quad\text{and}\quad M_y=\rho\int_a^bx[f(x)-g(x)]\,dx.$$

iii. The coordinates of the center of mass $(\overline{x},\overline{y})$ are

$$\overline{x}=\frac{M_y}{m}\quad\text{and}\quad\overline{y}=\frac{M_x}{m}.$$
{{< /callout >}}

We illustrate this theorem in the following example.

### Example: Finding the Centroid of a Region Bounded by Two Functions

Let $R$ be the region bounded above by the graph of the function $f(x)=1-x^2$ and below by the graph of the function $g(x)=x-1.$ Find the centroid of the region.

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-3.5,"xMax":3.5,"yMin":-4.5,"yMax":2.5,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":-1,"c":1,"from":-2.236,"to":2.236,"arrows":false}],"segments":[{"from":[-3,-4],"to":[3,2]}],"areas":[{"top":{"quadratic":{"a":-1,"c":1}},"bottom":{"line":{"slope":1,"intercept":-1}},"from":-2,"to":1}],"texts":[{"at":[-3.6,0.5],"text":"f(x) = 1 − x²","italic":true},{"at":[0.95,2.25],"text":"g(x) = x − 1","italic":true}],"ariaLabel":"The downward-opening parabola f(x) = 1 − x², with vertex (0, 1), and the line g(x) = x − 1, drawn from (−3, −4) to (3, 2). They cross at (−2, −3) and (1, 0), and the region between them, below the parabola and above the line, is shaded."}
{{< /apfigure >}}

*Finding the centroid of a region between two curves.*

The graphs of the functions intersect at $(-2,-3)$ and $(1,0),$ so we integrate from $-2$ to $1.$ Once again, for the sake of convenience, assume $\rho=1.$

First, we need to calculate the total mass:

$$\begin{aligned}m&=\rho\int_a^b[f(x)-g(x)]\,dx\\[4pt]&=\int_{-2}^1\left[1-x^2-(x-1)\right]dx=\int_{-2}^1(2-x^2-x)\,dx\\[4pt]&=\left[2x-\tfrac{1}{3}x^3-\tfrac{1}{2}x^2\right]\Big|_{-2}^1=\left[2-\tfrac{1}{3}-\tfrac{1}{2}\right]-\left[-4+\tfrac{8}{3}-2\right]=\tfrac{9}{2}.\end{aligned}$$

Next, we compute the moments:

$$\begin{aligned}M_x&=\rho\int_a^b\tfrac{1}{2}\left([f(x)]^2-[g(x)]^2\right)dx\\[4pt]&=\tfrac{1}{2}\int_{-2}^1\left((1-x^2)^2-(x-1)^2\right)dx=\tfrac{1}{2}\int_{-2}^1(x^4-3x^2+2x)\,dx\\[4pt]&=\tfrac{1}{2}\left[\tfrac{x^5}{5}-x^3+x^2\right]\Big|_{-2}^1=-\tfrac{27}{10}\end{aligned}$$

and

$$\begin{aligned}M_y&=\rho\int_a^bx[f(x)-g(x)]\,dx\\[4pt]&=\int_{-2}^1x\left[(1-x^2)-(x-1)\right]dx=\int_{-2}^1x[2-x^2-x]\,dx\\[4pt]&=\int_{-2}^1(2x-x^3-x^2)\,dx\\[4pt]&=\left[x^2-\tfrac{x^4}{4}-\tfrac{x^3}{3}\right]\Big|_{-2}^1=-\tfrac{9}{4}.\end{aligned}$$

Therefore, we have

$$\overline{x}=\frac{M_y}{m}=-\frac{9}{4}\cdot\frac{2}{9}=-\frac{1}{2}\quad\text{and}\quad\overline{y}=\frac{M_x}{m}=-\frac{27}{10}\cdot\frac{2}{9}=-\frac{3}{5}.$$

The centroid of the region is $(-(1/2),-(3/5)).$

{{< fillin
  question="Let $R$ be the region bounded above by the graph of the function $f(x)=6-x^2$ and below by the graph of the function $g(x)=3-2x.$ Find the centroid of the region."
  answer="(1,\frac{13}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(1,\tfrac{13}{5}\right)$"
  hint="Use the process from the previous example."
>}}

## The Symmetry Principle

We stated the symmetry principle earlier, when we were looking at the centroid of a rectangle. The symmetry principle can be a great help when finding centroids of regions that are symmetric. Consider the following example.

### Example: Finding the Centroid of a Symmetric Region

Let $R$ be the region bounded above by the graph of the function $f(x)=4-x^2$ and below by the $x$-axis. Find the centroid of the region.

**Solution**

The region is depicted in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-3.5,"xMax":3.5,"yMin":-1.5,"yMax":5.5,"unit":26,"grid":false,"tickLabels":true,"xTickSides":[{"at":2,"side":"ne"},{"at":-2,"side":"nw"}],"quadratics":[{"a":-1,"c":4,"from":-2.2,"to":2.2,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-1,"c":4}},"from":-2,"to":2}],"texts":[{"at":[0.12,4.55],"text":"f(x) = 4 − x²","italic":true}],"ariaLabel":"The downward-opening parabola f(x) = 4 − x², with vertex (0, 4), crossing the x-axis at −2 and 2. The region under it and above the x-axis is shaded."}
{{< /apfigure >}}

*We can use the symmetry principle to help find the centroid of a symmetric region.*

The region is symmetric with respect to the $y$-axis. Therefore, the $x$-coordinate of the centroid is zero. We need only calculate $\overline{y}.$ Once again, for the sake of convenience, assume $\rho=1.$

First, we calculate the total mass:

$$\begin{aligned}m&=\rho\int_a^bf(x)\,dx\\[4pt]&=\int_{-2}^2(4-x^2)\,dx\\[4pt]&=\left[4x-\tfrac{x^3}{3}\right]\Big|_{-2}^2=\tfrac{32}{3}.\end{aligned}$$

Next, we calculate the moments. We only need $M_x{:}$

$$\begin{aligned}M_x&=\rho\int_a^b\tfrac{[f(x)]^2}{2}\,dx\\[4pt]&=\tfrac{1}{2}\int_{-2}^2\left[4-x^2\right]^2dx=\tfrac{1}{2}\int_{-2}^2(16-8x^2+x^4)\,dx\\[4pt]&=\tfrac{1}{2}\left[\tfrac{x^5}{5}-\tfrac{8x^3}{3}+16x\right]\Big|_{-2}^2=\tfrac{256}{15}.\end{aligned}$$

Then we have

$$\overline{y}=\frac{M_x}{m}=\frac{256}{15}\cdot\frac{3}{32}=\frac{8}{5}.$$

The centroid of the region is $(0,8/5).$

{{< fillin
  question="Let $R$ be the region bounded above by the graph of the function $f(x)=1-x^2$ and below by the $x$-axis. Find the centroid of the region."
  answer="(0,\frac{2}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(0,\tfrac{2}{5}\right)$"
  hint="Use the process from the previous example."
>}}

### Student Project: The Grand Canyon Skywalk

The Grand Canyon Skywalk opened to the public on March 28, 2007. This engineering marvel is a horseshoe-shaped observation platform suspended 4000 ft above the Colorado River on the West Rim of the Grand Canyon. Its crystal-clear glass floor allows stunning views of the canyon below.

The Skywalk is a cantilever design, meaning that the observation platform extends over the rim of the canyon, with no visible means of support below it. Despite the lack of visible support posts or struts, cantilever structures are engineered to be very stable and the Skywalk is no exception. The observation platform is attached firmly to support posts that extend 46 ft down into bedrock. The structure was built to withstand 100-mph winds and an 8.0-magnitude earthquake within 50 mi, and is capable of supporting more than 70,000,000 lb.

One factor affecting the stability of the Skywalk is the center of gravity of the structure. We are going to calculate the center of gravity of the Skywalk, and examine how the center of gravity changes when tourists walk out onto the observation platform.

The observation platform is U-shaped. The legs of the U are 10 ft wide and begin on land, under the visitors’ center, 48 ft from the edge of the canyon. The platform extends 70 ft over the edge of the canyon.

To calculate the center of mass of the structure, we treat it as a lamina and use a two-dimensional region in the $xy$-plane to represent the platform. We begin by dividing the region into three subregions so we can consider each subregion separately. The first region, denoted $R_1,$ consists of the curved part of the U. We model $R_1$ as a semicircular annulus, with inner radius 25 ft and outer radius 35 ft, centered at the origin (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":2.5,"polygons":[{"points":[[35.0,0.0],[34.999,0.305],[34.995,0.611],[34.988,0.916],[34.979,1.221],[34.967,1.527],[34.952,1.832],[34.935,2.137],[34.915,2.441],[34.892,2.746],[34.867,3.05],[34.839,3.355],[34.808,3.658],[34.775,3.962],[34.739,4.265],[34.701,4.568],[34.659,4.871],[34.616,5.173],[34.569,5.475],[34.52,5.777],[34.468,6.078],[34.414,6.378],[34.357,6.678],[34.297,6.978],[34.235,7.277],[34.17,7.575],[34.103,7.873],[34.033,8.171],[33.96,8.467],[33.885,8.763],[33.807,9.059],[33.727,9.353],[33.644,9.647],[33.559,9.941],[33.471,10.233],[33.38,10.525],[33.287,10.816],[33.191,11.106],[33.093,11.395],[32.992,11.683],[32.889,11.971],[32.784,12.257],[32.675,12.543],[32.565,12.828],[32.451,13.111],[32.336,13.394],[32.218,13.676],[32.097,13.956],[31.974,14.236],[31.849,14.514],[31.721,14.792],[31.59,15.068],[31.458,15.343],[31.323,15.617],[31.185,15.89],[31.045,16.161],[30.903,16.432],[30.759,16.701],[30.612,16.968],[30.462,17.235],[30.311,17.5],[30.157,17.764],[30.001,18.026],[29.842,18.287],[29.682,18.547],[29.519,18.805],[29.353,19.062],[29.186,19.318],[29.016,19.572],[28.844,19.824],[28.67,20.075],[28.494,20.325],[28.316,20.572],[28.135,20.819],[27.952,21.064],[27.767,21.307],[27.58,21.548],[27.391,21.788],[27.2,22.026],[27.007,22.263],[26.812,22.498],[26.614,22.731],[26.415,22.962],[26.213,23.192],[26.01,23.42],[25.805,23.646],[25.597,23.87],[25.388,24.092],[25.177,24.313],[24.964,24.532],[24.749,24.749],[24.532,24.964],[24.313,25.177],[24.092,25.388],[23.87,25.597],[23.646,25.805],[23.42,26.01],[23.192,26.213],[22.962,26.415],[22.731,26.614],[22.498,26.812],[22.263,27.007],[22.026,27.2],[21.788,27.391],[21.548,27.58],[21.307,27.767],[21.064,27.952],[20.819,28.135],[20.572,28.316],[20.325,28.494],[20.075,28.67],[19.824,28.844],[19.572,29.016],[19.318,29.186],[19.062,29.353],[18.805,29.519],[18.547,29.682],[18.287,29.842],[18.026,30.001],[17.764,30.157],[17.5,30.311],[17.235,30.462],[16.968,30.612],[16.701,30.759],[16.432,30.903],[16.161,31.045],[15.89,31.185],[15.617,31.323],[15.343,31.458],[15.068,31.59],[14.792,31.721],[14.514,31.849],[14.236,31.974],[13.956,32.097],[13.676,32.218],[13.394,32.336],[13.111,32.451],[12.828,32.565],[12.543,32.675],[12.257,32.784],[11.971,32.889],[11.683,32.992],[11.395,33.093],[11.106,33.191],[10.816,33.287],[10.525,33.38],[10.233,33.471],[9.941,33.559],[9.647,33.644],[9.353,33.727],[9.059,33.807],[8.763,33.885],[8.467,33.96],[8.171,34.033],[7.873,34.103],[7.575,34.17],[7.277,34.235],[6.978,34.297],[6.678,34.357],[6.378,34.414],[6.078,34.468],[5.777,34.52],[5.475,34.569],[5.173,34.616],[4.871,34.659],[4.568,34.701],[4.265,34.739],[3.962,34.775],[3.658,34.808],[3.355,34.839],[3.05,34.867],[2.746,34.892],[2.441,34.915],[2.137,34.935],[1.832,34.952],[1.527,34.967],[1.221,34.979],[0.916,34.988],[0.611,34.995],[0.305,34.999],[0.0,35.0],[-0.305,34.999],[-0.611,34.995],[-0.916,34.988],[-1.221,34.979],[-1.527,34.967],[-1.832,34.952],[-2.137,34.935],[-2.441,34.915],[-2.746,34.892],[-3.05,34.867],[-3.355,34.839],[-3.658,34.808],[-3.962,34.775],[-4.265,34.739],[-4.568,34.701],[-4.871,34.659],[-5.173,34.616],[-5.475,34.569],[-5.777,34.52],[-6.078,34.468],[-6.378,34.414],[-6.678,34.357],[-6.978,34.297],[-7.277,34.235],[-7.575,34.17],[-7.873,34.103],[-8.171,34.033],[-8.467,33.96],[-8.763,33.885],[-9.059,33.807],[-9.353,33.727],[-9.647,33.644],[-9.941,33.559],[-10.233,33.471],[-10.525,33.38],[-10.816,33.287],[-11.106,33.191],[-11.395,33.093],[-11.683,32.992],[-11.971,32.889],[-12.257,32.784],[-12.543,32.675],[-12.828,32.565],[-13.111,32.451],[-13.394,32.336],[-13.676,32.218],[-13.956,32.097],[-14.236,31.974],[-14.514,31.849],[-14.792,31.721],[-15.068,31.59],[-15.343,31.458],[-15.617,31.323],[-15.89,31.185],[-16.161,31.045],[-16.432,30.903],[-16.701,30.759],[-16.968,30.612],[-17.235,30.462],[-17.5,30.311],[-17.764,30.157],[-18.026,30.001],[-18.287,29.842],[-18.547,29.682],[-18.805,29.519],[-19.062,29.353],[-19.318,29.186],[-19.572,29.016],[-19.824,28.844],[-20.075,28.67],[-20.325,28.494],[-20.572,28.316],[-20.819,28.135],[-21.064,27.952],[-21.307,27.767],[-21.548,27.58],[-21.788,27.391],[-22.026,27.2],[-22.263,27.007],[-22.498,26.812],[-22.731,26.614],[-22.962,26.415],[-23.192,26.213],[-23.42,26.01],[-23.646,25.805],[-23.87,25.597],[-24.092,25.388],[-24.313,25.177],[-24.532,24.964],[-24.749,24.749],[-24.964,24.532],[-25.177,24.313],[-25.388,24.092],[-25.597,23.87],[-25.805,23.646],[-26.01,23.42],[-26.213,23.192],[-26.415,22.962],[-26.614,22.731],[-26.812,22.498],[-27.007,22.263],[-27.2,22.026],[-27.391,21.788],[-27.58,21.548],[-27.767,21.307],[-27.952,21.064],[-28.135,20.819],[-28.316,20.572],[-28.494,20.325],[-28.67,20.075],[-28.844,19.824],[-29.016,19.572],[-29.186,19.318],[-29.353,19.062],[-29.519,18.805],[-29.682,18.547],[-29.842,18.287],[-30.001,18.026],[-30.157,17.764],[-30.311,17.5],[-30.462,17.235],[-30.612,16.968],[-30.759,16.701],[-30.903,16.432],[-31.045,16.161],[-31.185,15.89],[-31.323,15.617],[-31.458,15.343],[-31.59,15.068],[-31.721,14.792],[-31.849,14.514],[-31.974,14.236],[-32.097,13.956],[-32.218,13.676],[-32.336,13.394],[-32.451,13.111],[-32.565,12.828],[-32.675,12.543],[-32.784,12.257],[-32.889,11.971],[-32.992,11.683],[-33.093,11.395],[-33.191,11.106],[-33.287,10.816],[-33.38,10.525],[-33.471,10.233],[-33.559,9.941],[-33.644,9.647],[-33.727,9.353],[-33.807,9.059],[-33.885,8.763],[-33.96,8.467],[-34.033,8.171],[-34.103,7.873],[-34.17,7.575],[-34.235,7.277],[-34.297,6.978],[-34.357,6.678],[-34.414,6.378],[-34.468,6.078],[-34.52,5.777],[-34.569,5.475],[-34.616,5.173],[-34.659,4.871],[-34.701,4.568],[-34.739,4.265],[-34.775,3.962],[-34.808,3.658],[-34.839,3.355],[-34.867,3.05],[-34.892,2.746],[-34.915,2.441],[-34.935,2.137],[-34.952,1.832],[-34.967,1.527],[-34.979,1.221],[-34.988,0.916],[-34.995,0.611],[-34.999,0.305],[-35.0,0.0],[-25.0,0.0],[-24.999,0.218],[-24.996,0.436],[-24.991,0.654],[-24.985,0.872],[-24.976,1.09],[-24.966,1.308],[-24.953,1.526],[-24.939,1.744],[-24.923,1.961],[-24.905,2.179],[-24.885,2.396],[-24.863,2.613],[-24.839,2.83],[-24.814,3.047],[-24.786,3.263],[-24.757,3.479],[-24.725,3.695],[-24.692,3.911],[-24.657,4.126],[-24.62,4.341],[-24.581,4.556],[-24.541,4.77],[-24.498,4.984],[-24.454,5.198],[-24.407,5.411],[-24.359,5.624],[-24.309,5.836],[-24.257,6.048],[-24.204,6.26],[-24.148,6.47],[-24.091,6.681],[-24.032,6.891],[-23.97,7.1],[-23.908,7.309],[-23.843,7.518],[-23.776,7.725],[-23.708,7.933],[-23.638,8.139],[-23.566,8.345],[-23.492,8.551],[-23.417,8.755],[-23.34,8.959],[-23.26,9.163],[-23.18,9.365],[-23.097,9.567],[-23.013,9.768],[-22.927,9.969],[-22.839,10.168],[-22.749,10.367],[-22.658,10.565],[-22.565,10.763],[-22.47,10.959],[-22.373,11.155],[-22.275,11.35],[-22.175,11.544],[-22.074,11.737],[-21.97,11.929],[-21.865,12.12],[-21.759,12.311],[-21.651,12.5],[-21.541,12.688],[-21.429,12.876],[-21.316,13.062],[-21.201,13.248],[-21.085,13.432],[-20.967,13.616],[-20.847,13.798],[-20.726,13.98],[-20.603,14.16],[-20.479,14.339],[-20.353,14.518],[-20.225,14.695],[-20.096,14.871],[-19.966,15.045],[-19.834,15.219],[-19.7,15.392],[-19.565,15.563],[-19.429,15.733],[-19.291,15.902],[-19.151,16.07],[-19.01,16.236],[-18.868,16.401],[-18.724,16.566],[-18.579,16.728],[-18.432,16.89],[-18.284,17.05],[-18.134,17.209],[-17.983,17.366],[-17.831,17.523],[-17.678,17.678],[-17.523,17.831],[-17.366,17.983],[-17.209,18.134],[-17.05,18.284],[-16.89,18.432],[-16.728,18.579],[-16.566,18.724],[-16.401,18.868],[-16.236,19.01],[-16.07,19.151],[-15.902,19.291],[-15.733,19.429],[-15.563,19.565],[-15.392,19.7],[-15.219,19.834],[-15.045,19.966],[-14.871,20.096],[-14.695,20.225],[-14.518,20.353],[-14.339,20.479],[-14.16,20.603],[-13.98,20.726],[-13.798,20.847],[-13.616,20.967],[-13.432,21.085],[-13.248,21.201],[-13.062,21.316],[-12.876,21.429],[-12.688,21.541],[-12.5,21.651],[-12.311,21.759],[-12.12,21.865],[-11.929,21.97],[-11.737,22.074],[-11.544,22.175],[-11.35,22.275],[-11.155,22.373],[-10.959,22.47],[-10.763,22.565],[-10.565,22.658],[-10.367,22.749],[-10.168,22.839],[-9.969,22.927],[-9.768,23.013],[-9.567,23.097],[-9.365,23.18],[-9.163,23.26],[-8.959,23.34],[-8.755,23.417],[-8.551,23.492],[-8.345,23.566],[-8.139,23.638],[-7.933,23.708],[-7.725,23.776],[-7.518,23.843],[-7.309,23.908],[-7.1,23.97],[-6.891,24.032],[-6.681,24.091],[-6.47,24.148],[-6.26,24.204],[-6.048,24.257],[-5.836,24.309],[-5.624,24.359],[-5.411,24.407],[-5.198,24.454],[-4.984,24.498],[-4.77,24.541],[-4.556,24.581],[-4.341,24.62],[-4.126,24.657],[-3.911,24.692],[-3.695,24.725],[-3.479,24.757],[-3.263,24.786],[-3.047,24.814],[-2.83,24.839],[-2.613,24.863],[-2.396,24.885],[-2.179,24.905],[-1.961,24.923],[-1.744,24.939],[-1.526,24.953],[-1.308,24.966],[-1.09,24.976],[-0.872,24.985],[-0.654,24.991],[-0.436,24.996],[-0.218,24.999],[0.0,25.0],[0.218,24.999],[0.436,24.996],[0.654,24.991],[0.872,24.985],[1.09,24.976],[1.308,24.966],[1.526,24.953],[1.744,24.939],[1.961,24.923],[2.179,24.905],[2.396,24.885],[2.613,24.863],[2.83,24.839],[3.047,24.814],[3.263,24.786],[3.479,24.757],[3.695,24.725],[3.911,24.692],[4.126,24.657],[4.341,24.62],[4.556,24.581],[4.77,24.541],[4.984,24.498],[5.198,24.454],[5.411,24.407],[5.624,24.359],[5.836,24.309],[6.048,24.257],[6.26,24.204],[6.47,24.148],[6.681,24.091],[6.891,24.032],[7.1,23.97],[7.309,23.908],[7.518,23.843],[7.725,23.776],[7.933,23.708],[8.139,23.638],[8.345,23.566],[8.551,23.492],[8.755,23.417],[8.959,23.34],[9.163,23.26],[9.365,23.18],[9.567,23.097],[9.768,23.013],[9.969,22.927],[10.168,22.839],[10.367,22.749],[10.565,22.658],[10.763,22.565],[10.959,22.47],[11.155,22.373],[11.35,22.275],[11.544,22.175],[11.737,22.074],[11.929,21.97],[12.12,21.865],[12.311,21.759],[12.5,21.651],[12.688,21.541],[12.876,21.429],[13.062,21.316],[13.248,21.201],[13.432,21.085],[13.616,20.967],[13.798,20.847],[13.98,20.726],[14.16,20.603],[14.339,20.479],[14.518,20.353],[14.695,20.225],[14.871,20.096],[15.045,19.966],[15.219,19.834],[15.392,19.7],[15.563,19.565],[15.733,19.429],[15.902,19.291],[16.07,19.151],[16.236,19.01],[16.401,18.868],[16.566,18.724],[16.728,18.579],[16.89,18.432],[17.05,18.284],[17.209,18.134],[17.366,17.983],[17.523,17.831],[17.678,17.678],[17.831,17.523],[17.983,17.366],[18.134,17.209],[18.284,17.05],[18.432,16.89],[18.579,16.728],[18.724,16.566],[18.868,16.401],[19.01,16.236],[19.151,16.07],[19.291,15.902],[19.429,15.733],[19.565,15.563],[19.7,15.392],[19.834,15.219],[19.966,15.045],[20.096,14.871],[20.225,14.695],[20.353,14.518],[20.479,14.339],[20.603,14.16],[20.726,13.98],[20.847,13.798],[20.967,13.616],[21.085,13.432],[21.201,13.248],[21.316,13.062],[21.429,12.876],[21.541,12.688],[21.651,12.5],[21.759,12.311],[21.865,12.12],[21.97,11.929],[22.074,11.737],[22.175,11.544],[22.275,11.35],[22.373,11.155],[22.47,10.959],[22.565,10.763],[22.658,10.565],[22.749,10.367],[22.839,10.168],[22.927,9.969],[23.013,9.768],[23.097,9.567],[23.18,9.365],[23.26,9.163],[23.34,8.959],[23.417,8.755],[23.492,8.551],[23.566,8.345],[23.638,8.139],[23.708,7.933],[23.776,7.725],[23.843,7.518],[23.908,7.309],[23.97,7.1],[24.032,6.891],[24.091,6.681],[24.148,6.47],[24.204,6.26],[24.257,6.048],[24.309,5.836],[24.359,5.624],[24.407,5.411],[24.454,5.198],[24.498,4.984],[24.541,4.77],[24.581,4.556],[24.62,4.341],[24.657,4.126],[24.692,3.911],[24.725,3.695],[24.757,3.479],[24.786,3.263],[24.814,3.047],[24.839,2.83],[24.863,2.613],[24.885,2.396],[24.905,2.179],[24.923,1.961],[24.939,1.744],[24.953,1.526],[24.966,1.308],[24.976,1.09],[24.985,0.872],[24.991,0.654],[24.996,0.436],[24.999,0.218],[25.0,0.0]],"fill":true},{"points":[[-35,0],[-25,0],[-25,-83],[-35,-83]],"fill":true},{"points":[[25,0],[35,0],[35,-83],[25,-83]],"fill":true},{"points":[[-45.3,-35],[45.3,-35],[45.3,-83],[-45.3,-83]]}],"segments":[{"from":[-85,0],"to":[86,0],"arrow":true},{"from":[0,-52],"to":[0,55.5],"arrow":true},{"from":[-85,-35],"to":[-45.3,-35],"dashed":true},{"from":[45.3,-35],"to":[78,-35],"dashed":true},{"from":[45.3,-83],"to":[59,-83],"dashed":true},{"from":[0,35],"to":[78,35],"dashed":true},{"from":[0,25],"to":[59,25],"dashed":true},{"from":[71.3,21],"to":[71.3,35],"arrow":true},{"from":[71.3,14],"to":[71.3,0],"arrow":true},{"from":[40.0,15.5],"to":[40.0,25],"arrow":true},{"from":[40.0,9],"to":[40.0,0],"arrow":true},{"from":[49.9,-13.5],"to":[49.9,0],"arrow":true},{"from":[49.9,-21],"to":[49.9,-35],"arrow":true},{"from":[49.9,-54],"to":[49.9,-35],"arrow":true},{"from":[49.9,-61.5],"to":[49.9,-83],"arrow":true},{"from":[-45.2,-29.4],"to":[-35,-29.4],"arrow":true},{"from":[-14.9,-29.4],"to":[-25,-29.4],"arrow":true},{"from":[-38.8,34.6],"to":[-10.8,29.8],"arrow":true},{"from":[-57,-7.2],"to":[-30.5,-12],"arrow":true},{"from":[-55.3,-6.6],"to":[29.4,-6.6],"arrow":true},{"from":[-3.5,-94.5],"to":[-30.2,-71.8],"arrow":true},{"from":[3.5,-94.5],"to":[30,-71.8],"arrow":true}],"texts":[{"at":[-2,53],"text":"y","italic":true,"anchor":"end"},{"at":[86,-5.5],"text":"x","italic":true,"anchor":"end"},{"at":[66.2,16.0],"text":"35 ft"},{"at":[36.7,10.5],"text":"25 ft"},{"at":[46.7,-19.2],"text":"35 ft"},{"at":[46.7,-59.7],"text":"48 ft"},{"at":[-22.5,-27.4],"text":"10 ft"},{"at":[80.5,-36.8],"text":"Canyon Wall"},{"at":[-47,35.4],"text":"R₁","italic":true},{"at":[-66.6,-5.6],"text":"R₂","italic":true},{"at":[0,-100],"text":"R₃","italic":true,"anchor":"middle"},{"at":[0,-60],"text":"Visitor","anchor":"middle"},{"at":[0,-66],"text":"Center","anchor":"middle"}],"ariaLabel":"The Skywalk drawn as an upside-down U on x- and y-axes, symmetric about the y-axis. R sub 1, the curved top, is a half ring above the x-axis between circles of radius 25 ft and 35 ft centered at the origin. R sub 2 is the two legs, each 10 ft wide, running 35 ft down from the x-axis to a dashed line labeled Canyon Wall. R sub 3 is the two legs' continuations, 48 ft further down, inside a rectangle labeled Visitor Center. The three regions are shaded and joined to their labels by arrows."}
{{< /apfigure >}}

*We model the Skywalk with three sub-regions.*

The legs of the platform, extending 35 ft between $R_1$ and the canyon wall, comprise the second sub-region, $R_2.$ Last, the ends of the legs, which extend 48 ft under the visitor center, comprise the third sub-region, $R_3.$ Assume the density of the lamina is constant and assume the total weight of the platform is 1,200,000 lb (not including the weight of the visitor center; we will consider that later). Use $g=32\text{ ft/sec}^2.$

1. Compute the area of each of the three sub-regions. Note that the areas of regions $R_2$ and $R_3$ should include the areas of the legs only, not the open space between them. Round answers to the nearest square foot.
2. Determine the mass associated with each of the three sub-regions.
3. Calculate the center of mass of each of the three sub-regions.
4. Now, treat each of the three sub-regions as a point mass located at the center of mass of the corresponding sub-region. Using this representation, calculate the center of mass of the entire platform.
5. Assume the visitor center weighs 2,200,000 lb, with a center of mass corresponding to the center of mass of $R_3.$ Treating the visitor center as a point mass, recalculate the center of mass of the system. How does the center of mass change?
6. Although the Skywalk was built to limit the number of people on the observation platform to 120, the platform is capable of supporting up to 800 people weighing 200 lb each. If all 800 people were allowed on the platform, and all of them went to the farthest end of the platform, how would the center of gravity of the system be affected? (Include the visitor center in the calculations and represent the people by a point mass located at the farthest edge of the platform, 70 ft from the canyon wall.)

## Theorem of Pappus

This section ends with a discussion of the **theorem of Pappus for volume**, which allows us to find the volume of particular kinds of solids by using the centroid. (There is also a theorem of Pappus for surface area, but it is much less useful than the theorem for volume.)

{{< callout type="info" >}}
**Theorem of Pappus for Volume**

Let $R$ be a region in the plane and let $l$ be a line in the plane that does not pass through the interior of $R$ (it may touch the edge of $R$). Then the volume of the solid of revolution formed by revolving $R$ around $l$ is equal to the area of $R$ multiplied by the distance $d$ traveled by the centroid of $R.$
{{< /callout >}}

*Source note:* the source says that $l$ “does not intersect $R$”; the theorem holds as well when $l$ runs along an edge of $R$ or touches it at a point, as in some of the exercises, and it is stated so here.

**Proof**

We can prove the case when the region is bounded above by the graph of a function $f(x)$ and below by the graph of a function $g(x)$ over an interval $[a,b],$ and for which the axis of revolution is the $y$-axis. In this case, the area of the region is $A=\int_a^b[f(x)-g(x)]\,dx.$ Since the axis of rotation is the $y$-axis, the distance traveled by the centroid of the region depends only on the $x$-coordinate of the centroid, $\overline{x},$ which is

$$\overline{x}=\frac{M_y}{m},$$

where

$$m=\rho\int_a^b[f(x)-g(x)]\,dx\quad\text{and}\quad M_y=\rho\int_a^bx[f(x)-g(x)]\,dx.$$

Then,

$$d=2\pi\frac{\rho\int_a^bx[f(x)-g(x)]\,dx}{\rho\int_a^b[f(x)-g(x)]\,dx}$$

and thus

$$d\cdot A=2\pi\int_a^bx[f(x)-g(x)]\,dx.$$

However, using the method of cylindrical shells, we have

$$V=2\pi\int_a^bx[f(x)-g(x)]\,dx.$$

So,

$$V=d\cdot A$$

and the proof is complete.

□

### Example: Using the Theorem of Pappus for Volume

Let $R$ be a circle of radius $2$ centered at $(4,0).$ Use the theorem of Pappus for volume to find the volume of the torus generated by revolving $R$ around the $y$-axis.

**Solution**

The region and torus are depicted in the following figure.

{{< apfigure kind="graph" >}}
{"xMin":-9,"xMax":9,"yMin":-9,"yMax":9,"unit":12,"grid":false,"tickLabels":true,"tickStep":2,"tickKnockout":false,"caption":"(a)","circles":[{"at":[4,0],"r":2}],"ariaLabel":"Panel (a): the x- and y-axes from −8 to 8, with a circle of radius 2 centered at (4, 0)."}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-9,"xMax":9,"yMin":-8.8,"yMax":8.8,"unit":12,"grid":false,"tickLabels":false,"caption":"(b)","polylines":[{"through":[[-6,0],[-5.985,0.308],[-5.94,0.61],[-5.867,0.904],[-5.769,1.185],[-5.649,1.451],[-5.51,1.7],[-5.355,1.933],[-5.187,2.149],[-5.007,2.349],[-4.818,2.534],[-4.621,2.705],[-4.416,2.863],[-4.205,3.009],[-3.989,3.144],[-3.766,3.268],[-3.539,3.383],[-3.307,3.488],[-3.071,3.584],[-2.831,3.672],[-2.586,3.752],[-2.338,3.823],[-2.087,3.887],[-1.833,3.943],[-1.576,3.991],[-1.317,4.032],[-1.056,4.065],[-0.793,4.091],[-0.53,4.109],[-0.265,4.12],[0.0,4.124],[0.265,4.12],[0.53,4.109],[0.793,4.091],[1.056,4.065],[1.317,4.032],[1.576,3.991],[1.833,3.943],[2.087,3.887],[2.338,3.823],[2.586,3.752],[2.831,3.672],[3.071,3.584],[3.307,3.488],[3.539,3.383],[3.766,3.268],[3.989,3.144],[4.205,3.009],[4.416,2.863],[4.621,2.705],[4.818,2.534],[5.007,2.349],[5.187,2.149],[5.355,1.933],[5.51,1.7],[5.649,1.451],[5.769,1.185],[5.867,0.904],[5.94,0.61],[5.985,0.308],[6,0]]},{"through":[[-6,0],[-5.985,-0.308],[-5.94,-0.61],[-5.867,-0.904],[-5.769,-1.185],[-5.649,-1.451],[-5.51,-1.7],[-5.355,-1.933],[-5.187,-2.149],[-5.007,-2.349],[-4.818,-2.534],[-4.621,-2.705],[-4.416,-2.863],[-4.205,-3.009],[-3.989,-3.144],[-3.766,-3.268],[-3.539,-3.383],[-3.307,-3.488],[-3.071,-3.584],[-2.831,-3.672],[-2.586,-3.752],[-2.338,-3.823],[-2.087,-3.887],[-1.833,-3.943],[-1.576,-3.991],[-1.317,-4.032],[-1.056,-4.065],[-0.793,-4.091],[-0.53,-4.109],[-0.265,-4.12],[-0.0,-4.124],[0.265,-4.12],[0.53,-4.109],[0.793,-4.091],[1.056,-4.065],[1.317,-4.032],[1.576,-3.991],[1.833,-3.943],[2.087,-3.887],[2.338,-3.823],[2.586,-3.752],[2.831,-3.672],[3.071,-3.584],[3.307,-3.488],[3.539,-3.383],[3.766,-3.268],[3.989,-3.144],[4.205,-3.009],[4.416,-2.863],[4.621,-2.705],[4.818,-2.534],[5.007,-2.349],[5.187,-2.149],[5.355,-1.933],[5.51,-1.7],[5.649,-1.451],[5.769,-1.185],[5.867,-0.904],[5.94,-0.61],[5.985,-0.308],[6,0]]},{"through":[[-1.141,0.0],[-1.107,0.008],[-1.073,0.015],[-1.039,0.022],[-1.004,0.029],[-0.969,0.036],[-0.934,0.042],[-0.898,0.049],[-0.862,0.055],[-0.826,0.061],[-0.79,0.066],[-0.753,0.072],[-0.716,0.077],[-0.679,0.082],[-0.641,0.086],[-0.604,0.091],[-0.566,0.095],[-0.528,0.099],[-0.49,0.102],[-0.451,0.105],[-0.413,0.108],[-0.374,0.111],[-0.336,0.114],[-0.297,0.116],[-0.258,0.118],[-0.219,0.12],[-0.18,0.121],[-0.141,0.122],[-0.101,0.123],[-0.062,0.124],[-0.023,0.124],[0.016,0.124],[0.055,0.124],[0.095,0.123],[0.134,0.122],[0.173,0.121],[0.212,0.12],[0.251,0.118],[0.29,0.116],[0.329,0.114],[0.367,0.112],[0.406,0.109],[0.445,0.106],[0.483,0.103],[0.521,0.099],[0.559,0.095],[0.597,0.091],[0.635,0.087],[0.672,0.082],[0.709,0.078],[0.746,0.073],[0.783,0.067],[0.82,0.062],[0.856,0.056],[0.892,0.05],[0.927,0.044],[0.963,0.037],[0.998,0.03],[1.033,0.023],[1.067,0.016],[1.101,0.009],[1.135,0.001],[1.141,0]]},{"through":[[-1.141,-0.0],[-1.107,-0.008],[-1.073,-0.015],[-1.039,-0.022],[-1.004,-0.029],[-0.969,-0.036],[-0.934,-0.042],[-0.898,-0.049],[-0.862,-0.055],[-0.826,-0.061],[-0.79,-0.066],[-0.753,-0.072],[-0.716,-0.077],[-0.679,-0.082],[-0.641,-0.086],[-0.604,-0.091],[-0.566,-0.095],[-0.528,-0.099],[-0.49,-0.102],[-0.451,-0.105],[-0.413,-0.108],[-0.374,-0.111],[-0.336,-0.114],[-0.297,-0.116],[-0.258,-0.118],[-0.219,-0.12],[-0.18,-0.121],[-0.141,-0.122],[-0.101,-0.123],[-0.062,-0.124],[-0.023,-0.124],[0.016,-0.124],[0.055,-0.124],[0.095,-0.123],[0.134,-0.122],[0.173,-0.121],[0.212,-0.12],[0.251,-0.118],[0.29,-0.116],[0.329,-0.114],[0.367,-0.112],[0.406,-0.109],[0.445,-0.106],[0.483,-0.103],[0.521,-0.099],[0.559,-0.095],[0.597,-0.091],[0.635,-0.087],[0.672,-0.082],[0.709,-0.078],[0.746,-0.073],[0.783,-0.067],[0.82,-0.062],[0.856,-0.056],[0.892,-0.05],[0.927,-0.044],[0.963,-0.037],[0.998,-0.03],[1.033,-0.023],[1.067,-0.016],[1.101,-0.009],[1.135,-0.001],[1.141,0]]}],"areas":[{"top":{"polyline":{"through":[[-6,0],[-5.985,0.308],[-5.94,0.61],[-5.867,0.904],[-5.769,1.185],[-5.649,1.451],[-5.51,1.7],[-5.355,1.933],[-5.187,2.149],[-5.007,2.349],[-4.818,2.534],[-4.621,2.705],[-4.416,2.863],[-4.205,3.009],[-3.989,3.144],[-3.766,3.268],[-3.539,3.383],[-3.307,3.488],[-3.071,3.584],[-2.831,3.672],[-2.586,3.752],[-2.338,3.823],[-2.087,3.887],[-1.833,3.943],[-1.576,3.991],[-1.317,4.032],[-1.056,4.065],[-0.793,4.091],[-0.53,4.109],[-0.265,4.12],[0.0,4.124],[0.265,4.12],[0.53,4.109],[0.793,4.091],[1.056,4.065],[1.317,4.032],[1.576,3.991],[1.833,3.943],[2.087,3.887],[2.338,3.823],[2.586,3.752],[2.831,3.672],[3.071,3.584],[3.307,3.488],[3.539,3.383],[3.766,3.268],[3.989,3.144],[4.205,3.009],[4.416,2.863],[4.621,2.705],[4.818,2.534],[5.007,2.349],[5.187,2.149],[5.355,1.933],[5.51,1.7],[5.649,1.451],[5.769,1.185],[5.867,0.904],[5.94,0.61],[5.985,0.308],[6,0]]}},"bottom":{"polyline":{"through":[[-6,0],[-5.985,-0.308],[-5.94,-0.61],[-5.867,-0.904],[-5.769,-1.185],[-5.649,-1.451],[-5.51,-1.7],[-5.355,-1.933],[-5.187,-2.149],[-5.007,-2.349],[-4.818,-2.534],[-4.621,-2.705],[-4.416,-2.863],[-4.205,-3.009],[-3.989,-3.144],[-3.766,-3.268],[-3.539,-3.383],[-3.307,-3.488],[-3.071,-3.584],[-2.831,-3.672],[-2.586,-3.752],[-2.338,-3.823],[-2.087,-3.887],[-1.833,-3.943],[-1.576,-3.991],[-1.317,-4.032],[-1.056,-4.065],[-0.793,-4.091],[-0.53,-4.109],[-0.265,-4.12],[-0.0,-4.124],[0.265,-4.12],[0.53,-4.109],[0.793,-4.091],[1.056,-4.065],[1.317,-4.032],[1.576,-3.991],[1.833,-3.943],[2.087,-3.887],[2.338,-3.823],[2.586,-3.752],[2.831,-3.672],[3.071,-3.584],[3.307,-3.488],[3.539,-3.383],[3.766,-3.268],[3.989,-3.144],[4.205,-3.009],[4.416,-2.863],[4.621,-2.705],[4.818,-2.534],[5.007,-2.349],[5.187,-2.149],[5.355,-1.933],[5.51,-1.7],[5.649,-1.451],[5.769,-1.185],[5.867,-0.904],[5.94,-0.61],[5.985,-0.308],[6,0]]}},"from":-6,"to":-1.141},{"top":{"polyline":{"through":[[-6,0],[-5.985,0.308],[-5.94,0.61],[-5.867,0.904],[-5.769,1.185],[-5.649,1.451],[-5.51,1.7],[-5.355,1.933],[-5.187,2.149],[-5.007,2.349],[-4.818,2.534],[-4.621,2.705],[-4.416,2.863],[-4.205,3.009],[-3.989,3.144],[-3.766,3.268],[-3.539,3.383],[-3.307,3.488],[-3.071,3.584],[-2.831,3.672],[-2.586,3.752],[-2.338,3.823],[-2.087,3.887],[-1.833,3.943],[-1.576,3.991],[-1.317,4.032],[-1.056,4.065],[-0.793,4.091],[-0.53,4.109],[-0.265,4.12],[0.0,4.124],[0.265,4.12],[0.53,4.109],[0.793,4.091],[1.056,4.065],[1.317,4.032],[1.576,3.991],[1.833,3.943],[2.087,3.887],[2.338,3.823],[2.586,3.752],[2.831,3.672],[3.071,3.584],[3.307,3.488],[3.539,3.383],[3.766,3.268],[3.989,3.144],[4.205,3.009],[4.416,2.863],[4.621,2.705],[4.818,2.534],[5.007,2.349],[5.187,2.149],[5.355,1.933],[5.51,1.7],[5.649,1.451],[5.769,1.185],[5.867,0.904],[5.94,0.61],[5.985,0.308],[6,0]]}},"bottom":{"polyline":{"through":[[-1.141,0.0],[-1.107,0.008],[-1.073,0.015],[-1.039,0.022],[-1.004,0.029],[-0.969,0.036],[-0.934,0.042],[-0.898,0.049],[-0.862,0.055],[-0.826,0.061],[-0.79,0.066],[-0.753,0.072],[-0.716,0.077],[-0.679,0.082],[-0.641,0.086],[-0.604,0.091],[-0.566,0.095],[-0.528,0.099],[-0.49,0.102],[-0.451,0.105],[-0.413,0.108],[-0.374,0.111],[-0.336,0.114],[-0.297,0.116],[-0.258,0.118],[-0.219,0.12],[-0.18,0.121],[-0.141,0.122],[-0.101,0.123],[-0.062,0.124],[-0.023,0.124],[0.016,0.124],[0.055,0.124],[0.095,0.123],[0.134,0.122],[0.173,0.121],[0.212,0.12],[0.251,0.118],[0.29,0.116],[0.329,0.114],[0.367,0.112],[0.406,0.109],[0.445,0.106],[0.483,0.103],[0.521,0.099],[0.559,0.095],[0.597,0.091],[0.635,0.087],[0.672,0.082],[0.709,0.078],[0.746,0.073],[0.783,0.067],[0.82,0.062],[0.856,0.056],[0.892,0.05],[0.927,0.044],[0.963,0.037],[0.998,0.03],[1.033,0.023],[1.067,0.016],[1.101,0.009],[1.135,0.001],[1.141,0]]}},"from":-1.141,"to":1.141},{"top":{"polyline":{"through":[[-1.141,-0.0],[-1.107,-0.008],[-1.073,-0.015],[-1.039,-0.022],[-1.004,-0.029],[-0.969,-0.036],[-0.934,-0.042],[-0.898,-0.049],[-0.862,-0.055],[-0.826,-0.061],[-0.79,-0.066],[-0.753,-0.072],[-0.716,-0.077],[-0.679,-0.082],[-0.641,-0.086],[-0.604,-0.091],[-0.566,-0.095],[-0.528,-0.099],[-0.49,-0.102],[-0.451,-0.105],[-0.413,-0.108],[-0.374,-0.111],[-0.336,-0.114],[-0.297,-0.116],[-0.258,-0.118],[-0.219,-0.12],[-0.18,-0.121],[-0.141,-0.122],[-0.101,-0.123],[-0.062,-0.124],[-0.023,-0.124],[0.016,-0.124],[0.055,-0.124],[0.095,-0.123],[0.134,-0.122],[0.173,-0.121],[0.212,-0.12],[0.251,-0.118],[0.29,-0.116],[0.329,-0.114],[0.367,-0.112],[0.406,-0.109],[0.445,-0.106],[0.483,-0.103],[0.521,-0.099],[0.559,-0.095],[0.597,-0.091],[0.635,-0.087],[0.672,-0.082],[0.709,-0.078],[0.746,-0.073],[0.783,-0.067],[0.82,-0.062],[0.856,-0.056],[0.892,-0.05],[0.927,-0.044],[0.963,-0.037],[0.998,-0.03],[1.033,-0.023],[1.067,-0.016],[1.101,-0.009],[1.135,-0.001],[1.141,0]]}},"bottom":{"polyline":{"through":[[-6,0],[-5.985,-0.308],[-5.94,-0.61],[-5.867,-0.904],[-5.769,-1.185],[-5.649,-1.451],[-5.51,-1.7],[-5.355,-1.933],[-5.187,-2.149],[-5.007,-2.349],[-4.818,-2.534],[-4.621,-2.705],[-4.416,-2.863],[-4.205,-3.009],[-3.989,-3.144],[-3.766,-3.268],[-3.539,-3.383],[-3.307,-3.488],[-3.071,-3.584],[-2.831,-3.672],[-2.586,-3.752],[-2.338,-3.823],[-2.087,-3.887],[-1.833,-3.943],[-1.576,-3.991],[-1.317,-4.032],[-1.056,-4.065],[-0.793,-4.091],[-0.53,-4.109],[-0.265,-4.12],[-0.0,-4.124],[0.265,-4.12],[0.53,-4.109],[0.793,-4.091],[1.056,-4.065],[1.317,-4.032],[1.576,-3.991],[1.833,-3.943],[2.087,-3.887],[2.338,-3.823],[2.586,-3.752],[2.831,-3.672],[3.071,-3.584],[3.307,-3.488],[3.539,-3.383],[3.766,-3.268],[3.989,-3.144],[4.205,-3.009],[4.416,-2.863],[4.621,-2.705],[4.818,-2.534],[5.007,-2.349],[5.187,-2.149],[5.355,-1.933],[5.51,-1.7],[5.649,-1.451],[5.769,-1.185],[5.867,-0.904],[5.94,-0.61],[5.985,-0.308],[6,0]]}},"from":-1.141,"to":1.141},{"top":{"polyline":{"through":[[-6,0],[-5.985,0.308],[-5.94,0.61],[-5.867,0.904],[-5.769,1.185],[-5.649,1.451],[-5.51,1.7],[-5.355,1.933],[-5.187,2.149],[-5.007,2.349],[-4.818,2.534],[-4.621,2.705],[-4.416,2.863],[-4.205,3.009],[-3.989,3.144],[-3.766,3.268],[-3.539,3.383],[-3.307,3.488],[-3.071,3.584],[-2.831,3.672],[-2.586,3.752],[-2.338,3.823],[-2.087,3.887],[-1.833,3.943],[-1.576,3.991],[-1.317,4.032],[-1.056,4.065],[-0.793,4.091],[-0.53,4.109],[-0.265,4.12],[0.0,4.124],[0.265,4.12],[0.53,4.109],[0.793,4.091],[1.056,4.065],[1.317,4.032],[1.576,3.991],[1.833,3.943],[2.087,3.887],[2.338,3.823],[2.586,3.752],[2.831,3.672],[3.071,3.584],[3.307,3.488],[3.539,3.383],[3.766,3.268],[3.989,3.144],[4.205,3.009],[4.416,2.863],[4.621,2.705],[4.818,2.534],[5.007,2.349],[5.187,2.149],[5.355,1.933],[5.51,1.7],[5.649,1.451],[5.769,1.185],[5.867,0.904],[5.94,0.61],[5.985,0.308],[6,0]]}},"bottom":{"polyline":{"through":[[-6,0],[-5.985,-0.308],[-5.94,-0.61],[-5.867,-0.904],[-5.769,-1.185],[-5.649,-1.451],[-5.51,-1.7],[-5.355,-1.933],[-5.187,-2.149],[-5.007,-2.349],[-4.818,-2.534],[-4.621,-2.705],[-4.416,-2.863],[-4.205,-3.009],[-3.989,-3.144],[-3.766,-3.268],[-3.539,-3.383],[-3.307,-3.488],[-3.071,-3.584],[-2.831,-3.672],[-2.586,-3.752],[-2.338,-3.823],[-2.087,-3.887],[-1.833,-3.943],[-1.576,-3.991],[-1.317,-4.032],[-1.056,-4.065],[-0.793,-4.091],[-0.53,-4.109],[-0.265,-4.12],[-0.0,-4.124],[0.265,-4.12],[0.53,-4.109],[0.793,-4.091],[1.056,-4.065],[1.317,-4.032],[1.576,-3.991],[1.833,-3.943],[2.087,-3.887],[2.338,-3.823],[2.586,-3.752],[2.831,-3.672],[3.071,-3.584],[3.307,-3.488],[3.539,-3.383],[3.766,-3.268],[3.989,-3.144],[4.205,-3.009],[4.416,-2.863],[4.621,-2.705],[4.818,-2.534],[5.007,-2.349],[5.187,-2.149],[5.355,-1.933],[5.51,-1.7],[5.649,-1.451],[5.769,-1.185],[5.867,-0.904],[5.94,-0.61],[5.985,-0.308],[6,0]]}},"from":1.141,"to":6}],"circles":[{"at":[4,0],"r":2,"dashed":true}],"xAxisDashed":[[-6,-1.141],[1.141,6]],"yAxisDashed":[[-4.124,4.124]],"ariaLabel":"Panel (b): the torus, a ring-shaped solid seen from slightly above, centered at the origin with its small hole at the center. A dashed circle at the right shows the circle R inside the solid. Both axes are dashed where they run inside the solid."}
{{< /apfigure >}}

*Determining the volume of a torus by using the theorem of Pappus. (a) A circular region $R$ in the plane; (b) the torus generated by revolving $R$ about the $y$-axis.*

The region $R$ is a circle of radius $2,$ so the area of $R$ is $A=4\pi$ units². By the symmetry principle, the centroid of $R$ is the center of the circle. The centroid travels around the $y$-axis in a circular path of radius $4,$ so the centroid travels $d=8\pi$ units. Then, the volume of the torus is $A\cdot d=32\pi^2$ units³.

{{< fillin
  question="Let $R$ be a circle of radius $1$ centered at $(3,0).$ Use the theorem of Pappus for volume to find the volume of the torus generated by revolving $R$ around the $y$-axis. Enter the exact value."
  answer="6\pi^{2}"
  answerForm="single-term"
  answerDisplay="$6\pi^2$"
  hint="Use the process from the previous example."
>}}

## Key concepts

- Mathematically, the center of mass of a system is the point at which the total mass of the system could be concentrated without changing the moment. Loosely speaking, the center of mass can be thought of as the balancing point of the system.
- For point masses distributed along a number line, the moment of the system with respect to the origin is $M=\sum_{i=1}^nm_ix_i.$ For point masses distributed in a plane, the moments of the system with respect to the $x$- and $y$-axes, respectively, are $M_x=\sum_{i=1}^nm_iy_i$ and $M_y=\sum_{i=1}^nm_ix_i.$
- For a lamina bounded above by a function $f(x),$ the moments of the system with respect to the $x$- and $y$-axes, respectively, are $M_x=\rho\int_a^b\tfrac{[f(x)]^2}{2}\,dx$ and $M_y=\rho\int_a^bxf(x)\,dx.$
- The $x$- and $y$-coordinates of the center of mass can be found by dividing the moments around the $y$-axis and around the $x$-axis, respectively, by the total mass. The symmetry principle says that if a region is symmetric with respect to a line, then the centroid of the region lies on the line.
- The theorem of Pappus for volume says that if a region is revolved around an external axis, the volume of the resulting solid is equal to the area of the region multiplied by the distance traveled by the centroid of the region.

## Key equations

| | |
| :--- | :--- |
| **Mass of a lamina** | $m=\rho\int_a^bf(x)\,dx$ |
| **Moments of a lamina** | $M_x=\rho\int_a^b\tfrac{[f(x)]^2}{2}\,dx$ and $M_y=\rho\int_a^bxf(x)\,dx$ |
| **Center of mass of a lamina** | $\overline{x}=\tfrac{M_y}{m}$ and $\overline{y}=\tfrac{M_x}{m}$ |

## Key terms

- **center of mass** — the point at which the total mass of the system could be concentrated without changing the moment
- **centroid** — the centroid of a region is the geometric center of the region; laminas are often represented by regions in the plane; if the lamina has a constant density, the center of mass of the lamina depends only on the shape of the corresponding planar region; in this case, the center of mass of the lamina corresponds to the centroid of the representative region
- **lamina** — a thin sheet of material; laminas are thin enough that, for mathematical purposes, they can be treated as if they are two-dimensional
- **moment** — if $n$ masses are arranged on a number line, the moment of the system with respect to the origin is given by $M=\sum_{i=1}^nm_ix_i;$ if, instead, we consider a region in the plane, bounded above by a function $f(x)$ over an interval $[a,b],$ then the moments of the region with respect to the $x$- and $y$-axes are given by $M_x=\rho\int_a^b\tfrac{[f(x)]^2}{2}\,dx$ and $M_y=\rho\int_a^bxf(x)\,dx,$ respectively
- **symmetry principle** — the symmetry principle states that if a region $R$ is symmetric about a line $l,$ then the centroid of $R$ lies on $l$
- **theorem of Pappus for volume** — this theorem states that the volume of a solid of revolution formed by revolving a region around an external axis is equal to the area of the region multiplied by the distance traveled by the centroid of the region

## Practice

### Find the center of mass of objects distributed along a line

For the following exercises, calculate the center of mass for the collection of masses given.

{{< fillin
  question="$m_1=1$ at $x_1=-1$ and $m_2=3$ at $x_2=2$"
  answer="\frac{5}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{5}{4}$"
  hint="Divide the moment $\sum m_ix_i$ by the total mass."
>}}

{{< fillin
  question="Unit masses at $(x,y)=(1,0),(0,1),(1,1).$ Enter the exact coordinates."
  answer="(\frac{2}{3},\frac{2}{3})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{2}{3},\tfrac{2}{3}\right)$"
  hint="Compute $M_y=\sum m_ix_i$ and $M_x=\sum m_iy_i,$ then divide each by the total mass."
>}}

{{< fillin
  question="$m_1=1$ at $(1,0)$ and $m_2=3$ at $(2,2)$"
  answer="(\frac{7}{4},\frac{3}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{7}{4},\tfrac{3}{2}\right)$"
  hint="Use $\overline{x}=M_y/m$ and $\overline{y}=M_x/m;$ the $x$-coordinates give $M_y.$"
>}}

For the following exercises, compute the center of mass $\overline{x}.$

{{< fillin
  question="$\rho=x^2$ for $x\in(0,L).$ Enter the center of mass in terms of $L.$"
  answer="\frac{3L}{4}"
  answerForm="single-term"
  answerDisplay="$\tfrac{3L}{4}$"
  hint="With a density that varies along the line, the mass is $\int\rho\,dx$ and the moment is $\int x\rho\,dx$ over the interval."
>}}

{{< fillin
  question="$\rho=\sin x$ for $x\in(0,\pi).$ You may use the fact that an antiderivative of $x\sin x$ is $\sin x-x\cos x.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="The center of mass is the moment $\int_0^{\pi}x\sin x\,dx$ divided by the mass $\int_0^{\pi}\sin x\,dx.$"
>}}

{{< fillin
  question="$\rho=e^x$ for $x\in(0,2).$ You may use the fact that an antiderivative of $xe^x$ is $xe^x-e^x.$ Enter the exact value."
  answer="\frac{e^{2}+1}{e^{2}-1}"
  answerForm="exact"
  answerDisplay="$\tfrac{e^2+1}{e^2-1}$"
  hint="The moment is $\int_0^2xe^x\,dx.$ Divide it by the mass."
>}}

{{< fillin
  question="$\rho=x\sin x$ for $x\in(0,\pi).$ You may use the fact that an antiderivative of $x\sin x$ is $\sin x-x\cos x$ and an antiderivative of $x^2\sin x$ is $2x\sin x-(x^2-2)\cos x.$ Enter the exact value."
  answer="\frac{\pi^{2}-4}{\pi}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{\pi^2-4}{\pi}$"
  hint="The density already has a factor $x,$ so the moment is $\int_0^{\pi}x^2\sin x\,dx.$ Divide it by the mass."
>}}

{{< fillin
  question="$\rho=\ln x$ for $x\in(1,e).$ You may use the fact that an antiderivative of $\ln x$ is $x\ln x-x$ and an antiderivative of $x\ln x$ is $\tfrac{x^2}{2}\ln x-\tfrac{x^2}{4}.$ Enter the exact value."
  answer="\frac{1}{4}(1+e^{2})"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{4}(1+e^2)$"
  hint="Evaluate the moment $\int_1^ex\ln x\,dx$ and the mass $\int_1^e\ln x\,dx,$ and divide. Remember that $\ln1=0.$"
>}}

### Locate the center of mass of a thin plate

{{< fillin
  question="For $\rho=3$ in the triangle with vertices $(0,0),$ $(a,0),$ and $(0,b),$ compute the center of mass $(\overline{x},\overline{y}).$ Use symmetry to help locate the center of mass whenever possible. Enter the center of mass in terms of $a$ and $b.$"
  answer="(\frac{a}{3},\frac{b}{3})"
  answerDisplay="$\left(\tfrac{a}{3},\tfrac{b}{3}\right)$"
  hint="The triangle lies under the line through $(a,0)$ and $(0,b)$ from $x=0$ to $x=a;$ the constant density cancels."
>}}

{{< fillin
  question="For the region bounded by $y=x^2$ and $y=x^4$ in the first quadrant, compute the center of mass $(\overline{x},\overline{y}).$ Use symmetry to help locate the center of mass whenever possible. Enter the exact coordinates."
  answer="(\frac{5}{8},\frac{1}{3})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{5}{8},\tfrac{1}{3}\right)$"
  hint="On $[0,1],$ $x^2\ge x^4;$ use the formulas for a lamina bounded by two functions."
>}}

{{< fillin
  question="Find the area $M$ and the centroid $(\overline{x},\overline{y})$ for the given shapes. Use symmetry to help locate the center of mass whenever possible. Lens: $y=x^2$ and $y=x.$ Enter the coordinates of the centroid."
  answer="(\frac{1}{2},\frac{2}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{1}{2},\tfrac{2}{5}\right)$"
  hint="The curves meet at $x=0$ and $x=1,$ and $y=x$ is the upper curve between them."
>}}

### Use symmetry to help locate the centroid of a thin plate

For the following exercises, compute the center of mass $(\overline{x},\overline{y}).$ Use symmetry to help locate the center of mass whenever possible.

{{< fillin
  question="The region between $y=\tfrac{5}{4}x^2$ and $y=5$"
  answer="(0,3)"
  answerForm="decimal"
  answerDisplay="$(0,3)$"
  hint="Use the symmetry principle where the region allows it, and find any remaining coordinate as a moment divided by the area."
>}}

{{< fillin
  question="The region bounded by $y=0,$ $\tfrac{x^2}{4}+\tfrac{y^2}{9}=1.$ Enter the exact coordinates."
  answer="(0,\frac{4}{\pi})"
  answerForm="no-like-terms"
  accept="(0,-\frac{4}{\pi})"
  answerDisplay="$\left(0,\tfrac{4}{\pi}\right)$"
  hint="Use the symmetry principle where the region allows it, and find any remaining coordinate as a moment divided by the area."
>}}

For the following exercises, find the area $M$ and the centroid $(\overline{x},\overline{y})$ for the given shapes. Use symmetry to help locate the center of mass whenever possible.

{{< fillin
  question="Quarter-circle: $y=\sqrt{1-x^2},$ $y=0,$ and $x=0.$ Enter the exact coordinates of the centroid."
  answer="(\frac{4}{3\pi},\frac{4}{3\pi})"
  answerForm="no-like-terms"
  accept="(-\frac{4}{3\pi},\frac{4}{3\pi})"
  answerDisplay="$\left(\tfrac{4}{3\pi},\tfrac{4}{3\pi}\right)$"
  hint="Find the area and one moment; look for a line of symmetry before computing the other."
>}}

{{< fillin
  question="Half-ring: $y^2+x^2=1,$ $y^2+x^2=4,$ and $y=0.$ Enter the exact coordinates of the centroid."
  answer="(0,\frac{28}{9\pi})"
  answerForm="no-like-terms"
  accept="(0,-\frac{28}{9\pi})"
  answerDisplay="$\left(0,\tfrac{28}{9\pi}\right)$"
  hint="The half-ring is the half-disk of radius $2$ with the half-disk of radius $1$ removed: subtract their areas, and subtract their moments $M_x.$"
>}}

### Apply the theorem of Pappus for volume

{{< fillin
  question="Use the theorem of Pappus to determine the volume of the shape: rotating the region under $y=mx$ and above the $x$-axis, between $x=0$ and $x=1,$ around the $y$-axis. Enter the volume in terms of $m.$"
  answer="\frac{2m\pi}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{2m\pi}{3}$"
  hint="The region under the line from $x=0$ to $x=1$ is a triangle; find its area and the $x$-coordinate of its centroid."
>}}

{{< fillin
  question="Use the theorem of Pappus to determine the volume of the shape: a general cylinder created by rotating a rectangle with vertices $(0,0),$ $(a,0),(0,b),$ and $(a,b)$ around the $y$-axis. Does your answer agree with the volume of a cylinder? Enter the volume in terms of $a$ and $b.$"
  answer="\pi a^{2}b"
  answerForm="single-term"
  answerDisplay="$\pi a^2b$"
  hint="By the symmetry principle the rectangle’s centroid is its center; find how far that point travels around the $y$-axis."
>}}

{{< fillin
  question="Find the generalized center of mass between $y=a^2-x^2,$ $x=0,$ and $y=0.$ Then, use the Pappus theorem to find the volume of the solid generated when revolving around the $y$-axis. Enter the center of mass in terms of $a.$"
  answer="(\frac{3a}{8},\frac{2a^{2}}{5})"
  accept="(-\frac{3a}{8},\frac{2a^{2}}{5})"
  answerDisplay="$\left(\tfrac{3a}{8},\tfrac{2a^2}{5}\right)$"
  hint="Find where the parabola meets $y=0,$ then use the formulas for a thin plate under a curve."
>}}

{{< fillin
  question="Find the generalized center of mass between $y=a^2-x^2,$ $x=0,$ and $y=0.$ Then, use the Pappus theorem to find the volume of the solid generated when revolving around the $y$-axis. Enter the volume in terms of $a.$"
  answer="\frac{\pi a^{4}}{2}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi a^4}{2}$"
  hint="Multiply the region’s area by the length of the circle its centroid travels around the $y$-axis."
>}}

{{< apfigure kind="figure" >}}
{"unit":36,"polygons":[{"points":[[4.848,0.0],[4.831,0.22],[4.783,0.43],[4.709,0.625],[4.615,0.801],[4.506,0.957],[4.387,1.096],[4.26,1.219],[4.127,1.33],[3.989,1.43],[3.845,1.522],[3.696,1.606],[3.542,1.683],[3.382,1.755],[3.217,1.821],[3.047,1.883],[2.871,1.941],[2.69,1.994],[2.505,2.043],[2.314,2.088],[2.119,2.129],[1.92,2.166],[1.717,2.2],[1.51,2.229],[1.3,2.255],[1.088,2.277],[0.873,2.294],[0.656,2.308],[0.438,2.318],[0.219,2.324],[0.0,2.326],[-0.219,2.324],[-0.438,2.318],[-0.656,2.308],[-0.873,2.294],[-1.088,2.277],[-1.3,2.255],[-1.51,2.229],[-1.717,2.2],[-1.92,2.166],[-2.119,2.129],[-2.314,2.088],[-2.505,2.043],[-2.69,1.994],[-2.871,1.941],[-3.047,1.883],[-3.217,1.821],[-3.382,1.755],[-3.542,1.683],[-3.696,1.606],[-3.845,1.522],[-3.989,1.43],[-4.127,1.33],[-4.26,1.219],[-4.387,1.096],[-4.506,0.957],[-4.615,0.801],[-4.709,0.625],[-4.783,0.43],[-4.831,0.22],[-4.848,0.0],[-4.831,-0.22],[-4.783,-0.43],[-4.709,-0.625],[-4.615,-0.801],[-4.506,-0.957],[-4.387,-1.096],[-4.26,-1.219],[-4.127,-1.33],[-3.989,-1.43],[-3.845,-1.522],[-3.696,-1.606],[-3.542,-1.683],[-3.382,-1.755],[-3.217,-1.821],[-3.047,-1.883],[-2.871,-1.941],[-2.69,-1.994],[-2.505,-2.043],[-2.314,-2.088],[-2.119,-2.129],[-1.92,-2.166],[-1.717,-2.2],[-1.51,-2.229],[-1.3,-2.255],[-1.088,-2.277],[-0.873,-2.294],[-0.656,-2.308],[-0.438,-2.318],[-0.219,-2.324],[-0.0,-2.326],[0.219,-2.324],[0.438,-2.318],[0.656,-2.308],[0.873,-2.294],[1.088,-2.277],[1.3,-2.255],[1.51,-2.229],[1.717,-2.2],[1.92,-2.166],[2.119,-2.129],[2.314,-2.088],[2.505,-2.043],[2.69,-1.994],[2.871,-1.941],[3.047,-1.883],[3.217,-1.821],[3.382,-1.755],[3.542,-1.683],[3.696,-1.606],[3.845,-1.522],[3.989,-1.43],[4.127,-1.33],[4.26,-1.219],[4.387,-1.096],[4.506,-0.957],[4.615,-0.801],[4.709,-0.625],[4.783,-0.43],[4.831,-0.22]]},{"points":[[-2.372,0],[-2.371,0.0],[-2.315,0.019],[-2.258,0.037],[-2.198,0.055],[-2.136,0.072],[-2.072,0.089],[-2.006,0.106],[-1.939,0.122],[-1.87,0.138],[-1.799,0.153],[-1.727,0.168],[-1.654,0.182],[-1.579,0.196],[-1.502,0.209],[-1.425,0.221],[-1.346,0.233],[-1.266,0.244],[-1.185,0.255],[-1.104,0.264],[-1.021,0.274],[-0.937,0.282],[-0.853,0.29],[-0.768,0.297],[-0.682,0.303],[-0.596,0.308],[-0.509,0.313],[-0.422,0.317],[-0.335,0.321],[-0.247,0.323],[-0.16,0.325],[-0.072,0.326],[0.017,0.326],[0.105,0.326],[0.192,0.324],[0.28,0.322],[0.368,0.319],[0.455,0.316],[0.542,0.312],[0.628,0.306],[0.714,0.301],[0.8,0.294],[0.885,0.287],[0.969,0.279],[1.052,0.27],[1.134,0.261],[1.216,0.251],[1.296,0.24],[1.376,0.229],[1.454,0.217],[1.531,0.204],[1.607,0.191],[1.681,0.177],[1.754,0.162],[1.826,0.148],[1.896,0.132],[1.964,0.116],[2.031,0.1],[2.096,0.083],[2.159,0.066],[2.22,0.048],[2.28,0.03],[2.337,0.012],[2.372,0],[2.337,-0.012],[2.28,-0.03],[2.22,-0.048],[2.159,-0.066],[2.096,-0.083],[2.031,-0.1],[1.964,-0.116],[1.896,-0.132],[1.826,-0.148],[1.754,-0.162],[1.681,-0.177],[1.607,-0.191],[1.531,-0.204],[1.454,-0.217],[1.376,-0.229],[1.296,-0.24],[1.216,-0.251],[1.134,-0.261],[1.052,-0.27],[0.969,-0.279],[0.885,-0.287],[0.8,-0.294],[0.714,-0.301],[0.628,-0.306],[0.542,-0.312],[0.455,-0.316],[0.368,-0.319],[0.28,-0.322],[0.192,-0.324],[0.105,-0.326],[0.017,-0.326],[-0.072,-0.326],[-0.16,-0.325],[-0.247,-0.323],[-0.335,-0.321],[-0.422,-0.317],[-0.509,-0.313],[-0.596,-0.308],[-0.682,-0.303],[-0.768,-0.297],[-0.853,-0.29],[-0.937,-0.282],[-1.021,-0.274],[-1.104,-0.264],[-1.185,-0.255],[-1.266,-0.244],[-1.346,-0.233],[-1.425,-0.221],[-1.502,-0.209],[-1.579,-0.196],[-1.654,-0.182],[-1.727,-0.168],[-1.799,-0.153],[-1.87,-0.138],[-1.939,-0.122],[-2.006,-0.106],[-2.072,-0.089],[-2.136,-0.072],[-2.198,-0.055],[-2.258,-0.037],[-2.315,-0.019],[-2.371,-0.0]]}],"circles":[{"at":[3.848,0],"r":1.0,"dashed":true}],"segments":[{"from":[0,0],"to":[2.848,0],"arrow":"both","gapTexts":true},{"from":[3.848,0],"to":[4.848,0],"arrow":"both","gapTexts":true},{"from":[0,-0.16],"to":[0,0.16]},{"from":[2.848,-0.16],"to":[2.848,0.16]},{"from":[3.848,-0.16],"to":[3.848,0.16]},{"from":[4.848,-0.16],"to":[4.848,0.16]}],"texts":[{"at":[1.424,-0.17],"text":"b","italic":true,"anchor":"middle"},{"at":[4.348,0.25],"text":"a","italic":true,"anchor":"middle"}],"ariaLabel":"A torus, a ring-shaped solid seen from slightly above, with a dashed circle of radius a drawn across its right side. A dimension line labeled b runs from the center of the torus to the left end of that circle, and one labeled a runs from the circle's center to its right end."}
{{< /apfigure >}}

{{< fillin
  question="Use the theorem of Pappus to find the volume of a torus (pictured above). Assume that a disk of radius $a$ is positioned with the left end of the circle at $x=b,$ $b>0,$ and is rotated around the $y$-axis. Enter the volume in terms of $a$ and $b.$"
  answer="2\pi^{2}a^{2}(b+a)"
  answerDisplay="$2\pi^2a^2(b+a)$"
  hint="Locate the center of the disk; the disk’s centroid travels a circle around the $y$-axis."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 6.6: Moments and Centers of Mass](https://openstax.org/books/calculus-volume-1/pages/6-6-moments-and-centers-of-mass) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source figure is recreated as an apfigure spec in one color, and a figure the source sets as two panels is drawn as two figures under one caption. The general curves of the lamina figures and of the figures of a region between two functions are fitted to the source art as a cosine and a parabola, and the Skywalk figure’s visitor-center outline is read off the source art; the torus of the theorem of Pappus example is drawn as the exact outline of a torus with radii 4 and 2, so its center hole is symmetric where the source art draws only its right half, and the torus pictured with the exercise is drawn in outline without the source’s shading. The photograph of the Grand Canyon Skywalk is omitted, with the reference to it. Equation numbers are dropped; cross-references to numbered figures, theorems, and equations are reworded to point to them in place, and the torus exercise’s “pictured here” reads “pictured above”; axis names the source sets in italics are written in math. The second checkpoint says its three masses are placed in the plane where the source says “on a number line” (a note marks it). Each checkpoint is an interactive component; the first asks the moment and the center of mass as separate items, and instructions to enter units or exact values are added. Selected end-of-section exercises are adapted into interactive practice: an exercise that leaves its set’s instruction carries the instruction in its own stem; the technology marks and the instructions to use a calculator to draw the region are dropped, and the area $M$ that the centroid exercises on given shapes also ask for is not asked; four exercises on a rod give the antiderivatives they need, which are found by a method the section does not use; the exercise on the region bounded by $y=\cos(2x),$ $x=-\tfrac{\pi}{4},$ and $x=\tfrac{\pi}{4}$ is not asked; the exercise on a general cylinder does not grade its question about the volume of a cylinder; the exercise on the generalized center of mass asks the center of mass and the volume as separate items; the exercises on the half ellipse, the quarter-circle, the half-ring, and the generalized center of mass accept the centroid of the mirror-image region as well; and instructions to enter exact values or answers in terms of the given letters are added. The Student Project is transcribed and is not graded. In the figure of the representative rectangle the center carries the coordinates the text gives it, and the theorem of Pappus lets the axis touch the edge of the region (notes mark both). The exercise on rotating $y=mx$ around the $y$-axis names the region under the line, which the source leaves unsaid, and a second “respectively” in the key concepts is dropped. A few tick numbers and labels are moved clear of the curves, and in the Skywalk figure the $y$-axis ends above the words “Visitor Center.”</small>
