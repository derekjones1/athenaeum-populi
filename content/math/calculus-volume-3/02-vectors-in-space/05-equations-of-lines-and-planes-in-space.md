---
title: Equations of Lines and Planes in Space
description: >-
  Vector, parametric, and symmetric equations of a line in space, equations of
  a plane from a point and a normal vector, distances from a point to a line
  and to a plane, and the angle between two planes — adapted from OpenStax
  Calculus Volume 3, Section 2.5.
source_section: "2.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write the vector, parametric, and symmetric equations of a line through a given point in a given direction, and a line through two given points.
- Find the distance from a point to a given line.
- Write the vector and scalar equations of a plane through a given point with a given normal.
- Find the distance from a point to a given plane.
- Find the angle between two planes.
{{< /callout >}}

By now, we are familiar with writing equations that describe a line in two dimensions. To write an equation for a line, we must know two points on the line, or we must know the direction of the line and at least one point through which the line passes. In two dimensions, we use the concept of slope to describe the orientation, or direction, of a line. In three dimensions, we describe the direction of a line using a vector parallel to the line. In this section, we examine how to use equations to describe lines and planes in space.

## Equations for a Line in Space

Let’s first explore what it means for two vectors to be parallel. Recall that parallel vectors must have the same or opposite directions. If two nonzero vectors, $\mathbf{u}$ and $\mathbf{v},$ are parallel, we claim there must be a scalar, $k,$ such that $\mathbf{u}=k\mathbf{v}.$ If $\mathbf{u}$ and $\mathbf{v}$ have the same direction, simply choose $k=\tfrac{\lVert\mathbf{u}\rVert}{\lVert\mathbf{v}\rVert}.$ If $\mathbf{u}$ and $\mathbf{v}$ have opposite directions, choose $k=-\tfrac{\lVert\mathbf{u}\rVert}{\lVert\mathbf{v}\rVert}.$ Note that the converse holds as well. If $\mathbf{u}=k\mathbf{v}$ for some scalar $k,$ then either $\mathbf{u}$ and $\mathbf{v}$ have the same direction $(k>0)$ or opposite directions $(k<0),$ so $\mathbf{u}$ and $\mathbf{v}$ are parallel. Therefore, two nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ are parallel if and only if $\mathbf{u}=k\mathbf{v}$ for some scalar $k.$ By convention, the zero vector $\mathbf{0}$ is considered to be parallel to all vectors.

As in two dimensions, we can describe a line in space using a point on the line and the direction of the line, or a parallel vector, which we call the **direction vector** (see the figure below). Let $L$ be a line in space passing through point $P(x_0,y_0,z_0).$ Let $\mathbf{v}=\langle a,b,c\rangle$ be a vector parallel to $L.$ Then, for any point $Q(x,y,z)$ on line $L,$ we know that $\overrightarrow{PQ}$ is parallel to $\mathbf{v}.$ Thus, as we just discussed, there is a scalar, $t,$ such that $\overrightarrow{PQ}=t\mathbf{v},$ which gives

$$
\begin{array}{rcl}\overrightarrow{PQ}&=&t\mathbf{v}\\[4pt]\langle x-x_0,y-y_0,z-z_0\rangle&=&t\langle a,b,c\rangle\\[4pt]\langle x-x_0,y-y_0,z-z_0\rangle&=&\langle ta,tb,tc\rangle.\end{array}
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A line through the points P and Q in the first octant, parallel to a vector v drawn from the origin; the three coordinate planes carry faint grids.","unit":42,"projection":{"x":[189,0.7],"y":[-2,1],"z":[90,1]},"planes":[{"z":0,"within":{"x":[0,5.001],"y":[0,6.501],"z":[0,1]},"mesh":0.5,"fill":false,"stroke":false},{"x":0,"within":{"x":[0,1],"y":[0,6.501],"z":[0,6.501]},"mesh":0.5,"fill":false,"stroke":false},{"y":0,"within":{"x":[0,5.001],"y":[0,1],"z":[0,6.501]},"mesh":0.5,"fill":false,"stroke":false}],"axes":{"x":{"from":-0.4,"to":5.4,"dashed":[[-0.4,0]]},"y":{"from":-0.4,"to":6.9,"dashed":[[-0.4,0]]},"z":{"from":-1.5,"to":7,"dashed":[[-1.5,0]]}},"lines":[{"through":[1,2.14,0.55],"direction":[-0.6,2.04,2.31],"from":-0.77,"to":1.15}],"vectors":[{"to":[-0.24,0.816,0.924],"label":"v = ⟨a, b, c⟩","bold":false,"italic":true,"labelAt":0,"labelOffset":[-8,-14],"labelAnchor":"end"}],"points":[{"at":[1,2.14,0.55],"label":"P = (x₀, y₀, z₀)","italic":true,"labelOffset":[9,14]},{"at":[0.4,4.18,2.86],"label":"Q = (x, y, z)","italic":true,"labelOffset":[9,9]}]}
{{< /apfigure >}}

*Vector $\mathbf{v}$ is the direction vector for $\overrightarrow{PQ}.$*

Using vector operations, we can rewrite this last equation as

$$
\begin{array}{rcl}\langle x-x_0,y-y_0,z-z_0\rangle&=&\langle ta,tb,tc\rangle\\[4pt]\langle x,y,z\rangle-\langle x_0,y_0,z_0\rangle&=&t\langle a,b,c\rangle\\[4pt]\langle x,y,z\rangle&=&\langle x_0,y_0,z_0\rangle+t\langle a,b,c\rangle.\end{array}
$$

Setting $\mathbf{r}=\langle x,y,z\rangle$ and $\mathbf{r}_0=\langle x_0,y_0,z_0\rangle,$ we now have the **vector equation of a line**:

$$\mathbf{r}=\mathbf{r}_0+t\mathbf{v}.$$

Equating components, the equation $\langle x-x_0,y-y_0,z-z_0\rangle=\langle ta,tb,tc\rangle$ shows that the following equations are simultaneously true: $x-x_0=ta,$ $y-y_0=tb,$ and $z-z_0=tc.$ If we solve each of these equations for the component variables $x,$ $y,$ and $z,$ we get a set of equations in which each variable is defined in terms of the parameter $t$ and that, together, describe the line. This set of three equations forms a set of **parametric equations of a line**:

$$x=x_0+ta\qquad y=y_0+tb\qquad z=z_0+tc.$$

If we solve each of the equations for $t$ assuming $a,$ $b,$ and $c$ are nonzero, we get a different description of the same line:

$$\tfrac{x-x_0}{a}=t\qquad\tfrac{y-y_0}{b}=t\qquad\tfrac{z-z_0}{c}=t.$$

Because each expression equals $t,$ they all have the same value. We can set them equal to each other to create **symmetric equations of a line**:

$$\tfrac{x-x_0}{a}=\tfrac{y-y_0}{b}=\tfrac{z-z_0}{c}.$$

We summarize the results in the following theorem.

{{< callout type="info" >}}
**Parametric and Symmetric Equations of a Line**

A line $L$ parallel to vector $\mathbf{v}=\langle a,b,c\rangle$ and passing through point $P(x_0,y_0,z_0)$ can be described by the following parametric equations:

$$x=x_0+ta,\quad y=y_0+tb,\quad\text{and}\quad z=z_0+tc.$$

If the constants $a,$ $b,$ and $c$ are all nonzero, then $L$ can be described by the symmetric equation of the line:

$$\tfrac{x-x_0}{a}=\tfrac{y-y_0}{b}=\tfrac{z-z_0}{c}.$$
{{< /callout >}}

The parametric equations of a line are not unique. Using a different parallel vector or a different point on the line leads to a different, equivalent representation. Each set of parametric equations leads to a related set of symmetric equations, so it follows that a symmetric equation of a line is not unique either.

### Example: Equations of a Line in Space

Find parametric and symmetric equations of the line passing through points $(1,4,-2)$ and $(-3,5,0).$

**Solution**

First, identify a vector parallel to the line:

$$\mathbf{v}=\langle -3-1,5-4,0-(-2)\rangle=\langle -4,1,2\rangle.$$

Use either of the given points on the line to complete the parametric equations:

$$x=1-4t,\quad y=4+t,\quad\text{and}\quad z=-2+2t.$$

Solve each equation for $t$ to create the symmetric equation of the line:

$$\tfrac{x-1}{-4}=y-4=\tfrac{z+2}{2}.$$

{{< fillin
  question="Find parametric and symmetric equations of the line passing through points $(1,-3,2)$ and $(5,-2,8).$ Call the points $P$ and $Q,$ in that order, and give the parametric equations first. Use $P$ as the point at $t=0$ and $\overrightarrow{PQ}$ as the direction vector. Enter the three equations, separated by commas."
  answer="x=1+4t,y=-3+t,z=2+6t"
  answerMode="unordered"
  answerDisplay="$x=1+4t,$ $y=-3+t,$ $z=2+6t$"
  hint="Start by finding a vector parallel to the line."
>}}

{{< fillin
  question="For the same line, passing through points $(1,-3,2)$ and $(5,-2,8),$ find symmetric equations. Enter symmetric equations of the line."
  answer="\frac{x-1}{4}=y+3=\frac{z-2}{6}"
  answerDisplay="$\tfrac{x-1}{4}=y+3=\tfrac{z-2}{6}$"
  hint="Solve each parametric equation for $t,$ then set the three expressions equal to each other."
>}}

Sometimes we don’t want the equation of a whole line, just a line segment. In this case, we limit the values of our parameter $t.$ For example, let $P(x_0,y_0,z_0)$ and $Q(x_1,y_1,z_1)$ be points on a line, and let $\mathbf{p}=\langle x_0,y_0,z_0\rangle$ and $\mathbf{q}=\langle x_1,y_1,z_1\rangle$ be the associated position vectors. In addition, let $\mathbf{r}=\langle x,y,z\rangle.$ We want to find a vector equation for the line segment between $P$ and $Q.$ Using $P$ as our known point on the line, and $\overrightarrow{PQ}=\langle x_1-x_0,y_1-y_0,z_1-z_0\rangle$ as the direction vector, the vector equation of a line gives

$$\mathbf{r}=\mathbf{p}+t(\overrightarrow{PQ}).$$

Using properties of vectors, then

$$
\begin{aligned}\mathbf{r}&=\mathbf{p}+t(\overrightarrow{PQ})\\[4pt]&=\langle x_0,y_0,z_0\rangle+t\langle x_1-x_0,y_1-y_0,z_1-z_0\rangle\\[4pt]&=\langle x_0,y_0,z_0\rangle+t(\langle x_1,y_1,z_1\rangle-\langle x_0,y_0,z_0\rangle)\\[4pt]&=\langle x_0,y_0,z_0\rangle+t\langle x_1,y_1,z_1\rangle-t\langle x_0,y_0,z_0\rangle\\[4pt]&=(1-t)\langle x_0,y_0,z_0\rangle+t\langle x_1,y_1,z_1\rangle\\[4pt]&=(1-t)\mathbf{p}+t\mathbf{q}.\end{aligned}
$$

Thus, the vector equation of the line passing through $P$ and $Q$ is

$$\mathbf{r}=(1-t)\mathbf{p}+t\mathbf{q}.$$

Remember that we didn’t want the equation of the whole line, just the line segment between $P$ and $Q.$ Notice that when $t=0,$ we have $\mathbf{r}=\mathbf{p},$ and when $t=1,$ we have $\mathbf{r}=\mathbf{q}.$ Therefore, the vector equation of the line segment between $P$ and $Q$ is

$$\mathbf{r}=(1-t)\mathbf{p}+t\mathbf{q},\quad 0\le t\le1.$$

Going back to the vector equation of a line, we can also find parametric equations for this line segment. We have

$$
\begin{array}{rcl}\mathbf{r}&=&\mathbf{p}+t(\overrightarrow{PQ})\\[4pt]\langle x,y,z\rangle&=&\langle x_0,y_0,z_0\rangle+t\langle x_1-x_0,y_1-y_0,z_1-z_0\rangle\\[4pt]&=&\langle x_0+t(x_1-x_0),y_0+t(y_1-y_0),z_0+t(z_1-z_0)\rangle.\end{array}
$$

Then, the parametric equations are

$$x=x_0+t(x_1-x_0),\quad y=y_0+t(y_1-y_0),\quad z=z_0+t(z_1-z_0),\quad 0\le t\le1.$$

### Example: Parametric Equations of a Line Segment

Find parametric equations of the line segment between the points $P(2,1,4)$ and $Q(3,-1,3).$

**Solution**

By the parametric equations of a line segment above, we have

$$x=x_0+t(x_1-x_0),\quad y=y_0+t(y_1-y_0),\quad z=z_0+t(z_1-z_0),\quad 0\le t\le1.$$

Working with each component separately, we get

$$
\begin{aligned}x&=x_0+t(x_1-x_0)\\[4pt]&=2+t(3-2)\\[4pt]&=2+t,\end{aligned}
$$

$$
\begin{aligned}y&=y_0+t(y_1-y_0)\\[4pt]&=1+t(-1-1)\\[4pt]&=1-2t,\end{aligned}
$$

and

$$
\begin{aligned}z&=z_0+t(z_1-z_0)\\[4pt]&=4+t(3-4)\\[4pt]&=4-t.\end{aligned}
$$

Therefore, the parametric equations for the line segment are

$$x=2+t,\quad y=1-2t,\quad z=4-t,\quad 0\le t\le1.$$

{{< fillin
  question="Find parametric equations of the line segment between points $P(-1,3,6)$ and $Q(-8,2,4),$ with $t=0$ at $P$ and $t=1$ at $Q,$ so that $0\le t\le1.$ Enter the three equations, separated by commas."
  answer="x=-1-7t,y=3-t,z=6-2t"
  answerMode="unordered"
  answerDisplay="$x=-1-7t,$ $y=3-t,$ $z=6-2t,$ $0\le t\le1$"
  hint="Use the parametric equations of a line segment between two points."
>}}

## Distance between a Point and a Line

We already know how to calculate the distance between two points in space. We now expand this definition to describe the distance between a point and a line in space. Several real-world contexts exist when it is important to be able to calculate these distances. When building a home, for example, builders must consider “setback” requirements, when structures or fixtures have to be a certain distance from the property line. Air travel offers another example. Airlines are concerned about the distances between populated areas and proposed flight paths.

Let $L$ be a line in the plane and let $M$ be any point not on the line. Then, we define distance $d$ from $M$ to $L$ as the length of line segment $\overline{MP},$ where $P$ is a point on $L$ such that $\overline{MP}$ is perpendicular to $L$ (see the figure below).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A line L rising from left to right with a point P marked on it. A segment labeled d runs from P up to a point M above the line and meets L at a right angle.","unit":1,"segments":[{"from":[0,0],"to":[380,167]},{"from":[190,83.5],"to":[140,197]}],"points":[{"at":[190,83.5],"r":4},{"at":[140,197],"r":4}],"rightAngles":[{"at":[190,83.5],"dirs":[[380,167],[-50,113.5]]}],"texts":[{"at":[190,83.5],"text":"P","italic":true,"dx":2,"dy":21},{"at":[140,197],"text":"M","italic":true,"dx":-24,"dy":4},{"at":[150,136],"text":"d","italic":true},{"at":[299,112],"text":"L","italic":true}]}
{{< /apfigure >}}

*The distance from point $M$ to line $L$ is the length of $\overline{MP}.$*

When we’re looking for the distance between a line and a point in space, the figure above still applies. We still define the distance as the length of the perpendicular line segment connecting the point to the line. In space, however, there is no clear way to know which point on the line creates such a perpendicular line segment, so we select an arbitrary point on the line and use properties of vectors to calculate the distance. Therefore, let $P$ be an arbitrary point on line $L$ and let $\mathbf{v}$ be a direction vector for $L$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A line L with a point P on it and a vector v along it starting at P. A vector runs from P to a point M off the line. The vectors PM and v are two sides of a parallelogram, and a segment labeled d runs from M to L, meeting L at a right angle.","unit":1,"projection":{"x":[207.7,1],"y":[155.4,1],"z":[90,1]},"polylines":[{"through":[[0,0,0],[17,182.6,0],[221,182.6,0],[204,0,0]]}],"segments":[{"from":[-82,0,0],"to":[0,0,0]},{"from":[204,0,0],"to":[307,0,0]},{"from":[17,182.6,0],"to":[17,0,0]}],"vectors":[{"to":[204,0,0]},{"to":[17,182.6,0]}],"angles":[{"at":[17,0,0],"from":[1,0,0],"to":[0,1,0],"r":17,"rightAngle":true}],"texts":[{"at":[0,0,0],"text":"P","italic":true,"dx":8,"dy":14},{"at":[17,182.6,0],"text":"M","italic":true,"dx":-5,"dy":-10},{"at":[17,95,0],"text":"d","italic":true,"dx":-14,"dy":16},{"at":[102,0,0],"text":"v","bold":true,"dx":8,"dy":18},{"at":[260,0,0],"text":"L","italic":true,"dx":-22,"dy":-8}]}
{{< /apfigure >}}

*Vectors $\overrightarrow{PM}$ and $\mathbf{v}$ form two sides of a parallelogram with base $\lVert\mathbf{v}\rVert$ and height $d,$ which is the distance between a line and a point in space.*

By the theorem Area of a Parallelogram in [The Cross Product](/math/calculus-volume-3/02-vectors-in-space/04-the-cross-product/), vectors $\overrightarrow{PM}$ and $\mathbf{v}$ form two sides of a parallelogram with area $\lVert\overrightarrow{PM}\times\mathbf{v}\rVert.$ Using a formula from geometry, the area of this parallelogram can also be calculated as the product of its base and height:

$$\lVert\overrightarrow{PM}\times\mathbf{v}\rVert=\lVert\mathbf{v}\rVert d.$$

We can use this formula to find a general formula for the distance between a line in space and any point not on the line.

{{< callout type="info" >}}
**Distance from a Point to a Line**

Let $L$ be a line in space passing through point $P$ with direction vector $\mathbf{v}.$ If $M$ is any point not on $L,$ then the distance from $M$ to $L$ is

$$d=\tfrac{\lVert\overrightarrow{PM}\times\mathbf{v}\rVert}{\lVert\mathbf{v}\rVert}.$$
{{< /callout >}}

### Example: Calculating the Distance from a Point to a Line

Find the distance between the point $M=(1,1,3)$ and line $\tfrac{x-3}{4}=\tfrac{y+1}{2}=z-3.$

**Solution**

From the symmetric equations of the line, we know that vector $\mathbf{v}=\langle 4,2,1\rangle$ is a direction vector for the line. Setting the symmetric equations of the line equal to zero, we see that point $P(3,-1,3)$ lies on the line. Then,

$$\overrightarrow{PM}=\langle 1-3,1-(-1),3-3\rangle=\langle -2,2,0\rangle.$$

To calculate the distance, we need to find $\overrightarrow{PM}\times\mathbf{v}:$

$$
\begin{aligned}\overrightarrow{PM}\times\mathbf{v}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-2&2&0\\4&2&1\end{vmatrix}\\[4pt]&=(2-0)\mathbf{i}-(-2-0)\mathbf{j}+(-4-8)\mathbf{k}\\[4pt]&=2\mathbf{i}+2\mathbf{j}-12\mathbf{k}.\end{aligned}
$$

Therefore, the distance between the point and the line is (see the figure below)

$$
\begin{aligned}d&=\tfrac{\lVert\overrightarrow{PM}\times\mathbf{v}\rVert}{\lVert\mathbf{v}\rVert}\\[4pt]&=\tfrac{\sqrt{2^2+2^2+12^2}}{\sqrt{4^2+2^2+1^2}}\\[4pt]&=\tfrac{2\sqrt{38}}{\sqrt{21}}.\end{aligned}
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A box with edges along or parallel to the coordinate axes. Inside it are the line L, which passes through (3, −1, 3) and (7, 1, 4), and the point (1, 1, 3), with a dashed segment straight down from the point to the floor of the box. A segment from the point meets L at a right angle.","unit":40,"projection":{"x":[248,0.6],"y":[-5,1.25],"z":[90,1.1]},"axes":{"x":{"from":0,"to":8.4},"y":{"from":-3,"to":4.5},"z":{"from":0,"to":5.8}},"boxes":[{"from":[0,-3,0],"to":[7,3.4,5]}],"segments":[{"from":[0.8,-2.1,2.45],"to":[7.0,1.0,4.0],"width":"heavy"},{"from":[1,1,3],"to":[2.238,-1.381,2.81]},{"from":[1,1,3],"to":[1,1,0],"dashed":true}],"points":[{"at":[1,1,3],"label":"(1, 1, 3)","labelOffset":[10,5]}],"angles":[{"at":[2.238,-1.381,2.81],"from":[4,2,1],"to":[-1.238,2.381,0.19],"r":0.42,"rightAngle":true}],"texts":[{"at":[7,1,4],"text":"L","italic":true,"dx":-36,"dy":-2}]}
{{< /apfigure >}}

*Point $(1,1,3)$ is approximately $2.7$ units from the line with symmetric equations $\tfrac{x-3}{4}=\tfrac{y+1}{2}=z-3.$*

*Source note:* the source draws line $L$ and the foot of the perpendicular inside the first octant. The point of $L$ nearest $(1,1,3)$ has a negative $y$-coordinate, so the figure here is drawn from the equations, in a box that reaches behind the $xz$-plane.

{{< fillin
  question="Find the distance between point $(0,3,6)$ and the line with parametric equations $x=1-t,y=1+2t,z=5+3t.$ Enter the exact value."
  answer="\sqrt{\frac{10}{7}}"
  answerForm="exact"
  answerDisplay="$\sqrt{\tfrac{10}{7}}$"
  hint="Find a vector with initial point $(0,3,6)$ and a terminal point on the line, and then find a direction vector for the line."
>}}

## Relationships between Lines

Given two lines in the two-dimensional plane, the lines are equal, they are parallel but not equal, or they intersect in a single point. In three dimensions, a fourth case is possible. If two lines in space are not parallel, but do not intersect, then the lines are said to be **skew lines** (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A rectangular box with two lines drawn along two of its edges: one along the bottom front edge, running left and right, and one along the top right edge, running from front to back. The lines have different directions and one is above the other.","unit":1,"projection":{"x":[26.6,1],"y":[0,1],"z":[90,1]},"boxes":[{"from":[0,0,0],"to":[58,209,62],"omit":["*00","1*0","10*"]}],"segments":[{"from":[0,-104,0],"to":[0,313,0],"width":"heavy"},{"from":[-117,209,62],"to":[117,209,62],"width":"heavy"}]}
{{< /apfigure >}}

*In three dimensions, it is possible that two lines do not cross, even when they have different directions.*

To classify lines as parallel but not equal, equal, intersecting, or skew, we need to know two things: whether the direction vectors are parallel and whether the lines share a point (see the table below).

| Direction vectors are parallel? | Lines share a common point? Yes | Lines share a common point? No |
| :--- | :--- | :--- |
| **Yes** | Equal | Parallel but not equal |
| **No** | Intersecting | Skew |

*Determine the relationship between two lines based on whether their direction vectors are parallel and whether they share a point.*

### Example: Classifying Lines in Space

For each pair of lines, determine whether the lines are equal, parallel but not equal, skew, or intersecting.

a. $L_1:x=2s-1,y=s-1,z=s-4$

$L_2:x=t-3,y=3t+8,z=5-2t$

b. $L_1:x=-y=z$

$L_2:\tfrac{x-3}{2}=y=z-2$

c. $L_1:x=6s-1,y=-2s,z=3s+1$

$L_2:\tfrac{x-4}{6}=\tfrac{y+3}{-2}=\tfrac{z-1}{3}$

**Solution**

a. Line $L_1$ has direction vector $\mathbf{v}_1=\langle 2,1,1\rangle;$ line $L_2$ has direction vector $\mathbf{v}_2=\langle 1,3,-2\rangle.$ Because the direction vectors are not parallel vectors, the lines are either intersecting or skew. To determine whether the lines intersect, we see if there is a point, $(x,y,z),$ that lies on both lines. To find this point, we use the parametric equations to create a system of equalities:

$$2s-1=t-3;\quad s-1=3t+8;\quad s-4=5-2t.$$

By the first equation, $t=2s+2.$ Substituting into the second equation yields

$$
\begin{array}{rcl}s-1&=&3(2s+2)+8\\[4pt]s-1&=&6s+6+8\\[4pt]5s&=&-15\\[4pt]s&=&-3.\end{array}
$$

Substitution into the third equation, however, yields a contradiction:

$$
\begin{array}{rcl}s-4&=&5-2(2s+2)\\[4pt]s-4&=&5-4s-4\\[4pt]5s&=&5\\[4pt]s&=&1.\end{array}
$$

There is no single point that satisfies the parametric equations for $L_1$ and $L_2$ simultaneously. These lines do not intersect, so they are skew (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Two lines on numbered coordinate axes. L₁ passes through (−1, −1, −4) and (1, 0, −3). L₂ passes through (−3, 8, 5) and (−2, 11, 3) and is much steeper. The two lines do not meet.","unit":8.6,"projection":{"x":[184.3,1],"y":[-14,0.6],"z":[90,0.97]},"axes":{"x":{"from":-21,"to":26,"tickStep":10,"tickLabels":true,"tickLabelOffset":[0,-7]},"y":{"from":-24,"to":29,"tickStep":10,"tickLabels":true,"tickLabelOffset":[0,-5]},"z":{"from":-20,"to":26,"tickStep":10,"tickLabels":true}},"segments":[{"from":[-9.4,-5.2,-8.2],"to":[9.6,4.3,1.3],"width":"heavy","hidden":"show"},{"from":[-7.1,-4.3,13.2],"to":[1.3,20.9,-3.6],"width":"heavy"}],"texts":[{"at":[1.2,0.1,-2.9],"text":"L₁","italic":true,"dx":-22,"dy":20},{"at":[-4,5,7],"text":"L₂","italic":true,"dx":8,"dy":0},{"at":[0,0,0],"text":"0","dx":5,"dy":14,"fontSize":11}]}
{{< /apfigure >}}

b. Line $L_1$ has direction vector $\mathbf{v}_1=\langle 1,-1,1\rangle$ and passes through the origin, $(0,0,0).$ Line $L_2$ has a different direction vector, $\mathbf{v}_2=\langle 2,1,1\rangle,$ so these lines are not parallel or equal. Let $r$ represent the parameter for line $L_1$ and let $s$ represent the parameter for $L_2:$

$$
\begin{array}{rcl}x&=&r\\[4pt]y&=&-r\\[4pt]z&=&r\end{array}\qquad\qquad\begin{array}{rcl}x&=&2s+3\\[4pt]y&=&s\\[4pt]z&=&s+2.\end{array}
$$

Solve the system of equations to find $r=1$ and $s=-1.$ If we need to find the point of intersection, we can substitute these parameters into the original equations to get $(1,-1,1)$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Two lines on numbered coordinate axes. L₁ passes through the origin and (1, −1, 1). L₂ passes through (3, 0, 2) and (1, −1, 1). The lines cross at one point.","unit":56,"projection":{"x":[189.7,0.83],"y":[-6.9,0.93],"z":[90,1]},"axes":{"x":{"from":-4.5,"to":4.6,"tickStep":1,"tickLabels":true,"bareTicks":[1],"tickLabelOffset":[0,-7]},"y":{"from":-4.5,"to":4.7,"tickStep":1,"tickLabels":true,"tickLabelOffset":[-10,12]},"z":{"from":-4.2,"to":4.4,"tickStep":1,"tickLabels":true}},"segments":[{"from":[-2.5,2.5,-2.5],"to":[2.6,-2.6,2.6],"width":"heavy"},{"from":[-3.8,-3.4,-1.4],"to":[4.6,0.8,2.8],"width":"heavy"}],"texts":[{"at":[-1.2,1.2,-1.2],"text":"L₁","italic":true,"dx":-16,"dy":18},{"at":[3,0,2],"text":"L₂","italic":true,"dx":8,"dy":-6}]}
{{< /apfigure >}}

c. Lines $L_1$ and $L_2$ have equivalent direction vectors: $\mathbf{v}=\langle 6,-2,3\rangle.$ The point $(-1,0,1)$ is on $L_1$ but not on $L_2,$ so these two lines are parallel but not equal (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Two lines on numbered coordinate axes. L₁ passes through (−1, 0, 1) and (5, −2, 4). L₂ passes through (4, −3, 1) and (−2, −1, −2). The lines have the same direction and do not meet.","unit":48,"projection":{"x":[193.9,0.95],"y":[-11.7,1],"z":[90,1.07]},"axes":{"x":{"from":-4.5,"to":5,"tickStep":1,"tickLabels":true,"bareTicks":[1],"tickLabelOffset":[0,-8]},"y":{"from":-4.5,"to":4.9,"tickStep":1,"tickLabels":true,"tickLabelOffset":[0,16]},"z":{"from":-4.6,"to":4.2,"tickStep":1,"tickLabels":true,"tickLabelOffset":[14,4]}},"segments":[{"from":[-2.98,0.66,0.01],"to":[3.5,-1.5,3.25],"width":"heavy"},{"from":[-3.98,-0.34,-2.99],"to":[-0.32,-1.56,-1.16],"width":"heavy"}],"texts":[{"at":[-1,0,1],"text":"L₁","italic":true,"dx":-6,"dy":-12},{"at":[-2,-1,-2],"text":"L₂","italic":true,"dx":-10,"dy":22}]}
{{< /apfigure >}}

*Source note:* the source adds the condition $s\ne0$ to $L_1$ in part c. That would take the point $(-1,0,1)$ out of the line, so the condition is dropped here. The source’s solution compares only the directions of the two lines; the point that shows they are not equal is added.

{{< multiplechoice
  question="Describe the relationship between the lines with the following parametric equations: $x=1-4t,y=3+t,z=8-6t$ and $x=2+3s,y=2s,z=-1-3s.$"
  answer="skew"
  hint="Start by identifying direction vectors for each line. Is one a multiple of the other?"
>}}
equal
parallel but not equal
skew
intersecting
{{< /multiplechoice >}}

## Equations for a Plane

We know that a line is determined by two points. In other words, for any two distinct points, there is exactly one line that passes through those points, whether in two dimensions or three. Similarly, given any three points that do not all lie on the same line, there is a unique plane that passes through these points. Just as a line is determined by two points, a plane is determined by three.

This may be the simplest way to characterize a plane, but we can use other descriptions as well. For example, given two distinct, intersecting lines, there is exactly one plane containing both lines. A plane is also determined by a line and any point that does not lie on the line. These characterizations arise naturally from the idea that a plane is determined by three points. Perhaps the most surprising characterization of a plane is actually the most useful.

Imagine a pair of orthogonal vectors that share an initial point. Visualize grabbing one of the vectors and twisting it. As you twist, the other vector spins around and sweeps out a plane. Here, we describe that concept mathematically. Let $\mathbf{n}=\langle a,b,c\rangle$ be a vector and $P=(x_0,y_0,z_0)$ be a point. Then the set of all points $Q=(x,y,z)$ such that $\overrightarrow{PQ}$ is orthogonal to $\mathbf{n}$ forms a plane (see the figure below). We say that $\mathbf{n}$ is a **normal vector**, or perpendicular to the plane. Remember, the dot product of orthogonal vectors is zero. This fact generates the **vector equation of a plane**: $\mathbf{n}\cdot\overrightarrow{PQ}=0.$ Rewriting this equation provides additional ways to describe the plane:

$$
\begin{array}{rcl}\mathbf{n}\cdot\overrightarrow{PQ}&=&0\\[4pt]\langle a,b,c\rangle\cdot\langle x-x_0,y-y_0,z-z_0\rangle&=&0\\[4pt]a(x-x_0)+b(y-y_0)+c(z-z_0)&=&0.\end{array}
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A shaded parallelogram representing a plane. In the plane a vector runs from point P to point Q. A vector n starts at P, points out of the plane, and makes a right angle with the vector from P to Q.","unit":0.88,"projection":{"x":[237.9,1],"y":[8.6,1],"z":[127.4,1]},"polygons":[{"corner":[-79.2,-117,0],"u":[175,0,0],"v":[0,348,0],"fill":0.15}],"vectors":[{"to":[0,159,0]},{"to":[0,0,166]}],"angles":[{"at":[0,0,0],"from":[0,1,0],"to":[0,0,1],"r":18,"rightAngle":true}],"texts":[{"at":[0,0,0],"text":"P","italic":true,"dx":-8,"dy":18},{"at":[0,159,0],"text":"Q","italic":true,"dx":-6,"dy":-12},{"at":[0,0,166],"text":"n","bold":true,"dx":14,"dy":14}]}
{{< /apfigure >}}

*Given a point $P$ and vector $\mathbf{n},$ the set of all points $Q$ with $\overrightarrow{PQ}$ orthogonal to $\mathbf{n}$ forms a plane.*

{{< callout type="info" >}}
**Definition.** Given a point $P$ and vector $\mathbf{n},$ the set of all points $Q$ satisfying the equation $\mathbf{n}\cdot\overrightarrow{PQ}=0$ forms a plane. The equation

$$\mathbf{n}\cdot\overrightarrow{PQ}=0$$

is known as the vector equation of a plane.

The **scalar equation of a plane** containing point $P=(x_0,y_0,z_0)$ with normal vector $\mathbf{n}=\langle a,b,c\rangle$ is

$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0.$$

This equation can be expressed as $ax+by+cz+d=0,$ where $d=-ax_0-by_0-cz_0.$ This form of the equation is sometimes called the **general form of the equation of a plane**.
{{< /callout >}}

As described earlier in this section, any three points that do not all lie on the same line determine a plane. Given three such points, we can find an equation for the plane containing these points.

### Example: Writing an Equation of a Plane Given Three Points in the Plane

Write both the scalar equation and the general form of the equation for the plane containing points $P=(1,1,-2),$ $Q=(0,2,1),$ and $R=(-1,-1,0).$

**Solution**

To write an equation for a plane, we must find a normal vector for the plane. We start by identifying two vectors in the plane:

$$
\begin{array}{rcl}\overrightarrow{PQ}&=&\langle 0-1,2-1,1-(-2)\rangle=\langle -1,1,3\rangle\\[4pt]\overrightarrow{QR}&=&\langle -1-0,-1-2,0-1\rangle=\langle -1,-3,-1\rangle.\end{array}
$$

The cross product $\overrightarrow{PQ}\times\overrightarrow{QR}$ is orthogonal to both $\overrightarrow{PQ}$ and $\overrightarrow{QR},$ so it is normal to the plane that contains these two vectors:

$$
\begin{aligned}\mathbf{n}&=\overrightarrow{PQ}\times\overrightarrow{QR}\\[4pt]&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&1&3\\-1&-3&-1\end{vmatrix}\\[4pt]&=(-1+9)\mathbf{i}-(1+3)\mathbf{j}+(3+1)\mathbf{k}\\[4pt]&=8\mathbf{i}-4\mathbf{j}+4\mathbf{k}.\end{aligned}
$$

Thus, $\mathbf{n}=\langle 8,-4,4\rangle,$ and we can choose any of the three given points to write an equation of the plane:

$$
\begin{array}{rcl}8(x-1)-4(y-1)+4(z+2)&=&0\\[4pt]8x-4y+4z+4&=&0.\end{array}
$$

The scalar equations of a plane vary depending on the normal vector and point chosen.

### Example: Writing an Equation for a Plane Given a Point and a Line

Find an equation of the plane that passes through point $(1,4,3)$ and contains the line given by $x=\tfrac{y-1}{2}=z+1.$

**Solution**

Symmetric equations describe the line that passes through point $(0,1,-1)$ parallel to vector $\mathbf{v}_1=\langle 1,2,1\rangle$ (see the following figure). Use this point and the given point, $(1,4,3),$ to identify a second vector parallel to the plane:

$$\mathbf{v}_2=\langle 1-0,4-1,3-(-1)\rangle=\langle 1,3,4\rangle.$$

Use the cross product of these vectors to identify a normal vector for the plane:

$$
\begin{aligned}\mathbf{n}&=\mathbf{v}_1\times\mathbf{v}_2\\[4pt]&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&2&1\\1&3&4\end{vmatrix}\\[4pt]&=(8-3)\mathbf{i}-(4-1)\mathbf{j}+(3-2)\mathbf{k}\\[4pt]&=5\mathbf{i}-3\mathbf{j}+\mathbf{k}.\end{aligned}
$$

The scalar equations for the plane are $5x-3(y-1)+(z+1)=0$ and $5x-3y+z+4=0.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The plane 5x − 3y + z + 4 = 0 on numbered coordinate axes, drawn as a steep shaded quadrilateral that cuts across the axes near the origin. The parts of the x- and y-axes behind the plane are dashed.","unit":46,"projection":{"x":[-169.2,0.855],"y":[-5.8,0.999],"z":[90.0,1.079]},"axes":{"x":{"from":-3.2,"to":5,"tickStep":1,"tickLabels":true,"tickLabelOffset":[7,11]},"y":{"from":-4.5,"to":4.8,"tickStep":1,"tickLabels":true,"tickLabelOffset":[-10,12]},"z":{"from":-3.9,"to":4.1,"tickStep":1,"tickLabels":true}},"polygons":[{"points":[[-3.44,-3.48,2.76],[0.72,4.22,5.06],[3.24,5.08,-4.96],[-1.95,-2.96,-3.13]],"fill":0.18}],"texts":[{"at":[0,0,0],"text":"0","dx":5,"dy":17,"fontSize":11}]}
{{< /apfigure >}}

{{< fillin
  question="Find an equation of the plane containing the lines $L_1$ and $L_2:$ $L_1:x=-y=z$ and $L_2:\tfrac{x-3}{2}=y=z-2.$ Enter an equation of the plane."
  answer="-2x+y+3z=0"
  answerDisplay="$-2(x-1)+(y+1)+3(z-1)=0$ or $-2x+y+3z=0$"
  hint="The cross product of the lines’ direction vectors gives a normal vector for the plane."
>}}

Now that we can write an equation for a plane, we can use the equation to find the distance $d$ between a point $P$ and the plane. It is defined as the shortest possible distance from $P$ to a point on the plane.

{{< apfigure kind="space" >}}
{"ariaLabel":"A shaded parallelogram representing a plane, with points Q and R in it joined by a dashed segment. A vector n points straight up out of the plane at Q. Point P is directly above R. One vector runs from Q to P and another from R to P, and the vector from R to P is perpendicular to the plane.","unit":0.88,"projection":{"x":[224.2,1],"y":[-2.2,1],"z":[90,1]},"polygons":[{"corner":[0,0,0],"u":[158,0,0],"v":[0,339,0],"fill":0.15}],"vectors":[{"from":[46.9,112.7,0.0],"to":[15.8,260.5,173]},{"from":[15.8,260.5,0.0],"to":[15.8,260.5,173]},{"from":[46.9,112.7,0.0],"to":[46.9,112.7,114]}],"polylines":[{"through":[[46.9,112.7,0.0],[15.8,260.5,0.0]],"dashed":true},{"through":[[46.9,112.7,114],[46.9,112.7,173],[15.8,260.5,173]],"dashed":true}],"points":[{"at":[46.9,112.7,0.0]},{"at":[15.8,260.5,0.0]},{"at":[15.8,260.5,173]}],"angles":[{"at":[15.8,260.5,0.0],"from":[31.1,-147.8,0.0],"to":[0,0,1],"r":18,"rightAngle":true}],"texts":[{"at":[46.9,112.7,0.0],"text":"Q","italic":true,"dx":-20,"dy":16},{"at":[15.8,260.5,0.0],"text":"R","italic":true,"dx":6,"dy":16},{"at":[15.8,260.5,173],"text":"P","italic":true,"dx":8,"dy":-6},{"at":[46.9,112.7,57],"text":"n","bold":true,"dx":-18,"dy":4},{"at":[27.618,204.336,107.26],"text":"QP","italic":true,"dx":-38,"dy":4},{"at":[15.8,260.5,86.5],"text":"RP","italic":true,"dx":9,"dy":4}],"segments":[{"from":[27.6,161.2,120.9],"to":[27.6,190.7,120.9],"arrows":"end","width":"thin"},{"from":[15.8,270.7,100.1],"to":[15.8,300.2,100.1],"arrows":"end","width":"thin"}]}
{{< /apfigure >}}

*We want to find the shortest distance from point $P$ to the plane. Let point $R$ be the point in the plane such that, for any other point in the plane $Q,$ $\lVert\overrightarrow{RP}\rVert<\lVert\overrightarrow{QP}\rVert.$*

Just as we find the two-dimensional distance between a point and a line by calculating the length of a line segment perpendicular to the line, we find the three-dimensional distance between a point and a plane by calculating the length of a line segment perpendicular to the plane. Let $R$ be the point in the plane such that $\overrightarrow{RP}$ is orthogonal to the plane, and let $Q$ be an arbitrary point in the plane. Then the projection of vector $\overrightarrow{QP}$ onto the normal vector describes vector $\overrightarrow{RP},$ as shown in the figure above.

{{< callout type="info" >}}
**The Distance between a Plane and a Point**

Suppose a plane with normal vector $\mathbf{n}$ passes through point $Q.$ The distance $d$ from the plane to a point $P$ not in the plane is given by

$$d=\lVert\text{proj}_{\mathbf{n}}\overrightarrow{QP}\rVert=\left|\text{comp}_{\mathbf{n}}\overrightarrow{QP}\right|=\tfrac{\left|\overrightarrow{QP}\cdot\mathbf{n}\right|}{\lVert\mathbf{n}\rVert}.$$
{{< /callout >}}

### Example: Distance between a Point and a Plane

Find the distance between point $P=(3,1,2)$ and the plane given by $x-2y+z=5$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The plane x − 2y + z = 5 on numbered coordinate axes, drawn as a tilted shaded region, with the point P = (3, 1, 2). Dashed segments drop from P to the xy-plane and to the x- and y-axes, and a dashed segment from P meets the plane at a right angle, marked against a short thin segment drawn in the plane.","unit":56,"projection":{"x":[-170.1,0.834],"y":[-5.2,0.913],"z":[90.0,1.031]},"axes":{"x":{"from":-4.5,"to":5.3,"tickStep":1,"tickLabels":true,"tickTo":4.5,"bareTicks":[1],"tickLabelOffset":[-2,-7]},"y":{"from":-3.1,"to":4.9,"tickStep":1,"tickLabels":true,"bareTicks":[-2,-1],"tickLabelOffset":[0,16]},"z":{"from":-4.3,"to":4.4,"tickStep":1,"tickLabels":true,"tickTo":3.5,"tickLabelOffset":[17,4]}},"polygons":[{"points":[[6.24,3.54,5.84],[-3.75,-2.94,2.87],[-4.51,-4.57,0.37],[-2.23,-5.6,-3.97],[1.02,-4.24,-4.5]],"fill":0.18}],"points":[{"at":[3,1,2],"label":"P = (3, 1, 2)","italic":true,"labelOffset":[10,-26],"labelAnchor":"middle"}],"guides":[{"at":[3,1,2]}],"segments":[{"from":[3,1,2],"to":[3.333,0.333,2.333],"dashed":true,"hidden":"show"},{"from":[3.333,0.333,2.333],"to":[3.933,0.333,1.733],"width":"thin","hidden":"show"}],"angles":[{"at":[3.333,0.333,2.333],"from":[-1,2,-1],"to":[1,0,-1],"r":0.35,"rightAngle":true}],"texts":[{"at":[0,0,0],"text":"0","dx":-13,"dy":-6,"fontSize":11}]}
{{< /apfigure >}}

**Solution**

The coefficients of the plane’s equation provide a normal vector for the plane: $\mathbf{n}=\langle 1,-2,1\rangle.$ To find vector $\overrightarrow{QP},$ we need a point in the plane. Any point will work, so set $y=z=0$ to see that point $Q=(5,0,0)$ lies in the plane. Find the component form of the vector from $Q$ to $P:$

$$\overrightarrow{QP}=\langle 3-5,1-0,2-0\rangle=\langle -2,1,2\rangle.$$

Apply the distance formula from the theorem above:

$$
\begin{aligned}d&=\tfrac{\left|\overrightarrow{QP}\cdot\mathbf{n}\right|}{\lVert\mathbf{n}\rVert}\\[4pt]&=\tfrac{\left|\langle -2,1,2\rangle\cdot\langle 1,-2,1\rangle\right|}{\sqrt{1^2+(-2)^2+1^2}}\\[4pt]&=\tfrac{\lvert -2-2+2\rvert}{\sqrt{6}}\\[4pt]&=\tfrac{2}{\sqrt{6}}.\end{aligned}
$$

{{< fillin
  question="Find the distance between point $P=(5,-1,0)$ and the plane given by $4x+2y-z=3.$ Enter the exact value."
  answer="\frac{15}{\sqrt{21}}"
  answerForm="exact"
  answerDisplay="$\tfrac{15}{\sqrt{21}}$"
  hint="Point $(0,0,-3)$ lies on the plane."
>}}

## Parallel and Intersecting Planes

We have discussed the various possible relationships between two lines in two dimensions and three dimensions. When we describe the relationship between two planes in space, we have only two possibilities: the two distinct planes are parallel or they intersect. When two planes are parallel, their normal vectors are parallel. When two planes intersect, the intersection is a line (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Two planes drawn as parallelograms, one upright and one nearly level, that cross each other. The segment where they cross extends past both planes as a straight line.","unit":1,"projection":{"x":[-34,1],"y":[31.5,1],"z":[90,1]},"polygons":[{"corner":[-111.5,0,0],"u":[223,0,0],"v":[0,115,0],"fill":0.22},{"corner":[0,0,-151],"u":[0,115,0],"v":[0,0,304],"fill":0.1}],"segments":[{"from":[0,-80,0],"to":[0,195,0],"width":"heavy","hidden":"show"}]}
{{< /apfigure >}}

*The intersection of two nonparallel planes is always a line.*

We can use the equations of the two planes to find parametric equations for the line of intersection.

### Example: Finding the Line of Intersection for Two Planes

Find parametric and symmetric equations for the line formed by the intersection of the planes given by $x+y+z=0$ and $2x-y+z=0$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Two shaded planes through the origin, labeled x + y + z = 0 and 2x − y + z = 0, crossing along a line through the origin, with numbers on the x- and z-axes. The parts of the axes behind the planes are dashed.","unit":32,"projection":{"x":[-139.1,1.013],"y":[-23.5,0.999],"z":[90.0,1.0]},"axes":{"x":{"from":-3,"to":4.9,"tickStep":1,"tickLabels":true},"y":{"from":-3.6,"to":4.5},"z":{"from":-5,"to":4.7,"tickStep":1,"tickLabels":true,"tickTo":3.5,"tickFrom":0.5,"labelOffset":[-11,8]}},"polygons":[{"points":[[1.92,-5.7,3.78],[-4.84,1.69,3.15],[-1.81,5.17,-3.36],[5.02,-1.81,-3.21]],"fill":0.12},{"points":[[-3.15,-3.55,2.75],[0.29,5.33,4.75],[3.98,4.62,-3.34],[-0.17,-2.97,-2.63]],"fill":0.26}],"segments":[{"from":[-2.2,-1.1,3.3],"to":[2.2,1.1,-3.3],"hidden":"show"}],"texts":[{"at":[1.92,-5.7,3.78],"text":"x + y + z = 0","italic":true,"dx":10,"dy":-14},{"at":[3.98,4.62,-3.34],"text":"2x − y + z = 0","italic":true,"dx":26,"dy":-34}]}
{{< /apfigure >}}

**Solution**

Note that the two planes have nonparallel normals, so the planes intersect. Further, the origin satisfies each equation, so we know the line of intersection passes through the origin. Add the plane equations so we can eliminate one of the variables, in this case, $y:$

$$
\begin{array}{rcl}x+y+z&=&0\\[4pt]2x-y+z&=&0\\[4pt]\hline 3x+2z&=&0.\end{array}
$$

This gives us $x=-\tfrac{2}{3}z.$ We substitute this value into the first equation to express $y$ in terms of $z:$

$$
\begin{array}{rcl}x+y+z&=&0\\[4pt]-\tfrac{2}{3}z+y+z&=&0\\[4pt]y+\tfrac{1}{3}z&=&0\\[4pt]y&=&-\tfrac{1}{3}z.\end{array}
$$

We now have the first two variables, $x$ and $y,$ in terms of the third variable, $z.$ Now we define $z$ in terms of $t.$ To eliminate the need for fractions, we choose to define the parameter $t$ as $t=-\tfrac{1}{3}z.$ Then, $z=-3t.$ Substituting the parametric representation of $z$ back into the other two equations, we see that the parametric equations for the line of intersection are $x=2t,y=t,z=-3t.$ The symmetric equations for the line are $\tfrac{x}{2}=y=\tfrac{z}{-3}.$

{{< fillin
  question="Find parametric equations for the line formed by the intersection of planes $x+y-z=3$ and $3x-y+3z=5.$ Enter the equations with $x=t.$ Enter the three equations, separated by commas."
  answer="x=t,y=7-3t,z=4-2t"
  answerMode="unordered"
  answerDisplay="$x=t,$ $y=7-3t,$ $z=4-2t$"
  hint="Add the two equations, then express $z$ in terms of $x.$ Then, express $y$ in terms of $x.$"
>}}

In addition to finding the equation of the line of intersection between two planes, we may need to find the angle formed by the intersection of two planes. For example, builders constructing a house need to know the angle where different sections of the roof meet to know whether the roof will look good and drain properly. We can use normal vectors to calculate the angle between the two planes. We can do this because the angle between the normal vectors is the same as the angle between the planes. The figure below shows why this is true.

{{< apfigure kind="space" >}}
{"ariaLabel":"Two planes drawn as parallelograms that meet along an edge, one level and one tilted up, with the angle θ marked between them at the edge. A vector n₁ is perpendicular to the level plane and a vector n₂ is perpendicular to the tilted plane. The two vectors cross, and the acute angle between their lines, from the arrow of n₂ to the lower part of n₁, is also marked θ.","unit":0.95,"projection":{"x":[0,1],"y":[21.7,1],"z":[90,1]},"polygons":[{"corner":[0,0,0],"u":[245,0,0],"v":[0,179,0],"fill":0.15},{"corner":[0,0,0],"u":[66.9,0.0,248.1],"v":[0,179,0],"fill":0.15,"opaque":false}],"vectors":[{"from":[162,89.5,0],"to":[162,89.5,198]},{"from":[44.6,89.5,165.3],"to":[235.8,89.5,113.7]}],"angles":[{"at":[0,0,0],"from":[1,0,0],"to":[0.2605,0.0,0.9655],"r":104},{"at":[162.0,89.5,133.6],"from":[0,0,-1],"to":[0.9655,0.0,-0.2605],"r":27},{"at":[162,89.5,0],"from":[1,0,0],"to":[0,0,1],"r":18,"rightAngle":true},{"at":[44.6,89.5,165.3],"from":[0.2605,0.0,0.9655],"to":[0.9655,0.0,-0.2605],"r":18,"rightAngle":true}],"texts":[{"at":[162,89.5,198],"text":"n₁","bold":true,"dx":-22,"dy":8},{"at":[235.8,89.5,113.7],"text":"n₂","bold":true,"dx":-12,"dy":20},{"at":[85,0,63],"text":"θ","italic":true,"dx":3,"dy":-6},{"at":[186,89.5,108],"text":"θ","italic":true,"dx":-4,"dy":4}]}
{{< /apfigure >}}

*The angle between two planes has the same measure as the angle between the normal vectors for the planes. Here $\theta$ is the acute angle at which the lines of the two normal vectors cross.*

We can find the measure of the angle $\theta$ between two intersecting planes by first finding the cosine of the angle, using the following equation:

$$\cos\theta=\tfrac{\lvert\mathbf{n}_1\cdot\mathbf{n}_2\rvert}{\lVert\mathbf{n}_1\rVert\lVert\mathbf{n}_2\rVert}.$$

We can then use the angle to determine whether two planes are parallel or orthogonal or if they intersect at some other angle.

### Example: Finding the Angle between Two Planes

Determine whether each pair of planes is parallel, orthogonal, or neither. If the planes are intersecting, but not orthogonal, find the measure of the angle between them. Give the answer in radians and round to two decimal places.

a. $x+2y-z=8$ and $2x+4y-2z=10$

b. $2x-3y+2z=3$ and $6x+2y-3z=1$

c. $x+y+z=4$ and $x-3y+5z=1$

**Solution**

a. The normal vectors for these planes are $\mathbf{n}_1=\langle 1,2,-1\rangle$ and $\mathbf{n}_2=\langle 2,4,-2\rangle.$ These two vectors are scalar multiples of each other. The normal vectors are parallel, so the planes are parallel.

b. The normal vectors for these planes are $\mathbf{n}_1=\langle 2,-3,2\rangle$ and $\mathbf{n}_2=\langle 6,2,-3\rangle.$ Taking the dot product of these vectors, we have

$$\mathbf{n}_1\cdot\mathbf{n}_2=\langle 2,-3,2\rangle\cdot\langle 6,2,-3\rangle=2(6)-3(2)+2(-3)=0.$$

The normal vectors are orthogonal, so the corresponding planes are orthogonal as well.

c. The normal vectors for these planes are $\mathbf{n}_1=\langle 1,1,1\rangle$ and $\mathbf{n}_2=\langle 1,-3,5\rangle:$

$$
\begin{aligned}\cos\theta&=\tfrac{\lvert\mathbf{n}_1\cdot\mathbf{n}_2\rvert}{\lVert\mathbf{n}_1\rVert\lVert\mathbf{n}_2\rVert}\\[4pt]&=\tfrac{\lvert\langle 1,1,1\rangle\cdot\langle 1,-3,5\rangle\rvert}{\sqrt{1^2+1^2+1^2}\sqrt{1^2+(-3)^2+5^2}}\\[4pt]&=\tfrac{3}{\sqrt{105}}.\end{aligned}
$$

The angle between the two planes is $1.27$ rad, or approximately $73^\circ.$

{{< fillin
  question="Find the measure of the angle between planes $x+y-z=3$ and $3x-y+3z=5.$ Give the answer in radians and round to two decimal places."
  answer="1.44"
  answerForm="decimal"
  answerDisplay="$1.44$ rad"
  hint="Use the coefficients of the variables in each equation to find a normal vector for each plane."
>}}

When we find that two planes are parallel, we may need to find the distance between them. To find this distance, we simply select a point in one of the planes. The distance from this point to the other plane is the distance between the planes.

Previously, we introduced the formula for calculating this distance in the theorem The Distance between a Plane and a Point:

$$d=\tfrac{\left|\overrightarrow{QP}\cdot\mathbf{n}\right|}{\lVert\mathbf{n}\rVert},$$

where $Q$ is a point on the plane, $P$ is a point not on the plane, and $\mathbf{n}$ is the normal vector that passes through point $Q.$

*Source note:* the source prints this formula without the absolute value bars that the theorem gives it; they are restored here.

Consider the distance from point $(x_0,y_0,z_0)$ to plane $ax+by+cz+k=0.$ Let $(x_1,y_1,z_1)$ be any point in the plane. Substituting into the formula yields

$$
\begin{aligned}d&=\tfrac{\lvert a(x_0-x_1)+b(y_0-y_1)+c(z_0-z_1)\rvert}{\sqrt{a^2+b^2+c^2}}\\[4pt]&=\tfrac{\lvert ax_0+by_0+cz_0+k\rvert}{\sqrt{a^2+b^2+c^2}}.\end{aligned}
$$

We state this result formally in the following theorem.

{{< callout type="info" >}}
**Distance from a Point to a Plane**

Let $P(x_0,y_0,z_0)$ be a point. The distance from $P$ to plane $ax+by+cz+k=0$ is given by

$$d=\tfrac{\lvert ax_0+by_0+cz_0+k\rvert}{\sqrt{a^2+b^2+c^2}}.$$
{{< /callout >}}

### Example: Finding the Distance between Parallel Planes

Find the distance between the two parallel planes given by $2x+y-z=2$ and $2x+y-z=8.$

**Solution**

Point $(1,0,0)$ lies in the first plane. The desired distance, then, is

$$
\begin{aligned}d&=\tfrac{\lvert ax_0+by_0+cz_0+k\rvert}{\sqrt{a^2+b^2+c^2}}\\[4pt]&=\tfrac{\lvert 2(1)+1(0)+(-1)(0)+(-8)\rvert}{\sqrt{2^2+1^2+(-1)^2}}\\[4pt]&=\tfrac{6}{\sqrt{6}}=\sqrt{6}.\end{aligned}
$$

{{< fillin
  question="Find the distance between parallel planes $5x-2y+z=6$ and $5x-2y+z=-3.$ Enter the exact value."
  answer="\frac{9}{\sqrt{30}}"
  answerForm="exact"
  answerDisplay="$\tfrac{9}{\sqrt{30}}$"
  hint="Set $x=y=0$ to find a point on the first plane."
>}}

### Student Project: Distance between Two Skew Lines

Finding the distance from a point to a line or from a line to a plane seems like a pretty abstract procedure. But, if the lines represent pipes in a chemical plant or tubes in an oil refinery or roads at an intersection of highways, confirming that the distance between them meets specifications can be both important and awkward to measure. One way is to model the two pipes as lines, using the techniques in this chapter, and then calculate the distance between them. The calculation involves forming vectors along the directions of the lines and using both the cross product and the dot product.

The symmetric forms of two lines, $L_1$ and $L_2,$ are

$$
\begin{array}{l}L_1:\tfrac{x-x_1}{a_1}=\tfrac{y-y_1}{b_1}=\tfrac{z-z_1}{c_1}\\[6pt]L_2:\tfrac{x-x_2}{a_2}=\tfrac{y-y_2}{b_2}=\tfrac{z-z_2}{c_2}.\end{array}
$$

You are to develop a formula for the distance $d$ between these two lines, in terms of the values $a_1,b_1,c_1;$ $a_2,b_2,c_2;$ $x_1,y_1,z_1;$ and $x_2,y_2,z_2.$ The distance between two lines is usually taken to mean the minimum distance, so this is the length of a line segment or the length of a vector that is perpendicular to both lines and intersects both lines.

1. First, write down two vectors, $\mathbf{v}_1$ and $\mathbf{v}_2,$ that lie along $L_1$ and $L_2,$ respectively.
2. Find the cross product of these two vectors and call it $\mathbf{N}.$ This vector is perpendicular to $\mathbf{v}_1$ and $\mathbf{v}_2,$ and hence is perpendicular to both lines.
3. From vector $\mathbf{N},$ form a unit vector $\mathbf{n}$ in the same direction.
4. Use symmetric equations to find a convenient vector $\mathbf{v}_{12}$ that lies between any two points, one on each line. Again, this can be done directly from the symmetric equations.
5. The dot product of two vectors is the magnitude of the projection of one vector onto the other times the magnitude of the other vector—that is, $\mathbf{A}\cdot\mathbf{B}=\lVert\mathbf{A}\rVert\lVert\mathbf{B}\rVert\cos\theta,$ where $\theta$ is the angle between the vectors. Using the dot product, find the projection of vector $\mathbf{v}_{12}$ found in step $4$ onto unit vector $\mathbf{n}$ found in step $3.$ This projection is perpendicular to both lines, and hence its length must be the perpendicular distance $d$ between them. Note that the value of $d$ may be negative, depending on your choice of vector $\mathbf{v}_{12}$ or the order of the cross product, so use absolute value signs around the numerator.
6. Check that your formula gives the correct distance of $\lvert -25\rvert/\sqrt{198}\approx1.78$ between the following two lines:

   $$
   \begin{array}{l}L_1:\tfrac{x-5}{2}=\tfrac{y-3}{4}=\tfrac{z-1}{3}\\[6pt]L_2:\tfrac{x-6}{3}=\tfrac{y-1}{5}=\tfrac{z}{7}.\end{array}
   $$

7. Is your general expression valid when the lines are parallel? If not, why not? (*Hint:* What do you know about the value of the cross product of two parallel vectors? Where would that result show up in your expression for $d$?)
8. Demonstrate that your expression for the distance is zero when the lines intersect. Recall that two lines intersect if they are not parallel and they are in the same plane. Hence, consider the direction of $\mathbf{n}$ and $\mathbf{v}_{12}.$ What is the result of their dot product?
9. Consider the following application. Engineers at a refinery have determined they need to install support struts between many of the gas pipes to reduce damaging vibrations. To minimize cost, they plan to install these struts at the closest points between adjacent skewed pipes. Because they have detailed schematics of the structure, they are able to determine the correct lengths of the struts needed, and hence manufacture and distribute them to the installation crews without spending valuable time making measurements.

   The rectangular frame structure has the dimensions $4.0\times15.0\times10.0\ \text{m}$ (height, width, and depth). One sector has a pipe entering the lower corner of the standard frame unit and exiting at the diametrically opposed corner (the one farthest away at the top); call this $L_1.$ A second pipe enters and exits at the two different opposite lower corners; call this $L_2$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A box on the coordinate axes that is 10 m along the x-axis, 15 m along the y-axis, and 4 m tall. Line L₁ passes through the origin and the opposite corner of the box, (10, 15, 4). Line L₂ crosses the base of the box through (10, 0, 0) and (0, 15, 0).","unit":11,"projection":{"x":[209.8,1.15],"y":[-33.3,1.04],"z":[90,0.93]},"axes":{"x":{"from":0,"to":16.6,"tickStep":5,"tickLabels":false},"y":{"from":0,"to":22,"tickStep":5,"tickLabels":false},"z":{"from":0,"to":19,"tickStep":5,"tickLabels":false}},"boxes":[{"from":[0,0,0],"to":[10,15,4]}],"segments":[{"from":[-9.0,-13.5,-3.6],"to":[16.5,24.75,6.6],"width":"heavy","hidden":"show"},{"from":[12.3,-3.45,0.0],"to":[-2.3,18.45,0.0],"width":"heavy","hidden":"show"}],"points":[{"at":[0,0,0]},{"at":[10,15,4]},{"at":[10,0,0]},{"at":[0,15,0]}],"texts":[{"at":[10,0,2],"text":"4 m","dx":-34,"dy":2},{"at":[10,7.5,0],"text":"15 m","dx":-44,"dy":22},{"at":[5,15,0],"text":"10 m","dx":8,"dy":22},{"at":[14,21,5.6],"text":"L₁","italic":true,"dx":8,"dy":6},{"at":[-1.6,17.4,0],"text":"L₂","italic":true,"dx":-6,"dy":-14}]}
{{< /apfigure >}}

*Two pipes cross through a standard frame unit.*

Write down the vectors along the lines representing those pipes, find the cross product between them from which to create the unit vector $\mathbf{n},$ define a vector that spans two points on each line, and finally determine the minimum distance between the lines. (Take the origin to be at the lower corner of the first pipe.) Similarly, you may also develop the symmetric equations for each line and substitute directly into your formula.

## Key concepts

- In three dimensions, the direction of a line is described by a direction vector. The vector equation of a line with direction vector $\mathbf{v}=\langle a,b,c\rangle$ passing through point $P=(x_0,y_0,z_0)$ is $\mathbf{r}=\mathbf{r}_0+t\mathbf{v},$ where $\mathbf{r}_0=\langle x_0,y_0,z_0\rangle$ is the position vector of point $P.$ This equation can be rewritten to form the parametric equations of the line: $x=x_0+ta,$ $y=y_0+tb,$ and $z=z_0+tc.$ The line can also be described with the symmetric equations $\tfrac{x-x_0}{a}=\tfrac{y-y_0}{b}=\tfrac{z-z_0}{c}.$
- Let $L$ be a line in space passing through point $P$ with direction vector $\mathbf{v}.$ If $Q$ is any point not on $L,$ then the distance from $Q$ to $L$ is $d=\tfrac{\lVert\overrightarrow{PQ}\times\mathbf{v}\rVert}{\lVert\mathbf{v}\rVert}.$
- In three dimensions, two lines may be parallel but not equal, equal, intersecting, or skew.
- Given a point $P$ and vector $\mathbf{n},$ the set of all points $Q$ satisfying equation $\mathbf{n}\cdot\overrightarrow{PQ}=0$ forms a plane. Equation $\mathbf{n}\cdot\overrightarrow{PQ}=0$ is known as the *vector equation of a plane.*
- The scalar equation of a plane containing point $P=(x_0,y_0,z_0)$ with normal vector $\mathbf{n}=\langle a,b,c\rangle$ is $a(x-x_0)+b(y-y_0)+c(z-z_0)=0.$ This equation can be expressed as $ax+by+cz+d=0,$ where $d=-ax_0-by_0-cz_0.$ This form of the equation is sometimes called the *general form of the equation of a plane*.
- Suppose a plane with normal vector $\mathbf{n}$ passes through point $Q.$ The distance $D$ from the plane to point $P$ not in the plane is given by $D=\lVert\text{proj}_{\mathbf{n}}\overrightarrow{QP}\rVert=\left|\text{comp}_{\mathbf{n}}\overrightarrow{QP}\right|=\tfrac{\left|\overrightarrow{QP}\cdot\mathbf{n}\right|}{\lVert\mathbf{n}\rVert}.$
- The normal vectors of parallel planes are parallel. When two planes intersect, they form a line.
- The measure of the angle $\theta$ between two intersecting planes can be found using the equation: $\cos\theta=\tfrac{\lvert\mathbf{n}_1\cdot\mathbf{n}_2\rvert}{\lVert\mathbf{n}_1\rVert\lVert\mathbf{n}_2\rVert},$ where $\mathbf{n}_1$ and $\mathbf{n}_2$ are normal vectors to the planes.
- The distance $D$ from point $(x_0,y_0,z_0)$ to plane $ax+by+cz+d=0$ is given by $D=\tfrac{\lvert a(x_0-x_1)+b(y_0-y_1)+c(z_0-z_1)\rvert}{\sqrt{a^2+b^2+c^2}}=\tfrac{\lvert ax_0+by_0+cz_0+d\rvert}{\sqrt{a^2+b^2+c^2}}.$

## Key equations

| Name | Equation |
| :--- | :--- |
| **Vector Equation of a Line** | $\mathbf{r}=\mathbf{r}_0+t\mathbf{v}$ |
| **Symmetric Equations of a Line** | $\tfrac{x-x_0}{a}=\tfrac{y-y_0}{b}=\tfrac{z-z_0}{c}$ |
| **Vector Equation of a Plane** | $\mathbf{n}\cdot\overrightarrow{PQ}=0$ |
| **Scalar Equation of a Plane** | $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$ |
| **Distance between a Plane and a Point** | $d=\lVert\text{proj}_{\mathbf{n}}\overrightarrow{QP}\rVert=\left\lvert\text{comp}_{\mathbf{n}}\overrightarrow{QP}\right\rvert=\tfrac{\left\lvert\overrightarrow{QP}\cdot\mathbf{n}\right\rvert}{\lVert\mathbf{n}\rVert}$ |

*Source note:* the source labels the second row “Parametric Equations of a Line”; the equations it prints there are the symmetric equations.

## Key terms

- **direction vector** — a vector parallel to a line that is used to describe the direction, or orientation, of the line in space
- **general form of the equation of a plane** — an equation in the form $ax+by+cz+d=0,$ where $\mathbf{n}=\langle a,b,c\rangle$ is a normal vector of the plane, $P=(x_0,y_0,z_0)$ is a point on the plane, and $d=-ax_0-by_0-cz_0$
- **normal vector** — a vector perpendicular to a plane
- **parametric equations of a line** — the set of equations $x=x_0+ta,$ $y=y_0+tb,$ and $z=z_0+tc$ describing the line with direction vector $\mathbf{v}=\langle a,b,c\rangle$ passing through point $(x_0,y_0,z_0)$
- **scalar equation of a plane** — the equation $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$ used to describe a plane containing point $P=(x_0,y_0,z_0)$ with normal vector $\mathbf{n}=\langle a,b,c\rangle$ or its alternate form $ax+by+cz+d=0,$ where $d=-ax_0-by_0-cz_0$
- **skew lines** — two lines that are not parallel but do not intersect
- **symmetric equations of a line** — the equations $\tfrac{x-x_0}{a}=\tfrac{y-y_0}{b}=\tfrac{z-z_0}{c}$ describing the line with direction vector $\mathbf{v}=\langle a,b,c\rangle$ passing through point $(x_0,y_0,z_0)$
- **vector equation of a line** — the equation $\mathbf{r}=\mathbf{r}_0+t\mathbf{v}$ used to describe a line with direction vector $\mathbf{v}=\langle a,b,c\rangle$ passing through point $P=(x_0,y_0,z_0),$ where $\mathbf{r}_0=\langle x_0,y_0,z_0\rangle$ is the position vector of point $P$
- **vector equation of a plane** — the equation $\mathbf{n}\cdot\overrightarrow{PQ}=0,$ where $P$ is a given point in the plane, $Q$ is any point in the plane, and $\mathbf{n}$ is a normal vector of the plane

## Practice

### Write the vector, parametric, and symmetric equations of a line through a given point in a given direction, and a line through two given points

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Points $P(-3,5,9)$ and $Q(4,-7,2)$ are given. Let $L$ be the line passing through points $P$ and $Q.$ Find the vector equation of line $L.$ Use $P$ as the point at $t=0$ and $\overrightarrow{PQ}$ as the direction vector. Enter $\mathbf{r}(t)$ as one vector $\langle x(t),y(t),z(t)\rangle.$"
  answer="\langle -3+7t,5-12t,9-7t\rangle"
  answerDisplay="$\mathbf{r}=\langle -3,5,9\rangle+t\langle 7,-12,-7\rangle=\langle -3+7t,5-12t,9-7t\rangle$"
  hint="Write $\mathbf{r}=\mathbf{r}_0+t\mathbf{v},$ then combine the right side into one vector, component by component."
>}}

{{< fillin
  question="Points $P(-3,5,9)$ and $Q(4,-7,2)$ are given. Let $L$ be the line passing through points $P$ and $Q.$ Find symmetric equations of line $L.$ Enter symmetric equations of the line."
  answer="\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7}"
  answerDisplay="$\tfrac{x+3}{7}=\tfrac{y-5}{-12}=\tfrac{z-9}{-7}$"
  hint="Solve each component equation for the parameter $t,$ then set the three results equal."
>}}

{{< fillin
  question="Points $P(-1,0,5)$ and $Q(4,0,3)$ are given. Let $L$ be the line passing through points $P$ and $Q.$ Find parametric equations of line $L.$ Use $P$ as the point at $t=0$ and $\overrightarrow{PQ}$ as the direction vector. Enter the three equations, separated by commas."
  answer="x=-1+5t,y=0,z=5-2t"
  answerMode="unordered"
  answerDisplay="$x=-1+5t,$ $y=0,$ $z=5-2t$"
  hint="Subtract the coordinates of $P$ from those of $Q$ to get the numbers that multiply $t.$ Each coordinate gets its own equation, even one that does not change."
>}}

{{< fillin
  question="Points $P(-1,0,5)$ and $Q(4,0,3)$ are given. Let $L$ be the line passing through points $P$ and $Q.$ Find symmetric equations of line $L.$ Enter symmetric equations of the line."
  answer="\frac{x+1}{5}=\frac{z-5}{-2},y=0"
  answerDisplay="$\tfrac{x+1}{5}=\tfrac{z-5}{-2},$ $y=0$"
  hint="A coordinate whose direction number is zero cannot be solved for $t.$ Give it its own equation, separated from the rest by a comma."
>}}

{{< fillin
  question="Point $P(1,-2,3)$ and vector $\mathbf{v}=\langle 1,2,3\rangle$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find parametric equations of line $L.$ Use $P$ as the point at $t=0$ and $\mathbf{v}$ as the direction vector. Enter the three equations, separated by commas."
  answer="x=1+t,y=-2+2t,z=3+3t"
  answerMode="unordered"
  answerDisplay="$x=1+t,$ $y=-2+2t,$ $z=3+3t$"
  hint="Match the coordinates of $P$ with $x_0,$ $y_0,$ $z_0$ and the components of $\mathbf{v}$ with $a,$ $b,$ $c.$"
>}}

{{< fillin
  question="Point $P(1,-2,3)$ and vector $\mathbf{v}=\langle 1,2,3\rangle$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find symmetric equations of line $L.$ Enter symmetric equations of the line."
  answer="\frac{x-1}{1}=\frac{y+2}{2}=\frac{z-3}{3}"
  answerDisplay="$\tfrac{x-1}{1}=\tfrac{y+2}{2}=\tfrac{z-3}{3}$"
  hint="The components of the direction vector are the denominators. Watch the sign of each coordinate of the point."
>}}

{{< multiplechoice
  question="Point $P(1,-2,3)$ and vector $\mathbf{v}=\langle 1,2,3\rangle$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find the intersection of the line with the $xy$-plane."
  answer="$(0,-4,0)$"
  hint="Every point of the $xy$-plane has the same $z$-coordinate. Ask whether the line has a point with that $z$-coordinate."
>}}
$(1,-2,0)$
$(2,0,0)$
$(0,-4,0)$
the line does not meet the plane
{{< /multiplechoice >}}

{{< fillin
  question="Point $P(3,1,5)$ and vector $\mathbf{v}=\overrightarrow{QR},$ where $Q(2,2,3)$ and $R(3,2,3),$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find parametric equations of line $L.$ Use $P$ as the point at $t=0$ and $\mathbf{v}$ as the direction vector. Enter the three equations, separated by commas."
  answer="x=3+t,y=1,z=5"
  answerMode="unordered"
  answerDisplay="$x=3+t,$ $y=1,$ $z=5$"
  hint="Find the components of $\overrightarrow{QR}$ first. The points $Q$ and $R$ give only the direction."
>}}

{{< fillin
  question="Point $P(3,1,5)$ and vector $\mathbf{v}=\overrightarrow{QR},$ where $Q(2,2,3)$ and $R(3,2,3),$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find symmetric equations of line $L.$ Enter symmetric equations of the line."
  answer="y=1,z=5"
  answerDisplay="$y=1,$ $z=5$"
  hint="Look at which coordinates change along the line and which do not. An equation that holds the parameter is not needed. Separate equations with commas."
>}}

{{< multiplechoice
  question="Point $P(3,1,5)$ and vector $\mathbf{v}=\overrightarrow{QR},$ where $Q(2,2,3)$ and $R(3,2,3),$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{v}.$ Find the intersection of the line with the $xy$-plane."
  answer="the line does not meet the plane"
  hint="Every point of the $xy$-plane has the same $z$-coordinate. Ask whether the line has a point with that $z$-coordinate."
>}}
$(0,1,5)$
$(2,2,0)$
$(3,1,0)$
the line does not meet the plane
{{< /multiplechoice >}}

{{< fillin
  question="Line $L$ is given by $x=1+t,y=3+t,z=5+4t,$ $t\in\mathbb{R}.$ Find point $P$ that belongs to the line. Enter the point of the line at $t=0.$"
  answer="(1,3,5)"
  answerForm="decimal"
  answerDisplay="$P(1,3,5)$"
  hint="Substitute the stated value of the parameter into each equation."
>}}

{{< fillin
  question="Line $L$ is given by $x=1+t,y=3+t,z=5+4t,$ $t\in\mathbb{R}.$ Find direction vector $\mathbf{v}$ of the line. Express $\mathbf{v}$ in component form. Enter the direction vector whose components are the coefficients of $t.$"
  answer="\langle 1,1,4\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{v}=\langle 1,1,4\rangle$"
  hint="Compare each equation with $x=x_0+ta,$ $y=y_0+tb,$ and $z=z_0+tc.$"
>}}

{{< fillin
  question="Find the point of intersection of the lines of equations $x=-2y=3z$ and $x=-5-t,y=-1+t,z=t-11,$ $t\in\mathbb{R}.$ Enter the point as an ordered triple $(x,y,z).$"
  answer="(-12,6,-4)"
  answerForm="decimal"
  answerDisplay="$(-12,6,-4)$"
  hint="Substitute the parametric equations of the second line into the equations of the first and solve for $t.$"
>}}

{{< multiplechoice
  question="Lines $L_1$ and $L_2$ are given: $L_1:x=y-1=-z$ and $L_2:x-2=-y=\tfrac{z}{2}.$ Determine whether the lines are equal, parallel but not equal, skew, or intersecting."
  answer="skew"
  hint="Read a direction vector and a point from each set of equations. Compare the directions first, then test for a common point."
>}}
equal
parallel but not equal
skew
intersecting
{{< /multiplechoice >}}

{{< multiplechoice
  question="Lines $L_1$ and $L_2$ are given: $L_1:x=-1+2t,y=1+3t,z=7t,$ $t\in\mathbb{R}$ and $L_2:x-1=\tfrac{2}{3}(y-4)=\tfrac{2}{7}z-2.$ Determine whether the lines are equal, parallel but not equal, skew, or intersecting."
  answer="equal"
  hint="Read a direction vector and a point from each set of equations. Compare the directions first, then test for a common point."
>}}
equal
parallel but not equal
skew
intersecting
{{< /multiplechoice >}}

{{< fillin
  question="Consider line $L$ of symmetric equations $x-2=-y=\tfrac{z}{2}$ and point $A(1,1,1).$ Find parametric equations for a line parallel to $L$ that passes through point $A.$ Use $A$ as the point at $t=0$ and the direction vector of $L$ whose $x$-component is $1.$ Enter the three equations, separated by commas."
  answer="x=1+t,y=1-t,z=1+2t"
  answerMode="unordered"
  answerDisplay="$x=1+t,$ $y=1-t,$ $z=1+2t$"
  hint="Parallel lines share a direction vector. Read it from the symmetric equations, taking care with the minus sign."
>}}

{{< fillin
  question="Find parametric equations of the line passing through point $P(-2,1,3)$ that is perpendicular to the plane of equation $2x-3y+z=7.$ Use $P$ as the point at $t=0$ and the normal vector whose components are the plane’s coefficients as the direction vector. Enter the three equations, separated by commas."
  answer="x=-2+2t,y=1-3t,z=3+t"
  answerMode="unordered"
  answerDisplay="$x=-2+2t,$ $y=1-3t,$ $z=3+t$"
  hint="A line perpendicular to a plane is parallel to the plane’s normal vector."
>}}

{{< fillin
  question="Consider the planes of equations $x+y+z=1$ and $x+z=0.$ Find symmetric equations of the line passing through point $P(1,4,6)$ that is parallel to the line of intersection of the planes. Enter symmetric equations of the line."
  answer="\frac{x-1}{1}=\frac{z-6}{-1},y=4"
  answerDisplay="$\tfrac{x-1}{1}=\tfrac{z-6}{-1},$ $y=4$"
  hint="The line of intersection lies in both planes, so its direction is orthogonal to both normal vectors. Separate equations with commas."
>}}

### Find the distance from a point to a given line

{{< fillin
  question="Line $L$ is given by $x=1+t,y=3+t,z=5+4t,$ $t\in\mathbb{R}.$ Find the distance from the origin to line $L.$ Enter the exact value."
  answer="\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{3}$"
  hint="Take a point on the line and the line’s direction vector, and use the cross product formula for the distance from a point to a line."
>}}

{{< fillin
  question="Find the distance between point $A(-3,1,1)$ and the line of symmetric equations $x=-y=-z.$ Enter the exact value."
  answer="\frac{2\sqrt{2}}{\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$\tfrac{2\sqrt{2}}{\sqrt{3}}$"
  hint="Set all three expressions equal to zero to find an easy point on the line."
>}}

{{< fillin
  question="Lines $L_1$ and $L_2$ are given: $L_1:x=1+t,y=t,z=2+t,$ $t\in\mathbb{R},$ and $L_2:x-3=y-1=z-3.$ Verify whether lines $L_1$ and $L_2$ are parallel. If the lines $L_1$ and $L_2$ are parallel, then find the distance between them. Enter the exact value of the distance."
  answer="\frac{\sqrt{2}}{\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$\tfrac{\sqrt{2}}{\sqrt{3}}$"
  hint="Parallel lines are the same distance apart everywhere, so choose any point of one line and find its distance from the other."
>}}

### Write the vector and scalar equations of a plane through a given point with a given normal

{{< fillin
  question="Point $P(1,2,3)$ and vector $\mathbf{n}=\langle 1,2,3\rangle$ are given. Find the general form of the equation of the plane that passes through $P$ and has normal vector $\mathbf{n}.$ Enter the equation in the general form $ax+by+cz+d=0.$"
  answer="x+2y+3z-14=0"
  answerForm="expanded distributed no-like-terms"
  answerDisplay="$x+2y+3z-14=0$"
  hint="Write the scalar equation with the coordinates of $P$ and the components of $\mathbf{n},$ then multiply out and collect the constants."
>}}

{{< fillin
  question="The equation of a plane is given: $4x+5y+10z-20=0.$ Find normal vector $\mathbf{n}$ to the plane. Express $\mathbf{n}$ using standard unit vectors. Enter the normal vector whose components are the coefficients of $x,$ $y,$ and $z.$"
  answer="4i+5j+10k"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\mathbf{n}=4\mathbf{i}+5\mathbf{j}+10\mathbf{k}$"
  hint="Compare the equation with the general form $ax+by+cz+d=0.$"
>}}

{{< fillin
  question="The equation of a plane is given: $4x+5y+10z-20=0.$ Find the intersections of the plane with the coordinate axes. Enter the point(s) where the plane meets the coordinate axes."
  answer="(5,0,0),(0,4,0),(0,0,2)"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$(5,0,0),$ $(0,4,0),$ and $(0,0,2)$"
  hint="On each axis two of the three coordinates are zero. Separate points with commas if there is more than one."
>}}

{{< fillin
  question="The equation of a plane is given: $3x-2y+4z=0.$ Find normal vector $\mathbf{n}$ to the plane. Express $\mathbf{n}$ using standard unit vectors. Enter the normal vector whose components are the coefficients of $x,$ $y,$ and $z.$"
  answer="3i-2j+4k"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\mathbf{n}=3\mathbf{i}-2\mathbf{j}+4\mathbf{k}$"
  hint="Compare the equation with the general form $ax+by+cz+d=0.$"
>}}

{{< fillin
  question="The equation of a plane is given: $3x-2y+4z=0.$ Find the intersections of the plane with the coordinate axes. Enter the point(s) where the plane meets the coordinate axes."
  answer="(0,0,0)"
  answerForm="decimal"
  answerDisplay="$(0,0,0)$"
  hint="On each axis two of the three coordinates are zero. Separate points with commas if there is more than one."
>}}

{{< fillin
  question="Given point $P(1,2,3)$ and vector $\mathbf{n}=\mathbf{i}+\mathbf{j},$ find point $Q$ on the $x$-axis such that $\overrightarrow{PQ}$ and $\mathbf{n}$ are orthogonal. Enter the point as an ordered triple $(x,y,z).$"
  answer="(3,0,0)"
  answerForm="decimal"
  answerDisplay="$(3,0,0)$"
  hint="Write $Q$ with one unknown coordinate, then set the dot product of $\overrightarrow{PQ}$ and $\mathbf{n}$ equal to zero."
>}}

{{< fillin
  question="Points $P(1,1,1),$ $Q(2,4,3),$ and $R(-1,-2,-1)$ are given. Find the general equation of the plane passing through $P,$ $Q,$ and $R.$ Enter the equation in the general form $ax+by+cz+d=0.$"
  answer="-2y+3z-1=0"
  answerForm="expanded distributed no-like-terms"
  answerDisplay="$-2y+3z-1=0$"
  hint="Two vectors joining the given points lie in the plane. Their cross product is a normal vector."
>}}

{{< fillin
  question="Points $P(1,1,1),$ $Q(2,4,3),$ and $R(-1,-2,-1)$ are given. Find parametric equations of the line passing through the origin that is perpendicular to the plane passing through $P,$ $Q,$ and $R.$ Use $\overrightarrow{PQ}\times\overrightarrow{PR}$ as the direction vector and the origin at $t=0.$ Enter the three equations, separated by commas."
  answer="x=0,y=-2t,z=3t"
  answerMode="unordered"
  answerDisplay="$x=0,$ $y=-2t,$ $z=3t$"
  hint="Compute the cross product in the order stated; the other order changes every sign. Each coordinate gets its own equation."
>}}

{{< fillin
  question="Find the scalar equation of the plane that passes through point $P(-1,2,1)$ and is perpendicular to the line of intersection of planes $x+y-z-2=0$ and $2x-y+3z-1=0.$ Enter an equation of the plane."
  answer="2x-5y-3z+15=0"
  answerDisplay="$2x-5y-3z+15=0$"
  hint="The direction of the line of intersection is a normal vector of the plane you want. It is orthogonal to the normals of both given planes."
>}}

{{< multiplechoice
  question="Determine whether the line of parametric equations $x=1+2t,y=-2t,z=2+t,$ $t\in\mathbb{R}$ intersects the plane with equation $3x+4y+6z-7=0.$ If it does intersect, find the point of intersection."
  answer="intersects"
  hint="Substitute the parametric equations into the equation of the plane and see whether some value of $t$ satisfies it."
>}}
intersects
does not intersect
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The line of parametric equations $x=1+2t,y=-2t,z=2+t,$ $t\in\mathbb{R}$ intersects the plane with equation $3x+4y+6z-7=0.$ Find the point of intersection. Enter the point as an ordered triple $(x,y,z).$"
  answer="(-3,4,0)"
  answerForm="decimal"
  answerDisplay="$P(-3,4,0)$"
  hint="Solve for $t,$ then use that value in all three parametric equations."
>}}
{{< /followup >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The ground with the x-axis pointing toward the viewer and the y-axis pointing right, the girl at the origin and the boy on the y-axis, just past the 3 ft segment. The curved path of the ball starts above the girl and comes down to a point on the ground 5 ft from the girl along a dashed segment. A second dashed segment, 3 ft long and at a right angle to the y-axis, runs from that point to the y-axis.","unit":80,"projection":{"x":[255,0.32],"y":[0,1],"z":[90,1]},"axes":{"x":{"from":0,"to":3.7},"y":{"from":0,"to":4.9},"z":{"from":0,"to":0.0001,"arrows":false,"label":false}},"curves":[{"x":"3t","y":"4t","z":"1.02+1.85t-2.87t^2","from":0.04,"to":1}],"segments":[{"from":[0,0,0],"to":[3,4,0],"dashed":true},{"from":[3,4,0],"to":[0,4,0],"dashed":true}],"angles":[{"at":[0,4,0],"from":[0,-1,0],"to":[1,0,0],"r":0.2,"rightAngle":true}],"points":[{"at":[0,0,0]},{"at":[0,4.15,0]},{"at":[0.12,0.16,1.0894]}],"texts":[{"at":[0,0,0],"text":"girl","dx":-10,"dy":-6,"anchor":"end"},{"at":[0,4.15,0],"text":"boy","dx":-6,"dy":-12},{"at":[0.12,0.16,1.0894],"text":"ball","dx":-8,"dy":-8,"anchor":"end"},{"at":[1.5,2,0],"text":"5 ft","dx":-20,"dy":22},{"at":[1.5,4,0],"text":"3 ft","dx":10,"dy":10}]}
{{< /apfigure >}}

{{< fillin
  question="Two children are playing with a ball. The girl throws the ball to the boy. The ball travels in the air, curves $3$ ft to the right, and falls $5$ ft away from the girl (see the figure above, with the girl at the origin and the $z$-axis pointing straight up). If the plane that contains the trajectory of the ball is perpendicular to the ground, find its equation. Enter an equation of the plane."
  answer="4x-3y=0"
  answerDisplay="$4x-3y=0$"
  hint="Find the coordinates of the point where the ball lands from the right triangle on the ground. The plane contains that point, the origin, and every point straight above them."
>}}

{{< fillin
  question="Consider $\mathbf{r}(t)=\langle\sin t,\cos t,2t\rangle$ the position vector of a particle at time $t\in[0,3],$ where the components of $\mathbf{r}$ are expressed in centimeters and time is measured in seconds. Let $\overrightarrow{OP}$ be the position vector of the particle after $1$ sec. Determine the velocity vector $\mathbf{v}(1)$ of the particle after $1$ sec. Enter exact components."
  answer="\langle\cos 1,-\sin 1,2\rangle"
  answerDisplay="$\mathbf{v}(1)=\langle\cos 1,-\sin 1,2\rangle$"
  hint="Velocity is the rate of change of position. Differentiate each component with respect to $t,$ then use the given time."
>}}

{{< fillin
  question="Consider $\mathbf{r}(t)=\langle\sin t,\cos t,2t\rangle$ the position vector of a particle at time $t\in[0,3],$ where the components of $\mathbf{r}$ are expressed in centimeters and time is measured in seconds. Let $\overrightarrow{OP}$ be the position vector of the particle after $1$ sec. Find the scalar equation of the plane that is perpendicular to $\mathbf{v}(1),$ the velocity vector after $1$ sec, and passes through point $P.$ This plane is called the *normal plane* to the path of the particle at point $P.$ Enter an equation of the plane, with exact coefficients."
  answer="(\cos 1)(x-\sin 1)-(\sin 1)(y-\cos 1)+2(z-2)=0"
  answerDisplay="$(\cos 1)(x-\sin 1)-(\sin 1)(y-\cos 1)+2(z-2)=0$"
  hint="The velocity vector serves as the normal vector. The coordinates of $P$ come from the position vector at the same time."
>}}

### Find the distance from a point to a given plane

{{< fillin
  question="Find the distance from point $P(1,5,-4)$ to the plane of equation $3x-y+2z-6=0.$ Enter the exact value."
  answer="\frac{16}{\sqrt{14}}"
  answerForm="exact"
  answerDisplay="$\tfrac{16}{\sqrt{14}}$"
  hint="Use the theorem Distance from a Point to a Plane, with $a,$ $b,$ $c,$ and $k$ read from the equation."
>}}

{{< fillin
  question="Show that the lines of equations $x=t,y=1+t,z=2+t,$ $t\in\mathbb{R},$ and $\tfrac{x}{2}=\tfrac{y-1}{3}=z-3$ are skew, and find the distance between them. Enter the exact value of the distance."
  answer="\frac{1}{\sqrt{6}}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{\sqrt{6}}$"
  hint="Find the plane that contains the first line and is parallel to the second. The distance you want is the distance from any point of the second line to that plane."
>}}

{{< fillin
  question="Consider point $C(-3,2,4)$ and the plane of equation $2x+4y-3z=8.$ Find the radius of the sphere with center $C$ tangent to the given plane. Enter the exact value."
  answer="\frac{18}{\sqrt{29}}"
  answerForm="exact"
  answerDisplay="$\tfrac{18}{\sqrt{29}}$"
  hint="A radius drawn to the point of tangency is perpendicular to the tangent plane."
>}}

{{< fillin
  question="Consider point $C(-3,2,4)$ and the plane of equation $2x+4y-3z=8.$ The sphere with center $C$ is tangent to the given plane. Find point $P$ of tangency. Enter the exact coordinates as an ordered triple $(x,y,z).$"
  answer="(-\frac{51}{29},\frac{130}{29},\frac{62}{29})"
  answerForm="decimal-or-fraction"
  answerDisplay="$P\left(-\tfrac{51}{29},\tfrac{130}{29},\tfrac{62}{29}\right)$"
  hint="Write parametric equations of the line through $C$ along the plane’s normal vector, and find where that line meets the plane."
>}}

### Find the angle between two planes

{{< multiplechoice
  question="The equations of two planes are given: $x+y+z=0,$ $2x-y+z-7=0.$ Determine whether the planes are parallel, orthogonal, or neither."
  answer="neither"
  hint="Compare the normal vectors: check whether one is a multiple of the other, and check their dot product."
>}}
parallel
orthogonal
neither
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The planes $x+y+z=0$ and $2x-y+z-7=0$ are neither parallel nor orthogonal. Find the measure of the angle between the planes. Enter the angle in degrees, rounded to the nearest integer."
  answer="62"
  answerForm="decimal"
  answerDisplay="$62^\circ$"
  hint="Find the cosine of the angle from the two normal vectors, then use the inverse cosine in degree mode."
>}}
{{< /followup >}}

{{< multiplechoice
  question="The equations of two planes are given: $x-5y-z=1,$ $5x-25y-5z=-3.$ Determine whether the planes are parallel, orthogonal, or neither."
  answer="parallel"
  hint="Compare the normal vectors: check whether one is a multiple of the other, and check their dot product."
>}}
parallel
orthogonal
neither
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.5: Equations of Lines and Planes in Space](https://openstax.org/books/calculus-volume-3/pages/2-5-equations-of-lines-and-planes-in-space) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Every source figure is redrawn in one color as an apfigure spec, and cross-references to numbered equations, figures, and theorems are reworded to point to them in place, with a link to The Cross Product for the theorem on the area of a parallelogram. The figure for the distance from the point $(1,1,3)$ to a line is drawn from the example’s equations, because the source draws the line in the wrong place. In the figures of the two intersecting lines, of the two parallel lines, and of the distance from a point to a plane, the tick at $1$ on the $x$-axis carries no number, and in the last of these neither do the ticks at $-1$ and $-2$ on the $y$-axis. The figure that classifies two lines is set as a table. The photograph of industrial pipes that opens the Student Project is omitted. The formula that recalls the distance from a point to a plane regains the absolute value bars its theorem has, and the second row of the key equations is relabeled as symmetric equations. In the paragraph on line segments, “direction vector equation” is corrected to “direction vector”; in the example on the intersection of two planes, “the one of the variables” is corrected to “one of the variables”; and a stray comma is dropped in the glossary entry for the vector equation of a line. In the example on classifying lines, the condition $s\ne0$ is dropped from part c, with a note in place, and its solution also says why the two lines are not equal. The example on a plane through three points asks for the scalar equation and the general form, where the source says “standard and general forms,” and the caption on the angle between two planes gains a sentence on which angle is marked. Each checkpoint is an interactive component, and the first is asked as two items, the parametric equations and then the symmetric equations; the hint of the line-segment checkpoint names the equations it refers to. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. A line, a direction vector, and a normal vector can each be written in many ways, so instructions are added that fix the point at $t=0,$ the direction vector, the parameter, or the normal vector to use; instructions are also added on how to enter a vector, an equation, a point, and an exact value. For the two exercises on a line through two points, one asks the vector equation and the other the parametric equations, each with the symmetric equations; their line segments are not asked. The intersection of a line with the $xy$-plane is asked as a multiple choice, with one choice for a line that has no such point. For the exercise on the plane through $P(1,2,3)$ with a given normal vector, only the general form is asked, and the exercise on the plane through the origin with a given normal vector is not asked, because another exercise prints its answer. Also not asked are the lines skew to a given line or intersecting it, whose printed answers are examples, the vector equation of the plane through three points, the proof that two planes intersect, whether two lines are parallel (the exercise asks the distance between them), the proof that two lines are skew, the sketches of planes, and the plot of the particle’s path. The exercise on the distance between two skew lines stands with the distances to a plane, and the one on a line perpendicular to the plane through three points stands beside that plane’s equation. In the figure of the two children, the children and the ball are drawn as labeled dots and the axes are labeled $x$ and $y,$ and the exercise says that the girl is at the origin and that the $z$-axis points straight up.</small>
