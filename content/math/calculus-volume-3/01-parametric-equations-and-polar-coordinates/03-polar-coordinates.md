---
title: Polar Coordinates
description: >-
  Locating points with polar coordinates, converting points and equations
  between rectangular and polar form, sketching polar curves, and finding
  their symmetry — adapted from OpenStax Calculus Volume 3, Section 1.3.
source_section: "1.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Locate points in a plane by using polar coordinates.
- Convert points between rectangular and polar coordinates.
- Sketch polar curves from given equations.
- Convert equations between rectangular and polar coordinates.
- Identify symmetry in polar curves and equations.
{{< /callout >}}

The rectangular coordinate system (or Cartesian plane) provides a means of mapping points to ordered pairs and ordered pairs to points. This is called a *one-to-one mapping* from points in the plane to ordered pairs. The polar coordinate system provides an alternative method of mapping points to ordered pairs. In this section we see that in some circumstances, polar coordinates can be more useful than rectangular coordinates.

## Defining Polar Coordinates

To find the coordinates of a point in the polar coordinate system, consider the figure below. The point $P$ has Cartesian coordinates $(x,y).$ The line segment connecting the origin to the point $P$ measures the distance from the origin to $P$ and has length $r.$ The angle between the positive $x$-axis and the line segment has measure $\theta.$ This observation suggests a natural correspondence between the coordinate pair $(x,y)$ and the values $r$ and $\theta.$ This correspondence is the basis of the **polar coordinate system**. Note that every point in the Cartesian plane has two values (hence the term *ordered pair*) associated with it. In the polar coordinate system, each point also has two values associated with it: $r$ and $\theta.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The point P(x, y) in the first quadrant, joined to the origin by a segment labeled r that makes an angle θ with the positive x-axis. A dashed horizontal segment labeled x runs from the y-axis to P, and a dashed vertical segment labeled y runs from the x-axis up to P.","xMin":-2.5,"xMax":5.3,"yMin":-2.5,"yMax":5.3,"unit":36,"grid":false,"xMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}],"yMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}],"circles":[{"at":[0,0],"r":0.85,"from":0,"to":33.69}],"segments":[{"from":[0,0],"to":[3,2]},{"from":[0,2],"to":[3,2],"dashed":true},{"from":[3,0],"to":[3,2],"dashed":true}],"points":[{"at":[3,2]}],"texts":[{"at":[3.2,2.25],"text":"P(x, y)","italic":true},{"at":[1.5,2.2],"text":"x","italic":true,"anchor":"middle"},{"at":[3.2,0.9],"text":"y","italic":true},{"at":[1.3,1.2],"text":"r","italic":true,"anchor":"middle"},{"at":[1.0,0.22],"text":"θ","italic":true}]}
{{< /apfigure >}}

*An arbitrary point in the Cartesian plane.*

Using right-triangle trigonometry, the following equations are true for the point $P\text{:}$

$$\cos\theta=\tfrac{x}{r}\ \text{so}\ x=r\cos\theta$$

$$\sin\theta=\tfrac{y}{r}\ \text{so}\ y=r\sin\theta.$$

Furthermore,

$$r^2=x^2+y^2\quad\text{and}\quad\tan\theta=\tfrac{y}{x}.$$

Each point $(x,y)$ in the Cartesian coordinate system can therefore be represented as an ordered pair $(r,\theta)$ in the polar coordinate system. The first coordinate is called the **radial coordinate** and the second coordinate is called the **angular coordinate**. Every point in the plane can be represented in this form.

Note that the equation $\tan\theta=y/x$ has an infinite number of solutions for any ordered pair $(x,y).$ However, if we restrict the solutions to values between $0$ and $2\pi$ then we can assign a unique solution to the quadrant in which the original point $(x,y)$ is located. Then the corresponding value of $r$ is positive, so $r=\sqrt{x^2+y^2}.$

*Source note:* the source ends with $r^2=x^2+y^2,$ which holds whatever the sign of $r;$ what follows from $r$ being positive is that it is the positive root.

{{< callout type="info" >}}
**Converting Points between Coordinate Systems**

Given a point $P$ in the plane with Cartesian coordinates $(x,y)$ and polar coordinates $(r,\theta),$ the following conversion formulas hold true:

$$x=r\cos\theta\quad\text{and}\quad y=r\sin\theta,$$

$$r^2=x^2+y^2\quad\text{and}\quad\tan\theta=\tfrac{y}{x}.$$

These formulas can be used to convert from rectangular to polar or from polar to rectangular coordinates.
{{< /callout >}}

### Example: Converting between Rectangular and Polar Coordinates

Convert each of the following points into polar coordinates.

a. $(1,1)$

b. $(-3,4)$

c. $(0,3)$

d. $(5\sqrt{3},-5)$

Convert each of the following points into rectangular coordinates.

e. $(3,\pi/3)$

f. $(2,3\pi/2)$

g. $(6,-5\pi/6)$

**Solution**

a. Use $x=1$ and $y=1$ in $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}\text{:}$

$$\begin{array}{rcl} r^2 &=& x^2+y^2 \\[4pt] &=& 1^2+1^2 \\[4pt] r &=& \sqrt{2} \end{array}\qquad\text{and}\qquad\begin{array}{rcl} \tan\theta &=& \tfrac{y}{x} \\[4pt] &=& \tfrac{1}{1}=1 \\[4pt] \theta &=& \tfrac{\pi}{4}. \end{array}$$

Therefore this point can be represented as $\left(\sqrt{2},\tfrac{\pi}{4}\right)$ in polar coordinates.

b. Use $x=-3$ and $y=4$ in $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}\text{:}$

$$\begin{array}{rcl} r^2 &=& x^2+y^2 \\[4pt] &=& (-3)^2+(4)^2 \\[4pt] r &=& 5 \end{array}\qquad\text{and}\qquad\begin{array}{rcl} \tan\theta &=& \tfrac{y}{x} \\[4pt] &=& -\tfrac{4}{3} \\[4pt] \theta &=& \pi-\arctan\left(\tfrac{4}{3}\right) \\[4pt] &\approx& 2.21. \end{array}$$

The point $(-3,4)$ lies in Quadrant II. Subtract the value of the reference angle, $\arctan\left(\tfrac{4}{3}\right),$ from $\pi$ to find the radian measure of $\theta.$

Therefore this point can be represented as $(5,2.21)$ in polar coordinates.

c. Use $x=0$ and $y=3$ in $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}\text{:}$

$$\begin{array}{rcl} r^2 &=& x^2+y^2 \\[4pt] &=& (3)^2+(0)^2 \\[4pt] &=& 9+0 \\[4pt] r &=& 3 \end{array}\qquad\text{and}\qquad\begin{array}{rcl} \tan\theta &=& \tfrac{y}{x} \\[4pt] &=& \tfrac{3}{0}. \end{array}$$

Direct application of the second equation leads to division by zero. Graphing the point $(0,3)$ on the rectangular coordinate system reveals that the point is located on the positive $y$-axis. The angle between the positive $x$-axis and the positive $y$-axis is $\tfrac{\pi}{2}.$ Therefore this point can be represented as $\left(3,\tfrac{\pi}{2}\right)$ in polar coordinates.

d. Use $x=5\sqrt{3}$ and $y=-5$ in $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}\text{:}$

$$\begin{array}{rcl} r^2 &=& x^2+y^2 \\[4pt] &=& (5\sqrt{3})^2+(-5)^2 \\[4pt] &=& 75+25 \\[4pt] r &=& 10 \end{array}\qquad\text{and}\qquad\begin{array}{rcl} \tan\theta &=& \tfrac{y}{x} \\[4pt] &=& \tfrac{-5}{5\sqrt{3}}=-\tfrac{\sqrt{3}}{3} \\[4pt] \theta &=& -\tfrac{\pi}{6}. \end{array}$$

Therefore this point can be represented as $\left(10,-\tfrac{\pi}{6}\right)$ in polar coordinates.

e. Use $r=3$ and $\theta=\tfrac{\pi}{3}$ in $x=r\cos\theta$ and $y=r\sin\theta\text{:}$

$$\begin{array}{rcl} x &=& r\cos\theta \\[4pt] &=& 3\cos\left(\tfrac{\pi}{3}\right) \\[4pt] &=& 3\left(\tfrac{1}{2}\right)=\tfrac{3}{2} \end{array}\qquad\text{and}\qquad\begin{array}{rcl} y &=& r\sin\theta \\[4pt] &=& 3\sin\left(\tfrac{\pi}{3}\right) \\[4pt] &=& 3\left(\tfrac{\sqrt{3}}{2}\right)=\tfrac{3\sqrt{3}}{2}. \end{array}$$

Therefore this point can be represented as $\left(\tfrac{3}{2},\tfrac{3\sqrt{3}}{2}\right)$ in rectangular coordinates.

f. Use $r=2$ and $\theta=\tfrac{3\pi}{2}$ in $x=r\cos\theta$ and $y=r\sin\theta\text{:}$

$$\begin{array}{rcl} x &=& r\cos\theta \\[4pt] &=& 2\cos\left(\tfrac{3\pi}{2}\right) \\[4pt] &=& 2(0)=0 \end{array}\qquad\text{and}\qquad\begin{array}{rcl} y &=& r\sin\theta \\[4pt] &=& 2\sin\left(\tfrac{3\pi}{2}\right) \\[4pt] &=& 2(-1)=-2. \end{array}$$

Therefore this point can be represented as $(0,-2)$ in rectangular coordinates.

g. Use $r=6$ and $\theta=-\tfrac{5\pi}{6}$ in $x=r\cos\theta$ and $y=r\sin\theta\text{:}$

$$\begin{array}{rcl} x &=& r\cos\theta \\[4pt] &=& 6\cos\left(-\tfrac{5\pi}{6}\right) \\[4pt] &=& 6\left(-\tfrac{\sqrt{3}}{2}\right) \\[4pt] &=& -3\sqrt{3} \end{array}\qquad\text{and}\qquad\begin{array}{rcl} y &=& r\sin\theta \\[4pt] &=& 6\sin\left(-\tfrac{5\pi}{6}\right) \\[4pt] &=& 6\left(-\tfrac{1}{2}\right) \\[4pt] &=& -3. \end{array}$$

Therefore this point can be represented as $(-3\sqrt{3},-3)$ in rectangular coordinates.

{{< fillin
  question="Convert $(-8,-8)$ into polar coordinates. Enter polar coordinates $(r,\theta)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(8\sqrt{2},\frac{5\pi}{4})"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(8\sqrt{2},\tfrac{5\pi}{4}\right)$"
  hint="Use $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}.$ Make sure to check the quadrant when calculating $\theta.$"
>}}

{{< fillin
  question="Convert $\left(4,\tfrac{2\pi}{3}\right)$ into rectangular coordinates. Enter the ordered pair $(x,y).$"
  answer="(-2,2\sqrt{3})"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(-2,2\sqrt{3})$"
  hint="Use $x=r\cos\theta$ and $y=r\sin\theta.$"
>}}

The polar representation of a point is not unique. For example, the polar coordinates $\left(2,\tfrac{\pi}{3}\right)$ and $\left(2,\tfrac{7\pi}{3}\right)$ both represent the point $(1,\sqrt{3})$ in the rectangular system. Also, the value of $r$ can be negative. Therefore, the point with polar coordinates $\left(-2,\tfrac{4\pi}{3}\right)$ also represents the point $(1,\sqrt{3})$ in the rectangular system, as we can see by using $x=r\cos\theta$ and $y=r\sin\theta\text{:}$

$$\begin{array}{rcl} x &=& r\cos\theta \\[4pt] &=& -2\cos\left(\tfrac{4\pi}{3}\right) \\[4pt] &=& -2\left(-\tfrac{1}{2}\right)=1 \end{array}\qquad\text{and}\qquad\begin{array}{rcl} y &=& r\sin\theta \\[4pt] &=& -2\sin\left(\tfrac{4\pi}{3}\right) \\[4pt] &=& -2\left(-\tfrac{\sqrt{3}}{2}\right)=\sqrt{3}. \end{array}$$

Every point in the plane has an infinite number of representations in polar coordinates. However, each point in the plane has only one representation in the rectangular coordinate system.

Note that the polar representation of a point in the plane also has a visual interpretation. In particular, $r$ is the directed distance that the point lies from the origin, and $\theta$ measures the angle that the line segment from the origin to the point makes with the positive $x$-axis. Positive angles are measured in a counterclockwise direction and negative angles are measured in a clockwise direction. The polar coordinate system appears in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The polar coordinate system: five concentric circles around the pole, at distances 1 through 5, and spokes every π/12, each labeled with its angle counterclockwise from 0 on the right, through π/2 at the top, π on the left, and 3π/2 at the bottom, to 23π/12. The spoke at 0 is marked as the polar axis.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":36,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"texts":[{"at":[5.95,-0.13],"text":"0  (Polar axis)","anchor":"start"},{"at":[5.216,1.2676],"text":"π/12","anchor":"start"},{"at":[4.6765,2.57],"text":"π/6","anchor":"start"},{"at":[3.8184,3.6884],"text":"π/4","anchor":"start"},{"at":[2.7,4.5465],"text":"π/3","anchor":"start"},{"at":[1.3976,5.206],"text":"5π/12","anchor":"middle"},{"at":[0,5.94],"text":"π/2","anchor":"middle"},{"at":[-1.3976,5.206],"text":"7π/12","anchor":"middle"},{"at":[-2.7,4.5465],"text":"2π/3","anchor":"end"},{"at":[-3.8184,3.6884],"text":"3π/4","anchor":"end"},{"at":[-4.6765,2.57],"text":"5π/6","anchor":"end"},{"at":[-5.216,1.2676],"text":"11π/12","anchor":"end"},{"at":[-5.95,-0.13],"text":"π","anchor":"end"},{"at":[-5.216,-1.5276],"text":"13π/12","anchor":"end"},{"at":[-4.6765,-2.83],"text":"7π/6","anchor":"end"},{"at":[-3.8184,-3.9484],"text":"5π/4","anchor":"end"},{"at":[-2.7,-4.8065],"text":"4π/3","anchor":"end"},{"at":[-1.3976,-5.466],"text":"17π/12","anchor":"middle"},{"at":[0,-6.2],"text":"3π/2","anchor":"middle"},{"at":[1.3976,-5.466],"text":"19π/12","anchor":"middle"},{"at":[2.7,-4.8065],"text":"5π/3","anchor":"start"},{"at":[3.8184,-3.9484],"text":"7π/4","anchor":"start"},{"at":[4.6765,-2.83],"text":"11π/6","anchor":"start"},{"at":[5.216,-1.5276],"text":"23π/12","anchor":"start"}]}
{{< /apfigure >}}

*The polar coordinate system.*

The line segment starting from the center of the graph going to the right (called the positive $x$-axis in the Cartesian system) is the **polar axis**. The center point is the **pole**, or origin, of the coordinate system, and corresponds to $r=0.$ The innermost circle shown in the figure above contains all points a distance of 1 unit from the pole, and is represented by the equation $r=1.$ Then $r=2$ is the set of points 2 units from the pole, and so on. The line segments emanating from the pole correspond to fixed angles. To plot a point in the polar coordinate system, start with the angle. If the angle is positive, then measure the angle from the polar axis in a counterclockwise direction. If it is negative, then measure it clockwise. If the value of $r$ is positive, move that distance along the terminal ray of the angle. If it is negative, move along the ray that is opposite the terminal ray of the given angle.

### Example: Plotting Points in the Polar Plane

Plot each of the following points on the polar plane.

a. $\left(2,\tfrac{\pi}{4}\right)$

b. $\left(-3,\tfrac{2\pi}{3}\right)$

c. $\left(4,\tfrac{5\pi}{4}\right)$

**Solution**

The three points are plotted in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three points on a polar grid with circles at distances 1 through 5 and spokes every π/12: (2, π/4) in the first quadrant, (−3, 2π/3) in the fourth quadrant, and (4, 5π/4) in the third quadrant.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"points":[{"at":[1.4142,1.4142]},{"at":[1.5,-2.5981]},{"at":[-2.8284,-2.8284]}],"texts":[{"at":[1.45,1.95],"text":"(2, π/4)"},{"at":[1.8,-2.7],"text":"(-3, 2π/3)"},{"at":[-3.05,-2.95],"text":"(4, 5π/4)","anchor":"end"}]}
{{< /apfigure >}}

*Three points plotted in the polar coordinate system.*

{{< multiplechoice
  question="Plot $\left(4,\tfrac{5\pi}{3}\right)$ and $\left(-3,-\tfrac{7\pi}{2}\right)$ on the polar plane. Which graph shows both points?"
  mode="graph"
  answerIndex="2"
  hint="Start with $\theta,$ then use $r.$"
>}}
{"ariaLabel":"Two points on a polar grid: one on the fourth circle, down and to the right of the pole, 60° below the polar axis; the other on the third circle, straight above the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":26,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"points":[{"at":[2,-3.4641]},{"at":[0,3]}]}
===OPT===
{"ariaLabel":"Two points on a polar grid: one on the fourth circle, up and to the right of the pole, 60° above the polar axis; the other on the third circle, straight below the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":26,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"points":[{"at":[2,3.4641]},{"at":[0,-3]}]}
===OPT===
{"ariaLabel":"Two points on a polar grid: one on the fourth circle, down and to the right of the pole, 60° below the polar axis; the other on the third circle, straight below the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":26,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"points":[{"at":[2,-3.4641]},{"at":[0,-3]}]}
===OPT===
{"ariaLabel":"Two points on a polar grid: one on the fourth circle, up and to the right of the pole, 60° above the polar axis; the other on the third circle, straight above the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":26,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.8296,-1.2941],"to":[4.8296,1.2941],"faint":true},{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[-1.2941,-4.8296],"to":[1.2941,4.8296],"faint":true},{"from":[1.2941,-4.8296],"to":[-1.2941,4.8296],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true},{"from":[4.8296,-1.2941],"to":[-4.8296,1.2941],"faint":true}],"points":[{"at":[2,3.4641]},{"at":[0,3]}]}
{{< /multiplechoice >}}

## Polar Curves

Now that we know how to plot points in the polar coordinate system, we can discuss how to plot curves. In the rectangular coordinate system, we can graph a function $y=f(x)$ and create a curve in the Cartesian plane. In a similar fashion, we can graph a curve that is generated by a function $r=f(\theta).$

The general idea behind graphing a function in polar coordinates is the same as graphing a function in rectangular coordinates. Start with a list of values for the independent variable ($\theta$ in this case) and calculate the corresponding values of the dependent variable $r.$ This process generates a list of ordered pairs, which can be plotted in the polar coordinate system. Finally, connect the points, and take advantage of any patterns that may appear. The function may be periodic, for example, which indicates that only a limited number of values for the independent variable are needed.

{{< callout type="info" >}}
**Problem-Solving Strategy: Plotting a Curve in Polar Coordinates**

1. Create a table with two columns. The first column is for $\theta,$ and the second column is for $r.$
2. Create a list of values for $\theta.$
3. Calculate the corresponding $r$ values for each $\theta.$
4. Plot each ordered pair $(r,\theta)$ on the coordinate axes.
5. Connect the points and look for a pattern.
{{< /callout >}}

Watch this [video](http://www.openstax.org/l/20_polarcurves) for more information on sketching polar curves.

### Example: Graphing a Function in Polar Coordinates

Graph the curve defined by the function $r=4\sin\theta.$ Identify the curve and rewrite the equation in rectangular coordinates.

**Solution**

Because the function is a multiple of a sine function, it is periodic with period $2\pi,$ so use values for $\theta$ between 0 and $2\pi.$ The result of steps 1–3 appears in the following table. The figure below it shows the graph based on this table.

| $\theta$ | $r=4\sin\theta$ | $\theta$ | $r=4\sin\theta$ |
| :--- | :--- | :--- | :--- |
| $0$ | $0$ | $\pi$ | $0$ |
| $\tfrac{\pi}{6}$ | $2$ | $\tfrac{7\pi}{6}$ | $-2$ |
| $\tfrac{\pi}{4}$ | $2\sqrt{2}\approx2.8$ | $\tfrac{5\pi}{4}$ | $-2\sqrt{2}\approx-2.8$ |
| $\tfrac{\pi}{3}$ | $2\sqrt{3}\approx3.5$ | $\tfrac{4\pi}{3}$ | $-2\sqrt{3}\approx-3.5$ |
| $\tfrac{\pi}{2}$ | $4$ | $\tfrac{3\pi}{2}$ | $-4$ |
| $\tfrac{2\pi}{3}$ | $2\sqrt{3}\approx3.5$ | $\tfrac{5\pi}{3}$ | $-2\sqrt{3}\approx-3.5$ |
| $\tfrac{3\pi}{4}$ | $2\sqrt{2}\approx2.8$ | $\tfrac{7\pi}{4}$ | $-2\sqrt{2}\approx-2.8$ |
| $\tfrac{5\pi}{6}$ | $2$ | $\tfrac{11\pi}{6}$ | $-2$ |
| | | $2\pi$ | $0$ |

*Source note:* the source prints 3.4 for the decimal value of $2\sqrt{3}$ in this table; $2\sqrt{3}=3.464\ldots$ rounds to 3.5.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of r = 4 sin θ on a polar grid: a circle of radius 2 resting on the pole, with the points (0, 0), (2√2, π/4), (4, π/2), and (2√2, 3π/4) marked.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,2],"r":2}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"points":[{"at":[0,0]},{"at":[2,2]},{"at":[0,4]},{"at":[-2,2]}],"texts":[{"at":[-0.15,-0.5],"text":"(0, 0)","anchor":"end"},{"at":[2.2,1.9],"text":"(2√2, π/4)"},{"at":[0.15,4.3],"text":"(4, π/2)"},{"at":[-2.2,1.9],"text":"(2√2, 3π/4)","anchor":"end"},{"at":[1.65,3.4],"text":"r = 4 sin θ","italic":true}]}
{{< /apfigure >}}

*The graph of the function $r=4\sin\theta$ is a circle.*

This is the graph of a circle. The equation $r=4\sin\theta$ can be converted into rectangular coordinates by first multiplying both sides by $r.$ This gives the equation $r^2=4r\sin\theta.$ Next use the facts that $r^2=x^2+y^2$ and $y=r\sin\theta.$ This gives $x^2+y^2=4y.$ To put this equation into standard form, subtract $4y$ from both sides of the equation and complete the square:

$$\begin{array}{rcl} x^2+y^2-4y &=& 0 \\[4pt] x^2+(y^2-4y) &=& 0 \\[4pt] x^2+(y^2-4y+4) &=& 0+4 \\[4pt] x^2+(y-2)^2 &=& 4. \end{array}$$

This is the equation of a circle with radius 2 and center $(0,2)$ in the rectangular coordinate system.

{{< multiplechoice
  question="Create a graph of the curve defined by the function $r=4+4\cos\theta.$ Which graph is it?"
  mode="graph"
  answerIndex="1"
  hint="Follow the problem-solving strategy for creating a graph in polar coordinates."
>}}
{"ariaLabel":"A cardioid on a polar grid, its cusp at the pole and its farthest point 8 units from the pole, straight above it.","xMin":-9.35,"xMax":9.35,"yMin":-9.35,"yMax":9.35,"unit":17,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false},{"at":8,"label":"8","italic":false},{"at":9,"label":"9","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true},{"at":[0,0],"r":8,"faint":true},{"at":[0,0],"r":9,"faint":true}],"segments":[{"from":[-6.364,-6.364],"to":[6.364,6.364],"faint":true},{"from":[6.364,-6.364],"to":[-6.364,6.364],"faint":true}],"parametric":[{"r":"4+4sin(theta)","from":0,"to":"2pi"}]}
===OPT===
{"ariaLabel":"A cardioid on a polar grid, its cusp at the pole and its farthest point 8 units from the pole, to its right.","xMin":-9.35,"xMax":9.35,"yMin":-9.35,"yMax":9.35,"unit":17,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false},{"at":8,"label":"8","italic":false},{"at":9,"label":"9","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true},{"at":[0,0],"r":8,"faint":true},{"at":[0,0],"r":9,"faint":true}],"segments":[{"from":[-6.364,-6.364],"to":[6.364,6.364],"faint":true},{"from":[6.364,-6.364],"to":[-6.364,6.364],"faint":true}],"parametric":[{"r":"4+4cos(theta)","from":0,"to":"2pi"}]}
===OPT===
{"ariaLabel":"A cardioid on a polar grid, its cusp at the pole and its farthest point 8 units from the pole, to its left.","xMin":-9.35,"xMax":9.35,"yMin":-9.35,"yMax":9.35,"unit":17,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false},{"at":8,"label":"8","italic":false},{"at":9,"label":"9","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true},{"at":[0,0],"r":8,"faint":true},{"at":[0,0],"r":9,"faint":true}],"segments":[{"from":[-6.364,-6.364],"to":[6.364,6.364],"faint":true},{"from":[6.364,-6.364],"to":[-6.364,6.364],"faint":true}],"parametric":[{"r":"4-4cos(theta)","from":0,"to":"2pi"}]}
===OPT===
{"ariaLabel":"A cardioid on a polar grid, its cusp at the pole and its farthest point 8 units from the pole, straight below it.","xMin":-9.35,"xMax":9.35,"yMin":-9.35,"yMax":9.35,"unit":17,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false},{"at":8,"label":"8","italic":false},{"at":9,"label":"9","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true},{"at":[0,0],"r":8,"faint":true},{"at":[0,0],"r":9,"faint":true}],"segments":[{"from":[-6.364,-6.364],"to":[6.364,6.364],"faint":true},{"from":[6.364,-6.364],"to":[-6.364,6.364],"faint":true}],"parametric":[{"r":"4-4sin(theta)","from":0,"to":"2pi"}]}
{{< /multiplechoice >}}

The name of this shape is a cardioid, which we will study further later in this section.

The graph in the example above was that of a circle. The equation of the circle can be transformed into rectangular coordinates using the coordinate transformation formulas $r^2=x^2+y^2$ and $y=r\sin\theta.$ The next example gives some more examples of transforming equations from polar to rectangular coordinates.

*Source note:* the source refers here to the pair of formulas $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x};$ the solution above uses $y=r\sin\theta,$ not the second of these.

### Example: Transforming Polar Equations to Rectangular Coordinates

Rewrite each of the following equations in rectangular coordinates and identify the graph.

a. $\theta=\tfrac{\pi}{3}$

b. $r=3$

c. $r=6\cos\theta-8\sin\theta$

**Solution**

a. Take the tangent of both sides. This gives $\tan\theta=\tan(\pi/3)=\sqrt{3}.$ Since $\tan\theta=y/x$ we can replace the left-hand side of this equation by $y/x.$ This gives $y/x=\sqrt{3},$ which can be rewritten as $y=x\sqrt{3}.$ This is the equation of a straight line passing through the origin with slope $\sqrt{3}.$ In general, any polar equation of the form $\theta=K$ represents a straight line through the pole with slope equal to $\tan K.$

b. First, square both sides of the equation. This gives $r^2=9.$ Next replace $r^2$ with $x^2+y^2.$ This gives the equation $x^2+y^2=9,$ which is the equation of a circle centered at the origin with radius 3. In general, any polar equation of the form $r=k$ where $k$ is a positive constant represents a circle of radius $k$ centered at the origin. (*Note*: when squaring both sides of an equation it is possible to introduce new points unintentionally. This should always be taken into consideration. However, in this case we do not introduce new points. For example, $\left(-3,\tfrac{\pi}{3}\right)$ is the same point as $\left(3,\tfrac{4\pi}{3}\right).$)

c. Multiply both sides of the equation by $r.$ This leads to $r^2=6r\cos\theta-8r\sin\theta.$ Next use the formulas

$$r^2=x^2+y^2,\quad x=r\cos\theta,\quad y=r\sin\theta.$$

This gives

$$\begin{array}{rcl} r^2 &=& 6(r\cos\theta)-8(r\sin\theta) \\[4pt] x^2+y^2 &=& 6x-8y. \end{array}$$

To put this equation into standard form, first move the variables from the right-hand side of the equation to the left-hand side, then complete the square.

$$\begin{array}{rcl} x^2+y^2 &=& 6x-8y \\[4pt] x^2-6x+y^2+8y &=& 0 \\[4pt] (x^2-6x)+(y^2+8y) &=& 0 \\[4pt] (x^2-6x+9)+(y^2+8y+16) &=& 9+16 \\[4pt] (x-3)^2+(y+4)^2 &=& 25. \end{array}$$

This is the equation of a circle with center at $(3,-4)$ and radius 5. Notice that the circle passes through the origin since the center is 5 units away.

{{< fillin
  question="Rewrite the equation $r=\sec\theta\tan\theta$ in rectangular coordinates and identify its graph. Enter the rectangular equation."
  answer="y=x^2"
  answerDisplay="$y=x^2,$ which is the equation of a parabola opening upward"
  hint="Convert to sine and cosine, then multiply both sides by cosine."
>}}

We have now seen several examples of drawing graphs of curves defined by **polar equations**. A summary of some common curves is given in the tables below, each followed by the graphs of its examples. In each equation, $a$ and $b$ are arbitrary constants.

| Name | Equation | Example |
| :--- | :--- | :--- |
| Line passing through the pole with slope $\tan K$ | $\theta=K$ | $\theta=\tfrac{\pi}{3}$ |
| Circle | $r=a\cos\theta+b\sin\theta$ | $r=2\cos\theta-3\sin\theta$ |
| Spiral | $r=a+b\theta$ | $r=\tfrac{\theta}{3}$ |

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line θ = π/3 on a polar grid, passing through the pole and rising to the right with slope √3.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301]}],"caption":"Line: \\mathit{θ} = \\mathit{π}/3","texts":[{"at":[1.5,1.2],"text":"θ = π/3","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle r = 2 cos θ − 3 sin θ on a polar grid, passing through the pole with its center at (1, −1.5), in the fourth quadrant.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[1,-1.5],"r":1.8028}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"Circle: \\mathit{r} = 2 cos \\mathit{θ} - 3 sin \\mathit{θ}","texts":[{"at":[0.4,0.75],"text":"r = 2 cos θ - 3 sin θ","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The spiral r = θ/3 on a polar grid, starting at the pole and winding counterclockwise almost three full turns, crossing the positive polar axis at about 2.1 and 4.2.","xMin":-6.35,"xMax":6.35,"yMin":-6.35,"yMax":6.35,"unit":29,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true}],"segments":[{"from":[-4.2426,-4.2426],"to":[4.2426,4.2426],"faint":true},{"from":[4.2426,-4.2426],"to":[-4.2426,4.2426],"faint":true}],"caption":"Spiral: \\mathit{r} = \\mathit{θ}/3","parametric":[{"r":"theta/3","from":0,"to":"23pi/4"}],"texts":[{"at":[3.3,4.4],"text":"r = θ/3","italic":true}]}
{{< /apfigure >}}

| Name | Equation | Example |
| :--- | :--- | :--- |
| Cardioid | $r=a(1+\cos\theta),$ $r=a(1-\cos\theta),$ $r=a(1+\sin\theta),$ $r=a(1-\sin\theta)$ | $r=3(1+\cos\theta)$ |
| Limaçon | $r=a\cos\theta+b,$ $r=a\sin\theta+b$ | $r=2+4\sin\theta$ |
| Rose | $r=a\cos(b\theta),$ $r=a\sin(b\theta)$ | $r=3\sin2\theta$ |

{{< apfigure kind="graph" >}}
{"ariaLabel":"The cardioid r = 3(1 + cos θ) on a polar grid, with its cusp at the pole and its farthest point 6 units out along the positive polar axis.","xMin":-7.35,"xMax":7.35,"yMin":-7.35,"yMax":7.35,"unit":25,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true}],"segments":[{"from":[-4.9497,-4.9497],"to":[4.9497,4.9497],"faint":true},{"from":[4.9497,-4.9497],"to":[-4.9497,4.9497],"faint":true}],"caption":"Cardioid: \\mathit{r} = 3(1 + cos \\mathit{θ})","parametric":[{"r":"3(1+cos(theta))","from":0,"to":"2pi"}],"texts":[{"at":[0.6,4.4],"text":"r = 3(1 + cos θ)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The limaçon r = 2 + 4 sin θ on a polar grid, a large loop reaching 6 units above the pole with a smaller loop inside it reaching 2 units above the pole.","xMin":-7.35,"xMax":7.35,"yMin":-7.35,"yMax":7.35,"unit":25,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true}],"segments":[{"from":[-4.9497,-4.9497],"to":[4.9497,4.9497],"faint":true},{"from":[4.9497,-4.9497],"to":[-4.9497,4.9497],"faint":true}],"caption":"Limaçon: \\mathit{r} = 2 + 4 sin \\mathit{θ}","parametric":[{"r":"2+4sin(theta)","from":0,"to":"2pi"}],"texts":[{"at":[1.2,6.35],"text":"r = 2 + 4 sin θ","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rose r = 3 sin 2θ on a polar grid, four petals of length 3, one centered in each quadrant.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"Rose: \\mathit{r} = 3 sin 2\\mathit{θ}","parametric":[{"r":"3sin(2theta)","from":0,"to":"2pi"}],"texts":[{"at":[0.8,2.75],"text":"r = 3 sin 2θ","italic":true}]}
{{< /apfigure >}}

A **cardioid** is a special case of a **limaçon** (pronounced “lee-mah-son”), in which $a=b$ or $a=-b.$ The **rose** is a very interesting curve. Notice that the graph of $r=3\sin2\theta$ has four petals. However, the graph of $r=3\sin3\theta$ has three petals as shown.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rose r = 3 sin 3θ on a polar grid, three petals of length 3: one in the first quadrant, one in the second quadrant, and one pointing straight down.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"parametric":[{"r":"3sin(3theta)","from":0,"to":"pi"}],"texts":[{"at":[0.7,2.4],"text":"r = 3 sin 3θ","italic":true}]}
{{< /apfigure >}}

*Graph of $r=3\sin3\theta.$*

If the coefficient of $\theta$ is even, the graph has twice as many petals as the coefficient. If the coefficient of $\theta$ is odd, then the number of petals equals the coefficient. You are encouraged to explore why this happens. Even more interesting graphs emerge when the coefficient of $\theta$ is not an integer. For example, if it is rational, then the curve is closed; that is, it eventually ends where it started (graph (a) below). However, if the coefficient is irrational, then the curve never closes (graph (b) below). Although it may appear that the curve is closed, a closer examination reveals that the petals just above the positive $r$ axis are slightly thicker. This is because the petal does not quite match up with the starting point.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve r = 3 sin(5θ/4) on a polar grid, ten overlapping petals of length 3 that close up on themselves.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","tickLabels":"x","xBareTicks":[-5,-4,-3,-2,-1,1,2],"xTickSides":[{"at":3,"side":"se"}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"(a) \\mathit{r} = 3 sin(5\\mathit{θ}/4)","parametric":[{"r":"3sin(5theta/4)","from":0,"to":"8pi"}],"texts":[{"at":[0.7,3.2],"text":"r = 3 sin(5θ/4)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve r = 3 sin(πθ) on a polar grid, dozens of narrow overlapping petals of length 3 that crowd together near the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","tickLabels":"x","xBareTicks":[-5,-4,-3,-2,-1,1,2],"xTickSides":[{"at":3,"side":"se"}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"(b) \\mathit{r} = 3 sin(\\mathit{πθ})","parametric":[{"r":"3sin(pi*theta)","from":0,"to":45}],"texts":[{"at":[0.8,3.2],"text":"r = 3 sin(πθ)","italic":true}]}
{{< /apfigure >}}

*Polar rose graphs of functions with (a) rational coefficient and (b) irrational coefficient. Note that the rose in part (b) is not a space-filling curve: it does not fill the disk of radius 3 centered at the origin, even though it appears to. To see this, just note that for any fixed ray from the origin, there are only a countable number of values of theta for which we get a point on the graph along that ray. What we can say, though, is that for any point in the disk, there are points as close as you please to that point on the given graph.*

### Example: Chapter Opener: Describing a Spiral

Recall the chambered nautilus introduced in the chapter opener. This creature displays a spiral when half the outer shell is cut away. It is possible to describe a spiral using rectangular coordinates. The figure below shows a spiral in rectangular coordinates. How can we describe this curve mathematically?

{{< apfigure kind="graph" >}}
{"ariaLabel":"A spiral that starts at the origin O and winds counterclockwise four full turns, reaching 5 on the positive x-axis. A segment joins O to a point P(x, y) on the outer turn in the first quadrant, and an arc labeled θ marks the angle the segment makes with the positive x-axis.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"x","yLabel":"y","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":1.6,"from":0,"to":45}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true},{"from":[0,0],"to":[2.7621,2.7621]}],"parametric":[{"r":"5theta/(8pi)","from":0,"to":"8pi"}],"points":[{"at":[2.7621,2.7621]}],"texts":[{"at":[1.8,0.65],"text":"θ","italic":true},{"at":[3.0,3.0],"text":"P(x, y)","italic":true},{"at":[-0.25,-0.4],"text":"O","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*How can we describe a spiral graph mathematically?*

**Solution**

As the point $P$ travels around the spiral in a counterclockwise direction, its distance $d$ from the origin increases. Assume that the distance $d$ is a constant multiple $k$ of the angle $\theta$ that the line segment $OP$ makes with the positive $r$-axis. Therefore $d(P,O)=k\theta,$ where $O$ is the origin. Now use the distance formula, solve for $\theta,$ and use the fact that $\tan\theta=\tfrac{y}{x}$ for $x\ne0$:

$$\begin{array}{rcl} d(P,O) &=& k\theta \\[4pt] \sqrt{(x-0)^2+(y-0)^2} &=& k\theta \\[4pt] \sqrt{x^2+y^2} &=& k\theta \\[4pt] \theta &=& \tfrac{\sqrt{x^2+y^2}}{k} \\[4pt] \tfrac{y}{x}=\tan\theta &=& \tan\left(\tfrac{\sqrt{x^2+y^2}}{k}\right) \\[4pt] y &=& x\tan\left(\tfrac{\sqrt{x^2+y^2}}{k}\right). \end{array}$$

*Source note:* the source writes $\arctan\left(\tfrac{y}{x}\right)$ for $\theta.$ The arctangent is always between $-\tfrac{\pi}{2}$ and $\tfrac{\pi}{2},$ and $\theta$ grows past that range as the spiral turns, so the tangent is used here; the last line is the source’s own.

Although this equation describes the spiral, it is not possible to solve it directly for either $x$ or $y.$ However, if we use polar coordinates, the equation becomes much simpler. In particular, $d(P,O)=r,$ and $\theta$ is the second coordinate. Therefore the equation for the spiral becomes $r=k\theta.$ Note that when $\theta=0$ we also have $r=0,$ so the spiral emanates from the origin. We can remove this restriction by adding a constant to the equation. Then the equation for the spiral becomes $r=a+k\theta$ for arbitrary constants $a$ and $k.$ This is referred to as an Archimedean spiral, after the Greek mathematician Archimedes.

Another type of spiral is the logarithmic spiral, described by the function $r=a\cdot b^{\theta}.$ A graph of the function $r=1.2(1.25^{\theta})$ is given in the figure below. This spiral describes the shell shape of the chambered nautilus.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The logarithmic spiral r = 1.2 times 1.25 to the power θ, starting 1.2 units from the pole on the positive x-axis and winding counterclockwise two full turns, each turn wider than the last, to about 19.8 on the positive x-axis.","xMin":-26.75,"xMax":26.75,"yMin":-26.75,"yMax":26.75,"unit":6.8,"grid":false,"xLabel":"x","yLabel":"y","xMarks":[{"at":5,"label":"5","italic":false},{"at":10,"label":"10","italic":false},{"at":15,"label":"15","italic":false},{"at":20,"label":"20","italic":false},{"at":25,"label":"25","italic":false}],"circles":[{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":10,"faint":true},{"at":[0,0],"r":15,"faint":true},{"at":[0,0],"r":20,"faint":true},{"at":[0,0],"r":25,"faint":true}],"segments":[{"from":[-17.6777,-17.6777],"to":[17.6777,17.6777],"faint":true},{"from":[17.6777,-17.6777],"to":[-17.6777,17.6777],"faint":true}],"parametric":[{"r":"1.2*1.25^(theta)","from":0,"to":"4pi"}],"texts":[{"at":[1.5,7.7],"text":"r = 1.2(1.25ᶿ)","italic":true}]}
{{< /apfigure >}}

*A logarithmic spiral is similar to the shape of the chambered nautilus shell.*

Suppose a curve is described in the polar coordinate system via the function $r=f(\theta).$ Since we have conversion formulas from polar to rectangular coordinates given by

$$\begin{array}{l} x=r\cos\theta \\[4pt] y=r\sin\theta, \end{array}$$

it is possible to rewrite these formulas using the function

$$\begin{array}{l} x=f(\theta)\cos\theta \\[4pt] y=f(\theta)\sin\theta. \end{array}$$

This step gives a parameterization of the curve in rectangular coordinates using $\theta$ as the parameter. For example, the spiral formula $r=a+b\theta$ from the first table of common curves becomes

$$\begin{array}{l} x=(a+b\theta)\cos\theta \\[4pt] y=(a+b\theta)\sin\theta. \end{array}$$

Letting $\theta$ range from $-\infty$ to $\infty$ generates the entire spiral.

## Symmetry in Polar Coordinates

When studying symmetry of functions in rectangular coordinates (i.e., in the form $y=f(x)$), we talk about symmetry with respect to the $y$-axis and symmetry with respect to the origin. In particular, if $f(-x)=f(x)$ for all $x$ in the domain of $f,$ then $f$ is an even function and its graph is symmetric with respect to the $y$-axis. If $f(-x)=-f(x)$ for all $x$ in the domain of $f,$ then $f$ is an odd function and its graph is symmetric with respect to the origin. By determining which types of symmetry a graph exhibits, we can learn more about the shape and appearance of the graph. Symmetry can also reveal other properties of the function that generates the graph. Symmetry in polar curves works in a similar fashion.

{{< callout type="info" >}}
**Symmetry in Polar Curves and Equations**

Consider a curve generated by the function $r=f(\theta)$ in polar coordinates.

i. The curve is symmetric about the polar axis if for every point $(r,\theta)$ on the graph, the point $(r,-\theta)$ is also on the graph. Similarly, the equation $r=f(\theta)$ is unchanged by replacing $\theta$ with $-\theta.$

ii. The curve is symmetric about the pole if for every point $(r,\theta)$ on the graph, the point $(r,\pi+\theta)$ is also on the graph. Similarly, the equation $r=f(\theta)$ is unchanged when replacing $r$ with $-r,$ or $\theta$ with $\pi+\theta.$

iii. The curve is symmetric about the vertical line $\theta=\tfrac{\pi}{2}$ if for every point $(r,\theta)$ on the graph, the point $(r,\pi-\theta)$ is also on the graph. Similarly, the equation $r=f(\theta)$ is unchanged when $\theta$ is replaced by $\pi-\theta.$
{{< /callout >}}

The following table shows examples of each type of symmetry, and the graphs of the examples follow it.

| Symmetry | Example |
| :--- | :--- |
| **Symmetry with respect to the polar axis:** For every point $(r,\theta)$ on the graph, there is also a point reflected directly across the horizontal (polar) axis. | $r=2-2\cos\theta$ |
| **Symmetry with respect to the pole:** For every point $(r,\theta)$ on the graph, there is also a point on the graph that is reflected through the pole as well. | $r^2=9\cos\left(2\theta-\tfrac{\pi}{2}\right)$ |
| **Symmetry with respect to the vertical line $\theta=\tfrac{\pi}{2}$:** For every point $(r,\theta)$ on the graph, there is also a point reflected directly across the vertical axis. | $r=2-2\sin\theta$ |

{{< apfigure kind="graph" >}}
{"ariaLabel":"The cardioid r = 2 − 2 cos θ, opening to the left with its cusp at the pole. A point (r, θ) on its upper half and the point (r, −θ) directly below it, on the lower half, are marked.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"Symmetry with respect to the polar axis","parametric":[{"r":"2-2cos(theta)","from":0,"to":"2pi"}],"points":[{"at":[-3.1691,1.9269]},{"at":[-3.1691,-1.9269]}],"texts":[{"at":[-3.3,2.15],"text":"(r, θ)","italic":true,"anchor":"end"},{"at":[-3.3,-2.45],"text":"(r, -θ)","italic":true,"anchor":"end"},{"at":[0.35,2.15],"text":"r = 2 - 2 cos θ","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve r² = 9 cos(2θ − π/2), two loops that meet at the pole, one in the first quadrant and one in the third. A point (r, θ) on the first loop and the point (−r, θ) directly opposite it through the pole are marked.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"Symmetry with respect to the pole","parametric":[{"r":"3sqrt(sin(2theta))","from":0,"to":"pi/2"},{"r":"-3sqrt(sin(2theta))","from":0,"to":"pi/2"}],"points":[{"at":[1.4907,2.4136]},{"at":[-1.4907,-2.4136]}],"texts":[{"at":[1.5,2.7],"text":"(r, θ)","italic":true},{"at":[-1.5,-3.0],"text":"(-r, θ)","italic":true,"anchor":"end"},{"at":[-0.3,1.2],"text":"r² = 9 cos(2θ - π/2)","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The cardioid r = 2 − 2 sin θ, hanging below its cusp at the pole. A point (r, θ) on its left half and the point (r, π − θ) level with it on the right half are marked.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"caption":"Symmetry with respect to the vertical line \\mathit{θ} = \\mathit{π}/2","parametric":[{"r":"2-2sin(theta)","from":0,"to":"2pi"}],"points":[{"at":[-2.5981,-1.5]},{"at":[2.5981,-1.5]}],"texts":[{"at":[-2.8,-1.6],"text":"(r, θ)","italic":true,"anchor":"end"},{"at":[2.8,-1.6],"text":"(r, π - θ)","italic":true},{"at":[0.9,0.85],"text":"r = 2 - 2 sin θ","italic":true}]}
{{< /apfigure >}}

### Example: Using Symmetry to Graph a Polar Equation

Find the symmetry of the rose defined by the equation $r=3\sin(2\theta)$ and create a graph.

**Solution**

Suppose the point $(r,\theta)$ is on the graph of $r=3\sin(2\theta).$

i. To test for symmetry about the polar axis, first try replacing $\theta$ with $-\theta.$ This gives $r=3\sin(2(-\theta))=-3\sin(2\theta).$ Since this changes the original equation, this test is not satisfied. However, returning to the original equation and replacing $r$ with $-r$ and $\theta$ with $\pi-\theta$ yields

$$\begin{array}{l} -r=3\sin(2(\pi-\theta)) \\[4pt] -r=3\sin(2\pi-2\theta) \\[4pt] -r=3\sin(-2\theta) \\[4pt] -r=-3\sin2\theta. \end{array}$$

Multiplying both sides of this equation by $-1$ gives $r=3\sin2\theta,$ which is the original equation. This demonstrates that the graph is symmetric with respect to the polar axis.

ii. To test for symmetry with respect to the pole, first replace $r$ with $-r,$ which yields $-r=3\sin(2\theta).$ Multiplying both sides by $-1$ gives $r=-3\sin(2\theta),$ which does not agree with the original equation. Therefore the equation does not pass the test for this symmetry. However, returning to the original equation and replacing $\theta$ with $\theta+\pi$ gives

$$\begin{array}{rcl} r &=& 3\sin(2(\theta+\pi)) \\[4pt] &=& 3\sin(2\theta+2\pi) \\[4pt] &=& 3(\sin2\theta\cos2\pi+\cos2\theta\sin2\pi) \\[4pt] &=& 3\sin2\theta. \end{array}$$

Since this agrees with the original equation, the graph is symmetric about the pole.

iii. To test for symmetry with respect to the vertical line $\theta=\tfrac{\pi}{2},$ first replace both $r$ with $-r$ and $\theta$ with $-\theta.$

$$\begin{array}{l} -r=3\sin(2(-\theta)) \\[4pt] -r=3\sin(-2\theta) \\[4pt] -r=-3\sin2\theta. \end{array}$$

Multiplying both sides of this equation by $-1$ gives $r=3\sin2\theta,$ which is the original equation. Therefore the graph is symmetric about the vertical line $\theta=\tfrac{\pi}{2}.$

This graph has symmetry with respect to the polar axis, the origin, and the vertical line going through the pole. To graph the function, tabulate values of $\theta$ between 0 and $\pi/2$ and then reflect the resulting graph.

| $\theta$ | $r$ |
| :--- | :--- |
| $0$ | $0$ |
| $\tfrac{\pi}{6}$ | $\tfrac{3\sqrt{3}}{2}\approx2.6$ |
| $\tfrac{\pi}{4}$ | $3$ |
| $\tfrac{\pi}{3}$ | $\tfrac{3\sqrt{3}}{2}\approx2.6$ |
| $\tfrac{\pi}{2}$ | $0$ |

This gives one petal of the rose, as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"One petal of the curve r = 3 sin 2θ, for θ from 0 to π/2, in the first quadrant: it leaves the pole, reaches 3 units from the pole at θ = π/4, and returns to the pole.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"parametric":[{"r":"3sin(2theta)","from":0,"to":"pi/2"}],"texts":[{"at":[0.6,4.05],"text":"r = 3 sin 2θ","italic":true},{"at":[0.6,2.8],"text":"0 ≤ θ ≤ π/2","italic":true}]}
{{< /apfigure >}}

*The graph of the equation between $\theta=0$ and $\theta=\pi/2.$*

Reflecting this image into the other three quadrants gives the entire graph as shown.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The whole graph of r = 3 sin 2θ, a rose with four petals of length 3, one centered in each quadrant.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":34,"grid":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-3.5355,-3.5355],"to":[3.5355,3.5355],"faint":true},{"from":[3.5355,-3.5355],"to":[-3.5355,3.5355],"faint":true}],"parametric":[{"r":"3sin(2theta)","from":0,"to":"2pi"}],"texts":[{"at":[0.8,2.75],"text":"r = 3 sin 2θ","italic":true}]}
{{< /apfigure >}}

*The entire graph of the equation is called a four-petaled rose.*

{{< multiplechoice
  question="Determine the symmetry of the graph determined by the equation $r=2\cos(3\theta).$ The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="the polar axis only"
  hint="Use the tests in “Symmetry in Polar Curves and Equations” above."
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

## Key concepts

- The polar coordinate system provides an alternative way to locate points in the plane.
- Convert points between rectangular and polar coordinates using the formulas

  $$x=r\cos\theta\quad\text{and}\quad y=r\sin\theta$$

  and

  $$r=\sqrt{x^2+y^2}\quad\text{and}\quad\tan\theta=\tfrac{y}{x}.$$

- To sketch a polar curve from a given polar function, make a table of values and take advantage of periodic properties.
- Use the conversion formulas to convert equations between rectangular and polar coordinates.
- Identify symmetry in polar curves, which can occur through the pole, the horizontal axis, or the vertical axis.

## Key terms

- **angular coordinate** — $\theta$ the angle formed by a line segment connecting the origin to a point in the polar coordinate system with the positive radial ($x$) axis, measured counterclockwise
- **cardioid** — a plane curve traced by a point on the perimeter of a circle that is rolling around a fixed circle of the same radius; the equation of a cardioid is $r=a(1+\sin\theta)$ or $r=a(1+\cos\theta)$
- **limaçon** — the graph of the equation $r=a+b\sin\theta$ or $r=a+b\cos\theta.$ If $a=b$ then the graph is a cardioid
- **polar axis** — the horizontal axis in the polar coordinate system corresponding to $r\ge0$
- **polar coordinate system** — a system for locating points in the plane. The coordinates are $r,$ the radial coordinate, and $\theta,$ the angular coordinate
- **polar equation** — an equation or function relating the radial coordinate to the angular coordinate in the polar coordinate system
- **pole** — the central point of the polar coordinate system, equivalent to the origin of a Cartesian system
- **radial coordinate** — $r$ the coordinate in the polar coordinate system that measures the distance from a point in the plane to the pole
- **rose** — graph of the polar equation $r=a\cos(b\theta)$ or $r=a\sin(b\theta)$ for positive constants $a$ and $b$
- **space-filling curve** — a curve that completely occupies a two-dimensional subset of the real plane

*Source note:* the source’s entry for rose has only $\cos2\theta$ and $\sin2\theta,$ which give four petals; this section also calls curves with other coefficients of $\theta$ roses.

## Practice

### Locate points in a plane by using polar coordinates

For the following exercises, consider the polar graph below. Its circles are 1 unit apart. Give two sets of polar coordinates for each point.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A polar grid with circles at distances 1 through 5 and a spoke every π/6. Point A is on the first circle, on the first spoke above the polar axis. Point B is on the third circle, on the second spoke below the polar axis. Point C is on the third circle, on the axis to the left of the pole. Point D is on the fifth circle, on the first spoke below that left-hand axis.","xMin":-5.35,"xMax":5.35,"yMin":-5.35,"yMax":5.35,"unit":38,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true}],"segments":[{"from":[-4.3301,-2.5],"to":[4.3301,2.5],"faint":true},{"from":[-2.5,-4.3301],"to":[2.5,4.3301],"faint":true},{"from":[2.5,-4.3301],"to":[-2.5,4.3301],"faint":true},{"from":[4.3301,-2.5],"to":[-4.3301,2.5],"faint":true}],"points":[{"at":[0.866,0.5],"label":"\\mathit{A}","labelSide":"ne"},{"at":[1.5,-2.5981],"label":"\\mathit{B}","labelSide":"ne"},{"at":[-3,0],"label":"\\mathit{C}","labelSide":"se"},{"at":[-4.3301,-2.5],"label":"\\mathit{D}","labelSide":"sw"}]}
{{< /apfigure >}}

{{< fillin
  question="Coordinates of point $B$ in the graph above. Enter the pair $(r,\theta)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(3,\frac{5\pi}{3})"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\left(3,\tfrac{5\pi}{3}\right)$"
  hint="Count circles outward from the pole for $r,$ and count spokes counterclockwise from the polar axis for $\theta.$"
>}}

{{< fillin
  question="Coordinates of point $B$ in the graph above. Enter the pair $(r,\theta)$ with $r<0$ and $0\le\theta<2\pi.$"
  answer="(-3,\frac{2\pi}{3})"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\left(-3,\tfrac{2\pi}{3}\right)$"
  hint="When $r$ is negative, the point lies on the ray opposite the terminal ray of $\theta.$"
>}}

{{< fillin
  question="Coordinates of point $D$ in the graph above. Enter the pair $(r,\theta)$ with $r>0$ and $0\le\theta<2\pi.$"
  answer="(5,\frac{7\pi}{6})"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\left(5,\tfrac{7\pi}{6}\right)$"
  hint="Count circles outward from the pole for $r,$ and count spokes counterclockwise from the polar axis for $\theta.$"
>}}

{{< fillin
  question="Coordinates of point $D$ in the graph above. Enter the pair $(r,\theta)$ with $r<0$ and $0\le\theta<2\pi.$"
  answer="(-5,\frac{\pi}{6})"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\left(-5,\tfrac{\pi}{6}\right)$"
  hint="When $r$ is negative, the point lies on the ray opposite the terminal ray of $\theta.$"
>}}

### Convert points between rectangular and polar coordinates

{{< fillin
  question="The rectangular coordinates of a point are given: $(3,-4).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Round to three decimal places. Enter the pair with $r>0.$"
  answer="(5,5.356)"
  answerForm="decimal"
  answerDisplay="$(5,5.356)$"
  hint="Decide which quadrant the point is in, then adjust the angle that the inverse tangent gives so that it lies in that quadrant and in the interval."
>}}

{{< fillin
  question="The rectangular coordinates of a point are given: $(3,-4).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Round to three decimal places. Enter the pair with $r<0.$"
  answer="(-5,2.214)"
  answerForm="decimal"
  answerDisplay="$(-5,2.214)$"
  hint="Changing the sign of $r$ turns the ray half a turn. Choose the angle that is in the interval."
>}}

{{< fillin
  question="The rectangular coordinates of a point are given: $(-6,8).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Round to three decimal places. Enter the pair with $r>0.$"
  answer="(10,2.214)"
  answerForm="decimal"
  answerDisplay="$(10,2.214)$"
  hint="Decide which quadrant the point is in, then adjust the angle that the inverse tangent gives so that it lies in that quadrant and in the interval."
>}}

{{< fillin
  question="The rectangular coordinates of a point are given: $(-6,8).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Round to three decimal places. Enter the pair with $r<0.$"
  answer="(-10,5.356)"
  answerForm="decimal"
  answerDisplay="$(-10,5.356)$"
  hint="Changing the sign of $r$ turns the ray half a turn. Choose the angle that is in the interval."
>}}

{{< fillin
  question="The rectangular coordinates of a point are given: $(3,-\sqrt{3}).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Enter exact values. Enter the pair with $r>0.$"
  answer="(2\sqrt{3},\frac{11\pi}{6})"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(2\sqrt{3},\tfrac{11\pi}{6}\right)$"
  hint="The tangent of the angle is a value from the unit circle. Use the quadrant of the point to choose the angle."
>}}

{{< fillin
  question="The rectangular coordinates of a point are given: $(3,-\sqrt{3}).$ Find two sets of polar coordinates for the point in $(0,2\pi].$ Enter exact values. Enter the pair with $r<0.$"
  answer="(-2\sqrt{3},\frac{5\pi}{6})"
  answerForm="evaluated-trig radians simplified-radical no-like-terms"
  answerDisplay="$\left(-2\sqrt{3},\tfrac{5\pi}{6}\right)$"
  hint="Changing the sign of $r$ turns the ray half a turn. Choose the angle that is in the interval."
>}}

{{< fillin
  question="Find rectangular coordinates for the given point in polar coordinates: $\left(-2,\tfrac{\pi}{6}\right).$ Enter the ordered pair $(x,y).$"
  answer="(-\sqrt{3},-1)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(-\sqrt{3},-1)$"
  hint="Substitute into $x=r\cos\theta$ and $y=r\sin\theta,$ keeping the sign of $r.$"
>}}

{{< fillin
  question="Find rectangular coordinates for the given point in polar coordinates: $\left(1,\tfrac{7\pi}{6}\right).$ Enter the ordered pair $(x,y).$"
  answer="(-\frac{\sqrt{3}}{2},-\frac{1}{2})"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\left(-\tfrac{\sqrt{3}}{2},-\tfrac{1}{2}\right)$"
  hint="Substitute into $x=r\cos\theta$ and $y=r\sin\theta,$ and use the quadrant of the angle for the signs."
>}}

{{< fillin
  question="Find rectangular coordinates for the given point in polar coordinates: $\left(0,\tfrac{\pi}{2}\right).$ Enter the ordered pair $(x,y).$"
  answer="(0,0)"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$(0,0)$"
  hint="Substitute into $x=r\cos\theta$ and $y=r\sin\theta.$ Which of the two numbers is the distance from the pole?"
>}}

### Sketch polar curves from given equations

{{< multiplechoice
  question="Without using technology, sketch the polar curve $\theta=\tfrac{2\pi}{3}.$ Which graph is it?"
  mode="graph"
  answerIndex="3"
  hint="The equation fixes the angle and lets $r$ be any number, positive or negative. Compare the angle with the diagonal spokes."
>}}
{"ariaLabel":"A straight line through the pole of a polar grid, rising to the right, steeper than the diagonal spoke.","xMin":-4.35,"xMax":4.35,"yMin":-4.35,"yMax":4.35,"unit":30,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true}],"segments":[{"from":[-2.8284,-2.8284],"to":[2.8284,2.8284],"faint":true},{"from":[2.8284,-2.8284],"to":[-2.8284,2.8284],"faint":true},{"from":[-2,-3.4641],"to":[2,3.4641]}]}
===OPT===
{"ariaLabel":"A straight line through the pole of a polar grid, falling to the right, less steep than the diagonal spoke.","xMin":-4.35,"xMax":4.35,"yMin":-4.35,"yMax":4.35,"unit":30,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true}],"segments":[{"from":[-2.8284,-2.8284],"to":[2.8284,2.8284],"faint":true},{"from":[2.8284,-2.8284],"to":[-2.8284,2.8284],"faint":true},{"from":[3.4641,-2],"to":[-3.4641,2]}]}
===OPT===
{"ariaLabel":"A straight line through the pole of a polar grid, rising to the right, less steep than the diagonal spoke.","xMin":-4.35,"xMax":4.35,"yMin":-4.35,"yMax":4.35,"unit":30,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true}],"segments":[{"from":[-2.8284,-2.8284],"to":[2.8284,2.8284],"faint":true},{"from":[2.8284,-2.8284],"to":[-2.8284,2.8284],"faint":true},{"from":[-3.4641,-2],"to":[3.4641,2]}]}
===OPT===
{"ariaLabel":"A straight line through the pole of a polar grid, falling to the right, steeper than the diagonal spoke.","xMin":-4.35,"xMax":4.35,"yMin":-4.35,"yMax":4.35,"unit":30,"grid":false,"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true}],"segments":[{"from":[-2.8284,-2.8284],"to":[2.8284,2.8284],"faint":true},{"from":[2.8284,-2.8284],"to":[-2.8284,2.8284],"faint":true},{"from":[2,-3.4641],"to":[-2,3.4641]}]}
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use technology to plot $r=e^{-0.1\theta}$ for $-10\le\theta\le10.$ Which graph is it?"
  mode="graph"
  answerIndex="2"
  hint="Compute $r$ at the two ends of the interval, and find the direction of the ray at each end."
>}}
{"ariaLabel":"A spiral on a polar grid that starts at the pole and winds counterclockwise about three turns with evenly spaced turns, ending 2 units from the pole in the third quadrant.","xMin":-3.35,"xMax":3.35,"yMin":-3.35,"yMax":3.35,"unit":42,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true}],"segments":[{"from":[-2.1213,-2.1213],"to":[2.1213,2.1213],"faint":true},{"from":[2.1213,-2.1213],"to":[-2.1213,2.1213],"faint":true}],"parametric":[{"r":"1+0.1theta","from":-10,"to":10}]}
===OPT===
{"ariaLabel":"A spiral on a polar grid that starts about 0.4 units from the pole and winds counterclockwise about three turns, each gap wider than the last, ending about 2.7 units from the pole in the third quadrant.","xMin":-3.35,"xMax":3.35,"yMin":-3.35,"yMax":3.35,"unit":42,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true}],"segments":[{"from":[-2.1213,-2.1213],"to":[2.1213,2.1213],"faint":true},{"from":[2.1213,-2.1213],"to":[-2.1213,2.1213],"faint":true}],"parametric":[{"r":"e^(0.1theta)","from":-10,"to":10}]}
===OPT===
{"ariaLabel":"A spiral on a polar grid that starts about 0.4 units from the pole and winds clockwise about three turns, each gap wider than the last, ending about 2.7 units from the pole in the second quadrant.","xMin":-3.35,"xMax":3.35,"yMin":-3.35,"yMax":3.35,"unit":42,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true}],"segments":[{"from":[-2.1213,-2.1213],"to":[2.1213,2.1213],"faint":true},{"from":[2.1213,-2.1213],"to":[-2.1213,2.1213],"faint":true}],"parametric":[{"r":"e^(-0.1theta)","from":-10,"to":10}]}
===OPT===
{"ariaLabel":"A spiral on a polar grid that starts at the pole and winds clockwise about three turns with evenly spaced turns, ending 2 units from the pole in the second quadrant.","xMin":-3.35,"xMax":3.35,"yMin":-3.35,"yMax":3.35,"unit":42,"grid":false,"xLabel":"","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true}],"segments":[{"from":[-2.1213,-2.1213],"to":[2.1213,2.1213],"faint":true},{"from":[2.1213,-2.1213],"to":[-2.1213,2.1213],"faint":true}],"parametric":[{"r":"1-0.1theta","from":-10,"to":10}]}
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use a graphing utility and sketch the graph of $r=\tfrac{6}{2\sin\theta-3\cos\theta}.$ Which kind of curve is it?"
  answer="line"
  hint="Multiply both sides by the denominator, then use the conversion formulas."
>}}
line
circle
spiral
cardioid
limaçon
rose
{{< /multiplechoice >}}

### Convert equations between rectangular and polar coordinates

{{< fillin
  question="Describe the graph of the polar equation $\theta=\tfrac{\pi}{4}.$ Confirm the description by converting into a rectangular equation. Enter the rectangular equation."
  answer="y=x"
  answerDisplay="the line $y=x$"
  hint="Take the tangent of both sides."
>}}

{{< fillin
  question="Describe the graph of the polar equation $r=\csc\theta.$ Confirm the description by converting into a rectangular equation. Enter the rectangular equation."
  answer="y=1"
  answerForm="solved:y decimal"
  answerDisplay="$y=1$"
  hint="Write the cosecant in terms of the sine, then clear the fraction."
>}}

{{< fillin
  question="Convert the rectangular equation $x^2-y^2=16$ to polar form and sketch its graph. Enter the polar equation."
  answer="r^2\cos(2\theta)=16"
  accept="r=4\sqrt{\sec(2\theta)};;r=\pm4\sqrt{\sec(2\theta)};;r=\pm\frac{4}{\sqrt{\cos(2\theta)}};;r=\pm\sqrt{16\sec(2\theta)};;r=\pm\sqrt{\frac{16}{\cos(2\theta)}}"
  answerDisplay="$r^2\cos(2\theta)=16$ or $r^2=16\sec(2\theta),$ a hyperbola"
  hint="Substitute for $x$ and $y,$ factor out the common power of $r,$ and look for a double-angle identity."
>}}

{{< fillin
  question="Convert the rectangular equation $3x-y=2$ to polar form and sketch its graph. Enter the polar equation."
  answer="r=\frac{2}{3\cos\theta-\sin\theta}"
  answerDisplay="$r=\tfrac{2}{3\cos\theta-\sin\theta}$"
  hint="Substitute for $x$ and $y,$ then factor out $r.$"
>}}

### Identify symmetry in polar curves and equations

{{< multiplechoice
  question="Determine whether the graph of the polar equation $r=\cos\left(\tfrac{\theta}{5}\right)$ is symmetric with respect to the $x$-axis, the $y$-axis, or the origin."
  answer="the $x$-axis only"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the $x$-axis only
the $y$-axis only
the origin only
all three
none of the three
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the graph of the polar equation $r=1+\cos\theta$ is symmetric with respect to the $x$-axis, the $y$-axis, or the origin."
  answer="the $x$-axis only"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the $x$-axis only
the $y$-axis only
the origin only
all three
none of the three
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch a graph of the polar equation $r=1+\sin\theta$ and identify any symmetry. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="the line $\theta=\tfrac{\pi}{2}$ only"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch a graph of the polar equation $r=3\cos(2\theta)$ and identify any symmetry. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="all three"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch a graph of the polar equation $r=2\theta$ for $\theta\ge0$ and identify any symmetry. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="none of the three"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

*Source note:* the source gives no range for $\theta$ in the exercise on $r=2\theta,$ and its answer is for the part of the spiral its graph shows, $\theta\ge0.$ The range is stated here because it changes the answer.

{{< multiplechoice
  question="Sketch a graph of the polar equation $r^2=4\cos(2\theta)$ and identify any symmetry. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="all three"
  hint="Try each symmetry test. A point has more than one pair of polar coordinates, so if one form of a test fails, try another form or look at the graph."
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 3, Section 1.3: Polar Coordinates](https://openstax.org/books/calculus-volume-3/pages/1-3-polar-coordinates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs, with the fractions in their labels set on one line. The source’s pictures of tables are set as tables with their graphs below them, a sentence saying so is added in two places, and the table of symmetries is given a heading row. The rose with an irrational coefficient is drawn one petal past the source’s, so that the thicker petal the text describes can be seen. The angle in the graph of the spiral is labeled. The photograph of a nautilus shell is omitted. Cross-references to numbered equations, figures, and examples are reworded to name the thing or point to it in place; two of them, for the formulas that convert $\left(-2,\tfrac{4\pi}{3}\right)$ and for the example on transforming equations, are corrected. In the table for $r=4\sin\theta$ the decimal value of $2\sqrt{3}$ is corrected, with a note, and above it “The result of steps 1–3 appear” is corrected to “appears”. Four statements are corrected, each with a note: the formula for $r$ when it is positive, the formulas recalled after the graph of the circle, the use of the arctangent in the example on the spiral, and the key term rose. The caption of the two roses names the key term space-filling curve, which the source defines and does not use. Each checkpoint is an interactive component. The checkpoint on converting two points is asked as two items, its hint divided between them, with an instruction that fixes which pair of polar coordinates to enter; the checkpoints that ask for a plot of two points and for the graph of $r=4+4\cos\theta$ are each a choice among four graphs, and the sentence from the second one’s answer follows it; the graph in the checkpoint on symmetry and the name of the curve in the one on $r=\sec\theta\tan\theta$ are not asked. Selected end-of-section exercises are adapted into interactive practice, each exercise’s instruction carried in its own stem where the next one belongs to another set, with instructions added on how to enter each answer and the [T] technology marker dropped; the practice hints were written for this page. The graph with points $B$ and $D$ has its circles numbered and a sentence added that gives their spacing, and an instruction fixes the range of each angle, so that one of the source’s four pairs is written with a positive angle. The exercise that the source answers with exact values asks for them, where its instruction says to round. Where an exercise also asks for a description or a sketch beside an equation or a symmetry, only the equation or the symmetry is asked. The exercise on $r=2\theta$ states a range for $\theta,$ with a note, and the exercise on $r=\tfrac{6}{2\sin\theta-3\cos\theta}$ asks for the kind of curve. The exercise on $r=\theta$ is not included, because the rectangular equation the source prints for it holds more points than the spiral. Exercises that ask only for a point to be plotted, the exercise on $r=e^{\sin\theta}-2\cos(4\theta),$ which is answered by a graph alone, the exploration of $r=e^{-0.001\theta},$ whose answers vary, exercises that repeat an example, a checkpoint, or a table of the section, and exercises the source leaves without an answer are not included.</small>
