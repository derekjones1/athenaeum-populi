---
title: Parametric Equations
description: >-
  Parametric equations and their graphs, eliminating the parameter, parameterizing a curve, and cycloids — adapted from OpenStax Calculus Volume 2, Section 7.1.
source_section: "7.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Plot a curve described by parametric equations.
- Convert the parametric equations of a curve into the form $y=f(x).$
- Recognize the parametric equations of basic curves, such as a line and a circle.
- Recognize the parametric equations of a cycloid.
{{< /callout >}}

In this section we examine parametric equations and their graphs. In the two-dimensional coordinate system, parametric equations are useful for describing curves that are not necessarily functions. The parameter is an independent variable that both $x$ and $y$ depend on, and as the parameter increases, the values of $x$ and $y$ trace out a path along a plane curve. For example, if the parameter is $t$ (a common choice), then $t$ might represent time. Then $x$ and $y$ are defined as functions of time, and $(x(t),y(t))$ can describe the position in the plane of a given object as it moves along a curved path.

## Parametric Equations and Their Graphs

Consider the orbit of Earth around the Sun. Our year lasts approximately 365.25 days, but for this discussion we will use 365 days. On January 1 of each year, the physical location of Earth with respect to the Sun is nearly the same, except for leap years, when the lag introduced by the extra $\tfrac14$ day of orbiting time is built into the calendar. We call January 1 “day 1” of the year. Then, for example, day 31 is January 31, day 59 is February 28, and so on.

The number of the day in a year can be considered a variable that determines Earth’s position in its orbit. As Earth revolves around the Sun, its physical location changes relative to the Sun. After one full year, we are back where we started, and a new year begins. According to Kepler’s laws of planetary motion, the shape of the orbit is elliptical, with the Sun at one focus of the ellipse. We study this idea in more detail in [Conic Sections](/math/calculus-volume-2/07-parametric-equations-and-polar-coordinates/05-conic-sections/).

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse, wider than it is tall, with four marked points: January 1 (t = 1) at the top, April 2 (t = 92) at the left end, July 1 (t = 182) at the bottom, and October 1 (t = 274) at the right end. Inside it, on the long axis, the focus F₂ is marked on the left and the Sun on the right.","xMin":0.6,"xMax":13.4,"yMin":1.7,"yMax":8.3,"unit":38,"maxWidth":520,"grid":false,"xAxis":false,"yAxis":false,"circles":[{"at":[7,5],"rx":4,"ry":3},{"at":[9.6458,5],"r":0.24}],"points":[{"at":[7,8]},{"at":[3,5]},{"at":[7,2]},{"at":[11,5]},{"at":[4.3542,5]}],"texts":[{"at":[7,7.35],"text":"January 1","anchor":"middle"},{"at":[7,6.8],"text":"(t = 1)","italic":true,"anchor":"middle"},{"at":[2.75,5.1],"text":"April 2","anchor":"end"},{"at":[2.75,4.55],"text":"(t = 92)","italic":true,"anchor":"end"},{"at":[7,3.0],"text":"July 1","anchor":"middle"},{"at":[7,2.4],"text":"(t = 182)","italic":true,"anchor":"middle"},{"at":[11.25,5.1],"text":"October 1"},{"at":[11.25,4.55],"text":"(t = 274)","italic":true},{"at":[4.3542,4.3],"text":"F₂","italic":true,"anchor":"middle"},{"at":[9.6458,4.2],"text":"Sun","anchor":"middle"}]}
{{< /apfigure >}}

*Earth’s orbit around the Sun in one year.*

The figure above depicts Earth’s orbit around the Sun during one year. The point labeled $F_2$ is one of the foci of the ellipse; the other focus is occupied by the Sun. If we superimpose coordinate axes over this graph, then we can assign ordered pairs to each point on the ellipse (see the graph below). Then each $x$ value on the graph is a value of position as a function of time, and each $y$ value is also a value of position as a function of time. Therefore, each point on the graph corresponds to a value of Earth’s position as a function of time.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same ellipse centered at the origin of coordinate axes, with January 1 (t = 1) at the top on the y-axis, April 2 (t = 92) at the left end and October 1 (t = 274) at the right end on the x-axis, and July 1 (t = 182) at the bottom on the y-axis. The focus F₂ and the Sun lie on the x-axis, left and right of the origin. On the upper left part of the ellipse a point is labeled (x(t), y(t)), and an arrow tangent to the ellipse there points down and to the left.","xMin":-6.4,"xMax":6.4,"yMin":-3.6,"yMax":3.6,"unit":38,"maxWidth":520,"grid":false,"circles":[{"at":[0,0],"rx":4,"ry":3},{"at":[2.6458,0],"r":0.24}],"xMarks":[{"at":-2.6458,"label":"F₂","italic":true}],"points":[{"at":[0,3]},{"at":[-4,0]},{"at":[0,-3]},{"at":[4,0]},{"at":[-2.6458,0]},{"at":[-2.9254,2.046]}],"segments":[{"from":[-2.9254,2.046],"to":[-4.1722,1.0432],"arrows":"end"}],"texts":[{"at":[0.2,2.3],"text":"January 1"},{"at":[0.2,1.75],"text":"(t = 1)","italic":true},{"at":[-4.2,0.75],"text":"April 2","anchor":"end"},{"at":[-4.2,0.2],"text":"(t = 92)","italic":true,"anchor":"end"},{"at":[0.2,-2.0],"text":"July 1"},{"at":[0.2,-2.55],"text":"(t = 182)","italic":true},{"at":[4.2,0.75],"text":"October 1"},{"at":[4.2,0.2],"text":"(t = 274)","italic":true},{"at":[2.6458,-0.8],"text":"Sun","anchor":"middle"},{"at":[-2.6754,1.746],"text":"(x(t), y(t))","italic":true}]}
{{< /apfigure >}}

*Coordinate axes superimposed on the orbit of Earth.*

We can determine the functions for $x(t)$ and $y(t),$ thereby parameterizing the orbit of Earth around the Sun. The variable $t$ is called an independent parameter and, in this context, represents time relative to the beginning of each year.

A curve in the $(x,y)$ plane can be represented parametrically. The equations that are used to define the curve are called **parametric equations**.

{{< callout type="info" >}}
**Definition.** If $x$ and $y$ are continuous functions of $t$ on an interval $I,$ then the equations

$$x=x(t)\quad\text{and}\quad y=y(t)$$

are called parametric equations and $t$ is called the **parameter**. The set of points $(x,y)$ obtained as $t$ varies over the interval $I$ is called the graph of the parametric equations. The graph of parametric equations is called a **parametric curve** or *plane curve*, and is denoted by $C.$
{{< /callout >}}

Notice in this definition that $x$ and $y$ are used in two ways. The first is as functions of the independent variable $t.$ As $t$ varies over the interval $I,$ the functions $x(t)$ and $y(t)$ generate a set of ordered pairs $(x,y).$ This set of ordered pairs generates the graph of the parametric equations. In this second usage, to designate the ordered pairs, $x$ and $y$ are variables. It is important to distinguish the variables $x$ and $y$ from the functions $x(t)$ and $y(t).$

### Example: Graphing a Parametrically Defined Curve

Sketch the curves described by the following parametric equations:

a. $x(t)=t-1,\quad y(t)=2t+4,\quad -3\le t\le2$

b. $x(t)=t^2-3,\quad y(t)=2t+1,\quad -2\le t\le3$

c. $x(t)=4\cos t,\quad y(t)=4\sin t,\quad 0\le t\le2\pi$

**Solution**

a. To create a graph of this curve, first set up a table of values. Since the independent variable in both $x(t)$ and $y(t)$ is $t,$ let $t$ appear in the first column. Then $x(t)$ and $y(t)$ will appear in the second and third columns of the table.

| $t$ | $x(t)$ | $y(t)$ |
| :--- | :--- | :--- |
| $-3$ | $-4$ | $-2$ |
| $-2$ | $-3$ | $0$ |
| $-1$ | $-2$ | $2$ |
| $0$ | $-1$ | $4$ |
| $1$ | $0$ | $6$ |
| $2$ | $1$ | $8$ |

The second and third columns in this table provide a set of points to be plotted. The graph of these points appears below. The arrows on the graph indicate the **orientation** of the graph, that is, the direction that a point moves on the graph as $t$ varies from $-3$ to $2.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A line segment from (−4, −2), marked t = −3, through (−2, 2), marked t = −1, to (1, 8), marked t = 2, with arrows pointing up and to the right. The equations x(t) = t − 1, y(t) = 2t + 4, and −3 ≤ t ≤ 2 are written beside it.","xMin":-6,"xMax":6,"yMin":-3,"yMax":9,"unit":27,"grid":false,"tickLabels":true,"parametric":[{"x":"t-1","y":"2t+4","from":-3,"to":2,"orientation":[-1.5,0]}],"points":[{"at":[-4,-2]},{"at":[-2,2]},{"at":[1,8]}],"texts":[{"at":[-4.2,-2.9],"text":"t = −3","italic":true,"anchor":"middle"},{"at":[-2.3,1.85],"text":"t = −1","italic":true,"anchor":"end"},{"at":[1.3,7.85],"text":"t = 2","italic":true},{"at":[1.6,4.1],"text":"x(t) = t − 1","italic":true},{"at":[1.6,3.4],"text":"y(t) = 2t + 4","italic":true},{"at":[1.6,2.7],"text":"−3 ≤ t ≤ 2","italic":true}]}
{{< /apfigure >}}

*Graph of the plane curve described by the parametric equations in part a.*

b. To create a graph of this curve, again set up a table of values.

| $t$ | $x(t)$ | $y(t)$ |
| :--- | :--- | :--- |
| $-2$ | $1$ | $-3$ |
| $-1$ | $-2$ | $-1$ |
| $0$ | $-3$ | $1$ |
| $1$ | $-2$ | $3$ |
| $2$ | $1$ | $5$ |
| $3$ | $6$ | $7$ |

The second and third columns in this table give a set of points to be plotted (see the graph below). The first point on the graph (corresponding to $t=-2$) has coordinates $(1,-3),$ and the last point (corresponding to $t=3$) has coordinates $(6,7).$ As $t$ progresses from $-2$ to $3,$ the point on the curve travels along a parabola. The direction the point moves is again called the orientation and is indicated on the graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A parabola opening to the right, traced from (1, −3), marked t = −2, through its leftmost point (−3, 1), marked t = 0, to (6, 7), marked t = 3, with arrows pointing in that order. The equations x(t) = t² − 3, y(t) = 2t + 1, and −2 ≤ t ≤ 3 are written beside it.","xMin":-5.5,"xMax":7,"yMin":-5,"yMax":7.5,"unit":27,"grid":false,"tickLabels":true,"parametric":[{"x":"t^2-3","y":"2t+1","from":-2,"to":3,"orientation":[-1.1,2.25]}],"points":[{"at":[1,-3]},{"at":[-3,1]},{"at":[6,7]}],"texts":[{"at":[1.3,-3.15],"text":"t = −2","italic":true},{"at":[-3.3,0.85],"text":"t = 0","italic":true,"anchor":"end"},{"at":[6,6.1],"text":"t = 3","italic":true,"anchor":"middle"},{"at":[-5.3,6.0],"text":"x(t) = t² − 3","italic":true},{"at":[-5.3,5.3],"text":"y(t) = 2t + 1","italic":true},{"at":[-5.3,4.6],"text":"−2 ≤ t ≤ 3","italic":true}]}
{{< /apfigure >}}

*Graph of the plane curve described by the parametric equations in part b.*

c. In this case, use multiples of $\pi/6$ for $t$ and create another table of values:

| $t$ | $x(t)$ | $y(t)$ | $t$ | $x(t)$ | $y(t)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $4$ | $0$ | $\tfrac{7\pi}{6}$ | $-2\sqrt3\approx-3.5$ | $-2$ |
| $\tfrac{\pi}{6}$ | $2\sqrt3\approx3.5$ | $2$ | $\tfrac{4\pi}{3}$ | $-2$ | $-2\sqrt3\approx-3.5$ |
| $\tfrac{\pi}{3}$ | $2$ | $2\sqrt3\approx3.5$ | $\tfrac{3\pi}{2}$ | $0$ | $-4$ |
| $\tfrac{\pi}{2}$ | $0$ | $4$ | $\tfrac{5\pi}{3}$ | $2$ | $-2\sqrt3\approx-3.5$ |
| $\tfrac{2\pi}{3}$ | $-2$ | $2\sqrt3\approx3.5$ | $\tfrac{11\pi}{6}$ | $2\sqrt3\approx3.5$ | $-2$ |
| $\tfrac{5\pi}{6}$ | $-2\sqrt3\approx-3.5$ | $2$ | $2\pi$ | $4$ | $0$ |
| $\pi$ | $-4$ | $0$ | | | |

*Source note:* the source prints $y(t)=2$ at $t=\tfrac{7\pi}{6}$ and at $t=\tfrac{11\pi}{6};$ the sine is negative at both, so $y(t)=4\sin t=-2.$

The graph of this plane curve appears in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle of radius 4 centered at the origin, traced counterclockwise. The point (4, 0) is marked t = 0, (0, 4) is marked t = π/2, (−4, 0) is marked t = π, and (0, −4) is marked t = 3π/2. The equations x(t) = 4 cos t, y(t) = 4 sin t, and 0 ≤ t ≤ 2π are written beside it.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":30,"grid":false,"tickLabels":true,"xBareTicks":[-5,5],"xTickSides":[{"at":-4,"side":"sw"},{"at":4,"side":"se"}],"yTickSides":[{"at":4,"side":"nw"},{"at":-4,"side":"sw"}],"parametric":[{"x":"4cos(t)","y":"4sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}],"points":[{"at":[4,0]},{"at":[0,4]},{"at":[-4,0]},{"at":[0,-4]}],"texts":[{"at":[4.2,0.3],"text":"t = 0","italic":true},{"at":[0.25,4.3],"text":"t = π/2","italic":true},{"at":[-4.2,0.3],"text":"t = π","italic":true,"anchor":"end"},{"at":[0.25,-4.65],"text":"t = 3π/2","italic":true},{"at":[-5.4,5.0],"text":"x(t) = 4 cos t","italic":true},{"at":[-5.4,4.4],"text":"y(t) = 4 sin t","italic":true},{"at":[-5.4,3.8],"text":"0 ≤ t ≤ 2π","italic":true}]}
{{< /apfigure >}}

*Graph of the plane curve described by the parametric equations in part c.*

This is the graph of a circle with radius $4$ centered at the origin, with a counterclockwise orientation. The starting and ending points of the curve both have coordinates $(4,0).$

{{< multiplechoice
  question="Which graph is a sketch of the curve described by the parametric equations $x(t)=3t+2,$ $y(t)=t^2-1,$ $-3\le t\le2?$"
  mode="graph"
  answerIndex="2"
  hint="Make a table of values for $x(t)$ and $y(t)$ using $t$ values from $-3$ to $2.$"
>}}
{"ariaLabel":"A curve that opens upward, traced from (8, 3) down through (2, −1) and up to (−7, 8).","xMin":-8.5,"xMax":12,"yMin":-2.5,"yMax":8.5,"unit":17,"tickStep":2,"grid":false,"tickLabels":true,"parametric":[{"x":"2-3t","y":"t^2-1","from":-2,"to":3,"orientation":[-1.4,2]}],"points":[{"at":[8,3]},{"at":[2,-1]},{"at":[-7,8]}]}
===OPT===
{"ariaLabel":"A curve that opens upward, traced from (−4, 3) down through (2, −1) and up to (11, 8).","xMin":-8.5,"xMax":12,"yMin":-2.5,"yMax":8.5,"unit":17,"tickStep":2,"grid":false,"tickLabels":true,"parametric":[{"x":"3t+2","y":"t^2-1","from":-2,"to":3,"orientation":[-1.4,2]}],"points":[{"at":[-4,3]},{"at":[2,-1]},{"at":[11,8]}]}
===OPT===
{"ariaLabel":"A curve that opens upward, traced from (−7, 8) down through (2, −1) and up to (8, 3).","xMin":-8.5,"xMax":12,"yMin":-2.5,"yMax":8.5,"unit":17,"tickStep":2,"grid":false,"tickLabels":true,"parametric":[{"x":"3t+2","y":"t^2-1","from":-3,"to":2,"orientation":[-2,1.4]}],"points":[{"at":[-7,8]},{"at":[2,-1]},{"at":[8,3]}]}
===OPT===
{"ariaLabel":"A curve that opens upward, traced from (11, 8) down through (2, −1) and up to (−4, 3).","xMin":-8.5,"xMax":12,"yMin":-2.5,"yMax":8.5,"unit":17,"tickStep":2,"grid":false,"tickLabels":true,"parametric":[{"x":"2-3t","y":"t^2-1","from":-3,"to":2,"orientation":[-2,1.4]}],"points":[{"at":[11,8]},{"at":[2,-1]},{"at":[-4,3]}]}
{{< /multiplechoice >}}

## Eliminating the Parameter

To better understand the graph of a curve represented parametrically, it is useful to rewrite the two equations as a single equation relating the variables $x$ and $y.$ Then we can apply any previous knowledge of equations of curves in the plane to identify the curve. For example, the equations describing the plane curve in part b. of the example above are

$$x(t)=t^2-3,\quad y(t)=2t+1,\quad -2\le t\le3.$$

Solving the second equation for $t$ gives

$$t=\tfrac{y-1}{2}.$$

This can be substituted into the first equation:

$$x=\left(\tfrac{y-1}{2}\right)^2-3=\tfrac{y^2-2y+1}{4}-3=\tfrac{y^2-2y-11}{4}.$$

This equation describes $x$ as a function of $y.$ These steps give an example of *eliminating the parameter*. The graph of this function is a parabola opening to the right. Recall that the plane curve started at $(1,-3)$ and ended at $(6,7).$ These terminations were due to the restriction on the parameter $t.$

### Example: Eliminating the Parameter

Eliminate the parameter for each of the plane curves described by the following parametric equations and describe the resulting graph.

a. $x(t)=\sqrt{2t+4},\quad y(t)=2t+1,\quad -2\le t\le6$

b. $x(t)=4\cos t,\quad y(t)=3\sin t,\quad 0\le t\le2\pi$

**Solution**

a. To eliminate the parameter, we can solve either of the equations for $t.$ For example, solving the first equation for $t$ gives

$$
\begin{array}{rcl}
x &=& \sqrt{2t+4} \\[4pt]
x^2 &=& 2t+4 \\[4pt]
x^2-4 &=& 2t \\[4pt]
t &=& \tfrac{x^2-4}{2}.
\end{array}
$$

Note that when we square both sides it is important to observe that $x\ge0.$ Substituting $t=\tfrac{x^2-4}{2}$ into $y(t)$ yields

$$
\begin{array}{rcl}
y(t) &=& 2t+1 \\[4pt]
y &=& 2\left(\tfrac{x^2-4}{2}\right)+1 \\[4pt]
y &=& x^2-4+1 \\[4pt]
y &=& x^2-3.
\end{array}
$$

This is the equation of a parabola opening upward. There is, however, a domain restriction because of the limits on the parameter $t.$ When $t=-2,$ $x=\sqrt{2(-2)+4}=0,$ and when $t=6,$ $x=\sqrt{2(6)+4}=4.$ The graph of this plane curve follows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The right half of a parabola opening upward, traced from (0, −3), marked t = −2, through (2, 1), marked t = 0, (2√2, 5), marked t = 2, and (2√3, 9), marked t = 4, to (4, 13), marked t = 6, with an arrow pointing up and to the right. The equations x(t) = √(2t + 4), y(t) = 2t + 1, and −2 ≤ t ≤ 6 are written beside it.","xMin":-1.5,"xMax":5.5,"yMin":-5,"yMax":14.5,"xUnit":42,"yUnit":20,"grid":false,"tickLabels":true,"yTickStep":2,"parametric":[{"x":"sqrt(2t+4)","y":"2t+1","from":-2,"to":6,"orientation":[1]}],"points":[{"at":[0,-3]},{"at":[2,1]},{"at":[2.8284,5]},{"at":[3.4641,9]},{"at":[4,13]}],"texts":[{"at":[0.25,-3.9],"text":"t = −2","italic":true},{"at":[2.25,0.6],"text":"t = 0","italic":true},{"at":[3.05,4.7],"text":"t = 2","italic":true},{"at":[3.7,8.7],"text":"t = 4","italic":true},{"at":[4.2,12.7],"text":"t = 6","italic":true},{"at":[0.3,12.2],"text":"x(t) = √(2t + 4)","italic":true},{"at":[0.3,11.1],"text":"y(t) = 2t + 1","italic":true},{"at":[0.3,10.0],"text":"−2 ≤ t ≤ 6","italic":true}]}
{{< /apfigure >}}

*Graph of the plane curve described by the parametric equations in part a.*

b. Sometimes it is necessary to be a bit creative in eliminating the parameter. The parametric equations for this example are

$$x(t)=4\cos t\quad\text{and}\quad y(t)=3\sin t.$$

Solving either equation for $t$ directly is not advisable because sine and cosine are not one-to-one functions. However, dividing the first equation by $4$ and the second equation by $3$ (and suppressing the $t$) gives us

$$\cos t=\tfrac{x}{4}\quad\text{and}\quad\sin t=\tfrac{y}{3}.$$

Now use the Pythagorean identity $\cos^2t+\sin^2t=1$ and replace the expressions for $\sin t$ and $\cos t$ with the equivalent expressions in terms of $x$ and $y.$ This gives

$$
\begin{array}{rcl}
\left(\tfrac{x}{4}\right)^2+\left(\tfrac{y}{3}\right)^2 &=& 1 \\[4pt]
\tfrac{x^2}{16}+\tfrac{y^2}{9} &=& 1.
\end{array}
$$

This is the equation of a horizontal ellipse centered at the origin, with semimajor axis $4$ and semiminor axis $3$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse centered at the origin, reaching from −4 to 4 on the x-axis and from −3 to 3 on the y-axis, traced counterclockwise. The point (4, 0) is marked t = 0, (0, 3) is marked t = π/2, (−4, 0) is marked t = π, and (0, −3) is marked t = 3π/2. The equations x(t) = 4 cos t, y(t) = 3 sin t, and 0 ≤ t ≤ 2π are written beside it.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":30,"grid":false,"tickLabels":true,"xBareTicks":[-5,5],"xTickSides":[{"at":-4,"side":"sw"},{"at":4,"side":"se"}],"yTickSides":[{"at":3,"side":"nw"},{"at":-3,"side":"sw"}],"parametric":[{"x":"4cos(t)","y":"3sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}],"points":[{"at":[4,0]},{"at":[0,3]},{"at":[-4,0]},{"at":[0,-3]}],"texts":[{"at":[4.2,0.3],"text":"t = 0","italic":true},{"at":[0.25,3.3],"text":"t = π/2","italic":true},{"at":[-4.2,0.3],"text":"t = π","italic":true,"anchor":"end"},{"at":[0.25,-3.65],"text":"t = 3π/2","italic":true},{"at":[-5.4,5.0],"text":"x(t) = 4 cos t","italic":true},{"at":[-5.4,4.4],"text":"y(t) = 3 sin t","italic":true},{"at":[-5.4,3.8],"text":"0 ≤ t ≤ 2π","italic":true}]}
{{< /apfigure >}}

*Graph of the plane curve described by the parametric equations in part b.*

As $t$ progresses from $0$ to $2\pi,$ a point on the curve traverses the ellipse once, in a counterclockwise direction. Recall from the section opener that the orbit of Earth around the Sun is also elliptical. This is a perfect example of using parameterized curves to model a real-world phenomenon.

{{< fillin
  question="Eliminate the parameter for the plane curve defined by the following parametric equations and describe the resulting graph: $x(t)=2+\tfrac{3}{t},$ $y(t)=t-1,$ $2\le t\le6.$ Enter the rectangular equation."
  answer="x=2+\frac{3}{y+1}"
  answerDisplay="$x=2+\tfrac{3}{y+1},$ or $y=-1+\tfrac{3}{x-2}.$ This equation describes a portion of a rectangular hyperbola centered at $(2,-1).$"
  hint="Solve one of the equations for $t$ and substitute into the other equation."
>}}

So far we have seen the method of eliminating the parameter, assuming we know a set of parametric equations that describe a plane curve. What if we would like to start with the equation of a curve and determine a pair of parametric equations for that curve? This is certainly possible, and in fact it is possible to do so in many different ways for a given curve. The process is known as **parameterization of a curve**.

### Example: Parameterizing a Curve

Find two different pairs of parametric equations to represent the graph of $y=2x^2-3.$

**Solution**

First, it is always possible to parameterize a curve by defining $x(t)=t,$ then replacing $x$ with $t$ in the equation for $y(t).$ This gives the parameterization

$$x(t)=t,\quad y(t)=2t^2-3.$$

Since there is no restriction on the domain in the original graph, there is no restriction on the values of $t.$

We have complete freedom in the choice for the second parameterization. For example, we can choose $x(t)=3t-2.$ The only thing we need to check is that there are no restrictions imposed on $x;$ that is, the range of $x(t)$ is all real numbers. This is the case for $x(t)=3t-2.$ Now since $y=2x^2-3,$ we can substitute $x(t)=3t-2$ for $x.$ This gives

$$
\begin{array}{rcl}
y(t) &=& 2(3t-2)^2-3 \\[4pt]
&=& 2(9t^2-12t+4)-3 \\[4pt]
&=& 18t^2-24t+8-3 \\[4pt]
&=& 18t^2-24t+5.
\end{array}
$$

Therefore, a second parameterization of the curve can be written as

$$x(t)=3t-2\quad\text{and}\quad y(t)=18t^2-24t+5.$$

{{< fillin
  question="Find two different sets of parametric equations to represent the graph of $y=x^2+2x.$ For the first set, with $x(t)=t,$ enter $y(t).$"
  answer="t^2+2t"
  answerDisplay="$y(t)=t^2+2t$"
  hint="Follow the steps in the example above. Remember we have freedom in choosing the parameterization for $x(t).$"
>}}

{{< fillin
  question="Find two different sets of parametric equations to represent the graph of $y=x^2+2x.$ For the second set, with $x(t)=2t-3,$ enter $y(t)$ in expanded form."
  answer="4t^2-8t+3"
  answerForm="expanded no-like-terms"
  answerDisplay="$y(t)=(2t-3)^2+2(2t-3)=4t^2-8t+3.$ There are, in fact, an infinite number of possibilities."
  hint="Substitute the expression for $x(t)$ for every $x$ in the equation, then multiply out and combine like terms."
>}}

## Cycloids and Other Parametric Curves

Imagine going on a bicycle ride through the country. The tires stay in contact with the road and rotate in a predictable pattern. Now suppose a very determined ant is tired after a long day and wants to get home. So he hangs onto the side of the tire and gets a free ride. The path that this ant travels down a straight road is called a **cycloid** (see the graph below). A cycloid generated by a circle (or bicycle wheel) of radius $a$ is given by the parametric equations

$$x(t)=a(t-\sin t),\quad y(t)=a(1-\cos t).$$

To see why this is true, consider the path that the center of the wheel takes. The center moves along the $x$-axis at a constant height equal to the radius of the wheel. If the radius is $a,$ then the coordinates of the center can be given by the equations

$$x(t)=at,\quad y(t)=a$$

for any value of $t.$ Next, consider the ant, which rotates around the center along a circular path. If the bicycle is moving from left to right then the wheels are rotating in a clockwise direction. A possible parameterization of the circular motion of the ant (relative to the center of the wheel) is given by

$$x(t)=-a\sin t,\quad y(t)=-a\cos t.$$

(The negative sign is needed to reverse the orientation of the curve. If the negative sign were not there, we would have to imagine the wheel rotating counterclockwise.) Adding these equations together gives the equations for the cycloid.

$$x(t)=a(t-\sin t),\quad y(t)=a(1-\cos t).$$

*Source note:* the motion is clockwise with the negative signs and without them. The signs set the starting point: at $t=0$ the ant is at the bottom of the wheel with them, and at the top without them.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Six positions of a wheel rolling along the x-axis, each a circle with its center and one point of its rim marked and joined by a radius. The marked point draws two equal arches: the first rises from the road, reaches the height of the wheel’s diameter, and comes down to touch the road in a sharp point at the origin, where the second arch begins.","xMin":-7.6,"xMax":7.6,"yMin":-0.6,"yMax":2.4,"unit":36,"maxWidth":560,"grid":false,"circles":[{"at":[-6.2832,1],"r":1},{"at":[-3.7699,1],"r":1},{"at":[-1.2566,1],"r":1},{"at":[1.2566,1],"r":1},{"at":[3.7699,1],"r":1},{"at":[6.2832,1],"r":1}],"segments":[{"from":[-6.2832,1],"to":[-6.2832,0.0]},{"from":[-3.7699,1],"to":[-4.3577,1.809]},{"from":[-1.2566,1],"to":[-0.3056,0.691]},{"from":[1.2566,1],"to":[0.3056,0.691]},{"from":[3.7699,1],"to":[4.3577,1.809]},{"from":[6.2832,1],"to":[6.2832,0.0]}],"points":[{"at":[-6.2832,1]},{"at":[-3.7699,1]},{"at":[-1.2566,1]},{"at":[1.2566,1]},{"at":[3.7699,1]},{"at":[6.2832,1]},{"at":[-6.2832,0.0]},{"at":[-4.3577,1.809]},{"at":[-0.3056,0.691]},{"at":[0.3056,0.691]},{"at":[4.3577,1.809]},{"at":[6.2832,0.0]}],"parametric":[{"x":"t-sin(t)","y":"1-cos(t)","from":"-2pi","to":"2pi"}]}
{{< /apfigure >}}

*A wheel traveling along a road without slipping; the point on the edge of the wheel traces out a cycloid.*

Now suppose that the bicycle wheel doesn’t travel along a straight road but instead moves along the inside of a larger wheel, as in the graph below. In this graph, the small circle is traveling around the largest circle in a counterclockwise direction. A point on the edge of the small circle traces out the four-pointed graph, which is called a **hypocycloid**.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two circles centered at the origin, of radius 4 and radius 3; an arrow on the inner one points counterclockwise. A small circle of radius 1 has its center on the circle of radius 3, in the first quadrant, and touches the circle of radius 4 from inside. A point of the small circle’s edge, joined to its center, lies on a four-pointed star with points at (4, 0), (0, 4), (−4, 0), and (0, −4) and sides that curve inward. The equations x(t) = 3 cos t + cos 3t and y(t) = 3 sin t − sin 3t are written above.","xMin":-7.5,"xMax":7.5,"yMin":-7.5,"yMax":7.5,"unit":26,"maxWidth":420,"grid":false,"tickLabels":true,"xBareTicks":[-5,-3,3,5],"yBareTicks":[-3,3],"xTickSides":[{"at":-4,"side":"sw"},{"at":4,"side":"se"}],"yTickSides":[{"at":4,"side":"nw"},{"at":-4,"side":"sw"}],"circles":[{"at":[0,0],"r":4},{"at":[2.1213,2.1213],"r":1}],"parametric":[{"x":"3cos(t)","y":"3sin(t)","from":0,"to":"2pi","orientation":["2pi/3"]},{"x":"3cos(t)+cos(3t)","y":"3sin(t)-sin(3t)","from":0,"to":"2pi"}],"segments":[{"from":[2.1213,2.1213],"to":[1.4142,1.4142]}],"points":[{"at":[2.1213,2.1213]},{"at":[1.4142,1.4142]}],"texts":[{"at":[1.2,5.9],"text":"x(t) = 3 cos t + cos 3t","italic":true},{"at":[1.2,5.2],"text":"y(t) = 3 sin t − sin 3t","italic":true}]}
{{< /apfigure >}}

*Graph of the hypocycloid described by the parametric equations shown.*

The general parametric equations for a hypocycloid are

$$
\begin{array}{l}
x(t)=(a-b)\cos t+b\cos\left(\tfrac{a-b}{b}\,t\right) \\[4pt]
y(t)=(a-b)\sin t-b\sin\left(\tfrac{a-b}{b}\,t\right).
\end{array}
$$

These equations are a bit more complicated, but the derivation is somewhat similar to the equations for the cycloid. In this case we assume the radius of the larger circle is $a$ and the radius of the smaller circle is $b.$ Then the center of the wheel travels along a circle of radius $a-b.$ This fact explains the first term in each equation above. The period of the second trigonometric function in both $x(t)$ and $y(t)$ is equal to $\tfrac{2\pi b}{a-b}.$

The ratio $\tfrac{a}{b}$ is related to the number of **cusps** on the graph (cusps are the corners or pointed ends of the graph), as illustrated in the graphs below. This ratio can lead to some very interesting graphs, depending on whether or not the ratio is rational. The graph above corresponds to $a=4$ and $b=1.$ The result is a hypocycloid with four cusps. The graphs below show some other possibilities. The last two hypocycloids have irrational values for $\tfrac{a}{b}.$ In these cases the hypocycloids have an infinite number of cusps, so they never return to their starting point. Such a curve comes as close as you please to every point of a ring inside the larger circle, although it does not pass through every point of the ring.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Eight hypocycloids, each inside a dashed circle. For a/b = 3, 4, and 5 the curve is a star with three, four, and five points whose sides curve inward and do not cross. For a/b = 5/3, 7/3, and 8/3 the stars have five, seven, and eight points and their sides cross each other. For a/b = π and a/b = √2 many overlapping arcs fill a ring and leave a smaller round opening in the middle.","xMin":0.3,"xMax":8.5,"yMin":0.4,"yMax":9.7,"unit":58,"maxWidth":520,"grid":false,"xAxis":false,"yAxis":false,"circles":[{"at":[1.5,8.2],"r":1,"dashed":true},{"at":[4.4,8.2],"r":1,"dashed":true},{"at":[7.3,8.2],"r":1,"dashed":true},{"at":[1.5,4.9],"r":1,"dashed":true},{"at":[4.4,4.9],"r":1,"dashed":true},{"at":[7.3,4.9],"r":1,"dashed":true},{"at":[2.95,1.6],"r":1,"dashed":true},{"at":[5.85,1.6],"r":1,"dashed":true}],"parametric":[{"x":"1.5+(1-1/3)cos(t)+(1/3)cos((3-1)t)","y":"8.2+(1-1/3)sin(t)-(1/3)sin((3-1)t)","from":0,"to":"2pi"},{"x":"4.4+(1-1/4)cos(t)+(1/4)cos((4-1)t)","y":"8.2+(1-1/4)sin(t)-(1/4)sin((4-1)t)","from":0,"to":"2pi"},{"x":"7.3+(1-1/5)cos(t)+(1/5)cos((5-1)t)","y":"8.2+(1-1/5)sin(t)-(1/5)sin((5-1)t)","from":0,"to":"2pi"},{"x":"1.5+(1-1/(5/3))cos(t)+(1/(5/3))cos(((5/3)-1)t)","y":"4.9+(1-1/(5/3))sin(t)-(1/(5/3))sin(((5/3)-1)t)","from":0,"to":"6pi"},{"x":"4.4+(1-1/(7/3))cos(t)+(1/(7/3))cos(((7/3)-1)t)","y":"4.9+(1-1/(7/3))sin(t)-(1/(7/3))sin(((7/3)-1)t)","from":0,"to":"6pi"},{"x":"7.3+(1-1/(8/3))cos(t)+(1/(8/3))cos(((8/3)-1)t)","y":"4.9+(1-1/(8/3))sin(t)-(1/(8/3))sin(((8/3)-1)t)","from":0,"to":"6pi"},{"x":"2.95+(1-1/pi)cos(t)+(1/pi)cos((pi-1)t)","y":"1.6+(1-1/pi)sin(t)-(1/pi)sin((pi-1)t)","from":0,"to":"14pi"},{"x":"5.85+(1-1/sqrt(2))cos(t)+(1/sqrt(2))cos((sqrt(2)-1)t)","y":"1.6+(1-1/sqrt(2))sin(t)-(1/sqrt(2))sin((sqrt(2)-1)t)","from":0,"to":"34pi"}],"segments":[{"from":[0.5,8.2],"to":[2.5,8.2],"faint":true},{"from":[1.5,7.199999999999999],"to":[1.5,9.2],"faint":true},{"from":[3.4000000000000004,8.2],"to":[5.4,8.2],"faint":true},{"from":[4.4,7.199999999999999],"to":[4.4,9.2],"faint":true},{"from":[6.3,8.2],"to":[8.3,8.2],"faint":true},{"from":[7.3,7.199999999999999],"to":[7.3,9.2],"faint":true},{"from":[0.5,4.9],"to":[2.5,4.9],"faint":true},{"from":[1.5,3.9000000000000004],"to":[1.5,5.9],"faint":true},{"from":[3.4000000000000004,4.9],"to":[5.4,4.9],"faint":true},{"from":[4.4,3.9000000000000004],"to":[4.4,5.9],"faint":true},{"from":[6.3,4.9],"to":[8.3,4.9],"faint":true},{"from":[7.3,3.9000000000000004],"to":[7.3,5.9],"faint":true},{"from":[1.9500000000000002,1.6],"to":[3.95,1.6],"faint":true},{"from":[2.95,0.6000000000000001],"to":[2.95,2.6],"faint":true},{"from":[4.85,1.6],"to":[6.85,1.6],"faint":true},{"from":[5.85,0.6000000000000001],"to":[5.85,2.6],"faint":true}],"texts":[{"at":[1.5,9.42],"text":"a/b = 3","italic":true,"anchor":"middle"},{"at":[4.4,9.42],"text":"a/b = 4","italic":true,"anchor":"middle"},{"at":[7.3,9.42],"text":"a/b = 5","italic":true,"anchor":"middle"},{"at":[1.5,6.12],"text":"a/b = 5/3","italic":true,"anchor":"middle"},{"at":[4.4,6.12],"text":"a/b = 7/3","italic":true,"anchor":"middle"},{"at":[7.3,6.12],"text":"a/b = 8/3","italic":true,"anchor":"middle"},{"at":[2.95,2.82],"text":"a/b = π","italic":true,"anchor":"middle"},{"at":[5.85,2.82],"text":"a/b = √2","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Graph of various hypocycloids corresponding to different values of $a/b.$*

*Source note:* the source calls the curves for $a/b=\pi$ and $a/b=\sqrt2$ “space-filling curves.” They are not: a space-filling curve passes through every point of a region, and these leave out points of the ring.

### Student Project: The Witch of Agnesi

Many plane curves in mathematics are named after the people who first investigated them, like the folium of Descartes or the spiral of Archimedes. However, perhaps the strangest name for a curve is the **witch of Agnesi**. Why a witch?

Maria Gaetana Agnesi (1718–1799) was one of the few recognized women mathematicians of eighteenth-century Italy. She wrote a popular book on analytic geometry, published in 1748, which included an interesting curve that had been studied by Fermat in 1630. The mathematician Guido Grandi showed in 1703 how to construct this curve, which he later called the “versoria,” a Latin term for a rope used in sailing. Agnesi used the Italian term for this rope, “versiera,” but in Italian the same word can also mean a “female goblin.” When Agnesi’s book was translated into English in 1801, the translator used the term “witch” for the curve, instead of rope. The name “witch of Agnesi” has stuck ever since.

*Source note:* the source says that “versiera” means a “female goblin” in Latin; the word is Italian, as the sentence itself says.

The witch of Agnesi is a curve defined as follows: Start with a circle of radius $a$ so that the points $(0,0)$ and $(0,2a)$ are points on the circle (see the graph below). Let $O$ denote the origin. Choose any other point $A$ on the circle, and draw the secant line $OA.$ Let $B$ denote the point at which the line $OA$ intersects the horizontal line through $(0,2a).$ The vertical line through $B$ intersects the horizontal line through $A$ at the point $P.$ As the point $A$ varies, the path that the point $P$ travels is the witch of Agnesi curve for the given circle.

Witch of Agnesi curves have applications in physics, including modeling water waves and distributions of spectral lines. In probability theory, the curve describes the probability density function of the Cauchy distribution. In this project you will parameterize these curves.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle that touches the x-axis at the origin O, with its top at (0, 2a), and a horizontal line through (0, 2a). A line from O crosses the circle again at A and meets the horizontal line at B. A horizontal line through A and a vertical line through B meet at P. A bell-shaped curve, symmetric about the y-axis, has its highest point at (0, 2a) and falls on both sides, passing through P.","xMin":-4.6,"xMax":4.6,"yMin":-0.8,"yMax":2.8,"unit":52,"maxWidth":520,"grid":false,"circles":[{"at":[0,1],"r":1}],"parametric":[{"x":"2cot(t)","y":"2(sin(t))^2","from":0.4182,"to":2.7234}],"segments":[{"from":[-4.5,2],"to":[4.5,2]},{"from":[0,0],"to":[3.75,2.5]},{"from":[0.9231,0.6154],"to":[4.5,0.6154]},{"from":[3,-0.5],"to":[3,2.5]}],"points":[{"at":[0,0]},{"at":[0,2]},{"at":[0.9231,0.6154]},{"at":[3,2]},{"at":[3,0.6154]}],"texts":[{"at":[0.08,2.17],"text":"(0, 2a)","italic":true},{"at":[-0.2,-0.3],"text":"O","italic":true,"anchor":"end"},{"at":[0.82,0.72],"text":"A","italic":true,"anchor":"end"},{"at":[2.88,2.12],"text":"B","italic":true,"anchor":"end"},{"at":[3.1,0.75],"text":"P","italic":true}]}
{{< /apfigure >}}

*As the point $A$ moves around the circle, the point $P$ traces out the witch of Agnesi curve for the given circle.*

1. On the figure, label the following points, lengths, and angle:

   a. $C$ is the point on the $x$-axis with the same $x$-coordinate as $A.$

   b. $x$ is the $x$-coordinate of $P,$ and $y$ is the $y$-coordinate of $P.$

   c. $E$ is the point $(0,a).$

   d. $F$ is the point on the line segment $OA$ such that the line segment $EF$ is perpendicular to the line segment $OA.$

   e. $b$ is the distance from $O$ to $F.$

   f. $c$ is the distance from $F$ to $A.$

   g. $d$ is the distance from $O$ to $B.$

   h. $\theta$ is the measure of angle $\angle COA.$

   The goal of this project is to parameterize the witch using $\theta$ as a parameter. To do this, write equations for $x$ and $y$ in terms of only $\theta.$
2. Show that $d=\tfrac{2a}{\sin\theta}.$
3. Note that $x=d\cos\theta.$ Show that $x=2a\cot\theta.$ When you do this, you will have parameterized the $x$-coordinate of the curve with respect to $\theta.$ If you can get a similar equation for $y,$ you will have parameterized the curve.
4. In terms of $\theta,$ what is the angle $\angle EOA?$
5. Show that $b+c=2a\cos\left(\tfrac{\pi}{2}-\theta\right).$
6. Show that $y=2a\cos\left(\tfrac{\pi}{2}-\theta\right)\sin\theta.$
7. Show that $y=2a\sin^2\theta.$ You have now parameterized the $y$-coordinate of the curve with respect to $\theta.$
8. Conclude that a parameterization of the given witch curve is

   $$x=2a\cot\theta,\quad y=2a\sin^2\theta,\quad 0<\theta<\pi.$$

   *Source note:* the source lets $\theta$ run over all real numbers, but $\cot\theta$ is undefined at the multiples of $\pi.$ The angle $\angle COA$ lies between $0$ and $\pi,$ and that interval traces the whole curve once.
9. Use your parameterization to show that the given witch curve is the graph of the function $f(x)=\tfrac{8a^3}{x^2+4a^2}.$

### Student Project: Travels with My Ant: The Curtate and Prolate Cycloids

Earlier in this section, we looked at the parametric equations for a cycloid, which is the path a point on the edge of a wheel traces as the wheel rolls along a straight path. In this project we look at two different variations of the cycloid, called the curtate and prolate cycloids.

First, let’s revisit the derivation of the parametric equations for a cycloid. Recall that we considered a tenacious ant trying to get home by hanging onto the edge of a bicycle tire. We have assumed the ant climbed onto the tire at the very edge, where the tire touches the ground. As the wheel rolls, the ant moves with the edge of the tire (see panel (a) below).

As we have discussed, we have a lot of flexibility when parameterizing a curve. In this case we let our parameter $t$ represent the angle the tire has rotated through. Looking at panel (b) below, we see that after the tire has rotated through an angle of $t,$ the position of the center of the wheel, $C=(x_C,y_C),$ is given by

$$x_C=at\quad\text{and}\quad y_C=a.$$

Furthermore, letting $A=(x_A,y_A)$ denote the position of the ant, we note that

$$x_C-x_A=a\sin t\quad\text{and}\quad y_C-y_A=a\cos t.$$

Then

$$
\begin{array}{l}
x_A=x_C-a\sin t=at-a\sin t=a(t-\sin t) \\[4pt]
y_A=y_C-a\cos t=a-a\cos t=a(1-\cos t).
\end{array}
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel with eight spokes stands on the x-axis at the origin; the point A at the end of its lowest spoke is at the origin. To the right, past an arrow, the same wheel has rolled along the axis, and A is now near the top of the rim, above and to the left of the wheel’s center.","caption":"(a)","xMin":-1.4,"xMax":4.1,"yMin":-0.8,"yMax":2.5,"unit":58,"maxWidth":420,"grid":false,"circles":[{"at":[0,1],"r":1},{"at":[2.6,1],"r":1}],"segments":[{"from":[0.0,0.0],"to":[0.0,2.0]},{"from":[-0.7071,0.2929],"to":[0.7071,1.7071]},{"from":[-1.0,1.0],"to":[1.0,1.0]},{"from":[-0.7071,1.7071],"to":[0.7071,0.2929]},{"from":[2.0845,1.8569],"to":[3.1155,0.1431]},{"from":[2.8414,1.9704],"to":[2.3586,0.0296]},{"from":[3.4569,1.5155],"to":[1.7431,0.4845]},{"from":[3.5704,0.7586],"to":[1.6296,1.2414]},{"from":[1.1,1],"to":[1.5,1],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[2.0845,1.8569]}],"texts":[{"at":[0.16,-0.33],"text":"A","italic":true},{"at":[1.9845,1.9769],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel with center C resting on the x-axis to the right of the origin O. The point A is on the rim, to the left of C and a little below it. A right triangle joins A, C, and the point directly below C at the height of A; its hypotenuse is labeled a and its angle at C is labeled t. Dashed lines mark the coordinates of A, x sub A and y sub A, and of C, x sub C and y sub C, on the axes.","caption":"(b)","xMin":-0.6,"xMax":2.75,"yMin":-0.6,"yMax":2.35,"unit":110,"maxWidth":440,"grid":false,"xTickOffset":2,"yTickOffset":7,"xMarks":[{"at":0.301,"label":"x"},{"at":1.25,"label":"x"}],"yMarks":[{"at":1,"label":"y"},{"at":0.6847,"label":"y"}],"circles":[{"at":[1.25,1],"r":1}],"segments":[{"from":[0,1],"to":[1.25,1],"dashed":true},{"from":[0,0.6847],"to":[0.301,0.6847],"dashed":true},{"from":[0.301,0.6847],"to":[0.301,0],"dashed":true},{"from":[1.25,0.6847],"to":[1.25,0],"dashed":true},{"from":[0.301,0.6847],"to":[1.25,1]},{"from":[0.301,0.6847],"to":[1.25,0.6847]},{"from":[1.25,1],"to":[1.25,0.6847]}],"points":[{"at":[1.25,1]},{"at":[0.301,0.6847]},{"at":[0,0]}],"texts":[{"at":[1.31,1.08],"text":"C","italic":true},{"at":[-0.1,-0.19],"text":"O","italic":true,"anchor":"end"},{"at":[0.396,-0.1818],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[1.345,-0.1818],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.9218],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.6065],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[0.521,0.86],"text":"a","italic":true},{"at":[1.141,0.76],"text":"t","italic":true},{"at":[0.251,0.5347],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The ant clings to the edge of the bicycle tire as the tire rolls along the ground. (b) Using geometry to determine the position of the ant after the tire has rotated through an angle of $t.$*

Note that these are the same parametric representations we had before, but we have now assigned a physical meaning to the parametric variable $t.$

After a while the ant is getting dizzy from going round and round on the edge of the tire. So he climbs up one of the spokes toward the center of the wheel. By climbing toward the center of the wheel, the ant has changed his path of motion. The new path has less up-and-down motion and is called a **curtate cycloid** (see the graphs below). As shown in the figure, we let $b$ denote the distance along the spoke from the center of the wheel to the ant. As before, we let $t$ represent the angle the tire has rotated through. Additionally, we let $C=(x_C,y_C)$ represent the position of the center of the wheel and $A=(x_A,y_A)$ represent the position of the ant.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel with eight spokes stands on the x-axis at the origin; the point A is part of the way along its lowest spoke, above the origin. To the right, past an arrow, the same wheel has rolled along the axis, and A is on the same spoke, now above and to the left of the wheel’s center.","caption":"(a)","xMin":-1.4,"xMax":4.1,"yMin":-0.8,"yMax":2.5,"unit":58,"maxWidth":420,"grid":false,"circles":[{"at":[0,1],"r":1},{"at":[2.6,1],"r":1}],"segments":[{"from":[0.0,0.0],"to":[0.0,2.0]},{"from":[-0.7071,0.2929],"to":[0.7071,1.7071]},{"from":[-1.0,1.0],"to":[1.0,1.0]},{"from":[-0.7071,1.7071],"to":[0.7071,0.2929]},{"from":[2.0845,1.8569],"to":[3.1155,0.1431]},{"from":[2.8414,1.9704],"to":[2.3586,0.0296]},{"from":[3.4569,1.5155],"to":[1.7431,0.4845]},{"from":[3.5704,0.7586],"to":[1.6296,1.2414]},{"from":[1.1,1],"to":[1.5,1],"arrows":"end"}],"points":[{"at":[0,0.4]},{"at":[2.2907,1.5141]}],"texts":[{"at":[0.08,0.2],"text":"A","italic":true},{"at":[2.6707,1.5941],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A smooth wave that stays above the x-axis, lowest on the y-axis and highest half a turn of the wheel later. A dashed wheel resting on the x-axis has its center joined to the point A on the wave, which lies directly to the right of the center, inside the wheel. The distance from the center down to the axis is labeled a, and the distance from the center to A is labeled b.","caption":"(b)","xMin":-1.6,"xMax":6.6,"yMin":-0.6,"yMax":2.4,"unit":46,"maxWidth":480,"grid":false,"parametric":[{"x":"t-0.6sin(t)","y":"1-0.6cos(t)","from":-1.9,"to":6.1}],"circles":[{"at":[4.7124,1],"r":1,"dashed":true}],"segments":[{"from":[4.7124,0],"to":[4.7124,1]},{"from":[4.7124,1],"to":[5.3124,1.0]}],"points":[{"at":[4.7124,1]},{"at":[5.3124,1.0]},{"at":[0,0]}],"texts":[{"at":[4.5924,0.42],"text":"a","italic":true,"anchor":"end"},{"at":[4.9324,0.68],"text":"b","italic":true},{"at":[5.4324,1.08],"text":"A","italic":true},{"at":[-0.22,-0.4],"text":"O","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel with center C resting on the x-axis to the right of the origin O. The point A is inside the wheel, to the left of C and below it. A right triangle joins A, C, and the point directly below C at the height of A; its hypotenuse is labeled b and its angle at C is marked with an arc and labeled t. The distance from C down to the x-axis is labeled a. Dashed lines mark the coordinates of A, x sub A and y sub A, and of C, x sub C and y sub C, on the axes.","caption":"(c)","xMin":-0.6,"xMax":2.75,"yMin":-0.6,"yMax":2.35,"unit":110,"maxWidth":440,"grid":false,"xTickOffset":2,"yTickOffset":7,"xMarks":[{"at":0.5295,"label":"x"},{"at":1.05,"label":"x"}],"yMarks":[{"at":1,"label":"y"},{"at":0.7015,"label":"y"}],"circles":[{"at":[1.05,1],"r":1}],"segments":[{"from":[0,1],"to":[1.05,1],"dashed":true},{"from":[0,0.7015],"to":[0.5295,0.7015],"dashed":true},{"from":[0.5295,0.7015],"to":[0.5295,0],"dashed":true},{"from":[1.05,0.7015],"to":[1.05,0],"dashed":true},{"from":[0.5295,0.7015],"to":[1.05,1]},{"from":[0.5295,0.7015],"to":[1.05,0.7015]},{"from":[1.05,1],"to":[1.05,0.7015]}],"parametric":[{"x":"1.05+0.14cos(t)","y":"1+0.14sin(t)","from":3.6624,"to":4.7124}],"points":[{"at":[1.05,1]},{"at":[0.5295,0.7015]},{"at":[0,0]}],"texts":[{"at":[1.11,1.08],"text":"C","italic":true},{"at":[-0.1,-0.19],"text":"O","italic":true,"anchor":"end"},{"at":[0.6245,-0.1818],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[1.145,-0.1818],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.9218],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.6233],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[0.6295,0.86],"text":"b","italic":true},{"at":[0.9595,0.77],"text":"t","italic":true},{"at":[1.0995,0.4],"text":"a","italic":true},{"at":[0.4795,0.7615],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The ant climbs up one of the spokes toward the center of the wheel. (b) The ant’s path of motion after he climbs closer to the center of the wheel. This is called a curtate cycloid. (c) The new setup, now that the ant has moved closer to the center of the wheel.*

1. What is the position of the center of the wheel after the tire has rotated through an angle of $t?$
2. Use geometry to find expressions for $x_C-x_A$ and for $y_C-y_A.$
3. On the basis of your answers to parts 1 and 2, what are the parametric equations representing the curtate cycloid?

Once the ant’s head clears, he realizes that the bicyclist has made a turn, and is now traveling away from his home. So he drops off the bicycle tire and looks around. Fortunately, there is a set of train tracks nearby, headed back in the right direction. So the ant heads over to the train tracks to wait. After a while, a train goes by, heading in the right direction, and he manages to jump up and just catch the edge of the train wheel (without getting squished!).

The ant is still worried about getting dizzy, but the train wheel is slippery and has no spokes to climb, so he decides to just hang on to the edge of the wheel and hope for the best. Now, train wheels have a flange to keep the wheel running on the tracks. So, in this case, since the ant is hanging on to the very edge of the flange, the distance from the center of the wheel to the ant is actually greater than the radius of the wheel (see panel (a) below).

The setup here is essentially the same as when the ant climbed up the spoke on the bicycle wheel. We let $b$ denote the distance from the center of the wheel to the ant, and we let $t$ represent the angle the tire has rotated through. Additionally, we let $C=(x_C,y_C)$ represent the position of the center of the wheel and $A=(x_A,y_A)$ represent the position of the ant (see panel (b) below).

When the distance from the center of the wheel to the ant is greater than the radius of the wheel, his path of motion is called a **prolate cycloid**. A graph of a prolate cycloid is shown in panel (c).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel stands on the x-axis at the origin, with a slightly larger concentric circle, its flange, reaching below the axis. The point A is the lowest point of the flange, below the origin. To the right, past an arrow, the same wheel has rolled along the axis, and A is now near the top of the flange, above and to the left of the wheel’s center.","caption":"(a)","xMin":-1.4,"xMax":4.4,"yMin":-0.8,"yMax":2.5,"unit":58,"maxWidth":420,"grid":false,"circles":[{"at":[0,1],"r":1},{"at":[2.9,1],"r":1},{"at":[0,1],"r":1.15},{"at":[2.9,1],"r":1.15}],"segments":[{"from":[1.25,1],"to":[1.65,1],"arrows":"end"}],"points":[{"at":[0,-0.15]},{"at":[2.6249,2.1166]}],"texts":[{"at":[0.16,-0.42],"text":"A","italic":true},{"at":[2.5249,2.2366],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wheel with center C resting on the x-axis to the right of the origin O, with a slightly larger concentric circle, its flange, reaching below the axis. The point A is on the flange, to the left of C and below it. A right triangle joins A, C, and the point directly below C at the height of A; its hypotenuse is labeled b and its angle at C is labeled t. The distance from C down to the x-axis is labeled a. Dashed lines mark the coordinates of A, x sub A and y sub A, and of C, x sub C and y sub C, on the axes.","caption":"(b)","xMin":-0.6,"xMax":2.75,"yMin":-0.6,"yMax":2.35,"unit":110,"maxWidth":440,"grid":false,"xTickOffset":12,"yTickOffset":7,"xMarks":[{"at":0.1919,"label":"x"},{"at":1.3,"label":"x"}],"yMarks":[{"at":1,"label":"y"},{"at":0.6924,"label":"y"}],"circles":[{"at":[1.3,1],"r":1},{"at":[1.3,1],"r":1.15}],"segments":[{"from":[0,1],"to":[1.3,1],"dashed":true},{"from":[0,0.6924],"to":[0.1919,0.6924],"dashed":true},{"from":[0.1919,0.6924],"to":[0.1919,0],"dashed":true},{"from":[1.3,0.6924],"to":[1.3,0],"dashed":true},{"from":[0.1919,0.6924],"to":[1.3,1]},{"from":[0.1919,0.6924],"to":[1.3,0.6924]},{"from":[1.3,1],"to":[1.3,0.6924]}],"points":[{"at":[1.3,1]},{"at":[0.1919,0.6924]},{"at":[0,0]}],"texts":[{"at":[1.36,1.08],"text":"C","italic":true},{"at":[-0.1,-0.19],"text":"O","italic":true,"anchor":"end"},{"at":[0.2869,-0.2727],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[1.395,-0.2727],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.9218],"text":"C","italic":true,"fontSize":9,"anchor":"end"},{"at":[-0.0545,0.6142],"text":"A","italic":true,"fontSize":9,"anchor":"end"},{"at":[0.4419,0.86],"text":"b","italic":true},{"at":[1.1919,0.76],"text":"t","italic":true},{"at":[1.3519,0.4],"text":"a","italic":true},{"at":[0.1569,0.7524],"text":"A","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve of tall arches joined by small loops. Each loop dips below the x-axis, one at the origin O and one a full turn of the wheel later, and the curve is highest halfway between them. A dashed wheel resting on the x-axis has its center joined to the point A on the curve, above and to the right of the center, outside the wheel. The distance from the center down to the axis is labeled a, and the distance from the center to A is labeled b.","caption":"(c)","xMin":-1.3,"xMax":7.6,"yMin":-0.7,"yMax":2.7,"unit":46,"maxWidth":480,"grid":false,"parametric":[{"x":"t-1.15sin(t)","y":"1-1.15cos(t)","from":-1.9,"to":8.18}],"circles":[{"at":[3.82,1],"r":1,"dashed":true}],"segments":[{"from":[3.82,0],"to":[3.82,1]},{"from":[3.82,1],"to":[4.5417,1.8954]}],"points":[{"at":[3.82,1]},{"at":[4.5417,1.8954]}],"texts":[{"at":[3.7,0.42],"text":"a","italic":true,"anchor":"end"},{"at":[4.0608,1.5477],"text":"b","italic":true,"anchor":"end"},{"at":[4.6617,1.9754],"text":"A","italic":true},{"at":[-0.25,-0.45],"text":"O","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The ant is hanging onto the flange of the train wheel. (b) The new setup, now that the ant has jumped onto the train wheel. (c) The ant travels along a prolate cycloid.*

4. Using the same approach you used in parts 1–3, find the parametric equations for the path of motion of the ant.
5. What do you notice about your answer to part 3 and your answer to part 4?

Notice that the ant is actually traveling backward at times (the “loops” in the graph), even though the train continues to move forward. He is probably going to be *really* dizzy by the time he gets home!

## Key concepts

- Parametric equations provide a convenient way to describe a curve. A parameter can represent time or some other meaningful quantity.
- It is often possible to eliminate the parameter in a parameterized curve to obtain a function or relation describing that curve.
- There is always more than one way to parameterize a curve.
- Parametric equations can describe complicated curves that are difficult or perhaps impossible to describe using rectangular coordinates.

## Key terms

- **cycloid** — the curve traced by a point on the rim of a circular wheel as the wheel rolls along a straight line without slippage
- **cusp** — a pointed end or part where two curves meet
- **orientation** — the direction that a point moves on a graph as the parameter increases
- **parameter** — an independent variable that both $x$ and $y$ depend on in a parametric curve; usually represented by the variable $t$
- **parametric curve** — the graph of the parametric equations $x(t)$ and $y(t)$ over an interval $a\le t\le b$ combined with the equations
- **parametric equations** — the equations $x=x(t)$ and $y=y(t)$ that define a parametric curve
- **parameterization of a curve** — rewriting the equation of a curve defined by a function $y=f(x)$ as parametric equations

## Practice

### Plot a curve described by parametric equations

{{< multiplechoice
  question="Sketch the curve $x=t^2+2t,$ $y=t+1$ by eliminating the parameter $t.$ Give the orientation of the curve."
  answer="bottom to top"
  hint="Follow what $x$ and $y$ each do over the whole curve as $t$ increases."
>}}
bottom to top
top to bottom
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch the curve $x=2t+4,$ $y=t-1$ by eliminating the parameter $t.$ Give the orientation of the curve."
  answer="left to right"
  hint="Plot the points for two values of $t,$ and see which way the point moves as $t$ increases."
>}}
left to right
right to left
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which graph is a sketch of the parametric equations $x=e^{-t},$ $y=e^{2t}-1?$"
  mode="graph"
  answerIndex="1"
  hint="Eliminate the parameter to find the shape, then compare the points for two values of $t$ to find the direction."
>}}
{"ariaLabel":"A curve that starts near the point (0, −1) and is traced to the right, rising through (1, 0) more and more steeply.","xMin":-1.5,"xMax":4.5,"yMin":-1.8,"yMax":6.5,"unit":30,"grid":false,"tickLabels":true,"parametric":[{"x":"e^t","y":"e^(2t)-1","from":-4,"to":0.973,"orientation":[0.7]}]}
===OPT===
{"ariaLabel":"A curve that falls steeply beside the y-axis, passes through (1, 0), and levels off just above the height −1. It is traced from right to left, upward.","xMin":-1.5,"xMax":4.5,"yMin":-1.8,"yMax":6.5,"unit":30,"grid":false,"tickLabels":true,"parametric":[{"x":"e^(-t)","y":"e^(2t)-1","from":-1.3863,"to":0.973,"orientation":[0.55]}]}
===OPT===
{"ariaLabel":"A curve that falls steeply beside the y-axis, passes through (1, 0), and levels off just above the height −1. It is traced from left to right, downward.","xMin":-1.5,"xMax":4.5,"yMin":-1.8,"yMax":6.5,"unit":30,"grid":false,"tickLabels":true,"parametric":[{"x":"e^t","y":"e^(-2t)-1","from":-0.973,"to":1.3863,"orientation":[-0.55]}]}
===OPT===
{"ariaLabel":"A curve that comes down from the upper right through (1, 0), less and less steeply, and ends near the point (0, −1). It is traced from right to left.","xMin":-1.5,"xMax":4.5,"yMin":-1.8,"yMax":6.5,"unit":30,"grid":false,"tickLabels":true,"parametric":[{"x":"e^(-t)","y":"e^(-2t)-1","from":-0.973,"to":4,"orientation":[-0.7]}]}
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which graph is a sketch of the parametric equations $x=3-2\cos\theta,$ $y=-5+3\sin\theta?$"
  mode="graph"
  answerIndex="0"
  hint="Plot the points for $\theta=0,$ $\tfrac{\pi}{2},$ and $\pi,$ in that order."
>}}
{"ariaLabel":"An ellipse centered at (3, −5), taller than it is wide, reaching from 1 to 5 in x and from −8 to −2 in y, traced clockwise.","xMin":-1.5,"xMax":6.8,"yMin":-9,"yMax":1.5,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"3-2cos(t)","y":"-5+3sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}]}
===OPT===
{"ariaLabel":"An ellipse centered at (3, −5), wider than it is tall, reaching from 0 to 6 in x and from −7 to −3 in y, traced clockwise.","xMin":-1.5,"xMax":6.8,"yMin":-9,"yMax":1.5,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"3-3cos(t)","y":"-5+2sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}]}
===OPT===
{"ariaLabel":"An ellipse centered at (3, −5), taller than it is wide, reaching from 1 to 5 in x and from −8 to −2 in y, traced counterclockwise.","xMin":-1.5,"xMax":6.8,"yMin":-9,"yMax":1.5,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"3-2cos(t)","y":"-5-3sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}]}
===OPT===
{"ariaLabel":"An ellipse centered at (3, −5), wider than it is tall, reaching from 0 to 6 in x and from −7 to −3 in y, traced counterclockwise.","xMin":-1.5,"xMax":6.8,"yMin":-9,"yMax":1.5,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"3-3cos(t)","y":"-5-2sin(t)","from":0,"to":"2pi","orientation":["pi/4","3pi/4","5pi/4","7pi/4"]}]}
{{< /multiplechoice >}}

{{< fillin
  question="Sketch the parametric equations $x=\sec t,$ $y=\tan t$ by eliminating the parameter. Indicate any asymptotes of the graph. Enter the equations of the asymptotes, separated by commas."
  answer="y=x,y=-x"
  answerMode="unordered"
  answerForm="solved:y"
  answerDisplay="$y=x$ and $y=-x$"
  hint="An identity connects $\sec t$ and $\tan t.$ Write it in terms of $x$ and $y,$ and ask what the curve approaches far from the origin."
>}}

{{< fillin
  question="The trajectory of a bullet is given by $x=v_0(\cos\alpha)t,$ $y=v_0(\sin\alpha)t-\tfrac12gt^2$ where $v_0=500\text{ m/s},$ $g=9.8\text{ m/s}^2,$ and $\alpha=30$ degrees. When will the bullet hit the ground? Enter the time in seconds. Round to the nearest second."
  answer="51"
  answerForm="decimal"
  hint="The bullet is on the ground when its height is zero. One solution is the moment it is fired."
>}}

{{< fillin
  question="The trajectory of a bullet is given by $x=v_0(\cos\alpha)t,$ $y=v_0(\sin\alpha)t-\tfrac12gt^2$ where $v_0=500\text{ m/s},$ $g=9.8\text{ m/s}^2,$ and $\alpha=30$ degrees. How far from the gun will the bullet hit the ground? Enter the distance in meters. Use the unrounded time, and round to the nearest meter."
  answer="22092"
  answerForm="decimal"
  answerDisplay="$22{,}092$"
  hint="Find the time at which the bullet lands, and use it in the equation for the horizontal position."
>}}

*Source note:* the source prints the value of $g$ twice, as “$g=9.8=9.8$”.

### Convert the parametric equations of a curve into the form $y=f(x)$

{{< fillin
  question="Eliminate the parameter and sketch the graph: $x=2t^2,$ $y=t^4+1.$ Enter the rectangular equation."
  answer="y=\frac{x^2}{4}+1"
  accept="x=2\sqrt{y-1}"
  answerDisplay="$y=\tfrac{x^2}{4}+1$"
  hint="Write $t^4$ as the square of $t^2,$ and find $t^2$ from the equation for $x.$"
>}}

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=2t-3,$ $y=6t-7.$ Enter the rectangular equation."
  answer="y=3x+2"
  answerDisplay="$y=3x+2$"
  hint="Solve the equation for $x$ for $t,$ then substitute."
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=2t-3,$ $y=6t-7.$ Enter the domain in interval notation."
  answer="(-\infty,\infty)"
  answerDisplay="$(-\infty,\infty)$"
  hint="The domain is the set of values that $x$ takes as $t$ runs over all of its values."
>}}

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=1+\cos t,$ $y=3-\sin t.$ Enter the rectangular equation."
  answer="(x-1)^2+(y-3)^2=1"
  accept="y=3+\sqrt{1-(x-1)^2},y=3-\sqrt{1-(x-1)^2};;y=3-\sqrt{1-(x-1)^2},y=3+\sqrt{1-(x-1)^2}"
  answerDisplay="$(x-1)^2+(y-3)^2=1$"
  hint="Solve for $\cos t$ and for $\sin t,$ then use the Pythagorean identity."
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=1+\cos t,$ $y=3-\sin t.$ Enter the domain in interval notation."
  answer="[0,2]"
  answerForm="decimal"
  answerDisplay="$[0,2]$"
  hint="Start from the least and greatest values of the cosine."
>}}

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=\sec t,$ $y=\tan t,$ $\pi\le t<\tfrac{3\pi}{2}.$ Enter the rectangular equation, solved for $y.$"
  answer="y=\sqrt{x^2-1}"
  answerDisplay="$y=\sqrt{x^2-1}$"
  hint="Use the identity that relates the tangent and the secant, then use the interval for $t$ to decide which square root $y$ is."
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=\sec t,$ $y=\tan t,$ $\pi\le t<\tfrac{3\pi}{2}.$ Enter the domain in interval notation."
  answer="(-\infty,-1]"
  answerForm="decimal"
  answerDisplay="$(-\infty,-1]$"
  hint="Find $x$ at the left end of the interval for $t,$ then follow what happens to $\cos t$ as $t$ approaches the right end."
>}}

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=\cos(2t),$ $y=\sin t.$ Enter the rectangular equation."
  answer="y^2=\frac{1-x}{2}"
  accept="y=\sqrt{\frac{1-x}{2}},y=-\sqrt{\frac{1-x}{2}};;y=-\sqrt{\frac{1-x}{2}},y=\sqrt{\frac{1-x}{2}}"
  answerDisplay="$y^2=\tfrac{1-x}{2}$"
  hint="Use the double-angle identity that writes $\cos(2t)$ in terms of $\sin t$ alone."
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=\cos(2t),$ $y=\sin t.$ Enter the domain in interval notation."
  answer="[-1,1]"
  answerForm="decimal"
  answerDisplay="$[-1,1]$"
  hint="The domain is the set of values that $x$ takes as $t$ runs over all of its values."
>}}

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=t^n,$ $y=n\ln t,$ $t\ge1,$ where $n$ is a natural number. Enter the rectangular equation."
  answer="y=\ln x"
  accept="x=e^y"
  answerDisplay="$y=\ln x$"
  hint="Use the power property of logarithms on $n\ln t.$"
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=t^n,$ $y=n\ln t,$ $t\ge1,$ where $n$ is a natural number. Enter the domain in interval notation."
  answer="[1,\infty)"
  answerForm="decimal"
  answerDisplay="$[1,\infty)$"
  hint="The restriction on $t$ restricts $x.$ Find the values that $t^n$ takes on that interval."
>}}

*Source note:* the source’s answer gives the domain of the logarithm itself and leaves out the restriction on $t;$ the domain here is the set of values that $x$ takes.

{{< fillin
  question="Convert the parametric equations of the curve into rectangular form: $x=2\sin(8t),$ $y=2\cos(8t).$ Enter the rectangular equation."
  answer="x^2+y^2=4"
  accept="y=\sqrt{4-x^2},y=-\sqrt{4-x^2};;y=-\sqrt{4-x^2},y=\sqrt{4-x^2}"
  answerDisplay="$x^2+y^2=4$"
  hint="Square both equations and add."
>}}

{{< fillin
  question="State the domain of the rectangular form of the curve $x=2\sin(8t),$ $y=2\cos(8t).$ Enter the domain in interval notation."
  answer="[-2,2]"
  answerForm="decimal"
  answerDisplay="$[-2,2]$"
  hint="Start from the least and greatest values of the sine. The factor inside it does not change them."
>}}

### Recognize the parametric equations of basic curves, such as a line and a circle

{{< multiplechoice
  question="Name the type of basic curve that the pair of equations $x=2\cos(3t),$ $y=2\sin(3t)$ represents."
  answer="circle"
  hint="Eliminate the parameter with the Pythagorean identity, and compare the coefficients of $x^2$ and $y^2.$"
>}}
line
parabola
circle
ellipse
hyperbola
{{< /multiplechoice >}}

{{< multiplechoice
  question="Name the type of basic curve that the pair of equations $x=3\cosh(4t),$ $y=4\sinh(4t)$ represents."
  answer="hyperbola"
  hint="Which identity relates the squares of the hyperbolic cosine and the hyperbolic sine? Use it to eliminate the parameter."
>}}
line
parabola
circle
ellipse
hyperbola
{{< /multiplechoice >}}

{{< multiplechoice
  question="Name the type of basic curve that the pair of equations $x=3t+4,$ $y=5t-2$ represents."
  answer="line"
  hint="Solve one equation for $t$ and substitute. What is the highest power in the result?"
>}}
line
parabola
circle
ellipse
hyperbola
{{< /multiplechoice >}}

{{< multiplechoice
  question="Name the type of basic curve that the pair of equations $x=3\cos t,$ $y=4\sin t$ represents."
  answer="ellipse"
  hint="Eliminate the parameter with the Pythagorean identity, and compare the coefficients of $x^2$ and $y^2.$"
>}}
line
parabola
circle
ellipse
hyperbola
{{< /multiplechoice >}}

{{< multiplechoice
  question="Name the type of basic curve that the pair of equations $x=2t+1,$ $y=t^2-3$ represents."
  answer="parabola"
  hint="Solve one equation for $t$ and substitute. What is the highest power in the result?"
>}}
line
parabola
circle
ellipse
hyperbola
{{< /multiplechoice >}}

### Recognize the parametric equations of a cycloid

{{< multiplechoice
  question="Use a graphing utility to graph the curve represented by the parametric equations $x=\theta+\sin\theta,$ $y=1-\cos\theta$ and identify the curve from its equation."
  answer="cycloid"
  hint="Compare the two equations, term by term, with the ones given in this section for each curve. A curve may be shifted or turned over and keep its name."
>}}
hypocycloid
curtate cycloid
witch of Agnesi
cycloid
{{< /multiplechoice >}}

{{< multiplechoice
  question="A point on the rim of a wheel of radius $5$ touches the road at the origin, and the wheel then rolls to the right along the $x$-axis. Which parametric equations describe the path of the point?"
  answer="$x(t)=5(t-\sin t),$ $y(t)=5(1-\cos t)$"
  hint="Add the position of the wheel’s center to the position of the point relative to the center. Check which way that point turns as the wheel rolls to the right."
>}}
$x(t)=5(t+\sin t),$ $y(t)=5(1-\cos t)$
$x(t)=5(t-\sin t),$ $y(t)=5(1-\cos t)$
$x(t)=t-5\sin t,$ $y(t)=5(1-\cos t)$
$x(t)=5t-\sin t,$ $y(t)=1-\cos t$
{{< /multiplechoice >}}

{{< fillin
  question="The cycloid $x(t)=7(t-\sin t),$ $y(t)=7(1-\cos t)$ is traced by a point on the rim of a wheel that rolls along the $x$-axis. How far apart are two consecutive points where the cycloid touches the $x$-axis? Enter the exact value."
  answer="14\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$14\pi$"
  hint="Find two consecutive values of $t$ at which $y(t)$ is zero, and compare the values of $x(t)$ there."
>}}

{{< multiplechoice
  question="Use a graphing utility to graph the curve represented by the parametric equations $x=t-0.5\sin t,$ $y=1-1.5\cos t.$ Which graph is the curve?"
  mode="graph"
  answerIndex="3"
  hint="Find the least and greatest values of $y,$ and the point at $t=0.$"
>}}
{"ariaLabel":"A wave between the heights 0.5 and 1.5 that is lowest at x = 0, where it makes a small loop, and highest near x = −3.1 and 3.1.","xMin":-7.2,"xMax":7.2,"yMin":-1.2,"yMax":3.4,"unit":26,"yTickStep":1,"xTickStep":2,"xBareTicks":[-4,-2,2,4],"yBareTicks":[-1,1,2],"grid":false,"tickLabels":true,"parametric":[{"x":"t-1.5sin(t)","y":"1-0.5cos(t)","from":-6.8,"to":6.8}]}
===OPT===
{"ariaLabel":"A wave between the heights −0.5 and 2.5 that is highest at x = 0 and lowest near x = −3.1 and 3.1, with no loops.","xMin":-7.2,"xMax":7.2,"yMin":-1.2,"yMax":3.4,"unit":26,"yTickStep":1,"xTickStep":2,"xBareTicks":[-4,-2,2,4],"yBareTicks":[-1,1,2],"grid":false,"tickLabels":true,"parametric":[{"x":"t-0.5sin(t)","y":"1+1.5cos(t)","from":-6.8,"to":6.8}]}
===OPT===
{"ariaLabel":"A wave between the heights 0.5 and 1.5 that is highest at x = 0, where it makes a small loop, and lowest near x = −3.1 and 3.1.","xMin":-7.2,"xMax":7.2,"yMin":-1.2,"yMax":3.4,"unit":26,"yTickStep":1,"xTickStep":2,"xBareTicks":[-4,-2,2,4],"yBareTicks":[-1,1,2],"grid":false,"tickLabels":true,"parametric":[{"x":"t-1.5sin(t)","y":"1+0.5cos(t)","from":-6.8,"to":6.8}]}
===OPT===
{"ariaLabel":"A wave between the heights −0.5 and 2.5 that is lowest at x = 0 and highest near x = −3.1 and 3.1, with no loops.","xMin":-7.2,"xMax":7.2,"yMin":-1.2,"yMax":3.4,"unit":26,"yTickStep":1,"xTickStep":2,"xBareTicks":[-4,-2,2,4],"yBareTicks":[-1,1,2],"grid":false,"tickLabels":true,"parametric":[{"x":"t-0.5sin(t)","y":"1-1.5cos(t)","from":-6.8,"to":6.8}]}
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 7.1: Parametric Equations](https://openstax.org/books/calculus-volume-2/pages/7-1-parametric-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source figures are recreated as apfigure specs, and the panels of the student project on the ant are separate figures. Each curve is drawn from its equations. In the two drawings of Earth’s orbit, which are not to scale, the foci stand where the drawn ellipse has them, and the labels of April 2 and October 1 are outside the ellipse. The wheels of the cycloid figure stand a full turn apart at their ends, and in the ant’s figures the center of each rolled wheel is placed at the distance the wheel has rolled, which the source’s drawings follow only roughly. The two hypocycloids that never close are drawn over a finite stretch of $t,$ from the section’s equations, which the source’s drawings of these two do not follow. The answer graphs for the exercises on $x=e^{-t}$ and on $x=t-0.5\sin t$ are drawn from their equations; the source’s graph of the first has no direction arrow, and its graph of the second does not follow the equations. Cross-references to numbered figures and examples are reworded to point to them in place, and the sentence that names the circles of the hypocycloid figure by their colors names them by their size and shape. A note is added to the sentence on the negative signs in the ant’s circular motion. In the table of values for the circle, the sign of two values of $y(t)$ is corrected; a stray word “this” is removed from the first solution on eliminating the parameter, and “starting point and ending points” is made to agree; the two hypocycloids that never close are not called space-filling curves, and in the student project on the witch of Agnesi “versiera” is called an Italian word and the parameter runs from $0$ to $\pi,$ each with a note; and in the general equations of a hypocycloid the parameter is written inside the parentheses of the second cosine and sine. The checkpoints are interactive components: the sketch is asked as a choice among four graphs, the description of the graph in the second is given with its answer and not asked, and the two parameterizations of the third are two items, each with $x(t)$ given; the second of them has a hint written for this page. The student projects are not graded. Selected end-of-section exercises are adapted into interactive practice, with instructions added on how to enter each answer and hints written for this page. Of the exercises answered by a graph alone, three are asked, each as a choice among four graphs, and the others are not; where a sketch is one part of an exercise, only the orientation, the equation, the asymptotes, or the name of the curve is asked. The exercise on $x=t^2-1,$ $y=\tfrac{t}{2}$ is not used, because its printed answer describes only part of the curve. Practice asks for domains in interval notation, and the domain in the exercise on $x=t^n$ is corrected; several of the rectangular equations are also accepted in a second form. In the bullet exercise a repeated value of $g$ is removed and the time and the distance are asked separately, the time first. The technology marker is dropped. Two items on the cycloid are written for this page.</small>
