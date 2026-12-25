---
title: Vector Fields
description: >-
  Vector fields in the plane and in space, radial, rotational, and unit vector
  fields, gradient fields and potential functions, and the cross-partial
  property — adapted from OpenStax Calculus Volume 3, Section 6.1.
source_section: "6.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize a vector field in a plane or in space.
- Sketch a vector field from a given equation.
- Identify a conservative field and its associated potential function.
{{< /callout >}}

Vector fields are an important tool for describing many physical concepts, such as gravitation and electromagnetism, which affect the behavior of objects over a large region of a plane or of space. They are also useful for dealing with large-scale behavior such as atmospheric storms or deep-sea ocean currents. In this section, we examine the basic definitions and graphs of vector fields so we can study them in more detail in the rest of this chapter.

## Examples of Vector Fields

How can we model the gravitational force exerted by multiple astronomical objects? How can we model the velocity of water particles on the surface of a river? The figure below gives a visual representation of the first of these phenomena.

The figure shows a gravitational field exerted by two astronomical objects, such as a star and a planet or a planet and a moon. At any point in the figure, the vector associated with a point gives the net gravitational force exerted by the two objects on an object of unit mass. The vectors of largest magnitude in the figure are the vectors closest to the larger object. The larger object has greater mass, so it exerts a gravitational force of greater magnitude than the smaller object.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two circles without axes: a large one on the left and a small one on the right. Arrows around the large circle point toward its center, and those nearest to it are the longest. Around the small circle, arrows point toward its center. Between the two circles the arrows shrink almost to nothing, and beyond the small circle they point back to the left.","axes":false,"xMin":-3.4,"xMax":9.4,"yMin":-3.2,"yMax":3.2,"unit":44,"grid":false,"vectorField":{"P":"-5x/(x^2+y^2)^(3/2)-(x-6.5)/((x-6.5)^2+y^2)^(3/2)","Q":"-5y/(x^2+y^2)^(3/2)-y/((x-6.5)^2+y^2)^(3/2)","xStep":0.5,"yStep":0.5,"xFrom":-3,"xTo":9,"yFrom":-3,"yTo":3,"scale":0.4,"exclude":[{"at":[0,0],"r":1.9},{"at":[6.5,0],"r":0.95}]},"circles":[{"at":[0,0],"r":0.8},{"at":[6.5,0],"r":0.35}]}
{{< /apfigure >}}

*The gravitational field exerted by two astronomical bodies on a small object.*

The velocity of a river at points on its surface can be shown in the same way. The vector associated with a given point on the river’s surface gives the velocity of the water at that point. Where the vectors are small in magnitude, the water is flowing slowly on that part of the surface. As the water moves along, it may encounter some rapids around a rock. The speed of the water increases, and a whirlpool occurs in part of the rapids.

Each of these is an example of a vector field. Intuitively, a vector field is a map of vectors. In this section, we study vector fields in $\mathbb{R}^2$ and $\mathbb{R}^3.$

{{< callout type="info" >}}
**Definition.** A **vector field** $\mathbf{F}$ in $\mathbb{R}^2$ is an assignment of a two-dimensional vector $\mathbf{F}(x,y)$ to each point $(x,y)$ of a subset $D$ of $\mathbb{R}^2.$ The subset $D$ is the **domain** of the vector field.

A vector field $\mathbf{F}$ in $\mathbb{R}^3$ is an assignment of a three-dimensional vector $\mathbf{F}(x,y,z)$ to each point $(x,y,z)$ of a subset $D$ of $\mathbb{R}^3.$ The subset $D$ is the domain of the vector field.
{{< /callout >}}

## Vector Fields in $\mathbb{R}^2$

A vector field in $\mathbb{R}^2$ can be represented in either of two equivalent ways. The first way is to use a vector with components that are two-variable functions:

$$
\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle.
$$

The second way is to use the standard unit vectors:

$$
\mathbf{F}(x,y)=P(x,y)\,\mathbf{i}+Q(x,y)\,\mathbf{j}.
$$

A vector field is said to be *continuous* if its component functions are continuous.

### Example: Finding a Vector Associated with a Given Point

Let $\mathbf{F}(x,y)=(2y^2+x-4)\,\mathbf{i}+\cos(x)\,\mathbf{j}$ be a vector field in $\mathbb{R}^2.$ Note that this is an example of a continuous vector field since both component functions are continuous. What vector is associated with point $(0,-1)?$

**Solution**

Substitute the point values for $x$ and $y\text{:}$

$$
\begin{aligned}\mathbf{F}(0,-1)&=(2(-1)^2+0-4)\,\mathbf{i}+\cos(0)\,\mathbf{j}\\[4pt]&=-2\,\mathbf{i}+\mathbf{j}.\end{aligned}
$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Let $\mathbf{G}(x,y)=x^2y\,\mathbf{i}-(x+y)\,\mathbf{j}$ be a vector field in $\mathbb{R}^2.$ What vector is associated with the point $(-2,3)?$ Enter $\mathbf{G}(-2,3)$ as a vector."
  answer="\langle12,-1\rangle"
  answerForm="decimal"
  answerDisplay="$12\,\mathbf{i}-\mathbf{j}$"
  hint="Substitute the point values into the vector function."
>}}

## Drawing a Vector Field

We can now represent a vector field in terms of its components of functions or unit vectors, but representing it visually by sketching it is more complex because the domain of a vector field is in $\mathbb{R}^2,$ as is the range. Therefore the “graph” of a vector field in $\mathbb{R}^2$ lives in four-dimensional space. Since we cannot represent four-dimensional space visually, we instead draw vector fields in $\mathbb{R}^2$ in a plane itself. To do this, draw the vector associated with a given point at the point in a plane. For example, suppose the vector associated with point $(4,-1)$ is $\langle3,1\rangle.$ Then, we would draw vector $\langle3,1\rangle$ at point $(4,-1).$

We should plot enough vectors to see the general shape, but not so many that the sketch becomes a jumbled mess. If we were to plot the image vector at each point in the region, the vectors would fill the region completely and the sketch would be useless. Instead, we can choose points at the intersections of grid lines and plot a sample of several vectors from each quadrant of a rectangular coordinate system in $\mathbb{R}^2.$

There are two types of vector fields in $\mathbb{R}^2$ on which this chapter focuses: radial fields and rotational fields. Radial fields model certain gravitational fields and energy source fields, and rotational fields model the movement of a fluid in a vortex. In a **radial field**, all vectors either point directly toward or directly away from the origin. Furthermore, the magnitude of any vector depends only on its distance from the origin. In a radial field, the vector located at point $(x,y)$ is perpendicular to the circle centered at the origin that contains point $(x,y),$ and all other vectors on this circle have the same magnitude.

### Example: Drawing a Radial Vector Field

Sketch the vector field $\mathbf{F}(x,y)=\tfrac{x}{2}\,\mathbf{i}+\tfrac{y}{2}\,\mathbf{j}.$

**Solution**

To sketch this vector field, choose a sample of points from each quadrant and compute the corresponding vector. The following table gives a representative sample of points in a plane and the corresponding vectors.

| $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(1,0)$ | $\langle\tfrac{1}{2},0\rangle$ | $(2,0)$ | $\langle1,0\rangle$ | $(1,1)$ | $\langle\tfrac{1}{2},\tfrac{1}{2}\rangle$ |
| $(0,1)$ | $\langle0,\tfrac{1}{2}\rangle$ | $(0,2)$ | $\langle0,1\rangle$ | $(-1,1)$ | $\langle-\tfrac{1}{2},\tfrac{1}{2}\rangle$ |
| $(-1,0)$ | $\langle-\tfrac{1}{2},0\rangle$ | $(-2,0)$ | $\langle-1,0\rangle$ | $(-1,-1)$ | $\langle-\tfrac{1}{2},-\tfrac{1}{2}\rangle$ |
| $(0,-1)$ | $\langle0,-\tfrac{1}{2}\rangle$ | $(0,-2)$ | $\langle0,-1\rangle$ | $(1,-1)$ | $\langle\tfrac{1}{2},-\tfrac{1}{2}\rangle$ |

The first of the following figures shows the vector field. To see that each vector is perpendicular to the corresponding circle, the second shows circles overlain on the vector field.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows with dots at their tails on a coordinate plane with x from −4 to 4 and y from −3 to 3. Every arrow points straight away from the origin, and the arrows grow longer with distance from the origin.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"x/2","Q":"y/2","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3,"dots":true},"xBareTicks":[-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"xTickOffset":125,"yTickOffset":163}
{{< /apfigure >}}

*(a) A visual representation of the radial vector field $\mathbf{F}(x,y)=\tfrac{x}{2}\,\mathbf{i}+\tfrac{y}{2}\,\mathbf{j}.$*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same arrows pointing away from the origin, with circles of radius 1, 2, and 3 centered at the origin. Each arrow on a circle crosses it at a right angle.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"x/2","Q":"y/2","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":2},{"at":[0,0],"r":3}],"xBareTicks":[-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"xTickOffset":125,"yTickOffset":163}
{{< /apfigure >}}

*(b) The radial vector field $\mathbf{F}(x,y)=\tfrac{x}{2}\,\mathbf{i}+\tfrac{y}{2}\,\mathbf{j}$ with overlaid circles. Notice that each vector is perpendicular to the circle on which it is located.*

{{< multiplechoice
  question="Draw the radial field $\mathbf{F}(x,y)=-\tfrac{x}{3}\,\mathbf{i}-\tfrac{y}{3}\,\mathbf{j}.$ Which graph shows this field?"
  mode="graph"
  answerIndex="2"
  hint="Sketch enough vectors to get an idea of the shape."
>}}
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3, longer with distance from the origin. The arrows circle the origin counterclockwise.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"-y/3","Q":"x/3","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":125,"yTickOffset":163}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3, longer with distance from the origin. Every arrow points straight away from the origin.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"x/3","Q":"y/3","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":125,"yTickOffset":163}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3, longer with distance from the origin. Every arrow points straight at the origin.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"-x/3","Q":"-y/3","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":125,"yTickOffset":163}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3, longer with distance from the origin. On the x-axis the arrows point away from the origin, on the y-axis they point toward it, and elsewhere they point away from the y-axis and toward the x-axis.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"x/3","Q":"-y/3","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":125,"yTickOffset":163}
{{< /multiplechoice >}}

In contrast to radial fields, in a **rotational field**, the vector at point $(x,y)$ is tangent (not perpendicular) to a circle with radius $r=\sqrt{x^2+y^2}.$ In a standard rotational field, all vectors point either in a clockwise direction or in a counterclockwise direction, and the magnitude of a vector depends only on its distance from the origin. Both of the following examples are clockwise rotational fields, and we see from their visual representations that the vectors appear to rotate around the origin.

### Example: Chapter Opener: Drawing a Rotational Vector Field

Sketch the vector field $\mathbf{F}(x,y)=\langle y,-x\rangle.$

**Solution**

Create a table (see the one that follows) using a representative sample of points in a plane and their corresponding vectors. The figures after the table show the resulting vector field.

| $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(1,0)$ | $\langle0,-1\rangle$ | $(2,0)$ | $\langle0,-2\rangle$ | $(1,1)$ | $\langle1,-1\rangle$ |
| $(0,1)$ | $\langle1,0\rangle$ | $(0,2)$ | $\langle2,0\rangle$ | $(-1,1)$ | $\langle1,1\rangle$ |
| $(-1,0)$ | $\langle0,1\rangle$ | $(-2,0)$ | $\langle0,2\rangle$ | $(-1,-1)$ | $\langle-1,1\rangle$ |
| $(0,-1)$ | $\langle-1,0\rangle$ | $(0,-2)$ | $\langle-2,0\rangle$ | $(1,-1)$ | $\langle-1,-1\rangle$ |

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x and y from −3 to 3. The arrows circle the origin clockwise and grow longer with distance from the origin.","xMin":-3.4,"xMax":3.4,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"y","Q":"-x","xStep":0.5,"yStep":0.5,"xFrom":-3,"xTo":3,"yFrom":-3,"yTo":3},"xBareTicks":[-3,-2,-1,1,2,3],"yBareTicks":[-3,-2,-1,1,2,3]}
{{< /apfigure >}}

*(a) A visual representation of vector field $\mathbf{F}(x,y)=\langle y,-x\rangle.$*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same clockwise arrows, with circles of radius 1, 2, and 3 centered at the origin. Each arrow whose tail is on a circle touches the circle there without crossing it.","xMin":-3.4,"xMax":3.4,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":false,"tickStep":1,"vectorField":{"P":"y","Q":"-x","xStep":0.5,"yStep":0.5,"xFrom":-3,"xTo":3,"yFrom":-3,"yTo":3},"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":2},{"at":[0,0],"r":3}]}
{{< /apfigure >}}

*(b) Vector field $\mathbf{F}(x,y)=\langle y,-x\rangle$ with circles centered at the origin.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle centered at the origin, with the point (a, b) marked on it in the first quadrant. Two arrows of equal length start at the point: ⟨a, b⟩ points straight away from the origin, and F(a, b) points down and to the right along the tangent line. A square marks the right angle between them, and a dashed radius joins the origin to the point.","xMin":-3.2,"xMax":5.2,"yMin":-3.2,"yMax":4.2,"unit":40,"grid":false,"circles":[{"at":[0,0],"r":2.5}],"segments":[{"from":[0,0],"to":[1.5,2],"dashed":true},{"from":[1.5,2],"to":[3,4],"arrows":"end"},{"from":[1.5,2],"to":[3.5,0.5],"arrows":"end"},{"from":[1.68,2.24],"to":[1.92,2.06]},{"from":[1.92,2.06],"to":[1.74,1.82]}],"points":[{"at":[1.5,2]}],"texts":[{"at":[1.5,2],"text":"(\\mathit{a}, \\mathit{b})","dx":-20,"dy":14,"anchor":"end"},{"at":[3,4],"text":"⟨\\mathit{a}, \\mathit{b}⟩","dx":8,"dy":6},{"at":[3.5,0.5],"text":"\\mathbf{F}(\\mathit{a}, \\mathit{b})","dx":8,"dy":6}]}
{{< /apfigure >}}

*(c) Vector $\mathbf{F}(a,b)$ is perpendicular to radial vector $\langle a,b\rangle$ at point $(a,b).$*

**Analysis**

Note that vector $\mathbf{F}(a,b)=\langle b,-a\rangle$ points clockwise and is perpendicular to radial vector $\langle a,b\rangle.$ (We can verify this assertion by computing the dot product of the two vectors: $\langle a,b\rangle\cdot\langle b,-a\rangle=ab-ab=0.)$ Furthermore, vector $\langle b,-a\rangle$ has length $r=\sqrt{a^2+b^2}.$ Thus, we have a complete description of this rotational vector field: the vector associated with point $(a,b)$ is the vector with length $r$ tangent to the circle with radius $r,$ and it points in the clockwise direction.

*Source note:* The source computes this dot product with $\langle-b,a\rangle,$ which is the opposite of $\mathbf{F}(a,b).$ It is computed with $\mathbf{F}(a,b)$ itself here.

Sketches such as these are often used to analyze major storm systems, including **hurricanes** and cyclones. In the northern hemisphere, storms rotate counterclockwise; in the southern hemisphere, storms rotate clockwise. (This is an effect caused by Earth’s rotation about its axis and is called the Coriolis Effect.)

### Example: Sketching a Vector Field

Sketch vector field $\mathbf{F}(x,y)=\tfrac{y}{x^2+y^2}\,\mathbf{i}-\tfrac{x}{x^2+y^2}\,\mathbf{j}.$

**Solution**

To visualize this vector field, first note that the dot product $\mathbf{F}(a,b)\cdot(a\,\mathbf{i}+b\,\mathbf{j})$ is zero for any point $(a,b).$ Therefore, each vector is tangent to the circle on which it is located. Also, as $(a,b)\to(0,0),$ the magnitude of $\mathbf{F}(a,b)$ goes to infinity. To see this, note that

$$
\lVert\mathbf{F}(a,b)\rVert=\sqrt{\tfrac{a^2+b^2}{(a^2+b^2)^2}}=\sqrt{\tfrac{1}{a^2+b^2}}.
$$

Since $\tfrac{1}{a^2+b^2}\to\infty$ as $(a,b)\to(0,0),$ then $\lVert\mathbf{F}(a,b)\rVert\to\infty$ as $(a,b)\to(0,0).$ This vector field looks similar to the vector field in the preceding example, but in this case the magnitudes of the vectors close to the origin are large. The table below shows a sample of points and the corresponding vectors, and the figure after it shows the vector field. Note that this vector field models the whirlpool motion of the river described at the start of this section. The domain of this vector field is all of $\mathbb{R}^2$ except for point $(0,0).$

| $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ | $(x,y)$ | $\mathbf{F}(x,y)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(1,0)$ | $\langle0,-1\rangle$ | $(2,0)$ | $\langle0,-\tfrac{1}{2}\rangle$ | $(1,1)$ | $\langle\tfrac{1}{2},-\tfrac{1}{2}\rangle$ |
| $(0,1)$ | $\langle1,0\rangle$ | $(0,2)$ | $\langle\tfrac{1}{2},0\rangle$ | $(-1,1)$ | $\langle\tfrac{1}{2},\tfrac{1}{2}\rangle$ |
| $(-1,0)$ | $\langle0,1\rangle$ | $(-2,0)$ | $\langle0,\tfrac{1}{2}\rangle$ | $(-1,-1)$ | $\langle-\tfrac{1}{2},\tfrac{1}{2}\rangle$ |
| $(0,-1)$ | $\langle-1,0\rangle$ | $(0,-2)$ | $\langle-\tfrac{1}{2},0\rangle$ | $(1,-1)$ | $\langle-\tfrac{1}{2},-\tfrac{1}{2}\rangle$ |

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x and y from −3 to 3. The arrows circle the origin clockwise. They are longest near the origin and shorten with distance from it. No arrow is drawn at the origin.","xMin":-3.3,"xMax":3.3,"yMin":-3.3,"yMax":3.3,"unit":50,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"y/(x^2+y^2)","Q":"-x/(x^2+y^2)","xStep":0.5,"yStep":0.5,"xFrom":-2.75,"xTo":2.75,"yFrom":-2.75,"yTo":2.75,"scale":0.45,"exclude":[{"at":[0,0],"r":0.6}]},"xTickOffset":157,"yTickOffset":157}
{{< /apfigure >}}

*A visual representation of vector field $\mathbf{F}(x,y)=\tfrac{y}{x^2+y^2}\,\mathbf{i}-\tfrac{x}{x^2+y^2}\,\mathbf{j}.$ This vector field could be used to model whirlpool motion of a fluid.*

{{< multiplechoice
  question="Sketch vector field $\mathbf{F}(x,y)=\langle-2y,2x\rangle.$ Is the vector field radial, rotational, or neither?"
  answer="rotational"
  hint="Substitute enough points into $\mathbf{F}$ to get an idea of the shape."
>}}
radial
rotational
neither
{{< /multiplechoice >}}

### Example: Velocity Field of a Fluid

Suppose that $\mathbf{v}(x,y)=-\tfrac{2y}{x^2+y^2}\,\mathbf{i}+\tfrac{2x}{x^2+y^2}\,\mathbf{j}$ is the velocity field of a fluid. How fast is the fluid moving at point $(1,-1)?$ (Assume the units of speed are meters per second.)

**Solution**

To find the velocity of the fluid at point $(1,-1),$ substitute the point into $\mathbf{v}\text{:}$

$$
\mathbf{v}(1,-1)=-\tfrac{2(-1)}{1+1}\,\mathbf{i}+\tfrac{2(1)}{1+1}\,\mathbf{j}=\mathbf{i}+\mathbf{j}.
$$

The speed of the fluid at $(1,-1)$ is the magnitude of this vector. Therefore, the speed is $\lVert\mathbf{i}+\mathbf{j}\rVert=\sqrt{2}$ m/sec.

{{< fillin
  question="Vector field $\mathbf{v}(x,y)=\langle4\lvert x\rvert,1\rangle$ models the velocity of water on the surface of a river. What is the speed of the water at point $(2,3)?$ Enter the exact speed in meters per second."
  answer="\sqrt{65}"
  answerForm="exact"
  answerDisplay="$\sqrt{65}$ m/sec"
  hint="Remember, speed is the magnitude of velocity."
>}}

We have examined vector fields that contain vectors of various magnitudes, but just as we have unit vectors, we can also have a unit vector field. A vector field $\mathbf{F}$ is a **unit vector field** if the magnitude of each vector in the field is $1.$ In a unit vector field, the only relevant information is the direction of each vector.

### Example: A Unit Vector Field

Show that the vector field $\mathbf{G}(x,y)=\left\langle\tfrac{y}{\sqrt{x^2+y^2}},-\tfrac{x}{\sqrt{x^2+y^2}}\right\rangle$ is a unit vector field.

**Solution**

To show that $\mathbf{G}$ is a unit field, we must show that the magnitude of each vector is $1.$ Note that

$$
\begin{aligned}\sqrt{\left(\tfrac{y}{\sqrt{x^2+y^2}}\right)^2+\left(-\tfrac{x}{\sqrt{x^2+y^2}}\right)^2}&=\sqrt{\tfrac{y^2}{x^2+y^2}+\tfrac{x^2}{x^2+y^2}}\\[4pt]&=\sqrt{\tfrac{x^2+y^2}{x^2+y^2}}\\[4pt]&=1.\end{aligned}
$$

Therefore, $\mathbf{G}$ is a unit vector field.

{{< multiplechoice
  question="Is vector field $\mathbf{F}(x,y)=\langle-y,x\rangle$ a unit vector field?"
  answer="no"
  hint="Calculate the magnitude of $\mathbf{F}$ at an arbitrary point $(x,y).$"
>}}
yes
no
{{< /multiplechoice >}}

Why are unit vector fields important? Suppose we are studying the flow of a fluid, and we care only about the direction in which the fluid is flowing at a given point. In this case, the speed of the fluid (which is the magnitude of the corresponding velocity vector) is irrelevant, because all we care about is the direction of each vector. Therefore, the unit vector field associated with velocity is the field we would study.

If $\mathbf{F}=\langle P,Q,R\rangle$ is a vector field, then the corresponding unit vector field is $\left\langle\tfrac{P}{\lVert\mathbf{F}\rVert},\tfrac{Q}{\lVert\mathbf{F}\rVert},\tfrac{R}{\lVert\mathbf{F}\rVert}\right\rangle.$ Notice that if $\mathbf{F}(x,y)=\langle y,-x\rangle$ is the vector field from the example on drawing a rotational vector field, then the magnitude of $\mathbf{F}$ is $\sqrt{x^2+y^2},$ and therefore the corresponding unit vector field is the field $\mathbf{G}$ from the previous example.

If $\mathbf{F}$ is a vector field, then the process of dividing $\mathbf{F}$ by its magnitude to form unit vector field $\mathbf{F}/\lVert\mathbf{F}\rVert$ is called *normalizing* the field $\mathbf{F}.$

## Vector Fields in $\mathbb{R}^3$

We have seen several examples of vector fields in $\mathbb{R}^2;$ let’s now turn our attention to vector fields in $\mathbb{R}^3.$ These vector fields can be used to model gravitational or electromagnetic fields, and they can also be used to model fluid flow or heat flow in three dimensions. A two-dimensional vector field can really only model the movement of water on a two-dimensional slice of a river (such as the river’s surface). Since a river flows through three spatial dimensions, to model the flow of the entire depth of the river, we need a vector field in three dimensions.

The extra dimension of a three-dimensional field can make vector fields in $\mathbb{R}^3$ more difficult to visualize, but the idea is the same. To visualize a vector field in $\mathbb{R}^3,$ plot enough vectors to show the overall shape. We can use a similar method to visualizing a vector field in $\mathbb{R}^2$ by choosing points in each octant.

Just as with vector fields in $\mathbb{R}^2,$ we can represent vector fields in $\mathbb{R}^3$ with component functions. We simply need an extra component function for the extra dimension. We write either

$$
\mathbf{F}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle
$$

or

$$
\mathbf{F}(x,y,z)=P(x,y,z)\,\mathbf{i}+Q(x,y,z)\,\mathbf{j}+R(x,y,z)\,\mathbf{k}.
$$

### Example: Sketching a Vector Field in Three Dimensions

Describe vector field $\mathbf{F}(x,y,z)=\langle1,1,z\rangle.$

**Solution**

For this vector field, the $x$ and $y$ components are constant, so every point in $\mathbb{R}^3$ has an associated vector with $x$ and $y$ components equal to one. To visualize $\mathbf{F},$ we first consider what the field looks like in the $xy$-plane. In the $xy$-plane, $z=0.$ Hence, each point of the form $(a,b,0)$ has vector $\langle1,1,0\rangle$ associated with it. For points not in the $xy$-plane but slightly above it, the associated vector has a small but positive $z$ component, and therefore the associated vector points slightly upward. For points that are far above the $xy$-plane, the $z$ component is large, so the vector is almost vertical. The following figure shows this vector field.

{{< apfigure kind="space" >}}
{"ariaLabel":"Arrows at points of a box centered at the origin, on x-, y-, and z-axes. All arrows have the same slant toward positive x and positive y. At the level of the origin they are horizontal, above it they also point up, and below it down, more steeply the farther they are from that level.","unit":62,"projection":{"x":[212,0.75],"y":[-9,1],"z":[90,1]},"axes":{"x":[-3,3],"y":[-3,3.8],"z":[-3,3.8]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"1","Q":"1","R":"z","xFrom":-2,"xTo":2,"xStep":1,"yFrom":-2,"yTo":2,"yStep":1,"zFrom":-2,"zTo":2,"zStep":1}}
{{< /apfigure >}}

*A visual representation of vector field $\mathbf{F}(x,y,z)=\langle1,1,z\rangle.$*

{{< multiplechoice
  question="Sketch vector field $\mathbf{G}(x,y,z)=\langle2,\tfrac{z}{2},1\rangle.$ Which graph shows this field?"
  mode="graph"
  answerIndex="1"
  hint="Substitute enough points into the vector field to get an idea of the general shape."
>}}
{"kind":"space","ariaLabel":"Arrows at points of a box centered at the origin, on x-, y-, and z-axes. Every arrow points toward positive x and upward. On the side where y is positive the arrows also lean toward positive y, where y is negative toward negative y, and more so farther from the xz-plane.","unit":62,"projection":{"x":[215,0.4],"y":[-4,1],"z":[90,1]},"axes":{"x":[-3,4.6],"y":[-3,3.6],"z":[-3,3]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"2","Q":"y/2","R":"1","xFrom":-2,"xTo":2,"xStep":2,"yFrom":-2,"yTo":2,"yStep":2,"zFrom":-2,"zTo":2,"zStep":1,"scale":0.4}}
===OPT===
{"kind":"space","ariaLabel":"Arrows at points of a box centered at the origin, on x-, y-, and z-axes. Every arrow points toward positive x and upward. Above the xy-plane the arrows also lean toward positive y, below it toward negative y, and more so farther from the plane.","unit":62,"projection":{"x":[215,0.4],"y":[-4,1],"z":[90,1]},"axes":{"x":[-3,4.6],"y":[-3,3.6],"z":[-3,3]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"2","Q":"z/2","R":"1","xFrom":-2,"xTo":2,"xStep":2,"yFrom":-2,"yTo":2,"yStep":2,"zFrom":-2,"zTo":2,"zStep":1,"scale":0.4}}
===OPT===
{"kind":"space","ariaLabel":"Arrows at points of a box centered at the origin, on x-, y-, and z-axes. Every arrow points toward positive x and upward. The arrows also lean toward positive y, all by the same amount, so all of them are parallel and of equal length.","unit":62,"projection":{"x":[215,0.4],"y":[-4,1],"z":[90,1]},"axes":{"x":[-3,4.6],"y":[-3,3.6],"z":[-3,3]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"2","Q":"2","R":"1","xFrom":-2,"xTo":2,"xStep":2,"yFrom":-2,"yTo":2,"yStep":2,"zFrom":-2,"zTo":2,"zStep":1,"scale":0.4}}
===OPT===
{"kind":"space","ariaLabel":"Arrows at points of a box centered at the origin, on x-, y-, and z-axes. Every arrow points toward positive x and upward. Above the xy-plane the arrows also lean toward negative y, below it toward positive y, and more so farther from the plane.","unit":62,"projection":{"x":[215,0.4],"y":[-4,1],"z":[90,1]},"axes":{"x":[-3,4.6],"y":[-3,3.6],"z":[-3,3]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"2","Q":"-z/2","R":"1","xFrom":-2,"xTo":2,"xStep":2,"yFrom":-2,"yTo":2,"yStep":2,"zFrom":-2,"zTo":2,"zStep":1,"scale":0.4}}
{{< /multiplechoice >}}

In the next example, we explore one of the classic cases of a three-dimensional vector field: a gravitational field.

### Example: Describing a Gravitational Vector Field

Newton’s law of gravitation states that $\mathbf{F}=-G\tfrac{m_1m_2}{r^2}\,\hat{\mathbf{r}},$ where $G$ is the universal gravitational constant. It describes the gravitational field exerted by an object (object 1) of mass $m_1$ located at the origin on another object (object 2) of mass $m_2$ located at point $(x,y,z).$ Field $\mathbf{F}$ denotes the gravitational force that object 1 exerts on object 2, $r$ is the distance between the two objects, and $\hat{\mathbf{r}}$ indicates the unit vector from the first object to the second. The minus sign shows that the gravitational force attracts toward the origin; that is, the force of object 1 is attractive. Sketch the vector field associated with this equation.

**Solution**

Since object 1 is located at the origin, the distance between the objects is given by $r=\sqrt{x^2+y^2+z^2}.$ The unit vector from object 1 to object 2 is $\hat{\mathbf{r}}=\tfrac{\langle x,y,z\rangle}{\lVert\langle x,y,z\rangle\rVert},$ and hence $\hat{\mathbf{r}}=\langle\tfrac{x}{r},\tfrac{y}{r},\tfrac{z}{r}\rangle.$ Therefore, gravitational vector field $\mathbf{F}$ exerted by object 1 on object 2 is

$$
\mathbf{F}=-Gm_1m_2\left\langle\tfrac{x}{r^3},\tfrac{y}{r^3},\tfrac{z}{r^3}\right\rangle.
$$

This is an example of a radial vector field in $\mathbb{R}^3.$

The following figure shows what this gravitational field looks like for a large mass at the origin. Note that the magnitudes of the vectors increase as the vectors get closer to the origin.

{{< apfigure kind="space" >}}
{"ariaLabel":"A small sphere at the origin of x-, y-, and z-axes, inside a box. Arrows at points of the box all point toward the sphere. The nearest ones are long, and those at the edges of the box are very short.","unit":62,"projection":{"x":[212,0.75],"y":[-9,1],"z":[90,1]},"axes":{"x":{"from":-3,"to":3,"hidden":"omit"},"y":{"from":-3,"to":3.8,"hidden":"omit"},"z":{"from":-3,"to":3.8,"hidden":"omit"}},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2]}],"vectorField":{"P":"-x/(x^2+y^2+z^2)^(3/2)","Q":"-y/(x^2+y^2+z^2)^(3/2)","R":"-z/(x^2+y^2+z^2)^(3/2)","xFrom":-2,"xTo":2,"xStep":1,"yFrom":-2,"yTo":2,"yStep":1,"zFrom":-2,"zTo":2,"zStep":1,"scale":0.6},"quadrics":[{"kind":"sphere","r":0.2,"fill":0.3}],"texts":[{"at":[0,0,0],"text":"0","dx":15,"dy":27}]}
{{< /apfigure >}}

*A visual representation of gravitational vector field $\mathbf{F}=-Gm_1m_2\langle\tfrac{x}{r^3},\tfrac{y}{r^3},\tfrac{z}{r^3}\rangle$ for a large mass at the origin.*

{{< fillin
  question="The mass of asteroid 1 is $750{,}000$ kg and the mass of asteroid 2 is $130{,}000$ kg. Assume asteroid 1 is located at the origin, and asteroid 2 is located at $(15,-5,10),$ measured in units of $10^8$ meters. Given that the universal gravitational constant is $G=6.67384\times10^{-11}\text{ m}^3\text{kg}^{-1}\text{s}^{-2},$ find the gravitational force vector that asteroid 1 exerts on asteroid 2. Enter the vector in newtons, with each component rounded to six significant figures."
  answer="\langle-1.49063\times10^{-18},4.96876\times10^{-19},-9.93753\times10^{-19}\rangle"
  answerForm="no-like-terms"
  answerDisplay="$\langle-1.49063\times10^{-18},4.96876\times10^{-19},-9.93753\times10^{-19}\rangle$ N"
  hint="Follow the preceding example and first compute the distance between the asteroids."
>}}

*Source note:* The source gives the position of asteroid 2 in units of $10^8$ kilometers. Its printed answer is the force for units of $10^8$ meters, which the question uses. The last digit of the source’s third component is cut off where it should be rounded; the answer checked here is rounded.

## Gradient Fields

In this section, we study a special kind of vector field called a gradient field or a **conservative field**. These vector fields are extremely important in physics because they can be used to model physical systems in which energy is conserved. Gravitational fields and electric fields associated with a static charge are examples of gradient fields.

Recall that if $f$ is a (scalar) function of $x$ and $y,$ then the gradient of $f$ is

$$
\operatorname{grad}f=\nabla f=f_x(x,y)\,\mathbf{i}+f_y(x,y)\,\mathbf{j}.
$$

We can see from the form in which the gradient is written that $\nabla f$ is a vector field in $\mathbb{R}^2.$ Similarly, if $f$ is a function of $x,$ $y,$ and $z,$ then the gradient of $f$ is

$$
\operatorname{grad}f=\nabla f=f_x(x,y,z)\,\mathbf{i}+f_y(x,y,z)\,\mathbf{j}+f_z(x,y,z)\,\mathbf{k}.
$$

The gradient of a three-variable function is a vector field in $\mathbb{R}^3.$

A gradient field is a vector field that can be written as the gradient of a function, and we have the following definition.

{{< callout type="info" >}}
**Definition.** A vector field $\mathbf{F}$ in $\mathbb{R}^2$ or in $\mathbb{R}^3$ is a **gradient field** if there exists a scalar function $f$ such that $\nabla f=\mathbf{F}.$
{{< /callout >}}

### Example: Sketching a Gradient Vector Field

Use technology to plot the gradient vector field of $f(x,y)=x^2y^2.$

**Solution**

The gradient of $f$ is $\nabla f=\langle2xy^2,2x^2y\rangle.$ To sketch the vector field, use a computer algebra system such as Mathematica. The following figure shows $\nabla f.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x from −5 to 5 and y from −3 to 3. The arrows point away from both axes: up and to the right in the first quadrant, and likewise outward in the others. They are longest near the corners and shrink to dots near the axes.","xMin":-5.4,"xMax":5.4,"yMin":-3.4,"yMax":3.4,"unit":36,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"2x*y^2","Q":"2x^2*y","xStep":0.5,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-3,"yTo":3,"scale":0.004},"xTickOffset":122,"yTickOffset":194}
{{< /apfigure >}}

*The gradient vector field is $\nabla f,$ where $f(x,y)=x^2y^2.$*

{{< multiplechoice
  question="Use technology to plot the gradient vector field of $f(x,y)=\sin x\cos y.$ Which graph shows this field?"
  mode="graph"
  answerIndex="0"
  hint="Find the gradient of $f.$"
>}}
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. On the x-axis the arrows are horizontal, pointing right between about −1.6 and 1.6 and left beyond. All around the point near (1.6, 0) the arrows point toward it, and all around the point near (−1.6, 0) they point away from it.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"cos(x)*cos(y)","Q":"-sin(x)*sin(y)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":123,"yTickOffset":161}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. On the x-axis the arrows are vertical, pointing up between about −1.6 and 1.6 and down beyond.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"-sin(x)*sin(y)","Q":"cos(x)*cos(y)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":123,"yTickOffset":161}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. On the x-axis the arrows are horizontal, pointing right between about −1.6 and 1.6 and left beyond. Above and below the point near (1.6, 0) the arrows point away from it, and above and below the point near (−1.6, 0) they point toward it.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"cos(x)*cos(y)","Q":"sin(x)*sin(y)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":123,"yTickOffset":161}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. All arrows lie along lines of slope 1. Near the x-axis they point up and to the right where x is between 0 and about 3.1, and down and to the left where x is between about −3.1 and 0. There are no arrows on the y-axis.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"sin(x)*cos(y)","Q":"sin(x)*cos(y)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":123,"yTickOffset":161}
{{< /multiplechoice >}}

Consider the function $f(x,y)=x^2y^2$ from the preceding example. The following figure shows the level curves of this function overlaid on the function’s gradient vector field. The gradient vectors are perpendicular to the level curves, and the magnitudes of the vectors get larger as the level curves get closer together, because closely grouped level curves indicate the graph is steep, and the magnitude of the gradient vector is the largest value of the directional derivative. Therefore, you can see the local steepness of a graph by investigating the corresponding function’s gradient field.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Outward arrows on a coordinate plane with x from −5 to 5 and y from −3 to 3, with six curves in each quadrant that bend toward the axes. The arrows cross the curves at right angles, and the curves lie closer together toward the corners, where the arrows are longest.","xMin":-5.4,"xMax":5.4,"yMin":-3.4,"yMax":3.4,"unit":36,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"2x*y^2","Q":"2x^2*y","xStep":0.5,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-3,"yTo":3,"scale":0.004},"functions":[{"f":"sqrt(25)/abs(x)","from":1.6667,"to":5,"arrows":false},{"f":"sqrt(25)/abs(x)","from":-5,"to":-1.6667,"arrows":false},{"f":"-sqrt(25)/abs(x)","from":1.6667,"to":5,"arrows":false},{"f":"-sqrt(25)/abs(x)","from":-5,"to":-1.6667,"arrows":false},{"f":"sqrt(50)/abs(x)","from":2.357,"to":5,"arrows":false},{"f":"sqrt(50)/abs(x)","from":-5,"to":-2.357,"arrows":false},{"f":"-sqrt(50)/abs(x)","from":2.357,"to":5,"arrows":false},{"f":"-sqrt(50)/abs(x)","from":-5,"to":-2.357,"arrows":false},{"f":"sqrt(75)/abs(x)","from":2.8868,"to":5,"arrows":false},{"f":"sqrt(75)/abs(x)","from":-5,"to":-2.8868,"arrows":false},{"f":"-sqrt(75)/abs(x)","from":2.8868,"to":5,"arrows":false},{"f":"-sqrt(75)/abs(x)","from":-5,"to":-2.8868,"arrows":false},{"f":"sqrt(100)/abs(x)","from":3.3333,"to":5,"arrows":false},{"f":"sqrt(100)/abs(x)","from":-5,"to":-3.3333,"arrows":false},{"f":"-sqrt(100)/abs(x)","from":3.3333,"to":5,"arrows":false},{"f":"-sqrt(100)/abs(x)","from":-5,"to":-3.3333,"arrows":false},{"f":"sqrt(125)/abs(x)","from":3.7268,"to":5,"arrows":false},{"f":"sqrt(125)/abs(x)","from":-5,"to":-3.7268,"arrows":false},{"f":"-sqrt(125)/abs(x)","from":3.7268,"to":5,"arrows":false},{"f":"-sqrt(125)/abs(x)","from":-5,"to":-3.7268,"arrows":false},{"f":"sqrt(150)/abs(x)","from":4.0825,"to":5,"arrows":false},{"f":"sqrt(150)/abs(x)","from":-5,"to":-4.0825,"arrows":false},{"f":"-sqrt(150)/abs(x)","from":4.0825,"to":5,"arrows":false},{"f":"-sqrt(150)/abs(x)","from":-5,"to":-4.0825,"arrows":false}],"xTickOffset":122,"yTickOffset":194}
{{< /apfigure >}}

*The gradient field of $f(x,y)=x^2y^2$ and several level curves of $f.$ Notice that as the level curves get closer together, the magnitude of the gradient vectors increases.*

As we learned earlier, a vector field $\mathbf{F}$ is a conservative vector field, or a gradient field, if there exists a scalar function $f$ such that $\nabla f=\mathbf{F}.$ In this situation, $f$ is called a **potential function** for $\mathbf{F}.$ Conservative vector fields arise in many applications, particularly in physics. The reason such fields are called *conservative* is that they model forces of physical systems in which energy is conserved. We study conservative vector fields in more detail later in this chapter.

You might notice that, in some applications, a potential function $f$ for $\mathbf{F}$ is defined instead as a function such that $-\nabla f=\mathbf{F}.$ This is the case for certain contexts in physics, for example.

### Example: Verifying a Potential Function

Is $f(x,y,z)=x^2yz-\sin(xy)$ a potential function for vector field

$$
\mathbf{F}(x,y,z)=\langle2xyz-y\cos(xy),x^2z-x\cos(xy),x^2y\rangle?
$$

**Solution**

We need to confirm whether $\nabla f=\mathbf{F}.$ We have

$$
f_x=2xyz-y\cos(xy),\quad f_y=x^2z-x\cos(xy),\quad\text{and}\quad f_z=x^2y.
$$

Therefore, $\nabla f=\mathbf{F}$ and $f$ is a potential function for $\mathbf{F}.$

{{< multiplechoice
  question="Is $f(x,y,z)=x^2\cos(yz)+y^2z^2$ a potential function for $\mathbf{F}(x,y,z)=\langle2x\cos(yz),-x^2z\sin(yz)+2yz^2,y^2\rangle?$"
  answer="no"
  hint="Compute the gradient of $f.$"
>}}
yes
no
{{< /multiplechoice >}}

### Example: Verifying a Potential Function

The velocity of a fluid is modeled by field $\mathbf{v}(x,y)=\langle xy,\tfrac{x^2}{2}-y\rangle.$ Verify that $f(x,y)=\tfrac{x^2y}{2}-\tfrac{y^2}{2}$ is a potential function for $\mathbf{v}.$

**Solution**

To show that $f$ is a potential function, we must show that $\nabla f=\mathbf{v}.$ Note that $f_x=xy$ and $f_y=\tfrac{x^2}{2}-y.$ Therefore, $\nabla f=\langle xy,\tfrac{x^2}{2}-y\rangle$ and $f$ is a potential function for $\mathbf{v}$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. Below the x-axis the arrows point up and toward the y-axis. Above it they point away from the y-axis, downward near the y-axis and upward farther from it. The left half mirrors the right half.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"x*y","Q":"x^2/2-y","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3,"scale":0.05},"xBareTicks":[-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"xTickOffset":131,"yTickOffset":169}
{{< /apfigure >}}

*Velocity field $\mathbf{v}(x,y)$ has a potential function and is a conservative field.*

{{< multiplechoice
  question="Verify that $f(x,y)=x^3y^2+1$ is a potential function for velocity field $\mathbf{v}(x,y)=\langle3x^2y^2,2x^3y\rangle.$ Which equation must be shown?"
  answer="$\nabla f=\mathbf{v}$"
  hint="Calculate the gradient."
>}}
$f=\mathbf{v}$
$\nabla\mathbf{v}=f$
$\nabla f=0$
$\nabla f=\mathbf{v}$
{{< /multiplechoice >}}

If $\mathbf{F}$ is a conservative vector field, then there is at least one potential function $f$ such that $\nabla f=\mathbf{F}.$ But, could there be more than one potential function? If so, is there any relationship between two potential functions for the same vector field? Before answering these questions, let’s recall some facts from single-variable calculus to guide our intuition. Recall that if $k(x)$ is an integrable function, then $k$ has infinitely many antiderivatives. Furthermore, if $F$ and $G$ are both antiderivatives of $k,$ then $F$ and $G$ differ only by a constant. That is, there is some number $C$ such that $F(x)=G(x)+C.$

Now let $\mathbf{F}$ be a conservative vector field and let $f$ and $g$ be potential functions for $\mathbf{F}.$ Since the gradient is like a derivative, $\mathbf{F}$ being conservative means that $\mathbf{F}$ is “integrable” with “antiderivatives” $f$ and $g.$ Therefore, if the analogy with single-variable calculus is valid, we expect there is some constant $C$ such that $f=g+C.$ The next theorem says that this is indeed the case.

To state the next theorem with precision, we need to assume the domain of the vector field is connected and open. To be connected means if $P_1$ and $P_2$ are any two points in the domain, then you can walk from $P_1$ to $P_2$ along a path that stays entirely inside the domain.

{{< callout type="info" >}}
**Uniqueness of Potential Functions**

Let $\mathbf{F}$ be a conservative vector field on an open and connected domain and let $f$ and $g$ be functions such that $\nabla f=\mathbf{F}$ and $\nabla g=\mathbf{F}.$ Then, there is a constant $C$ such that $f=g+C.$
{{< /callout >}}

**Proof**

Since $f$ and $g$ are both potential functions for $\mathbf{F},$ then $\nabla(f-g)=\nabla f-\nabla g=\mathbf{F}-\mathbf{F}=\mathbf{0}.$ Let $h=f-g,$ then we have $\nabla h=\mathbf{0}.$ We would like to show that $h$ is a constant function.

Assume $h$ is a function of $x$ and $y$ (the logic of this proof extends to any number of independent variables). Since $\nabla h=\mathbf{0},$ we have $h_x=0$ and $h_y=0.$ The expression $h_x=0$ implies that $h$ is a constant function with respect to $x$—that is, $h(x,y)=k_1(y)$ for some function $k_1.$ Similarly, $h_y=0$ implies $h(x,y)=k_2(x)$ for some function $k_2.$ Therefore, function $h$ depends only on $y$ and also depends only on $x.$ Thus, $h(x,y)=C$ for some constant $C$ on the connected domain of $\mathbf{F}.$ Note that we really do need connectedness at this point; if the domain of $\mathbf{F}$ came in two separate pieces, then $h$ could be a constant $C_1$ on one piece but could be a different constant $C_2$ on the other piece. Since $f-g=h=C,$ we have that $f=g+C,$ as desired.

□

*Source note:* Where the domain comes in two pieces, the source writes $k$ for the function that is constant on each piece. The function of this proof is $h.$

Conservative vector fields also have a special property called the ***cross-partial property***. This property helps test whether a given vector field is conservative.

{{< callout type="info" >}}
**The Cross-Partial Property of Conservative Vector Fields**

Let $\mathbf{F}$ be a vector field in two or three dimensions such that the component functions of $\mathbf{F}$ have continuous first-order partial derivatives on the domain of $\mathbf{F}.$

If $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle$ is a conservative vector field in $\mathbb{R}^2,$ then $\tfrac{\partial P}{\partial y}=\tfrac{\partial Q}{\partial x}.$ If $\mathbf{F}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle$ is a conservative vector field in $\mathbb{R}^3,$ then

$$
\tfrac{\partial P}{\partial y}=\tfrac{\partial Q}{\partial x},\quad\tfrac{\partial Q}{\partial z}=\tfrac{\partial R}{\partial y},\quad\text{and}\quad\tfrac{\partial R}{\partial x}=\tfrac{\partial P}{\partial z}.
$$
{{< /callout >}}

**Proof**

Since $\mathbf{F}$ is conservative, there is a function $f(x,y)$ such that $\nabla f=\mathbf{F}.$ Therefore, by the definition of the gradient, $f_x=P$ and $f_y=Q.$ By Clairaut’s theorem, $f_{xy}=f_{yx}.$ But, $f_{xy}=P_y$ and $f_{yx}=Q_x,$ and thus $P_y=Q_x.$

□

**Clairaut’s theorem** gives a fast proof of the cross-partial property of conservative vector fields in $\mathbb{R}^3,$ just as it did for vector fields in $\mathbb{R}^2.$

The cross-partial property shows that most vector fields are not conservative. The cross-partial property is difficult to satisfy in general, so most vector fields won’t have equal cross-partials.

### Example: Showing a Vector Field Is Not Conservative

Show that rotational vector field $\mathbf{F}(x,y)=\langle y,-x\rangle$ is not conservative.

**Solution**

Let $P(x,y)=y$ and $Q(x,y)=-x.$ If $\mathbf{F}$ is conservative, then the cross-partials would be equal—that is, $P_y$ would equal $Q_x.$ Therefore, to show that $\mathbf{F}$ is not conservative, check that $P_y\ne Q_x.$ Since $P_y=1$ and $Q_x=-1,$ the vector field is not conservative.

{{< fillin
  question="Show that the vector field $\mathbf{F}(x,y)=xy\,\mathbf{i}-x^2y\,\mathbf{j}$ is not conservative. With $\mathbf{F}=\langle P,Q\rangle,$ what is $P_y?$"
  answer="x"
  answerDisplay="$P_y=x$"
  hint="Check the cross-partials. For this one, differentiate the $\mathbf{i}$ component and treat $x$ as a constant."
>}}

{{< fillin
  question="For the same vector field $\mathbf{F}(x,y)=xy\,\mathbf{i}-x^2y\,\mathbf{j},$ with $\mathbf{F}=\langle P,Q\rangle,$ what is $Q_x?$"
  answer="-2xy"
  answerDisplay="$Q_x=-2xy$"
  hint="Differentiate the $\mathbf{j}$ component and treat $y$ as a constant. The field is not conservative if the two cross-partials differ."
>}}

*Source note:* The source prints this field as $y\,\mathbf{i}-x^2xy\,\mathbf{j}.$ Its printed answer belongs to the field in the questions, where one $x$ stands in the first component.

### Example: Showing a Vector Field Is Not Conservative

Is vector field $\mathbf{F}(x,y,z)=\langle7,-2,x^3\rangle$ conservative?

**Solution**

Let $P(x,y,z)=7,$ $Q(x,y,z)=-2,$ and $R(x,y,z)=x^3.$ If $\mathbf{F}$ is conservative, then all three cross-partial equations will be satisfied—that is, if $\mathbf{F}$ is conservative, then $P_y$ would equal $Q_x,$ $Q_z$ would equal $R_y,$ and $R_x$ would equal $P_z.$ Note that $P_y=Q_x=R_y=Q_z=0,$ so the first two necessary equalities hold. However, $R_x=3x^2$ and $P_z=0$ so $R_x\ne P_z.$ Therefore, $\mathbf{F}$ is not conservative.

{{< multiplechoice
  question="Is vector field $\mathbf{G}(x,y,z)=\langle y,x,xyz\rangle$ conservative?"
  answer="no"
  hint="Check the cross-partials."
>}}
yes
no
{{< /multiplechoice >}}

We conclude this section with a word of warning: The cross-partial property of conservative vector fields says that if $\mathbf{F}$ is conservative, then $\mathbf{F}$ has the cross-partial property. The theorem does *not* say that, if $\mathbf{F}$ has the cross-partial property, then $\mathbf{F}$ is conservative (the converse of an implication is not logically equivalent to the original implication). In other words, the theorem can only help determine that a field is not conservative; it does not let you conclude that a vector field is conservative. For example, consider vector field $\mathbf{F}(x,y)=\langle x^2y,\tfrac{x^3}{3}\rangle.$ This field has the cross-partial property, so it is natural to try to use the theorem to conclude this vector field is conservative. However, this is a misapplication of the theorem. We learn later how to conclude that $\mathbf{F}$ is conservative.

## Key concepts

- A vector field assigns a vector $\mathbf{F}(x,y)$ to each point $(x,y)$ in a subset $D$ of $\mathbb{R}^2,$ or a vector $\mathbf{F}(x,y,z)$ to each point $(x,y,z)$ in a subset $D$ of $\mathbb{R}^3.$
- Vector fields can describe the distribution of vector quantities such as forces or velocities over a region of the plane or of space. They are in common use in such areas as physics, engineering, meteorology, and oceanography.
- We can sketch a vector field by examining its defining equation to determine relative magnitudes in various locations and then drawing enough vectors to determine a pattern.
- A vector field $\mathbf{F}$ is called conservative if there exists a scalar function $f$ such that $\nabla f=\mathbf{F}.$

## Key equations

| | |
| :--- | :--- |
| **Vector field in $\mathbb{R}^2$** | $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle$ or $\mathbf{F}(x,y)=P(x,y)\,\mathbf{i}+Q(x,y)\,\mathbf{j}$ |
| **Vector field in $\mathbb{R}^3$** | $\mathbf{F}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle$ or $\mathbf{F}(x,y,z)=P(x,y,z)\,\mathbf{i}+Q(x,y,z)\,\mathbf{j}+R(x,y,z)\,\mathbf{k}$ |

## Key terms

- **conservative field** — a vector field for which there exists a scalar function $f$ such that $\nabla f=\mathbf{F}$
- **gradient field** — a vector field $\mathbf{F}$ for which there exists a scalar function $f$ such that $\nabla f=\mathbf{F};$ in other words, a vector field that is the gradient of a function; such vector fields are also called *conservative*
- **potential function** — a scalar function $f$ such that $\nabla f=\mathbf{F}$
- **radial field** — a vector field in which all vectors either point directly toward or directly away from the origin; the magnitude of any vector depends only on its distance from the origin
- **rotational field** — a vector field in which the vector at point $(x,y)$ is tangent to a circle with radius $r=\sqrt{x^2+y^2};$ in a rotational field, all vectors flow either clockwise or counterclockwise, and the magnitude of a vector depends only on its distance from the origin
- **unit vector field** — a vector field in which the magnitude of every vector is $1$
- **vector field** — in $\mathbb{R}^2,$ an assignment of a vector $\mathbf{F}(x,y)$ to each point $(x,y)$ of a subset $D$ of $\mathbb{R}^2;$ in $\mathbb{R}^3,$ an assignment of a vector $\mathbf{F}(x,y,z)$ to each point $(x,y,z)$ of a subset $D$ of $\mathbb{R}^3$

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Recognize a vector field in a plane or in space

{{< multiplechoice
  question="The domain of vector field $\mathbf{F}=\mathbf{F}(x,y)$ is a set of points $(x,y)$ in a plane, and the range of $\mathbf{F}$ is a set of *what* in the plane?"
  answer="vectors"
  hint="Look at what the definition of a vector field assigns to each point of the domain."
>}}
points
curves
vectors
scalars
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the statement is *true or false*. Vector field $\mathbf{F}=\tfrac{\langle y,x\rangle}{\sqrt{x^2+y^2}}$ is constant in direction and magnitude on a unit circle."
  answer="false"
  hint="Evaluate the field at two or three points of the unit circle and compare the vectors."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="What is vector field $\mathbf{F}(x,y)$ with a value at $(x,y)$ that is of unit length and points toward $(1,0)?$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle\frac{1-x}{\sqrt{(1-x)^2+y^2}},\frac{-y}{\sqrt{(1-x)^2+y^2}}\rangle"
  answerDisplay="$\tfrac{(1-x)\,\mathbf{i}-y\,\mathbf{j}}{\sqrt{(1-x)^2+y^2}}$"
  hint="Write the vector from $(x,y)$ to $(1,0),$ then normalize it."
>}}

{{< fillin
  question="Write a formula for the vector field with the given properties. All vectors point toward the origin and have constant length. Take the constant length to be $1.$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle\frac{-x}{\sqrt{x^2+y^2}},\frac{-y}{\sqrt{x^2+y^2}}\rangle"
  answerDisplay="$\tfrac{-x\,\mathbf{i}-y\,\mathbf{j}}{\sqrt{x^2+y^2}}$"
  hint="Write the vector from $(x,y)$ to the origin, then divide it by its magnitude."
>}}

{{< fillin
  question="Give a formula $\mathbf{F}(x,y)=M(x,y)\,\mathbf{i}+N(x,y)\,\mathbf{j}$ for the vector field in a plane that has the properties that $\mathbf{F}=\mathbf{0}$ at $(0,0)$ and that at any other point $(a,b),$ $\mathbf{F}$ is tangent to circle $x^2+y^2=a^2+b^2$ and points in the clockwise direction with magnitude $\lVert\mathbf{F}\rVert=\sqrt{a^2+b^2}.$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle y,-x\rangle"
  answerDisplay="$y\,\mathbf{i}-x\,\mathbf{j}$"
  hint="A vector tangent to the circle is perpendicular to the radial vector. Two such vectors have the right length; test a point on an axis to choose between them."
>}}

{{< fillin
  question="Find a formula for vector field $\mathbf{F}(x,y)=M(x,y)\,\mathbf{i}+N(x,y)\,\mathbf{j}$ given the fact that for all points $(x,y),$ $\mathbf{F}$ points toward the origin and $\lVert\mathbf{F}\rVert=\tfrac{10}{x^2+y^2}.$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle\frac{-10x}{(x^2+y^2)^{3/2}},\frac{-10y}{(x^2+y^2)^{3/2}}\rangle"
  answerDisplay="$\tfrac{-10}{(x^2+y^2)^{3/2}}(x\,\mathbf{i}+y\,\mathbf{j})$"
  hint="Start with the unit vector field that points the right way, then multiply it by the required magnitude."
>}}

{{< fillin
  question="A *flow line* (or *streamline*) of a vector field $\mathbf{F}$ is a curve $\mathbf{r}(t)$ such that $d\mathbf{r}/dt=\mathbf{F}(\mathbf{r}(t)).$ If $\mathbf{F}$ represents the velocity field of a moving particle, then the flow lines are paths taken by the particle. Therefore, flow lines are tangent to the vector field. To show that $\mathbf{c}(t)=\langle\sin t,\cos t,e^t\rangle$ is a flow line of the velocity vector field $\mathbf{F}(x,y,z)=\langle y,-x,z\rangle,$ find $\mathbf{c}'(t)$ and compare it with $\mathbf{F}(\mathbf{c}(t)).$ Enter $\mathbf{c}'(t)$ as a vector."
  answer="\langle\cos(t),-\sin(t),e^t\rangle"
  answerDisplay="$\langle\cos t,-\sin t,e^t\rangle$"
  hint="Differentiate each component of $\mathbf{c}(t)$ with respect to $t.$"
>}}

*Source note:* One component of the source’s printed answer to this exercise is wrong. The answer checked here is the derivative of the curve as it is stated.

### Sketch a vector field from a given equation

{{< multiplechoice
  question="Describe the vector field by drawing some of its vectors. $\mathbf{F}(x,y)=y\,\mathbf{i}+\sin x\,\mathbf{j}.$ Which graph shows this field?"
  mode="graph"
  answerIndex="3"
  hint="Find the vectors at a few points of each axis, such as $(1,0),$ $(-1,0),$ $(0,1),$ and $(0,-1).$"
>}}
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. Above the x-axis the arrows point up and below it down, longer farther from the axis. On the x-axis they are horizontal, pointing right where x is between 0 and about 3.1 and left where x is between about −3.1 and 0.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"sin(x)","Q":"y","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":127,"yTickOffset":165}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. Above the x-axis the arrows point to the right and below it to the left, longer farther from the axis. On the x-axis they are vertical, pointing down where x is between 0 and about 3.1 and up where x is between about −3.1 and 0.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"y","Q":"-sin(x)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":127,"yTickOffset":165}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. Above the x-axis the arrows point to the left and below it to the right, longer farther from the axis. On the x-axis they are vertical, pointing up where x is between 0 and about 3.1 and down where x is between about −3.1 and 0.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"-y","Q":"sin(x)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":127,"yTickOffset":165}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x from −4 to 4 and y from −3 to 3. Above the x-axis the arrows point to the right and below it to the left, longer farther from the axis. On the x-axis they are vertical, pointing up where x is between 0 and about 3.1 and down where x is between about −3.1 and 0.","xMin":-4.4,"xMax":4.4,"yMin":-3.4,"yMax":3.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"y","Q":"sin(x)","xStep":0.5,"yStep":0.5,"xFrom":-4,"xTo":4,"yFrom":-3,"yTo":3},"xTickOffset":127,"yTickOffset":165}
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x from −5 to 5, longer with distance from the origin. On the x-axis the arrows point away from the origin, and on the y-axis they point toward it. In every quadrant they point away from the y-axis and toward the x-axis.","xMin":-5.9,"xMax":5.9,"yMin":-3.9,"yMax":3.9,"unit":32,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"x","Q":"-y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-3,"yTo":3},"xTickOffset":121,"yTickOffset":185}
{{< /apfigure >}}

{{< multiplechoice
  question="Let $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j},$ $\mathbf{G}=-y\,\mathbf{i}+x\,\mathbf{j},$ and $\mathbf{H}=x\,\mathbf{i}-y\,\mathbf{j}.$ Which of these three fields does the graph above show?"
  answer="$\mathbf{H}$"
  hint="Read the direction of the arrows at a point on each axis, and evaluate each field there."
>}}
$\mathbf{F}$
$\mathbf{G}$
$\mathbf{H}$
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x from −5 to 5, longer with distance from the origin. The arrows spiral counterclockwise and inward: on the positive x-axis they point up and to the left, on the positive y-axis down and to the left, on the negative x-axis down and to the right, and on the negative y-axis up and to the right.","xMin":-5.9,"xMax":5.9,"yMin":-3.9,"yMax":3.9,"unit":32,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"-x-y","Q":"x-y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-3,"yTo":3},"xTickOffset":121,"yTickOffset":185}
{{< /apfigure >}}

{{< multiplechoice
  question="Let $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j},$ $\mathbf{G}=-y\,\mathbf{i}+x\,\mathbf{j},$ and $\mathbf{H}=x\,\mathbf{i}-y\,\mathbf{j}.$ Which of these vector fields does the graph above show?"
  answer="$-\mathbf{F}+\mathbf{G}$"
  hint="Add the components of each pair, then evaluate each sum at a point such as $(3,0)$ and compare with the arrows."
>}}
$\mathbf{F}+\mathbf{G}$
$\mathbf{F}+\mathbf{H}$
$\mathbf{G}+\mathbf{H}$
$-\mathbf{F}+\mathbf{G}$
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Arrows on a coordinate plane with x from −5 to 5, longer with distance from the origin. The arrows spiral counterclockwise and outward: on the positive x-axis they point up and to the right, on the positive y-axis up and to the left, on the negative x-axis down and to the left, and on the negative y-axis down and to the right.","xMin":-5.9,"xMax":5.9,"yMin":-3.9,"yMax":3.9,"unit":32,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"x-y","Q":"x+y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-3,"yTo":3},"xTickOffset":121,"yTickOffset":185}
{{< /apfigure >}}

{{< multiplechoice
  question="Let $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j},$ $\mathbf{G}=-y\,\mathbf{i}+x\,\mathbf{j},$ and $\mathbf{H}=x\,\mathbf{i}-y\,\mathbf{j}.$ Which of these vector fields does the graph above show?"
  answer="$\mathbf{F}+\mathbf{G}$"
  hint="Evaluate each sum at $(3,0)$ and at $(0,3),$ and compare with the arrows."
>}}
$\mathbf{F}+\mathbf{G}$
$\mathbf{F}+\mathbf{H}$
$\mathbf{G}+\mathbf{H}$
$-\mathbf{F}+\mathbf{G}$
{{< /multiplechoice >}}

### Identify a conservative field and its associated potential function

{{< multiplechoice
  question="Determine whether the statement is *true or false*. Every gradient field has a potential function."
  answer="true"
  hint="Compare the definition of a gradient field with the meaning of a potential function."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is $f(x,y)=x^2y$ a potential function for $\mathbf{F}(x,y)=\langle2xy,x^2\rangle?$"
  answer="yes"
  hint="Compare each partial derivative of $f$ with the matching component of $\mathbf{F}.$"
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Find the gradient vector field of the function $f(x,y)=x\sin y+\cos y.$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle\sin(y),x\cos(y)-\sin(y)\rangle"
  answerDisplay="$\sin(y)\,\mathbf{i}+(x\cos y-\sin y)\,\mathbf{j}$"
  hint="The components are the partial derivatives of $f$ with respect to $x$ and to $y,$ in that order."
>}}

{{< fillin
  question="Find the gradient vector field of the function $f(x,y,z)=x^2y+xy+y^2z.$ Enter $\mathbf{F}(x,y,z)$ as a vector."
  answer="\langle2xy+y,x^2+x+2yz,y^2\rangle"
  answerDisplay="$(2xy+y)\,\mathbf{i}+(x^2+x+2yz)\,\mathbf{j}+y^2\,\mathbf{k}$"
  hint="Take the partial derivative with respect to each of the three variables, holding the other two constant."
>}}

{{< fillin
  question="Find the gradient vector field of the function $f(x,y)=\ln(1+x^2+2y^2).$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle\frac{2x}{1+x^2+2y^2},\frac{4y}{1+x^2+2y^2}\rangle"
  answerDisplay="$\tfrac{2x}{1+x^2+2y^2}\,\mathbf{i}+\tfrac{4y}{1+x^2+2y^2}\,\mathbf{j}$"
  hint="Use the chain rule for the natural logarithm in each partial derivative."
>}}

{{< fillin
  question="Assume that an electric field in the $xy$-plane caused by an infinite line of charge along the $z$-axis is a gradient field with potential function $V(x,y)=c\ln\left(\tfrac{r_0}{\sqrt{x^2+y^2}}\right),$ where $c>0$ is a constant and $r_0$ is a reference distance at which the potential is assumed to be zero. The electric field is $\mathbf{E}(x,y)=-\nabla V(x,y).$ Find $\mathbf{E}(x,y),$ which shows that the field is directed outward from the origin and has magnitude $\tfrac{c}{r},$ where $r=\sqrt{x^2+y^2}.$ Enter $\mathbf{E}(x,y)$ as a vector in terms of $c,$ $x,$ and $y.$"
  answer="\langle\frac{cx}{x^2+y^2},\frac{cy}{x^2+y^2}\rangle"
  answerDisplay="$\tfrac{c}{x^2+y^2}\langle x,y\rangle$"
  hint="Write the logarithm of the quotient as a difference, and the square root as a power, before you differentiate."
>}}

*Source note:* The source puts the line of charge along the $x$-axis. Its potential depends only on the distance from the origin of the $xy$-plane, which is the distance from the $z$-axis.

---

<small>This section is adapted from [Calculus Volume 3, Section 6.1: Vector Fields](https://openstax.org/books/calculus-volume-3/pages/6-1-vector-fields) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, with fewer arrows, and those in space are redrawn in parallel projection. In the figure of two astronomical bodies, the bodies are plain circles and the arrows are computed for one mass five times the other. The picture of a river that stands beside it is omitted, as are the part of the caption that explains its colors and the photograph of a hurricane; the text on the river is reworded to stand without its picture. The parts of the figures for the radial and rotational fields are separate figures, and the last of them shows the two perpendicular vectors at one point. In the figure of a gradient field over level curves, the level curves are drawn for equally spaced values that the source does not use. The figure of the velocity field is drawn without dots at the tails of its arrows. In most of the plane figures with arrows, the numbers of the axes stand at the edges of the figure, clear of the arrows. Cross-references to numbered figures, examples, and theorems are reworded to name what they point to, and two that point to the wrong figure are corrected. The dot product in the analysis of the rotational field is computed with the field’s own vector, and in the proof that potential functions are unique, the function that is constant on each piece of the domain is $h,$ each with a note in place. The sentence before that theorem has $f=g+C$ where the source has $f(x)=g(x)+C;$ a comma after Clairaut’s equation is a period; the zero vector and the letters of two vector fields in the checkpoints are set in bold; the first key concept, which the source breaks into a fragment, is one sentence; the words “measured in” before $\mathbb{R}^2$ in the last key term are “in”; and the sentence on plotting the vector at every point, a comma in the definition of a conservative field, and a missing “and” in the first key concept are corrected. Each checkpoint is an interactive component. The checkpoints that ask for a drawing ask which graph shows the field; the one on whether a field is radial or rotational does not check the sketch. The checkpoint on asteroids gives the position in units of $10^8$ meters and states how to round, and the last digit of one component of its answer is corrected, with a note in place. The checkpoint on verifying a potential function asks which equation must be shown. The first checkpoint on a field that is not conservative is asked in two parts for a corrected field, with a note in place, and the hint for its first part is extended. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The exercise on vectors of constant length states the length. The exercise on a flow line gives the source’s introduction to flow lines and asks for the derivative of the curve, with a note on the source’s answer in place. The two exercises on the electric field are one question that asks for the field, with the position of the line of charge corrected and a note in place. The exercises that match fields with graphs ask about one graph at a time. The exercises on drawing $\mathbf{F}(x,y)=x\,\mathbf{i}+y\,\mathbf{j},$ $\mathbf{F}(x,y)=2x\,\mathbf{i}+3y\,\mathbf{j},$ $\mathbf{F}(x,y)=x\,\mathbf{i}-y\,\mathbf{j},$ and $\mathbf{F}(x,y,z)=2x\,\mathbf{i}-2y\,\mathbf{j}-2z\,\mathbf{k}$ have only graphs for answers and are not used, and technology labels are dropped. Two practice questions are written for this page from the section’s own text. The line on how to enter a vector, instructions on the form of an answer, and hints for the practice exercises and for the second part of the checkpoint asked in two parts are added.</small>
