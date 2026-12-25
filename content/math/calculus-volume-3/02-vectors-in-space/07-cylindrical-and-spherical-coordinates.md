---
title: Cylindrical and Spherical Coordinates
description: >-
  Locating points in space by cylindrical and spherical coordinates, converting
  among rectangular, cylindrical, and spherical coordinates, and identifying
  surfaces from their equations in each system — adapted from OpenStax
  Calculus Volume 3, Section 2.7.
source_section: "2.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Convert from cylindrical to rectangular coordinates.
- Convert from rectangular to cylindrical coordinates.
- Convert from spherical to rectangular coordinates.
- Convert from rectangular to spherical coordinates.
{{< /callout >}}

The Cartesian coordinate system provides a straightforward way to describe the location of points in space. Some surfaces, however, can be difficult to model with equations based on the Cartesian system. This is a familiar problem; recall that in two dimensions, polar coordinates often provide a useful alternative system for describing the location of a point in the plane, particularly in cases involving circles. In this section, we look at two different ways of describing the location of points in space, both of them based on extensions of polar coordinates. As the name suggests, cylindrical coordinates are useful for dealing with problems involving cylinders, such as calculating the volume of a round water tank or the amount of oil flowing through a pipe. Similarly, spherical coordinates are useful for dealing with problems involving spheres, such as finding the volume of domed structures.

## Cylindrical Coordinates

When we expanded the traditional Cartesian coordinate system from two dimensions to three, we simply added a new axis to model the third dimension. Starting with polar coordinates, we can follow this same process to create a new three-dimensional coordinate system, called the cylindrical coordinate system. In this way, cylindrical coordinates provide a natural extension of polar coordinates to three dimensions.

{{< callout type="info" >}}
**Definition.** In the **cylindrical coordinate system**, a point in space (shown in the figure below) is represented by the ordered triple $(r,\theta,z),$ where

- $(r,\theta)$ are the polar coordinates of the point’s projection in the $xy$-plane
- $z$ is the usual $z$-coordinate in the Cartesian coordinate system
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The first octant with a point P above the xy-plane. In the xy-plane a right triangle has one leg, labeled x, along the x-axis, a second leg, labeled y, parallel to the y-axis, and its hypotenuse, labeled r, from the origin to the point directly below P. The angle at the origin between the x-axis and r is labeled θ. A dashed vertical segment labeled z joins the end of r to P, which is labeled P(x, y, z) and P(r, θ, z).","unit":40,"projection":{"x":[241,0.62],"y":[-3.3,1.02],"z":[90,1]},"axes":{"x":[0,5.9],"y":[0,8.4],"z":[0,6.9]},"segments":[{"from":[0,0,0],"to":[4.87,0,0],"width":"heavy","label":"x","italic":true,"labelOffset":[-10,-4]},{"from":[4.87,0,0],"to":[4.87,8.44,0],"width":"heavy","label":"y","italic":true,"labelOffset":[-4,18]},{"from":[0,0,0],"to":[4.87,8.44,0],"width":"heavy","label":"r","italic":true,"labelOffset":[4,-9]},{"from":[4.87,8.44,0],"to":[4.87,8.44,7.45],"dashed":true,"label":"z","italic":true,"labelAt":0.3,"labelOffset":[10,4]}],"angles":[{"from":[1,0,0],"to":[4.87,8.44,0],"r":1.15,"label":"θ","arrows":"end","labelOffset":[0,14]},{"at":[4.87,0,0],"from":[-1,0,0],"to":[0,1,0],"r":0.55,"rightAngle":true},{"at":[4.87,8.44,0],"from":[0,0,1],"to":[-4.87,-8.44,0],"r":0.45,"rightAngle":true}],"points":[{"at":[4.87,8.44,7.45]}],"texts":[{"at":[4.87,8.44,7.45],"text":"P(x, y, z)","italic":true,"dx":-4,"dy":-32},{"at":[4.87,8.44,7.45],"text":"P(r, θ, z)","italic":true,"dx":-4,"dy":-13}]}
{{< /apfigure >}}

*The right triangle lies in the $xy$-plane. The length of the hypotenuse is $r$ and $\theta$ is the measure of the angle formed by the positive $x$-axis and the hypotenuse. The $z$-coordinate describes the location of the point above or below the $xy$-plane.*

In the $xy$-plane, the right triangle shown in the figure above provides the key to transformation between cylindrical and Cartesian, or rectangular, coordinates.

{{< callout type="info" >}}
**Conversion between Cylindrical and Cartesian Coordinates**

The rectangular coordinates $(x,y,z)$ and the cylindrical coordinates $(r,\theta,z)$ of a point are related as follows:

$$\begin{array}{rcll} x &=& r\cos\theta & \quad\text{These equations are used to convert from} \\[4pt] y &=& r\sin\theta & \quad\text{cylindrical coordinates to rectangular} \\[4pt] z &=& z & \quad\text{coordinates.} \end{array}$$

and

$$\begin{array}{rcll} r^2 &=& x^2+y^2 & \quad\text{These equations are used to convert from} \\[4pt] \tan\theta &=& \tfrac{y}{x} & \quad\text{rectangular coordinates to cylindrical} \\[4pt] z &=& z & \quad\text{coordinates.} \end{array}$$
{{< /callout >}}

As when we discussed conversion from rectangular coordinates to polar coordinates in two dimensions, it should be noted that the equation $\tan\theta=\tfrac{y}{x}$ has an infinite number of solutions. However, if we restrict $\theta$ to values between $0$ and $2\pi,$ then we can find a unique solution based on the quadrant of the $xy$-plane in which original point $(x,y,z)$ is located. Note that if $x=0,$ then the value of $\theta$ is either $\tfrac{\pi}{2},$ $\tfrac{3\pi}{2},$ or $0,$ depending on the value of $y.$

Notice that these equations are derived from properties of right triangles. To make this easy to see, consider point $P$ in the $xy$-plane with rectangular coordinates $(x,y,0)$ and with cylindrical coordinates $(r,\theta,0),$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The point P in the first quadrant of the xy-plane, labeled P(x, y, 0) and P(r, θ, 0). A segment labeled r joins the origin to P, a segment labeled x runs along the x-axis, and a vertical segment labeled y rises from the x-axis to P. The angle at the origin is labeled θ.","xMin":-1.9,"xMax":5,"yMin":-1.2,"yMax":4.2,"unit":50,"grid":false,"segments":[{"from":[0,0],"to":[3,3]},{"from":[0,0],"to":[3,0]},{"from":[3,0],"to":[3,3]}],"points":[{"at":[3,3]}],"texts":[{"at":[2.9,3.75],"text":"P(x, y, 0)","italic":true},{"at":[2.9,3.28],"text":"P(r, θ, 0)","italic":true},{"at":[1.35,1.75],"text":"r","italic":true,"anchor":"middle"},{"at":[1.5,-0.32],"text":"x","italic":true,"anchor":"middle"},{"at":[3.15,1.4],"text":"y","italic":true},{"at":[0.5,0.15],"text":"θ","italic":true}]}
{{< /apfigure >}}

*The Pythagorean theorem provides equation $r^2=x^2+y^2.$ Right-triangle relationships tell us that $x=r\cos\theta,$ $y=r\sin\theta,$ and $\tan\theta=y/x.$*

Let’s consider the differences between rectangular and cylindrical coordinates by looking at the surfaces generated when each of the coordinates is held constant. If $c$ is a constant, then in rectangular coordinates, surfaces of the form $x=c,$ $y=c,$ or $z=c$ are all planes. Planes of these forms are parallel to the $yz$-plane, the $xz$-plane, and the $xy$-plane, respectively. When we convert to cylindrical coordinates, the $z$-coordinate does not change. Therefore, in cylindrical coordinates, surfaces of the form $z=c$ are planes parallel to the $xy$-plane. Now, let’s think about surfaces of the form $r=c.$ The points on these surfaces are at a fixed distance from the $z$-axis. In other words, these surfaces are vertical circular cylinders. Last, what about $\theta=c?$ The points on a surface of the form $\theta=c$ are at a fixed angle from the $x$-axis, which gives us a half-plane that starts at the $z$-axis (see the two sets of figures below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the three coordinate axes with unit ticks and a vertical plane parallel to the yz-plane that crosses the positive x-axis.","texts":[{"at":[0,0,-4.1],"text":"(a) \\mathit{x} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[2,-3,-3.5],"u":[0,6,0],"v":[0,0,7]}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the three coordinate axes with unit ticks and a vertical plane parallel to the xz-plane that crosses the positive y-axis.","texts":[{"at":[0,0,-4.1],"text":"(b) \\mathit{y} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[-3,2,-3.5],"u":[6,0,0],"v":[0,0,7]}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): the three coordinate axes with unit ticks and a horizontal plane above the xy-plane.","texts":[{"at":[0,0,-4.1],"text":"(c) \\mathit{z} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[-3,-3,2.2],"u":[6,0,0],"v":[0,6,0]}]}
{{< /apfigure >}}

*In rectangular coordinates, (a) surfaces of the form $x=c$ are planes parallel to the $yz$-plane, (b) surfaces of the form $y=c$ are planes parallel to the $xz$-plane, and (c) surfaces of the form $z=c$ are planes parallel to the $xy$-plane.*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the three coordinate axes with unit ticks and a vertical circular cylinder around the z-axis.","texts":[{"at":[0,0,-4.1],"text":"(a) \\mathit{r} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"quadrics":[{"kind":"cylinder","r":2.1,"from":-3.5,"to":3.5}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the three coordinate axes with unit ticks and a vertical half-plane with one edge on the z-axis. An arc in the xy-plane from the positive x-axis to the half-plane is labeled c.","texts":[{"at":[0,0,-4.1],"text":"(b) \\mathit{θ} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[0,0,-3.5],"u":[0.776,2.898,0],"v":[0,0,7]}],"angles":[{"from":[1,0,0],"to":[0.776,2.898,0],"r":1.6,"label":"c","italic":true,"labelOffset":[-16,13]}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): the three coordinate axes with unit ticks and a horizontal plane above the xy-plane.","texts":[{"at":[0,0,-4.1],"text":"(c) \\mathit{z} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[-3,-3,2.2],"u":[6,0,0],"v":[0,6,0]}]}
{{< /apfigure >}}

*In cylindrical coordinates, (a) surfaces of the form $r=c$ are vertical cylinders of radius $c,$ (b) surfaces of the form $\theta=c$ are half-planes at angle $c$ from the $x$-axis, and (c) surfaces of the form $z=c$ are planes parallel to the $xy$-plane.*

### Example: Converting from Cylindrical to Rectangular Coordinates

Plot the point with cylindrical coordinates $\left(4,\tfrac{2\pi}{3},-2\right)$ and express its location in rectangular coordinates.

**Solution**

Conversion from cylindrical to rectangular coordinates requires a simple application of the equations listed in Conversion between Cylindrical and Cartesian Coordinates:

$$\begin{array}{rcl} x &=& r\cos\theta=4\cos\tfrac{2\pi}{3}=-2 \\[4pt] y &=& r\sin\theta=4\sin\tfrac{2\pi}{3}=2\sqrt{3} \\[4pt] z &=& -2. \end{array}$$

The point with cylindrical coordinates $\left(4,\tfrac{2\pi}{3},-2\right)$ has rectangular coordinates $(-2,2\sqrt{3},-2)$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes with unit ticks and a faint grid on the xy-plane. From the origin a segment labeled r = 4 runs in the xy-plane; the arc from the positive x-axis around to it is labeled θ = 2π/3. From its end a vertical segment labeled z = −2 drops two units to the plotted point.","unit":24,"projection":{"x":[200,1],"y":[-9,1],"z":[90,1.1]},"planes":[{"z":0,"within":{"x":[-6.001,6.001],"y":[-6.001,6.001],"z":[-1,1]},"mesh":1,"fill":false,"stroke":false}],"axes":{"x":{"from":-6,"to":7.6,"tickStep":1},"y":{"from":-6,"to":7.4,"tickStep":1},"z":{"from":-5.6,"to":5.8,"tickStep":1}},"segments":[{"from":[0,0,0],"to":[-2,"2sqrt(3)",0],"width":"heavy","label":"r = 4","italic":true,"labelAt":0.6,"labelOffset":[6,-12]},{"from":[-2,"2sqrt(3)",0],"to":[-2,"2sqrt(3)",-2],"width":"heavy","label":"z = −2","italic":true,"labelAt":0.3,"labelOffset":[10,0]}],"angles":[{"from":[1,0,0],"to":[-2,"2sqrt(3)",0],"r":2.2,"label":"θ = 2π/3","italic":true,"labelOffset":[28,26]}],"points":[{"at":[-2,"2sqrt(3)",-2]}]}
{{< /apfigure >}}

*The projection of the point in the $xy$-plane is 4 units from the origin. The line from the origin to the point’s projection forms an angle of $\tfrac{2\pi}{3}$ with the positive $x$-axis. The point lies $2$ units below the $xy$-plane.*

{{< fillin
  question="Point $R$ has cylindrical coordinates $\left(5,\tfrac{\pi}{6},4\right).$ Plot $R$ and describe its location in space using rectangular, or Cartesian, coordinates. Enter $(x,y,z).$"
  answer="(\frac{5\sqrt{3}}{2},\frac{5}{2},4)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\left(\tfrac{5\sqrt{3}}{2},\tfrac{5}{2},4\right)$"
  hint="The first two components match the polar coordinates of the point in the $xy$-plane."
>}}

If this process seems familiar, it is with good reason. This is exactly the same process that we followed in [Parametric Equations and Polar Coordinates](/math/calculus-volume-3/01-parametric-equations-and-polar-coordinates/) to convert from polar coordinates to two-dimensional rectangular coordinates.

### Example: Converting from Rectangular to Cylindrical Coordinates

Convert the rectangular coordinates $(1,-3,5)$ to cylindrical coordinates.

**Solution**

Use the second set of equations from Conversion between Cylindrical and Cartesian Coordinates to translate from rectangular to cylindrical coordinates:

$$\begin{array}{rcl} r^2 &=& x^2+y^2 \\[4pt] r &=& \pm\sqrt{1^2+(-3)^2}=\pm\sqrt{10}. \end{array}$$

We choose the positive square root, so $r=\sqrt{10}.$ Now, we apply the formula to find $\theta.$ In this case, $y$ is negative and $x$ is positive, which means we must select the value of $\theta$ between $\tfrac{3\pi}{2}$ and $2\pi\text{:}$

$$\begin{array}{rcl} \tan\theta &=& \tfrac{y}{x}=\tfrac{-3}{1} \\[4pt] \theta &=& \arctan(-3)+2\pi\approx5.03\ \text{rad}. \end{array}$$

In this case, the $z$-coordinates are the same in both rectangular and cylindrical coordinates:

$$z=5.$$

The point with rectangular coordinates $(1,-3,5)$ has cylindrical coordinates approximately equal to $(\sqrt{10},5.03,5).$

{{< fillin
  question="Convert point $(-8,8,-7)$ from Cartesian coordinates to cylindrical coordinates. Enter $(r,\theta,z)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(8\sqrt{2},\frac{3\pi}{4},-7)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(8\sqrt{2},\tfrac{3\pi}{4},-7\right)$"
  hint="$r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}$"
>}}

The use of cylindrical coordinates is common in fields such as physics. Physicists studying electrical charges and the capacitors used to store these charges have discovered that these systems sometimes have a cylindrical symmetry. These systems have complicated modeling equations in the Cartesian coordinate system, which make them difficult to describe and analyze. The equations can often be expressed in more simple terms using cylindrical coordinates. For example, the cylinder described by equation $x^2+y^2=25$ in the Cartesian system can be represented by cylindrical equation $r=5.$

### Example: Identifying Surfaces in the Cylindrical Coordinate System

Describe the surfaces with the given cylindrical equations.

a. $\theta=\tfrac{\pi}{4}$

b. $r^2+z^2=9$

c. $z=r$

**Solution**

a. When the angle $\theta$ is held constant while $r$ and $z$ are allowed to vary, the result is a half-plane (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"A vertical half-plane, ruled with a grid, whose edge is the z-axis. An arc in the xy-plane from the positive x-axis to the foot of the half-plane is labeled θ = π/4. The y-axis is dashed where the half-plane hides it.","unit":40,"projection":{"x":[250.3,0.62],"y":[-9.7,1.35],"z":[90,0.9]},"axes":{"x":[0,7.4],"y":[0,4.6],"z":[0,8.3]},"planes":[{"normal":[1,-1,0],"d":0,"within":{"x":[0,4],"y":[0,4],"z":[0,7.6]},"mesh":0.5}],"angles":[{"from":[1,0,0],"to":[1,1,0],"r":2.6,"label":"θ = π/4","italic":true,"labelOffset":[-2,17]}]}
{{< /apfigure >}}

*In polar coordinates, the equation $\theta=\pi/4$ describes the ray extending diagonally through the first quadrant. In three dimensions, this same equation describes a half-plane.*

*Source note:* The source’s figure draws the whole plane, on both sides of the $z$-axis; the half-plane its text describes is drawn here.

b. Substitute $r^2=x^2+y^2$ into equation $r^2+z^2=9$ to express the rectangular form of the equation: $x^2+y^2+z^2=9.$ This equation describes a sphere centered at the origin with radius $3$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere centered at the origin, ruled with circles of latitude and longitude. It meets the positive z-axis at (0, 0, 3) and the positive y-axis at (0, 3, 0). The axes are dashed inside it.","unit":42,"projection":{"azimuth":27,"elevation":17},"axes":{"x":[-7.0,7.2],"y":[-3.9,4.5],"z":[-3.9000000000000004,4.017]},"quadrics":[{"kind":"sphere","r":3,"mesh":[24,12]}],"texts":[{"at":[0,0,3],"text":"(0, 0, 3)","dx":8,"dy":-14},{"at":[0,3,0],"text":"(0, 3, 0)","dx":22,"dy":-10}],"points":[{"at":[0,0,3]},{"at":[0,3,0]}]}
{{< /apfigure >}}

*The sphere centered at the origin with radius $3$ can be described by the cylindrical equation $r^2+z^2=9.$*

c. To describe the surface defined by equation $z=r,$ it is useful to examine traces parallel to the $xy$-plane. For example, the trace in plane $z=1$ is circle $r=1,$ the trace in plane $z=3$ is circle $r=3,$ and so on. Each trace is a circle. As the value of $z$ increases, the radius of the circle also increases. Because $r\ge0,$ the value of $z$ is never negative, so the resulting surface is a half-cone that opens upward from the origin (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"A half-cone that opens upward around the z-axis from its vertex at the origin, ruled with circles and straight lines, on axes with unit ticks.","unit":36,"projection":{"x":[198,0.83],"y":[-13.6,1.1],"z":[90,0.97]},"axes":{"x":{"from":-2.6,"to":3.9,"tickStep":1},"y":{"from":-1.8,"to":4.9,"tickStep":1},"z":{"from":-2.4,"to":5.6,"tickStep":1}},"quadrics":[{"kind":"cone","a":1,"b":1,"c":1,"from":0,"to":4,"mesh":[24,4]}]}
{{< /apfigure >}}

*The traces in planes parallel to the $xy$-plane are circles. The radius of the circles increases as $z$ increases.*

*Source note:* The source calls this surface a cone and draws a second part below the $xy$-plane. That part has $r=-z$ and appears only if $r$ is allowed to be negative; with $r\ge0,$ as in part a, the surface is the upper half-cone drawn here.

{{< multiplechoice
  question="Describe the surface with cylindrical equation $r=6.$ Which kind of surface is it?"
  answer="cylinder"
  hint="The $\theta$ and $z$ components of points on the surface can take any value."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

## Spherical Coordinates

In the Cartesian coordinate system, the location of a point in space is described using an ordered triple in which each coordinate represents a distance. In the cylindrical coordinate system, location of a point in space is described using two distances $(r\ \text{and}\ z)$ and an angle measure $(\theta).$ In the spherical coordinate system, we again use an ordered triple to describe the location of a point in space. In this case, the triple describes one distance and two angles. Spherical coordinates make it simple to describe a sphere, just as cylindrical coordinates make it easy to describe a cylinder. Grid lines for spherical coordinates are based on angle measures, like those for polar coordinates.

{{< callout type="info" >}}
**Definition.** In the **spherical coordinate system**, a point $P$ in space (shown in the figure below) is represented by the ordered triple $(\rho,\theta,\varphi)$ where

- $\rho$ (the Greek letter rho) is the distance between $P$ and the origin $(\rho\ne0);$
- $\theta$ is the same angle used to describe the location in cylindrical coordinates;
- $\varphi$ (the Greek letter phi) is the angle formed by the positive $z$-axis and line segment $\overline{OP},$ where $O$ is the origin and $0\le\varphi\le\pi.$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The first octant with a point labeled P(x, y, z) and P(ρ, θ, φ). A segment labeled ρ joins the origin to P, and the angle from the positive z-axis to it is labeled φ. A dashed segment labeled r in the xy-plane runs from the origin to the point directly below P, and the angle from the positive x-axis to it is labeled θ. A dashed vertical segment labeled z joins the end of r to P at a right angle to r.","unit":40,"projection":{"x":[241,0.62],"y":[-3.5,1.02],"z":[90,0.72]},"axes":{"x":[0,5.9],"y":[0,8.4],"z":[0,11]},"segments":[{"from":[0,0,0],"to":[4.87,8.44,7.45],"width":"heavy","label":"ρ","italic":true,"labelOffset":[-6,-8]},{"from":[0,0,0],"to":[4.87,8.44,0],"dashed":true,"label":"r","italic":true,"labelOffset":[-4,18]},{"from":[4.87,8.44,0],"to":[4.87,8.44,7.45],"dashed":true,"label":"z","italic":true,"labelAt":0.3,"labelOffset":[10,4]}],"angles":[{"from":[0,0,1],"to":[4.87,8.44,7.45],"r":1.3,"label":"φ","arrows":"end","labelOffset":[2,-5]},{"from":[1,0,0],"to":[4.87,8.44,0],"r":1.15,"label":"θ","arrows":"end","labelOffset":[0,14]},{"at":[4.87,8.44,0],"from":[0,0,1],"to":[-4.87,-8.44,0],"r":0.5,"rightAngle":true}],"points":[{"at":[4.87,8.44,7.45]}],"texts":[{"at":[4.87,8.44,7.45],"text":"P(x, y, z)","italic":true,"dx":4,"dy":-32},{"at":[4.87,8.44,7.45],"text":"P(ρ, θ, φ)","italic":true,"dx":4,"dy":-13}]}
{{< /apfigure >}}

*The relationship among spherical, rectangular, and cylindrical coordinates.*

By convention, the origin is represented as $(0,0,0)$ in spherical coordinates.

{{< callout type="info" >}}
**Converting among Spherical, Cylindrical, and Rectangular Coordinates**

Rectangular coordinates $(x,y,z)$ and spherical coordinates $(\rho,\theta,\varphi)$ of a point are related as follows:

$$\begin{array}{rcll} x &=& \rho\sin\varphi\cos\theta & \quad\text{These equations are used to convert from} \\[4pt] y &=& \rho\sin\varphi\sin\theta & \quad\text{spherical coordinates to rectangular} \\[4pt] z &=& \rho\cos\varphi & \quad\text{coordinates.} \end{array}$$

and

$$\begin{array}{rcll} \rho^2 &=& x^2+y^2+z^2 & \quad\text{These equations are used} \\[4pt] \tan\theta &=& \tfrac{y}{x} & \quad\text{to convert from rectangular} \\[4pt] \varphi &=& \arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right) & \quad\text{to spherical coordinates.} \end{array}$$

If a point has cylindrical coordinates $(r,\theta,z),$ then these equations define the relationship between cylindrical and spherical coordinates.

$$\begin{array}{rcll} r &=& \rho\sin\varphi & \quad\text{These equations are used to convert from} \\[4pt] \theta &=& \theta & \quad\text{spherical coordinates to cylindrical} \\[4pt] z &=& \rho\cos\varphi & \quad\text{coordinates.} \end{array}$$

and

$$\begin{array}{rcll} \rho &=& \sqrt{r^2+z^2} & \quad\text{These equations are used to convert from} \\[4pt] \theta &=& \theta & \quad\text{cylindrical coordinates to spherical} \\[4pt] \varphi &=& \arccos\left(\tfrac{z}{\sqrt{r^2+z^2}}\right) & \quad\text{coordinates.} \end{array}$$
{{< /callout >}}

The formulas to convert from spherical coordinates to rectangular coordinates may seem complex, but they are straightforward applications of trigonometry. Looking at the figure below, it is easy to see that $r=\rho\sin\varphi.$ Then, looking at the triangle in the $xy$-plane with $r$ as its hypotenuse, we have $x=r\cos\theta=\rho\sin\varphi\cos\theta.$ The derivation of the formula for $y$ is similar. The same figure also shows that $\rho^2=r^2+z^2=x^2+y^2+z^2$ and $z=\rho\cos\varphi.$ Solving this last equation for $\varphi$ and then substituting $\rho=\sqrt{r^2+z^2}$ (from the first equation) yields $\varphi=\arccos\left(\tfrac{z}{\sqrt{r^2+z^2}}\right).$ Also, note that, as before, we must be careful when using the formula $\tan\theta=\tfrac{y}{x}$ to choose the correct value of $\theta.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The first octant with a point labeled P(x, y, z), P(r, θ, z), and P(ρ, θ, φ). A segment labeled ρ joins the origin to P and makes the angle φ with the positive z-axis. Dashed segments labeled r run from the origin to the point directly below P, at the angle θ from the positive x-axis, and from the z-axis across to P at a right angle to the axis. A dashed vertical segment labeled z joins the end of the lower r to P, and the angle at P between ρ and z is also labeled φ.","unit":40,"projection":{"x":[241,0.62],"y":[-3.5,1.02],"z":[90,0.72]},"axes":{"x":[0,5.9],"y":[0,8.4],"z":[0,8.4]},"segments":[{"from":[0,0,0],"to":[4.87,8.44,7.45],"width":"heavy","label":"ρ","italic":true,"labelOffset":[-6,-8]},{"from":[0,0,0],"to":[4.87,8.44,0],"dashed":true,"label":"r","italic":true,"labelOffset":[-4,18]},{"from":[4.87,8.44,0],"to":[4.87,8.44,7.45],"dashed":true,"label":"z","italic":true,"labelAt":0.3,"labelOffset":[10,4]},{"from":[0,0,7.45],"to":[4.87,8.44,7.45],"dashed":true,"label":"r","italic":true,"labelOffset":[2,-8]}],"angles":[{"from":[0,0,1],"to":[4.87,8.44,7.45],"r":1.3,"label":"φ","arrows":"end","labelOffset":[2,-5]},{"from":[1,0,0],"to":[4.87,8.44,0],"r":1.15,"label":"θ","arrows":"end","labelOffset":[0,14]},{"at":[4.87,8.44,0],"from":[0,0,1],"to":[-4.87,-8.44,0],"r":0.5,"rightAngle":true},{"at":[0,0,7.45],"from":[0,0,-1],"to":[4.87,8.44,0],"r":0.5,"rightAngle":true},{"at":[4.87,8.44,7.45],"from":[-4.87,-8.44,-7.45],"to":[0,0,-1],"r":1.4,"label":"φ","labelOffset":[-3,12]}],"points":[{"at":[4.87,8.44,7.45]}],"texts":[{"at":[4.87,8.44,7.45],"text":"P(x, y, z)","italic":true,"dx":4,"dy":-51},{"at":[4.87,8.44,7.45],"text":"P(r, θ, z)","italic":true,"dx":4,"dy":-32},{"at":[4.87,8.44,7.45],"text":"P(ρ, θ, φ)","italic":true,"dx":4,"dy":-13}]}
{{< /apfigure >}}

*The equations that convert from one system to another are derived from right-triangle relationships.*

As we did with cylindrical coordinates, let’s consider the surfaces that are generated when each of the coordinates is held constant. Let $c$ be a constant, and consider surfaces of the form $\rho=c.$ Points on these surfaces are at a fixed distance from the origin and form a sphere. The coordinate $\theta$ in the spherical coordinate system is the same as in the cylindrical coordinate system, so surfaces of the form $\theta=c$ are half-planes, as before. Last, consider surfaces of the form $\varphi=c.$ The points on these surfaces are at a fixed angle from the $z$-axis and form a half-cone (see the figures below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the three coordinate axes with unit ticks and a sphere centered at the origin.","texts":[{"at":[0,0,-4.1],"text":"(a) \\mathit{ρ} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":28,"projection":{"azimuth":45,"elevation":20},"axes":{"x":{"from":-4.4,"to":5,"tickStep":1},"y":{"from":-4.4,"to":5,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"quadrics":[{"kind":"sphere","r":3}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the three coordinate axes with unit ticks and a vertical half-plane with one edge on the z-axis. An arc in the xy-plane from the positive x-axis to the half-plane is labeled c.","texts":[{"at":[0,0,-4.1],"text":"(b) \\mathit{θ} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"polygons":[{"corner":[0,0,-3.5],"u":[0.776,2.898,0],"v":[0,0,7]}],"angles":[{"from":[1,0,0],"to":[0.776,2.898,0],"r":1.6,"label":"c","italic":true,"labelOffset":[-16,13]}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): the three coordinate axes with unit ticks and a half-cone that opens upward around the z-axis from its vertex at the origin.","texts":[{"at":[0,0,-4.1],"text":"(c) \\mathit{φ} = \\mathit{c}","dy":44,"anchor":"middle"}],"unit":30,"projection":{"x":[198,1],"y":[-18,1],"z":[90,1]},"axes":{"x":{"from":-3.7,"to":4.2,"tickStep":1},"y":{"from":-3.7,"to":4.2,"tickStep":1},"z":{"from":-4.1,"to":4.6,"tickStep":1}},"quadrics":[{"kind":"cone","a":3,"b":3,"c":5,"from":0,"to":3.5}]}
{{< /apfigure >}}

*In spherical coordinates, surfaces of the form $\rho=c$ are spheres of radius $\rho$ (a), surfaces of the form $\theta=c$ are half-planes at an angle $\theta$ from the $x$-axis (b), and surfaces of the form $\varphi=c$ are half-cones at an angle $\varphi$ from the $z$-axis (c).*

### Example: Converting from Spherical Coordinates

Plot the point with spherical coordinates $\left(8,\tfrac{\pi}{3},\tfrac{\pi}{6}\right)$ and express its location in both rectangular and cylindrical coordinates.

**Solution**

Use the equations in Converting among Spherical, Cylindrical, and Rectangular Coordinates to translate between spherical and cylindrical coordinates (see the figure below):

$$\begin{array}{l} x=\rho\sin\varphi\cos\theta=8\sin\left(\tfrac{\pi}{6}\right)\cos\left(\tfrac{\pi}{3}\right)=8\left(\tfrac{1}{2}\right)\tfrac{1}{2}=2 \\[4pt] y=\rho\sin\varphi\sin\theta=8\sin\left(\tfrac{\pi}{6}\right)\sin\left(\tfrac{\pi}{3}\right)=8\left(\tfrac{1}{2}\right)\tfrac{\sqrt{3}}{2}=2\sqrt{3} \\[4pt] z=\rho\cos\varphi=8\cos\left(\tfrac{\pi}{6}\right)=8\left(\tfrac{\sqrt{3}}{2}\right)=4\sqrt{3}. \end{array}$$

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes with unit ticks and a faint grid on the xy-plane. A segment labeled ρ = 8 runs from the origin up to the point (8, π/3, π/6). The arc from the positive z-axis to it is labeled φ = π/6. A vertical segment drops from the point to the xy-plane, and a segment in the plane joins its foot to the origin; the arc from the positive x-axis to that segment is labeled θ = π/3.","unit":30,"projection":{"x":[248,0.6],"y":[-10,1],"z":[90,1]},"planes":[{"z":0,"within":{"x":[-6.001,6.001],"y":[-6.001,6.001],"z":[-1,1]},"mesh":1,"fill":false,"stroke":false}],"axes":{"x":{"from":-5,"to":7.6,"tickStep":1},"y":{"from":-6.4,"to":7,"tickStep":1},"z":{"from":-5.4,"to":7.6,"tickStep":1}},"segments":[{"from":[0,0,0],"to":[2,"2sqrt(3)","4sqrt(3)"],"width":"heavy","label":"ρ = 8","italic":true,"labelAt":0.32,"labelOffset":[10,6]},{"from":[0,0,0],"to":[2,"2sqrt(3)",0],"width":"heavy"},{"from":[2,"2sqrt(3)",0],"to":[2,"2sqrt(3)","4sqrt(3)"],"width":"heavy"}],"angles":[{"from":[0,0,1],"to":[2,"2sqrt(3)","4sqrt(3)"],"r":4.4},{"from":[1,0,0],"to":[2,"2sqrt(3)",0],"r":3,"label":"θ = π/3","italic":true,"labelOffset":[4,17]},{"at":[2,"2sqrt(3)",0],"from":[0,0,1],"to":[-1,"-sqrt(3)",0],"r":0.5,"rightAngle":true}],"texts":[{"at":[0,0,4.4],"text":"φ = π/6","italic":true,"dx":13,"dy":-14}],"points":[{"at":[2,"2sqrt(3)","4sqrt(3)"],"label":"(8, π/3, π/6)","labelOffset":[8,-8]}]}
{{< /apfigure >}}

*The projection of the point in the $xy$-plane is $4$ units from the origin. The line from the origin to the point’s projection forms an angle of $\pi/3$ with the positive $x$-axis. The point lies $4\sqrt{3}$ units above the $xy$-plane.*

The point with spherical coordinates $\left(8,\tfrac{\pi}{3},\tfrac{\pi}{6}\right)$ has rectangular coordinates $(2,2\sqrt{3},4\sqrt{3}).$

Finding the values in cylindrical coordinates is equally straightforward:

$$\begin{array}{rcl} r &=& \rho\sin\varphi=8\sin\tfrac{\pi}{6}=4 \\[4pt] \theta &=& \theta \\[4pt] z &=& \rho\cos\varphi=8\cos\tfrac{\pi}{6}=4\sqrt{3}. \end{array}$$

Thus, cylindrical coordinates for the point are $\left(4,\tfrac{\pi}{3},4\sqrt{3}\right).$

{{< fillin
  question="Plot the point with spherical coordinates $\left(2,-\tfrac{5\pi}{6},\tfrac{\pi}{6}\right)$ and describe its location in both rectangular and cylindrical coordinates. Enter the rectangular coordinates $(x,y,z).$"
  answer="(-\frac{\sqrt{3}}{2},-\frac{1}{2},\sqrt{3})"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\left(-\tfrac{\sqrt{3}}{2},-\tfrac{1}{2},\sqrt{3}\right)$"
  hint="The second coordinate is $\theta$ and the third is $\varphi.$ Use the quadrant in which $\theta$ ends to check the signs of $x$ and $y.$"
>}}

{{< fillin
  question="Plot the point with spherical coordinates $\left(2,-\tfrac{5\pi}{6},\tfrac{\pi}{6}\right)$ and describe its location in both rectangular and cylindrical coordinates. Enter the cylindrical coordinates $(r,\theta,z).$ Keep $\theta$ as given."
  answer="(1,-\frac{5\pi}{6},\sqrt{3})"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(1,-\tfrac{5\pi}{6},\sqrt{3}\right)$"
  hint="Two of the three cylindrical coordinates come from the right triangle whose hypotenuse is $\rho.$"
>}}

### Example: Converting from Rectangular Coordinates

Convert the rectangular coordinates $(-1,1,\sqrt{6})$ to both spherical and cylindrical coordinates.

**Solution**

Start by converting from rectangular to spherical coordinates:

$$\begin{array}{rcl} \rho^2 &=& x^2+y^2+z^2=(-1)^2+1^2+(\sqrt{6})^2=8 \\[4pt] \rho &=& 2\sqrt{2} \\[14pt] \tan\theta &=& \tfrac{1}{-1} \\[4pt] \theta &=& \arctan(-1)+\pi=\tfrac{3\pi}{4}. \end{array}$$

*Source note:* The source leaves out the $+\pi$ in the line for $\theta.$ The inverse tangent of $-1$ is $-\tfrac{\pi}{4},$ and half a turn is added to reach the quadrant of the point.

Because $(x,y)=(-1,1),$ the correct choice for $\theta$ is $\tfrac{3\pi}{4}.$

There are actually two ways to identify $\varphi.$ We can use the equation $\varphi=\arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right).$ A more simple approach, however, is to use equation $z=\rho\cos\varphi.$ We know that $z=\sqrt{6}$ and $\rho=2\sqrt{2},$ so

$$\sqrt{6}=2\sqrt{2}\cos\varphi,\ \text{so}\ \cos\varphi=\tfrac{\sqrt{6}}{2\sqrt{2}}=\tfrac{\sqrt{3}}{2}$$

and therefore $\varphi=\tfrac{\pi}{6}.$ The spherical coordinates of the point are $\left(2\sqrt{2},\tfrac{3\pi}{4},\tfrac{\pi}{6}\right).$

To find the cylindrical coordinates for the point, we need only find $r\text{:}$

$$r=\rho\sin\varphi=2\sqrt{2}\sin\left(\tfrac{\pi}{6}\right)=\sqrt{2}.$$

The cylindrical coordinates for the point are $\left(\sqrt{2},\tfrac{3\pi}{4},\sqrt{6}\right).$

### Example: Identifying Surfaces in the Spherical Coordinate System

Describe the surfaces with the given spherical equations.

a. $\theta=\tfrac{\pi}{3}$

b. $\varphi=\tfrac{5\pi}{6}$

c. $\rho=6$

d. $\rho=\sin\theta\sin\varphi$

**Solution**

a. The variable $\theta$ represents the measure of the same angle in both the cylindrical and spherical coordinate systems. Points with coordinates $\left(\rho,\tfrac{\pi}{3},\varphi\right)$ lie on the plane that forms angle $\theta=\tfrac{\pi}{3}$ with the positive $x$-axis. Because $\rho>0,$ the surface described by equation $\theta=\tfrac{\pi}{3}$ is the half-plane shown in the figure below.

{{< apfigure kind="space" >}}
{"ariaLabel":"A vertical half-plane, ruled with a grid, whose edge is the z-axis. An arc in the xy-plane from the positive x-axis to the foot of the half-plane is labeled θ = π/3. The y-axis is dashed where the half-plane hides it.","unit":34,"projection":{"x":[258.9,0.85],"y":[0,1],"z":[90,0.95]},"axes":{"x":[0,5.6],"y":[0,7.9],"z":[0,8.3]},"planes":[{"normal":["sqrt(3)",-1,0],"d":0,"within":{"x":[0,3],"y":[0,"3sqrt(3)"],"z":[0,7.5]},"mesh":0.5}],"angles":[{"from":[1,0,0],"to":[1,"sqrt(3)",0],"r":1.6,"label":"θ = π/3","italic":true,"labelOffset":[4,16]}]}
{{< /apfigure >}}

*The surface described by equation $\theta=\tfrac{\pi}{3}$ is a half-plane.*

b. Equation $\varphi=\tfrac{5\pi}{6}$ describes all points in the spherical coordinate system that lie on a line from the origin forming an angle measuring $\tfrac{5\pi}{6}$ rad with the positive $z$-axis. These points form a half-cone (see the figure below). Because there is only one value for $\varphi$ that is measured from the positive $z$-axis, we do not get the full cone (with two pieces).

{{< apfigure kind="space" >}}
{"ariaLabel":"A half-cone that opens downward around the negative z-axis from its vertex at the origin. An arc from the positive z-axis around to the side of the cone is labeled φ = 5π/6. The z-axis is dashed inside the cone.","unit":34,"projection":{"azimuth":32,"elevation":20},"axes":{"x":[-4,7],"y":[-5.4,5.6],"z":{"from":-9,"to":3,"arrows":"both"}},"quadrics":[{"kind":"cone","a":1,"b":1,"c":"sqrt(3)","from":-6.4,"to":0}],"angles":[{"from":[0,0,1],"to":[0,1,"-sqrt(3)"],"r":1.5,"label":"φ = 5π/6","italic":true,"labelOffset":[8,-4]}]}
{{< /apfigure >}}

*The equation $\varphi=\tfrac{5\pi}{6}$ describes a half-cone.*

*Source note:* The source’s figure sets the label $\varphi=\tfrac{5\pi}{6}$ on the angle between the cone and the negative $z$-axis, which is $\tfrac{\pi}{6}.$ Here the angle is marked from the positive $z$-axis, as the text measures it.

To find the equation in rectangular coordinates, use equation $\varphi=\arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right).$

$$\begin{array}{rcl} \tfrac{5\pi}{6} &=& \arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right) \\[4pt] \cos\tfrac{5\pi}{6} &=& \tfrac{z}{\sqrt{x^2+y^2+z^2}} \\[10pt] -\tfrac{\sqrt{3}}{2} &=& \tfrac{z}{\sqrt{x^2+y^2+z^2}} \\[10pt] \tfrac{3}{4} &=& \tfrac{z^2}{x^2+y^2+z^2} \\[4pt] \tfrac{3x^2}{4}+\tfrac{3y^2}{4}+\tfrac{3z^2}{4} &=& z^2 \\[4pt] \tfrac{3x^2}{4}+\tfrac{3y^2}{4}-\tfrac{z^2}{4} &=& 0. \end{array}$$

This is the equation of a cone centered on the $z$-axis. Squaring both sides brought in the upper half of the cone, so the half-cone $\varphi=\tfrac{5\pi}{6}$ is the part of this cone with $z\le0.$

*Source note:* The source calls the surface “a cone” in the caption above, and it stops at the equation of the whole cone. The caption and the last sentence here agree with the half-cone that the text and the figure describe.

c. Equation $\rho=6$ describes the set of all points $6$ units away from the origin—a sphere with radius $6$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere centered at the origin, ruled with circles of latitude and longitude. It meets the positive z-axis at (0, 0, 6) and the positive y-axis at (0, 6, 0). The axes are dashed inside it.","unit":21,"projection":{"azimuth":42.5,"elevation":21.5},"axes":{"x":[-10.5,11.1],"y":[-9.6,10.5],"z":[-7.800000000000001,8.034]},"quadrics":[{"kind":"sphere","r":6,"mesh":[24,12]}],"texts":[{"at":[0,0,6],"text":"(0, 0, 6)","dx":8,"dy":-14},{"at":[0,6,0],"text":"(0, 6, 0)","dx":38,"dy":-10}],"points":[{"at":[0,0,6]},{"at":[0,6,0]}]}
{{< /apfigure >}}

*Equation $\rho=6$ describes a sphere with radius $6.$*

d. To identify this surface, convert the equation from spherical to rectangular coordinates, using equations $y=\rho\sin\varphi\sin\theta$ and $\rho^2=x^2+y^2+z^2\text{:}$

$$\begin{array}{rcll} \rho &=& \sin\theta\sin\varphi & \\[4pt] \rho^2 &=& \rho\sin\theta\sin\varphi & \quad\text{Multiply both sides by }\rho. \\[4pt] x^2+y^2+z^2 &=& y & \quad\text{Substitute rectangular variables.} \\[4pt] x^2+y^2-y+z^2 &=& 0 & \quad\text{Subtract }y\text{ from both sides.} \\[4pt] x^2+y^2-y+\tfrac{1}{4}+z^2 &=& \tfrac{1}{4} & \quad\text{Complete the square.} \\[4pt] x^2+\left(y-\tfrac{1}{2}\right)^2+z^2 &=& \tfrac{1}{4}. & \quad\text{Write a perfect square in }y. \end{array}$$

The equation describes a sphere centered at point $\left(0,\tfrac{1}{2},0\right)$ with radius $\tfrac{1}{2}.$

{{< multiplechoice
  question="Describe the surface defined by the equation $\rho=13.$ Which kind of surface is it?"
  answer="sphere"
  hint="Think about what each component represents and what it means to hold that component constant."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< multiplechoice
  question="Describe the surface defined by the equation $\theta=\tfrac{2\pi}{3}.$ Which kind of surface is it?"
  answer="half-plane"
  hint="Think about what each component represents and what it means to hold that component constant."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< multiplechoice
  question="Describe the surface defined by the equation $\varphi=\tfrac{\pi}{4}.$ Which kind of surface is it?"
  answer="half-cone"
  hint="Think about what each component represents and what it means to hold that component constant."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

Spherical coordinates are useful in analyzing systems that have some degree of symmetry about a point, such as the volume of the space inside a domed stadium or wind speeds in a planet’s atmosphere. A sphere that has Cartesian equation $x^2+y^2+z^2=c^2$ has the simple equation $\rho=c$ in spherical coordinates.

In geography, latitude and longitude are used to describe locations on Earth’s surface, as shown in the figure below. Although the shape of Earth is not a perfect sphere, we use spherical coordinates to communicate the locations of points on Earth. Let’s assume Earth has the shape of a sphere with radius $4{,}000$ mi. We express angle measures in degrees rather than radians because latitude and longitude are measured in degrees.

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere for Earth with its equator and prime meridian drawn as circles, dashed on the far side. From the center three arrows run to the surface: one to the point where the prime meridian crosses the equator, one to another point of the equator, and one to a marked point due north of the second; an arc of a meridian joins the ends of the last two. The angle between the first two arrows is labeled Longitude, and the angle between the last two is labeled Latitude.","unit":135,"projection":{"azimuth":22,"elevation":16},"axes":{"y":{"from":-1.16,"to":1.24,"label":false},"z":{"from":-1.16,"to":1.2,"label":false}},"quadrics":[{"kind":"sphere","r":1,"fill":0.06}],"circles":[{"r":1,"plane":"xy"},{"r":1,"plane":"xz"},{"u":[0.1736,0.9848,0.0],"v":[0,0,1],"from":0,"to":32,"hidden":"show"}],"vectors":[{"to":[1.0,0.0,0.0],"hidden":"show"},{"to":[0.1736,0.9848,0.0],"hidden":"show"},{"to":[0.1473,0.8352,0.5299],"hidden":"show"}],"angles":[{"from":[1.0,0.0,0.0],"to":[0.1736,0.9848,0.0],"r":0.5},{"from":[0.1736,0.9848,0.0],"to":[0.1473,0.8352,0.5299],"r":0.62}],"points":[{"at":[0,0,0]},{"at":[0.1473,0.8352,0.5299]}],"segments":[{"from":[0.6428,0.0,0.766],"to":[0.8751,-0.5749,1.016],"width":"thin","hidden":"show"},{"from":[0.7071,-0.7071,0.0],"to":[0.8195,-0.9853,-0.42],"width":"thin","hidden":"show"},{"from":[0.1024,0.5807,0.1916],"to":[-0.1224,1.137,0.4916],"width":"thin","hidden":"show"},{"from":[0.3536,0.3536,0.0],"to":[0.0726,1.049,-0.75],"width":"thin","hidden":"show"}],"texts":[{"at":[0.8751,-0.5749,1.016],"text":"Prime Meridian","dx":0,"dy":-6,"anchor":"middle"},{"at":[0.8195,-0.9853,-0.42],"text":"Equator","dx":0,"dy":18,"anchor":"middle"},{"at":[-0.1224,1.137,0.4916],"text":"Latitude","dx":6,"dy":4,"anchor":"start"},{"at":[0.0726,1.049,-0.75],"text":"Longitude","dx":6,"dy":4,"anchor":"start"}]}
{{< /apfigure >}}

*In the latitude–longitude system, angles describe the location of a point on Earth relative to the equator and the prime meridian.*

*Source note:* In the source’s figure the arrow that longitude is measured from does not end on the near half of the prime meridian; here it does.

Let the center of Earth be the center of the sphere, with the ray from the center through the North Pole representing the positive $z$-axis. The prime meridian represents the trace of the surface as it intersects the $xz$-plane. The equator is the trace of the sphere intersecting the $xy$-plane.

### Example: Converting Latitude and Longitude to Spherical Coordinates

The latitude of Columbus, Ohio, is $40^\circ$ N and the longitude is $83^\circ$ W, which means that Columbus is $40^\circ$ north of the equator. Imagine a ray from the center of Earth through Columbus and a ray from the center of Earth through the equator directly south of Columbus. The measure of the angle formed by the rays is $40^\circ.$ In the same way, measuring from the prime meridian, Columbus lies $83^\circ$ to the west. Express the location of Columbus in spherical coordinates.

**Solution**

The radius of Earth is $4{,}000$ mi, so $\rho=4{,}000.$ The intersection of the prime meridian and the equator lies on the positive $x$-axis. Movement to the west is then described with negative angle measures, which shows that $\theta=-83^\circ.$ Because Columbus lies $40^\circ$ north of the equator, it lies $50^\circ$ south of the North Pole, so $\varphi=50^\circ.$ In spherical coordinates, Columbus lies at point $(4{,}000,-83^\circ,50^\circ).$

{{< fillin
  question="Sydney, Australia is at $34^\circ\text{S}$ and $151^\circ\text{E}.$ Assume the radius of Earth is $4{,}000$ mi. Express Sydney’s location in spherical coordinates $(\rho,\theta,\varphi).$ Enter the angles in degrees, without the degree sign, with $\theta$ positive to the east of the prime meridian and negative to the west."
  answer="(4000,151,124)"
  answerForm="decimal"
  answerDisplay="$(4{,}000,151^\circ,124^\circ)$"
  hint="Because Sydney lies south of the equator, we need to add $90^\circ$ to find the angle measured from the positive $z$-axis."
>}}

Cylindrical and spherical coordinates give us the flexibility to select a coordinate system appropriate to the problem at hand. A thoughtful choice of coordinate system can make a problem much easier to solve, whereas a poor choice can lead to unnecessarily complex calculations. In the following example, we examine several different problems and discuss how to select the best coordinate system for each one.

### Example: Choosing the Best Coordinate System

In each of the following situations, we determine which coordinate system is most appropriate and describe how we would orient the coordinate axes. There could be more than one right answer for how the axes should be oriented, but we select an orientation that makes sense in the context of the problem. *Note*: There is not enough information to set up or solve these problems; we simply select the coordinate system.

a. Find the center of gravity of a bowling ball.

b. Determine the velocity of a submarine subjected to an ocean current.

c. Calculate the pressure in a conical water tank.

d. Find the volume of oil flowing through a pipeline.

e. Determine the amount of leather required to make a football.

**Solution**

a. Clearly, a bowling ball is a sphere, so spherical coordinates would probably work best here. The origin should be located at the physical center of the ball. There is no obvious choice for how the $x$-, $y$- and $z$-axes should be oriented. Bowling balls normally have a weight block in the center. One possible choice is to align the $z$-axis with the axis of symmetry of the weight block.

b. A submarine generally moves in a straight line. There is no rotational or spherical symmetry that applies in this situation, so rectangular coordinates are a good choice. The $z$-axis should probably point upward. The $x$- and $y$-axes could be aligned to point east and north, respectively. The origin should be some convenient physical location, such as the starting position of the submarine or the location of a particular port.

c. A cone has several kinds of symmetry. In cylindrical coordinates, a cone can be represented by equation $z=kr,$ where $k$ is a constant. In spherical coordinates, we have seen that surfaces of the form $\varphi=c$ are half-cones. Last, in rectangular coordinates, elliptic cones are quadric surfaces and can be represented by equations of the form $z^2=\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}.$ In this case, we could choose any of the three. However, the equation for the surface is more complicated in rectangular coordinates than in the other two systems, so we might want to avoid that choice. In addition, we are talking about a water tank, and the depth of the water might come into play at some point in our calculations, so it might be nice to have a component that represents height and depth directly. Based on this reasoning, cylindrical coordinates might be the best choice. Choose the $z$-axis to align with the axis of the cone. The orientation of the other two axes is arbitrary. The origin should be the bottom point of the cone.

d. A pipeline is a cylinder, so cylindrical coordinates would be the best choice. In this case, however, we would likely choose to orient our $z$-axis with the center axis of the pipeline. The $x$-axis could be chosen to point straight downward or to some other logical direction. The origin should be chosen based on the problem statement. Note that this puts the $z$-axis in a horizontal orientation, which is a little different from what we usually do. It may make sense to choose an unusual orientation for the axes if it makes sense for the problem.

e. A football has rotational symmetry about a central axis, so cylindrical coordinates would work best. The $z$-axis should align with the axis of the ball. The origin could be the center of the ball or perhaps one of the ends. The position of the $x$-axis is arbitrary.

{{< multiplechoice
  question="Which coordinate system is most appropriate for creating a star map, as viewed from Earth?"
  answer="spherical"
  hint="What kinds of symmetry are present in this situation?"
>}}
rectangular
cylindrical
spherical
{{< /multiplechoice >}}

## Key concepts

- In the cylindrical coordinate system, a point in space is represented by the ordered triple $(r,\theta,z),$ where $(r,\theta)$ represents the polar coordinates of the point’s projection in the $xy$-plane and $z$ represents the point’s projection onto the $z$-axis.
- To convert a point from cylindrical coordinates to Cartesian coordinates, use equations $x=r\cos\theta,$ $y=r\sin\theta,$ and $z=z.$
- To convert a point from Cartesian coordinates to cylindrical coordinates, use equations $r^2=x^2+y^2,$ $\tan\theta=\tfrac{y}{x},$ and $z=z.$
- In the spherical coordinate system, a point $P$ in space is represented by the ordered triple $(\rho,\theta,\varphi),$ where $\rho$ is the distance between $P$ and the origin $(\rho\ne0),$ $\theta$ is the same angle used to describe the location in cylindrical coordinates, and $\varphi$ is the angle formed by the positive $z$-axis and line segment $\overline{OP},$ where $O$ is the origin and $0\le\varphi\le\pi.$
- To convert a point from spherical coordinates to Cartesian coordinates, use equations $x=\rho\sin\varphi\cos\theta,$ $y=\rho\sin\varphi\sin\theta,$ and $z=\rho\cos\varphi.$
- To convert a point from Cartesian coordinates to spherical coordinates, use equations $\rho^2=x^2+y^2+z^2,$ $\tan\theta=\tfrac{y}{x},$ and $\varphi=\arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right).$
- To convert a point from spherical coordinates to cylindrical coordinates, use equations $r=\rho\sin\varphi,$ $\theta=\theta,$ and $z=\rho\cos\varphi.$
- To convert a point from cylindrical coordinates to spherical coordinates, use equations $\rho=\sqrt{r^2+z^2},$ $\theta=\theta,$ and $\varphi=\arccos\left(\tfrac{z}{\sqrt{r^2+z^2}}\right).$

## Key terms

- **cylindrical coordinate system** — a way to describe a location in space with an ordered triple $(r,\theta,z),$ where $(r,\theta)$ represents the polar coordinates of the point’s projection in the $xy$-plane, and $z$ represents the point’s projection onto the $z$-axis
- **spherical coordinate system** — a way to describe a location in space with an ordered triple $(\rho,\theta,\varphi),$ where $\rho$ is the distance between $P$ and the origin $(\rho\ne0),$ $\theta$ is the same angle used to describe the location in cylindrical coordinates, and $\varphi$ is the angle formed by the positive $z$-axis and line segment $\overline{OP},$ where $O$ is the origin and $0\le\varphi\le\pi$

## Practice

### Convert from cylindrical to rectangular coordinates

Use the following figure as an aid in identifying the relationship between the rectangular, cylindrical, and spherical coordinate systems.

{{< apfigure kind="space" >}}
{"ariaLabel":"The first octant. An arrow labeled ρ runs from the origin to a point, at the angle φ from the positive z-axis. A dashed segment labeled r runs in the xy-plane from the origin to the point directly below, at the angle θ from the positive x-axis, and a parallel dashed segment joins the z-axis to the arrow’s tip. Solid segments run along the x-axis, then parallel to the y-axis to the end of r, then straight up to the tip.","unit":35,"projection":{"x":[235,0.85],"y":[-25,1.2],"z":[90,1]},"axes":{"x":[0,5.7],"y":[0,5.8],"z":[0,5.9]},"segments":[{"from":[0,0,0],"to":[2,0,0],"width":"heavy"},{"from":[2,0,0],"to":[2,4.02,0],"width":"heavy"},{"from":[2,4.02,0],"to":[2,4.02,5],"width":"heavy"},{"from":[0,0,0],"to":[2,4.02,0],"dashed":true,"label":"r","italic":true,"labelOffset":[8,-4]},{"from":[0,0,5],"to":[2,4.02,5],"dashed":true}],"vectors":[{"to":[2,4.02,5],"label":"ρ","bold":false,"italic":true,"labelAt":0.62,"labelOffset":[-5,-10]}],"angles":[{"from":[0,0,1],"to":[2,4.02,5],"r":0.8,"label":"φ","labelOffset":[3,-7]},{"from":[1,0,0],"to":[2,4.02,0],"r":0.75,"label":"θ","labelOffset":[-2,15]},{"at":[2,4.02,0],"from":[0,0,1],"to":[-2,-4.02,0],"r":0.45,"rightAngle":true}],"texts":[{"at":[0,0,0],"text":"0","dx":-8,"dy":-3,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="The cylindrical coordinates $(r,\theta,z)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point: $\left(4,\tfrac{\pi}{6},3\right).$"
  answer="(2\sqrt{3},2,3)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(2\sqrt{3},2,3)$"
  hint="Multiply $r$ by the cosine and by the sine of the angle. One coordinate does not change."
>}}

{{< fillin
  question="The cylindrical coordinates $(r,\theta,z)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point: $\left(4,\tfrac{7\pi}{6},3\right).$"
  answer="(-2\sqrt{3},-2,3)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(-2\sqrt{3},-2,3)$"
  hint="Find the quadrant in which the angle ends before you choose the signs of its cosine and sine."
>}}

{{< multiplechoice
  question="The equation $r=4$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="cylinder"
  hint="Ask which coordinates the equation leaves free, and what the points that satisfy it have in common."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $r=4$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="x^2+y^2=16"
  accept="\sqrt{x^2+y^2}=4;;y=\pm\sqrt{16-x^2};;x=\pm\sqrt{16-y^2};;y=\sqrt{16-x^2},y=-\sqrt{16-x^2};;y=-\sqrt{16-x^2},y=\sqrt{16-x^2};;x=\sqrt{16-y^2},x=-\sqrt{16-y^2};;x=-\sqrt{16-y^2},x=\sqrt{16-y^2}"
  answerDisplay="$x^2+y^2=16$"
  hint="Square both sides, then use the equation that relates $r^2$ to $x$ and $y.$"
>}}

{{< multiplechoice
  question="The equation $r^2\cos(2\theta)+z^2+1=0$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="hyperboloid of two sheets"
  hint="Convert the equation first, then compare the signs of its squared terms with the standard forms of the quadric surfaces."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $r^2\cos(2\theta)+z^2+1=0$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="-x^2+y^2-z^2=1"
  accept="y=\pm\sqrt{1+x^2+z^2};;y=\sqrt{1+x^2+z^2},y=-\sqrt{1+x^2+z^2};;y=-\sqrt{1+x^2+z^2},y=\sqrt{1+x^2+z^2};;x=\pm\sqrt{y^2-z^2-1};;x=\sqrt{y^2-z^2-1},x=-\sqrt{y^2-z^2-1};;x=-\sqrt{y^2-z^2-1},x=\sqrt{y^2-z^2-1};;z=\pm\sqrt{y^2-x^2-1};;z=\sqrt{y^2-x^2-1},z=-\sqrt{y^2-x^2-1};;z=-\sqrt{y^2-x^2-1},z=\sqrt{y^2-x^2-1}"
  answerDisplay="$-x^2+y^2-z^2=1$"
  hint="Use the double-angle identity that writes $\cos(2\theta)$ with $\cos^2\theta$ and $\sin^2\theta,$ then multiply through by $r^2.$"
>}}

{{< multiplechoice
  question="The equation $r=2\cos\theta$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="cylinder"
  hint="Describe the curve the equation gives in the $xy$-plane, then ask what the equation says about $z.$"
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $r=2\cos\theta$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="x^2-2x+y^2=0"
  accept="y=\pm\sqrt{2x-x^2};;y=\sqrt{2x-x^2},y=-\sqrt{2x-x^2};;y=-\sqrt{2x-x^2},y=\sqrt{2x-x^2};;x=1\pm\sqrt{1-y^2};;x=1+\sqrt{1-y^2},x=1-\sqrt{1-y^2};;x=1-\sqrt{1-y^2},x=1+\sqrt{1-y^2}"
  answerDisplay="$x^2-2x+y^2=0$"
  hint="Multiply both sides by $r$ so that each side can be written with $x$ and $y.$"
>}}

{{< multiplechoice
  question="The equation $r=2\sec\theta$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="plane"
  hint="Write the secant in terms of the cosine and clear the fraction before you decide."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $r=2\sec\theta$ of a surface in cylindrical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="x=2"
  answerForm="solved:x decimal"
  answerDisplay="$x=2$"
  hint="Multiply both sides by $\cos\theta,$ then look for one of the conversion equations."
>}}

### Convert from rectangular to cylindrical coordinates

{{< fillin
  question="The rectangular coordinates $(x,y,z)$ of a point are given. Find the cylindrical coordinates $(r,\theta,z)$ of the point: $(1,\sqrt{3},2).$ Enter $(r,\theta,z)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(2,\frac{\pi}{3},2)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(2,\tfrac{\pi}{3},2\right)$"
  hint="Find $r$ from $x$ and $y$ alone. The quotient $\tfrac{y}{x}$ is a tangent value from the unit circle."
>}}

{{< fillin
  question="The rectangular coordinates $(x,y,z)$ of a point are given. Find the cylindrical coordinates $(r,\theta,z)$ of the point: $(3,-3,7).$ Enter $(r,\theta,z)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(3\sqrt{2},\frac{7\pi}{4},7)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(3\sqrt{2},\tfrac{7\pi}{4},7\right)$"
  hint="Decide which quadrant the projection onto the $xy$-plane is in, and choose the angle in the stated interval that ends there."
>}}

*To enter $\rho,$ $\theta,$ or $\varphi,$ type rho, theta, or phi.*

{{< fillin
  question="The equation $x^2+y^2-16x=0$ of a surface in rectangular coordinates is given. Find an equation of the surface in cylindrical coordinates. Enter the equation in cylindrical coordinates."
  answer="r=16\cos\theta"
  accept="r^2=16r\cos\theta;;r=16\cos\theta,r=0;;r=0,r=16\cos\theta"
  answerDisplay="$r=16\cos\theta$"
  hint="Replace $x^2+y^2$ and $x$ with their cylindrical forms, then look for a common factor."
>}}

### Convert from spherical to rectangular coordinates

{{< fillin
  question="The spherical coordinates $(\rho,\theta,\varphi)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point: $(3,0,\pi).$"
  answer="(0,0,-3)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(0,0,-3)$"
  hint="Picture the direction that $\varphi$ gives, measured from the positive $z$-axis."
>}}

{{< fillin
  question="The spherical coordinates $(\rho,\theta,\varphi)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point: $\left(12,-\tfrac{\pi}{4},\tfrac{\pi}{4}\right).$"
  answer="(6,-6,6\sqrt{2})"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(6,-6,6\sqrt{2})$"
  hint="Compute $\rho\sin\varphi$ first. It is used for two of the three coordinates."
>}}

{{< multiplechoice
  question="The equation $\rho=2\cos\varphi$ of a surface in spherical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="sphere"
  hint="Multiply both sides by $\rho,$ convert, and complete the square before you decide."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $\rho=2\cos\varphi$ of a surface in spherical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="x^2+y^2+(z-1)^2=1"
  accept="z=1\pm\sqrt{1-x^2-y^2};;z=1+\sqrt{1-x^2-y^2},z=1-\sqrt{1-x^2-y^2};;z=1-\sqrt{1-x^2-y^2},z=1+\sqrt{1-x^2-y^2};;x=\pm\sqrt{2z-y^2-z^2};;x=\sqrt{2z-y^2-z^2},x=-\sqrt{2z-y^2-z^2};;x=-\sqrt{2z-y^2-z^2},x=\sqrt{2z-y^2-z^2};;y=\pm\sqrt{2z-x^2-z^2};;y=\sqrt{2z-x^2-z^2},y=-\sqrt{2z-x^2-z^2};;y=-\sqrt{2z-x^2-z^2},y=\sqrt{2z-x^2-z^2};;x=\pm\sqrt{1-y^2-(z-1)^2};;x=\sqrt{1-y^2-(z-1)^2},x=-\sqrt{1-y^2-(z-1)^2};;x=-\sqrt{1-y^2-(z-1)^2},x=\sqrt{1-y^2-(z-1)^2};;y=\pm\sqrt{1-x^2-(z-1)^2};;y=\sqrt{1-x^2-(z-1)^2},y=-\sqrt{1-x^2-(z-1)^2};;y=-\sqrt{1-x^2-(z-1)^2},y=\sqrt{1-x^2-(z-1)^2}"
  answerDisplay="$x^2+y^2+(z-1)^2=1$"
  hint="Multiply both sides by $\rho$ so that each side matches one of the conversion equations."
>}}

{{< multiplechoice
  question="The equation $\varphi=\tfrac{\pi}{2}$ of a surface in spherical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface. Which kind of surface is it?"
  answer="plane"
  hint="Picture every ray from the origin that makes this angle with the positive $z$-axis."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $\varphi=\tfrac{\pi}{2}$ of a surface in spherical coordinates is given. Find an equation of the surface in rectangular coordinates. Enter the rectangular equation."
  answer="z=0"
  answerForm="solved:z decimal"
  answerDisplay="$z=0$"
  hint="Use the conversion equation that contains $\varphi$ and no other angle."
>}}

### Convert from rectangular to spherical coordinates

{{< fillin
  question="The rectangular coordinates $(x,y,z)$ of a point are given. Find the spherical coordinates $(\rho,\theta,\varphi)$ of the point: $(4,0,0).$ Express the measure of the angles in degrees rounded to the nearest integer. Enter the angles in degrees, without the degree sign, with $0\le\theta<360.$"
  answer="(4,0,90)"
  answerForm="decimal"
  answerDisplay="$(4,0^\circ,90^\circ)$"
  hint="Locate the point on its axis, then read off the angle from the positive $x$-axis and the angle from the positive $z$-axis."
>}}

{{< fillin
  question="The rectangular coordinates $(x,y,z)$ of a point are given. Find the spherical coordinates $(\rho,\theta,\varphi)$ of the point: $(0,3,0).$ Express the measure of the angles in degrees rounded to the nearest integer. Enter the angles in degrees, without the degree sign, with $0\le\theta<360.$"
  answer="(3,90,90)"
  answerForm="decimal"
  answerDisplay="$(3,90^\circ,90^\circ)$"
  hint="The quotient $\tfrac{y}{x}$ is undefined here, so find $\theta$ from the position of the point instead."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A globe ruled with circles of latitude and longitude, seen from above the western half of the equator. Along the equator the longitudes 0°, 30°, 60°, 90°, 120°, and 150° are marked from right to left. A point north of the equator, between 60° and 90°, is labeled Washington, D.C., 39°N, 77°W.","unit":140,"projection":{"azimuth":-85,"elevation":25},"axes":false,"quadrics":[{"kind":"sphere","r":1,"mesh":[12,6],"fill":0.06}],"circles":[{"r":1,"plane":"xy","hidden":"omit"}],"points":[{"at":[0.1748,-0.7572,0.6293]}],"texts":[{"at":[0.1748,-0.7572,0.6293],"text":"Washington, D.C.","dx":-6,"dy":-26,"anchor":"middle"},{"at":[0.1748,-0.7572,0.6293],"text":"39°N, 77°W","dx":-6,"dy":-9,"anchor":"middle"},{"at":[0.0872,-0.9962,0.0],"text":"Equator","dx":0,"dy":20,"anchor":"middle"},{"at":[1.0,0.0,0.0],"text":"0°","dx":7,"dy":4,"anchor":"start"},{"at":[0.866,-0.5,0.0],"text":"30°","dx":-8,"dy":-7,"anchor":"end"},{"at":[0.5,-0.866,0.0],"text":"60°","dx":0,"dy":-7,"anchor":"middle"},{"at":[0.0,-1.0,0.0],"text":"90°","dx":0,"dy":-7,"anchor":"middle"},{"at":[-0.5,-0.866,0.0],"text":"120°","dx":0,"dy":-7,"anchor":"middle"},{"at":[-0.866,-0.5,0.0],"text":"150°","dx":16,"dy":-7,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Washington, DC, is located at $39^\circ$ N and $77^\circ$ W (see the figure above). Assume the radius of Earth is $4{,}000$ mi. Express the location of Washington, DC, in spherical coordinates $(\rho,\theta,\varphi).$ Enter the angles in degrees, without the degree sign, with $\theta$ positive to the east of the prime meridian and negative to the west."
  answer="(4000,-77,51)"
  answerForm="decimal"
  answerDisplay="$(4{,}000,-77^\circ,51^\circ)$"
  hint="Latitude is measured from the equator, but $\varphi$ is measured from the North Pole."
>}}

{{< multiplechoice
  question="The equation $x^2+y^2-3z^2=0,$ $z\ne0,$ of a surface in rectangular coordinates is given. Find an equation of the surface in spherical coordinates. Identify the surface. Which kind of surface is it?"
  answer="cone"
  hint="Look at the traces in planes parallel to the $xy$-plane, and at how their size changes with $z.$"
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $x^2+y^2-3z^2=0,$ $z\ne0,$ of a surface in rectangular coordinates is given. Find an equation of the surface in spherical coordinates. Enter the equation(s) in the form $\varphi=c.$"
  answer="\varphi=\frac{\pi}{3},\varphi=\frac{2\pi}{3}"
  answerMode="unordered"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\varphi=\tfrac{\pi}{3}$ or $\varphi=\tfrac{2\pi}{3}$"
  hint="Write $x^2+y^2$ as $\rho^2\sin^2\varphi$ and $z^2$ as $\rho^2\cos^2\varphi,$ then solve for the tangent of $\varphi.$"
>}}

{{< multiplechoice
  question="The equation $z=6$ of a surface in rectangular coordinates is given. Find an equation of the surface in spherical coordinates. Identify the surface. Which kind of surface is it?"
  answer="plane"
  hint="Ask which of $x,$ $y,$ and $z$ the equation leaves free."
>}}
plane
half-plane
sphere
cylinder
cone
half-cone
hyperboloid of one sheet
hyperboloid of two sheets
{{< /multiplechoice >}}

{{< fillin
  question="The equation $z=6$ of a surface in rectangular coordinates is given. Find an equation of the surface in spherical coordinates. Enter the equation in spherical coordinates."
  answer="\rho\cos\varphi=6"
  answerDisplay="$\rho\cos\varphi=6$"
  hint="Replace $z$ with its expression in $\rho$ and $\varphi.$"
>}}

{{< fillin
  question="The cylindrical coordinates of a point are given: $\left(1,\tfrac{\pi}{4},3\right).$ Find its associated spherical coordinates $(\rho,\theta,\varphi),$ with the measure of the angle $\varphi$ in radians rounded to four decimal places. Keep $\theta$ as given. Enter the exact value of $\rho.$"
  answer="(\sqrt{10},\frac{\pi}{4},0.3218)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(\sqrt{10},\tfrac{\pi}{4},0.3218\right)$"
  hint="Use the right triangle with legs $r$ and $z\text{:}$ its hypotenuse is $\rho,$ and $\varphi$ is the angle between the hypotenuse and the leg $z.$"
>}}

{{< fillin
  question="The cylindrical coordinates of a point are given: $\left(3,\tfrac{\pi}{2},3\right).$ Find its associated spherical coordinates $(\rho,\theta,\varphi).$ Keep $\theta$ as given. Enter exact values."
  answer="(3\sqrt{2},\frac{\pi}{2},\frac{\pi}{4})"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(3\sqrt{2},\tfrac{\pi}{2},\tfrac{\pi}{4}\right)$"
  hint="Compare the lengths of the two legs, $r$ and $z,$ of the right triangle whose hypotenuse is $\rho.$"
>}}

{{< fillin
  question="The spherical coordinates of a point are given: $\left(2,-\tfrac{\pi}{4},\tfrac{\pi}{2}\right).$ Find its associated cylindrical coordinates $(r,\theta,z).$ Keep $\theta$ as given."
  answer="(2,-\frac{\pi}{4},0)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(2,-\tfrac{\pi}{4},0\right)$"
  hint="Use $r=\rho\sin\varphi$ and $z=\rho\cos\varphi,$ and check which of the two given angles is $\varphi.$"
>}}

{{< fillin
  question="The spherical coordinates of a point are given: $\left(8,\tfrac{\pi}{3},\tfrac{\pi}{2}\right).$ Find its associated cylindrical coordinates $(r,\theta,z).$ Keep $\theta$ as given."
  answer="(8,\frac{\pi}{3},0)"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(8,\tfrac{\pi}{3},0\right)$"
  hint="Before you compute, decide from $\varphi$ whether the point is above, below, or in the $xy$-plane."
>}}

{{< multiplechoice
  question="Find the most suitable system of coordinates to describe the solid: The solid situated in the first octant with a vertex at the origin and enclosed by a cube of edge length $a,$ where $a>0$"
  answer="rectangular"
  hint="In a suitable system, each bounding surface has one coordinate held constant, or a short equation."
>}}
rectangular
cylindrical
spherical
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the most suitable system of coordinates to describe the solid: A solid inside sphere $x^2+y^2+z^2=9$ and outside cylinder $\left(x-\tfrac{3}{2}\right)^2+y^2=\tfrac{9}{4}$"
  answer="cylindrical"
  hint="Write both bounding surfaces in each system, and compare how simple the two equations are together."
>}}
rectangular
cylindrical
spherical
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use a CAS to graph the region between elliptic paraboloid $z=x^2+y^2$ and cone $x^2+y^2-z^2=0.$ Then describe the region in cylindrical coordinates. Which set of points is the region?"
  answer="$\{(r,\theta,z)\mid 0\le r\le1,\ 0\le\theta\le2\pi,\ r^2\le z\le r\}$"
  hint="Find where the two surfaces meet, then compare their heights at one value of $r$ between the axis and that circle."
>}}
$\{(r,\theta,z)\mid 0\le r\le1,\ 0\le\theta\le\pi,\ r\le z\le r^2\}$
$\{(r,\theta,z)\mid 0\le r\le1,\ 0\le\theta\le\pi,\ r^2\le z\le r\}$
$\{(r,\theta,z)\mid 0\le r\le1,\ 0\le\theta\le2\pi,\ r^2\le z\le r\}$
$\{(r,\theta,z)\mid 0\le r\le1,\ 0\le\theta\le2\pi,\ r\le z\le r^2\}$
{{< /multiplechoice >}}

{{< fillin
  question="Find the latitude and longitude of Rio de Janeiro if its spherical coordinates are $(4{,}000,-43.17^\circ,112.91^\circ).$ Enter the latitude in degrees, as a positive number."
  answer="22.91"
  answerForm="decimal"
  answerDisplay="$22.91^\circ$"
  hint="The third coordinate is measured from the North Pole. Compare it with the angle from the pole to the equator."
>}}

{{< multiplechoice
  question="Find the latitude and longitude of Rio de Janeiro if its spherical coordinates are $(4{,}000,-43.17^\circ,112.91^\circ).$ In which directions from the equator and the prime meridian are the latitude and longitude measured?"
  answer="south and west"
  hint="Compare the third coordinate with the angle from the pole to the equator, and use the sign of the second."
>}}
north and east
north and west
south and east
south and west
{{< /multiplechoice >}}

*Source note:* The source prints the third coordinate of Rio de Janeiro as $102.91^\circ.$ That angle does not agree with the source’s own answer or with the city’s position, so it is corrected here.

---

<small>This section is adapted from [Calculus Volume 3, Section 2.7: Cylindrical and Spherical Coordinates](https://openstax.org/books/calculus-volume-3/pages/2-7-cylindrical-and-spherical-coordinates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: the figures are recreated as accessible diagrams, with each multi-part figure drawn as separate panels and no continents on the two globes; the opening photographs for the coordinate-system example and the star map are omitted, and the example’s and the checkpoint’s mentions of them go with them; references to numbered figures, examples, and equations are reworded for this page, and one that pointed to the wrong figure now points to the figure that shows the relationship; the half-plane $\theta=\tfrac{\pi}{4}$ is drawn as a half-plane, the angle $\varphi=\tfrac{5\pi}{6}$ is marked from the positive $z$-axis and a stray label $\varphi$ at the lower end of that axis is left out, and on the globe the arrow that longitude is measured from ends on the prime meridian, with a note at each; $+\pi$ is added to the inverse-tangent step of the example that converts from rectangular coordinates, and the third coordinate of Rio de Janeiro is corrected in its exercise, with a note at each; the surface $z=r$ is described and drawn as a half-cone, and the surface $\varphi=\tfrac{5\pi}{6}$ is called a half-cone in its caption and told apart from the whole cone of its rectangular equation, with a note at each; the planes $x=c$ and $y=c$ and the half-plane $\theta=c$ are drawn away from the axes; the reasons beside the last example’s equations are shortened, and two pairs of equations are set one above the other; small slips in wording and punctuation are corrected; the checkpoints and the exercises are made interactive, and an exercise that asks for a kind of surface and an equation is split into two items; the plots, the graphs, the use of a computer algebra system, the descriptions of the solids as sets, and the orientation of the axes are not asked for; the answer choices are written for this page; the radius of Earth is stated in the checkpoint about Sydney; instructions for entering answers, including the range of $\theta$ and a line on typing Greek letters, are added; the source’s hint for the checkpoint on converting from spherical coordinates is replaced, and the exercises’ hints are written for this page; the technology label is dropped; exercises that fit none of the four objectives by name are placed in the last practice group; two exercises on a sphere centered at the origin, one that asks for its cylindrical equation and one that gives its spherical equation, are not asked, because an example on this page works with that surface; the longitude of Rio de Janeiro is asked only for its direction, not its number; the instruction to round $\varphi$ to four decimal places is dropped from the exercise whose angles are exact; the remaining exercises and the chapter review exercises are not included.</small>
