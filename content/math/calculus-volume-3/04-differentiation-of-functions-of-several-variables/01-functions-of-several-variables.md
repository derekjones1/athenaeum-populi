---
title: Functions of Several Variables
description: >-
  Functions of two, three, and more variables, their domains and ranges, graphs, level curves, and level surfaces — adapted from OpenStax Calculus Volume 3, Section 4.1.
source_section: "4.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize a function of two variables and identify its domain and range.
- Sketch a graph of a function of two variables.
- Sketch several traces or level curves of a function of two variables.
- Recognize a function of three or more variables and identify its level surfaces.
{{< /callout >}}

Our first step is to explain what a function of more than one variable is, starting with functions of two independent variables. This step includes identifying the domain and range of such functions and learning how to graph them. We also examine ways to relate the graphs of functions in three dimensions to graphs of more familiar planar functions.

## Functions of Two Variables

The definition of a function of two variables is very similar to the definition for a function of one variable. The main difference is that, instead of mapping values of one variable to values of another variable, we map ordered pairs of variables to another variable.

{{< callout type="info" >}}
**Definition.** A **function of two variables** $z=f(x,y)$ maps each ordered pair $(x,y)$ in a subset $D$ of the real plane $\mathbb{R}^2$ to a unique real number $z.$ The set $D$ is called the *domain* of the function. The *range* of $f$ is the set of all real numbers $z$ for which there is at least one ordered pair $(x,y)\in D$ such that $f(x,y)=z$ as shown in the following figure.
{{< /callout >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A closed region labeled Domain holds the point (x, y). A curved arrow labeled f runs from that point to the point z on a horizontal line labeled Range.","unit":38,"polygons":[{"points":[[2.149,0.0],[2.128,0.074],[2.098,0.149],[2.061,0.225],[2.015,0.301],[1.964,0.377],[1.907,0.453],[1.846,0.528],[1.781,0.601],[1.713,0.673],[1.644,0.742],[1.574,0.809],[1.503,0.873],[1.432,0.933],[1.36,0.99],[1.289,1.043],[1.218,1.091],[1.146,1.135],[1.074,1.175],[1.001,1.21],[0.926,1.24],[0.849,1.265],[0.769,1.286],[0.686,1.302],[0.599,1.313],[0.509,1.32],[0.415,1.323],[0.316,1.322],[0.214,1.317],[0.109,1.309],[0.0,1.297],[-0.111,1.283],[-0.224,1.266],[-0.338,1.246],[-0.451,1.224],[-0.563,1.2],[-0.674,1.174],[-0.781,1.146],[-0.884,1.117],[-0.982,1.086],[-1.074,1.053],[-1.161,1.019],[-1.24,0.983],[-1.313,0.946],[-1.379,0.907],[-1.438,0.867],[-1.49,0.824],[-1.536,0.78],[-1.577,0.734],[-1.613,0.685],[-1.644,0.634],[-1.672,0.581],[-1.697,0.526],[-1.72,0.468],[-1.741,0.408],[-1.761,0.345],[-1.78,0.28],[-1.799,0.213],[-1.817,0.144],[-1.835,0.073],[-1.851,0.0],[-1.867,-0.074],[-1.88,-0.149],[-1.89,-0.225],[-1.897,-0.301],[-1.9,-0.377],[-1.897,-0.453],[-1.889,-0.528],[-1.873,-0.601],[-1.851,-0.673],[-1.82,-0.742],[-1.781,-0.809],[-1.733,-0.873],[-1.677,-0.933],[-1.612,-0.99],[-1.539,-1.043],[-1.459,-1.091],[-1.371,-1.135],[-1.277,-1.175],[-1.178,-1.21],[-1.074,-1.24],[-0.967,-1.265],[-0.858,-1.286],[-0.748,-1.302],[-0.637,-1.313],[-0.526,-1.32],[-0.417,-1.323],[-0.309,-1.322],[-0.204,-1.317],[-0.101,-1.309],[-0.0,-1.297],[0.098,-1.283],[0.194,-1.266],[0.288,-1.246],[0.381,-1.224],[0.472,-1.2],[0.562,-1.174],[0.653,-1.146],[0.743,-1.117],[0.834,-1.086],[0.926,-1.053],[1.018,-1.019],[1.111,-0.983],[1.204,-0.946],[1.298,-0.907],[1.391,-0.867],[1.483,-0.824],[1.572,-0.78],[1.659,-0.734],[1.742,-0.685],[1.82,-0.634],[1.892,-0.581],[1.957,-0.526],[2.015,-0.468],[2.063,-0.408],[2.103,-0.345],[2.132,-0.28],[2.152,-0.213],[2.161,-0.144],[2.16,-0.073]]}],"segments":[{"from":[2.7,0],"to":[6.7,0]},{"from":[4.42,0.33],"to":[4.62,0.13],"arrow":true}],"circles":[{"at":[2.36,-2.14],"r":3.22,"from":131.5,"to":50.2}],"points":[{"at":[0,0.1]},{"at":[4.7,0]}],"texts":[{"at":[0,-0.42],"text":"(x, y)","italic":true,"anchor":"middle"},{"at":[4.7,-0.5],"text":"z","anchor":"middle","italic":true},{"at":[2.36,1.3],"text":"f","anchor":"middle","italic":true},{"at":[0,-2.1],"text":"Domain","anchor":"middle"},{"at":[4.7,-2.1],"text":"Range","anchor":"middle"}]}
{{< /apfigure >}}

*The domain of a function of two variables consists of ordered pairs $(x,y).$*

Determining the domain of a function of two variables involves taking into account any domain restrictions that may exist. Let’s take a look.

### Example: Domains and Ranges for Functions of Two Variables

Find the domain and range of each of the following functions:

a. $f(x,y)=3x+5y+2$

b. $g(x,y)=\sqrt{9-x^2-y^2}$

**Solution**

a. This is an example of a linear function in two variables. There are no values or combinations of $x$ and $y$ that cause $f(x,y)$ to be undefined, so the domain of $f$ is $\mathbb{R}^2.$ To determine the range, first pick a value for $z.$ We need to find a solution to the equation $f(x,y)=z,$ or $3x+5y+2=z.$ One such solution can be obtained by first setting $y=0,$ which yields the equation $3x+2=z.$ The solution to this equation is $x=\tfrac{z-2}{3},$ which gives the ordered pair $\left(\tfrac{z-2}{3},0\right)$ as a solution to the equation $f(x,y)=z$ for any value of $z.$ Therefore, the range of the function is all real numbers, or $\mathbb{R}.$

b. For the function $g(x,y)$ to have a real value, the quantity under the square root must be nonnegative:

$$
9-x^2-y^2\ge0.
$$

This inequality can be written in the form

$$
x^2+y^2\le9.
$$

Therefore, the domain of $g(x,y)$ is $\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\le9\}.$ The graph of this set of points can be described as a disk of radius $3$ centered at the origin. The domain includes the boundary circle as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle of radius 3 centered at the origin with its inside shaded, labeled x² + y² ≤ 9.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":32,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":3}],"areas":[{"parametric":{"x":"3cos(t)","y":"3sin(t)","from":0,"to":"2pi"}}],"texts":[{"at":[1.9,3.3],"text":"x² + y² ≤ 9","italic":true}]}
{{< /apfigure >}}

*The domain of the function $g(x,y)=\sqrt{9-x^2-y^2}$ is a closed disk of radius $3.$*

To determine the range of $g(x,y)=\sqrt{9-x^2-y^2}$ we start with a point $(x_0,y_0)$ on the boundary of the domain, which is defined by the relation $x^2+y^2=9.$ It follows that $x_0^2+y_0^2=9$ and

$$
g(x_0,y_0)=\sqrt{9-x_0^2-y_0^2}=\sqrt{9-(x_0^2+y_0^2)}=\sqrt{9-9}=0.
$$

If $x_0^2+y_0^2=0$ (in other words, $x_0=y_0=0),$ then

$$
g(x_0,y_0)=\sqrt{9-x_0^2-y_0^2}=\sqrt{9-(x_0^2+y_0^2)}=\sqrt{9-0}=3.
$$

This is the maximum value of the function. Given any value $c$ between $0$ and $3,$ we can find an entire set of points inside the domain of $g$ such that $g(x,y)=c\text{:}$

$$
\begin{array}{rcl}
\sqrt{9-x^2-y^2} & = & c \\[4pt]
9-x^2-y^2 & = & c^2 \\[4pt]
x^2+y^2 & = & 9-c^2.
\end{array}
$$

Because $0<c<3,$ we know $9-c^2>0.$ The equation $x^2+y^2=9-c^2$ represents a circle centered at the origin with radius $\sqrt{9-c^2}.$ For every point $(x_0,y_0)$ on this circle, $g(x_0,y_0)=c.$

The range of $g$ is $[0,3].$

{{< fillin
  question="Find the domain of the function $f(x,y)=\sqrt{36-9x^2-9y^2}.$ Enter the inequality that describes the domain."
  answer="x^{2}+y^{2}\le4"
  accept="\sqrt{x^{2}+y^{2}}\le2"
  answerForm="decimal"
  answerDisplay="$\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\le4\}$"
  hint="Determine the set of ordered pairs that do not make the radicand negative."
>}}

{{< fillin
  question="Find the range of the function $f(x,y)=\sqrt{36-9x^2-9y^2}.$ Enter the range in interval notation."
  answer="[0,6]"
  answerForm="decimal"
  answerDisplay="$[0,6]$"
  hint="Find the value of the function on the boundary of its domain and at the center of its domain."
>}}

## Graphing Functions of Two Variables

Suppose we wish to graph the function $z=f(x,y).$ This function has two independent variables ($x$ and $y$) and one dependent variable $(z).$ When graphing a function $y=f(x)$ of one variable, we use the Cartesian plane. We are able to graph any ordered pair $(x,y)$ in the plane, and every point in the plane has an ordered pair $(x,y)$ associated with it. With a function of two variables, each ordered pair $(x,y)$ in the domain of the function is mapped to a real number $z.$ Therefore, the graph of the function $f$ consists of ordered triples $(x,y,z).$ The graph of a function $z=f(x,y)$ of two variables is called a **surface**.

To understand more completely the concept of plotting a set of ordered triples to obtain a surface in three-dimensional space, imagine the $(x,y)$ coordinate system lying flat. Then, every point in the domain of the function $f$ has a unique $z$-value associated with it. If $z$ is positive, then the graphed point is located above the $xy$-plane; if $z$ is negative, then the graphed point is located below the $xy$-plane. The set of all the graphed points becomes the two-dimensional surface that is the graph of the function $f.$

### Example: Graphing Functions of Two Variables

Create a graph of each of the following functions:

a. $g(x,y)=\sqrt{9-x^2-y^2}$

b. $f(x,y)=x^2+y^2$

**Solution**

a. In the example on domains and ranges above, we determined that the domain of $g(x,y)=\sqrt{9-x^2-y^2}$ is $\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\le9\}$ and the range is $\{z\in\mathbb{R}\mid 0\le z\le3\}.$ When $x^2+y^2=9$ we have $g(x,y)=0.$ Therefore any point on the circle of radius $3$ centered at the origin in the $x,y$-plane maps to $z=0$ in $\mathbb{R}^3.$ If $x^2+y^2=8,$ then $g(x,y)=1,$ so any point on the circle of radius $2\sqrt{2}$ centered at the origin in the $x,y$-plane maps to $z=1$ in $\mathbb{R}^3.$ As $x^2+y^2$ gets closer to zero, the value of $z$ approaches $3.$ When $x^2+y^2=0,$ then $g(x,y)=3.$ This is the origin in the $x,y$-plane. If $x^2+y^2$ is equal to any other value between $0$ and $9,$ then $g(x,y)$ equals some other constant between $0$ and $3.$ The surface described by this function is a hemisphere centered at the origin with radius $3$ as shown in the following graph.

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of the sphere of radius 3 centered at the origin, standing on the circle of radius 3 in the xy-plane. It is labeled z = g(x, y) = √(9 − x² − y²).","unit":36,"projection":{"azimuth":24,"elevation":37},"axes":{"x":[0,6.6],"y":[0,6.6],"z":[0,5.8]},"quadrics":[{"kind":"sphere","r":3,"from":0,"to":3,"mesh":[36,9]}],"texts":[{"at":[0,0,3],"text":"z = g(x, y) = √(9 − x² − y²)","italic":true,"dx":34,"dy":-34}]}
{{< /apfigure >}}

*Graph of the hemisphere represented by the given function of two variables.*

b. This function also contains the expression $x^2+y^2.$ Setting this expression equal to various values starting at zero, we obtain circles of increasing radius. The minimum value of $f(x,y)=x^2+y^2$ is zero (attained when $x=y=0).$ When $x=0,$ the function becomes $z=y^2,$ and when $y=0,$ then the function becomes $z=x^2.$ These are cross-sections of the graph, and are parabolas. Recall from [Vectors in Space](/math/calculus-volume-3/02-vectors-in-space/) that the name of the graph of $f(x,y)=x^2+y^2$ is a *paraboloid*. The graph of $f$ appears in the following graph.

{{< apfigure kind="space" >}}
{"ariaLabel":"A bowl opening up with its lowest point at the origin and its axis along the z-axis, drawn up to z = 9. It is labeled z = f(x, y) = x² + y².","unit":34,"projection":{"x":[217,0.736],"y":[-21.7,0.87],"z":[90,0.61]},"axes":{"x":[0,8],"y":[0,8],"z":[0,13]},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"c":1,"to":9,"mesh":[28,9]}],"texts":[{"at":[0,3,6],"text":"z = f(x, y) = x² + y²","italic":true,"dx":2,"dy":0}]}
{{< /apfigure >}}

*A paraboloid is the graph of the given function of two variables.*

### Example: Nuts and Bolts

A profit function for a hardware manufacturer is given by

$$
f(x,y)=16-(x-3)^2-(y-2)^2,
$$

where $x$ is the number of nuts sold per month (measured in thousands) and $y$ represents the number of bolts sold per month (measured in thousands). Profit is measured in thousands of dollars. Sketch a graph of this function.

**Solution**

This function is a polynomial function in two variables. The domain of $f$ consists of $(x,y)$ coordinate pairs that yield a nonnegative profit:

$$
\begin{array}{rcl}
16-(x-3)^2-(y-2)^2 & \ge & 0 \\[4pt]
(x-3)^2+(y-2)^2 & \le & 16.
\end{array}
$$

This is a disk of radius $4$ centered at $(3,2).$ A further restriction is that both $x$ and $y$ must be nonnegative. When $x=3$ and $y=2,$ $f(x,y)=16.$ Note that it is possible for either value to be a noninteger; for example, it is possible to sell $2.5$ thousand nuts in a month. The domain, therefore, contains thousands of points, so we can consider all points within the disk. For any $z<16,$ we can solve the equation $f(x,y)=z\text{:}$

$$
\begin{array}{rcl}
16-(x-3)^2-(y-2)^2 & = & z \\[4pt]
(x-3)^2+(y-2)^2 & = & 16-z.
\end{array}
$$

Since $z<16,$ we know that $16-z>0,$ so the previous equation describes a circle with radius $\sqrt{16-z}$ centered at the point $(3,2).$ Therefore, the range of $f(x,y)$ is $\{z\in\mathbb{R}\mid 0\le z\le16\}.$ The graph of $f(x,y)$ is also a paraboloid, and this paraboloid points downward as shown.

*Source note:* the source prints the range as all real numbers $z\le16.$ The solution has just restricted the domain to the pairs that yield a nonnegative profit, so no value of $f$ on that domain is negative, and the lower bound $0$ is added here.

{{< apfigure kind="space" >}}
{"ariaLabel":"A paraboloid opening down. Its highest point is (3, 2, 16), and it is drawn down to the circle of radius 4 centered at (3, 2) in the xy-plane. It is labeled z = f(x, y) = 16 − (x − 3)² − (y − 2)².","unit":22,"projection":{"x":[209,0.8],"y":[-17,0.95],"z":[90,0.62]},"axes":{"x":[0,11],"y":[0,10],"z":[0,18]},"quadrics":[{"kind":"paraboloid","at":[3,2,16],"a":1,"b":1,"c":-1,"to":0,"mesh":[28,8]}],"texts":[{"at":[0,0,16],"text":"z = f(x, y) = 16 − (x − 3)² − (y − 2)²","italic":true,"dx":12,"dy":0}]}
{{< /apfigure >}}

*The graph of the given function of two variables is also a paraboloid. The part of it with negative $x$ or negative $y$ lies outside the domain of the profit function.*

## Level Curves

If hikers walk along rugged trails, they might use a topographical map that shows how steeply the trails change. A topographical map contains curved lines called *contour lines*. Each contour line corresponds to the points on the map that have equal elevation. A level curve of a function of two variables $f(x,y)$ is completely analogous to a contour line on a topographical map.

{{< callout type="info" >}}
**Definition.** Given a function $f(x,y)$ and a number $c$ in the range of $f,$ a **level curve of a function of two variables** for the value $c$ is defined to be the set of points satisfying the equation $f(x,y)=c.$
{{< /callout >}}

Returning to the function $g(x,y)=\sqrt{9-x^2-y^2},$ we can determine the level curves of this function. The range of $g$ is the closed interval $[0,3].$ First, we choose any number in this closed interval—say, $c=2.$ The level curve corresponding to $c=2$ is described by the equation

$$
\sqrt{9-x^2-y^2}=2.
$$

To simplify, square both sides of this equation:

$$
9-x^2-y^2=4.
$$

Now, multiply both sides of the equation by $-1$ and add $9$ to each side:

$$
x^2+y^2=5.
$$

This equation describes a circle centered at the origin with radius $\sqrt{5}.$ Using values of $c$ between $0$ and $3$ yields other circles also centered at the origin. If $c=3,$ then the circle has radius $0,$ so it consists solely of the origin. The following figure is a graph of the level curves of this function corresponding to $c=0,1,2,$ and $3.$ Note that in the previous derivation it may be possible that we introduced extra solutions by squaring both sides. This is not the case here because the range of the square root function is nonnegative.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three circles centered at the origin. The outermost, labeled c = 0, has radius 3; the next, labeled c = 1, is slightly smaller; the innermost, labeled c = 2, has a radius a little more than 2. A dot at the origin is labeled c = 3.","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":40,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":3},{"at":[0,0],"r":2.828427},{"at":[0,0],"r":2.236068}],"points":[{"at":[0,0]}],"segments":[{"from":[0.72,2.93],"to":[1.0,3.35]},{"from":[1.45,2.44],"to":[1.95,2.85]},{"from":[1.8,1.35],"to":[2.6,2.22]}],"texts":[{"at":[1.02,3.5],"text":"c = 0","italic":true},{"at":[2.02,2.88],"text":"c = 1","italic":true},{"at":[2.66,2.2],"text":"c = 2","italic":true},{"at":[0.2,0.3],"text":"c = 3","italic":true}]}
{{< /apfigure >}}

*Level curves of the function $g(x,y)=\sqrt{9-x^2-y^2},$ using $c=0,1,2,$ and $3$ ($c=3$ corresponds to the origin).*

A graph of the various level curves of a function is called a **contour map**.

### Example: Making a Contour Map

Given the function $f(x,y)=\sqrt{8+8x-4y-4x^2-y^2},$ find the level curve corresponding to $c=0.$ Then create a contour map for this function. What are the domain and range of $f?$

**Solution**

To find the level curve for $c=0,$ we set $f(x,y)=0$ and solve. This gives

$$
0=\sqrt{8+8x-4y-4x^2-y^2}.
$$

We then square both sides and multiply both sides of the equation by $-1\text{:}$

$$
4x^2+y^2-8x+4y-8=0.
$$

Now, we rearrange the terms, putting the $x$ terms together and the $y$ terms together, and add $8$ to each side:

$$
4x^2-8x+y^2+4y=8.
$$

Next, we group the pairs of terms containing the same variable in parentheses, and factor $4$ from the first pair:

$$
4(x^2-2x)+(y^2+4y)=8.
$$

Then we complete the square in each pair of parentheses and add the correct value to the right-hand side:

$$
4(x^2-2x+1)+(y^2+4y+4)=8+4(1)+4.
$$

Next, we factor the left-hand side and simplify the right-hand side:

$$
4(x-1)^2+(y+2)^2=16.
$$

Last, we divide both sides by $16\text{:}$

$$
\tfrac{(x-1)^2}{4}+\tfrac{(y+2)^2}{16}=1.
$$

This equation describes an ellipse centered at $(1,-2).$ The graph of this ellipse appears in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse centered at (1, −2), 4 units wide and 8 units tall.","xMin":-5,"xMax":5,"yMin":-7,"yMax":3,"unit":32,"grid":false,"tickLabels":true,"circles":[{"at":[1,-2],"rx":2,"ry":4}]}
{{< /apfigure >}}

*Level curve of the function $f(x,y)=\sqrt{8+8x-4y-4x^2-y^2}$ corresponding to $c=0.$*

We can repeat the same derivation for values of $c$ less than $4.$ Then, the equation of the ellipse becomes

$$
\tfrac{4(x-1)^2}{16-c^2}+\tfrac{(y+2)^2}{16-c^2}=1
$$

for an arbitrary value of $c.$ The following figure shows a contour map for $f(x,y)$ using the values $c=0,1,2,$ and $3.$ When $c=4,$ the level curve is the point $(1,-2).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four ellipses centered at (1, −2), one inside another. The outermost, labeled c = 0, is 4 units wide and 8 units tall; those labeled c = 1, c = 2, and c = 3 are smaller in turn. A dot at (1, −2) is labeled c = 4.","xMin":-5,"xMax":5,"yMin":-7,"yMax":3,"unit":32,"grid":false,"tickLabels":true,"circles":[{"at":[1,-2],"rx":2,"ry":4},{"at":[1,-2],"rx":1.936492,"ry":3.872983},{"at":[1,-2],"rx":1.732051,"ry":3.464102},{"at":[1,-2],"rx":1.322876,"ry":2.645751}],"points":[{"at":[1,-2]}],"segments":[{"from":[2.509,0.624],"to":[3.35,2.0]},{"from":[2.624,0.109],"to":[3.35,1.25]},{"from":[2.543,-0.427],"to":[3.35,0.5]},{"from":[2.31,-1.632],"to":[3.35,-1.3]},{"from":[1,-2],"to":[3.35,-2.05]}],"texts":[{"at":[3.45,1.9],"text":"c = 0","italic":true},{"at":[3.45,1.15],"text":"c = 1","italic":true},{"at":[3.45,0.4],"text":"c = 2","italic":true},{"at":[3.45,-1.4],"text":"c = 3","italic":true},{"at":[3.45,-2.2],"text":"c = 4","italic":true}]}
{{< /apfigure >}}

*Contour map for the function $f(x,y)=\sqrt{8+8x-4y-4x^2-y^2}$ using the values $c=0,1,2,3,$ and $4.$*

Domain: $(x,y)$ on or inside the ellipse $\tfrac{(x-1)^2}{4}+\tfrac{(y+2)^2}{16}=1$

Range: $[0,4]$

*Source note:* the source gives the domain as the points inside the ellipse and the range as $[0,4).$ The function is $0$ at every point of the ellipse itself and $4$ at the point $(1,-2),$ so the ellipse is added to the domain and $4$ to the range here.

{{< fillin
  question="Find and graph the level curve of the function $g(x,y)=x^2+y^2-6x+2y$ corresponding to $c=15.$ Enter the equation in standard form."
  answer="(x-3)^{2}+(y+1)^{2}=25"
  answerForm="circle-standard-form"
  answerDisplay="$(x-3)^2+(y+1)^2=25$"
  hint="First, set $g(x,y)=15$ and then complete the square."
>}}

Another useful tool for understanding the **graph of a function of two variables** is called a vertical trace. Level curves are always graphed in the $xy$-plane, but as their name implies, vertical traces are graphed in the $xz$- or $yz$-planes.

{{< callout type="info" >}}
**Definition.** Consider a function $z=f(x,y)$ with domain $D\subseteq\mathbb{R}^2.$ A **vertical trace** of the function can be either the set of points that solves the equation $f(a,y)=z$ for a given constant $x=a$ or $f(x,b)=z$ for a given constant $y=b.$
{{< /callout >}}

### Example: Finding Vertical Traces

Find vertical traces for the function $f(x,y)=\sin x\cos y$ corresponding to $x=-\tfrac{\pi}{4},0,$ and $\tfrac{\pi}{4},$ and $y=-\tfrac{\pi}{4},0,$ and $\tfrac{\pi}{4}.$

**Solution**

First set $x=-\tfrac{\pi}{4}$ in the equation $z=\sin x\cos y\text{:}$

$$
z=\sin\left(-\tfrac{\pi}{4}\right)\cos y=-\tfrac{\sqrt{2}\cos y}{2}\approx-0.7071\cos y.
$$

This describes a cosine graph in the plane $x=-\tfrac{\pi}{4}.$ The other values of $z$ appear in the following table.

**Vertical Traces Parallel to the $yz$-Plane for the Function $f(x,y)=\sin x\cos y$**

| $c$ | Vertical Trace for $x=c$ |
| :--- | :--- |
| $-\tfrac{\pi}{4}$ | $z=-\tfrac{\sqrt{2}\cos y}{2}$ |
| $0$ | $z=0$ |
| $\tfrac{\pi}{4}$ | $z=\tfrac{\sqrt{2}\cos y}{2}$ |

In a similar fashion, we can substitute the $y$-values in the equation $f(x,y)$ to obtain the traces parallel to the $xz$-plane, as listed in the following table.

**Vertical Traces Parallel to the $xz$-Plane for the Function $f(x,y)=\sin x\cos y$**

| $d$ | Vertical Trace for $y=d$ |
| :--- | :--- |
| $-\tfrac{\pi}{4}$ | $z=\tfrac{\sqrt{2}\sin x}{2}$ |
| $0$ | $z=\sin x$ |
| $\tfrac{\pi}{4}$ | $z=\tfrac{\sqrt{2}\sin x}{2}$ |

The three traces parallel to the $yz$-plane are cosine functions; the three traces parallel to the $xz$-plane are sine functions. These curves appear in the intersections of the surface with the planes $x=-\tfrac{\pi}{4},x=0,x=\tfrac{\pi}{4}$ and $y=-\tfrac{\pi}{4},y=0,y=\tfrac{\pi}{4}$ as shown in the following figures.

*Source note:* the source interchanges the two coordinate planes in the titles of both tables, in the sentences on either side of the second table, and in the caption of the figures. A plane $x=c$ is parallel to the $yz$-plane, and the traces in it are the cosine curves; a plane $y=d$ is parallel to the $xz$-plane, and the traces in it are the sine curves. The names are corrected here.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = sin x cos y inside a box, cut by three upright planes y = −π/4, y = 0, and y = π/4. Along each cut runs a curve that rises as x increases.","unit":130,"projection":{"x":[237,0.73],"y":[-21.4,1],"z":[90,0.5]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"*10","step":0.5,"along":"y","label":"x"},{"edge":"10*","step":0.5,"along":"-y","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"sin(u)cos(v)","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[10,10]}],"planes":[{"y":"-pi/4","within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08},{"y":0,"within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08},{"y":"pi/4","within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08}],"curves":[{"x":"t","y":"-pi/4","z":"sin(t)/sqrt(2)","from":-1,"to":1},{"x":"t","y":"0","z":"sin(t)","from":-1,"to":1},{"x":"t","y":"pi/4","z":"sin(t)/sqrt(2)","from":-1,"to":1}],"texts":[{"at":[-1,"-pi/4",1],"text":"y = −π/4","italic":true,"dx":4,"dy":-6},{"at":[-1,0,1],"text":"y = 0","italic":true,"dx":4,"dy":-6},{"at":[-1,"pi/4",1],"text":"y = π/4","italic":true,"dx":4,"dy":-6}]}
{{< /apfigure >}}

*Vertical traces of the function $f(x,y)$ are sine curves in planes parallel to the $xz$-plane.*

{{< apfigure kind="space" >}}
{"ariaLabel":"The same surface and box, cut by three upright planes x = −π/4, x = 0, and x = π/4. The curve along the middle cut is a straight line; the other two bend, one up and one down.","unit":130,"projection":{"x":[237,0.73],"y":[-21.4,1],"z":[90,0.5]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"*10","step":0.5,"along":"y","label":"x"},{"edge":"10*","step":0.5,"along":"-y","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"sin(u)cos(v)","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[10,10]}],"planes":[{"x":"-pi/4","within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08},{"x":0,"within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08},{"x":"pi/4","within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"opaque":false,"fill":0.08}],"curves":[{"x":"-pi/4","y":"t","z":"-cos(t)/sqrt(2)","from":-1,"to":1},{"x":"0","y":"t","z":"0","from":-1,"to":1},{"x":"pi/4","y":"t","z":"cos(t)/sqrt(2)","from":-1,"to":1}],"texts":[{"at":["-pi/4",-1,1],"text":"x = −π/4","italic":true,"dx":-4,"dy":-4,"anchor":"end"},{"at":[0,-1,1],"text":"x = 0","italic":true,"dx":-4,"dy":-4,"anchor":"end"},{"at":["pi/4",-1,1],"text":"x = π/4","italic":true,"dx":-4,"dy":-4,"anchor":"end"}]}
{{< /apfigure >}}

*Vertical traces of the function $f(x,y)$ are cosine curves in planes parallel to the $yz$-plane.*

{{< fillin
  question="Determine the equation of the vertical trace of the function $g(x,y)=-x^2-y^2+2x+4y-1$ corresponding to $y=3.$ Enter an equation in $x$ and $z.$"
  answer="z=3-(x-1)^{2}"
  answerDisplay="$z=3-(x-1)^2$"
  hint="Set $y=3$ in the equation $z=-x^2-y^2+2x+4y-1$ and complete the square."
>}}

{{< multiplechoice
  question="Describe the graph of the vertical trace of the function $g(x,y)=-x^2-y^2+2x+4y-1$ corresponding to $y=3.$"
  answer="a parabola opening downward in the plane $y=3$"
  hint="The constant given fixes the plane. In that plane, look at the sign of the squared term that is left."
>}}
a parabola opening upward in the plane $y=3$
a parabola opening upward in the plane $x=3$
a parabola opening downward in the plane $y=3$
a parabola opening downward in the plane $x=3$
{{< /multiplechoice >}}

Functions of two variables can produce some striking-looking surfaces. The following figures show two examples.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = x² sin y inside a box. It is flat along the line x = 0 and swings up and down in waves that grow taller as x moves away from 0 in either direction.","unit":22,"projection":{"x":[237,0.75],"y":[-21.4,1],"z":[90,0.075]},"boxes":[{"from":[-6.4,-6.4,-41],"to":[6.4,6.4,41],"hidden":"dashed","ticks":[{"edge":"1*0","step":5,"along":"x","label":"y"},{"edge":"*10","step":5,"along":"y","label":"x"},{"edge":"10*","step":20,"along":"-y","label":"z"}]}],"surfaces":[{"x":"u","y":"v","z":"u^2*sin(v)","u":[-6.28,6.28],"v":[-6.28,6.28],"samples":[16,32],"mesh":[10,12]}]}
{{< /apfigure >}}

*The surface $f(x,y)=x^2\sin y,$ a combination of a power function and a sine function.*

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = sin(eˣ) cos(ln y) inside a box. It is nearly flat where x is negative, and as x increases it folds into waves that crowd closer and closer together.","unit":37,"projection":{"x":[-21.4,1],"y":[56,0.19],"z":[90,1.05]},"boxes":[{"from":[-3,0,-1],"to":[3,22,1],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"along":"-y","label":"x"},{"edge":"1*0","step":10,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"2.6-5.6u^2","y":"v^2","z":"sin(exp(2.6-5.6u^2))cos(2ln(v))","u":[0,1],"v":[0.4,4.69],"samples":[96,16],"mesh":[20,10]}]}
{{< /apfigure >}}

*The surface $f(x,y)=\sin(e^x)\cos(\ln y),$ a combination of trigonometric, exponential, and logarithmic functions.*

## Functions of More Than Two Variables

So far, we have examined only functions of two variables. However, it is useful to take a brief look at functions of more than two variables. Two such examples are

$$
\begin{aligned}&f(x,y,z)=x^2-2xy+y^2+3yz-z^2+4x-2y+3z-6\\[4pt]&\text{(a polynomial in three variables)}\end{aligned}
$$

and

$$
g(x,y,t)=(x^2-4xy+y^2)\sin t-(3x+5y)\cos t.
$$

*Source note:* the source prints $3x$ where the polynomial $f$ has $3z$ here. The polynomial already has the term $4x,$ and $3z$ gives it a linear term in each of its three variables.

In the first function, $(x,y,z)$ represents a point in space, and the function $f$ maps each point in space to a fourth quantity, such as temperature or wind speed. In the second function, $(x,y)$ can represent a point in the plane, and $t$ can represent time. The function might map a point in the plane to a third quantity (for example, pressure) at a given time $t.$ The method for finding the domain of a function of more than two variables is analogous to the method for functions of one or two variables.

### Example: Domains for Functions of Three Variables

Find the domain of each of the following functions:

a. $f(x,y,z)=\tfrac{3x-4y+2z}{\sqrt{9-x^2-y^2-z^2}}$

b. $g(x,y,t)=\tfrac{\sqrt{2t-4}}{x^2-y^2}$

**Solution**

a. For the function $f(x,y,z)=\tfrac{3x-4y+2z}{\sqrt{9-x^2-y^2-z^2}}$ to be defined (and be a real value), two conditions must hold:

1. The denominator cannot be zero.
2. The radicand cannot be negative.

Combining these conditions leads to the inequality

$$
9-x^2-y^2-z^2>0.
$$

Moving the variables to the other side and reversing the inequality gives the domain as

$$
\text{domain}(f)=\{(x,y,z)\in\mathbb{R}^3\mid x^2+y^2+z^2<9\},
$$

which describes a ball of radius $3$ centered at the origin. (*Note*: The surface of the ball is not included in this domain.)

b. For the function $g(x,y,t)=\tfrac{\sqrt{2t-4}}{x^2-y^2}$ to be defined (and be a real value), two conditions must hold:

1. The radicand cannot be negative.
2. The denominator cannot be zero.

Since the radicand cannot be negative, this implies $2t-4\ge0,$ and therefore that $t\ge2.$ Since the denominator cannot be zero, $x^2-y^2\ne0,$ or $x^2\ne y^2,$ which can be rewritten as $y\ne\pm x,$ which are the equations of two lines passing through the origin. Therefore, the domain of $g$ is

$$
\text{domain}(g)=\{(x,y,t)\mid y\ne\pm x,t\ge2\}.
$$

{{< fillin
  question="Find the domain of the function $h(x,y,t)=(3t-6)\sqrt{y-4x^2+4}.$ Enter the inequality that describes the domain."
  answer="y\ge4x^{2}-4"
  answerDisplay="$\{(x,y,t)\in\mathbb{R}^3\mid y\ge4x^2-4\}$"
  hint="Check for values that make radicands negative or denominators equal to zero."
>}}

Functions of two variables have level curves, which are shown as curves in the $xy$-plane. However, when the function has three variables, the curves become surfaces, so we can define level surfaces for functions of three variables.

{{< callout type="info" >}}
**Definition.** Given a function $f(x,y,z)$ and a number $c$ in the range of $f,$ a **level surface of a function of three variables** is defined to be the set of points satisfying the equation $f(x,y,z)=c.$
{{< /callout >}}

### Example: Finding a Level Surface

Find the level surface for the function $f(x,y,z)=4x^2+9y^2-z^2$ corresponding to $c=1.$

**Solution**

The level surface is defined by the equation $4x^2+9y^2-z^2=1.$ This equation describes a hyperboloid of one sheet. It is the second of the following figures, which show the level surfaces for $c=0,$ $c=1,$ $c=2,$ and $c=3.$

*Source note:* the caption in the source calls these the level surfaces of a hyperboloid of one sheet. They are level surfaces of the function $f,$ and the one for $c=0$ is a cone, so each surface has its own caption here.

{{< apfigure kind="space" >}}
{"ariaLabel":"A double cone around the z-axis: two cones, one opening up and one opening down, that touch at the origin. Their cross-sections are ellipses.","unit":38,"projection":{"x":[217,0.736],"y":[-21.7,0.87],"z":[90,0.733]},"axes":{"x":[0,4.2],"y":[0,4.2],"z":[-3,4.5]},"quadrics":[{"kind":"cone","a":"1/2","b":"1/3","c":1,"from":-3,"to":3,"mesh":[24,10]}]}
{{< /apfigure >}}

*The level surface for $c=0,$ an elliptic cone.*

{{< apfigure kind="space" >}}
{"ariaLabel":"One connected surface around the z-axis, open at the top and the bottom, with a narrow waist in the xy-plane.","unit":38,"projection":{"x":[217,0.736],"y":[-21.7,0.87],"z":[90,0.733]},"axes":{"x":[0,4.2],"y":[0,4.2],"z":[-3,4.5]},"quadrics":[{"kind":"hyperboloid-1","a":"sqrt(1)/2","b":"sqrt(1)/3","c":"sqrt(1)","from":-3,"to":3,"mesh":[24,10]}]}
{{< /apfigure >}}

*The level surface for $c=1,$ a hyperboloid of one sheet.*

{{< apfigure kind="space" >}}
{"ariaLabel":"One connected surface around the z-axis, open at the top and the bottom, with a waist in the xy-plane wider than the one before.","unit":38,"projection":{"x":[217,0.736],"y":[-21.7,0.87],"z":[90,0.733]},"axes":{"x":[0,4.2],"y":[0,4.2],"z":[-3,4.5]},"quadrics":[{"kind":"hyperboloid-1","a":"sqrt(2)/2","b":"sqrt(2)/3","c":"sqrt(2)","from":-3,"to":3,"mesh":[24,10]}]}
{{< /apfigure >}}

*The level surface for $c=2,$ a hyperboloid of one sheet.*

{{< apfigure kind="space" >}}
{"ariaLabel":"One connected surface around the z-axis, open at the top and the bottom, with the widest waist of the four.","unit":38,"projection":{"x":[217,0.736],"y":[-21.7,0.87],"z":[90,0.733]},"axes":{"x":[0,4.2],"y":[0,4.2],"z":[-3,4.5]},"quadrics":[{"kind":"hyperboloid-1","a":"sqrt(3)/2","b":"sqrt(3)/3","c":"sqrt(3)","from":-3,"to":3,"mesh":[24,10]}]}
{{< /apfigure >}}

*The level surface for $c=3,$ a hyperboloid of one sheet.*

{{< fillin
  question="Find an equation of the level surface of the function $g(x,y,z)=x^2+y^2+z^2-2x+4y-6z$ corresponding to $c=2,$ and describe the surface, if possible. Enter the equation in standard form."
  answer="(x-1)^{2}+(y+2)^{2}+(z-3)^{2}=16"
  answerForm="circle-standard-form"
  answerDisplay="$(x-1)^2+(y+2)^2+(z-3)^2=16,$ a sphere of radius $4$ centered at the point $(1,-2,3)$"
  hint="Set $g(x,y,z)=c$ and complete the square."
>}}

## Key concepts

- The graph of a function of two variables is a surface in $\mathbb{R}^3$ and can be studied using level curves and vertical traces.
- A set of level curves is called a contour map.

## Key equations

| Name | Equation |
| :--- | :--- |
| **Vertical trace** | $f(a,y)=z$ for $x=a$ or $f(x,b)=z$ for $y=b$ |
| **Level surface of a function of three variables** | $f(x,y,z)=c$ |

## Key terms

- **contour map** — a plot of the various level curves of a given function $f(x,y)$
- **function of two variables** — a function $z=f(x,y)$ that maps each ordered pair $(x,y)$ in a subset $D$ of $\mathbb{R}^2$ to a unique real number $z$
- **graph of a function of two variables** — a set of ordered triples $(x,y,z)$ that satisfies the equation $z=f(x,y)$ plotted in three-dimensional Cartesian space
- **level curve of a function of two variables** — the set of points satisfying the equation $f(x,y)=c$ for some real number $c$ in the range of $f$
- **level surface of a function of three variables** — the set of points satisfying the equation $f(x,y,z)=c$ for some real number $c$ in the range of $f$
- **surface** — the graph of a function of two variables, $z=f(x,y)$
- **vertical trace** — the set of ordered triples $(c,y,z)$ that solves the equation $f(c,y)=z$ for a given constant $x=c$ or the set of ordered triples $(x,d,z)$ that solves the equation $f(x,d)=z$ for a given constant $y=d$

## Practice

### Recognize a function of two variables and identify its domain and range

{{< fillin
  question="A thin plate made of iron is located in the $xy$-plane. The temperature $T$ in degrees Celsius at a point $P(x,y)$ is inversely proportional to the square of its distance from the origin. Express $T$ as a function of $x$ and $y,$ with $k$ as the constant of proportionality."
  answer="\frac{k}{x^{2}+y^{2}}"
  answerDisplay="$T(x,y)=\tfrac{k}{x^2+y^2}$"
  hint="Write the distance from the origin to $(x,y)$ first, and then its square."
>}}

For the following exercises, evaluate each function at the indicated values.

{{< fillin
  question="$W(x,y)=4x^2+y^2.$ Find $W(2,-1).$"
  answer="17"
  answerForm="decimal"
  hint="The first number in the ordered pair replaces $x,$ and the second replaces $y.$"
>}}

{{< fillin
  question="$W(x,y)=4x^2+y^2.$ Find $W(-3,6).$"
  answer="72"
  answerForm="decimal"
  hint="Square each number, with its sign, before you multiply by the coefficient."
>}}

{{< fillin
  question="The volume of a right circular cylinder is calculated by a function of two variables, $V(x,y)=\pi x^2y,$ where $x$ is the radius of the right circular cylinder and $y$ represents the height of the cylinder. Evaluate $V(2,5).$ Enter the exact value."
  answer="20\pi"
  answerForm="single-term"
  answerDisplay="$20\pi$"
  hint="Substitute the radius for $x$ and the height for $y,$ and keep $\pi$ as a symbol."
>}}

{{< multiplechoice
  question="The volume of a right circular cylinder is $V(x,y)=\pi x^2y,$ where $x$ is the radius of the right circular cylinder and $y$ represents the height of the cylinder. What does the value $V(2,5)$ mean?"
  answer="the volume of the cylinder when its radius is $2$ and its height is $5$"
  hint="Match each number in the ordered pair with the quantity its variable stands for, and recall what the function calculates."
>}}
the volume of the cylinder when its radius is $5$ and its height is $2$
the volume of the cylinder when its radius is $2$ and its height is $5$
the surface area of the cylinder when its radius is $5$ and its height is $2$
the surface area of the cylinder when its radius is $2$ and its height is $5$
{{< /multiplechoice >}}

For the following exercises, find the domain of the function.

{{< multiplechoice
  question="$V(x,y)=4x^2+y^2$"
  answer="all points in the $xy$-plane"
  hint="Ask which ordered pairs, if any, make the formula undefined."
>}}
all points in the $xy$-plane except the origin
all points in the $xy$-plane with $x\ge0$ and $y\ge0$
all points in the $xy$-plane on or outside the ellipse $4x^2+y^2=1$
all points in the $xy$-plane
{{< /multiplechoice >}}

{{< fillin
  question="$f(x,y)=4\ln(y^2-x).$ Enter the inequality that describes the domain."
  answer="x<y^{2}"
  answerDisplay="$x<y^2$"
  hint="A logarithm is defined only when its argument is positive."
>}}

{{< fillin
  question="$z=\sqrt{100-4x^2-25y^2}.$ Enter the inequality that describes the domain."
  answer="\frac{x^{2}}{25}+\frac{y^{2}}{4}\le1"
  answerForm="decimal"
  answerDisplay="$\tfrac{x^2}{25}+\tfrac{y^2}{4}\le1$"
  hint="Decide which values the radicand may take, and whether zero is one of them."
>}}

Find the range of the functions.

{{< fillin
  question="$g(x,y)=\sqrt{16-4x^2-y^2}.$ Enter the range in interval notation."
  answer="[0,4]"
  answerForm="decimal"
  answerDisplay="$[0,4]$"
  hint="Find the least and the greatest value that the radicand takes on the domain."
>}}

{{< fillin
  question="$z=y^2-x^2.$ Enter the range in interval notation."
  answer="(-\infty,\infty)"
  answerDisplay="$(-\infty,\infty),$ the set $\mathbb{R}$"
  hint="Look at the values along the $x$-axis, where $y=0,$ and then along the $y$-axis, where $x=0.$"
>}}

### Sketch a graph of a function of two variables

{{< multiplechoice
  question="Which graph is the graph of $z=x^2y?$"
  mode="graph"
  answerIndex="2"
  hint="Hold $y$ at $-1$ and then at $1,$ and find the curve that the surface makes on each of those two sides of the box."
>}}
{"kind":"space","ariaLabel":"A sheet in a box: its edge at x = −1 is an arch opening down, its edge at x = 1 is an arch opening up, and it is level along the line x = 0.","unit":105,"projection":{"x":[-21.4,1],"y":[56,0.75],"z":[90,0.75]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.5,"along":"-y","label":"x"},{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"u v^2","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[12,12]}]}
===OPT===
{"kind":"space","ariaLabel":"A sheet in a box: its edge at y = −1 is an arch opening up, its edge at y = 1 is an arch opening down, and it is level along the line y = 0.","unit":105,"projection":{"x":[-21.4,1],"y":[56,0.75],"z":[90,0.75]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.5,"along":"-y","label":"x"},{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"-u^2*v","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[12,12]}]}
===OPT===
{"kind":"space","ariaLabel":"A sheet in a box: its edge at y = −1 is an arch opening down, its edge at y = 1 is an arch opening up, and it is level along the line y = 0.","unit":105,"projection":{"x":[-21.4,1],"y":[56,0.75],"z":[90,0.75]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.5,"along":"-y","label":"x"},{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^2*v","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[12,12]}]}
===OPT===
{"kind":"space","ariaLabel":"A sheet in a box: it is level along the lines x = 0 and y = 0 and rises to the same height at all four corners.","unit":105,"projection":{"x":[-21.4,1],"y":[56,0.75],"z":[90,0.75]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.5,"along":"-y","label":"x"},{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z","from":-0.5,"to":0.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^2*v^2","u":[-1,1],"v":[-1,1],"samples":[32,32],"mesh":[12,12]}]}
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the level curves of $f(x,y)=2-\sqrt{x^2+y^2}.$ Which graph is the graph of the function?"
  mode="graph"
  answerIndex="1"
  hint="Find the value of the function at the origin, and then see how that value changes at an even pace, or not, as the level curves grow."
>}}
{"kind":"space","ariaLabel":"A rounded dome in a box, opening down from its top point on the z-axis at z = 2.","unit":40,"projection":{"x":[209,0.8],"y":[-17,0.95],"z":[90,0.6]},"axes":{"z":{"from":-5,"to":5,"tickStep":2,"arrows":false,"label":false}},"boxes":[{"from":[-3,-3,-5],"to":[3,3,5],"hidden":"dashed","ticks":[{"edge":"*10","step":1,"along":"y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"10*","step":2,"along":"-y","label":"z","from":-4,"to":4}]}],"surfaces":[{"x":"u cos(v)","y":"u sin(v)","z":"2-u^2","u":[0,2.6],"v":[0,"2pi"],"samples":[16,64],"mesh":[7,24]}]}
===OPT===
{"kind":"space","ariaLabel":"A cone in a box, opening down from its tip on the z-axis at z = 2.","unit":40,"projection":{"x":[209,0.8],"y":[-17,0.95],"z":[90,0.6]},"axes":{"z":{"from":-5,"to":5,"tickStep":2,"arrows":false,"label":false}},"boxes":[{"from":[-3,-3,-5],"to":[3,3,5],"hidden":"dashed","ticks":[{"edge":"*10","step":1,"along":"y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"10*","step":2,"along":"-y","label":"z","from":-4,"to":4}]}],"surfaces":[{"x":"u cos(v)","y":"u sin(v)","z":"2-u","u":[0,2.6],"v":[0,"2pi"],"samples":[16,64],"mesh":[7,24]}]}
===OPT===
{"kind":"space","ariaLabel":"A cone in a box, opening up from its tip on the z-axis at z = 2.","unit":40,"projection":{"x":[209,0.8],"y":[-17,0.95],"z":[90,0.6]},"axes":{"z":{"from":-5,"to":5,"tickStep":2,"arrows":false,"label":false}},"boxes":[{"from":[-3,-3,-5],"to":[3,3,5],"hidden":"dashed","ticks":[{"edge":"*10","step":1,"along":"y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"10*","step":2,"along":"-y","label":"z","from":-4,"to":4}]}],"surfaces":[{"x":"u cos(v)","y":"u sin(v)","z":"2+u","u":[0,2.6],"v":[0,"2pi"],"samples":[16,64],"mesh":[7,24]}]}
===OPT===
{"kind":"space","ariaLabel":"A cone in a box, opening down from its tip on the z-axis at z = −2.","unit":40,"projection":{"x":[209,0.8],"y":[-17,0.95],"z":[90,0.6]},"axes":{"z":{"from":-5,"to":5,"tickStep":2,"arrows":false,"label":false}},"boxes":[{"from":[-3,-3,-5],"to":[3,3,5],"hidden":"dashed","ticks":[{"edge":"*10","step":1,"along":"y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"10*","step":2,"along":"-y","label":"z","from":-4,"to":4}]}],"surfaces":[{"x":"u cos(v)","y":"u sin(v)","z":"-2-u","u":[0,2.6],"v":[0,"2pi"],"samples":[16,64],"mesh":[7,24]}]}
{{< /multiplechoice >}}

### Sketch several traces or level curves of a function of two variables

{{< multiplechoice
  question="Describe the contour lines for several values of $c$ for $z=x^2+y^2-2x-2y.$ Which kind of curve are the contour lines?"
  answer="circle"
  hint="Set the function equal to $c,$ complete the square in each variable, and compare the coefficients of the squared terms."
>}}
line
circle
ellipse
parabola
hyperbola
{{< /multiplechoice >}}

For the following exercises, find the level curves of each function at the indicated value of $c$ to visualize the given function.

{{< multiplechoice
  question="$z(x,y)=y^2-x^2,$ $c=4.$ Which kind of curve is the level curve?"
  answer="hyperbola"
  hint="Set the function equal to $c,$ and compare the signs of the two squared terms."
>}}
line
circle
ellipse
parabola
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="$h(x,y)=2x-y;$ $c=0,-2,2.$ Enter the equations of the level curves, each solved for $y,$ separated by commas."
  answer="y=2x,y=2x+2,y=2x-2"
  answerForm="solved:y"
  answerMode="unordered"
  answerDisplay="$y=2x,$ $y=2x+2,$ $y=2x-2$"
  hint="Set the function equal to each value of $c$ in turn, and watch the sign when you move $y$ to the other side."
>}}

{{< fillin
  question="$g(x,y)=e^{xy};$ $c=\tfrac{1}{2},3.$ Enter the equations of the level curves, each solved for $y,$ separated by commas."
  answer="y=-\frac{\ln2}{x},y=\frac{\ln3}{x}"
  answerForm="solved:y"
  answerMode="unordered"
  answerDisplay="$y=-\tfrac{\ln2}{x},$ $y=\tfrac{\ln3}{x}$"
  hint="Set the function equal to each value of $c,$ and take the natural logarithm of both sides."
>}}

{{< fillin
  question="$g(x,y)=\ln\left(\tfrac{y}{x^2}\right);$ $c=-2,0,2.$ Enter the equations of the level curves, each solved for $y,$ separated by commas."
  answer="y=e^{-2}x^{2},y=x^{2},y=e^{2}x^{2}"
  answerForm="solved:y"
  answerMode="unordered"
  answerDisplay="$y=e^{-2}x^2,$ $y=x^2,$ $y=e^2x^2,$ each with $x\ne0$"
  hint="Set the function equal to each value of $c,$ and undo the logarithm with an exponential."
>}}

{{< fillin
  question="$f(x,y)=\tfrac{y+2}{x^2},$ $c=$ any constant. Enter the equation of the level curve, solved for $y,$ in terms of $c.$"
  answer="y=cx^{2}-2"
  answerForm="solved:y"
  answerDisplay="$y=cx^2-2,$ with $x\ne0$"
  hint="Set the function equal to $c,$ and clear the fraction before you isolate $y.$"
>}}

Find the vertical trace of the function at the indicated value of $x,$ and plot the trace.

{{< fillin
  question="$f(x,y)=3x+y^3,$ $x=1.$ Enter an equation in $y$ and $z.$"
  answer="z=3+y^{3}"
  answerDisplay="$z=3+y^3$"
  hint="Write $z$ for the value of the function, and replace the variable that is held constant."
>}}

For the following exercises, find an equation of the level curve that contains the point $P.$

{{< fillin
  question="$f(x,y)=1-4x^2-y^2,$ $P(0,1).$ Enter the equation in the form $f(x,y)=c.$"
  answer="4x^{2}+y^{2}=1"
  answerDisplay="$1-4x^2-y^2=0,$ or $4x^2+y^2=1$"
  hint="The value of the function at $P$ is the value of $c.$"
>}}

{{< fillin
  question="$g(x,y)=e^{xy}(x^2+y^2),$ $P(1,0).$ Enter the equation in the form $g(x,y)=c.$"
  answer="e^{xy}(x^{2}+y^{2})=1"
  answerDisplay="$e^{xy}(x^2+y^2)=1$"
  hint="Evaluate the function at $P$ to find which level curve passes through it."
>}}

The temperature in degrees Celsius at a point $(x,y)$ of a thin iron plate is $T(x,y)=\tfrac{k}{x^2+y^2},$ where $k$ is a positive constant.

{{< fillin
  question="Find the level curve for $T=40^\circ\text{C},$ and describe what it represents. Enter an equation in $x,$ $y,$ and $k.$"
  answer="x^{2}+y^{2}=\frac{k}{40}"
  answerDisplay="$x^2+y^2=\tfrac{k}{40}$"
  hint="Set the temperature function equal to the given temperature."
>}}

{{< fillin
  question="Find the level curve for $T=100^\circ\text{C},$ and describe what it represents. Enter an equation in $x,$ $y,$ and $k.$"
  answer="x^{2}+y^{2}=\frac{k}{100}"
  answerDisplay="$x^2+y^2=\tfrac{k}{100}$"
  hint="Every point of the curve has the same temperature, so the function is equal to that number along it."
>}}

### Recognize a function of three or more variables and identify its level surfaces

Find the domain of the following functions.

{{< fillin
  question="$f(x,y,z)=\tfrac{1}{\sqrt{36-4x^2-9y^2-z^2}}.$ Enter the inequality that describes the domain."
  answer="\frac{x^{2}}{9}+\frac{y^{2}}{4}+\frac{z^{2}}{36}<1"
  answerForm="decimal"
  answerDisplay="$\tfrac{x^2}{9}+\tfrac{y^2}{4}+\tfrac{z^2}{36}<1$"
  hint="The radical is in a denominator, so two conditions hold at once."
>}}

{{< multiplechoice
  question="$f(x,y,z)=\sqrt[3]{16-x^2-y^2-z^2}$"
  answer="all points in $xyz$-space"
  hint="Ask which real numbers have a real cube root."
>}}
all points in $xyz$-space
all points inside the sphere $x^2+y^2+z^2=16$
all points on or inside the sphere $x^2+y^2+z^2=16$
all points in $xyz$-space except those on the sphere $x^2+y^2+z^2=16$
{{< /multiplechoice >}}

Find the level surface for the functions of three variables and describe it.

{{< multiplechoice
  question="$w(x,y,z)=x^2+y^2+z^2,$ $c=9.$ Describe the level surface."
  answer="a sphere of radius $3$"
  hint="Compare the equation of the level surface with the standard equations of the surfaces in space, and see how the radius enters it."
>}}
a sphere of radius $9$
a circular cylinder of radius $9$
a sphere of radius $3$
a circular cylinder of radius $3$
{{< /multiplechoice >}}

{{< multiplechoice
  question="$w(x,y,z)=x^2+y^2-z^2,$ $c=4.$ Name the level surface."
  answer="hyperboloid of one sheet"
  hint="Set the function equal to $c,$ and count the squared terms with a negative sign when the constant on the other side is positive."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.1: Functions of Several Variables](https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source’s figures are recreated as apfigure specs, drawn in one color with flat tints and in parallel projection; each lettered or labeled panel is a figure of its own with its own part of the caption, and the sentences that introduce those figures are reworded to match. The unnumbered minor ticks on the edges of the box frames are left out. The paraboloid of the profit function is drawn from its vertex down to the $xy$-plane, where the source’s art shows a slanted piece of it, and a sentence on its domain is added to the caption. In the source’s art of the surfaces $z=\sin x\cos y$ and $z=x^2\sin y$ the letters $x$ and $y$ on the axes are interchanged; both surfaces are drawn here from their formulas. The $x$-axis of the surface $z=\sin(e^x)\cos(\ln y)$ is numbered at every unit from $-3$ to $3,$ where the source’s art sets the numbers $-2,$ $0,$ and $5$ at equal distances. The topographical map and the photograph of Devil’s Tower are omitted, with the reference to them. Cross-references to numbered figures, examples, equations, and chapters are reworded to point in place. The missing $f$ in the sentence that defines a surface is restored, slips of punctuation and capitals are corrected, “laying flat” is “lying flat,” and the definition of the range is reworded. Each of these is corrected with a source note: the range in the example on nuts and bolts, the domain and range in the example on the contour map, the names of the coordinate planes in the example on vertical traces, one term of the polynomial in three variables, and the caption of the four level surfaces, which is replaced by one caption for each surface. The checkpoints are interactive: the domain and the range are asked separately, as are the equation and the description of the vertical trace; the graph of the level curve and the description of the level surface are not asked. Selected end-of-section exercises were adapted into interactive practice, with instructions on the form of the answer added. The hints in the practice are added, as is the second hint of the first checkpoint and of the one on the vertical trace. The meaning of the volume, the domains that hold every point, the kinds of curves and surfaces, and two of the graphs are asked as choices, the graph of $z=x^2y$ without technology. The constant of proportionality is named $k$ in the exercise on the thin plate, whose temperature function is given in the instruction to the later exercise on its level curves; the radii of those curves and what they represent are not asked. In the exercise on the vertical trace the plot is not asked, and in the one on the level surface of $x^2+y^2+z^2$ only the description is asked, not the equation.</small>
