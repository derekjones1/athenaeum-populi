---
title: Vectors in Three Dimensions
description: >-
  The three-dimensional coordinate system and the right-hand rule, the
  distance formula in space, equations of simple planes and spheres, and
  vector operations in space — adapted from OpenStax Calculus Volume 3,
  Section 2.2.
source_section: "2.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe three-dimensional space mathematically.
- Locate points in space using coordinates.
- Write the distance formula in three dimensions.
- Write the equations for simple planes and spheres.
- Perform vector operations in $\mathbb{R}^3.$
{{< /callout >}}

Vectors are useful tools for solving two-dimensional problems. Life, however, happens in three dimensions. To expand the use of vectors to more realistic applications, it is necessary to create a framework for describing three-dimensional space. For example, although a two-dimensional map is a useful tool for navigating from one place to another, in some cases the topography of the land is important. Does your planned route go through the mountains? Do you have to cross a river? To appreciate fully the impact of these geographic features, you must use three dimensions. This section presents a natural extension of the two-dimensional Cartesian coordinate plane into three dimensions.

## Three-Dimensional Coordinate Systems

As we have learned, the two-dimensional rectangular coordinate system contains two perpendicular axes: the horizontal $x$-axis and the vertical $y$-axis. We can add a third dimension, the $z$-axis, which is perpendicular to both the $x$-axis and the $y$-axis. We call this system the three-dimensional rectangular coordinate system. It represents the three dimensions we encounter in real life.

{{< callout type="info" >}}
**Definition.** The **three-dimensional rectangular coordinate system** consists of three perpendicular axes: the $x$-axis, the $y$-axis, the $z$-axis, and an origin at the point of intersection ($0$) of the axes. Because each axis is a number line representing all real numbers in $\mathbb{R},$ the three-dimensional system is often denoted by $\mathbb{R}^3.$
{{< /callout >}}

In panel (a) below, the positive $z$-axis is shown above the plane containing the $x$- and $y$-axes. The positive $x$-axis appears to the left and the positive $y$-axis is to the right. A natural question to ask is: How was this arrangement determined? The system displayed follows the **right-hand rule**. If we take our right hand and align the fingers with the positive $x$-axis, then curl the fingers so they point in the direction of the positive $y$-axis, our thumb points in the direction of the positive $z$-axis. In this text, we always work with coordinate systems set up in accordance with the right-hand rule. Some systems do follow a left-hand rule, but the right-hand rule is considered the standard representation.

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): three number-line axes that meet at right angles at 0, the z-axis pointing up, the y-axis pointing right, and the x-axis pointing toward the viewer at the lower left. Each is numbered from 1 to 4 on its positive half, and each negative half is dashed.","unit":37,"projection":{"x":[225,1],"y":[0,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.6,"tickStep":1,"tickFrom":1,"tickTo":4,"tickLabels":true,"tickLabelOffset":[-12,-8],"dashed":[[-4.5,0]]},"y":{"from":-4.6,"to":4.6,"tickStep":1,"tickFrom":1,"tickTo":4,"tickLabels":true,"dashed":[[-4.6,0]]},"z":{"from":-4.6,"to":4.6,"tickStep":1,"tickFrom":1,"tickTo":4,"tickLabels":true,"dashed":[[-4.6,0]]}},"texts":[{"at":[0,0,0],"text":"0","dx":-10,"dy":-8,"fontSize":11},{"at":[0,0,4.6],"text":"(a)","dx":0,"dy":-30,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the three axes with the right-hand rule marked on them. An arrow labeled fingers curls around the z-axis from the positive x-axis to the positive y-axis, and the label thumb stands beside the upward, positive z-axis.","unit":27,"projection":{"x":[221,1],"y":[-16,1],"z":[90,1]},"axes":{"x":{"from":-4.3,"to":5.1},"y":{"from":-5.7,"to":5.8},"z":{"from":-4.9,"to":6.5}},"angles":[{"from":[1,0,0],"to":[0,1,0],"r":2.6,"label":"fingers","italic":false,"arrows":"end","labelOffset":[6,16]}],"texts":[{"at":[0,0,4.4],"text":"thumb","dx":10,"dy":4},{"at":[0,0,6.5],"text":"(b)","dx":0,"dy":-30,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) We can extend the two-dimensional rectangular coordinate system by adding a third axis, the $z$-axis, that is perpendicular to both the $x$-axis and the $y$-axis. (b) The right-hand rule is used to determine the placement of the coordinate axes in the standard three-dimensional coordinate system.*

*Source note:* the source’s caption says “in the standard Cartesian plane.” A plane has two axes; the rule places the three axes of space, as the figure shows.

In two dimensions, we describe a point in the plane with the coordinates $(x,y).$ Each coordinate describes how the point aligns with the corresponding axis. In three dimensions, a new coordinate, $z,$ is appended to indicate alignment with the $z$-axis: $(x,y,z).$ A point in space is identified by all three coordinates, as in the figure below. To plot the point $(x,y,z),$ go $x$ units along the $x$-axis, then $y$ units in the direction of the $y$-axis, then $z$ units in the direction of the $z$-axis.

{{< apfigure kind="space" >}}
{"ariaLabel":"The first octant with a dashed box from the origin to the point (x, y, z); its edges along the axes are x units, y units, and z units long.","unit":30,"projection":{"x":[223.2,0.73],"y":[0,0.96],"z":[90,1.05]},"axes":{"x":[0,3.7],"y":[0,7],"z":[0,4.1]},"boxes":[{"from":[0,0,0],"to":[2,4,2],"dashed":true,"omit":["*00","0*0","00*"]}],"segments":[{"from":[0,0,0],"to":[2,0,0],"width":"heavy"},{"from":[0,0,0],"to":[0,4,0],"width":"heavy"},{"from":[0,0,0],"to":[0,0,2],"width":"heavy"},{"from":[2,0,-0.55],"to":[2,4,-0.55],"width":"thin","arrows":true,"label":"\\mathit{y} units","labelOffset":[0,17]},{"from":[2,0,-0.25],"to":[2,0,-0.85],"width":"thin"},{"from":[2,4,-0.25],"to":[2,4,-0.85],"width":"thin"},{"from":[0,4.45,-0.4],"to":[2,4.45,-0.4],"width":"thin","arrows":true,"label":"\\mathit{x} units","labelOffset":[9,10]},{"from":[0,4.3,-0.26],"to":[0,4.6,-0.54],"width":"thin"},{"from":[2,4.3,-0.26],"to":[2,4.6,-0.54],"width":"thin"},{"from":[0,4.6,0],"to":[0,4.6,2],"width":"thin","arrows":true,"label":"\\mathit{z} units","labelOffset":[9,5]},{"from":[0,4.35,2],"to":[0,4.85,2],"width":"thin"}],"points":[{"at":[2,4,2],"label":"(x, y, z)","italic":true,"labelOffset":[-8,-12],"labelAnchor":"end"}]}
{{< /apfigure >}}

*To plot the point $(x,y,z)$ go $x$ units along the $x$-axis, then $y$ units in the direction of the $y$-axis, then $z$ units in the direction of the $z$-axis.*

### Example: Locating Points in Space

Sketch the point $(1,-2,3)$ in three-dimensional space.

**Solution**

To sketch a point, start by sketching three sides of a rectangular prism along the coordinate axes: one unit in the positive $x$ direction, $2$ units in the negative $y$ direction, and $3$ units in the positive $z$ direction. Complete the prism to plot the point, as shown below.

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes with a tick at every unit and a dashed box with one corner at the origin: 1 unit along the positive x-axis, 2 units along the negative y-axis, and 3 units up the z-axis. The corner opposite the origin is the point (1, −2, 3).","unit":29,"projection":{"x":[203.5,1],"y":[-21.6,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.5,"tickStep":1},"y":{"from":-4.5,"to":4.5,"tickStep":1},"z":{"from":-5.6,"to":5.7,"tickStep":1}},"boxes":[{"from":[0,-2,0],"to":[1,0,3],"dashed":true}],"points":[{"at":[1,-2,3],"label":"(1, −2, 3)","labelOffset":[-8,-8],"labelAnchor":"end"}]}
{{< /apfigure >}}

*Sketching the point $(1,-2,3).$*

{{< multiplechoice
  question="Sketch the point $(-2,3,-1)$ in three-dimensional space. Which graph shows the point?"
  mode="graph"
  answerIndex="2"
  hint="Start by sketching the coordinate axes. Then sketch a rectangular prism to help find the point in space."
>}}
{"ariaLabel":"Axes with a tick at every unit and a dashed box with one corner at the origin: 2 units along the positive x-axis, 3 units along the positive y-axis, and 1 unit along the negative z-axis. A dot marks the corner opposite the origin.","kind":"space","unit":29,"projection":{"x":[203.5,1],"y":[-21.6,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.5,"tickStep":1},"y":{"from":-4.5,"to":4.5,"tickStep":1},"z":{"from":-5.6,"to":5.7,"tickStep":1}},"boxes":[{"from":[0,0,-1],"to":[2,3,0],"dashed":true}],"points":[{"at":[2,3,-1]}]}
===OPT===
{"ariaLabel":"Axes with a tick at every unit and a dashed box with one corner at the origin: 2 units along the negative x-axis, 3 units along the positive y-axis, and 1 unit along the positive z-axis. A dot marks the corner opposite the origin.","kind":"space","unit":29,"projection":{"x":[203.5,1],"y":[-21.6,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.5,"tickStep":1},"y":{"from":-4.5,"to":4.5,"tickStep":1},"z":{"from":-5.6,"to":5.7,"tickStep":1}},"boxes":[{"from":[-2,0,0],"to":[0,3,1],"dashed":true}],"points":[{"at":[-2,3,1]}]}
===OPT===
{"ariaLabel":"Axes with a tick at every unit and a dashed box with one corner at the origin: 2 units along the negative x-axis, 3 units along the positive y-axis, and 1 unit along the negative z-axis. A dot marks the corner opposite the origin.","kind":"space","unit":29,"projection":{"x":[203.5,1],"y":[-21.6,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.5,"tickStep":1},"y":{"from":-4.5,"to":4.5,"tickStep":1},"z":{"from":-5.6,"to":5.7,"tickStep":1}},"boxes":[{"from":[-2,0,-1],"to":[0,3,0],"dashed":true}],"points":[{"at":[-2,3,-1]}]}
===OPT===
{"ariaLabel":"Axes with a tick at every unit and a dashed box with one corner at the origin: 2 units along the positive x-axis, 3 units along the positive y-axis, and 1 unit along the positive z-axis. A dot marks the corner opposite the origin.","kind":"space","unit":29,"projection":{"x":[203.5,1],"y":[-21.6,1],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.5,"tickStep":1},"y":{"from":-4.5,"to":4.5,"tickStep":1},"z":{"from":-5.6,"to":5.7,"tickStep":1}},"boxes":[{"from":[0,0,0],"to":[2,3,1],"dashed":true}],"points":[{"at":[2,3,1]}]}
{{< /multiplechoice >}}

In two-dimensional space, the coordinate plane is defined by a pair of perpendicular axes. These axes allow us to name any location within the plane. In three dimensions, we define **coordinate planes** by the coordinate axes, just as in two dimensions. There are three axes now, so there are three intersecting pairs of axes. Each pair of axes forms a coordinate plane: the $xy$-plane, the $xz$-plane, and the $yz$-plane, shown in the figure below. We define the $xy$-plane formally as the following set: $\{(x,y,0):x,y\in\mathbb{R}\}.$ Similarly, the $xz$-plane and the $yz$-plane are defined as $\{(x,0,z):x,z\in\mathbb{R}\}$ and $\{(0,y,z):y,z\in\mathbb{R}\},$ respectively.

To visualize this, imagine you’re building a house and are standing in a room with only two of the four walls finished. (Assume the two finished walls are adjacent to each other.) If you stand with your back to the corner where the two finished walls meet, facing out into the room, the floor is the $xy$-plane, the wall to your right is the $xz$-plane, and the wall to your left is the $yz$-plane.

{{< apfigure kind="space" >}}
{"ariaLabel":"Three planes that cross at right angles at the origin, each drawn as a shaded sheet with its name on it: the horizontal xy-plane, which holds the x- and y-axes, the xz-plane, which holds the x- and z-axes, and the yz-plane, which holds the y- and z-axes.","unit":44,"projection":{"x":[225,0.81],"y":[-14,1],"z":[90,0.9]},"axes":{"x":{"from":-5.9,"to":5.1},"y":{"from":-3.3,"to":4.9},"z":{"from":-4,"to":4.9}},"planes":[{"z":0,"within":{"x":[-1.2,4],"y":[-1.2,4],"z":[-1.4,4]},"fill":0.1},{"y":0,"within":{"x":[-1.2,4],"y":[-1.2,4],"z":[-1.4,4]},"fill":0.26},{"x":0,"within":{"x":[-1.2,4],"y":[-1.2,4],"z":[-1.4,4]},"fill":0.17}],"texts":[{"at":[2,0,2],"text":"xz","italic":true,"anchor":"middle","dx":0,"dy":-4},{"at":[2,0,2],"text":"plane","anchor":"middle","dx":0,"dy":13},{"at":[0,2,2],"text":"yz","italic":true,"anchor":"middle","dx":6,"dy":-4},{"at":[0,2,2],"text":"plane","anchor":"middle","dx":6,"dy":13},{"at":[2.2,2.2,0],"text":"xy","italic":true,"anchor":"middle","dx":0,"dy":-4},{"at":[2.2,2.2,0],"text":"plane","anchor":"middle","dx":0,"dy":13}]}
{{< /apfigure >}}

*The plane containing the $x$- and $y$-axes is called the $xy$-plane. The plane containing the $x$- and $z$-axes is called the $xz$-plane, and the $y$- and $z$-axes define the $yz$-plane.*

In two dimensions, the coordinate axes partition the plane into four quadrants. Similarly, the coordinate planes divide space between them into eight regions about the origin, called **octants**. The octants fill $\mathbb{R}^3$ in the same way that quadrants fill $\mathbb{R}^2,$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The three coordinate planes cross at the origin and divide space into eight octants. The octant in front, with all three axes positive, is marked I and (+, +, +). The signs of x, y, and z are written in six of the others: (−, +, +), (−, −, +), and (+, −, +) above the xy-plane, and (+, +, −), (−, +, −), and (+, −, −) below it.","unit":40,"projection":{"x":[200.4,0.8],"y":[-8.5,0.95],"z":[90,1.3]},"axes":{"x":{"from":-4.1,"to":4.3},"y":{"from":-3.9,"to":3.9},"z":{"from":-3.6,"to":3.6}},"planes":[{"z":0,"within":{"x":[-3,3],"y":[-3,3],"z":[-3,3]},"fill":0.1},{"y":0,"within":{"x":[-3,3],"y":[-3,3],"z":[-3,3]},"fill":0.26},{"x":0,"within":{"x":[-3,3],"y":[-3,3],"z":[-3,3]},"fill":0.17}],"texts":[{"at":[0,0,0],"text":"I","dx":48,"dy":-84,"anchor":"middle","bold":true},{"at":[0,0,0],"text":"(+, +, +)","dx":48,"dy":-64,"anchor":"middle"},{"at":[0,0,0],"text":"(−, −, +)","dx":0,"dy":-222,"anchor":"middle"},{"at":[0,0,0],"text":"(+, −, +)","dx":-118,"dy":-92,"anchor":"end"},{"at":[0,0,0],"text":"(−, +, +)","dx":122,"dy":-92,"anchor":"start"},{"at":[0,0,0],"text":"(+, −, −)","dx":-118,"dy":110,"anchor":"end"},{"at":[0,0,0],"text":"(+, +, −)","dx":48,"dy":118,"anchor":"middle"},{"at":[0,0,0],"text":"(−, +, −)","dx":122,"dy":84,"anchor":"start"}]}
{{< /apfigure >}}

*Points that lie in octants have three nonzero coordinates.*

Most work in three-dimensional space is a comfortable extension of the corresponding concepts in two dimensions. In this section, we use our knowledge of circles to describe spheres, then we expand our understanding of vectors to three dimensions. To accomplish these goals, we begin by adapting the distance formula to three-dimensional space.

If two points lie in the same coordinate plane, then it is straightforward to calculate the distance between them. We know that the distance $d$ between two points $(x_1,y_1)$ and $(x_2,y_2)$ in the $xy$-coordinate plane is given by the formula

$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.$$

The formula for the distance between two points in space is a natural extension of this formula.

{{< callout type="info" >}}
**The Distance between Two Points in Space.** The distance $d$ between points $(x_1,y_1,z_1)$ and $(x_2,y_2,z_2)$ is given by the formula

$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}.$$
{{< /callout >}}

The proof of this theorem is left as an exercise. (*Hint:* First find the distance $d_1$ between the points $(x_1,y_1,z_1)$ and $(x_2,y_2,z_1)$ as shown in the figure below.)

{{< apfigure kind="space" >}}
{"ariaLabel":"A rectangular box with three of its corners marked: P₁ = (x₁, y₁, z₁) at the back left of the base, (x₂, y₂, z₁) at the front right of the base, and P₂ = (x₂, y₂, z₂) directly above that corner. A segment d₁ crosses the base from P₁ to (x₂, y₂, z₁), a vertical edge of length |z₂ − z₁| rises to P₂, and the segment d(P₁, P₂) runs through the box from P₁ to P₂.","unit":128,"projection":{"x":[-41.1,0.815],"y":[0,1],"z":[90,1]},"boxes":[{"from":[0,0,0],"to":[1,1,1]}],"segments":[{"from":[0,0,0],"to":[1,1,0],"width":"heavy"},{"from":[1,1,0],"to":[1,1,1],"width":"heavy","label":"|z₂ − z₁|","italic":true,"labelOffset":[8,5],"labelAnchor":"start"},{"from":[0,0,0],"to":[1,1,1],"width":"heavy"}],"points":[{"at":[0,0,0],"label":"P₁ = (x₁, y₁, z₁)","italic":true,"labelOffset":[-8,4],"labelAnchor":"end"},{"at":[1,1,0],"label":"(x₂, y₂, z₁)","italic":true,"labelOffset":[8,14],"labelAnchor":"start"},{"at":[1,1,1],"label":"(x₂, y₂, z₂) = P₂","italic":true,"labelOffset":[8,-8],"labelAnchor":"start"}],"texts":[{"at":[0.5,0.5,0],"text":"d₁","italic":true,"dx":-2,"dy":-9,"anchor":"middle"},{"at":[0.8,0.8,0.8],"text":"d(P₁, P₂)","italic":true,"dx":1,"dy":27,"anchor":"middle"}]}
{{< /apfigure >}}

*The distance between $P_1$ and $P_2$ is the length of the diagonal of the rectangular prism having $P_1$ and $P_2$ as opposite corners.*

### Example: Distance in Space

Find the distance between points $P_1=(3,-1,5)$ and $P_2=(2,1,-1).$

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes with a tick at every unit, the points P₁ = (3, −1, 5) and P₂ = (2, 1, −1), each at the far corner of its own dashed box from the origin, and the segment that joins them.","unit":29,"projection":{"x":[210,1],"y":[-30,1],"z":[90,0.95]},"axes":{"x":{"from":-6.6,"to":6.6,"tickStep":1},"y":{"from":-6.6,"to":6.6,"tickStep":1},"z":{"from":-6.8,"to":6.8,"tickStep":1}},"boxes":[{"from":[0,-1,0],"to":[3,0,5],"dashed":true},{"from":[0,0,-1],"to":[2,1,0],"dashed":true}],"segments":[{"from":[3,-1,5],"to":[2,1,-1],"width":"heavy"}],"points":[{"at":[3,-1,5],"label":"P₁ = (3, −1, 5)","italic":true,"labelOffset":[-4,-12],"labelAnchor":"end"},{"at":[2,1,-1],"label":"P₂ = (2, 1, −1)","italic":true,"labelOffset":[-6,18],"labelAnchor":"end"}]}
{{< /apfigure >}}

*Find the distance between the two points.*

**Solution**

Substitute values directly into the distance formula:

$$
\begin{array}{rcl}
d(P_1,P_2) & = & \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2} \\[4pt]
 & = & \sqrt{(2-3)^2+(1-(-1))^2+(-1-5)^2} \\[4pt]
 & = & \sqrt{(-1)^2+2^2+(-6)^2} \\[4pt]
 & = & \sqrt{41}.
\end{array}
$$

{{< fillin
  question="Find the distance between points $P_1=(1,-5,4)$ and $P_2=(4,-1,-1).$"
  answer="5\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$5\sqrt{2}$"
  hint="$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$"
>}}

Before moving on to the next section, let’s get a feel for how $\mathbb{R}^3$ differs from $\mathbb{R}^2.$ For example, in $\mathbb{R}^2,$ lines that are not parallel must always intersect. This is not the case in $\mathbb{R}^3.$ For example, consider the lines shown in the figure below. These two lines are not parallel, nor do they intersect.

{{< apfigure kind="space" >}}
{"ariaLabel":"Two lines on axes numbered from −4 to 4. One runs parallel to the y-axis and crosses the z-axis at 3. The other lies in the xy-plane, runs parallel to the x-axis, and crosses the y-axis at 2.","unit":44,"projection":{"x":[201,0.95],"y":[-18,1],"z":[90,1.04]},"axes":{"x":{"from":-4.5,"to":4.8,"tickStep":1,"tickLabels":true},"y":{"from":-4.5,"to":4.8,"tickStep":1,"tickLabels":true},"z":{"from":-4.4,"to":4.7,"tickStep":1,"tickLabels":true}},"segments":[{"from":[0,-3.2,3],"to":[0,4.4,3],"width":"heavy"},{"from":[-2.6,2,0],"to":[5.2,2,0],"width":"heavy"}],"texts":[{"at":[0,0,0],"text":"0","dx":-12,"dy":16,"fontSize":11}]}
{{< /apfigure >}}

*These two lines are not parallel, but still do not intersect.*

You can also have circles that are interconnected but have no points in common, as in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"Two circles on numbered axes. One is upright in the xz-plane, with center (3, 0, 0) and radius 3, so it passes through the origin and through 6 on the x-axis. The other is horizontal, one unit above the xy-plane and centered on the z-axis, and the upright circle passes through it once inside and once outside.","unit":44.5,"projection":{"x":[199.8,0.83],"y":[-16,0.88],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":6.6,"tickStep":2,"tickLabels":true,"bareTicks":[-2,6]},"y":{"from":-6.6,"to":6.5,"tickStep":2,"tickLabels":true,"bareTicks":[-2]},"z":{"from":-6.2,"to":6.5,"tickStep":2,"tickLabels":true,"bareTicks":[-2,2]}},"circles":[{"at":[3,0,0],"r":3,"plane":"xz"},{"at":[0,0,1],"r":2.4,"plane":"xy"}],"texts":[{"at":[0,0,0],"text":"0","dx":6,"dy":19,"fontSize":11},{"at":[6,0,0],"text":"6","dx":14,"dy":16,"fontSize":11,"anchor":"middle"}]}
{{< /apfigure >}}

*These circles are interconnected, but have no points in common.*

We have a lot more flexibility working in three dimensions than we do if we stick with only two dimensions.

## Writing Equations in $\mathbb{R}^3$

Now that we can represent points in space and find the distance between them, we can learn how to write equations of geometric objects such as lines, planes, and curved surfaces in $\mathbb{R}^3.$ First, we start with a simple equation. Compare the graphs of the equation $x=0$ in $\mathbb{R},$ $\mathbb{R}^2,$ and $\mathbb{R}^3$ in the three panels below. From these graphs, we can see the same equation can describe a point, a line, or a plane.

{{< apfigure kind="numberline" >}}
{"ariaLabel":"Panel (a): a number line from −4 to 4 with a single point marked at 0.","min":-4,"max":4,"points":[{"at":0}],"annotations":[{"kind":"text","at":0,"label":"(a)"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the coordinate plane from −4 to 4 with a heavy vertical line drawn along the whole y-axis.","caption":"(b)","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":30,"tickLabels":true,"lines":[{"x":0}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"unit":40,"projection":{"x":[200.2,0.92],"y":[-9.9,1.3],"z":[90,1.02]},"axes":{"x":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"dashed"},"y":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"},"z":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"}},"boxes":[{"from":[-3,-2.2,-2.2],"to":[3,2.2,2.2],"faint":true}],"planes":[{"x":0,"within":{"x":[-1,1],"y":[-2.2,2.2],"z":[-2.2,2.2]},"mesh":0.44,"stroke":false}],"ariaLabel":"Panel (c): the plane x = 0 in space, drawn as an upright sheet inside a box frame; it holds the y-axis and the z-axis, and the x-axis runs through it at the origin.","texts":[{"at":[0,0,2.2],"text":"(c)","dx":0,"dy":-66,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) In $\mathbb{R},$ the equation $x=0$ describes a single point. (b) In $\mathbb{R}^2,$ the equation $x=0$ describes a line, the $y$-axis. (c) In $\mathbb{R}^3,$ the equation $x=0$ describes a plane, the $yz$-plane.*

In space, the equation $x=0$ describes all points $(0,y,z).$ This equation defines the $yz$-plane. Similarly, the $xy$-plane contains all points of the form $(x,y,0).$ The equation $z=0$ defines the $xy$-plane and the equation $y=0$ describes the $xz$-plane, as shown in the two panels below.

{{< apfigure kind="space" >}}
{"unit":40,"projection":{"x":[200.2,0.92],"y":[-9.9,1.3],"z":[90,1.02]},"axes":{"x":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"},"y":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"},"z":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"}},"boxes":[{"from":[-3,-3,-3],"to":[3,3,3],"faint":true}],"planes":[{"z":0,"within":{"x":[-3,3],"y":[-3,3],"z":[-1,1]},"mesh":0.5,"stroke":false}],"ariaLabel":"Panel (a): the plane z = 0 in space, drawn as a horizontal sheet inside a box frame; it holds the x-axis and the y-axis, and the z-axis runs through it at the origin.","texts":[{"at":[0,0,3],"text":"(a)","dx":0,"dy":-44,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"unit":40,"projection":{"x":[200.2,0.92],"y":[-9.9,1.3],"z":[90,1.02]},"axes":{"x":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"},"y":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"dashed"},"z":{"from":-2.6,"to":2.9,"tickStep":1,"tickLabels":true,"hidden":"show"}},"boxes":[{"from":[-2.2,-3,-2.2],"to":[2.2,3,2.2],"faint":true}],"planes":[{"y":0,"within":{"x":[-2.2,2.2],"y":[-1,1],"z":[-2.2,2.2]},"mesh":0.44,"stroke":false}],"ariaLabel":"Panel (b): the plane y = 0 in space, drawn as an upright sheet inside a box frame; it holds the x-axis and the z-axis, and the y-axis runs through it at the origin.","texts":[{"at":[0,0,2.2],"text":"(b)","dx":0,"dy":-66,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) In space, the equation $z=0$ describes the $xy$-plane. (b) All points in the $xz$-plane satisfy the equation $y=0.$*

Understanding the equations of the coordinate planes allows us to write an equation for any plane that is parallel to one of the coordinate planes. When a plane is parallel to the $xy$-plane, for example, the $z$-coordinate of each point in the plane has the same constant value. Only the $x$- and $y$-coordinates of points in that plane vary from point to point.

{{< callout type="info" >}}
**Rule: Equations of Planes Parallel to Coordinate Planes.**

1. The plane in space that is parallel to the $xy$-plane and contains point $(a,b,c)$ can be represented by the equation $z=c.$
2. The plane in space that is parallel to the $xz$-plane and contains point $(a,b,c)$ can be represented by the equation $y=b.$
3. The plane in space that is parallel to the $yz$-plane and contains point $(a,b,c)$ can be represented by the equation $x=a.$
{{< /callout >}}

### Example: Writing Equations of Planes Parallel to Coordinate Planes

a. Write an equation of the plane passing through point $(3,11,7)$ that is parallel to the $yz$-plane.

b. Find an equation of the plane passing through points $(6,-2,9),$ $(0,-2,4),$ and $(1,-2,-3).$

**Solution**

a. When a plane is parallel to the $yz$-plane, only the $y$- and $z$-coordinates may vary. The $x$-coordinate has the same constant value for all points in this plane, so this plane can be represented by the equation $x=3.$

b. Each of the points $(6,-2,9),$ $(0,-2,4),$ and $(1,-2,-3)$ has the same $y$-coordinate. This plane can be represented by the equation $y=-2.$

{{< fillin
  question="Write an equation of the plane passing through point $(1,-6,-4)$ that is parallel to the $xy$-plane."
  answer="z=-4"
  answerForm="solved:z decimal"
  answerDisplay="$z=-4$"
  hint="If a plane is parallel to the $xy$-plane, the $z$-coordinates of the points in that plane do not vary."
>}}

As we have seen, in $\mathbb{R}^2$ the equation $x=5$ describes the vertical line passing through point $(5,0).$ This line is parallel to the $y$-axis. In a natural extension, the equation $x=5$ in $\mathbb{R}^3$ describes the plane passing through point $(5,0,0),$ which is parallel to the $yz$-plane. Another natural extension of a familiar equation is found in the equation of a sphere.

{{< callout type="info" >}}
**Definition.** A **sphere** is the set of all points in space equidistant from a fixed point, the center of the sphere (see the figure below), just as the set of all points in a plane that are equidistant from the center represents a circle. In a sphere, as in a circle, the distance from the center to a point on the sphere is called the *radius*.
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere with its center marked (a, b, c) and a dashed segment labeled r from the center to a point (x, y, z) on the sphere. A dashed circle around the middle of the sphere shows its roundness.","unit":124,"projection":{"azimuth":10,"elevation":8.3},"quadrics":[{"kind":"sphere","r":1}],"circles":[{"r":1,"plane":"xy","dashed":true}],"segments":[{"from":[0,0,0],"to":[-0.1485,0.695,0.704],"dashed":true,"label":"r","italic":true,"labelOffset":[-10,-4]}],"points":[{"at":[0,0,0],"label":"(a, b, c)","italic":true,"labelOffset":[-8,5]},{"at":[-0.1485,0.695,0.704],"label":"(x, y, z)","italic":true,"labelOffset":[9,-6]}]}
{{< /apfigure >}}

*Each point $(x,y,z)$ on the surface of a sphere is $r$ units away from the center $(a,b,c).$*

The equation of a circle is derived using the distance formula in two dimensions. In the same way, the equation of a sphere is based on the three-dimensional formula for distance.

{{< callout type="info" >}}
**Rule: Equation of a Sphere.** The sphere with center $(a,b,c)$ and radius $r$ can be represented by the equation

$$(x-a)^2+(y-b)^2+(z-c)^2=r^2.$$

This equation is known as the **standard equation of a sphere**.
{{< /callout >}}

### Example: Finding an Equation of a Sphere

Find the standard equation of the sphere with center $(10,7,4)$ and point $(-1,3,-2),$ as shown in the figure below.

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere with its center marked at (10, 7, 4) and the point (−1, 3, −2) marked on its surface. The y-axis is numbered at 20, and the z-axis at 20 and −20. The origin is inside the sphere, and the axes are dashed where the sphere hides them.","unit":11.5,"projection":{"azimuth":45,"elevation":22.6},"axes":{"x":{"from":-19,"to":24,"tickStep":20,"tickLabels":true},"y":{"from":-21,"to":24,"tickStep":20,"tickFrom":20,"tickLabels":true},"z":{"from":-23,"to":23,"tickStep":20,"tickLabels":true}},"quadrics":[{"kind":"sphere","at":[10,7,4],"r":"sqrt(173)"}],"points":[{"at":[10,7,4],"label":"(10, 7, 4)","labelOffset":[-8,-8],"labelAnchor":"end"},{"at":[-1,3,-2],"label":"(−1, 3, −2)","labelOffset":[-12,28],"labelAnchor":"start"}]}
{{< /apfigure >}}

*The sphere centered at $(10,7,4)$ containing point $(-1,3,-2).$*

**Solution**

Use the distance formula to find the radius $r$ of the sphere:

$$
\begin{array}{rcl}
r & = & \sqrt{(-1-10)^2+(3-7)^2+(-2-4)^2} \\[4pt]
 & = & \sqrt{(-11)^2+(-4)^2+(-6)^2} \\[4pt]
 & = & \sqrt{173}.
\end{array}
$$

The standard equation of the sphere is

$$(x-10)^2+(y-7)^2+(z-4)^2=173.$$

{{< fillin
  question="Find the standard equation of the sphere with center $(-2,4,-5)$ containing point $(4,4,-1).$"
  answer="(x+2)^2+(y-4)^2+(z+5)^2=52"
  answerForm="circle-standard-form"
  answerDisplay="$(x+2)^2+(y-4)^2+(z+5)^2=52$"
  hint="First use the distance formula to find the radius of the sphere."
>}}

### Example: Finding the Equation of a Sphere

Let $P=(-5,2,3)$ and $Q=(3,4,-1),$ and suppose line segment $PQ$ forms the diameter of a sphere, as shown in the figure below. Find an equation of the sphere.

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes with a tick at every unit, the points P = (−5, 2, 3) and Q = (3, 4, −1), each at the far corner of its own dashed box from the origin, and the segment PQ that joins them.","unit":28,"projection":{"x":[210,1],"y":[-30,1],"z":[90,0.95]},"axes":{"x":{"from":-6.6,"to":6.6,"tickStep":1},"y":{"from":-6.6,"to":6.6,"tickStep":1},"z":{"from":-6.8,"to":6.8,"tickStep":1}},"boxes":[{"from":[-5,0,0],"to":[0,2,3],"dashed":true},{"from":[0,0,-1],"to":[3,4,0],"dashed":true}],"segments":[{"from":[-5,2,3],"to":[3,4,-1],"width":"heavy"}],"points":[{"at":[-5,2,3],"label":"P = (−5, 2, 3)","italic":true,"labelOffset":[8,-8],"labelAnchor":"start"},{"at":[3,4,-1],"label":"Q = (3, 4, −1)","italic":true,"labelOffset":[0,20],"labelAnchor":"start"}]}
{{< /apfigure >}}

*Line segment $PQ.$*

**Solution**

Since $PQ$ is a diameter of the sphere, we know the center of the sphere is the midpoint of $PQ.$ Then,

$$
\begin{array}{rcl}
C & = & \left(\tfrac{-5+3}{2},\tfrac{2+4}{2},\tfrac{3+(-1)}{2}\right) \\[4pt]
 & = & (-1,3,1).
\end{array}
$$

Furthermore, we know the radius of the sphere is half the length of the diameter. This gives

$$
\begin{array}{rcl}
r & = & \tfrac{1}{2}\sqrt{(-5-3)^2+(2-4)^2+(3-(-1))^2} \\[4pt]
 & = & \tfrac{1}{2}\sqrt{64+4+16} \\[4pt]
 & = & \sqrt{21}.
\end{array}
$$

Then, the equation of the sphere is $(x+1)^2+(y-3)^2+(z-1)^2=21.$

{{< fillin
  question="Find an equation of the sphere with diameter $PQ,$ where $P=(2,-1,-3)$ and $Q=(-2,5,-1).$ Enter the equation in standard form."
  answer="x^2+(y-2)^2+(z+2)^2=14"
  answerForm="circle-standard-form"
  answerDisplay="$x^2+(y-2)^2+(z+2)^2=14$"
  hint="Find the midpoint of the diameter first."
>}}

### Example: Graphing Other Equations in Three Dimensions

Describe the set of points that satisfies $(x-4)(z-2)=0,$ and graph the set.

**Solution**

We must have either $x-4=0$ or $z-2=0,$ so the set of points forms the two planes $x=4$ and $z=2,$ as shown below.

{{< apfigure kind="space" >}}
{"ariaLabel":"Two planes that cross at right angles: the upright plane x = 4, parallel to the yz-plane, and the horizontal plane z = 2, parallel to the xy-plane. The axes are dashed where a plane hides them, and 6 and 8 are numbered on the x- and y-axes.","unit":20,"projection":{"x":[200.4,1],"y":[-21,1],"z":[90,1.2]},"axes":{"x":{"from":-10,"to":10.4,"tickStep":2,"tickFrom":6,"tickLabels":true},"y":{"from":-10.5,"to":10.4,"tickStep":2,"tickFrom":6,"tickLabels":true},"z":{"from":-10,"to":10.4}},"planes":[{"z":2,"within":{"x":[-6,8.5],"y":[-6,8],"z":[1,3]},"fill":0.2},{"x":4,"within":{"x":[3,5],"y":[-6,8],"z":[-6.5,8]},"fill":0.1}],"segments":[{"from":[4,-6,2],"to":[4,8,2]}]}
{{< /apfigure >}}

*The set of points satisfying $(x-4)(z-2)=0$ forms the two planes $x=4$ and $z=2.$*

{{< multiplechoice
  question="Describe the set of points that satisfies $(y+2)(z-3)=0.$"
  answer="the two planes $y=-2$ and $z=3$"
  hint="One of the factors must be zero."
>}}
the line where the planes $y=2$ and $z=-3$ meet
the two planes $y=2$ and $z=-3$
the line where the planes $y=-2$ and $z=3$ meet
the two planes $y=-2$ and $z=3$
{{< /multiplechoice >}}

### Example: Graphing Other Equations in Three Dimensions

Describe the set of points in three-dimensional space that satisfies $(x-2)^2+(y-1)^2=4,$ and graph the set.

**Solution**

The $x$- and $y$-coordinates form a circle in the $xy$-plane of radius $2,$ centered at $(2,1).$ Since there is no restriction on the $z$-coordinate, the three-dimensional result is a circular cylinder of radius $2$ centered on the line with $x=2$ and $y=1.$ The cylinder extends indefinitely in the $z$-direction, as shown below.

{{< apfigure kind="space" >}}
{"ariaLabel":"An upright circular cylinder of radius 2 whose center line is parallel to the z-axis and passes through (2, 1, 0). The x-axis is numbered at 4, 6, −4, and −6, and the y-axis at 2, 4, 6, and −6; the axes are dashed where the cylinder hides them.","unit":31,"projection":{"x":[200.7,1],"y":[-21.2,0.97],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":6.9,"tickStep":2,"tickLabels":[4,6,-4,-6],"tickLabelOffset":[-7,17]},"y":{"from":-6.6,"to":6.9,"tickStep":2,"tickLabels":[2,4,6,-6],"tickLabelOffset":[8,17]},"z":{"from":-8.3,"to":8.3}},"quadrics":[{"kind":"cylinder","at":[2,1,0],"r":2,"from":-6,"to":7}]}
{{< /apfigure >}}

*The set of points satisfying $(x-2)^2+(y-1)^2=4.$ This is a cylinder of radius $2$ centered on the line with $x=2$ and $y=1.$*

{{< multiplechoice
  question="Describe the set of points in three-dimensional space that satisfies $x^2+(z-2)^2=16.$"
  answer="a cylinder of radius $4$ centered on the line with $x=0$ and $z=2$"
  hint="Think about what happens if you plot this equation in two dimensions in the $xz$-plane."
>}}
a cylinder of radius $16$ centered on the line with $x=0$ and $z=2$
a cylinder of radius $4$ centered on the line with $x=0$ and $z=2$
a cylinder of radius $16$ centered on the line with $x=0$ and $z=-2$
a cylinder of radius $4$ centered on the line with $x=0$ and $z=-2$
{{< /multiplechoice >}}

## Working with Vectors in $\mathbb{R}^3$

Just like two-dimensional vectors, three-dimensional vectors are quantities with both magnitude and direction, and they are represented by directed line segments (arrows). With a three-dimensional vector, we use a three-dimensional arrow.

Three-dimensional vectors can also be represented in component form. The notation $\mathbf{v}=\langle x,y,z\rangle$ is a natural extension of the two-dimensional case, representing a vector with the initial point at the origin, $(0,0,0),$ and terminal point $(x,y,z).$ The zero vector is $\mathbf{0}=\langle0,0,0\rangle.$ So, for example, the three-dimensional vector $\mathbf{v}=\langle2,4,1\rangle$ is represented by a directed line segment from point $(0,0,0)$ to point $(2,4,1),$ as in the figure below.

{{< apfigure kind="space" >}}
{"ariaLabel":"The vector v = ⟨2, 4, 1⟩ drawn as an arrow from the origin to the far corner of a dashed box that is 2 units along the x-axis, 4 units along the y-axis, and 1 unit up the z-axis; the axes have a tick at every unit.","unit":31,"projection":{"x":[208.7,1.01],"y":[-29.6,1],"z":[90,0.97]},"axes":{"x":{"from":-6.6,"to":6.6,"tickStep":1},"y":{"from":-6.6,"to":6.6,"tickStep":1},"z":{"from":-6.6,"to":6.6,"tickStep":1}},"boxes":[{"from":[0,0,0],"to":[2,4,1],"dashed":true}],"vectors":[{"to":[2,4,1]}],"texts":[{"at":[2,4,1],"text":"v","bold":true,"dx":9,"dy":43},{"at":[2,4,1],"text":"= ⟨2, 4, 1⟩","dx":21,"dy":43}]}
{{< /apfigure >}}

*Vector $\mathbf{v}=\langle2,4,1\rangle$ is represented by a directed line segment from point $(0,0,0)$ to point $(2,4,1).$*

Vector addition and scalar multiplication are defined analogously to the two-dimensional case. If $\mathbf{v}=\langle x_1,y_1,z_1\rangle$ and $\mathbf{w}=\langle x_2,y_2,z_2\rangle$ are vectors, and $k$ is a scalar, then

$$\mathbf{v}+\mathbf{w}=\langle x_1+x_2,y_1+y_2,z_1+z_2\rangle\quad\text{and}\quad k\mathbf{v}=\langle kx_1,ky_1,kz_1\rangle.$$

If $k=-1,$ then $k\mathbf{v}=(-1)\mathbf{v}$ is written as $-\mathbf{v},$ and vector subtraction is defined by $\mathbf{v}-\mathbf{w}=\mathbf{v}+(-\mathbf{w})=\mathbf{v}+(-1)\mathbf{w}.$

The standard unit vectors extend easily into three dimensions as well—$\mathbf{i}=\langle1,0,0\rangle,$ $\mathbf{j}=\langle0,1,0\rangle,$ and $\mathbf{k}=\langle0,0,1\rangle$—and we use them in the same way we used the standard unit vectors in two dimensions. Thus, we can represent a vector in $\mathbb{R}^3$ in the following ways:

$$\mathbf{v}=\langle x,y,z\rangle=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}.$$

### Example: Vector Representations

Let $\overrightarrow{PQ}$ be the vector with initial point $P=(3,12,6)$ and terminal point $Q=(-4,-3,2)$ as shown in the figure below. Express $\overrightarrow{PQ}$ in both component form and using standard unit vectors.

{{< apfigure kind="space" >}}
{"ariaLabel":"The vector from P = (3, 12, 6) to Q = (−4, −3, 2), an arrow with its head at Q. Dashed lines drop from each point to the xy-plane and then run to the x- and y-axes; the axes have a tick at every 2 units.","unit":15,"projection":{"x":[210,1],"y":[-30,1],"z":[90,0.95]},"axes":{"x":{"from":-13.2,"to":13.2,"tickStep":2},"y":{"from":-13.2,"to":13.2,"tickStep":2},"z":{"from":-13.6,"to":13.6,"tickStep":2}},"guides":[{"at":[3,12,6]},{"at":[-4,-3,2]}],"vectors":[{"from":[3,12,6],"to":[-4,-3,2]}],"points":[{"at":[3,12,6],"label":"P = (3, 12, 6)","italic":true,"labelOffset":[8,-6],"labelAnchor":"start"},{"at":[-4,-3,2],"label":"Q = (−4, −3, 2)","italic":true,"labelOffset":[6,-10],"labelAnchor":"start"}]}
{{< /apfigure >}}

*The vector with initial point $P=(3,12,6)$ and terminal point $Q=(-4,-3,2).$*

**Solution**

In component form,

$$
\begin{array}{rcl}
\overrightarrow{PQ} & = & \langle x_2-x_1,y_2-y_1,z_2-z_1\rangle \\[4pt]
 & = & \langle-4-3,-3-12,2-6\rangle=\langle-7,-15,-4\rangle.
\end{array}
$$

In standard unit form,

$$\overrightarrow{PQ}=-7\mathbf{i}-15\mathbf{j}-4\mathbf{k}.$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Let $S=(3,8,2)$ and $T=(2,-1,3).$ Express $\overrightarrow{ST}$ in component form. Enter the vector in component form."
  answer="\langle -1,-9,1\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\overrightarrow{ST}=\langle-1,-9,1\rangle$"
  hint="$T$ is the terminal point of $\overrightarrow{ST}.$"
>}}

{{< fillin
  question="Let $S=(3,8,2)$ and $T=(2,-1,3).$ Express $\overrightarrow{ST}$ in standard unit form. Enter the vector using the standard unit vectors $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$."
  answer="-i-9j+k"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{ST}=-\mathbf{i}-9\mathbf{j}+\mathbf{k}$"
  hint="Write $\overrightarrow{ST}$ in component form first. $T$ is the terminal point of $\overrightarrow{ST}.$"
>}}

As described earlier, vectors in three dimensions behave in the same way as vectors in a plane. The geometric interpretation of vector addition, for example, is the same in both two- and three-dimensional space, as shown below.

{{< apfigure kind="space" >}}
{"ariaLabel":"The vectors A and B drawn from the origin on dashed axes. A copy of B drawn from the tip of A and a copy of A drawn from the tip of B meet at one point and complete a parallelogram; its diagonal from the origin to that point is the vector A + B.","unit":46,"projection":{"x":[216.5,1],"y":[-6.6,1],"z":[90,1]},"axes":{"x":{"from":0,"to":2.4,"dashed":[[0,2.4]]},"y":{"from":0,"to":5.4,"dashed":[[0,5.4]]},"z":{"from":0,"to":3.5,"dashed":[[0,3.5]]}},"vectors":[{"to":[0,2,2.2],"label":"A","labelAt":0.5,"labelOffset":[-12,-8]},{"to":[2.5,4,0],"label":"B","labelAt":0.5,"labelOffset":[-12,16]},{"to":[2.5,6,2.2],"label":"A + B","labelAt":0.5,"labelOffset":[0,-9],"labelAnchor":"middle"},{"from":[0,2,2.2],"to":[2.5,6,2.2]},{"from":[2.5,4,0],"to":[2.5,6,2.2]}]}
{{< /apfigure >}}

*To add vectors in three dimensions, we follow the same procedures we learned for two dimensions.*

We have already seen how some of the algebraic properties of vectors, such as vector addition and scalar multiplication, can be extended to three dimensions. Other properties can be extended in similar fashion. They are summarized here for our reference.

{{< callout type="info" >}}
**Rule: Properties of Vectors in Space.** Let $\mathbf{v}=\langle x_1,y_1,z_1\rangle$ and $\mathbf{w}=\langle x_2,y_2,z_2\rangle$ be vectors, and let $k$ be a scalar.

**Scalar multiplication:** $k\mathbf{v}=\langle kx_1,ky_1,kz_1\rangle$

**Vector addition:** $\mathbf{v}+\mathbf{w}=\langle x_1,y_1,z_1\rangle+\langle x_2,y_2,z_2\rangle=\langle x_1+x_2,y_1+y_2,z_1+z_2\rangle$

**Vector subtraction:** $\mathbf{v}-\mathbf{w}=\langle x_1,y_1,z_1\rangle-\langle x_2,y_2,z_2\rangle=\langle x_1-x_2,y_1-y_2,z_1-z_2\rangle$

**Vector magnitude:** $\lVert\mathbf{v}\rVert=\sqrt{x_1^2+y_1^2+z_1^2}$

**Unit vector in the direction of v:** $\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v}=\tfrac{1}{\lVert\mathbf{v}\rVert}\langle x_1,y_1,z_1\rangle=\left\langle\tfrac{x_1}{\lVert\mathbf{v}\rVert},\tfrac{y_1}{\lVert\mathbf{v}\rVert},\tfrac{z_1}{\lVert\mathbf{v}\rVert}\right\rangle,$ if $\mathbf{v}\ne\mathbf{0}$
{{< /callout >}}

We have seen that vector addition in two dimensions satisfies the commutative, associative, and additive inverse properties. These properties of vector operations are valid for three-dimensional vectors as well. Scalar multiplication of vectors satisfies the distributive property, and the zero vector acts as an additive identity. The proofs to verify these properties in three dimensions are straightforward extensions of the proofs in two dimensions.

### Example: Vector Operations in Three Dimensions

Let $\mathbf{v}=\langle-2,9,5\rangle$ and $\mathbf{w}=\langle1,-1,0\rangle,$ shown in the figure below. Find the following vectors.

a. $3\mathbf{v}-2\mathbf{w}$

b. $5\lVert\mathbf{w}\rVert$

c. $\lVert5\mathbf{w}\rVert$

d. A unit vector in the direction of $\mathbf{v}$

{{< apfigure kind="space" >}}
{"ariaLabel":"Two vectors drawn from the origin on axes with a tick at every 2 units: v = ⟨−2, 9, 5⟩, an arrow to the far corner of a dashed box, and the much shorter w = ⟨1, −1, 0⟩, which lies in the xy-plane.","unit":15,"projection":{"x":[210,1],"y":[-30,1],"z":[90,0.95]},"axes":{"x":{"from":-13.2,"to":13.2,"tickStep":2},"y":{"from":-13.2,"to":13.2,"tickStep":2},"z":{"from":-13.6,"to":13.6,"tickStep":2}},"boxes":[{"from":[-2,0,0],"to":[0,9,5],"dashed":true}],"segments":[{"from":[1,0,0],"to":[1,-1,0],"dashed":true},{"from":[0,-1,0],"to":[1,-1,0],"dashed":true}],"vectors":[{"to":[-2,9,5]},{"to":[1,-1,0]}],"texts":[{"at":[-2,9,5],"text":"v","bold":true,"dx":6,"dy":-8},{"at":[-2,9,5],"text":"= ⟨−2, 9, 5⟩","dx":18,"dy":-8},{"at":[1,-1,0],"text":"= ⟨1, −1, 0⟩","dx":-10,"dy":5,"anchor":"end"},{"at":[1,-1,0],"text":"w","bold":true,"dx":-81,"dy":5,"anchor":"end"}]}
{{< /apfigure >}}

*The vectors $\mathbf{v}=\langle-2,9,5\rangle$ and $\mathbf{w}=\langle1,-1,0\rangle.$*

**Solution**

a. First, use scalar multiplication of each vector, then subtract:

$$
\begin{array}{rcl}
3\mathbf{v}-2\mathbf{w} & = & 3\langle-2,9,5\rangle-2\langle1,-1,0\rangle \\[4pt]
 & = & \langle-6,27,15\rangle-\langle2,-2,0\rangle \\[4pt]
 & = & \langle-6-2,27-(-2),15-0\rangle \\[4pt]
 & = & \langle-8,29,15\rangle.
\end{array}
$$

b. Write the equation for the magnitude of the vector, then use scalar multiplication:

$$5\lVert\mathbf{w}\rVert=5\sqrt{1^2+(-1)^2+0^2}=5\sqrt{2}.$$

c. First, use scalar multiplication, then find the magnitude of the new vector. Note that the result is the same as for part b:

$$\lVert5\mathbf{w}\rVert=\lVert\langle5,-5,0\rangle\rVert=\sqrt{5^2+(-5)^2+0^2}=\sqrt{50}=5\sqrt{2}.$$

d. Recall that to find a unit vector in two dimensions, we divide a vector by its magnitude. The procedure is the same in three dimensions:

$$
\begin{array}{rcl}
\tfrac{\mathbf{v}}{\lVert\mathbf{v}\rVert} & = & \tfrac{1}{\lVert\mathbf{v}\rVert}\langle-2,9,5\rangle \\[4pt]
 & = & \tfrac{1}{\sqrt{(-2)^2+9^2+5^2}}\langle-2,9,5\rangle \\[10pt]
 & = & \tfrac{1}{\sqrt{110}}\langle-2,9,5\rangle \\[4pt]
 & = & \left\langle\tfrac{-2}{\sqrt{110}},\tfrac{9}{\sqrt{110}},\tfrac{5}{\sqrt{110}}\right\rangle.
\end{array}
$$

{{< fillin
  question="Let $\mathbf{v}=\langle-1,-1,1\rangle$ and $\mathbf{w}=\langle2,0,1\rangle.$ Find a unit vector in the direction of $5\mathbf{v}+3\mathbf{w}.$ Enter exact components."
  answer="\langle\frac{1}{3\sqrt{10}},-\frac{5}{3\sqrt{10}},\frac{8}{3\sqrt{10}}\rangle"
  answerForm="exact"
  answerDisplay="$\left\langle\tfrac{1}{3\sqrt{10}},-\tfrac{5}{3\sqrt{10}},\tfrac{8}{3\sqrt{10}}\right\rangle$"
  hint="Start by writing $5\mathbf{v}+3\mathbf{w}$ in component form."
>}}

### Example: Throwing a Forward Pass

A quarterback is standing on the football field preparing to throw a pass. His receiver is standing 20 yd down the field and 15 yd to the quarterback’s left. The quarterback throws the ball at a velocity of 60 mph toward the receiver at an upward angle of $30^\circ$ (see the following figure). Write the initial velocity vector of the ball, $\mathbf{v},$ in component form.

{{< apfigure kind="space" >}}
{"ariaLabel":"The field seen from above and to one side. From the quarterback a segment of 20 yd runs down the field, then turns a right angle to a segment of 15 yd that ends at the receiver. A dashed line joins the quarterback to the receiver, and an arrow leaves the quarterback above that line at an angle of 30°.","unit":13,"projection":{"x":[-23.6,1],"y":[26.4,0.92],"z":[90,1.1]},"segments":[{"from":[0,0,0],"to":[20,0,0],"label":"20 yd","labelOffset":[-14,18],"labelAnchor":"middle"},{"from":[20,0,0],"to":[20,15,0],"label":"15 yd","labelOffset":[12,16],"labelAnchor":"middle"},{"from":[0,0,0],"to":[20,15,0],"dashed":true}],"vectors":[{"to":[8,6,5.774]}],"angles":[{"at":[0,0,0],"from":[20,15,0],"to":[20,15,14.434],"r":3.4,"label":"30°","italic":false,"labelOffset":[17,3]},{"at":[20,0,0],"from":[-1,0,0],"to":[0,1,0],"r":1.8,"rightAngle":true}],"points":[{"at":[0,0,0],"label":"quarterback","labelOffset":[-10,5],"labelAnchor":"end"},{"at":[20,15,0],"label":"receiver","labelOffset":[0,-12],"labelAnchor":"middle"}]}
{{< /apfigure >}}

**Solution**

The first thing we want to do is find a vector in the same direction as the velocity vector of the ball. We then scale the vector appropriately so that it has the right magnitude. Consider the vector $\mathbf{w}$ extending from the quarterback’s arm to a point directly above the receiver’s head at an angle of $30^\circ$ (see the following figure). This vector would have the same direction as $\mathbf{v},$ but it may not have the right magnitude.

{{< apfigure kind="space" >}}
{"ariaLabel":"A right triangle in the upright plane through the quarterback and the receiver. The dashed horizontal side joins the quarterback to the receiver, the dashed vertical side rises above the receiver, and the hypotenuse is the vector w from the quarterback, at an angle of 30° to the horizontal.","unit":13,"projection":{"x":[225,0.5],"y":[0,1],"z":[90,1]},"segments":[{"from":[0,0,0],"to":[0,25,0],"dashed":true},{"from":[0,25,0],"to":[0,25,14.434],"dashed":true}],"vectors":[{"to":[0,25,14.434],"label":"w","labelAt":0.5,"labelOffset":[-8,-10]}],"angles":[{"at":[0,0,0],"from":[0,1,0],"to":[0,25,14.434],"r":3,"label":"30°","italic":false,"labelOffset":[17,2]}],"points":[{"at":[0,0,0],"label":"quarterback","labelOffset":[0,20],"labelAnchor":"middle"},{"at":[0,25,0],"label":"receiver","labelOffset":[0,20],"labelAnchor":"middle"}]}
{{< /apfigure >}}

The receiver is 20 yd down the field and 15 yd to the quarterback’s left. Therefore, the straight-line distance from the quarterback to the receiver is

$$\text{Dist from QB to receiver}=\sqrt{15^2+20^2}=\sqrt{225+400}=\sqrt{625}=25\text{ yd}.$$

We have $\tfrac{25}{\lVert\mathbf{w}\rVert}=\cos30^\circ.$ Then the magnitude of $\mathbf{w}$ is given by

$$\lVert\mathbf{w}\rVert=\tfrac{25}{\cos30^\circ}=\tfrac{25\cdot2}{\sqrt{3}}=\tfrac{50}{\sqrt{3}}\text{ yd}$$

and the vertical distance from the receiver to the terminal point of $\mathbf{w}$ is

$$\text{Vert dist from receiver to terminal point of }\mathbf{w}=\lVert\mathbf{w}\rVert\sin30^\circ=\tfrac{50}{\sqrt{3}}\cdot\tfrac{1}{2}=\tfrac{25}{\sqrt{3}}\text{ yd}.$$

Then $\mathbf{w}=\left\langle20,15,\tfrac{25}{\sqrt{3}}\right\rangle,$ and has the same direction as $\mathbf{v}.$

Recall, though, that we calculated the magnitude of $\mathbf{w}$ to be $\lVert\mathbf{w}\rVert=\tfrac{50}{\sqrt{3}},$ and $\mathbf{v}$ has magnitude $60$ mph. So, we need to multiply vector $\mathbf{w}$ by an appropriate constant, $k.$ We want to find a value of $k$ so that $\lVert k\mathbf{w}\rVert=60$ mph. We have

$$\lVert k\mathbf{w}\rVert=k\lVert\mathbf{w}\rVert=k\tfrac{50}{\sqrt{3}}\text{ mph},$$

so we want

$$
\begin{array}{rcl}
k\tfrac{50}{\sqrt{3}} & = & 60 \\[4pt]
k & = & \tfrac{60\sqrt{3}}{50} \\[4pt]
k & = & \tfrac{6\sqrt{3}}{5}.
\end{array}
$$

Then

$$\mathbf{v}=k\mathbf{w}=k\left\langle20,15,\tfrac{25}{\sqrt{3}}\right\rangle=\tfrac{6\sqrt{3}}{5}\left\langle20,15,\tfrac{25}{\sqrt{3}}\right\rangle=\langle24\sqrt{3},18\sqrt{3},30\rangle.$$

Let’s double-check that $\lVert\mathbf{v}\rVert=60.$ We have

$$\lVert\mathbf{v}\rVert=\sqrt{(24\sqrt{3})^2+(18\sqrt{3})^2+(30)^2}=\sqrt{1{,}728+972+900}=\sqrt{3{,}600}=60\text{ mph}.$$

So, we have found the correct components for $\mathbf{v}.$

{{< fillin
  question="Assume the quarterback and the receiver are in the same place as in the previous example, with the receiver 20 yd down the field and 15 yd to the quarterback’s left. This time, however, the quarterback throws the ball at velocity of $40$ mph and an angle of $45^\circ.$ Write the initial velocity vector of the ball, $\mathbf{v},$ in component form, with the components in miles per hour. Enter exact components."
  answer="\langle 16\sqrt{2},12\sqrt{2},20\sqrt{2}\rangle"
  answerForm="evaluated-trig exact"
  answerDisplay="$\mathbf{v}=\langle16\sqrt{2},12\sqrt{2},20\sqrt{2}\rangle$"
  hint="Follow the process used in the previous example."
>}}

## Key concepts

- The three-dimensional coordinate system is built around a set of three axes that intersect at right angles at a single point, the origin. Ordered triples $(x,y,z)$ are used to describe the location of a point in space.
- The distance $d$ between points $(x_1,y_1,z_1)$ and $(x_2,y_2,z_2)$ is given by the formula $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}.$
- In three dimensions, the equations $x=a,$ $y=b,$ and $z=c$ describe planes that are parallel to the coordinate planes.
- The standard equation of a sphere with center $(a,b,c)$ and radius $r$ is $(x-a)^2+(y-b)^2+(z-c)^2=r^2.$
- In three dimensions, as in two, vectors are commonly expressed in component form, $\mathbf{v}=\langle x,y,z\rangle,$ or in terms of the standard unit vectors, $x\mathbf{i}+y\mathbf{j}+z\mathbf{k}.$
- Properties of vectors in space are a natural extension of the properties for vectors in a plane. Let $\mathbf{v}=\langle x_1,y_1,z_1\rangle$ and $\mathbf{w}=\langle x_2,y_2,z_2\rangle$ be vectors, and let $k$ be a scalar.
  - **Scalar multiplication:** $k\mathbf{v}=\langle kx_1,ky_1,kz_1\rangle$
  - **Vector addition:** $\mathbf{v}+\mathbf{w}=\langle x_1,y_1,z_1\rangle+\langle x_2,y_2,z_2\rangle=\langle x_1+x_2,y_1+y_2,z_1+z_2\rangle$
  - **Vector subtraction:** $\mathbf{v}-\mathbf{w}=\langle x_1,y_1,z_1\rangle-\langle x_2,y_2,z_2\rangle=\langle x_1-x_2,y_1-y_2,z_1-z_2\rangle$
  - **Vector magnitude:** $\lVert\mathbf{v}\rVert=\sqrt{x_1^2+y_1^2+z_1^2}$
  - **Unit vector in the direction of v:** $\tfrac{\mathbf{v}}{\lVert\mathbf{v}\rVert}=\tfrac{1}{\lVert\mathbf{v}\rVert}\langle x_1,y_1,z_1\rangle=\left\langle\tfrac{x_1}{\lVert\mathbf{v}\rVert},\tfrac{y_1}{\lVert\mathbf{v}\rVert},\tfrac{z_1}{\lVert\mathbf{v}\rVert}\right\rangle,$ $\mathbf{v}\ne\mathbf{0}$

## Key equations

| | |
| :--- | :--- |
| **Distance between two points in space:** | $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$ |
| **Sphere with center $(a,b,c)$ and radius $r$:** | $(x-a)^2+(y-b)^2+(z-c)^2=r^2$ |

## Key terms

- **coordinate plane** — a plane containing two of the three coordinate axes in the three-dimensional coordinate system, named by the axes it contains: the $xy$-plane, $xz$-plane, or the $yz$-plane
- **octants** — the eight regions of space created by the coordinate planes
- **right-hand rule** — a common way to define the orientation of the three-dimensional coordinate system; when the right hand is curved around the $z$-axis in such a way that the fingers curl from the positive $x$-axis to the positive $y$-axis, the thumb points in the direction of the positive $z$-axis
- **sphere** — the set of all points equidistant from a given point known as the *center*
- **standard equation of a sphere** — $(x-a)^2+(y-b)^2+(z-c)^2=r^2$ describes a sphere with center $(a,b,c)$ and radius $r$
- **three-dimensional rectangular coordinate system** — a coordinate system defined by three lines that intersect at right angles; every point in space is described by an ordered triple $(x,y,z)$ that plots its location relative to the defining axes

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Describe three-dimensional space mathematically

{{< multiplechoice
  question="Describe the set of points that satisfies the equation $(y-5)(z-6)=0.$"
  answer="the plane $y=5,$ parallel to the $xz$-plane, together with the plane $z=6,$ parallel to the $xy$-plane"
  hint="A product is zero when either factor is zero. For each plane, ask which two coordinates are free to vary."
>}}
the plane $y=5,$ parallel to the $xy$-plane, together with the plane $z=6,$ parallel to the $xz$-plane
the plane $y=5,$ parallel to the $xz$-plane, together with the plane $z=6,$ parallel to the $xy$-plane
only the line where the plane $y=5,$ parallel to the $xy$-plane, meets the plane $z=6,$ parallel to the $xz$-plane
only the line where the plane $y=5,$ parallel to the $xz$-plane, meets the plane $z=6,$ parallel to the $xy$-plane
{{< /multiplechoice >}}

{{< multiplechoice
  question="Describe the set of points in space that satisfies the equation $(y-1)^2+(z-1)^2=1.$"
  answer="a cylinder of radius $1$ centered on the line $y=1,$ $z=1$"
  hint="Read the equation in the $yz$-plane first, then ask what the missing variable is free to do."
>}}
a cylinder of radius $1$ centered on the line $y=1,$ $z=1$
a cylinder of radius $1$ centered on the line $y=-1,$ $z=-1$
only a circle of radius $1$ in the $yz$-plane centered at $(0,1,1)$
only a circle of radius $1$ in the $yz$-plane centered at $(0,-1,-1)$
{{< /multiplechoice >}}

### Locate points in space using coordinates

{{< fillin
  question="Find terminal point $Q$ of vector $\overrightarrow{PQ}=\langle7,-1,3\rangle$ with the initial point at $P(-2,3,5).$"
  answer="(5,2,8)"
  answerForm="decimal"
  answerDisplay="$Q(5,2,8)$"
  hint="Each component of the vector is the terminal coordinate minus the initial coordinate."
>}}

Consider a rectangular box with one of the vertices at the origin, as shown in the following figure. Point $A(2,3,5)$ is the opposite vertex to the origin.

{{< apfigure kind="space" >}}
{"ariaLabel":"A rectangular box in the first octant with one vertex at the origin and three of its edges along the axes. The vertex opposite the origin is labeled A(2, 3, 5). The axes have a tick at every unit, and a faint unit grid lies on the xy-plane.","unit":46,"projection":{"x":[220.6,1],"y":[-19.8,1],"z":[90,1]},"axes":{"x":{"from":0,"to":4.7,"tickStep":1},"y":{"from":0,"to":5.6,"tickStep":1},"z":{"from":0,"to":6,"tickStep":1}},"planes":[{"z":0,"within":{"x":[0,4.01],"y":[0,5.01],"z":[-1,1]},"mesh":1,"fill":false,"stroke":false}],"boxes":[{"from":[0,0,0],"to":[2,3,5]}],"points":[{"at":[2,3,5]}],"texts":[{"at":[2,3,5],"text":"A(2, 3, 5)","italic":true,"dx":5,"dy":17,"anchor":"start"},{"at":[0,0,0],"text":"0","dx":-12,"dy":-4,"fontSize":11}]}
{{< /apfigure >}}

{{< fillin
  question="Consider the rectangular box above, with one vertex at the origin and the opposite vertex at $A(2,3,5).$ Find the coordinates of the other six vertices of the box. Enter the points separated by commas."
  answer="(2,0,5),(2,0,0),(2,3,0),(0,3,0),(0,3,5),(0,0,5)"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$(2,0,5),$ $(2,0,0),$ $(2,3,0),$ $(0,3,0),$ $(0,3,5),$ $(0,0,5)$"
  hint="Each coordinate of a vertex is either $0$ or the matching coordinate of $A.$"
>}}

### Write the distance formula in three dimensions

{{< fillin
  question="Consider a rectangular box with one of the vertices at the origin $O.$ If point $A(2,3,5)$ is the opposite vertex to the origin, then find the length of the diagonal of the box determined by the vertices $O$ and $A.$"
  answer="\sqrt{38}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{38}$"
  hint="The diagonal is the distance from $(0,0,0)$ to $A.$"
>}}

{{< fillin
  question="Consider the points $A(2,\alpha,0),$ $B(0,1,\beta),$ and $C(1,1,\beta),$ where $\alpha$ and $\beta$ are negative real numbers, such that $\lVert\overrightarrow{OA}-\overrightarrow{OB}+\overrightarrow{OC}\rVert=\lVert\overrightarrow{OB}\rVert=4.$ Find $\alpha.$"
  answer="-\sqrt{7}"
  answerForm="simplified-radical"
  answerDisplay="$\alpha=-\sqrt{7}$"
  hint="Combine the three vectors component by component, then set the square of the magnitude equal to $16$ and keep the negative solution."
>}}

{{< fillin
  question="Consider the points $A(2,\alpha,0),$ $B(0,1,\beta),$ and $C(1,1,\beta),$ where $\alpha$ and $\beta$ are negative real numbers, such that $\lVert\overrightarrow{OA}-\overrightarrow{OB}+\overrightarrow{OC}\rVert=\lVert\overrightarrow{OB}\rVert=4.$ Find $\beta.$"
  answer="-\sqrt{15}"
  answerForm="simplified-radical"
  answerDisplay="$\beta=-\sqrt{15}$"
  hint="Only $\beta$ is unknown in $\lVert\overrightarrow{OB}\rVert=4.$"
>}}

### Write the equations for simple planes and spheres

{{< fillin
  question="Write the equation of the plane passing through point $(1,1,1)$ that is parallel to the $xy$-plane."
  answer="z=1"
  answerForm="solved:z decimal"
  answerDisplay="$z=1$"
  hint="Which coordinate stays the same at every point of a plane parallel to the $xy$-plane?"
>}}

{{< fillin
  question="Find an equation of the plane passing through points $(1,-3,-2),$ $(0,3,-2),$ and $(1,0,-2).$"
  answer="z=-2"
  answerForm="solved:z decimal"
  answerDisplay="$z=-2$"
  hint="Look for the coordinate that all three points share."
>}}

{{< fillin
  question="Find an equation of the sphere in standard form that satisfies the given conditions: center $C(-1,7,4)$ and radius $4.$"
  answer="(x+1)^2+(y-7)^2+(z-4)^2=16"
  answerForm="circle-standard-form"
  answerDisplay="$(x+1)^2+(y-7)^2+(z-4)^2=16$"
  hint="Subtract each coordinate of the center from its variable, and square the radius on the right side."
>}}

{{< fillin
  question="Find an equation of the sphere in standard form that satisfies the given conditions: diameter $PQ,$ where $P(-1,5,7)$ and $Q(-5,2,9).$"
  answer="(x+3)^2+(y-3.5)^2+(z-8)^2=\frac{29}{4}"
  answerForm="circle-standard-form"
  answerDisplay="$(x+3)^2+(y-3.5)^2+(z-8)^2=\tfrac{29}{4}$"
  hint="The center is the midpoint of the diameter, and the radius is half its length."
>}}

{{< fillin
  question="Find the center of the sphere with the equation $x^2+y^2+z^2-4z+3=0,$ given in general form."
  answer="(0,0,2)"
  answerForm="decimal"
  answerDisplay="$C(0,0,2)$"
  hint="Complete the square in $z.$"
>}}

{{< fillin
  question="Find the radius of the sphere with the equation $x^2+y^2+z^2-4z+3=0,$ given in general form."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Once the square in $z$ is complete, the constant on the right side is the square of the radius."
>}}

### Perform vector operations in $\mathbb{R}^3$

{{< fillin
  question="Express vector $\overrightarrow{PQ}$ with the initial point at $P(3,0,2)$ and the terminal point at $Q(-1,-1,4).$ Enter the vector in component form."
  answer="\langle -4,-1,2\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\overrightarrow{PQ}=\langle-4,-1,2\rangle$"
  hint="Subtract the coordinates of the initial point from those of the terminal point."
>}}

{{< fillin
  question="Express vector $\overrightarrow{PQ}$ with the initial point at $P(3,0,2)$ and the terminal point at $Q(-1,-1,4).$ Enter the vector using the standard unit vectors $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$."
  answer="-4i-j+2k"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{PQ}=-4\mathbf{i}-\mathbf{j}+2\mathbf{k}$"
  hint="The components are the coefficients of $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k},$ in that order."
>}}

{{< fillin
  question="Express vector $\overrightarrow{PQ}$ with the initial point at $P(-2,5,-8)$ and the terminal point at $Q,$ where $M(1,-7,4)$ is the midpoint of the line segment $PQ.$ Enter the vector in component form."
  answer="\langle 6,-24,24\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\overrightarrow{PQ}=\langle6,-24,24\rangle$"
  hint="Find $\overrightarrow{PM}$ first. How does its length compare with that of $\overrightarrow{PQ}?$"
>}}

{{< fillin
  question="Express vector $\overrightarrow{PQ}$ with the initial point at $P(-2,5,-8)$ and the terminal point at $Q,$ where $M(1,-7,4)$ is the midpoint of the line segment $PQ.$ Enter the vector using the standard unit vectors $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$."
  answer="6i-24j+24k"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{PQ}=6\mathbf{i}-24\mathbf{j}+24\mathbf{k}$"
  hint="The components are the coefficients of $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k},$ in that order."
>}}

{{< fillin
  question="Use the vectors $\mathbf{a}=\langle-1,-2,4\rangle$ and $\mathbf{b}=\langle-5,6,-7\rangle$ to find and express the vector $\mathbf{a}+\mathbf{b}$ in component form."
  answer="\langle -6,4,-3\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{a}+\mathbf{b}=\langle-6,4,-3\rangle$"
  hint="Add matching components."
>}}

{{< fillin
  question="Use the vector $\mathbf{a}=\langle-1,-2,4\rangle$ to find and express the vector $4\mathbf{a}$ in component form."
  answer="\langle -4,-8,16\rangle"
  answerForm="decimal"
  answerDisplay="$4\mathbf{a}=\langle-4,-8,16\rangle$"
  hint="The scalar multiplies every component."
>}}

{{< fillin
  question="Use the vectors $\mathbf{a}=\langle-1,-2,4\rangle$ and $\mathbf{b}=\langle-5,6,-7\rangle$ to find and express the vector $-5\mathbf{a}+3\mathbf{b}$ in component form."
  answer="\langle -10,28,-41\rangle"
  answerForm="decimal"
  answerDisplay="$-5\mathbf{a}+3\mathbf{b}=\langle-10,28,-41\rangle$"
  hint="Do the two scalar multiplications first, then add matching components."
>}}

{{< fillin
  question="Vectors $\mathbf{u}=2\mathbf{i}+3\mathbf{j}+4\mathbf{k}$ and $\mathbf{v}=-\mathbf{i}+5\mathbf{j}-\mathbf{k}$ are given. Find the magnitude of vector $\mathbf{u}-\mathbf{v}.$"
  answer="\sqrt{38}"
  answerForm="simplified-radical"
  answerDisplay="$\lVert\mathbf{u}-\mathbf{v}\rVert=\sqrt{38}$"
  hint="Subtract the vectors first, watching the signs, and then take the magnitude."
>}}

{{< fillin
  question="The vector $\mathbf{u}=2\mathbf{i}+3\mathbf{j}+4\mathbf{k}$ is given. Find the magnitude of vector $-2\mathbf{u}.$"
  answer="2\sqrt{29}"
  answerForm="simplified-radical"
  answerDisplay="$\lVert-2\mathbf{u}\rVert=2\sqrt{29}$"
  hint="A magnitude is never negative, so $\lVert k\mathbf{u}\rVert=\lvert k\rvert\,\lVert\mathbf{u}\rVert.$"
>}}

{{< fillin
  question="Vectors $\mathbf{u}=\langle2\cos t,-2\sin t,3\rangle$ and $\mathbf{v}=\langle0,0,3\rangle$ are given, where $t$ is a real number. Find the magnitude of vector $\mathbf{u}-\mathbf{v}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{u}-\mathbf{v}\rVert=2$"
  hint="Use $\cos^2t+\sin^2t=1.$"
>}}

{{< fillin
  question="The vector $\mathbf{u}=\langle2\cos t,-2\sin t,3\rangle$ is given, where $t$ is a real number. Find the magnitude of vector $-2\mathbf{u}.$"
  answer="2\sqrt{13}"
  answerForm="simplified-radical"
  answerDisplay="$\lVert-2\mathbf{u}\rVert=2\sqrt{13}$"
  hint="Find $\lVert\mathbf{u}\rVert$ with $\cos^2t+\sin^2t=1,$ then account for the scalar."
>}}

{{< fillin
  question="Find the unit vector in the direction of the vector $\mathbf{a}=3\mathbf{i}-4\mathbf{j}$ and express it using standard unit vectors."
  answer="\langle\frac{3}{5},-\frac{4}{5}\rangle"
  accept="\langle\frac{3}{5},-\frac{4}{5},0\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{5}\mathbf{i}-\tfrac{4}{5}\mathbf{j}$"
  hint="Divide each component by the magnitude of $\mathbf{a}.$"
>}}

{{< fillin
  question="Find the unit vector in the direction of the vector $\mathbf{a}=\overrightarrow{PQ},$ where $P(-2,3,1)$ and $Q(0,-4,4),$ and express it using standard unit vectors. Enter exact components."
  answer="\langle\frac{2}{\sqrt{62}},-\frac{7}{\sqrt{62}},\frac{3}{\sqrt{62}}\rangle"
  answerForm="exact"
  answerDisplay="$\tfrac{2}{\sqrt{62}}\mathbf{i}-\tfrac{7}{\sqrt{62}}\mathbf{j}+\tfrac{3}{\sqrt{62}}\mathbf{k}$"
  hint="Write $\overrightarrow{PQ}$ in component form, then divide it by its magnitude."
>}}

{{< fillin
  question="Find the unit vector in the direction of the vector $\mathbf{a}=\mathbf{u}-\mathbf{v}+\mathbf{w},$ where $\mathbf{u}=\mathbf{i}-\mathbf{j}-\mathbf{k},$ $\mathbf{v}=2\mathbf{i}-\mathbf{j}+\mathbf{k},$ and $\mathbf{w}=-\mathbf{i}+\mathbf{j}+3\mathbf{k},$ and express it using standard unit vectors. Enter exact components."
  answer="\langle-\frac{2}{\sqrt{6}},\frac{1}{\sqrt{6}},\frac{1}{\sqrt{6}}\rangle"
  answerForm="exact"
  answerDisplay="$-\tfrac{2}{\sqrt{6}}\mathbf{i}+\tfrac{1}{\sqrt{6}}\mathbf{j}+\tfrac{1}{\sqrt{6}}\mathbf{k}$"
  hint="Collect the $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$ terms of $\mathbf{a}$ separately before you find its magnitude."
>}}

{{< multiplechoice
  question="Determine whether $\overrightarrow{AB}$ and $\overrightarrow{PQ}$ are equivalent vectors, where $A(1,1,1),$ $B(3,3,3),$ $P(1,4,5),$ and $Q(3,6,7).$"
  answer="equivalent"
  hint="Write both vectors in component form and compare."
>}}
equivalent
not equivalent
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether $\overrightarrow{AB}$ and $\overrightarrow{PQ}$ are equivalent vectors, where $A(2,0,1),$ $B(5,1,3),$ $P(1,1,1),$ and $Q(4,2,-1).$"
  answer="not equivalent"
  hint="Write both vectors in component form and compare."
>}}
equivalent
not equivalent
{{< /multiplechoice >}}

{{< fillin
  question="Find vector $\mathbf{u}$ with magnitude $\lVert\mathbf{u}\rVert=10,$ where $\mathbf{v}=\langle7,-1,3\rangle$ and $\mathbf{u}$ and $\mathbf{v}$ have the same direction. Enter exact components."
  answer="\langle\frac{70}{\sqrt{59}},-\frac{10}{\sqrt{59}},\frac{30}{\sqrt{59}}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{u}=\left\langle\tfrac{70}{\sqrt{59}},-\tfrac{10}{\sqrt{59}},\tfrac{30}{\sqrt{59}}\right\rangle$"
  hint="Find the unit vector in the direction of $\mathbf{v},$ then scale it to the magnitude you need."
>}}

{{< fillin
  question="Find vector $\mathbf{u}$ with magnitude $\lVert\mathbf{u}\rVert=2,$ where $\mathbf{v}=\langle2\sin t,2\cos t,1\rangle$ and $\mathbf{u}$ and $\mathbf{v}$ have opposite directions for any $t,$ where $t$ is a real number. Enter exact components."
  answer="\langle-\frac{4}{\sqrt{5}}\sin t,-\frac{4}{\sqrt{5}}\cos t,-\frac{2}{\sqrt{5}}\rangle"
  answerDisplay="$\mathbf{u}=\left\langle-\tfrac{4}{\sqrt{5}}\sin t,-\tfrac{4}{\sqrt{5}}\cos t,-\tfrac{2}{\sqrt{5}}\right\rangle$"
  hint="The magnitude of $\mathbf{v}$ does not depend on $t.$ A negative scalar reverses the direction."
>}}

{{< fillin
  question="Determine a vector of magnitude $5$ in the direction of vector $\overrightarrow{AB},$ where $A(2,1,5)$ and $B(3,4,-7).$ Enter exact components."
  answer="\langle\frac{5}{\sqrt{154}},\frac{15}{\sqrt{154}},-\frac{60}{\sqrt{154}}\rangle"
  answerForm="exact"
  answerDisplay="$\left\langle\tfrac{5}{\sqrt{154}},\tfrac{15}{\sqrt{154}},-\tfrac{60}{\sqrt{154}}\right\rangle$"
  hint="Divide $\overrightarrow{AB}$ by its magnitude, then multiply by the magnitude you need."
>}}

{{< fillin
  question="A force $\mathbf{F}$ of $50\text{ N}$ acts on a particle in the direction of the vector $\overrightarrow{OP},$ where $P(3,4,0).$ Express the force as a vector in component form. Enter the components in newtons."
  answer="\langle 30,40,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{F}=\langle30,40,0\rangle$"
  hint="Scale the unit vector in the direction of $\overrightarrow{OP}$ to the magnitude of the force."
>}}

{{< fillin
  question="A force $\mathbf{F}$ of $50\text{ N}$ acts on a particle in the direction of the vector $\overrightarrow{OP},$ where $P(3,4,0).$ Find the angle between force $\mathbf{F}$ and the positive direction of the $x$-axis. Enter the angle in degrees, rounded to the nearest integer."
  answer="53"
  answerForm="decimal"
  answerDisplay="$53^\circ$"
  hint="The force lies in the $xy$-plane, so a right triangle with legs $3$ and $4$ gives the angle."
>}}

{{< fillin
  question="If $\mathbf{F}$ is a force that moves an object from point $P_1(x_1,y_1,z_1)$ to another point $P_2(x_2,y_2,z_2),$ then the displacement vector is defined as $\mathbf{D}=(x_2-x_1)\mathbf{i}+(y_2-y_1)\mathbf{j}+(z_2-z_1)\mathbf{k}.$ A metal container is lifted $10$ m vertically by a constant force $\mathbf{F}.$ Express the displacement vector $\mathbf{D}$ by using standard unit vectors. Take the positive $z$-axis to point up, and enter the components in meters."
  answer="\langle 0,0,10\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{D}=10\mathbf{k}$"
  hint="Which coordinates of the container change when it is lifted straight up?"
>}}

{{< fillin
  question="The sum of the forces acting on an object is called the *resultant* or *net force.* An object is said to be in static equilibrium if the resultant force of the forces that act on it is zero. Let $\mathbf{F}_1=\langle10,6,3\rangle,$ $\mathbf{F}_2=\langle0,4,9\rangle,$ and $\mathbf{F}_3=\langle10,-3,-9\rangle$ be three forces acting on a box. Find the force $\mathbf{F}_4$ acting on the box such that the box is in static equilibrium. Express the answer in component form."
  answer="\langle -20,-7,-3\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{F}_4=\langle-20,-7,-3\rangle$"
  hint="Add the three given forces. The fourth force must cancel their sum."
>}}

The force of gravity $\mathbf{F}$ acting on an object is given by $\mathbf{F}=m\mathbf{g},$ where $m$ is the mass of the object (expressed in kilograms) and $\mathbf{g}$ is acceleration resulting from gravity, with $\lVert\mathbf{g}\rVert=9.8$ N/kg. A 2-kg disco ball hangs by a chain from the ceiling of a room. Take the positive $z$-axis to point up.

{{< fillin
  question="For the 2-kg disco ball above, with $\lVert\mathbf{g}\rVert=9.8$ N/kg, find the force of gravity $\mathbf{F}$ acting on the disco ball. Express the answer using standard unit vectors, with the positive $z$-axis pointing up. Enter the components in newtons."
  answer="\langle 0,0,-19.6\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{F}=-19.6\mathbf{k}$"
  hint="Gravity pulls straight down. Its magnitude is the mass times $\lVert\mathbf{g}\rVert.$"
>}}

{{< fillin
  question="For the 2-kg disco ball above, with $\lVert\mathbf{g}\rVert=9.8$ N/kg, find the magnitude of the force of gravity $\mathbf{F}$ acting on the disco ball. Enter the magnitude in newtons."
  answer="19.6"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{F}\rVert=19.6$ N"
  hint="Multiply the mass by $\lVert\mathbf{g}\rVert.$"
>}}

{{< fillin
  question="For the 2-kg disco ball above, with $\lVert\mathbf{g}\rVert=9.8$ N/kg, find the force of tension $\mathbf{T}$ in the chain. Express the answer using standard unit vectors, with the positive $z$-axis pointing up. Enter the components in newtons."
  answer="\langle 0,0,19.6\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{T}=19.6\mathbf{k}$"
  hint="The disco ball hangs at rest, so the tension and the force of gravity add to $\mathbf{0}.$"
>}}

{{< fillin
  question="For the 2-kg disco ball above, with $\lVert\mathbf{g}\rVert=9.8$ N/kg, find the magnitude of the force of tension $\mathbf{T}$ in the chain. Enter the magnitude in newtons."
  answer="19.6"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{T}\rVert=19.6$ N"
  hint="Two forces that cancel each other point in opposite directions. How do their magnitudes compare?"
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.2: Vectors in Three Dimensions](https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Every source figure kept on the page is recreated in one color as a figure spec on the source’s viewing angle, and the multi-panel figures are set as separate lettered panels. The hand of the right-hand-rule figure is replaced by a curved arrow labeled “fingers” and the label “thumb”, the football players by labeled points, and the figure of two linked circles is drawn from the centers its description gives, without the numbers at the ticks that the circles cross. In the figure of the sphere centered at $(10,7,4),$ the $20$ on the $x$-axis is not drawn, because that point lies inside the sphere. Cross-references to numbered figures are reworded to point to them in place. Each checkpoint is an interactive component; the checkpoint on sketching a point is asked as a choice among four drawings, and the checkpoints and exercises that say “describe and graph” ask for the description as a multiple choice and not for the graph. The checkpoint and the exercises that ask for a vector in both component form and standard unit vectors are asked as two items each, the last checkpoint restates where the receiver stands and names the unit of the components, and the line on how to enter a vector is added. Selected end-of-section exercises are adapted into interactive practice, grouped by objective, with multi-part exercises split into separate items; the box exercise is divided between two groups, a dot marks the labeled vertex in its figure, and the exercise on the points with coordinates $\alpha$ and $\beta$ is placed with the distance formula because it rests on lengths from the origin. The [T] technology marker is dropped, the photograph of the disco ball is omitted, and the lifted-container and disco-ball exercises state that the positive $z$-axis points up. One Practice item is written for this page. The printed answer to the exercise on the unit vector in the direction of $3\mathbf{i}-4\mathbf{j}$ names the unit vector $\mathbf{a},$ the letter of the given vector; the letter is dropped. Two wordings are corrected: “How was arrangement determined?” reads “How was this arrangement determined?”, and “consider the line shown” reads “consider the lines shown”; “three dimensional” is hyphenated in two places, and a stray period before a colon is dropped. The caption of the right-hand-rule figure names the three-dimensional coordinate system, where the source names the Cartesian plane. The answers to two more exercises on unit vectors are shown in standard unit vectors, as their question asks, where the source prints components.</small>
