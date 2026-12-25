---
title: Quadric Surfaces
description: >-
  Cylinders and their rulings, traces, and the six common quadric surfaces —
  ellipsoids, hyperboloids of one and two sheets, elliptic cones, and elliptic
  and hyperbolic paraboloids — adapted from OpenStax Calculus Volume 3,
  Section 2.6.
source_section: "2.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify a cylinder as a type of three-dimensional surface.
- Recognize the main features of ellipsoids, paraboloids, and hyperboloids.
- Use traces to draw the intersections of quadric surfaces with the coordinate planes.
{{< /callout >}}

We have been exploring vectors and vector operations in three-dimensional space, and we have developed equations to describe lines, planes, and spheres. In this section, we use our knowledge of planes and spheres, which are examples of three-dimensional figures called *surfaces*, to explore a variety of other surfaces that can be graphed in a three-dimensional coordinate system.

## Identifying Cylinders

The first surface we’ll examine is the cylinder. Although most people immediately think of a hollow pipe or a soda straw when they hear the word *cylinder*, here we use the broad mathematical meaning of the term. As we have seen, cylindrical surfaces don’t have to be circular. A rectangular heating duct is a cylinder, as is a rolled-up yoga mat, the cross-section of which is a spiral shape.

In the two-dimensional coordinate plane, the equation $x^2+y^2=9$ describes a circle centered at the origin with radius $3.$ In three-dimensional space, this same equation represents a surface. Imagine copies of a circle stacked on top of each other centered on the $z$-axis, forming a hollow tube. We can then construct a cylinder from the set of lines parallel to the $z$-axis passing through circle $x^2+y^2=9$ in the $xy$-plane, as shown in the figure below. In this way, any curve in one of the coordinate planes can be extended to become a surface.

{{< apfigure kind="space" >}}
{"ariaLabel":"A circular cylinder around the z-axis, open at the top, standing on its lower rim in the xy-plane. The points (3, 0, 0) and (0, 3, 0) are marked where the lower rim meets the x-axis and the y-axis. The axes are dashed where the cylinder hides them.","unit":36,"projection":{"azimuth":45,"elevation":39},"axes":{"x":[-7.4,5.4],"y":[-7.4,5.4],"z":[-4,9]},"quadrics":[{"kind":"cylinder","r":3,"from":0,"to":4.9,"mesh":[24,16]}],"points":[{"at":[3,0,0],"label":"(3, 0, 0)","labelOffset":[-12,8],"labelAnchor":"end"},{"at":[0,3,0],"label":"(0, 3, 0)","labelOffset":[12,8],"labelAnchor":"start"}]}
{{< /apfigure >}}

*In three-dimensional space, the graph of equation $x^2+y^2=9$ is a cylinder with radius $3$ centered on the $z$-axis. It continues indefinitely in the positive and negative directions.*

{{< callout type="info" >}}
**Definition.** A set of lines parallel to a given line passing through a given curve is known as a cylindrical surface, or **cylinder**. The parallel lines are called **rulings**.
{{< /callout >}}

From this definition, we can see that we still have a cylinder in three-dimensional space, even if the curve is not a circle. Any curve can form a cylinder, and the rulings that compose the cylinder may be parallel to any given line, as in the figure below.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = x³, a sheet bent like the cubic curve: it rises steeply, flattens as it passes through the y-axis, and rises steeply again. Its straight rulings run parallel to the y-axis.","unit":60,"projection":{"x":[6,1.45],"y":[123,0.75],"z":[90,0.72]},"axes":{"x":[-1.75,2.1],"y":[0,3],"z":[-3.6,4.6]},"surfaces":[{"x":"u","y":"v","z":"u^3","u":[-1.5,1.5],"v":[0,2.2],"samples":[96,2],"mesh":[16,0]}]}
{{< /apfigure >}}

*In three-dimensional space, the graph of equation $z=x^3$ is a cylinder, or a cylindrical surface with rulings parallel to the $y$-axis.*

### Example: Graphing Cylindrical Surfaces

Sketch the graphs of the following cylindrical surfaces.

a. $x^2+z^2=25$

b. $z=2x^2-y$

c. $y=\sin x$

**Solution**

a. The variable $y$ can take on any value without limit. Therefore, the lines ruling this surface are parallel to the $y$-axis. The intersection of this surface with the $xz$-plane forms a circle centered at the origin with radius $5$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"A circular cylinder lying on its side around the y-axis, with one end in the xz-plane. The points (5, 0, 0), (0, 0, 5), and (0, 0, −5) are marked on the rim of that end. The axes are dashed inside the cylinder.","unit":21,"projection":{"x":[218,0.65],"y":[0,1],"z":[90,1]},"axes":{"x":[-17.5,14.6],"y":[-5.6,13.8],"z":[-8.4,9.8]},"quadrics":[{"kind":"cylinder","axis":"y","r":5,"from":0,"to":7.7,"mesh":[24,16]}],"points":[{"at":[5,0,0],"label":"(5, 0, 0)","labelOffset":[-9,-6],"labelAnchor":"end"},{"at":[0,0,5],"label":"(0, 0, 5)","labelOffset":[-7,-14],"labelAnchor":"end"},{"at":[0,0,-5],"label":"(0, 0, −5)","labelOffset":[8,27],"labelAnchor":"start"}]}
{{< /apfigure >}}

*The graph of equation $x^2+z^2=25$ is a cylinder with radius $5$ centered on the $y$-axis.*

b. In this case, the equation contains all three variables—$x,$ $y,$ and $z$—so none of the variables can vary arbitrarily. The easiest way to visualize this surface is to use a computer graphing utility (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = 2x² − y, a trough whose cross-section is a parabola opening up. The trough slopes downward as y increases.","unit":58,"projection":{"x":[216.7,1.08],"y":[-11.2,1.2],"z":[90,0.6]},"axes":{"x":[0,2.6],"y":{"from":0,"to":4,"dashed":[[0,3.3]]},"z":{"from":0,"to":9,"dashed":[[0,7.09]]}},"surfaces":[{"x":"u","y":"v","z":"2u^2-v","u":[-1.43,1.43],"v":[-1.3,2.7],"samples":[64,4],"mesh":[14,12]}]}
{{< /apfigure >}}

c. In this equation, the variable $z$ can take on any value without limit. Therefore, the lines composing this surface are parallel to the $z$-axis. The intersection of this surface with the $xy$-plane outlines curve $y=\sin x$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface y = sin x inside a box with x from −7 to 7, y from −1.2 to 1.2, and z from −2.2 to 2.2: an upright sheet folded back and forth like the sine curve, with vertical rulings.","unit":16,"projection":{"x":[157.6,1],"y":[237.7,4.3],"z":[90,2.6]},"boxes":[{"from":[-7,-1.2,-2.2],"to":[7,1.2,2.2],"hidden":"dashed","ticks":[{"edge":"*10","step":5,"from":-5,"to":5,"along":"y","label":"x"},{"edge":"0*0","step":1,"along":"-x","label":"y"},{"edge":"11*","step":1,"along":"x","label":"z"}]}],"surfaces":[{"x":"u","y":"sin(u)","z":"v","u":["-2pi","2pi"],"v":[-2,2],"samples":[128,2],"mesh":[48,8],"inside":0.24}],"texts":[{"at":[0,-1.2,2.2],"text":"y = sin x","italic":true,"dx":-62,"dy":26}]}
{{< /apfigure >}}

*The graph of equation $y=\sin x$ is formed by a set of lines parallel to the $z$-axis passing through curve $y=\sin x$ in the $xy$-plane.*

{{< multiplechoice
  question="Sketch or use a graphing tool to view the graph of the cylindrical surface defined by equation $z=y^2.$ Which graph shows the surface?"
  mode="graph"
  answerIndex="2"
  hint="The variable $x$ can take on any value without limit."
>}}
{"kind":"space","ariaLabel":"An arch opening down: its cross-sections parallel to the yz-plane are parabolas opening down, and its straight rulings run parallel to the x-axis.","unit":30,"projection":{"x":[204,0.95],"y":[-22,1],"z":[90,0.72]},"axes":{"x":[-3.6,4],"y":[-3.6,4],"z":[-5,7.6]},"surfaces":[{"samples":[64,2],"mesh":[12,10],"x":"v","y":"u","z":"-u^2","u":[-2,2],"v":[-2,2]}]}
===OPT===
{"kind":"space","ariaLabel":"A trough opening up: its cross-sections parallel to the xz-plane are parabolas opening up, and its straight rulings run parallel to the y-axis.","unit":30,"projection":{"x":[204,0.95],"y":[-22,1],"z":[90,0.72]},"axes":{"x":[-3.6,4],"y":[-3.6,4],"z":[-5,7.6]},"surfaces":[{"samples":[64,2],"mesh":[12,10],"x":"u","y":"v","z":"u^2","u":[-2,2],"v":[-2,2]}]}
===OPT===
{"kind":"space","ariaLabel":"A trough opening up: its cross-sections parallel to the yz-plane are parabolas opening up, and its straight rulings run parallel to the x-axis.","unit":30,"projection":{"x":[204,0.95],"y":[-22,1],"z":[90,0.72]},"axes":{"x":[-3.6,4],"y":[-3.6,4],"z":[-5,7.6]},"surfaces":[{"samples":[64,2],"mesh":[12,10],"x":"v","y":"u","z":"u^2","u":[-2,2],"v":[-2,2]}]}
===OPT===
{"kind":"space","ariaLabel":"An arch opening down: its cross-sections parallel to the xz-plane are parabolas opening down, and its straight rulings run parallel to the y-axis.","unit":30,"projection":{"x":[204,0.95],"y":[-22,1],"z":[90,0.72]},"axes":{"x":[-3.6,4],"y":[-3.6,4],"z":[-5,7.6]},"surfaces":[{"samples":[64,2],"mesh":[12,10],"x":"u","y":"v","z":"-u^2","u":[-2,2],"v":[-2,2]}]}
{{< /multiplechoice >}}

When sketching surfaces, we have seen that it is useful to sketch the intersection of the surface with a plane parallel to one of the coordinate planes. These curves are called traces. We can see them in the plot of the cylinder in the pair of figures below.

{{< callout type="info" >}}
**Definition.** The **traces** of a surface are the cross-sections created when the surface intersects a plane parallel to one of the coordinate planes.
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the surface z = sin x for x from −5 to 5 and y from −2 to 2, a wave-shaped sheet with rulings parallel to the y-axis, inside a box frame.","unit":26,"projection":{"x":[-23,1],"y":[53.2,2.04],"z":[90,4.3]},"boxes":[{"from":[-5,-2,-1],"to":[5,2,1],"hidden":"dashed","ticks":[{"edge":"*00","step":2,"from":-4,"to":4,"along":"-y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"00*","step":0.5,"along":"-x","label":"z"}]}],"surfaces":[{"x":"u","y":"v","z":"sin(u)","u":[-5,5],"v":[-2,2],"samples":[96,4],"mesh":[40,8],"inside":0.22}],"texts":[{"at":[0,-2,-1],"text":"(a) the surface \\mathit{z} = sin \\mathit{x}","dy":95,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve z = sin x on an x-axis from −5 to 5 and a z-axis from −1 to 1. It crosses the x-axis at 0 and near −3.14 and 3.14.","caption":"(b) the trace in the \\mathit{xz}‐plane","xMin":-5.5,"xMax":5.5,"yMin":-1.1,"yMax":1.1,"xUnit":32,"yUnit":150,"grid":false,"tickLabels":true,"yTickStep":0.2,"yLabel":"z","curves":[{"kind":"sine","from":-5,"to":5,"arrows":false}]}
{{< /apfigure >}}

*(a) This is one view of the graph of equation $z=\sin x.$ (b) To find the trace of the graph in the $xz$-plane, set $y=0.$ The trace is simply a two-dimensional sine wave.*

Traces are useful in sketching cylindrical surfaces. For a cylinder in three dimensions, though, only one set of traces is useful. Notice, in the pair of figures above, that the trace of the graph of $z=\sin x$ in the $xz$-plane is useful in constructing the graph. The trace in the $xy$-plane, though, is just a series of parallel lines, and the trace in the $yz$-plane is simply one line.

Cylindrical surfaces are formed by a set of parallel lines. Not all surfaces in three dimensions are constructed so simply, however. We now explore more complex surfaces, and traces are an important tool in this investigation.

## Quadric Surfaces

We have learned about surfaces in three dimensions described by first-order equations; these are planes. Some other common types of surfaces can be described by second-order equations. We can view these surfaces as three-dimensional extensions of the conic sections we discussed earlier: the ellipse, the parabola, and the hyperbola. We call these graphs quadric surfaces.

{{< callout type="info" >}}
**Definition.** **Quadric surfaces** are the graphs of equations that can be expressed in the form

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$$
{{< /callout >}}

When a quadric surface intersects a coordinate plane, the trace is a conic section.

An **ellipsoid** is a surface described by an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1.$ Set $x=0$ to see the trace of the ellipsoid in the $yz$-plane. To see the traces in the $xy$- and $xz$-planes, set $z=0$ and $y=0,$ respectively. Notice that, if $a=b,$ the trace in the $xy$-plane is a circle. Similarly, if $a=c,$ the trace in the $xz$-plane is a circle and, if $b=c,$ then the trace in the $yz$-plane is a circle. A sphere, then, is an ellipsoid with $a=b=c.$

### Example: Sketching an Ellipsoid

Sketch the ellipsoid $\tfrac{x^2}{2^2}+\tfrac{y^2}{3^2}+\tfrac{z^2}{5^2}=1.$

**Solution**

Start by sketching the traces. To find the trace in the $xy$-plane, set $z=0\text{:}$ $\tfrac{x^2}{2^2}+\tfrac{y^2}{3^2}=1$ (see the figures below). To find the other traces, first set $y=0$ and then set $x=0.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): an ellipse centered at the origin of the xy-plane, crossing the x-axis at −2 and 2 and the y-axis at −3 and 3.","caption":"(a) \\mathit{z} = 0","xMin":-3.6,"xMax":3.6,"yMin":-4.6,"yMax":4.6,"unit":26,"grid":false,"tickLabels":true,"tickStep":1,"xLabel":"x","yLabel":"y","circles":[{"at":[0,0],"rx":2,"ry":3}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): an ellipse centered at the origin of the xz-plane, crossing the x-axis at −2 and 2 and the z-axis at −5 and 5.","caption":"(b) \\mathit{y} = 0","xMin":-3.6,"xMax":3.6,"yMin":-6.6,"yMax":6.6,"unit":26,"grid":false,"tickLabels":true,"tickStep":1,"xLabel":"x","yLabel":"z","circles":[{"at":[0,0],"rx":2,"ry":5}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): an ellipse centered at the origin of the yz-plane, crossing the y-axis at −3 and 3 and the z-axis at −5 and 5.","caption":"(c) \\mathit{x} = 0","xMin":-4.6,"xMax":4.6,"yMin":-6.6,"yMax":6.6,"unit":26,"grid":false,"tickLabels":true,"tickStep":1,"xLabel":"y","yLabel":"z","circles":[{"at":[0,0],"rx":3,"ry":5}]}
{{< /apfigure >}}

*(a) This graph represents the trace of equation $\tfrac{x^2}{2^2}+\tfrac{y^2}{3^2}+\tfrac{z^2}{5^2}=1$ in the $xy$-plane, when we set $z=0.$ (b) When we set $y=0,$ we get the trace of the ellipsoid in the $xz$-plane, which is an ellipse. (c) When we set $x=0,$ we get the trace of the ellipsoid in the $yz$-plane, which is also an ellipse.*

Now that we know what traces of this solid look like, we can sketch the surface in three dimensions, as in the two figures below.

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the three traces of the ellipsoid without axes. The trace in the yz-plane is a tall solid ellipse; the traces in the xy-plane and the xz-plane are dashed ellipses inside it.","unit":32,"projection":{"x":[240,0.4],"y":[0,0.86],"z":[90,1]},"texts":[{"at":[0,0,-5],"text":"(a) the traces","dy":30,"anchor":"middle"}],"circles":[{"at":[0,0,0],"u":[0,3,0],"v":[0,0,5]},{"at":[0,0,0],"u":[2,0,0],"v":[0,3,0],"dashed":true},{"at":[0,0,0],"u":[2,0,0],"v":[0,0,5],"dashed":true}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the ellipsoid centered at the origin, longest along the z-axis, with a mesh of its traces. The axes are dashed inside it.","unit":32,"projection":{"x":[191,0.72],"y":[-11,0.72],"z":[90,1]},"axes":{"x":[-5,5],"y":[-5,5],"z":[-5.8,6.1]},"quadrics":[{"kind":"ellipsoid","a":2,"b":3,"c":5,"mesh":[24,16]}],"texts":[{"at":[0,0,-5.8],"text":"(b) the ellipsoid","dy":28,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) The traces provide a framework for the surface. (b) The center of this ellipsoid is the origin.*

The trace of an ellipsoid is an ellipse in each of the coordinate planes. However, this does not have to be the case for all quadric surfaces. Many quadric surfaces have traces that are different kinds of conic sections, and this is usually indicated by the name of the surface. For example, if a surface can be described by an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=\tfrac{z}{c},$ then we call that surface an **elliptic paraboloid**. The traces in planes parallel to the $xy$-plane are ellipses, but the traces in the $xz$-plane and $yz$-plane are parabolas (see the figure below). Other elliptic paraboloids can have other orientations simply by interchanging the variables to give us a different variable in the linear term of the equation $\tfrac{x^2}{a^2}+\tfrac{z^2}{c^2}=\tfrac{y}{b}$ or $\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=\tfrac{x}{a}.$

{{< apfigure kind="space" >}}
{"ariaLabel":"An elliptic paraboloid: a bowl with its lowest point at the origin, opening up around the z-axis, with an elliptical rim. The z-axis is dashed inside it.","unit":40,"projection":{"x":[201.7,1.1],"y":[-36,0.95],"z":[90,0.95]},"axes":{"x":[-3.2,3.9],"y":[-3.9,3.7],"z":[0,6.7]},"quadrics":[{"kind":"paraboloid","a":1.35,"b":0.85,"c":1.15,"to":4.7,"mesh":[28,12]}]}
{{< /apfigure >}}

*This quadric surface is called an elliptic paraboloid.*

*Source note:* the source says that the trace in the $xy$-plane is an ellipse. In that plane $z=0,$ and the equation $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=0$ is satisfied only at the origin, as the next example shows, so the sentence is corrected here to planes parallel to the $xy$-plane.

### Example: Identifying Traces of Quadric Surfaces

Describe the traces of the elliptic paraboloid $x^2+\tfrac{y^2}{2^2}=\tfrac{z}{5}.$

**Solution**

To find the trace in the $xy$-plane, set $z=0\text{:}$ $x^2+\tfrac{y^2}{2^2}=0.$ The trace in the plane $z=0$ is simply one point, the origin. Since a single point does not tell us what the shape is, we can move up the $z$-axis to an arbitrary plane to find the shape of other traces of the figure.

The trace in plane $z=5$ is the graph of equation $x^2+\tfrac{y^2}{2^2}=1,$ which is an ellipse. In the $xz$-plane, the equation becomes $z=5x^2.$ The trace is a parabola in this plane and in any plane with the equation $y=b.$

In planes parallel to the $yz$-plane, the traces are also parabolas, as we can see in the following figures.

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): the elliptic paraboloid x² + y²/4 = z/5, a deep bowl opening up the z-axis from the origin, on numbered x- and y-axes. The z-axis is dashed inside it.","unit":50,"projection":{"x":[213.9,1],"y":[-28.2,1.01],"z":[90,0.9]},"axes":{"x":{"from":-3.6,"to":4,"tickStep":1,"tickLabels":true},"y":{"from":-3.6,"to":3.9,"tickStep":1,"tickLabels":true},"z":{"from":-1.2,"to":6}},"quadrics":[{"kind":"paraboloid","a":1,"b":2,"c":5,"to":5.5}],"texts":[{"at":[0,0,0],"text":"0","dx":-14,"dy":14,"fontSize":11},{"at":[0,0,-1.2],"text":"(a) the paraboloid","dy":62,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): an ellipse centered at the origin of the xy-plane, crossing the x-axis at −1 and 1 and the y-axis at −2 and 2.","caption":"(b) the trace in the plane \\mathit{z} = 5","xMin":-4,"xMax":4,"yMin":-5,"yMax":5,"unit":28,"tickLabels":true,"tickStep":1,"circles":[{"at":[0,0],"rx":1,"ry":2}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): the parabola z = 5x² in the xz-plane, opening up from the origin through (−1, 5) and (1, 5).","caption":"(c) the trace in the \\mathit{xz}‐plane","xMin":-3,"xMax":3,"yMin":-1,"yMax":5,"unit":32,"tickLabels":true,"tickStep":1,"yLabel":"z","quadratics":[{"a":5,"from":-1,"to":1,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): the parabola z = (5/4)y² in the yz-plane, opening up from the origin through (−2, 5) and (2, 5).","caption":"(d) the trace in the \\mathit{yz}‐plane","xMin":-3,"xMax":3,"yMin":-1,"yMax":5,"unit":32,"tickLabels":true,"tickStep":1,"xLabel":"y","yLabel":"z","quadratics":[{"a":1.25,"from":-2,"to":2,"arrows":false}]}
{{< /apfigure >}}

*(a) The paraboloid $x^2+\tfrac{y^2}{2^2}=\tfrac{z}{5}.$ (b) The trace in plane $z=5.$ (c) The trace in the $xz$-plane. (d) The trace in the $yz$-plane.*

{{< multiplechoice
  question="A hyperboloid of one sheet is any surface that can be described with an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{z^2}{c^2}=1.$ Describe the traces of the hyperboloid of one sheet given by equation $\tfrac{x^2}{3^2}+\tfrac{y^2}{2^2}-\tfrac{z^2}{5^2}=1.$"
  answer="The traces parallel to the $xy$-plane are ellipses, and the traces parallel to the $xz$- and $yz$-planes are hyperbolas."
  hint="To find the traces in the coordinate planes, set each variable to zero individually."
>}}
The traces parallel to the $xy$-plane are ellipses, and the traces parallel to the $xz$- and $yz$-planes are parabolas.
The traces parallel to the $xy$-plane are hyperbolas, and the traces parallel to the $xz$- and $yz$-planes are parabolas.
The traces parallel to the $xy$-plane are ellipses, and the traces parallel to the $xz$- and $yz$-planes are hyperbolas.
The traces parallel to the $xy$-plane are hyperbolas, and the traces parallel to the $xz$- and $yz$-planes are hyperbolas.
{{< /multiplechoice >}}

{{< fillin
  question="Find the trace of the hyperboloid of one sheet $\tfrac{x^2}{3^2}+\tfrac{y^2}{2^2}-\tfrac{z^2}{5^2}=1$ in the $xy$-plane. Enter an equation of the trace."
  answer="\frac{x^2}{3^2}+\frac{y^2}{2^2}=1"
  answerDisplay="$\tfrac{x^2}{3^2}+\tfrac{y^2}{2^2}=1$"
  hint="Decide which variable is zero at every point of that plane, and substitute."
>}}

{{< fillin
  question="Find the trace of the hyperboloid of one sheet $\tfrac{x^2}{3^2}+\tfrac{y^2}{2^2}-\tfrac{z^2}{5^2}=1$ in the $xz$-plane. Enter an equation of the trace."
  answer="\frac{x^2}{3^2}-\frac{z^2}{5^2}=1"
  answerDisplay="$\tfrac{x^2}{3^2}-\tfrac{z^2}{5^2}=1$"
  hint="Ask which variable does not appear in the name of the plane, and what its value is there."
>}}

Hyperboloids of one sheet have some fascinating properties. For example, they can be constructed using straight lines, such as in a sculpture made of straight rods. In fact, cooling towers for nuclear power plants are often constructed in the shape of a hyperboloid. The builders are able to use straight steel beams in the construction, which makes the towers very strong while using relatively little material.

### Example: Chapter Opener: Finding the Focus of a Parabolic Reflector

Energy hitting the surface of a parabolic reflector is concentrated at the focal point of the reflector (see the figure below). If the surface of a parabolic reflector is described by equation $\tfrac{x^2}{100}+\tfrac{y^2}{100}=\tfrac{z}{4},$ where is the focal point of the reflector?

{{< apfigure kind="graph" >}}
{"ariaLabel":"A parabola opening up with its lowest point marked at the origin and a point F marked on the vertical z-axis inside it. Three vertical segments come down to three points on the right side of the parabola, and a straight segment joins each of those points to F.","xMin":-5.2,"xMax":5.2,"yMin":-1.2,"yMax":4.4,"unit":34,"grid":false,"tickLabels":false,"yLabel":"z","quadratics":[{"a":0.16,"from":-4.8,"to":4.8,"arrows":false}],"segments":[{"from":[1.66,4],"to":[1.66,0.440896]},{"from":[2.46,4],"to":[2.46,0.968256]},{"from":[3.44,4],"to":[3.44,1.893376]},{"from":[0,1.5625],"to":[1.66,0.440896]},{"from":[0,1.5625],"to":[2.46,0.968256]},{"from":[0,1.5625],"to":[3.44,1.893376]}],"points":[{"at":[0,0]},{"at":[0,1.5625]},{"at":[1.66,0.440896]},{"at":[2.46,0.968256]},{"at":[3.44,1.893376]}],"texts":[{"at":[0.15,1.85],"text":"F","italic":true}]}
{{< /apfigure >}}

*Energy reflects off of the parabolic reflector and is collected at the focal point.*

**Solution**

Since $z$ is the first-power variable, the axis of the reflector corresponds to the $z$-axis. The coefficients of $x^2$ and $y^2$ are equal, so the cross-section of the paraboloid perpendicular to the $z$-axis is a circle. We can consider a trace in the $xz$-plane or the $yz$-plane; the result is the same. Setting $y=0,$ the trace is a parabola opening up along the $z$-axis, with standard equation $x^2=4pz,$ where $p$ is the focal length of the parabola. In this case, this equation becomes $x^2=100\cdot\tfrac{z}{4}=4pz$ or $25=4p.$ So $p$ is $6.25$ m, which tells us that the focus of the paraboloid is $6.25$ m up the axis from the vertex. Because the vertex of this surface is the origin, the focal point is $(0,0,6.25).$

Seventeen standard quadric surfaces can be derived from the general equation

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$$

The following table and the six figures after it summarize the most important ones.

In the table and the figures, the “axis” of a quadric surface may or may not be an axis of symmetry. However, all traces on the surface formed by any plane perpendicular to an “axis” will be of the same conic section type.

| Surface | Equation | Trace in plane $z=p$ | Trace in plane $y=q$ | Trace in plane $x=r$ |
| :--- | :--- | :--- | :--- | :--- |
| Ellipsoid | $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1$ | an ellipse | an ellipse | an ellipse |
| Hyperboloid of One Sheet | $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{z^2}{c^2}=1$ | an ellipse | a hyperbola | a hyperbola |
| Hyperboloid of Two Sheets | $\tfrac{z^2}{c^2}-\tfrac{x^2}{a^2}-\tfrac{y^2}{b^2}=1$ | an ellipse or the empty set (no trace) | a hyperbola | a hyperbola |
| Elliptic Cone | $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{z^2}{c^2}=0$ | an ellipse | a hyperbola; in the $xz$-plane, a pair of lines that intersect at the origin | a hyperbola; in the $yz$-plane, a pair of lines that intersect at the origin |
| Elliptic Paraboloid | $z=\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}$ | an ellipse; at $p=0,$ a single point, and for $p<0,$ the empty set (no trace) | a parabola | a parabola |
| Hyperbolic Paraboloid | $z=\tfrac{x^2}{a^2}-\tfrac{y^2}{b^2}$ | a hyperbola | a parabola | a parabola |

*Characteristics of Common Quadric Surfaces*

*Source note:* for the elliptic paraboloid in the plane $z=p,$ the source gives only “an ellipse,” which holds for $p>0.$ In the same way, a plane that touches an ellipsoid, or that passes through the vertex of an elliptic cone parallel to its ellipses, meets the surface in a single point, and a plane beyond the end of an ellipsoid has no trace.

{{< apfigure kind="space" >}}
{"ariaLabel":"An ellipsoid centered at the origin with a mesh of its traces; the axes are dashed inside it.","unit":46,"projection":{"x":[208.3,0.8],"y":[-13.9,1],"z":[90,1]},"axes":{"x":[-4.8,4.8],"y":[-3,3.6],"z":[-3.6,3.9]},"quadrics":[{"kind":"ellipsoid","a":1.7,"b":1.85,"c":3,"mesh":[24,12]}]}
{{< /apfigure >}}

***Ellipsoid.** If $a=b=c,$ then this surface is a sphere.*

{{< apfigure kind="space" >}}
{"ariaLabel":"A hyperboloid of one sheet around the z-axis: one connected surface, narrow in the middle and widening upward and downward, with a mesh of its traces.","unit":40,"projection":{"x":[199,0.8],"y":[-12,1],"z":[90,1]},"axes":{"x":[-3.6,3.6],"y":[-3.4,3.8],"z":[-4.2,5.4]},"quadrics":[{"kind":"hyperboloid-1","a":0.8,"b":0.8,"c":1,"from":-3.5,"to":3.5,"mesh":[28,14]}]}
{{< /apfigure >}}

***Hyperboloid of one sheet.** In the equation for this surface, two of the variables have positive coefficients and one has a negative coefficient. The axis of the surface corresponds to the variable with the negative coefficient.*

{{< apfigure kind="space" >}}
{"ariaLabel":"A hyperboloid of two sheets along the z-axis: one bowl above the xy-plane opening up and a separate bowl below it opening down, with a mesh of their traces.","unit":40,"projection":{"x":[199,0.8],"y":[-12,1],"z":[90,1]},"axes":{"x":[-3.6,3.6],"y":[-3.4,3.8],"z":[-4.6,5.6]},"quadrics":[{"kind":"hyperboloid-2","a":1,"b":1,"c":1,"from":-3.6,"to":3.6,"mesh":[28,8]}]}
{{< /apfigure >}}

***Hyperboloid of two sheets.** In the equation for this surface, two of the variables have negative coefficients and one has a positive coefficient. The axis of the surface corresponds to the variable with a positive coefficient. The surface does not intersect the coordinate plane perpendicular to the axis.*

{{< apfigure kind="space" >}}
{"ariaLabel":"An elliptic cone around the z-axis: two cones, one opening up and one opening down, that meet at a single point at the origin, with a mesh of their traces.","unit":42,"projection":{"x":[199,0.8],"y":[-12,1],"z":[90,1]},"axes":{"x":[0,3.7],"y":[0,3.7],"z":[-4,4]},"quadrics":[{"kind":"cone","a":1.08,"b":1.08,"c":1,"from":-2.6,"to":2.6,"mesh":[28,10]}]}
{{< /apfigure >}}

***Elliptic cone.** The axis of the surface corresponds to the variable with a negative coefficient. The traces in the coordinate planes parallel to the axis are intersecting lines.*

{{< apfigure kind="space" >}}
{"ariaLabel":"An elliptic paraboloid: a bowl with its lowest point at the origin, opening up around the z-axis, with a mesh of its traces.","unit":40,"projection":{"x":[201.7,1.1],"y":[-36,0.95],"z":[90,0.95]},"axes":{"x":[-3.2,3.9],"y":[0,3.7],"z":[0,6.7]},"quadrics":[{"kind":"paraboloid","a":1.35,"b":0.85,"c":1.15,"to":4.7,"mesh":[28,12]}]}
{{< /apfigure >}}

***Elliptic paraboloid.** The axis of the surface corresponds to the linear variable.*

{{< apfigure kind="space" >}}
{"ariaLabel":"A hyperbolic paraboloid: a saddle through the origin that curves upward along the x-axis and downward along the y-axis, with a mesh of its traces.","unit":42,"projection":{"x":[194,1],"y":[-29,1],"z":[90,1]},"axes":{"x":[-3.3,3.7],"y":[-3.6,3.9],"z":[-3.6,4]},"surfaces":[{"x":"u","y":"0.55v*sqrt(u^2/1.39+2.2)","z":"u^2/1.39-v^2*(u^2/1.39+2.2)","u":[-2.1,2.1],"v":[-1,1],"samples":[96,64],"mesh":[20,14]}]}
{{< /apfigure >}}

***Hyperbolic paraboloid.** The axis of the surface corresponds to the linear variable.*

### Example: Identifying Equations of Quadric Surfaces

Identify the surfaces represented by the given equations.

a. $16x^2+9y^2+16z^2=144$

b. $9x^2-18x+4y^2+16y-36z+25=0$

**Solution**

a. The $x,$ $y,$ and $z$ terms are all squared, and are all positive, so this is probably an ellipsoid. However, let’s put the equation into the standard form for an ellipsoid just to be sure. We have

$$16x^2+9y^2+16z^2=144.$$

Dividing through by $144$ gives

$$\tfrac{x^2}{9}+\tfrac{y^2}{16}+\tfrac{z^2}{9}=1.$$

So, this is, in fact, an ellipsoid, centered at the origin.

b. We first notice that the $z$ term is raised only to the first power, so this is either an elliptic paraboloid or a hyperbolic paraboloid. We also note there are $x$ terms and $y$ terms that are not squared, so this quadric surface is not centered at the origin. We need to complete the square to put this equation in one of the standard forms. We have

$$
\begin{array}{rcl}
9x^2-18x+4y^2+16y-36z+25 &=& 0 \\[4pt]
9x^2-18x+4y^2+16y+25 &=& 36z \\[4pt]
9(x^2-2x)+4(y^2+4y)+25 &=& 36z \\[4pt]
9(x^2-2x+1-1)+4(y^2+4y+4-4)+25 &=& 36z \\[4pt]
9(x-1)^2-9+4(y+2)^2-16+25 &=& 36z \\[4pt]
9(x-1)^2+4(y+2)^2 &=& 36z \\[4pt]
\tfrac{(x-1)^2}{4}+\tfrac{(y+2)^2}{9} &=& z.
\end{array}
$$

This is an elliptic paraboloid centered at $(1,-2,0).$

*Source note:* the source prints the center as $(1,2,0).$ The factor $(y+2)^2$ in the last line is zero at $y=-2,$ so the sign of the second coordinate is corrected here.

{{< fillin
  question="Complete the square to write the equation $9x^2+y^2-z^2+2z-10=0$ in standard form. Enter the equation in standard form."
  answer="x^2+\frac{y^2}{9}-\frac{(z-1)^2}{9}=1"
  answerForm="conic-standard-form"
  answerDisplay="$x^2+\tfrac{y^2}{9}-\tfrac{(z-1)^2}{9}=1$"
  hint="Only one variable has both a squared and a first-power term. Complete the square in that variable, minding the sign in front of its square, then divide so that the right side is $1.$"
>}}

{{< fillin
  question="Identify the surface represented by equation $9x^2+y^2-z^2+2z-10=0.$ Enter the center of the surface."
  answer="(0,0,1)"
  answerForm="decimal"
  answerDisplay="$(0,0,1)$"
  hint="After completing the square, find the value of each variable that makes its squared term zero."
>}}

{{< multiplechoice
  question="Identify the surface represented by equation $9x^2+y^2-z^2+2z-10=0.$"
  answer="hyperboloid of one sheet"
  hint="Look at the signs and powers of the $x,$ $y,$ and $z$ terms."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

## Key concepts

- A set of lines parallel to a given line passing through a given curve is called a *cylinder*, or a *cylindrical surface*. The parallel lines are called *rulings*.
- The intersection of a three-dimensional surface and a plane is called a *trace*. To find the trace in the $xy$-, $yz$-, or $xz$-planes, set $z=0,$ $x=0,$ or $y=0,$ respectively.
- Quadric surfaces are three-dimensional surfaces with traces composed of conic sections. Every quadric surface can be expressed with an equation of the form $Ax^2+By^2+Cz^2+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$
- To sketch the graph of a quadric surface, start by sketching the traces to understand the framework of the surface.
- Important quadric surfaces are summarized in the table “Characteristics of Common Quadric Surfaces” and the six figures after it.

## Key terms

- **cylinder** — a set of lines parallel to a given line passing through a given curve
- **ellipsoid** — a three-dimensional surface described by an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1;$ all traces of this surface are ellipses
- **elliptic cone** — a three-dimensional surface described by an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{z^2}{c^2}=0;$ traces of this surface include ellipses and intersecting lines
- **elliptic paraboloid** — a three-dimensional surface described by an equation of the form $z=\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2};$ traces of this surface include ellipses and parabolas
- **hyperboloid of one sheet** — a three-dimensional surface described by an equation of the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{z^2}{c^2}=1;$ traces of this surface include ellipses and hyperbolas
- **hyperboloid of two sheets** — a three-dimensional surface described by an equation of the form $\tfrac{z^2}{c^2}-\tfrac{x^2}{a^2}-\tfrac{y^2}{b^2}=1;$ traces of this surface include ellipses and hyperbolas
- **quadric surfaces** — surfaces in three dimensions having the property that the traces of the surface are conic sections (ellipses, hyperbolas, and parabolas)
- **rulings** — parallel lines that make up a cylindrical surface
- **trace** — the intersection of a three-dimensional surface with a coordinate plane or with a plane parallel to one

*Source note:* the source’s entry for a trace names only the coordinate planes. The definition in this section, and its examples, also use planes parallel to them.

## Practice

### Identify a cylinder as a type of three-dimensional surface

{{< multiplechoice
  question="Sketch and describe the cylindrical surface of the equation $x^2+z^2=1.$ To which axis are the rulings of the cylinder parallel?"
  answer="the $y$-axis"
  hint="Look for the variable that can take on any value without limit."
>}}
the $x$-axis
the $y$-axis
the $z$-axis
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch and describe the cylindrical surface of the equation $z=9-y^2.$ To which axis are the rulings of the cylinder parallel?"
  answer="the $x$-axis"
  hint="Compare the variables the equation contains with the three axes of space."
>}}
the $x$-axis
the $y$-axis
the $z$-axis
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch and describe the cylindrical surface of the equation $z=\cos\left(\tfrac{\pi}{2}+x\right).$ To which axis are the rulings of the cylinder parallel?"
  answer="the $y$-axis"
  hint="Decide in which coordinate plane the curve itself lies, then ask in which direction that curve is carried to make the surface."
>}}
the $x$-axis
the $y$-axis
the $z$-axis
{{< /multiplechoice >}}

### Recognize the main features of ellipsoids, paraboloids, and hyperboloids

{{< apfigure kind="space" >}}
{"ariaLabel":"A surface inside a box with x from −3 to 3, y from −2 to 2, and z from 5 to 9. It is an arched sheet: its front edge is a parabola opening down, highest at z = 9 above y = 0 and lowest at z = 5 above y = −2 and y = 2, and the same arch is repeated straight back along the box.","unit":22,"projection":{"x":[203,1],"y":[-9,3],"z":[90,1.28]},"boxes":[{"from":[-3,-2,5],"to":[3,2,9],"hidden":"dashed","ticks":[{"edge":"1*0","step":1,"along":"-z","label":"y"},{"edge":"10*","step":1,"along":"-y","label":"z"},{"edge":"*01","step":2,"from":-2,"to":2,"along":"z","label":"x"}]}],"surfaces":[{"x":"v","y":"u","z":"9-u^2","u":[-2,2],"v":[-3,3],"samples":[64,2],"mesh":[16,12]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="The graph of a quadric surface is given above. Specify the name of the quadric surface."
  answer="cylinder"
  hint="Picture the surface cut by planes parallel to each coordinate plane, and compare the cuts with the traces listed in this section."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the axis of the quadric surface in the graph above."
  answer="the $x$-axis"
  hint="Find the direction in which you can slide the surface’s cross-section without changing it."
>}}
the $x$-axis
the $y$-axis
the $z$-axis
{{< /multiplechoice >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Two separate bowl-shaped surfaces on numbered axes, with a gap between them around the origin. On the drawing, one opens toward the lower left and the other toward the upper right.","unit":14,"projection":{"x":[215.5,1.22],"y":[-35,0.87],"z":[90,0.75]},"axes":{"x":{"from":-7.6,"to":8,"tickStep":2,"tickLabels":[4,6],"tickLabelOffset":[14,15],"hidden":"show","dashed":[[-7.6,-1],[1,3.6]]},"y":{"from":-11,"to":12.5,"tickStep":1,"tickLabels":[-10,-5,5,10]},"z":{"from":-10.5,"to":11.5,"tickStep":1,"tickLabels":[5,10]}},"quadrics":[{"kind":"hyperboloid-2","axis":"x","a":1,"b":0.95,"c":0.95,"from":-6.7,"to":6.7}],"texts":[{"at":[0,0,0],"text":"0","dx":7,"dy":22,"fontSize":11}]}
{{< /apfigure >}}

{{< multiplechoice
  question="The graph of a quadric surface is given above. Specify the name of the quadric surface."
  answer="hyperboloid of two sheets"
  hint="Count the separate pieces of the surface, and check whether any of them meet at a point."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the axis of the quadric surface in the graph above."
  answer="the $x$-axis"
  hint="Find the line that passes through the center of every elliptical cross-section."
>}}
the $x$-axis
the $y$-axis
the $z$-axis
{{< /multiplechoice >}}

For the next three exercises, match the given quadric surface with its corresponding equation in standard form.

a. $\tfrac{x^2}{4}+\tfrac{y^2}{9}-\tfrac{z^2}{12}=1$

b. $\tfrac{x^2}{4}-\tfrac{y^2}{9}-\tfrac{z^2}{12}=1$

c. $\tfrac{x^2}{4}+\tfrac{y^2}{9}+\tfrac{z^2}{12}=1$

d. $z=4x^2+3y^2$

e. $z=4x^2-y^2$

f. $4x^2+y^2-z^2=0$

{{< multiplechoice
  question="Which equation in the list above matches a hyperboloid of two sheets?"
  answer="b"
  hint="Count the negative signs among the squared terms, and check what stands on the right side."
>}}
a
b
c
d
e
f
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which equation in the list above matches an elliptic paraboloid?"
  answer="d"
  hint="Check which equations have a variable that appears only to the first power, then look at the signs of the squared terms."
>}}
a
b
c
d
e
f
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which equation in the list above matches a hyperboloid of one sheet?"
  answer="a"
  hint="Count the negative signs among the squared terms, and check what stands on the right side."
>}}
a
b
c
d
e
f
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the surface $-x^2+36y^2+36z^2=9.$"
  answer="hyperboloid of one sheet"
  hint="Divide so that the constant side is $1,$ then compare the signs of the terms with the equations in the table of quadric surfaces."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Rewrite the given equation of the quadric surface in standard form: $-x^2+36y^2+36z^2=9.$ Enter the equation in standard form."
  answer="-\frac{x^2}{9}+\frac{y^2}{\frac{1}{4}}+\frac{z^2}{\frac{1}{4}}=1"
  answerForm="conic-standard-form"
  answerDisplay="$-\tfrac{x^2}{9}+\tfrac{y^2}{1/4}+\tfrac{z^2}{1/4}=1$"
  hint="Divide every term by the constant on the right. In standard form no squared variable has a coefficient in front: multiplying by a number is the same as dividing by its reciprocal."
>}}

{{< multiplechoice
  question="Identify the surface $-3x^2+5y^2-z^2=10.$"
  answer="hyperboloid of two sheets"
  hint="Divide so that the constant side is $1,$ then compare the signs of the terms with the equations in the table of quadric surfaces."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Rewrite the given equation of the quadric surface in standard form: $-3x^2+5y^2-z^2=10.$ Enter the equation in standard form."
  answer="-\frac{x^2}{\frac{10}{3}}+\frac{y^2}{2}-\frac{z^2}{10}=1"
  answerForm="conic-standard-form"
  answerDisplay="$-\tfrac{x^2}{10/3}+\tfrac{y^2}{2}-\tfrac{z^2}{10}=1$"
  hint="Divide every term by the constant on the right, then write each term as a squared variable over a number, which may itself be a fraction in lowest terms."
>}}

{{< multiplechoice
  question="Identify the surface $5y=x^2-z^2.$"
  answer="hyperbolic paraboloid"
  hint="Look at the power of each variable, then at the signs of the squared terms."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Rewrite the given equation of the quadric surface in standard form: $5y=x^2-z^2.$ Enter the equation in the form $y=\ldots$"
  answer="y=-\frac{z^2}{5}+\frac{x^2}{5}"
  answerForm="solved:y no-like-terms"
  answerDisplay="$y=-\tfrac{z^2}{5}+\tfrac{x^2}{5}$"
  hint="The standard form leaves the first-power variable alone on its side."
>}}

{{< multiplechoice
  question="Identify the surface $x^2+5y^2+3z^2-15=0.$"
  answer="ellipsoid"
  hint="Move the constant to the other side, then compare the signs and powers of the terms with the equations in the table of quadric surfaces."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Rewrite the given equation of the quadric surface in standard form: $x^2+5y^2+3z^2-15=0.$ Enter the equation in standard form."
  answer="\frac{x^2}{15}+\frac{y^2}{3}+\frac{z^2}{5}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{x^2}{15}+\tfrac{y^2}{3}+\tfrac{z^2}{5}=1$"
  hint="Move the constant to the right side, then divide every term by it."
>}}

{{< multiplechoice
  question="Rewrite the given equation of the quadric surface in standard form. Identify the surface: $x^2+5y^2-8z^2=0.$"
  answer="elliptic cone"
  hint="Check whether there is a constant term, then look at the signs of the squared terms."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the surface $6x=3y^2+2z^2.$"
  answer="elliptic paraboloid"
  hint="Look at the power of each variable, then at the signs of the squared terms."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Rewrite the given equation of the quadric surface in standard form: $6x=3y^2+2z^2.$ Enter the equation in the form $x=\ldots$"
  answer="x=\frac{y^2}{2}+\frac{z^2}{3}"
  answerForm="solved:x no-like-terms"
  answerDisplay="$x=\tfrac{y^2}{2}+\tfrac{z^2}{3}$"
  hint="Divide both sides by the coefficient of the first-power variable, and reduce each fraction."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A closed oval surface inside a box with x from −10 to 10, y from −20 to 20, and z from −15 to 15. The surface touches every face of the box: it is 20 units long along x, 40 along y, and 30 along z.","unit":7,"projection":{"x":[239,0.57],"y":[-8.6,1],"z":[90,0.89]},"boxes":[{"from":[-10,-20,-15],"to":[10,20,15],"hidden":"dashed","ticks":[{"edge":"1*0","step":10,"along":"-z","label":"y"},{"edge":"10*","step":5,"along":"-y","label":"z"},{"edge":"*10","step":5,"along":"y","label":"x"}]}],"quadrics":[{"kind":"ellipsoid","a":10,"b":20,"c":15,"mesh":[24,12]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the graph of the given quadric surface above to answer the question. Specify the name of the quadric surface."
  answer="ellipsoid"
  hint="Decide what kind of curve each coordinate plane cuts from the surface."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which of the equations corresponds to the graph above?"
  answer="$36x^2+9y^2+16z^2=3{,}600$"
  hint="Read from the box how far the surface reaches along one axis, then set the other two variables to zero in each equation."
>}}
$16x^2+9y^2+36z^2=3{,}600$
$9x^2+36y^2+16z^2=3{,}600$
$36x^2+9y^2+16z^2=3{,}600$
{{< /multiplechoice >}}

{{< fillin
  question="Write the equation of the quadric surface in the graph above in standard form. Enter the equation in standard form."
  answer="\frac{x^2}{100}+\frac{y^2}{400}+\frac{z^2}{225}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{x^2}{100}+\tfrac{y^2}{400}+\tfrac{z^2}{225}=1$"
  hint="Divide the equation you chose by its constant, or square the distance from the center to the surface along each axis."
>}}

{{< fillin
  question="Use the method of completing the square to write the equation $x^2+2z^2+6x-8z+1=0$ in standard form. Enter the equation in standard form."
  answer="\frac{(x+3)^2}{16}+\frac{(z-2)^2}{8}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{(x+3)^2}{16}+\tfrac{(z-2)^2}{8}=1$"
  hint="Group the terms in each variable, and factor out the coefficient of the squared term before you complete the square."
>}}

{{< fillin
  question="The cross-sections of the surface $x^2+2z^2+6x-8z+1=0$ parallel to the $xz$-plane all have the same center $(x,z).$ Enter that center $(x,z).$"
  answer="(-3,2)"
  answerForm="decimal"
  answerDisplay="$(-3,2)$"
  hint="After completing the square, find the value of each variable that makes its squared term zero."
>}}

{{< multiplechoice
  question="Identify the surface $x^2+2z^2+6x-8z+1=0.$"
  answer="cylinder"
  hint="Look at the signs and powers of the terms, and check which variables the equation contains."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Use the method of completing the square to write the equation $x^2+4y^2-4z^2-6x-16y-16z+5=0$ in standard form. Enter the equation in standard form."
  answer="\frac{(x-3)^2}{4}+(y-2)^2-(z+2)^2=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{(x-3)^2}{4}+(y-2)^2-(z+2)^2=1$"
  hint="Group the terms in each variable, and factor out the coefficient of the squared term, with its sign, before you complete the square."
>}}

{{< fillin
  question="Enter the center of the surface $x^2+4y^2-4z^2-6x-16y-16z+5=0.$"
  answer="(3,2,-2)"
  answerForm="decimal"
  answerDisplay="$(3,2,-2)$"
  hint="After completing the square, find the value of each variable that makes its squared term zero."
>}}

{{< multiplechoice
  question="Identify the surface $x^2+4y^2-4z^2-6x-16y-16z+5=0.$"
  answer="hyperboloid of one sheet"
  hint="After completing the square, look at the signs of the squared terms and at the constant."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Use the method of completing the square to write the equation $x^2+\tfrac{y^2}{4}-\tfrac{z^2}{3}+6x+9=0$ in standard form. Enter the center of the surface."
  answer="(-3,0,0)"
  answerForm="decimal"
  answerDisplay="$(-3,0,0)$"
  hint="After completing the square, find the value of each variable that makes its squared term zero."
>}}

{{< multiplechoice
  question="Identify the surface $x^2+\tfrac{y^2}{4}-\tfrac{z^2}{3}+6x+9=0.$"
  answer="elliptic cone"
  hint="After completing the square, look at the signs of the squared terms and at the constant."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="Write the standard form of the equation of the ellipsoid centered at the origin that passes through points $A(2,0,0),$ $B(0,0,1),$ and $C\left(\tfrac12,\sqrt{11},\tfrac12\right).$ Enter the equation in standard form."
  answer="\frac{x^2}{4}+\frac{y^2}{16}+z^2=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{x^2}{4}+\tfrac{y^2}{16}+z^2=1$"
  hint="Two of the points lie on coordinate axes and give two of the denominators at once. Substitute the third point to find the one that is left."
>}}

{{< fillin
  question="Determine the intersection points of elliptic cone $x^2-y^2-z^2=0$ with the line of symmetric equations $\tfrac{x-1}{2}=\tfrac{y+1}{3}=z.$ Enter the exact point(s), separated by commas."
  answer="(1,-1,0),(\frac{13}{3},4,\frac{5}{3})"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$(1,-1,0)$ and $\left(\tfrac{13}{3},4,\tfrac53\right)$"
  hint="Write $x$ and $y$ in terms of $z$ from the line, substitute them into the cone, and solve the equation in $z.$"
>}}

{{< multiplechoice
  question="Identify the surface whose points $P(x,y,z)$ are equidistant from point $Q(0,-1,0)$ and plane of equation $y=1.$"
  answer="elliptic paraboloid"
  hint="Find an equation of the surface first, then look at the power of each variable and the signs of the squared terms."
>}}
ellipsoid
hyperboloid of one sheet
hyperboloid of two sheets
elliptic cone
elliptic paraboloid
hyperbolic paraboloid
cylinder
{{< /multiplechoice >}}

{{< fillin
  question="If the surface of a parabolic reflector is described by equation $400z=x^2+y^2,$ find the focal point of the reflector. Enter the point $(x,y,z).$"
  answer="(0,0,100)"
  answerForm="decimal"
  answerDisplay="$(0,0,100)$"
  hint="Set one of the squared variables to zero and compare the trace with the standard equation of a parabola, whose focal length is $p.$"
>}}

{{< fillin
  question="In cartography, Earth is approximated by an oblate spheroid rather than a sphere. The radii at the equator and poles are approximately $3{,}963$ mi and $3{,}950$ mi, respectively. Write the equation in standard form of the ellipsoid that represents the shape of Earth. Assume the center of Earth is at the origin and that the trace formed by plane $z=0$ corresponds to the equator. Enter the equation in standard form."
  answer="\frac{x^2}{3963^2}+\frac{y^2}{3963^2}+\frac{z^2}{3950^2}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{x^2}{3{,}963^2}+\tfrac{y^2}{3{,}963^2}+\tfrac{z^2}{3{,}950^2}=1$"
  hint="Set $z=0,$ and ask what the radius of the trace has to be. Then find where the surface meets the $z$-axis."
>}}

### Use traces to draw the intersections of quadric surfaces with the coordinate planes

{{< fillin
  question="Find the trace of the given quadric surface in the specified plane of coordinates and sketch it: $x^2+z^2+4y=0,$ $z=0.$ Enter an equation of the trace."
  answer="y=-\frac{x^2}{4}"
  answerDisplay="$y=-\tfrac{x^2}{4}$"
  hint="Substitute the value that the plane gives into the equation of the surface."
>}}

{{< multiplechoice
  question="What kind of curve is the trace of the quadric surface $x^2+z^2+4y=0$ in the plane $z=0?$"
  answer="parabola"
  hint="Look at the powers of the two variables that remain in the equation of the trace."
>}}
parabola
ellipse
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="Find the trace of the given quadric surface in the specified plane of coordinates and sketch it: $-4x^2+25y^2+z^2=100,$ $x=0.$ Enter an equation of the trace."
  answer="\frac{y^2}{4}+\frac{z^2}{100}=1"
  answerDisplay="$\tfrac{y^2}{4}+\tfrac{z^2}{100}=1$"
  hint="Substitute the value that the plane gives into the equation of the surface."
>}}

{{< multiplechoice
  question="What kind of curve is the trace of the quadric surface $-4x^2+25y^2+z^2=100$ in the plane $x=0?$"
  answer="ellipse"
  hint="Look at the powers and the signs of the two variables that remain in the equation of the trace."
>}}
parabola
ellipse
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="A heart-shaped surface is given by equation $\left(x^2+\tfrac94y^2+z^2-1\right)^3-x^2z^3-\tfrac{9}{80}y^2z^3=0.$ Determine and sketch the trace of the heart-shaped surface on the $xz$-plane. Enter an equation of the trace."
  answer="(x^2+z^2-1)^3-x^2z^3=0"
  answerDisplay="$(x^2+z^2-1)^3-x^2z^3=0$"
  hint="Decide which variable is zero at every point of that plane, and substitute."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere of radius 2 centered at the origin with an upright circular cylinder of radius 1 passing through it off-center, touching the side of the sphere, inside a box with x and y from −2 to 2 and z from −2.5 to 2.5. The curve where the two surfaces meet is drawn.","unit":48,"projection":{"x":[234,0.6],"y":[-9.5,1],"z":[90,0.93]},"boxes":[{"from":[-2,-2,-2.5],"to":[2,2,2.5],"hidden":"dashed","ticks":[{"edge":"1*0","step":1,"along":"-z","label":"y"},{"edge":"10*","step":1,"along":"-y","label":"z"},{"edge":"*10","step":1,"along":"y","label":"x"}]}],"quadrics":[{"kind":"sphere","r":2,"fill":0.14},{"kind":"cylinder","at":[1,0,0],"r":1,"from":-2.5,"to":2.5,"fill":0.14,"inside":0.14}],"curves":[{"x":"1+cos(t)","y":"sin(t)","z":"2sin(t/2)","from":0,"to":"4pi","hidden":"omit"}]}
{{< /apfigure >}}

{{< fillin
  question="The intersection between cylinder $(x-1)^2+y^2=1$ and sphere $x^2+y^2+z^2=4,$ shown above, is called a Viviani curve. Solve the system consisting of the equations of the surfaces to find the equations of the intersection curve. Enter $x$ in terms of $z.$"
  answer="2-\frac{z^2}{2}"
  answerDisplay="$x=2-\tfrac{z^2}{2}$"
  hint="Expand the equation of the cylinder, and use it to replace $x^2+y^2$ in the equation of the sphere."
>}}

{{< fillin
  question="For the same Viviani curve, the intersection of cylinder $(x-1)^2+y^2=1$ and sphere $x^2+y^2+z^2=4,$ find $y$ in terms of $z,$ where $z\in[-2,2].$ Enter the expression(s) for $y$ in terms of $z,$ separated by commas."
  answer="\frac{z}{2}\sqrt{4-z^2},-\frac{z}{2}\sqrt{4-z^2}"
  answerMode="unordered"
  accept="\frac{1}{2}\sqrt{4z^2-z^4},-\frac{1}{2}\sqrt{4z^2-z^4};;\sqrt{z^2-\frac{z^4}{4}},-\sqrt{z^2-\frac{z^4}{4}};;\frac{|z|}{2}\sqrt{4-z^2},-\frac{|z|}{2}\sqrt{4-z^2}"
  answerDisplay="$y=\pm\tfrac{z}{2}\sqrt{4-z^2}$"
  hint="Substitute your expression for $x$ into one of the two equations, solve for $y^2,$ and take square roots."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.6: Quadric Surfaces](https://openstax.org/books/calculus-volume-3/pages/2-6-quadric-surfaces) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source’s figures are recreated as apfigure specs, drawn in one color with flat tints; each lettered panel is a figure of its own. The surface $z=x^3$ is drawn with the axes through its true origin, where the source’s art sets them at one corner of the sheet, and the saddle-shaped and bowl-shaped surfaces, which the art draws without numbers, are fitted to its outline. The unnumbered minor ticks on the edges of the box frames are left out, and an axis letter that the art leaves out of one graph in the exercises is added. The photographs of the sculpture, the cooling tower, and the satellite dishes are omitted, with the words that point to them and their credit. The two picture tables of common quadric surfaces are given as one table followed by six figures, each with its notes, their caption’s “Quadratic” is corrected to “Quadric,” and the sentences that introduce them are reworded to match. Cross-references to numbered figures are reworded to point in place. The second coordinate of the center of the elliptic paraboloid in the last example is corrected, with a source note, and so is the sentence on the traces of an elliptic paraboloid, which the source gives for the $xy$-plane itself. In the table of common quadric surfaces, the entry for the elliptic paraboloid in the plane $z=p$ names the single point and the empty case, and the glossary entry for a trace includes the planes parallel to a coordinate plane, each with a note. The checkpoints are interactive: the first is asked as a choice among four graphs, the second as a choice among four descriptions, followed by the equations of the traces in the $xy$- and $xz$-planes, without the trace in the $yz$-plane or the source’s answer graphs, and in the third the equation in standard form and the center are asked beside the name of the surface. Selected end-of-section exercises were adapted into interactive practice, with instructions on the form of the answer added. The [T] markers are dropped, and the sketches are not asked. In the exercises that describe a cylinder, the direction of the rulings is asked. In the exercise on $x^2+5y^2-8z^2=0$ only the name is asked, and in the one on $x^2+\tfrac{y^2}{4}-\tfrac{z^2}{3}+6x+9=0$ only the center and the name, since more than one equation would serve as the standard form. The center of the surface is asked in each exercise on completing the square, in the first of them as the center of its cross-sections. In the exercise on the points equidistant from a point and a plane, only the name of the surface is asked, not its equation. The exercise on the intersection of a cylinder and an ellipsoid, which needs a computer algebra system, is not asked. The hint in the exercise on the Viviani curve is replaced, its curve is drawn in the figure, and its computer algebra part is not asked; of the exercise on the shape of Earth only the equation of the surface is asked, and of the heart-shaped surface only the trace.</small>
