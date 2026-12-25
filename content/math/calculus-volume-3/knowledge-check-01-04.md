---
title: 'Knowledge Check: Chapters 1–4'
description: >-
  A cumulative self-test covering parametric equations and polar
  coordinates, vectors in space, vector-valued functions, and the
  differentiation of functions of several variables — adapted from the
  Chapter Review Exercises of OpenStax Calculus Volume 3 and graded against
  the book's official Answer Key, corrected where the printed answer is
  wrong.
source_chapters: "1-4"
weight: 5
---

{{< callout type="info" >}}
  **Test yourself on Chapters 1–4.** The questions come from the source
  textbook's Chapter Review Exercises and are graded against the book's
  official Answer Key, corrected where the printed answer is wrong; the
  corrections, and one exception to the source of the questions, in
  Section 4.1, are described at the foot of the page. There are no hints — treat it like a test.
  Questions are grouped by the section they cover, so a miss tells you
  exactly which section to review.
{{< /callout >}}

*Typing an answer: type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line.*

## Chapter 1: Parametric Equations and Polar Coordinates

### 1.1 Parametric Equations

{{< fillin
  question="Sketch the parametric curve and eliminate the parameter to find the Cartesian equation of the curve: $x=e^t,$ $y=1-e^{3t},$ $0\le t\le1.$ Enter the Cartesian equation."
  answer="y=1-x^3"
  accept="x=\sqrt[3]{1-y}"
  answerDisplay="$y=1-x^3$"
>}}

{{< multiplechoice
  question="Which graph is a sketch of the parametric curve $x=e^t,$ $y=1-e^{3t},$ $0\le t\le1?$"
  mode="graph"
  answerIndex="2"
>}}
{"ariaLabel":"A curve that rises more and more steeply from an endpoint at (1, 0) to an endpoint near (2.7, 19.1).","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"e^t","y":"e^(3t)-1","from":0,"to":1}]}
===OPT===
{"ariaLabel":"A curve that falls from the upper left, levels off as it crosses the y-axis at 1, passes through (1, 0), and falls steeply to the lower right, running off the graph at both ends.","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"t","y":"1-t^3","from":-3.2,"to":3.2}]}
===OPT===
{"ariaLabel":"A curve that falls more and more steeply from an endpoint at (1, 0) to an endpoint near (2.7, −19.1).","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"e^t","y":"1-e^(3t)","from":0,"to":1}]}
===OPT===
{"ariaLabel":"A curve that rises from the lower left, levels off as it crosses the y-axis at −1, passes through (1, 0), and rises steeply to the upper right, running off the graph at both ends.","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"t","y":"t^3-1","from":-3.2,"to":3.2}]}
{{< /multiplechoice >}}

{{< fillin
  question="Sketch the parametric curve and eliminate the parameter to find the Cartesian equation of the curve: $x=4\cos\phi,$ $y=1-\sin\phi,$ $0\le\phi\le2\pi.$ Enter the Cartesian equation."
  answer="\frac{x^2}{16}+(y-1)^2=1"
  accept="y=1+\sqrt{1-\frac{x^2}{16}},y=1-\sqrt{1-\frac{x^2}{16}};;y=1-\sqrt{1-\frac{x^2}{16}},y=1+\sqrt{1-\frac{x^2}{16}};;x=4\sqrt{1-(y-1)^2},x=-4\sqrt{1-(y-1)^2};;x=-4\sqrt{1-(y-1)^2},x=4\sqrt{1-(y-1)^2}"
  answerDisplay="$\tfrac{x^2}{16}+(y-1)^2=1$"
>}}

### 1.2 Calculus of Parametric Curves

{{< multiplechoice
  question="True or false? Given $x=f(t)$ and $y=g(t),$ if $\tfrac{dx}{dy}=\tfrac{dy}{dx},$ then $f(t)=g(t)+C,$ where $C$ is a constant."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the arc length of the curve over the given interval: $x=3t+4,$ $y=9t-2,$ $0\le t\le3.$ Enter the exact value."
  answer="9\sqrt{10}"
  answerForm="simplified-radical"
  answerDisplay="$9\sqrt{10}$"
>}}

### 1.3 Polar Coordinates

{{< multiplechoice
  question="Sketch the polar curve $r=5\cos(5\theta)$ and determine what type of symmetry exists, if any. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="the polar axis only"
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

*To enter $\theta,$ type theta.*

{{< fillin
  question="Find the polar equation for the curve given as a Cartesian equation: $y^2=4+x^2.$ Enter the polar equation."
  answer="r^2=\frac{4}{\sin^2\theta-\cos^2\theta}"
  accept="r=\frac{2}{\sqrt{-\cos(2\theta)}};;r=\pm\frac{2}{\sqrt{-\cos(2\theta)}};;r=\frac{2}{\sqrt{\sin^2\theta-\cos^2\theta}};;r=\pm\frac{2}{\sqrt{\sin^2\theta-\cos^2\theta}};;r=\pm\sqrt{\frac{4}{\sin^2\theta-\cos^2\theta}};;r=\pm2\sqrt{-\sec(2\theta)};;r=\pm\sqrt{-4\sec(2\theta)};;r=\pm\sqrt{\frac{-4}{\cos(2\theta)}};;r=\pm\sqrt{-\frac{4}{\cos(2\theta)}};;r=\pm\frac{2}{\sqrt{1-2\cos^2\theta}};;r=\pm\frac{2}{\sqrt{2\sin^2\theta-1}};;r=-\frac{2}{\sqrt{-\cos(2\theta)}};;r=\pm\sqrt{\frac{4}{1-2\cos^2\theta}};;r=\pm\sqrt{\frac{4}{2\sin^2\theta-1}}"
  answerDisplay="$r^2=\tfrac{4}{\sin^2\theta-\cos^2\theta}$"
>}}

### 1.4 Area and Arc Length in Polar Coordinates

{{< fillin
  question="Find an equation of the tangent line to the given curve, and graph both the function and its tangent line: $r=3+\cos(2\theta),$ $\theta=\tfrac{3\pi}{4}.$ Enter the equation in the form $y=mx+b$ with exact coefficients."
  answer="y=\frac{1}{5}x+\frac{9\sqrt{2}}{5}"
  answerForm="solved:y"
  answerDisplay="$y=\tfrac{3\sqrt{2}}{2}+\tfrac{1}{5}\left(x+\tfrac{3\sqrt{2}}{2}\right),$ or $y=\tfrac{1}{5}x+\tfrac{9\sqrt{2}}{5}$"
>}}

### 1.5 Conic Sections

{{< fillin
  question="Find the Cartesian equation describing the given shape: a parabola with focus $(2,-5)$ and directrix $x=6.$ Enter the equation in the form $(x-h)^2=4p(y-k)$ or $(y-k)^2=4p(x-h),$ where $p$ is negative if the parabola opens down or to the left."
  answer="(y+5)^2=-8(x-4)"
  answerForm="parabola-standard-form no-like-terms"
  answerDisplay="$(y+5)^2=-8(x-4)$"
>}}

{{< fillin
  question="Find the Cartesian equation describing the given shape: a hyperbola with vertices at $(-2,3)$ and $(-2,-5)$ and foci at $(-2,-6)$ and $(-2,4).$ Enter the equation in standard form."
  answer="\frac{(y+1)^2}{16}-\frac{(x+2)^2}{9}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{(y+1)^2}{16}-\tfrac{(x+2)^2}{9}=1$"
>}}

{{< multiplechoice
  question="Determine the eccentricity and identify the conic $r=\tfrac{4}{3-2\cos\theta},$ and sketch the conic. Which conic is it?"
  answer="ellipse"
>}}
parabola
ellipse
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="Determine the eccentricity of the conic $r=\tfrac{4}{3-2\cos\theta}.$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$e=\tfrac{2}{3}$"
>}}

{{< multiplechoice
  question="Determine the Cartesian equation describing the orbit of Pluto around the Sun. The length of the major axis is $39.26$ AU and the length of the minor axis is $38.07$ AU. Place the center of the orbit at the origin and the major axis along the $x$-axis."
  answer="$\tfrac{y^2}{19.035^2}+\tfrac{x^2}{19.63^2}=1$"
>}}
$\tfrac{y^2}{38.07^2}+\tfrac{x^2}{39.26^2}=1$
$\tfrac{y^2}{19.63^2}+\tfrac{x^2}{19.035^2}=1$
$\tfrac{y^2}{39.26^2}+\tfrac{x^2}{38.07^2}=1$
$\tfrac{y^2}{19.035^2}+\tfrac{x^2}{19.63^2}=1$
{{< /multiplechoice >}}

{{< fillin
  question="The orbit of Pluto around the Sun is an ellipse. The length of the major axis is $39.26$ AU and the length of the minor axis is $38.07$ AU. What is the eccentricity? Round to three decimal places."
  answer="0.244"
  answerForm="decimal"
  answerDisplay="$e\approx0.244$"
>}}

*Source note:* The eccentricity the source prints does not follow from the two lengths it gives; the answer graded here does. The two lengths are the source’s, and they are about half the lengths of the axes of Pluto’s real orbit.

## Chapter 2: Vectors in Space

### 2.1 Vectors in the Plane

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Use the given vectors $\mathbf{a}=9\mathbf{i}-2\mathbf{j}$ and $\mathbf{b}=-3\mathbf{i}+\mathbf{j}$ to find $3\mathbf{a}+\mathbf{b}.$"
  answer="\langle24,-5\rangle"
  answerForm="decimal"
  answerDisplay="$\langle24,-5\rangle$"
>}}

{{< fillin
  question="Use the given vector $\mathbf{a}=9\mathbf{i}-2\mathbf{j}$ to find $\lVert\mathbf{a}\rVert.$ Enter the exact value."
  answer="\sqrt{85}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{85}$"
>}}

{{< fillin
  question="Consider a small boat crossing a river. When the boat reaches the shore, two ropes are thrown to people to help pull the boat ashore. One rope is at an angle of $25^\circ$ to one side of the direction in which the boat must be pulled, and the other is at $35^\circ$ to the other side. If the boat must be pulled straight and at a force of $500\text{ N},$ find the magnitude of force for each rope. Enter the magnitude of the force for the rope at $25^\circ,$ in newtons, rounded to the nearest whole number."
  answer="331"
  answerForm="decimal"
  answerDisplay="$331$ N"
>}}

{{< fillin
  question="Consider a small boat crossing a river. When the boat reaches the shore, two ropes are thrown to people to help pull the boat ashore. One rope is at an angle of $25^\circ$ to one side of the direction in which the boat must be pulled, and the other is at $35^\circ$ to the other side. If the boat must be pulled straight and at a force of $500\text{ N},$ find the magnitude of force for each rope. Enter the magnitude of the force for the rope at $35^\circ,$ in newtons, rounded to the nearest whole number."
  answer="244"
  answerForm="decimal"
  answerDisplay="$244$ N"
>}}

### 2.2 Vectors in Three Dimensions

{{< fillin
  question="Find the unit vector that has the same direction as vector $\mathbf{v}$ that begins at $(1,4,10)$ and ends at $(3,0,4).$ Enter exact components."
  answer="\langle\frac{1}{\sqrt{14}},-\frac{2}{\sqrt{14}},-\frac{3}{\sqrt{14}}\rangle"
  answerForm="exact"
  answerDisplay="$\left\langle\tfrac{1}{\sqrt{14}},-\tfrac{2}{\sqrt{14}},-\tfrac{3}{\sqrt{14}}\right\rangle$"
>}}

### 2.3 The Dot Product

{{< multiplechoice
  question="Determine whether the statement is true or false: For vectors $\mathbf{a}$ and $\mathbf{b}$ and any given scalar $c,$ $c(\mathbf{a}\cdot\mathbf{b})=(c\mathbf{a})\cdot\mathbf{b}.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Use the given vectors $\mathbf{a}=9\mathbf{i}-2\mathbf{j}$ and $\mathbf{b}=-3\mathbf{i}+\mathbf{j}$ to find $\mathbf{b}\cdot\mathbf{a}.$"
  answer="-29"
  answerForm="decimal"
  answerDisplay="$-29$"
>}}

{{< fillin
  question="Find the values of $a$ such that vectors $\langle2,4,a\rangle$ and $\langle0,-1,a\rangle$ are orthogonal. Enter the value(s) of $a,$ separated by commas."
  answer="-2,2"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$a=\pm2$"
>}}

{{< fillin
  question="Calculate the work done by moving a particle from position $(1,2,0)$ to $(8,4,5)$ along a straight line with a force $\mathbf{F}=2\mathbf{i}+3\mathbf{j}-\mathbf{k}.$ The force is measured in newtons and the distance in meters. Enter the work in joules."
  answer="15"
  answerForm="decimal"
  answerDisplay="$15$ J"
>}}

*Source note:* The source does not give the units of the force and the distance.

### 2.4 The Cross Product

{{< multiplechoice
  question="Let $\mathbf{a},$ $\mathbf{b},$ and $\mathbf{c}$ be vectors in space. Can the quantity $\mathbf{a}\times\lVert\mathbf{b}\times\mathbf{c}\rVert$ be found?"
  answer="no, because $\lVert\mathbf{b}\times\mathbf{c}\rVert$ is a scalar, and a cross product needs two vectors"
>}}
yes, and it is a vector, because every cross product is a vector
yes, and it is a scalar, because every magnitude is a scalar
no, because $\lVert\mathbf{b}\times\mathbf{c}\rVert$ is a scalar, and a cross product needs two vectors
no, because $\mathbf{b}\times\mathbf{c}$ is a scalar, and only a vector has a magnitude
{{< /multiplechoice >}}

{{< fillin
  question="Find the volume of the parallelepiped formed by $\mathbf{a}=\langle1,4,1\rangle,$ $\mathbf{b}=\langle3,6,2\rangle,$ and $\mathbf{c}=\langle-2,1,-5\rangle.$"
  answer="27"
  answerForm="decimal"
  answerDisplay="$27$"
>}}

{{< multiplechoice
  question="Consider your unsuccessful attempt to take the tire off your car using a wrench to loosen the bolts. Assume the wrench is $0.3\ \text{m}$ long and you are able to apply a 200‑N force. Because your tire is flat, you are only able to apply your force at a $60^\circ$ angle to the wrench. Someone lends you a tire jack and you are now able to apply a 200‑N force at an $80^\circ$ angle to the wrench. Is your resulting torque going to be more or less?"
  answer="more"
>}}
more
less
{{< /multiplechoice >}}

{{< fillin
  question="Consider your unsuccessful attempt to take the tire off your car using a wrench to loosen the bolts. Assume the wrench is $0.3\ \text{m}$ long. Someone lends you a tire jack and you are now able to apply a 200‑N force at an $80^\circ$ angle to the wrench. What is the new resulting torque at the center of the bolt? Assume this force is not enough to loosen the bolt. Enter the magnitude of the torque in newton-meters, rounded to two decimal places."
  answer="59.09"
  answerForm="decimal"
  answerDisplay="$59.09$ N·m"
>}}

*Source note:* The source does not say that the angle is measured from the wrench, and it prints the torque in joules.

### 2.5 Equations of Lines and Planes in Space

{{< multiplechoice
  question="Determine whether the statement is true or false: The symmetric equation for the line of intersection between two planes $x+y+z=2$ and $x+2y-4z=5$ is given by $-\tfrac{x-1}{6}=\tfrac{y-1}{5}=z.$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the vector and parametric equations of the line that passes through points $P(1,3,5)$ and $Q(-2,6,-3).$ Use $P$ as the point at $t=0$ and $\overrightarrow{PQ}$ as the direction vector. Enter the three parametric equations, separated by commas."
  answer="x=1-3t,y=3+3t,z=5-8t"
  answerMode="unordered"
  answerDisplay="$x=1-3t,$ $y=3+3t,$ $z=5-8t$"
>}}

{{< fillin
  question="Find an equation of the plane that passes through points $(0,1,5),$ $(2,-1,6),$ and $(3,2,5).$ Enter an equation of the plane."
  answer="-x+3y+8z=43"
  answerDisplay="$-x+3y+8z=43$"
>}}

### 2.6 Quadric Surfaces

{{< multiplechoice
  question="Describe the surface $x^2=y^2+z^2.$ Which kind of surface is it?"
  answer="elliptic cone"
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
  question="Find the trace of the surface $x^2=y^2+z^2$ in the plane $x=k,$ where $k\ne0.$ What kind of curve is it?"
  answer="circle"
>}}
circle
parabola
hyperbola
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the trace of the surface $x^2=y^2+z^2$ in the plane $y=k,$ where $k\ne0.$ What kind of curve is it?"
  answer="hyperbola"
>}}
circle
parabola
hyperbola
{{< /multiplechoice >}}

### 2.7 Cylindrical and Spherical Coordinates

{{< fillin
  question="Write the given equation in cylindrical coordinates and spherical coordinates: $z=x^2+y^2-1.$ Enter the equation in cylindrical coordinates."
  answer="z=r^2-1"
  accept="r=\sqrt{z+1};;r=\pm\sqrt{z+1}"
  answerDisplay="$z=r^2-1$"
>}}

*To enter $\rho,$ $\theta,$ or $\varphi,$ type rho, theta, or phi.*

{{< fillin
  question="Write the given equation in cylindrical coordinates and spherical coordinates: $z=x^2+y^2-1.$ Enter the equation in spherical coordinates."
  answer="\cos\varphi=\rho\sin^2\varphi-\frac{1}{\rho}"
  answerDisplay="$\cos\varphi=\rho\sin^2\varphi-\tfrac{1}{\rho}$"
>}}

{{< multiplechoice
  question="Convert the equation $r^2-2r\cos(\theta)+z^2=1$ from cylindrical coordinates to rectangular coordinates. Identify the given surface. Which kind of surface is it?"
  answer="sphere"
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
  question="Convert the equation $r^2-2r\cos(\theta)+z^2=1$ from cylindrical coordinates to rectangular coordinates. Enter the rectangular equation."
  answer="x^2-2x+y^2+z^2=1"
  accept="z=\pm\sqrt{1+2x-x^2-y^2};;z=\sqrt{1+2x-x^2-y^2},z=-\sqrt{1+2x-x^2-y^2};;z=-\sqrt{1+2x-x^2-y^2},z=\sqrt{1+2x-x^2-y^2};;y=\pm\sqrt{1+2x-x^2-z^2};;y=\sqrt{1+2x-x^2-z^2},y=-\sqrt{1+2x-x^2-z^2};;y=-\sqrt{1+2x-x^2-z^2},y=\sqrt{1+2x-x^2-z^2};;x=1\pm\sqrt{2-y^2-z^2};;x=1+\sqrt{2-y^2-z^2},x=1-\sqrt{2-y^2-z^2};;x=1-\sqrt{2-y^2-z^2},x=1+\sqrt{2-y^2-z^2}"
  answerDisplay="$x^2-2x+y^2+z^2=1$"
>}}

## Chapter 3: Vector-Valued Functions

### 3.1 Vector-Valued Functions and Space Curves

{{< multiplechoice
  question="Find the domain of the vector-valued function $\mathbf{r}(t)=\left\langle e^t,\tfrac{1}{\sqrt{4-t}},\sec(t)\right\rangle.$"
  answer="$t<4,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer"
>}}
$t\le4,$ $t\ne k\pi,$ where $k$ is an integer
$t<4,$ $t\ne k\pi,$ where $k$ is an integer
$t<4,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer
$t\le4,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer
{{< /multiplechoice >}}

*Source note:* The source’s printed answer to this exercise leaves out some values of $t$ at which the function is defined; the answer graded here keeps them.

### 3.2 Calculus of Vector-Valued Functions

{{< multiplechoice
  question="True or false? $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{u}(t)]=2\mathbf{u}'(t)\times\mathbf{u}(t)$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Let $\mathbf{u}(t)=\langle t^2,2t+6,4t^5-12\rangle.$ Find the derivative of $\mathbf{u}'(t)\times\mathbf{u}(t).$ Enter $\tfrac{d}{dt}[\mathbf{u}'(t)\times\mathbf{u}(t)].$"
  answer="\langle-480t^{3}-160t^{4},24+72t^{5},12+4t\rangle"
  answerDisplay="$\langle-480t^3-160t^4,24+72t^5,12+4t\rangle$"
>}}

*Source note:* The second component of the source’s printed answer to this exercise is not the derivative of the second component of the cross product; the answer graded here is.

{{< fillin
  question="Let $\mathbf{u}(t)=\langle t^2,2t+6,4t^5-12\rangle.$ Find the derivative of $\mathbf{u}(t)\cdot\mathbf{u}'(t).$ Enter $\tfrac{d}{dt}[\mathbf{u}(t)\cdot\mathbf{u}'(t)].$"
  answer="720t^{8}-960t^{3}+6t^{2}+4"
  answerDisplay="$720t^8-960t^3+6t^2+4$"
>}}

*Source note:* One coefficient in the source’s printed answer to this exercise is wrong; the answer graded here is the derivative of the dot product.

{{< fillin
  question="Find the unit tangent vector $\mathbf{T}(t)$ for $\mathbf{u}(t)=\langle t^2,2t+6,4t^5-12\rangle.$"
  answer="\langle\frac{2t}{\sqrt{400t^{8}+4t^{2}+4}},\frac{2}{\sqrt{400t^{8}+4t^{2}+4}},\frac{20t^{4}}{\sqrt{400t^{8}+4t^{2}+4}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{2t}{\sqrt{400t^8+4t^2+4}}\,\mathbf{i}+\tfrac{2}{\sqrt{400t^8+4t^2+4}}\,\mathbf{j}+\tfrac{20t^4}{\sqrt{400t^8+4t^2+4}}\,\mathbf{k}$"
>}}

{{< fillin
  question="Evaluate the integral $\int_1^4\mathbf{u}(t)\,dt,$ with $\mathbf{u}(t)=\left\langle\tfrac{\ln(t)}{t},\tfrac{1}{\sqrt{t}},\sin\left(\tfrac{t\pi}{4}\right)\right\rangle.$ Enter exact components."
  answer="\langle\frac{(\ln4)^{2}}{2},2,\frac{2(2+\sqrt{2})}{\pi}\rangle"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{(\ln4)^2}{2}\,\mathbf{i}+2\,\mathbf{j}+\tfrac{2(2+\sqrt2)}{\pi}\,\mathbf{k}$"
>}}

### 3.3 Arc Length and Curvature

{{< fillin
  question="Find the length of the curve $\mathbf{r}(t)=2\mathbf{i}+t\mathbf{j}+3t^2\mathbf{k}$ for $0\le t\le1.$ Enter the exact value."
  answer="\frac{\sqrt{37}}{2}+\frac{1}{12}\sinh^{-1}(6)"
  answerForm="exact"
  answerDisplay="$\tfrac{\sqrt{37}}{2}+\tfrac{1}{12}\sinh^{-1}(6)$"
>}}

{{< fillin
  question="Reparameterize the function $\mathbf{r}(t)=\cos(2t)\mathbf{i}+8t\mathbf{j}-\sin(2t)\mathbf{k}$ with respect to its arc length measured from $t=0$ in the direction of increasing $t.$ Enter $\mathbf{r}(s)$ as a vector."
  answer="\langle\cos(\frac{2s}{\sqrt{68}}),\frac{8s}{\sqrt{68}},-\sin(\frac{2s}{\sqrt{68}})\rangle"
  answerDisplay="$\cos\left(\tfrac{2s}{\sqrt{68}}\right)\mathbf{i}+\tfrac{8s}{\sqrt{68}}\,\mathbf{j}-\sin\left(\tfrac{2s}{\sqrt{68}}\right)\mathbf{k}$"
>}}

{{< fillin
  question="Find the curvature for the vector function $\mathbf{r}(t)=\sqrt2e^t\mathbf{i}+\sqrt2e^{-t}\mathbf{j}+2t\mathbf{k}.$ Enter $\kappa$ as an expression in $t.$"
  answer="\frac{e^{2t}}{(e^{2t}+1)^{2}}"
  answerDisplay="$\tfrac{e^{2t}}{(e^{2t}+1)^2}$"
>}}

### 3.4 Motion in Space

{{< multiplechoice
  question="True or false? The speed of a particle with a position function $\mathbf{r}(t)$ is $(\mathbf{r}'(t))/(\lvert\mathbf{r}'(t)\rvert).$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the tangential and normal acceleration components with the position vector $\mathbf{r}(t)=\langle\cos t,\sin t,e^t\rangle.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="\frac{e^{2t}}{\sqrt{1+e^{2t}}}"
  answerDisplay="$\tfrac{e^{2t}}{\sqrt{1+e^{2t}}}$"
>}}

{{< fillin
  question="Find the tangential and normal acceleration components with the position vector $\mathbf{r}(t)=\langle\cos t,\sin t,e^t\rangle.$ Enter the normal component $a_{\mathbf{N}}.$"
  answer="\frac{\sqrt{2e^{2t}+1}}{\sqrt{1+e^{2t}}}"
  answerDisplay="$\tfrac{\sqrt{2e^{2t}+1}}{\sqrt{1+e^{2t}}}$"
>}}

{{< fillin
  question="The position of a particle is given by $\mathbf{r}(t)=\langle t^2,\ln(t),\sin(\pi t)\rangle,$ where $t$ is measured in seconds and $\mathbf{r}$ is measured in meters. Find the velocity function. Enter $\mathbf{v}(t)$ in meters per second."
  answer="\langle2t,\frac{1}{t},\pi\cos(\pi t)\rangle"
  answerDisplay="$\left\langle2t,\tfrac{1}{t},\pi\cos(\pi t)\right\rangle$"
>}}

{{< fillin
  question="The position of a particle is given by $\mathbf{r}(t)=\langle t^2,\ln(t),\sin(\pi t)\rangle,$ where $t$ is measured in seconds and $\mathbf{r}$ is measured in meters. What is the acceleration of the particle at $1$ sec? Enter $\mathbf{a}(1)$ in meters per second squared."
  answer="\langle2,-1,0\rangle"
  answerForm="decimal"
  answerDisplay="$\langle2,-1,0\rangle$"
>}}

{{< fillin
  question="The position of a particle is given by $\mathbf{r}(t)=\langle t^2,\ln(t),\sin(\pi t)\rangle,$ where $t$ is measured in seconds and $\mathbf{r}$ is measured in meters. What is the speed of the particle at $1$ sec? Enter the exact speed in meters per second."
  answer="\sqrt{5+\pi^{2}}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\sqrt{5+\pi^2}$"
>}}

*To enter $v_0,$ type v_0.*

{{< fillin
  question="A cannonball is shot out of a cannon at the origin, at an angle $\theta$ above the horizontal and with initial speed $v_0.$ The only force acting on the cannonball is gravity, so we begin with a constant acceleration $\mathbf{a}(t)=-g\,\mathbf{j}.$ Find the position vector $\mathbf{r}(t).$ Enter $\mathbf{r}(t)$ as one vector $\langle x(t),y(t)\rangle$ in terms of $v_0,$ $\theta,$ $g,$ and $t.$"
  answer="\langle v_{0}t\cos(\theta),v_{0}t\sin(\theta)-\frac{g}{2}t^{2}\rangle"
  answerDisplay="$\left\langle v_0t\cos\theta,v_0t\sin\theta-\tfrac{g}{2}t^2\right\rangle$"
>}}

*Source note:* The source does not say where the cannonball starts or what the angle is measured from, and it writes the initial speed with the symbol of the initial velocity vector; the question here states all three. The source’s printed parametric representation does not agree with its own position vector; the answer graded here does.

## Chapter 4: Differentiation of Functions of Several Variables

### 4.1 Functions of Several Variables

{{< fillin
  question="Find the level curves of the function $g(x,y)=4-x-y$ at the indicated values of $c$: $c=0,4.$ Enter the equations of the level curves, each solved for $y,$ separated by commas."
  answer="y=4-x,y=-x"
  answerForm="solved:y"
  answerMode="unordered"
  answerDisplay="$y=4-x,$ $y=-x$"
>}}

{{< fillin
  question="Find the level curves of the function $f(x,y)=xy-x$ at the indicated values of $c$: $c=-2,2.$ Enter the equations of the level curves, each solved for $y,$ separated by commas."
  answer="y=1-\frac{2}{x},y=1+\frac{2}{x}"
  answerForm="solved:y"
  answerMode="unordered"
  answerDisplay="$y=1-\tfrac{2}{x},$ $y=1+\tfrac{2}{x}$"
>}}

### 4.2 Limits and Continuity

{{< multiplechoice
  question="Evaluate the following limit, if it exists: $\lim_{(x,y)\to(0,0)}\tfrac{4xy}{x-2y^2}.$ Does the limit exist?"
  answer="the limit does not exist"
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< fillin
  question="Find the largest region of continuity for the function $g(x,y)=\ln(4-x^2-y^2).$ Enter the inequality that describes the region."
  answer="x^{2}+y^{2}<4"
  accept="\sqrt{x^{2}+y^{2}}<2;;0\le x^{2}+y^{2}<4"
  answerForm="decimal"
  answerDisplay="$x^2+y^2<4$"
>}}

*Source note:* The region the source prints for this exercise does not agree with the function; the answer graded here is computed from the function.

### 4.3 Partial Derivatives

{{< multiplechoice
  question="True or false? If the function $f(x,y)$ and all its second derivatives are continuous everywhere, then $f_{xy}=f_{yx}.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find all second partial derivatives of $h(x,y,z)=\tfrac{x^3e^{2y}}{z}.$ Enter $h_{xx}(x,y,z).$"
  answer="\frac{6xe^{2y}}{z}"
  answerDisplay="$h_{xx}(x,y,z)=\tfrac{6xe^{2y}}{z}$"
>}}

{{< fillin
  question="Find all second partial derivatives of $h(x,y,z)=\tfrac{x^3e^{2y}}{z}.$ Enter $h_{xy}(x,y,z).$"
  answer="\frac{6x^{2}e^{2y}}{z}"
  answerDisplay="$h_{xy}(x,y,z)=\tfrac{6x^2e^{2y}}{z}$"
>}}

{{< fillin
  question="Find all second partial derivatives of $h(x,y,z)=\tfrac{x^3e^{2y}}{z}.$ Enter $h_{yz}(x,y,z).$"
  answer="-\frac{2x^{3}e^{2y}}{z^{2}}"
  answerDisplay="$h_{yz}(x,y,z)=-\tfrac{2x^3e^{2y}}{z^2}$"
>}}

### 4.4 Tangent Planes and Linear Approximations

{{< fillin
  question="Find an equation of the tangent plane to the surface $z=e^x+\tfrac{2}{y}$ at point $(0,1,3).$ Enter an equation of the plane."
  answer="z=x-2y+5"
  answerDisplay="$z=x-2y+5$"
>}}

{{< fillin
  question="Find the differential $dz$ of $h(x,y)=4x^2+2xy-3y$ at the point $(1,-2).$ Enter $dz$ in terms of $dx$ and $dy.$"
  answer="4dx-dy"
  answerForm="differential"
  answerDisplay="$dz=4\,dx-dy$"
>}}

{{< fillin
  question="Use the differential $dz$ of $h(x,y)=4x^2+2xy-3y$ to approximate $\Delta z$ at the point $(1,-2).$ Let $\Delta x=0.1$ and $\Delta y=0.01.$ Enter the value of $dz.$"
  answer="0.39"
  answerForm="decimal"
  answerDisplay="$dz=0.39$"
>}}

{{< fillin
  question="Let $z=h(x,y)=4x^2+2xy-3y.$ Find the exact change in $z$ from the point $(1,-2)$ when $\Delta x=0.1$ and $\Delta y=0.01.$ Enter the exact value of $\Delta z.$"
  answer="0.432"
  answerForm="decimal"
  answerDisplay="$\Delta z=0.432$"
>}}

{{< fillin
  question="A machinist is constructing a right circular cone out of a block of aluminum. The machine gives an error of $5\%$ in height and $2\%$ in radius. Find the maximum error in the volume of the cone if the machinist creates a cone of height $6$ cm and radius $2$ cm. Enter the error $\Delta V$ itself, not its approximation $dV,$ in cubic centimeters, rounded to four decimal places."
  answer="2.3228"
  answerForm="decimal"
  answerDisplay="$2.3228\ \text{cm}^3$"
>}}

### 4.5 The Chain Rule

{{< fillin
  question="Find $\tfrac{du}{dt}$ for $u(x,y)=x^4-3xy+1,$ $x=2t,$ $y=t^3.$ Express the answer in terms of $t.$"
  answer="40t^{3}"
  answerDisplay="$\tfrac{du}{dt}=40t^3$"
>}}

### 4.6 Directional Derivatives and the Gradient

{{< fillin
  question="Find the maximal directional derivative magnitude and direction for the function $f(x,y)=x^3+2xy-\cos(\pi y)$ at point $(3,0).$ Enter the exact maximal magnitude."
  answer="3\sqrt{85}"
  answerForm="simplified-radical"
  answerDisplay="$3\sqrt{85}$"
>}}

{{< fillin
  question="Find the maximal directional derivative magnitude and direction for the function $f(x,y)=x^3+2xy-\cos(\pi y)$ at point $(3,0).$ Enter the gradient vector, which gives the direction."
  answer="\langle27,6\rangle"
  answerForm="decimal"
  answerDisplay="$\langle27,6\rangle$"
>}}

{{< fillin
  question="Find the gradient of $f(x,y)=\tfrac{\sqrt{x}+y^2}{xy}.$ Enter $\nabla f(x,y)$ as a vector."
  answer="\langle-\frac{\sqrt{x}+2y^{2}}{2x^{2}y},\frac{1}{x}-\frac{1}{\sqrt{x}y^{2}}\rangle"
  answerDisplay="$\nabla f(x,y)=-\tfrac{\sqrt{x}+2y^2}{2x^2y}\mathbf{i}+\left(\tfrac{1}{x}-\tfrac{1}{\sqrt{x}y^2}\right)\mathbf{j}$"
>}}

### 4.7 Maxima/Minima Problems

{{< multiplechoice
  question="True or false? $\left(\tfrac{3}{4},\tfrac{9}{16}\right)$ is a critical point of $g(x,y)=4x^3-2x^2y+y^2-2.$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

### 4.8 Lagrange Multipliers

{{< fillin
  question="Use Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=x^2y$ with the constraint $x^2+y^2=4.$ Enter the exact maximum value."
  answer="\frac{16}{3\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$\tfrac{16}{3\sqrt{3}}$"
>}}

{{< fillin
  question="Use Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=x^2y$ with the constraint $x^2+y^2=4.$ Enter the exact minimum value."
  answer="-\frac{16}{3\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$-\tfrac{16}{3\sqrt{3}}$"
>}}

---

<small>This knowledge check is adapted from the Chapter 1–4 [Chapter Review Exercises](https://openstax.org/books/calculus-volume-3/pages/1-review-exercises) of Calculus Volume 3 by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: the review exercises for which the source prints an answer are converted to interactive exercises with instant feedback and grouped under the section each one tests, where the source prints one mixed set per chapter. True-or-false statements are multiple choices, and the proof or counterexample the source asks for is not asked; nor is the proof asked for with the limit in Section 4.2. Exercises with several answers are split into one question per answer: the equation and the sketch for $x=e^t,$ $y=1-e^{3t},$ the conic and the eccentricity of $r=\tfrac{4}{3-2\cos\theta},$ the equation and the eccentricity of Pluto’s orbit, the quantities computed from $\mathbf a=9\mathbf i-2\mathbf j$ and $\mathbf b=-3\mathbf i+\mathbf j,$ the forces in the two ropes, the comparison and the value of the wrench’s torque, the traces and the name of the surface $x^2=y^2+z^2,$ the cylindrical and the spherical equation of one surface, the rectangular equation and the name of another, the tangential and normal components of acceleration, the differential of $4x^2+2xy-3y$ with its value and the exact change, the size and the direction of the greatest directional derivative, and the maximum and minimum found with Lagrange multipliers. Of the exercise on the derivatives of $\mathbf u(t)=\langle t^2,2t+6,4t^5-12\rangle$ and its products, the derivative of one cross product, the derivative of the dot product, and the unit tangent vector are asked; of the exercise on the particle with position $\langle t^2,\ln t,\sin(\pi t)\rangle,$ the velocity function and the acceleration and speed at 1 second; of the second partial derivatives of $\tfrac{x^3e^{2y}}{z},$ three; and of the derivatives of $u=x^4-3xy+1,$ the total derivative alone. The sketch for $x=e^t,$ $y=1-e^{3t}$ is a choice among four graphs, three of them drawn for this page, on a wider window than the source’s; the other sketches the source asks for (the ellipse $x=4\cos\phi,$ $y=1-\sin\phi$; the rose $r=5\cos(5\theta)$; the curve $r=3+\cos(2\theta)$ with its tangent line; the conic $r=\tfrac{4}{3-2\cos\theta}$; the surface $x^2=y^2+z^2$) are not asked. The symmetry of the rose, the type of the conic, the domain of the vector-valued function, and the traces and the name of the surface are multiple choices; the traces are asked for $k\ne0,$ and the trace in the planes $z=k$ is not asked. The equation of Pluto’s orbit is a choice among four; the position of the ellipse on the axes is added, and the source’s description of the orbit as the most eccentric around the Sun is omitted as incorrect. The question about a cross product with a magnitude is a multiple choice about three vectors in space, where the source gives two vectors in the plane and never gives the third. The figure of the two ropes is described in words. For the line through two points, the points are named and a starting point and direction are fixed so that one answer is right, and only the parametric equations are asked. The work question states the units of the force and the distance; the wrench question carries the first angle from the exercise before it, says that the angle is measured from the wrench, and asks for newton-meters where the source prints joules. The cannonball question carries its set-up, states where the cannonball starts, what the angle is measured from, and the initial speed, and asks for the position as one vector. The region of continuity of $\ln(4-x^2-y^2)$ is asked as an inequality, and the direction of the greatest directional derivative as the gradient vector. The cone question says to enter the actual change in the volume, not its approximation by the differential. Instructions on the form of an answer (exact values, rounding, the form of an equation, the name of the quantity entered) and lines on how to type a vector, a subscript, and a Greek letter are added; the parabola of Section 1.5 is asked in factored form, where the source prints its right side multiplied out, and several equations are also accepted in a solved form. Corrections: one length in the source’s equation of Pluto’s orbit is cut short and is given in full here, the two lengths, which are about half the real ones, are kept, and the eccentricity it prints, which does not follow from the lengths given, is recomputed; the source’s printed answers for the domain of the vector-valued function, for two of the derivatives of the products of $\mathbf u(t),$ for the parametric form of the cannonball’s position, and for the region of continuity are corrected, each with a note in place. The one exception to the source of the questions is Section 4.1: its only review exercise with a printed answer asks for sketches, so its two questions are end-of-section exercises of Section 4.1 for which the source prints an answer, the level curves of $4-x-y$ and of $xy-x$; each asks for the curves solved for $y,$ and for $xy-x$ the value $c=0$ is not asked, because its level curve cannot be written that way. Not included: the statement on $x=\cosh(3t),$ $y=2\sinh(3t),$ whose verdict depends on how strictly it is read; the area exercise on $x=t^2,$ $y=\ln t,$ whose curve encloses no region by itself; the space curve $\langle\sin(20t)e^{-t},\cos(20t)e^{-t},e^{-t}\rangle,$ whose printed answer is a picture; the intersection of the cone $z=\sqrt{x^2+y^2}$ with the plane $z=y-4,$ which do not meet; and the sketch and level curves of $x+4y^2,$ for which the source prints “Answers may vary.”</small>
