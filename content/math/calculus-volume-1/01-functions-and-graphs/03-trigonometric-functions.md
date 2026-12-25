---
title: Trigonometric Functions
description: Radian measure, the six trigonometric functions, the basic identities, and the graphs and periods of the trigonometric functions.
source_section: "1.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Convert angle measures between degrees and radians.
- Recognize the triangular and circular definitions of the basic trigonometric functions.
- Write the basic trigonometric identities.
- Identify the graphs and periods of the trigonometric functions.
- Describe the shift of a sine or cosine graph from the equation of the function.
{{< /callout >}}

Trigonometric functions are used to model many phenomena, including sound waves, vibrations of strings, alternating electrical current, and the motion of pendulums. In fact, almost any repetitive, or cyclical, motion can be modeled by some combination of trigonometric functions. In this section, we define the six basic trigonometric functions and look at some of the main identities involving these functions.

## Radian Measure

To use trigonometric functions, we first must understand how to measure the angles. Although we can use both radians and degrees, **radians** are a more natural measurement because they are related directly to the unit circle, a circle with radius 1. The radian measure of an angle is defined as follows. Given an angle $\theta,$ let $s$ be the length of the corresponding arc on the unit circle (see the figure below). We say the angle corresponding to the arc of length 1 has radian measure 1.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A circle of radius 1 with its center marked. Two radii of length 1 run from the center, one horizontally to the right and one up and to the right at about 70 degrees. A curved arrow inside the circle sweeps counterclockwise from the horizontal radius to the slanted one and is labeled θ = s rad, and the arc of the circle between the two radii is labeled s.","unit":110,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":0.22,"from":0,"to":70}],"segments":[{"from":[0,0],"to":[1,0]},{"from":[0,0],"to":[0.342,0.94]},{"from":[0.094,0.2009],"to":[0.0752,0.2067],"arrow":true}],"points":[{"at":[0,0]}],"texts":[{"at":[0.13,0.58],"text":"1","anchor":"end"},{"at":[0.17,0.26],"text":"\\mathit{θ} = \\mathit{s} rad"},{"at":[0.9,0.68],"text":"s","italic":true}]}
{{< /apfigure >}}

*The radian measure of an angle $\theta$ is the arc length $s$ of the associated arc on the unit circle.*

Since an angle of $360^\circ$ corresponds to the circumference of a circle, or an arc of length $2\pi,$ we conclude that an angle with a degree measure of $360^\circ$ has a radian measure of $2\pi.$ Similarly, we see that $180^\circ$ is equivalent to $\pi$ radians. The table below shows the relationship between common degree and radian values.

| Degrees | Radians | Degrees | Radians |
| :--- | :--- | :--- | :--- |
| $0$ | $0$ | $120$ | $2\pi/3$ |
| $30$ | $\pi/6$ | $135$ | $3\pi/4$ |
| $45$ | $\pi/4$ | $150$ | $5\pi/6$ |
| $60$ | $\pi/3$ | $180$ | $\pi$ |
| $90$ | $\pi/2$ | | |

*Common Angles Expressed in Degrees and Radians*

### Example: Converting between Radians and Degrees

a. Express $225^\circ$ using radians.

b. Express $5\pi/3$ rad using degrees.

**Solution**

Use the fact that $180^\circ$ is equivalent to $\pi$ radians as a conversion factor: $1=\tfrac{\pi\text{ rad}}{180^\circ}=\tfrac{180^\circ}{\pi\text{ rad}}.$

a. $225^\circ=225^\circ\cdot\tfrac{\pi}{180^\circ}=\tfrac{5\pi}{4}$ rad

b. $\tfrac{5\pi}{3}$ rad $=\tfrac{5\pi}{3}\cdot\tfrac{180^\circ}{\pi}=300^\circ$

{{< fillin
  question="Express $210^\circ$ using radians."
  answer="\frac{7\pi}{6}"
  answerForm="radians single-term"
  answerDisplay="$\tfrac{7\pi}{6}$"
  hint="$\pi$ radians is equal to $180^\circ.$ Multiply by the conversion factor that cancels the degrees."
>}}

{{< fillin
  question="Express $11\pi/6$ rad using degrees."
  answer="330^\circ"
  answerForm="degrees"
  answerDisplay="$330^\circ$"
  hint="$\pi$ radians is equal to $180^\circ.$ Multiply by the conversion factor that cancels the radians."
>}}

## The Six Basic Trigonometric Functions

Trigonometric functions allow us to use angle measures, in radians or degrees, to find the coordinates of a point on any circle—not only on a unit circle—or to find an angle given a point on a circle. They also define the relationship among the sides and angles of a triangle.

To define the trigonometric functions, first consider the unit circle centered at the origin and a point $P=(x,y)$ on the unit circle. Let $\theta$ be an angle with an initial side that lies along the positive $x$-axis and with a terminal side that is the line segment $OP.$ An angle in this position is said to be in *standard position* (see the figure below). We can then define the values of the six trigonometric functions for $\theta$ in terms of the coordinates $x$ and $y.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin, labeled 0, on x- and y-axes. A radius of length 1 runs from the origin to the point P = (x, y) on the circle in the first quadrant, a second radius runs along the positive x-axis, and a dashed vertical segment drops from P to the x-axis. A curved arrow near the origin sweeps counterclockwise from the positive x-axis to the radius OP and is labeled θ.","xMin":-1.3,"xMax":1.4,"yMin":-1.3,"yMax":1.35,"unit":85,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":0.2,"from":0,"to":72}],"segments":[{"from":[0,0],"to":[0.309,0.951]},{"from":[0,0],"to":[1,0]},{"from":[0.309,0.951],"to":[0.309,0],"dashed":true},{"from":[0.0808,0.184],"to":[0.0618,0.1902],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[0.309,0.951],"label":"\\mathit{P} = (\\mathit{x}, \\mathit{y})"}],"texts":[{"at":[0.05,0.66],"text":"1"},{"at":[0.19,0.26],"text":"θ","italic":true},{"at":[-0.12,-0.13],"text":"0"}]}
{{< /apfigure >}}

*The angle $\theta$ is in standard position. The values of the trigonometric functions for $\theta$ are defined in terms of the coordinates $x$ and $y.$*

{{< callout type="info" >}}
**Definition.** Let $P=(x,y)$ be a point on the unit circle centered at the origin $O.$ Let $\theta$ be an angle with an initial side along the positive $x$-axis and a terminal side given by the line segment $OP.$ The **trigonometric functions** are then defined as

$$\begin{array}{ll}\sin\theta=y\qquad & \csc\theta=\tfrac{1}{y}\\[4pt] \cos\theta=x\qquad & \sec\theta=\tfrac{1}{x}\\[4pt] \tan\theta=\tfrac{y}{x}\qquad & \cot\theta=\tfrac{x}{y}\end{array}$$

If $x=0,$ $\sec\theta$ and $\tan\theta$ are undefined. If $y=0,$ then $\cot\theta$ and $\csc\theta$ are undefined.
{{< /callout >}}

We can see that for a point $P=(x,y)$ on a circle of radius $r$ with a corresponding angle $\theta,$ the coordinates $x$ and $y$ satisfy

$$\begin{array}{c}\cos\theta=\tfrac{x}{r}\\[4pt] x=r\cos\theta\end{array}\qquad\begin{array}{c}\sin\theta=\tfrac{y}{r}\\[4pt] y=r\sin\theta.\end{array}$$

The values of the other trigonometric functions can be expressed in terms of $x,$ $y,$ and $r$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two circles centered at the origin on x- and y-axes, an inner circle of radius 1 and an outer circle of radius r. A segment from the origin at an angle θ above the positive x-axis meets the inner circle and continues to the point P = (x, y) = (r cos θ, r sin θ) on the outer circle. From each of those two points a vertical segment drops to the x-axis, making a small right triangle inside the inner circle and a large right triangle inside the outer one, each with a right-angle mark at its foot. The x-axis is marked 1 where the inner circle crosses it, x at the foot of the large triangle, and r where the outer circle crosses it; a dashed horizontal segment runs from P to the y-axis, which is marked y.","xMin":-2.4,"xMax":2.6,"yMin":-2.4,"yMax":2.45,"unit":52,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":2}],"segments":[{"from":[0,0],"to":[1.414,1.414]},{"from":[0.707,0.707],"to":[0.707,0]},{"from":[1.414,1.414],"to":[1.414,0]},{"from":[0,0],"to":[1.414,0]},{"from":[1.414,1.414],"to":[0,1.414],"dashed":true}],"polylines":[{"through":[[0.587,0],[0.587,0.12],[0.707,0.12]]},{"through":[[1.294,0],[1.294,0.12],[1.414,0.12]]}],"points":[{"at":[0,0]},{"at":[1.414,1.414],"label":"\\mathit{P} = (\\mathit{x}, \\mathit{y}) = (\\mathit{r} cos \\mathit{θ}, \\mathit{r} sin \\mathit{θ})","labelSide":"ne"}],"texts":[{"at":[0.3,0.07],"text":"θ","italic":true},{"at":[0.76,-0.32],"text":"1"},{"at":[2.07,-0.32],"text":"r","italic":true}],"xMarks":[{"at":1},{"at":1.414,"label":"x"},{"at":2}],"yMarks":[{"at":1.414,"label":"y"}]}
{{< /apfigure >}}

*For a point $P=(x,y)$ on a circle of radius $r,$ the coordinates $x$ and $y$ satisfy $x=r\cos\theta$ and $y=r\sin\theta.$*

The table below shows the values of sine and cosine at the major angles in the first quadrant. From this table, we can determine the values of sine and cosine at the corresponding angles in the other quadrants. The values of the other trigonometric functions are calculated easily from the values of $\sin\theta$ and $\cos\theta.$

| $\theta$ | $\sin\theta$ | $\cos\theta$ |
| :--- | :--- | :--- |
| $0$ | $0$ | $1$ |
| $\tfrac{\pi}{6}$ | $\tfrac{1}{2}$ | $\tfrac{\sqrt{3}}{2}$ |
| $\tfrac{\pi}{4}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{\sqrt{2}}{2}$ |
| $\tfrac{\pi}{3}$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{1}{2}$ |
| $\tfrac{\pi}{2}$ | $1$ | $0$ |

*Values of $\sin\theta$ and $\cos\theta$ at Major Angles $\theta$ in the First Quadrant*

### Example: Evaluating Trigonometric Functions

Evaluate each of the following expressions.

a. $\sin\left(\tfrac{2\pi}{3}\right)$

b. $\cos\left(-\tfrac{5\pi}{6}\right)$

c. $\tan\left(\tfrac{15\pi}{4}\right)$

**Solution**

a. On the unit circle, the angle $\theta=\tfrac{2\pi}{3}$ corresponds to the point $\left(-\tfrac{1}{2},\tfrac{\sqrt{3}}{2}\right).$ Therefore, $\sin\left(\tfrac{2\pi}{3}\right)=y=\tfrac{\sqrt{3}}{2}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin on x- and y-axes. A radius of length 1 runs from the origin up and to the left to the point (−1/2, √3/2) on the circle, a vertical segment drops from that point to the x-axis, and a second radius runs along the positive x-axis. A curved arrow near the origin sweeps counterclockwise from the positive x-axis to the slanted radius and is labeled θ = 2π/3.","xMin":-1.3,"xMax":1.4,"yMin":-1.3,"yMax":1.35,"unit":85,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":0.25,"from":0,"to":120}],"segments":[{"from":[0,0],"to":[-0.5,0.866]},{"from":[-0.5,0.866],"to":[-0.5,0]},{"from":[0,0],"to":[1,0]},{"from":[-0.1077,0.2265],"to":[-0.125,0.2165],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[-0.5,0.866],"label":"(−1/2, √3/2)"}],"texts":[{"at":[-0.2,0.52],"text":"1","anchor":"end"},{"at":[0.3,0.12],"text":"θ = 2π/3","italic":true}]}
{{< /apfigure >}}

b. An angle $\theta=-\tfrac{5\pi}{6}$ corresponds to a revolution in the negative direction, as shown. Therefore, $\cos\left(-\tfrac{5\pi}{6}\right)=x=-\tfrac{\sqrt{3}}{2}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin on x- and y-axes. A radius of length 1 runs from the origin down and to the left to the point (−√3/2, −1/2) on the circle, a vertical segment rises from that point to the x-axis, and a second radius runs along the positive x-axis. A curved arrow near the origin sweeps clockwise from the positive x-axis to the slanted radius and is labeled θ = −5π/6.","xMin":-1.3,"xMax":1.4,"yMin":-1.35,"yMax":1.3,"unit":85,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":0.25,"from":-150,"to":0}],"segments":[{"from":[0,0],"to":[-0.866,-0.5]},{"from":[-0.866,-0.5],"to":[-0.866,0]},{"from":[0,0],"to":[1,0]},{"from":[-0.2065,-0.1423],"to":[-0.2165,-0.125],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[-0.866,-0.5],"label":"(−√3/2, −1/2)","labelSide":"sw"}],"texts":[{"at":[-0.42,-0.4],"text":"1"},{"at":[0.14,-0.42],"text":"θ = −5π/6","italic":true}]}
{{< /apfigure >}}

c. An angle $\theta=\tfrac{15\pi}{4}=2\pi+\tfrac{7\pi}{4}.$ Therefore, this angle corresponds to more than one revolution, as shown. Knowing the fact that an angle of $\tfrac{7\pi}{4}$ corresponds to the point $\left(\tfrac{\sqrt{2}}{2},-\tfrac{\sqrt{2}}{2}\right),$ we can conclude that $\tan\left(\tfrac{15\pi}{4}\right)=\tfrac{y}{x}=-1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin on x- and y-axes. A radius of length 1 runs from the origin down and to the right to the point (√2/2, −√2/2) on the circle, a vertical segment rises from that point to the x-axis, and a second radius runs along the positive x-axis. Near the origin a curved arrow makes one full counterclockwise turn and then continues counterclockwise until it reaches the slanted radius; it is labeled θ = 15π/4.","xMin":-1.3,"xMax":1.4,"yMin":-1.35,"yMax":1.3,"unit":85,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1},{"at":[0,0],"r":0.1},{"at":[0,0],"r":0.18,"from":0,"to":315}],"segments":[{"from":[0,0],"to":[0.707,-0.707]},{"from":[0.707,-0.707],"to":[0.707,0]},{"from":[0,0],"to":[1,0]},{"from":[0.1131,-0.1414],"to":[0.1273,-0.1273],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[0.707,-0.707],"label":"(√2/2, −√2/2)"}],"texts":[{"at":[0.24,-0.47],"text":"1"},{"at":[-0.85,-0.3],"text":"θ = 15π/4","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\cos(3\pi/4).$"
  answer="-\frac{\sqrt{2}}{2}"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\cos(3\pi/4)=-\tfrac{\sqrt{2}}{2}$"
  hint="Look at angles on the unit circle: find the point the angle corresponds to and read the coordinate that cosine gives."
>}}

{{< fillin
  question="Evaluate $\sin(-\pi/6).$"
  answer="-\frac{1}{2}"
  answerForm="evaluated-trig lowest-terms"
  answerDisplay="$\sin(-\pi/6)=-\tfrac{1}{2}$"
  hint="Look at angles on the unit circle: a negative angle is measured clockwise from the positive $x$-axis, and sine is the $y$-coordinate of the point."
>}}

As mentioned earlier, the ratios of the side lengths of a right triangle can be expressed in terms of the trigonometric functions evaluated at either of the acute angles of the triangle. Let $\theta$ be one of the acute angles. Let $A$ be the length of the adjacent leg, $O$ be the length of the opposite leg, and $H$ be the length of the hypotenuse. By inscribing the triangle into a circle of radius $H,$ as shown in the figure below, we see that $A,$ $H,$ and $O$ satisfy the following relationships with $\theta:$

$$\begin{array}{ll}\sin\theta=\tfrac{O}{H}\qquad & \csc\theta=\tfrac{H}{O}\\[4pt] \cos\theta=\tfrac{A}{H}\qquad & \sec\theta=\tfrac{H}{A}\\[4pt] \tan\theta=\tfrac{O}{A}\qquad & \cot\theta=\tfrac{A}{O}\end{array}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle centered at the origin on x- and y-axes with a right triangle inscribed: the hypotenuse, labeled H, runs from the origin up and to the right to a point on the circle at an angle θ above the positive x-axis; the vertical leg, labeled O, drops from that point to the x-axis, where a right-angle mark sits; and the horizontal leg, labeled A, runs along the x-axis from the origin to that foot. A dashed horizontal segment runs from the point on the circle to the y-axis.","xMin":-1.3,"xMax":1.4,"yMin":-1.3,"yMax":1.3,"unit":85,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1}],"segments":[{"from":[0,0],"to":[0.707,0.707]},{"from":[0.707,0.707],"to":[0.707,0]},{"from":[0,0],"to":[0.707,0]},{"from":[0.707,0.707],"to":[0,0.707],"dashed":true}],"polylines":[{"through":[[0.607,0],[0.607,0.1],[0.707,0.1]]}],"points":[{"at":[0,0]},{"at":[0.707,0.707]}],"texts":[{"at":[0.27,0.42],"text":"H","italic":true,"anchor":"end"},{"at":[0.77,0.33],"text":"O","italic":true},{"at":[0.36,-0.15],"text":"A","italic":true,"anchor":"middle"},{"at":[0.15,0.06],"text":"θ","italic":true}]}
{{< /apfigure >}}

*By inscribing a right triangle in a circle, we can express the ratios of the side lengths in terms of the trigonometric functions evaluated at $\theta.$*

### Example: Constructing a Wooden Ramp

A wooden ramp is to be built with one end on the ground and the other end at the top of a short staircase. If the top of the staircase is $4$ ft from the ground and the angle between the ground and the ramp is to be $10^\circ,$ how long does the ramp need to be?

**Solution**

Let $x$ denote the length of the ramp. In the following image, we see that $x$ needs to satisfy the equation $\sin(10^\circ)=4/x.$ Solving this equation for $x,$ we see that $x=4/\sin(10^\circ)\approx23.035$ ft.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A long, thin right triangle representing the ramp: its hypotenuse, labeled x, rises from a point on the ground at an angle marked θ = 10° to the top of a vertical side 4 feet tall, which has a right-angle mark at the ground. To the right of the vertical side stands a shaded block 4 feet tall with a double-headed vertical arrow labeled 4 feet, and beyond it a shaded staircase descends to the ground in seven steps.","unit":11,"polygons":[{"points":[[0,0],[22.69,0],[22.69,4]],"rightAngles":[1],"edgeLabels":["","","\\mathit{x}"]},{"points":[[22.69,0],[28.4,0],[28.4,4],[22.69,4]],"fill":true},{"points":[[29,4],[30.2,4],[30.2,3.43],[30.8,3.43],[30.8,2.86],[31.4,2.86],[31.4,2.29],[32,2.29],[32,1.71],[32.6,1.71],[32.6,1.14],[33.2,1.14],[33.2,0.57],[33.8,0.57],[33.8,0],[29,0]],"fill":true}],"circles":[{"at":[0,0],"r":6,"from":0,"to":10}],"segments":[{"from":[27.6,0.15],"to":[27.6,3.85],"arrow":"both"}],"texts":[{"at":[23.3,2.3],"text":"4 feet"},{"at":[8.5,0.35],"text":"θ = 10°","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="A house painter wants to lean a $20$-ft ladder against a house. If the angle between the base of the ladder and the ground is to be $60^\circ,$ how far from the house should she place the base of the ladder?"
  answer="10"
  answerForm="decimal"
  answerDisplay="$10$ ft"
  hint="Draw a right triangle with hypotenuse $20.$ The distance asked for is the leg adjacent to the $60^\circ$ angle."
>}}

## Trigonometric Identities

A **trigonometric identity** is an equation involving trigonometric functions that is true for all angles $\theta$ for which the functions are defined. We can use the identities to help us solve or simplify equations. The main trigonometric identities are listed next.

{{< callout type="info" >}}
**Rule: Trigonometric Identities.**

**Reciprocal identities**

$$\cot\theta=\tfrac{1}{\tan\theta}\qquad\csc\theta=\tfrac{1}{\sin\theta}\qquad\sec\theta=\tfrac{1}{\cos\theta}$$

**Ratio identities**

$$\tan\theta=\tfrac{\sin\theta}{\cos\theta}\qquad\cot\theta=\tfrac{\cos\theta}{\sin\theta}$$

**Pythagorean identities**

$$\sin^2\theta+\cos^2\theta=1\qquad1+\tan^2\theta=\sec^2\theta\qquad1+\cot^2\theta=\csc^2\theta$$

**Addition and subtraction formulas**

$$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$$

$$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$$

**Double-angle formulas**

$$\sin(2\theta)=2\sin\theta\cos\theta$$

$$\cos(2\theta)=2\cos^2\theta-1=1-2\sin^2\theta=\cos^2\theta-\sin^2\theta$$
{{< /callout >}}

### Example: Solving Trigonometric Equations

For each of the following equations, use a trigonometric identity to find all solutions.

a. $1+\cos(2\theta)=\cos\theta$

b. $\sin(2\theta)=\tan\theta$

**Solution**

a. Using the double-angle formula for $\cos(2\theta),$ we see that $\theta$ is a solution of

$$1+\cos(2\theta)=\cos\theta$$

if and only if

$$1+2\cos^2\theta-1=\cos\theta,$$

which is true if and only if

$$2\cos^2\theta-\cos\theta=0.$$

To solve this equation, it is important to note that we need to factor the left-hand side and not divide both sides of the equation by $\cos\theta.$ The problem with dividing by $\cos\theta$ is that it is possible that $\cos\theta$ is zero. In fact, if we did divide both sides of the equation by $\cos\theta,$ we would miss some of the solutions of the original equation. Factoring the left-hand side of the equation, we see that $\theta$ is a solution of this equation if and only if

$$\cos\theta(2\cos\theta-1)=0.$$

Since $\cos\theta=0$ when

$$\theta=\tfrac{\pi}{2},\tfrac{\pi}{2}\pm\pi,\tfrac{\pi}{2}\pm2\pi,\ldots,$$

and $\cos\theta=1/2$ when

$$\theta=\tfrac{\pi}{3},\tfrac{\pi}{3}\pm2\pi,\ldots\ \text{or}\ \theta=-\tfrac{\pi}{3},-\tfrac{\pi}{3}\pm2\pi,\ldots,$$

we conclude that the set of solutions to this equation is

$$\theta=\tfrac{\pi}{2}+n\pi,\ \theta=\tfrac{\pi}{3}+2n\pi,\ \text{and}\ \theta=-\tfrac{\pi}{3}+2n\pi,\ n=0,\pm1,\pm2,\ldots.$$

b. Using the double-angle formula for $\sin(2\theta)$ and the ratio identity for $\tan(\theta),$ the equation can be written as

$$2\sin\theta\cos\theta=\tfrac{\sin\theta}{\cos\theta}.$$

To solve this equation, we multiply both sides by $\cos\theta$ to eliminate the denominator, and say that if $\theta$ satisfies this equation, then $\theta$ satisfies the equation

$$2\sin\theta\cos^2\theta-\sin\theta=0.$$

However, we need to be a little careful here. Even if $\theta$ satisfies this new equation, it may not satisfy the original equation because, to satisfy the original equation, we would need to be able to divide both sides of the equation by $\cos\theta.$ However, if $\cos\theta=0,$ we cannot divide both sides of the equation by $\cos\theta.$ Therefore, it is possible that we may arrive at extraneous solutions. So, at the end, it is important to check for extraneous solutions. Returning to the equation, it is important that we factor $\sin\theta$ out of both terms on the left-hand side instead of dividing both sides of the equation by $\sin\theta.$ Factoring the left-hand side of the equation, we can rewrite this equation as

$$\sin\theta(2\cos^2\theta-1)=0.$$

Therefore, the solutions are given by the angles $\theta$ such that $\sin\theta=0$ or $\cos^2\theta=1/2.$ The solutions of the first equation are $\theta=0,\pm\pi,\pm2\pi,\ldots.$ The solutions of the second equation are $\theta=\pi/4,(\pi/4)\pm(\pi/2),(\pi/4)\pm\pi,\ldots.$ After checking for extraneous solutions, the set of solutions to the equation is

$$\theta=n\pi\ \text{and}\ \theta=\tfrac{\pi}{4}+\tfrac{n\pi}{2},\ n=0,\pm1,\pm2,\ldots.$$

{{< fillin
  question="Find all solutions to the equation $\cos(2\theta)=\sin\theta.$ Enter every solution in the form $\theta=a+2n\pi$ with $0\le a<2\pi,$ separated by commas."
  answer="\frac{3\pi}{2}+2n\pi,\frac{\pi}{6}+2n\pi,\frac{5\pi}{6}+2n\pi"
  answerMode="unordered"
  answerForm="no-like-terms"
  answerDisplay="$\theta=\tfrac{3\pi}{2}+2n\pi,$ $\tfrac{\pi}{6}+2n\pi,$ $\tfrac{5\pi}{6}+2n\pi$ for $n=0,\pm1,\pm2,\ldots$"
  hint="Use the double-angle formula for cosine that is written in terms of $\sin\theta$ alone, then factor the quadratic in $\sin\theta.$"
>}}

### Example: Proving a Trigonometric Identity

Prove the trigonometric identity $1+\tan^2\theta=\sec^2\theta.$

**Solution**

We start with the identity

$$\sin^2\theta+\cos^2\theta=1.$$

Dividing both sides of this equation by $\cos^2\theta,$ we obtain

$$\tfrac{\sin^2\theta}{\cos^2\theta}+1=\tfrac{1}{\cos^2\theta}.$$

Since $\sin\theta/\cos\theta=\tan\theta$ and $1/\cos\theta=\sec\theta,$ we conclude that

$$\tan^2\theta+1=\sec^2\theta.$$

{{< selfcheck question="Prove the trigonometric identity $1+\cot^2\theta=\csc^2\theta.$" hint="Divide both sides of the identity $\sin^2\theta+\cos^2\theta=1$ by $\sin^2\theta.$" >}}
$$\begin{array}{rcl}1+\cot^2\theta&=&1+\tfrac{\cos^2\theta}{\sin^2\theta}\\[4pt] &=&\tfrac{\sin^2\theta}{\sin^2\theta}+\tfrac{\cos^2\theta}{\sin^2\theta}\\[4pt] &=&\tfrac{\sin^2\theta+\cos^2\theta}{\sin^2\theta}\\[4pt] &=&\tfrac{1}{\sin^2\theta}\\[4pt] &=&\csc^2\theta\end{array}$$

*Source note:* the source’s solution prints this chain with every trigonometric function name dropped ($1+\theta=1+\tfrac{\theta}{\theta}=\ldots=\theta$); the names are restored here from the identity being proved and the hint.
===CHECKS===
1 + cot²θ = 1 + cos²θ/sin²θ
(sin²θ + cos²θ)/sin²θ = 1/sin²θ = csc²θ
{{< /selfcheck >}}

## Graphs and Periods of the Trigonometric Functions

We have seen that as we travel around the unit circle, the values of the trigonometric functions repeat. We can see this pattern in the graphs of the functions. Let $P=(x,y)$ be a point on the unit circle and let $\theta$ be the corresponding angle. Since the angles $\theta$ and $\theta+2\pi$ correspond to the same point $P,$ the values of the trigonometric functions at $\theta$ and at $\theta+2\pi$ are the same. Consequently, the trigonometric functions are **periodic functions.** The period of a function $f$ is defined to be the smallest positive value $p$ such that $f(x+p)=f(x)$ for all values $x$ in the domain of $f.$ The sine, cosine, secant, and cosecant functions have a period of $2\pi.$ Since the tangent and cotangent functions repeat on an interval of length $\pi,$ their period is $\pi$ (see the six graphs below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = sin(x) from x = −2π to 2π, a wave between heights −1 and 1. It rises from 0 at −2π to 1 at −3π/2, falls through 0 at −π to −1 at −π/2, rises through the origin to 1 at π/2, falls through 0 at π to −1 at 3π/2, and rises to 0 at 2π.","caption":"\\mathit{f}(\\mathit{x}) = sin(\\mathit{x}); Period = 2\\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.4,"xUnit":21,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"sine","from":-6.2832,"to":6.2832,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = cos(x) from x = −2π to 2π, a wave between heights −1 and 1. It falls from 1 at −2π through 0 at −3π/2 to −1 at −π, rises through 0 at −π/2 to 1 at x = 0, falls through 0 at π/2 to −1 at π, and rises through 0 at 3π/2 to 1 at 2π.","caption":"\\mathit{f}(\\mathit{x}) = cos(\\mathit{x}); Period = 2\\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.4,"xUnit":21,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"cosine","from":-6.2832,"to":6.2832,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = csc(x) from x = −2π to 2π, with dashed vertical asymptotes at −2π, −π, π, and 2π and a vertical asymptote along the y-axis at x = 0. Between the asymptotes the graph alternates between U-shaped branches opening upward with lowest point 1, at −3π/2 and π/2, and branches opening downward with highest point −1, at −π/2 and 3π/2.","caption":"\\mathit{f}(\\mathit{x}) = csc(\\mathit{x}); Period = 2\\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.9,"xUnit":21,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"cosecant","from":-5.8534,"to":-3.5714,"arrows":false},{"kind":"cosecant","from":-3.1,"to":-0.04,"arrows":false},{"kind":"cosecant","from":0.4298,"to":2.7118,"arrows":false},{"kind":"cosecant","from":3.18,"to":6.25,"arrows":false}],"lines":[{"x":-6.2832,"dashed":true,"arrows":false},{"x":-3.1416,"dashed":true,"arrows":false},{"x":3.1416,"dashed":true,"arrows":false},{"x":6.2832,"dashed":true,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = sec(x) from x = −2π to 2π, with dashed vertical asymptotes at −3π/2, −π/2, π/2, and 3π/2. Between the asymptotes the graph alternates between U-shaped branches opening upward with lowest point 1, at x = 0 and the ends near ±2π, and branches opening downward with highest point −1, at −π and π.","caption":"\\mathit{f}(\\mathit{x}) = sec(\\mathit{x}); Period = 2\\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.4,"xUnit":21,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"secant","from":-6.2832,"to":-4.75,"arrows":false},{"kind":"secant","from":-4.67,"to":-1.61,"arrows":false},{"kind":"secant","from":-1.53,"to":1.53,"arrows":false},{"kind":"secant","from":1.61,"to":4.67,"arrows":false},{"kind":"secant","from":4.75,"to":6.2832,"arrows":false}],"lines":[{"x":-4.7124,"dashed":true,"arrows":false},{"x":-1.5708,"dashed":true,"arrows":false},{"x":1.5708,"dashed":true,"arrows":false},{"x":4.7124,"dashed":true,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = tan(x) from x = −2π to 2π, with dashed vertical asymptotes at −3π/2, −π/2, π/2, and 3π/2. Between consecutive asymptotes the graph is an increasing branch that crosses the x-axis at −π, 0, and π; partial branches at the two ends cross it at −2π and 2π.","caption":"\\mathit{f}(\\mathit{x}) = tan(\\mathit{x}); Period = \\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.4,"xUnit":21,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"tangent","from":-6.2832,"to":-4.72,"arrows":false},{"kind":"tangent","from":-4.7,"to":-1.58,"arrows":false},{"kind":"tangent","from":-1.56,"to":1.56,"arrows":false},{"kind":"tangent","from":1.58,"to":4.7,"arrows":false},{"kind":"tangent","from":4.72,"to":6.2832,"arrows":false}],"lines":[{"x":-4.7124,"dashed":true,"arrows":false},{"x":-1.5708,"dashed":true,"arrows":false},{"x":1.5708,"dashed":true,"arrows":false},{"x":4.7124,"dashed":true,"arrows":false}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = cot(x) from x = −2π to 2π, with dashed vertical asymptotes at −2π, −π, π, and 2π and a vertical asymptote along the y-axis at x = 0. Between consecutive asymptotes the graph is a decreasing branch that crosses the x-axis at −3π/2, −π/2, π/2, and 3π/2.","caption":"\\mathit{f}(\\mathit{x}) = cot(\\mathit{x}); Period = \\mathit{π}","xMin":-6.6,"xMax":6.9,"yMin":-2.4,"yMax":2.9,"xUnit":23,"yUnit":24,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"cotangent","from":-5.8884,"to":-3.18,"arrows":false},{"kind":"cotangent","from":-2.7468,"to":-0.04,"arrows":false},{"kind":"cotangent","from":0.3948,"to":3.1,"arrows":false},{"kind":"cotangent","from":3.5364,"to":6.24,"arrows":false}],"lines":[{"x":-6.2832,"dashed":true,"arrows":false},{"x":-3.1416,"dashed":true,"arrows":false},{"x":3.1416,"dashed":true,"arrows":false},{"x":6.2832,"dashed":true,"arrows":false}],"xTickSides":[{"at":-1.5,"side":"ne"},{"at":-0.5,"side":"ne"},{"at":0.5,"side":"ne"},{"at":1.5,"side":"ne"}]}
{{< /apfigure >}}

*The six trigonometric functions are periodic.*

Just as with algebraic functions, we can apply transformations to trigonometric functions. In particular, consider the following function:

$$f(x)=A\cos(B(x-\alpha))+C.$$

In the figure below, the constant $\alpha$ causes a horizontal or phase shift. The factor $B$ changes the period. This transformed cosine function will have a period $2\pi/|B|.$ The factor $A$ results in a vertical stretch by a factor of $|A|.$ We say $|A|$ is the “amplitude of $f.$” The constant $C$ causes a vertical shift.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a general cosine function f(x) = A cos(B(x − α)) + C, a wave for x ≥ 0 oscillating between the heights C − A and C + A, marked on the y-axis, about a horizontal line at height C, with a peak at x = α, marked on the x-axis. A bracket beside the y-axis from 0 up to C is labeled vertical shift; a bracket from the line at C up to the height of a peak is labeled amplitude = A; a bracket under the wave between two successive low points is labeled period 2π/|B|; and a bracket below the x-axis from 0 to α is labeled horizontal shift.","caption":"\\mathit{f}(\\mathit{x}) = \\mathit{A}cos(\\mathit{B}(\\mathit{x} − \\mathit{α})) + \\mathit{C}","xMin":-4.6,"xMax":6.2,"yMin":-1.5,"yMax":3.4,"unit":32,"grid":false,"tickLabels":false,"curves":[{"kind":"cosine","a":0.9,"b":3.14159,"h":3,"k":1.85,"from":0,"to":5.6,"arrows":false}],"segments":[{"from":[0,1.85],"to":[5.9,1.85]},{"from":[-2.0,0],"to":[-2.0,1.85]},{"from":[-2.15,1.85],"to":[-1.85,1.85]},{"from":[4.15,1.85],"to":[4.15,2.75]},{"from":[4.0,2.75],"to":[4.3,2.75]},{"from":[2,0.75],"to":[4,0.75]},{"from":[2,0.63],"to":[2,0.87]},{"from":[4,0.63],"to":[4,0.87]},{"from":[0,-0.8],"to":[3,-0.8]},{"from":[3,-0.95],"to":[3,-0.65]}],"texts":[{"at":[-2.2,1.05],"text":"vertical","anchor":"end"},{"at":[-2.2,0.6],"text":"shift","anchor":"end"},{"at":[3.3,3.05],"text":"amplitude = \\mathit{A}"},{"at":[3,0.17],"text":"period 2\\mathit{π}/|\\mathit{B}|","anchor":"middle"},{"at":[1.5,-1.3],"text":"horizontal shift","anchor":"middle"}],"xMarks":[{"at":3,"label":"α"}],"yMarks":[{"at":0.95,"label":"C − A"},{"at":1.85,"label":"C"},{"at":2.75,"label":"C + A"}]}
{{< /apfigure >}}

*A graph of a general cosine function.*

Notice in the six graphs above that the graph of $y=\cos x$ is the graph of $y=\sin x$ shifted to the left $\pi/2$ units. Therefore, we can write $\cos x=\sin(x+\pi/2).$ Similarly, we can view the graph of $y=\sin x$ as the graph of $y=\cos x$ shifted right $\pi/2$ units, and state that $\sin x=\cos(x-\pi/2).$

A shifted sine curve arises naturally when graphing the number of hours of daylight in a given location as a function of the day of the year. For example, suppose a city reports that June 21 is the longest day of the year with $15.7$ hours and December 21 is the shortest day of the year with $8.3$ hours. It can be shown that the function

$$h(t)=3.7\sin\left(\tfrac{2\pi}{365}(t-80.5)\right)+12$$

is a model for the number of hours of daylight $h$ as a function of day of the year $t$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of h(t) = 3.7 sin((2π/365)(t − 80.5)) + 12, the number of daylight hours h against the day of the year t, for t from 0 to 365 on a vertical axis running from 0 to 20. The curve starts near 8.4 at t = 0, rises to its highest point, about 15.7, near t = 172, and falls to about 8.3 near t = 354, ending slightly higher at t = 365.","xMin":0,"xMax":385,"yMin":0,"yMax":21,"xUnit":0.78,"yUnit":10,"grid":false,"tickLabels":true,"xTickStep":60,"yTickStep":10,"xLabel":"t","yLabel":"h","curves":[{"kind":"sine","a":3.7,"b":0.0172142,"h":80.5,"k":12,"from":0,"to":365,"arrows":false}],"texts":[{"at":[215,16.5],"text":"h(t) = 3.7 sin((2π/365)(t − 80.5)) + 12","italic":true},{"at":[182,-4.2],"text":"Day of the year","anchor":"middle"},{"at":[14,19.6],"text":"Number of daylight hours"}]}
{{< /apfigure >}}

*The hours of daylight as a function of day of the year can be modeled by a shifted sine curve.*

### Example: Sketching the Graph of a Transformed Sine Curve

Sketch a graph of $f(x)=3\sin\left(2\left(x-\tfrac{\pi}{4}\right)\right)+1.$

**Solution**

This graph is a horizontal compression by a factor of 2, a phase shift to the right by $\pi/4$ units, followed by a vertical stretch by a factor of 3, and then a vertical shift by 1 unit. The period of $f$ is $\pi.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 3 sin(2(x − π/4)) + 1 from x = −3π/2 to 2π, a wave oscillating between −2 and 4 about a dashed horizontal line at y = 1. It starts at a highest point, at height 4, at −3π/2, with others at −π/2, π/2, and 3π/2; its lowest points, at height −2, are at −π, 0, π, and the right end, 2π.","caption":"\\mathit{f}(\\mathit{x}) = 3sin(2(\\mathit{x} − \\mathit{π}/4)) + 1","xMin":-5.1,"xMax":6.8,"yMin":-3.5,"yMax":5.5,"xUnit":24,"yUnit":22,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.5,"yTickStep":1,"curves":[{"kind":"sine","a":3,"b":2,"h":0.785398,"k":1,"from":-4.7124,"to":6.2832,"arrows":false}],"segments":[{"from":[-4.7124,1],"to":[6.2832,1],"dashed":true}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Describe the relationship between the graph of $f(x)=3\sin(4x)-5$ and the graph of $y=\sin(x).$"
  answer="The graph of $y=\sin(x)$ is compressed horizontally by a factor of $4,$ then stretched vertically by a factor of $3,$ then shifted down $5$ units."
  hint="The graph of $f$ can be sketched using the graph of $y=\sin(x)$ and a sequence of three transformations; read each one off the numbers $4,$ $3,$ and $-5.$"
>}}
The graph of $y=\sin(x)$ is stretched horizontally by a factor of $4,$ then stretched vertically by a factor of $3,$ then shifted down $5$ units.
The graph of $y=\sin(x)$ is compressed horizontally by a factor of $4,$ then compressed vertically by a factor of $3,$ then shifted down $5$ units.
The graph of $y=\sin(x)$ is compressed horizontally by a factor of $4,$ then stretched vertically by a factor of $3,$ then shifted down $5$ units.
The graph of $y=\sin(x)$ is compressed horizontally by a factor of $4,$ then stretched vertically by a factor of $3,$ then shifted up $5$ units.
{{< /multiplechoice >}}

## Key concepts

- Radian measure is defined such that the angle associated with the arc of length 1 on the unit circle has radian measure 1. An angle with a degree measure of $180^\circ$ has a radian measure of $\pi$ rad.
- For acute angles $\theta,$ the values of the trigonometric functions are defined as ratios of two sides of a right triangle in which one of the acute angles is $\theta.$
- For a general angle $\theta,$ let $(x,y)$ be a point on a circle of radius $r$ corresponding to this angle $\theta.$ The trigonometric functions can be written as ratios involving $x,$ $y,$ and $r.$
- The trigonometric functions are periodic. The sine, cosine, secant, and cosecant functions have period $2\pi.$ The tangent and cotangent functions have period $\pi.$

## Key equations

| | |
| :--- | :--- |
| **Generalized sine function** | $f(x)=A\sin(B(x-\alpha))+C$ |

## Key terms

- **periodic function** — a function is periodic if it has a repeating pattern as the values of $x$ move from left to right
- **radians** — for a circular arc of length $s$ on a circle of radius 1, the radian measure of the associated angle $\theta$ is $s$
- **trigonometric functions** — functions of an angle defined as ratios of the lengths of the sides of a right triangle
- **trigonometric identity** — an equation involving trigonometric functions that is true for all angles $\theta$ for which the functions in the equation are defined

## Practice

### Convert angle measures between degrees and radians

{{< fillin
  question="Convert the angle $240^\circ$ in degrees to radians. Write the answer as a multiple of $\pi.$"
  answer="\frac{4\pi}{3}"
  answerForm="radians single-term"
  answerDisplay="$\tfrac{4\pi}{3}$ rad"
  hint="Multiply by the conversion factor $\tfrac{\pi}{180^\circ}$ and reduce the fraction."
>}}

{{< fillin
  question="Convert the angle $-60^\circ$ in degrees to radians. Write the answer as a multiple of $\pi.$"
  answer="-\frac{\pi}{3}"
  answerForm="radians single-term"
  answerDisplay="$-\tfrac{\pi}{3}$"
  hint="Multiply by the conversion factor $\tfrac{\pi}{180^\circ}$; the sign carries through."
>}}

{{< fillin
  question="Convert the angle $-3\pi$ rad in radians to degrees."
  answer="-540^\circ"
  answerForm="degrees"
  answerDisplay="$-540^\circ$"
  hint="$\pi$ radians is $180^\circ,$ so multiply that by the coefficient of $\pi.$"
>}}

{{< fillin
  question="The diameter of a wheel rolling on the ground is 40 in. If the wheel rotates through an angle of $120^\circ,$ how many inches does it move? Approximate to the nearest whole inch."
  answer="42"
  answerForm="decimal"
  answerDisplay="Approximately $42$ in."
  hint="The distance moved is the arc length $s=r\theta,$ with the radius half the diameter and the angle converted to radians first."
>}}

### Recognize the triangular and circular definitions of the basic trigonometric functions

{{< fillin
  question="Evaluate $\cos\left(\tfrac{4\pi}{3}\right).$"
  answer="-0.5"
  answerForm="evaluated-trig lowest-terms"
  answerDisplay="$-0.5$"
  hint="Locate the angle on the unit circle; cosine is the $x$-coordinate of its point, and the reference angle is $\tfrac{\pi}{3}.$"
>}}

{{< fillin
  question="Evaluate $\sin\left(-\tfrac{3\pi}{4}\right).$"
  answer="-\frac{\sqrt{2}}{2}"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$-\tfrac{\sqrt{2}}{2}$"
  hint="Measure the angle clockwise from the positive $x$-axis; sine is the $y$-coordinate of the point on the unit circle."
>}}

The next three items use triangle $ABC$ below, a right triangle with a right angle at $C.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle ABC with the right angle at C, marked with a square. Side b runs horizontally from A on the left to C on the right, side a runs vertically up from C to B, and side c, the hypotenuse, joins A and B. An arc marks the angle at A.","unit":34,"polygons":[{"points":[[0,0],[5,0],[5,4]],"vertexLabels":["\\mathit{A}","\\mathit{C}","\\mathit{B}"],"edgeLabels":["\\mathit{b}","\\mathit{a}","\\mathit{c}"],"rightAngles":[1]}],"circles":[{"at":[0,0],"r":0.7,"from":0,"to":38.66}]}
{{< /apfigure >}}

{{< fillin
  question="For triangle $ABC,$ $a=84,$ $b=13.$ Find the missing side of the triangle. Enter the length $c.$"
  answer="85"
  answerForm="decimal"
  answerDisplay="$c=85$"
  hint="The missing side is the hypotenuse: use the Pythagorean theorem."
>}}

{{< fillin
  question="For triangle $ABC,$ $a=84,$ $b=13.$ Find $\sec A.$ Simplify to a fraction."
  answer="\frac{85}{13}"
  answerForm="lowest-terms"
  answerDisplay="$\sec A=\tfrac{85}{13}$"
  hint="Secant is hypotenuse over the side adjacent to the angle; find the hypotenuse first."
>}}

{{< fillin
  question="For triangle $ABC,$ $a=84,$ $b=13.$ Find $\cot A.$ Simplify to a fraction."
  answer="\frac{13}{84}"
  answerForm="lowest-terms"
  answerDisplay="$\cot A=\tfrac{13}{84}$"
  hint="Cotangent is the side adjacent to the angle over the side opposite it."
>}}

{{< fillin
  question="$P$ is a point on the unit circle: $P\left(x,\tfrac{\sqrt{7}}{3}\right),$ $x<0.$ Find the exact missing coordinate value of the point. Enter $x.$"
  answer="-\frac{\sqrt{2}}{3}"
  answerForm="simplified-radical"
  answerDisplay="$x=-\tfrac{\sqrt{2}}{3}$"
  hint="A point on the unit circle satisfies $x^2+y^2=1$; the condition on $x$ picks the sign."
>}}

{{< fillin
  question="$P$ is a point on the unit circle: $P\left(x,\tfrac{\sqrt{7}}{3}\right),$ $x<0.$ Find $\tan\theta$ for the angle $\theta$ with a terminal side that passes through point $P.$ Rationalize denominators."
  answer="-\frac{\sqrt{14}}{2}"
  answerForm="simplified-radical"
  answerDisplay="$\tan\theta=-\tfrac{\sqrt{14}}{2}$"
  hint="Find the missing coordinate first, then use $\tan\theta=\tfrac{y}{x}$ and rationalize."
>}}

{{< fillin
  question="$P$ is a point on the unit circle: $P\left(x,\tfrac{\sqrt{7}}{3}\right),$ $x<0.$ Find $\csc\theta$ for the angle $\theta$ with a terminal side that passes through point $P.$ Rationalize denominators."
  answer="\frac{3\sqrt{7}}{7}"
  answerForm="simplified-radical"
  answerDisplay="$\csc\theta=\tfrac{3\sqrt{7}}{7}$"
  hint="Use $\csc\theta=\tfrac{1}{y}$ and multiply the top and bottom by the radical in the denominator."
>}}

### Write the basic trigonometric identities

{{< fillin
  question="Simplify $\tan^2x+\sin x\csc x$ by writing it in terms of sines and cosines, then simplify. The final answer does not have to be in terms of sine and cosine only. Enter a single trigonometric function or a power of one."
  answer="\sec^2x"
  answerForm="single-trig-function"
  answerDisplay="$\sec^2x$"
  hint="Use a reciprocal identity on $\csc x,$ then a Pythagorean identity."
>}}

{{< fillin
  question="Simplify $\tfrac{\cos t}{\sin t}+\tfrac{\sin t}{1+\cos t}$ by writing it in terms of sines and cosines, then simplify. The final answer does not have to be in terms of sine and cosine only. Enter a single trigonometric function or a power of one."
  answer="\csc t"
  answerForm="single-trig-function"
  answerDisplay="$\tfrac{1}{\sin t}\ (=\csc t)$"
  hint="Add the fractions over the common denominator $\sin t(1+\cos t),$ use $\sin^2t+\cos^2t=1$ in the numerator, and cancel."
>}}

{{< fillin
  question="Solve the trigonometric equation $2\tan^2\theta=2$ on the interval $0\le\theta<2\pi.$ Enter every solution, separated by commas."
  answer="\frac{\pi}{4},\frac{3\pi}{4},\frac{5\pi}{4},\frac{7\pi}{4}"
  answerMode="unordered"
  answerForm="radians single-term"
  answerDisplay="$\left\{\tfrac{\pi}{4},\tfrac{3\pi}{4},\tfrac{5\pi}{4},\tfrac{7\pi}{4}\right\}$"
  hint="Solve for $\tan\theta,$ keeping both signs, and find every angle in the interval with each value."
>}}

{{< fillin
  question="Solve the trigonometric equation $2\cos\theta\sin\theta=\sin\theta$ on the interval $0\le\theta<2\pi.$ Enter every solution, separated by commas."
  answer="0,\pi,\frac{\pi}{3},\frac{5\pi}{3}"
  answerMode="unordered"
  answerForm="radians single-term"
  answerDisplay="$\left\{0,\pi,\tfrac{\pi}{3},\tfrac{5\pi}{3}\right\}$"
  hint="Factor $\sin\theta$ out of both sides instead of dividing by it, then solve each factor set equal to zero."
>}}

### Identify the graphs and periods of the trigonometric functions

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wave on a grid with x from −4 to 4 and y from −5 to 5. It starts at (−4, 0), falls to a low point at (−2, −4), rises through the origin to a high point at (2, 4), and falls back to (4, 0).","xMin":-4.4,"xMax":4.4,"yMin":-5.4,"yMax":5.4,"unit":20,"grid":true,"tickLabels":true,"curves":[{"kind":"sine","a":4,"b":0.785398,"from":-4,"to":4,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="The graph above is of the form $y=A\sin Bx$ or $y=A\cos Bx,$ where $B>0.$ Write the equation of the graph."
  answer="y=4\sin(\frac{\pi}{4}x)"
  answerForm="no-like-terms"
  answerDisplay="$y=4\sin\left(\tfrac{\pi}{4}x\right)$"
  hint="Read the height of the wave at $x=0$ to choose sine or cosine, the highest point for $A,$ and the length of one full cycle for the period $\tfrac{2\pi}{B}.$"
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wave on a grid with x from −4 to 4 and y from −5 to 5, oscillating between −1 and 1. It has high points at height 1 at every integer x, including (0, 1), and low points at height −1 halfway between them.","xMin":-4.4,"xMax":4.4,"yMin":-5.4,"yMax":5.4,"grid":true,"tickLabels":true,"curves":[{"kind":"cosine","b":6.283185,"from":-4,"to":4,"arrows":false}],"xUnit":44,"yUnit":26,"yTickSides":[{"at":-1,"side":"sw"}]}
{{< /apfigure >}}

{{< fillin
  question="The graph above is of the form $y=A\sin Bx$ or $y=A\cos Bx,$ where $B>0.$ Write the equation of the graph."
  answer="y=\cos(2\pi x)"
  answerForm="no-like-terms"
  answerDisplay="$y=\cos(2\pi x)$"
  hint="Read the height of the wave at $x=0$ to choose sine or cosine, the highest point for $A,$ and the length of one full cycle for the period $\tfrac{2\pi}{B}.$"
>}}

{{< fillin
  question="An alternating current for outlets in a home has voltage given by the function $V(t)=150\cos368t,$ where $V$ is the voltage in volts at time $t$ in seconds. Find the period of the function. Enter the exact value."
  answer="\frac{\pi}{184}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi}{184}$ sec"
  hint="A function $\cos(Bt)$ has period $\tfrac{2\pi}{B}$; reduce the fraction."
>}}

{{< fillin
  question="An alternating current for outlets in a home has voltage given by the function $V(t)=150\cos368t,$ where $V$ is the voltage in volts at time $t$ in seconds. Determine the number of periods that occur when 1 sec has passed. Round to the nearest whole number."
  answer="59"
  answerForm="decimal"
  answerDisplay="Approximately $59$ periods"
  hint="Divide the time that has passed by the length of one period."
>}}

### Describe the shift of a sine or cosine graph from the equation of the function

{{< fillin
  question="Find the amplitude of $y=\sin\left(x-\tfrac{\pi}{4}\right).$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="The amplitude is $|A|$ when the function is written as $A\sin(B(x-\alpha))+C.$"
>}}

{{< fillin
  question="Find the period of $y=\sin\left(x-\tfrac{\pi}{4}\right).$"
  answer="2\pi"
  answerForm="single-term"
  answerDisplay="$2\pi$"
  hint="The period is $\tfrac{2\pi}{|B|}$ when the function is written as $A\sin(B(x-\alpha))+C.$"
>}}

{{< multiplechoice
  question="Find the phase shift with direction for $y=\sin\left(x-\tfrac{\pi}{4}\right).$"
  answer="$\tfrac{\pi}{4}$ units to the right"
  hint="Write the argument in the form $B(x-\alpha)$: a positive $\alpha$ shifts the graph one way and a negative $\alpha$ the other."
>}}
$\tfrac{\pi}{4}$ units to the right
$\tfrac{\pi}{4}$ units to the left
no phase shift
{{< /multiplechoice >}}

{{< fillin
  question="Find the amplitude of $y=-3\sin(\pi x+2).$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
  hint="The amplitude is $|A|$; a negative $A$ reflects the graph but does not change the amplitude."
>}}

{{< fillin
  question="Find the period of $y=-3\sin(\pi x+2).$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="The period is $\tfrac{2\pi}{|B|},$ where $B$ is the coefficient of $x$ inside the sine."
>}}

{{< multiplechoice
  question="Find the phase shift with direction for $y=-3\sin(\pi x+2).$"
  answer="$\tfrac{2}{\pi}$ units to the left"
  hint="Factor $B$ out of the argument so that it reads $B(x-\alpha)$ before reading off $\alpha.$"
>}}
$\tfrac{2}{\pi}$ units to the right
$\tfrac{2}{\pi}$ units to the left
$\tfrac{\pi}{2}$ units to the right
$\tfrac{\pi}{2}$ units to the left
no phase shift
{{< /multiplechoice >}}

Suppose that $T=50+10\sin\left[\tfrac{\pi}{12}(t-8)\right]$ is a mathematical model of the temperature (in degrees Fahrenheit) at $t$ hours after midnight on a certain day of the week. The next four items use this model.

{{< fillin
  question="For the temperature model $T=50+10\sin\left[\tfrac{\pi}{12}(t-8)\right],$ determine the amplitude."
  answer="10"
  answerForm="decimal"
  answerDisplay="Amplitude $=10$"
  hint="Compare the model with $A\sin(B(x-\alpha))+C$ and read off $|A|.$"
>}}

{{< fillin
  question="For the temperature model $T=50+10\sin\left[\tfrac{\pi}{12}(t-8)\right],$ determine the period."
  answer="24"
  answerForm="decimal"
  answerDisplay="Period $=24$"
  hint="The period is $\tfrac{2\pi}{|B|},$ with $B$ the coefficient of $t$ inside the sine."
>}}

{{< fillin
  question="For the temperature model $T=50+10\sin\left[\tfrac{\pi}{12}(t-8)\right],$ find the temperature 7 hours after midnight. Round to the nearest tenth."
  answer="47.4"
  answerForm="decimal"
  answerDisplay="$47.4^\circ$F"
  hint="Substitute $t=7$ and evaluate the sine of the resulting angle in radians."
>}}

{{< fillin
  question="For the temperature model $T=50+10\sin\left[\tfrac{\pi}{12}(t-8)\right],$ at what time does $T=60^\circ$? Enter the value of $t$."
  answer="14"
  answerForm="decimal"
  answerDisplay="$14$ hours later, or 2 p.m."
  hint="Set the model equal to $60$: the sine must reach its largest value, so set its argument equal to the angle where sine is largest."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 1.3: Trigonometric Functions](https://openstax.org/books/calculus-volume-1/pages/1-3-trigonometric-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph and diagram is recreated as an apfigure spec on the source window, never a traced image. The six periodic graphs are drawn graph by graph, each captioned with its function and period as the source labels it; the general cosine function is drawn as $f(x)=0.9\cos(\pi(x-3))+1.85,$ fitted to the source art, with its labels set beside their brackets instead of on leader lines; the daylight graph keeps its axis letters $t$ and $h$, the title “Day of the year”, and the vertical title “Number of daylight hours”, set level beside the top of the vertical axis because the engine does not rotate text; the wooden ramp’s staircase is drawn as a stepped outline; and the right-angle marks of the circle figures are drawn as small squares. Figure captions are kept as italic lines under their figures, without figure numbers; cross-references to numbered figures, tables, and examples are reworded to point to them in place, and equation numbers are dropped. Each checkpoint is an interactive component: the two conversions and the two evaluations are asked as separate items, the general solution pins the form $\theta=a+2n\pi$ for its entries, the proof is a self-check whose model answer is the source solution, and the transformation description is one multiple choice among complete descriptions (the period and amplitude stated with it are not asked). The source solution to the proof of $1+\cot^2\theta=\csc^2\theta$ prints every trigonometric function name dropped; the names are restored, with a note. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the triangle and unit-circle exercises ask the missing side or coordinate and two of the six values each, so that the group asks all six functions, with the triangle printed above them; a phase shift is asked as one multiple choice among descriptions; the simplifications ask for a single trigonometric function or a power of one, so exercise 145’s printed $\tfrac{1}{\sin t}$ is keyed in its printed alternative $\csc t$; the solution sets are entered as lists; and the temperature model’s amplitude and period are asked separately. Exercise 179’s interpretation of the period and exercise 181’s sketch are not asked, and pins naming the expected form or rounding follow the source wording where the source states none. Two wording slips are corrected: “the angle $\theta$ and $\theta+2\pi$” reads “angles,” and the function $f(x)=A\cos(B(x-\alpha))+C$ is called a transformed cosine function where the source says “sine.”</small>
