---
title: Motion in Space
description: >-
  Velocity and acceleration of a moving object, tangential and normal
  components of acceleration, and Kepler’s laws of planetary motion — adapted
  from OpenStax Calculus Volume 3, Section 3.4.
source_section: "3.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the velocity and acceleration vectors of a particle moving in space.
- Explain the tangential and normal components of acceleration.
- State Kepler’s laws of planetary motion.
{{< /callout >}}

We have now seen how to describe curves in the plane and in space, and how to determine their properties, such as arc length and curvature. All of this leads to the main goal of this chapter, which is the description of motion along plane curves and space curves. We now have all the tools we need; in this section, we put these ideas together and look at how to use them.

## Motion Vectors in the Plane and in Space

Our starting point is using vector-valued functions to represent the position of an object as a function of time. All of the following material can be applied either to curves in the plane or to space curves. For example, when we look at the orbit of the planets, the curves defining these orbits all lie in a plane because they are elliptical. However, a particle traveling along a helix moves on a curve in three dimensions.

{{< callout type="info" >}}
**Definition.** Let $\mathbf{r}(t)$ be a twice-differentiable vector-valued function of the parameter $t$ that represents the position of an object as a function of time. The **velocity vector** $\mathbf{v}(t)$ of the object is given by

$$\text{Velocity}=\mathbf{v}(t)=\mathbf{r}'(t).$$

The **acceleration vector** $\mathbf{a}(t)$ is defined to be

$$\text{Acceleration}=\mathbf{a}(t)=\mathbf{v}'(t)=\mathbf{r}''(t).$$

The *speed* is defined to be

$$\text{Speed}=v(t)=\lVert\mathbf{v}(t)\rVert=\lVert\mathbf{r}'(t)\rVert=\tfrac{ds}{dt}.$$
{{< /callout >}}

Since $\mathbf{r}(t)$ can be in either two or three dimensions, these vector-valued functions can have either two or three components. In two dimensions, we define $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$ and in three dimensions $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}+z(t)\mathbf{k}.$ Then the velocity, acceleration, and speed can be written as shown in the following table.

**Formulas for Position, Velocity, Acceleration, and Speed**

| Quantity | Two Dimensions | Three Dimensions |
| :--- | :--- | :--- |
| Position | $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$ | $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}+z(t)\mathbf{k}$ |
| Velocity | $\mathbf{v}(t)=x'(t)\mathbf{i}+y'(t)\mathbf{j}$ | $\mathbf{v}(t)=x'(t)\mathbf{i}+y'(t)\mathbf{j}+z'(t)\mathbf{k}$ |
| Acceleration | $\mathbf{a}(t)=x''(t)\mathbf{i}+y''(t)\mathbf{j}$ | $\mathbf{a}(t)=x''(t)\mathbf{i}+y''(t)\mathbf{j}+z''(t)\mathbf{k}$ |
| Speed | $v(t)=\sqrt{(x'(t))^2+(y'(t))^2}$ | $v(t)=\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}$ |

### Example: Studying Motion Along a Parabola

A particle moves in a parabolic path defined by the vector-valued function $\mathbf{r}(t)=t^2\mathbf{i}+\sqrt{5-t^2}\,\mathbf{j},$ where $t$ measures time in seconds.

a. Find the velocity, acceleration, and speed as functions of time.

b. Sketch the curve along with the velocity vector at time $t=1.$

**Solution**

a. We use the formulas for velocity, acceleration, and speed in the definition above:

$$
\begin{aligned}
\mathbf{v}(t)&=\mathbf{r}'(t)=2t\mathbf{i}-\tfrac{t}{\sqrt{5-t^2}}\mathbf{j} \\[4pt]
\mathbf{a}(t)&=\mathbf{v}'(t)=2\mathbf{i}-5(5-t^2)^{-3/2}\mathbf{j} \\[4pt]
v(t)&=\lVert\mathbf{r}'(t)\rVert \\[4pt]
&=\sqrt{(2t)^2+\left(-\tfrac{t}{\sqrt{5-t^2}}\right)^2} \\[4pt]
&=\sqrt{4t^2+\tfrac{t^2}{5-t^2}} \\[4pt]
&=\sqrt{\tfrac{21t^2-4t^4}{5-t^2}}.
\end{aligned}
$$

b. The graph of $\mathbf{r}(t)=t^2\mathbf{i}+\sqrt{5-t^2}\,\mathbf{j}$ is a portion of a parabola (see the following figure). The velocity vector at $t=1$ is

$$\mathbf{v}(1)=\mathbf{r}'(1)=2(1)\mathbf{i}-\tfrac{1}{\sqrt{5-(1)^2}}\mathbf{j}=2\mathbf{i}-\tfrac{1}{2}\mathbf{j}$$

and the acceleration vector at $t=1$ is

$$\mathbf{a}(1)=\mathbf{v}'(1)=2\mathbf{i}-5(5-(1)^2)^{-3/2}\mathbf{j}=2\mathbf{i}-\tfrac{5}{8}\mathbf{j}.$$

Notice that the velocity vector is tangent to the path, as is always the case.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve in the first quadrant that starts on the y-axis a little above 2 and falls, more and more steeply, to the x-axis at 5. An arrow labeled v(1) starts at the point (1, 2) on the curve and points down and to the right to (3, 1.5), touching the curve only where it starts.","xMin":-2.5,"xMax":6.5,"yMin":-2.5,"yMax":6.5,"unit":40,"grid":false,"tickLabels":true,"parametric":[{"x":"t^2","y":"sqrt(5-t^2)","from":0,"to":2.2360679}],"segments":[{"from":[1,2],"to":[3,1.5],"arrows":"end"}],"points":[{"at":[1,2]}],"texts":[{"at":[1.75,2.15],"text":"\\mathbf{v}(1)"},{"at":[1.1,3.9],"text":"\\mathbf{r}(\\mathit{t}) = \\mathit{t}^{2} \\mathbf{i} + √(5 - \\mathit{t}^{2}) \\mathbf{j}"}]}
{{< /apfigure >}}

*This graph depicts the velocity vector at time $t=1$ for a particle moving in a parabolic path.*

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="A particle moves in a path defined by the vector-valued function $\mathbf{r}(t)=(t^2-3t)\mathbf{i}+(2t-4)\mathbf{j}+(t+2)\mathbf{k},$ where $t$ measures time in seconds and where distance is measured in feet. Find the velocity as a function of time. Enter the velocity $\mathbf{v}(t).$"
  answer="\langle 2t-3,2,1\rangle"
  answerDisplay="$\mathbf{v}(t)=(2t-3)\mathbf{i}+2\mathbf{j}+\mathbf{k}.$ The units for velocity and speed are feet per second."
  hint="Use the formulas for velocity, acceleration, and speed in the definition above."
>}}

{{< fillin
  question="A particle moves in a path defined by the vector-valued function $\mathbf{r}(t)=(t^2-3t)\mathbf{i}+(2t-4)\mathbf{j}+(t+2)\mathbf{k},$ where $t$ measures time in seconds and where distance is measured in feet. Find the acceleration as a function of time. Enter the acceleration $\mathbf{a}(t).$"
  answer="\langle 2,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{a}(t)=2\mathbf{i}.$ The units for acceleration are feet per second squared."
  hint="Use the formulas for velocity, acceleration, and speed in the definition above."
>}}

{{< fillin
  question="A particle moves in a path defined by the vector-valued function $\mathbf{r}(t)=(t^2-3t)\mathbf{i}+(2t-4)\mathbf{j}+(t+2)\mathbf{k},$ where $t$ measures time in seconds and where distance is measured in feet. Find the speed as a function of time. Enter the speed as an expression in $t.$"
  answer="\sqrt{4t^{2}-12t+14}"
  answerDisplay="$v(t)=\sqrt{4t^2-12t+14}.$ The units for velocity and speed are feet per second."
  hint="Use the formulas for velocity, acceleration, and speed in the definition above."
>}}

To gain a better understanding of the velocity and acceleration vectors, imagine you are driving along a curvy road. If you do not turn the steering wheel, you would continue in a straight line and run off the road. The speed at which you are traveling when you run off the road, coupled with the direction, gives a vector representing your velocity, as illustrated in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A winding road drawn as a single curve that rises, bends to the right and dips, then bends to the left and climbs. At each of three points on the road, an arrow leaves the road along its tangent line. A dot at the second point is the car. The arrows are labeled velocity vectors.","xMin":1.4,"xMax":8,"yMin":0.8,"yMax":4.2,"unit":66,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"polynomials":[{"coeffs":[-2.7021,3.53038,-0.83475,0.06324],"from":1.55,"to":7.8,"arrows":false}],"segments":[{"from":[2.55,1.921],"to":[4.0664,2.6895],"arrows":"end"},{"from":[4.75,2.0107],"to":[6.4381,1.8095],"arrows":"end"},{"from":[6.45,2.3107],"to":[7.8721,3.2421],"arrows":"end"},{"from":[4,1.42],"to":[3.55,2.428]},{"from":[4,1.42],"to":[5.35,1.939]}],"points":[{"at":[4.75,2.0107]}],"texts":[{"at":[7.32,3.68],"text":"Road","fontSize":14,"anchor":"end"},{"at":[3,1.2],"text":"Velocity vectors","fontSize":14}]}
{{< /apfigure >}}

*At each point along a road traveled by a car, the velocity vector of the car is tangent to the path traveled by the car.*

However, the fact that you must turn the steering wheel to stay on the road indicates that your velocity is always changing (even if your speed is not) because your *direction* is constantly changing to keep you on the road. As you turn to the right, your acceleration vector also points to the right. As you turn to the left, your acceleration vector points to the left. This indicates that your velocity and acceleration vectors are constantly changing, regardless of whether your actual speed varies (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A dashed curve labeled Trajectory rises and bends to the right. A dot on it is labeled t sub 0. From the dot, a long arrow labeled v and a shorter arrow labeled a sub t both point forward along the tangent line, and an arrow labeled a sub N points at a right angle to them, toward the inside of the bend. An arrow labeled a is the diagonal of the dashed rectangle on a sub t and a sub N, at an angle θ to a sub t. An arrow labeled R runs from the center of curvature to the dot.","xMin":0.9,"xMax":6.8,"yMin":0.5,"yMax":6,"unit":58,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"t","y":"5-1.55e^(-0.672(t-1))","from":1,"to":6.57,"dashed":true}],"segments":[{"from":[2.12,4.2698],"to":[4.903,5.6354],"arrows":"end"},{"from":[2.12,4.2698],"to":[3.8257,5.1068],"arrows":"end"},{"from":[2.12,4.2698],"to":[2.7808,2.9232],"arrows":"end"},{"from":[2.12,4.2698],"to":[4.4865,3.7602],"arrows":"end"},{"from":[3.9664,0.507],"to":[2.12,4.2698],"arrows":"end"},{"from":[3.8257,5.1068],"to":[4.4865,3.7602],"dashed":true},{"from":[2.7808,2.9232],"to":[4.4865,3.7602],"dashed":true},{"from":[5.8,4.68],"to":[5.62,4.9]}],"circles":[{"at":[2.12,4.2698],"r":1,"from":-12.1521,"to":26.1381}],"points":[{"at":[2.12,4.2698]},{"at":[3.9664,0.507],"open":true}],"texts":[{"at":[1.7,4.4098],"text":"\\mathit{t}_{0}","fontSize":14},{"at":[4.963,5.7154],"text":"\\mathbf{v}","fontSize":14},{"at":[3.32,5.1898],"text":"\\mathbf{a}_{\\mathit{t}}","fontSize":14},{"at":[2.1608,3.2732],"text":"\\mathbf{a}_{\\mathit{N}}","fontSize":14},{"at":[4.5865,3.6802],"text":"\\mathbf{a}","fontSize":14},{"at":[3.2,4.3198],"text":"θ","fontSize":14,"italic":true},{"at":[3.0164,1.607],"text":"\\mathbf{R}","fontSize":14},{"at":[5.5,4.45],"text":"Trajectory","fontSize":14}]}
{{< /apfigure >}}

*The dashed line represents the trajectory of an object (a car, for example). The acceleration vector points toward the inside of the turn at all times.*

## Components of the Acceleration Vector

We can combine some of the concepts discussed in [Arc Length and Curvature](/math/calculus-volume-3/03-vector-valued-functions/03-arc-length-and-curvature/) with the acceleration vector to gain a deeper understanding of how this vector relates to motion in the plane and in space. Recall that the unit tangent vector $\mathbf{T}$ and the unit normal vector $\mathbf{N}$ form an osculating plane at any point $P$ on the curve defined by a vector-valued function $\mathbf{r}(t).$ The following theorem shows that the acceleration vector $\mathbf{a}(t)$ lies in the osculating plane and can be written as a linear combination of the unit tangent and the unit normal vectors.

{{< callout type="info" >}}
**The Plane of the Acceleration Vector**

The acceleration vector $\mathbf{a}(t)$ of an object moving along a curve $C$ traced out by a twice-differentiable function $\mathbf{r}(t)$ lies in the plane formed by the unit tangent vector $\mathbf{T}(t)$ and the principal unit normal vector $\mathbf{N}(t)$ to $C.$ Furthermore,

$$\mathbf{a}(t)=v'(t)\mathbf{T}(t)+[v(t)]^2\kappa\mathbf{N}(t).$$

Here, $v(t)$ is the speed of the object and $\kappa$ is the curvature of $C$ traced out by $\mathbf{r}(t).$
{{< /callout >}}

**Proof**

Because $\mathbf{v}(t)=\mathbf{r}'(t)$ and $\mathbf{T}(t)=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert},$ we have $\mathbf{v}(t)=\lVert\mathbf{r}'(t)\rVert\mathbf{T}(t)=v(t)\mathbf{T}(t).$ Now we differentiate this equation:

$$\mathbf{a}(t)=\mathbf{v}'(t)=\tfrac{d}{dt}(v(t)\mathbf{T}(t))=v'(t)\mathbf{T}(t)+v(t)\mathbf{T}'(t).$$

Since $\mathbf{N}(t)=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert},$ we know $\mathbf{T}'(t)=\lVert\mathbf{T}'(t)\rVert\mathbf{N}(t),$ so

$$\mathbf{a}(t)=v'(t)\mathbf{T}(t)+v(t)\lVert\mathbf{T}'(t)\rVert\mathbf{N}(t).$$

A formula for curvature is $\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert},$ so $\lVert\mathbf{T}'(t)\rVert=\kappa\lVert\mathbf{r}'(t)\rVert=\kappa v(t).$ This gives $\mathbf{a}(t)=v'(t)\mathbf{T}(t)+\kappa(v(t))^2\mathbf{N}(t).$

□

The coefficients of $\mathbf{T}(t)$ and $\mathbf{N}(t)$ are referred to as the **tangential component of acceleration** and the **normal component of acceleration**, respectively. We write $a_{\mathbf{T}}$ to denote the tangential component and $a_{\mathbf{N}}$ to denote the normal component.

{{< callout type="info" >}}
**Tangential and Normal Components of Acceleration**

Let $\mathbf{r}(t)$ be a vector-valued function that denotes the position of an object as a function of time. Then $\mathbf{a}(t)=\mathbf{r}''(t)$ is the acceleration vector. The tangential and normal components of acceleration $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ are given by the formulas

$$a_{\mathbf{T}}=\mathbf{a}\cdot\mathbf{T}=\tfrac{\mathbf{v}\cdot\mathbf{a}}{\lVert\mathbf{v}\rVert}$$

and

$$a_{\mathbf{N}}=\mathbf{a}\cdot\mathbf{N}=\tfrac{\lVert\mathbf{v}\times\mathbf{a}\rVert}{\lVert\mathbf{v}\rVert}=\sqrt{\lVert\mathbf{a}\rVert^2-a_{\mathbf{T}}^2}.$$

These components are related by the formula

$$\mathbf{a}(t)=a_{\mathbf{T}}\mathbf{T}(t)+a_{\mathbf{N}}\mathbf{N}(t).$$

Here $\mathbf{T}(t)$ is the unit tangent vector to the curve defined by $\mathbf{r}(t),$ and $\mathbf{N}(t)$ is the unit normal vector to the curve defined by $\mathbf{r}(t).$
{{< /callout >}}

The normal component of acceleration is also called the *centripetal component of acceleration* or sometimes the *radial component of acceleration*. To understand centripetal acceleration, suppose you are traveling in a car on a circular track at a constant speed. Then, as we saw earlier, the acceleration vector points toward the center of the track at all times. As a rider in the car, you feel a pull toward the *outside* of the track because you are constantly turning. This sensation acts in the opposite direction of centripetal acceleration. The same holds true for noncircular paths. The reason is that your body tends to travel in a straight line and resists the force resulting from acceleration that pushes it toward the side. Note that at point $B$ in the following figure the acceleration vector is pointing backward. This is because the car is decelerating as it goes into the curve.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve labeled Path of car falls to a low point A, rises to a high point B, and falls through a point C. A circle touches the curve from above at A, and another touches it from below at B. At each of A, B, and C, three arrows are drawn: a sub T along the curve, a sub N at a right angle to it toward the inside of the bend, and a, the diagonal of the square between them. At A and C, a sub T points forward along the path. At B it points backward.","xMin":0.9,"xMax":7.7,"yMin":0.6,"yMax":3.6,"unit":78,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"t","y":"0.9(1.53((t-3.835)/1.575)-0.56((t-3.835)/1.575)^3+0.03((t-3.835)/1.575)^5)+2.27","from":1,"to":7.42}],"circles":[{"at":[2.26,2.3686],"r":0.9986},{"at":[5.41,2.1714],"r":0.9986}],"segments":[{"from":[2.26,1.37],"to":[2.88,1.37],"arrows":"end"},{"from":[2.26,1.37],"to":[2.26,1.99],"arrows":"end"},{"from":[2.26,1.37],"to":[2.88,1.99],"arrows":"end"},{"from":[2.88,1.37],"to":[2.88,1.99],"dashed":true},{"from":[2.26,1.99],"to":[2.88,1.99],"dashed":true},{"from":[5.41,3.17],"to":[4.79,3.17],"arrows":"end"},{"from":[5.41,3.17],"to":[5.41,2.55],"arrows":"end"},{"from":[5.41,3.17],"to":[4.79,2.55],"arrows":"end"},{"from":[4.79,3.17],"to":[4.79,2.55],"dashed":true},{"from":[5.41,2.55],"to":[4.79,2.55],"dashed":true},{"from":[6.9535,1.9059],"to":[7.2863,1.3828],"arrows":"end"},{"from":[6.9535,1.9059],"to":[6.4304,1.5731],"arrows":"end"},{"from":[6.9535,1.9059],"to":[6.7632,1.05],"arrows":"end"},{"from":[7.2863,1.3828],"to":[6.7632,1.05],"dashed":true},{"from":[6.4304,1.5731],"to":[6.7632,1.05],"dashed":true},{"from":[3,3.27],"to":[3.78,2.26]}],"points":[{"at":[2.26,1.37]},{"at":[5.41,3.17]},{"at":[6.9535,1.9059]}],"texts":[{"at":[2.18,1.11],"text":"A","italic":true,"fontSize":10},{"at":[5.33,3.27],"text":"B","italic":true,"fontSize":10},{"at":[7.0535,1.9659],"text":"C","italic":true,"fontSize":10},{"at":[2.52,1.13],"text":"\\mathit{a}_{\\mathbf{T}}","fontSize":10},{"at":[1.99,1.69],"text":"\\mathit{a}_{\\mathbf{N}}","fontSize":10},{"at":[2.44,1.73],"text":"\\mathbf{a}","fontSize":10},{"at":[4.89,3.27],"text":"\\mathit{a}_{\\mathbf{T}}","fontSize":10},{"at":[5.48,2.75],"text":"\\mathit{a}_{\\mathbf{N}}","fontSize":10},{"at":[5.13,2.72],"text":"\\mathbf{a}","fontSize":10},{"at":[7.3663,1.4828],"text":"\\mathit{a}_{\\mathbf{T}}","fontSize":10},{"at":[6.2,1.34],"text":"\\mathit{a}_{\\mathbf{N}}","fontSize":10},{"at":[6.7332,0.83],"text":"\\mathbf{a}","fontSize":10},{"at":[2.72,3.42],"text":"Path of car","fontSize":10}]}
{{< /apfigure >}}

*The tangential and normal components of acceleration can be used to describe the acceleration vector.*

The tangential and normal unit vectors at any given point on the curve provide a frame of reference at that point. The tangential and normal components of acceleration are the projections of the acceleration vector onto $\mathbf{T}$ and $\mathbf{N},$ respectively.

### Example: Finding Components of Acceleration

A particle moves in a path defined by the vector-valued function $\mathbf{r}(t)=t^2\mathbf{i}+(2t-3)\mathbf{j}+(3t^2-3t)\mathbf{k},$ where $t$ measures time in seconds and distance is measured in feet.

a. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ as functions of $t.$

b. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ at time $t=2.$

**Solution**

a. Let’s start with the formula for $a_{\mathbf{T}}\text{:}$

$$
\begin{aligned}
\mathbf{v}(t)&=\mathbf{r}'(t)=2t\mathbf{i}+2\mathbf{j}+(6t-3)\mathbf{k} \\[4pt]
\mathbf{a}(t)&=\mathbf{v}'(t)=2\mathbf{i}+6\mathbf{k} \\[4pt]
a_{\mathbf{T}}&=\tfrac{\mathbf{v}\cdot\mathbf{a}}{\lVert\mathbf{v}\rVert} \\[4pt]
&=\tfrac{(2t\mathbf{i}+2\mathbf{j}+(6t-3)\mathbf{k})\cdot(2\mathbf{i}+6\mathbf{k})}{\lVert 2t\mathbf{i}+2\mathbf{j}+(6t-3)\mathbf{k}\rVert} \\[4pt]
&=\tfrac{4t+6(6t-3)}{\sqrt{(2t)^2+2^2+(6t-3)^2}} \\[4pt]
&=\tfrac{40t-18}{\sqrt{40t^2-36t+13}}.
\end{aligned}
$$

Then we apply the formula for $a_{\mathbf{N}}\text{:}$

$$
\begin{aligned}
a_{\mathbf{N}}&=\sqrt{\lVert\mathbf{a}\rVert^2-a_{\mathbf{T}}^2} \\[4pt]
&=\sqrt{\lVert 2\mathbf{i}+6\mathbf{k}\rVert^2-\left(\tfrac{40t-18}{\sqrt{40t^2-36t+13}}\right)^2} \\[4pt]
&=\sqrt{4+36-\tfrac{(40t-18)^2}{40t^2-36t+13}} \\[4pt]
&=\sqrt{\tfrac{40(40t^2-36t+13)-(1600t^2-1440t+324)}{40t^2-36t+13}} \\[4pt]
&=\sqrt{\tfrac{196}{40t^2-36t+13}} \\[4pt]
&=\tfrac{14}{\sqrt{40t^2-36t+13}}.
\end{aligned}
$$

b. We must evaluate each of the answers from part a. at $t=2\text{:}$

$$
\begin{aligned}
a_{\mathbf{T}}(2)&=\tfrac{40(2)-18}{\sqrt{40(2)^2-36(2)+13}} \\[4pt]
&=\tfrac{80-18}{\sqrt{160-72+13}}=\tfrac{62}{\sqrt{101}} \\[4pt]
a_{\mathbf{N}}(2)&=\tfrac{14}{\sqrt{40(2)^2-36(2)+13}} \\[4pt]
&=\tfrac{14}{\sqrt{160-72+13}}=\tfrac{14}{\sqrt{101}}.
\end{aligned}
$$

The units of acceleration are feet per second squared, as are the units of the normal and tangential components of acceleration.

{{< fillin
  question="An object moves in a path defined by the vector-valued function $\mathbf{r}(t)=4t\mathbf{i}+t^2\mathbf{j},$ where $t$ measures time in seconds. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ as functions of $t.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="\frac{2t}{\sqrt{t^{2}+4}}"
  answerDisplay="$a_{\mathbf{T}}=\tfrac{2t}{\sqrt{t^2+4}}$"
  hint="Use the formulas for $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ above."
>}}

{{< fillin
  question="An object moves in a path defined by the vector-valued function $\mathbf{r}(t)=4t\mathbf{i}+t^2\mathbf{j},$ where $t$ measures time in seconds. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ as functions of $t.$ Enter the normal component $a_{\mathbf{N}}.$"
  answer="\frac{4}{\sqrt{4+t^{2}}}"
  answerDisplay="$a_{\mathbf{N}}=\tfrac{4}{\sqrt{4+t^2}}$"
  hint="Use the formulas for $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ above."
>}}

{{< fillin
  question="An object moves in a path defined by the vector-valued function $\mathbf{r}(t)=4t\mathbf{i}+t^2\mathbf{j},$ where $t$ measures time in seconds. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ at time $t=-3.$ Enter the tangential component $a_{\mathbf{T}}.$ Enter the exact value."
  answer="-\frac{6\sqrt{13}}{13}"
  answerForm="exact"
  answerDisplay="$a_{\mathbf{T}}(-3)=-\tfrac{6\sqrt{13}}{13}$"
  hint="Use the formulas for $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ above."
>}}

{{< fillin
  question="An object moves in a path defined by the vector-valued function $\mathbf{r}(t)=4t\mathbf{i}+t^2\mathbf{j},$ where $t$ measures time in seconds. Find $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ at time $t=-3.$ Enter the normal component $a_{\mathbf{N}}.$ Enter the exact value."
  answer="\frac{4\sqrt{13}}{13}"
  answerForm="exact"
  answerDisplay="$a_{\mathbf{N}}(-3)=\tfrac{4\sqrt{13}}{13}$"
  hint="Use the formulas for $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ above."
>}}

## Projectile Motion

Now let’s look at an application of vector functions. In particular, let’s consider the effect of gravity on the motion of an object as it travels through the air, and how it determines the resulting trajectory of that object. In the following, we ignore the effect of air resistance. This situation, with an object moving with an initial velocity but with no forces acting on it other than gravity, is known as **projectile motion**. It describes the motion of objects from golf balls to baseballs, and from arrows to cannonballs.

First we need to choose a coordinate system. If we are standing at the origin of this coordinate system, then we choose the positive $y$-axis to be up, the negative $y$-axis to be down, and the positive $x$-axis to be forward (i.e., away from the thrower of the object). The effect of gravity is in a downward direction, so Newton’s second law tells us that the force on the object resulting from gravity is equal to the mass of the object times the acceleration resulting from gravity, or $F_g=mg,$ where $F_g$ represents the force from gravity and $g$ represents the acceleration resulting from gravity at Earth’s surface. The value of $g$ in the English system of measurement is approximately $32\text{ ft/sec}^2$ and it is approximately $9.8\text{ m/sec}^2$ in the metric system. This is the only force acting on the object. Since gravity acts in a downward direction, we can write the force resulting from gravity in the form $\mathbf{F}_g=-mg\mathbf{j},$ as shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A ball at the top of a vertical height, marked Initial position, with an arrow labeled Acceleration (gravity) pointing straight down from it. The vertical line beside it is labeled Distance (height), and its lower end, at the ground, is marked Final position.","unit":50,"segments":[{"from":[0,0],"to":[0,4.2]},{"from":[-0.2,0],"to":[0.2,0]},{"from":[-0.2,4.2],"to":[0.2,4.2]},{"from":[0.6,3.75],"to":[0.6,2.75],"arrow":true},{"from":[-1.8,-0.35],"to":[2.6,-0.35]},{"from":[-0.6,2.1],"to":[0,2.1]}],"points":[{"at":[0.6,4.2],"r":9}],"texts":[{"at":[-0.32,4.1],"text":"Initial position","anchor":"end"},{"at":[-0.7,2],"text":"Distance (height)","anchor":"end"},{"at":[-0.32,-0.08],"text":"Final position","anchor":"end"},{"at":[0.78,3.3],"text":"Acceleration"},{"at":[0.78,2.94],"text":"(gravity)"},{"at":[2.6,-0.72],"text":"ground","anchor":"end"}]}
{{< /apfigure >}}

*An object is falling under the influence of gravity.*

Visit this [website](http://www.openstax.org/l/20_projectile) for a video showing projectile motion.

Newton’s second law also tells us that $\mathbf{F}=m\mathbf{a},$ where $\mathbf{a}$ represents the acceleration vector of the object. This force must be equal to the force of gravity at all times, so we therefore know that

$$
\begin{aligned}
\mathbf{F}&=\mathbf{F}_g \\[4pt]
m\mathbf{a}&=-mg\mathbf{j} \\[4pt]
\mathbf{a}&=-g\mathbf{j}.
\end{aligned}
$$

Now we use the fact that the acceleration vector is the first derivative of the velocity vector. Therefore, we can rewrite the last equation in the form

$$\mathbf{v}'(t)=-g\mathbf{j}.$$

By taking the antiderivative of each side of this equation we obtain

$$
\begin{aligned}
\mathbf{v}(t)&=\int -g\mathbf{j}\,dt \\[4pt]
&=-gt\mathbf{j}+\mathbf{C}_1
\end{aligned}
$$

for some constant vector $\mathbf{C}_1.$ To determine the value of this vector, we can use the velocity of the object at a fixed time, say at time $t=0.$ We call this velocity the *initial velocity*: $\mathbf{v}(0)=\mathbf{v}_0.$ Therefore, $\mathbf{v}(0)=-g(0)\mathbf{j}+\mathbf{C}_1=\mathbf{v}_0$ and $\mathbf{C}_1=\mathbf{v}_0.$ This gives the velocity vector as $\mathbf{v}(t)=-gt\mathbf{j}+\mathbf{v}_0.$

Next we use the fact that velocity $\mathbf{v}(t)$ is the derivative of position $\mathbf{s}(t).$ This gives the equation

$$\mathbf{s}'(t)=-gt\mathbf{j}+\mathbf{v}_0.$$

Taking the antiderivative of both sides of this equation leads to

$$
\begin{aligned}
\mathbf{s}(t)&=\int(-gt\mathbf{j}+\mathbf{v}_0)\,dt \\[4pt]
&=-\tfrac{1}{2}gt^2\mathbf{j}+\mathbf{v}_0t+\mathbf{C}_2,
\end{aligned}
$$

with another unknown constant vector $\mathbf{C}_2.$ To determine the value of $\mathbf{C}_2,$ we can use the position of the object at a given time, say at time $t=0.$ We call this position the *initial position*: $\mathbf{s}(0)=\mathbf{s}_0.$ Therefore, $\mathbf{s}(0)=-(1/2)g(0)^2\mathbf{j}+\mathbf{v}_0(0)+\mathbf{C}_2=\mathbf{s}_0$ and $\mathbf{C}_2=\mathbf{s}_0.$ This gives the position of the object at any time as

$$\mathbf{s}(t)=-\tfrac{1}{2}gt^2\mathbf{j}+\mathbf{v}_0t+\mathbf{s}_0.$$

Let’s take a closer look at the initial velocity and initial position. In particular, suppose the object is thrown upward from the origin at an angle $\theta$ to the horizontal, with initial speed $v_0.$ How can we modify the previous result to reflect this scenario? First, we can assume it is thrown from the origin. If not, then we can move the origin to the point from where it is thrown. Therefore, $\mathbf{s}_0=\mathbf{0},$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A dashed parabola opening down, from the origin up to its highest point and back down through the x-axis. It is marked Constant horizontal velocity; constant vertical acceleration. The highest point is at height H, and the horizontal distance between the two points on the x-axis is R. The initial velocity v sub 0 leaves the origin at an angle θ to the x-axis. At five points on the path the velocity is drawn with its components. The horizontal component is v sub 0x at every point. The vertical component points up on the way up, is 0 at the highest point, and points down on the way down, reaching negative v sub 0y at the x-axis.","xMin":-1,"xMax":11,"yMin":-2.2,"yMax":5,"unit":50,"grid":false,"tickLabels":false,"parametric":[{"x":"t","y":"1.6t(1-t/8.6)","from":0,"to":9.75,"dashed":true}],"segments":[{"from":[0,0],"to":[0.95,0],"arrows":"end"},{"from":[0,0],"to":[0,1.52],"arrows":"end"},{"from":[0,0],"to":[0.95,1.52],"arrows":"end"},{"from":[0.95,0],"to":[0.95,1.52],"dashed":true},{"from":[0,1.52],"to":[0.95,1.52],"dashed":true},{"from":[1.75,2.2302],"to":[2.7,2.2302],"arrows":"end"},{"from":[1.75,2.2302],"to":[1.75,3.1316],"arrows":"end"},{"from":[1.75,2.2302],"to":[2.7,3.1316],"arrows":"end"},{"from":[2.7,2.2302],"to":[2.7,3.1316],"dashed":true},{"from":[1.75,3.1316],"to":[2.7,3.1316],"dashed":true},{"from":[4.3,3.44],"to":[5.25,3.44],"arrows":"end"},{"from":[6.85,2.2302],"to":[7.8,2.2302],"arrows":"end"},{"from":[6.85,2.2302],"to":[6.85,1.3288],"arrows":"end"},{"from":[6.85,2.2302],"to":[7.8,1.3288],"arrows":"end"},{"from":[7.8,2.2302],"to":[7.8,1.3288],"dashed":true},{"from":[6.85,1.3288],"to":[7.8,1.3288],"dashed":true},{"from":[8.6,0],"to":[9.55,0],"arrows":"end"},{"from":[8.6,0],"to":[8.6,-1.52],"arrows":"end"},{"from":[8.6,0],"to":[9.55,-1.52],"arrows":"end"},{"from":[9.55,0],"to":[9.55,-1.52],"dashed":true},{"from":[8.6,-1.52],"to":[9.55,-1.52],"dashed":true},{"from":[4.3,0],"to":[4.3,3.44],"arrows":true},{"from":[0,-0.85],"to":[8.6,-0.85],"arrows":true}],"circles":[{"at":[0,0],"r":0.42,"from":0,"to":57.9946}],"points":[{"at":[0,0]},{"at":[1.75,2.2302]},{"at":[4.3,3.44]},{"at":[6.85,2.2302]},{"at":[8.6,0]}],"texts":[{"at":[0.42,0.24],"text":"θ","fontSize":10,"italic":true},{"at":[0.2,1.68],"text":"\\mathbf{v}_{0}","fontSize":10},{"at":[-0.14,0.7],"text":"\\mathbf{v}_{0\\mathit{y}}","fontSize":10,"anchor":"end"},{"at":[0.5,-0.47],"text":"\\mathbf{v}_{0\\mathit{x}}","fontSize":10},{"at":[2.0,1.78],"text":"\\mathbf{v}_{\\mathit{x}} = \\mathbf{v}_{0\\mathit{x}}","fontSize":10},{"at":[3.4,4.4],"text":"\\mathbf{v}_{\\mathit{x}} = \\mathbf{v}_{0\\mathit{x}}","fontSize":10},{"at":[3.4,3.82],"text":"\\mathbf{v}_{\\mathit{y}} = 0","fontSize":10},{"at":[7.95,2.4],"text":"\\mathbf{v}_{\\mathit{x}} = \\mathbf{v}_{0\\mathit{x}}","fontSize":10},{"at":[8.95,0.22],"text":"\\mathbf{v}_{\\mathit{x}} = \\mathbf{v}_{0\\mathit{x}}","fontSize":10},{"at":[8.42,-1.7],"text":"\\mathbf{v}_{\\mathit{y}} = -\\mathbf{v}_{0\\mathit{y}}","fontSize":10,"anchor":"end"},{"at":[4.42,1.6],"text":"H","fontSize":10,"italic":true},{"at":[4.1,-1.25],"text":"R","fontSize":10,"italic":true},{"at":[6.5,4.75],"text":"Constant horizontal velocity;","fontSize":10},{"at":[6.5,4.3],"text":"constant vertical acceleration","fontSize":10}]}
{{< /apfigure >}}

*Projectile motion when the object is thrown upward at an angle $\theta.$ The horizontal motion is at constant velocity and the vertical motion is at constant acceleration.*

We can rewrite the initial velocity vector in the form $\mathbf{v}_0=v_0\cos\theta\,\mathbf{i}+v_0\sin\theta\,\mathbf{j}.$ Then the equation for the position function $\mathbf{s}(t)$ becomes

$$
\begin{aligned}
\mathbf{s}(t)&=-\tfrac{1}{2}gt^2\mathbf{j}+v_0t\cos\theta\,\mathbf{i}+v_0t\sin\theta\,\mathbf{j} \\[4pt]
&=v_0t\cos\theta\,\mathbf{i}+v_0t\sin\theta\,\mathbf{j}-\tfrac{1}{2}gt^2\mathbf{j} \\[4pt]
&=v_0t\cos\theta\,\mathbf{i}+\left(v_0t\sin\theta-\tfrac{1}{2}gt^2\right)\mathbf{j}.
\end{aligned}
$$

The coefficient of $\mathbf{i}$ represents the horizontal component of $\mathbf{s}(t)$ and is the horizontal distance of the object from the origin at time $t.$ The maximum value of the horizontal distance (measured at the same initial and final altitude) is called the range $R.$ The coefficient of $\mathbf{j}$ represents the vertical component of $\mathbf{s}(t)$ and is the altitude of the object at time $t.$ The maximum value of the vertical distance is the height $H.$

### Example: Motion of a Cannonball

During an Independence Day celebration, a cannonball is fired from a cannon on a cliff toward the water. The cannon is aimed at an angle of $30^\circ$ above horizontal and the initial speed of the cannonball is $600\text{ ft/sec}.$ The cliff is 100 ft above the water (see the following figure).

a. Find the maximum height of the cannonball.

b. How long will it take for the cannonball to splash into the sea?

c. How far out to sea will the cannonball hit the water?

{{< apfigure kind="graph" >}}
{"ariaLabel":"A cliff with its edge on the left and the water to its right. The height of the cliff is labeled h = 100 ft. A dashed parabola leaves the edge of the cliff at 30 degrees above the horizontal, in the direction of an arrow labeled v = 600 ft/sec, rises to a highest point, and comes down to the water. The vertical distance from the water to the highest point is labeled Maximum height = ?, the horizontal distance from the cliff to the point where the path meets the water is labeled x = ?, and the path is labeled Total time = ?.","xMin":1,"xMax":11.2,"yMin":0.4,"yMax":3.9,"unit":60,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"t+3","y":"1+1.2+0.5774t(1-t/6)","from":0,"to":7.6337,"dashed":true}],"polylines":[{"through":[[1.2,2.2],[3,2.2],[3,1]]}],"segments":[{"from":[2.88,2.5],"to":[3.9192,3.1],"arrows":"end"},{"from":[3.35,1],"to":[3.35,2.2],"arrows":"end"},{"from":[6,1],"to":[6,3.066],"arrows":"end"},{"from":[3,1],"to":[10.6337,1],"arrows":"end"}],"points":[{"at":[3,2.2]},{"at":[10.6337,1]}],"texts":[{"at":[1.35,1.78],"text":"cliff","fontSize":9.5},{"at":[1.95,3.3],"text":"\\mathit{v} = 600 ft/sec","fontSize":9.5},{"at":[3.47,1.5],"text":"\\mathit{h} = 100 ft","fontSize":9.5},{"at":[6.12,1.35],"text":"Maximum height = ?","fontSize":9.5},{"at":[8.6,2.75],"text":"Total time = ?","fontSize":9.5},{"at":[6.5,0.6],"text":"\\mathit{x} = ?","fontSize":9.5}]}
{{< /apfigure >}}

*The flight of a cannonball (ignoring air resistance) is projectile motion.*

**Solution**

We use the equation

$$\mathbf{s}(t)=v_0t\cos\theta\,\mathbf{i}+\left(v_0t\sin\theta-\tfrac{1}{2}gt^2\right)\mathbf{j}$$

with $\theta=30^\circ,$ $g=32\text{ ft/sec}^2,$ and $v_0=600$ ft/sec. Then the position equation becomes

$$
\begin{aligned}
\mathbf{s}(t)&=600t(\cos30^\circ)\mathbf{i}+\left(600t\sin30^\circ-\tfrac{1}{2}(32)t^2\right)\mathbf{j} \\[4pt]
&=300t\sqrt{3}\,\mathbf{i}+(300t-16t^2)\mathbf{j}.
\end{aligned}
$$

a. The cannonball reaches its maximum height when the vertical component of its velocity is zero, because the cannonball is neither rising nor falling at that point. The velocity vector is

$$
\begin{aligned}
\mathbf{v}(t)&=\mathbf{s}'(t) \\[4pt]
&=300\sqrt{3}\,\mathbf{i}+(300-32t)\mathbf{j}.
\end{aligned}
$$

Therefore, the vertical component of velocity is given by the expression $300-32t.$ Setting this expression equal to zero and solving for $t$ gives $t=9.375$ sec. The height of the cannonball at this time is given by the vertical component of the position vector, evaluated at $t=9.375.$

$$
\begin{aligned}
\mathbf{s}(9.375)&=300(9.375)\sqrt{3}\,\mathbf{i}+(300(9.375)-16(9.375)^2)\mathbf{j} \\[4pt]
&=4{,}871.39\mathbf{i}+1{,}406.25\mathbf{j}
\end{aligned}
$$

Therefore, the maximum height of the cannonball is 1,406.25 ft above the cannon, or 1,506.25 ft above sea level.

*Source note:* the source’s last sentence gives both heights 0.14 ft too large, which does not agree with the vertical component on the line above it; the two heights here follow that line.

b. When the cannonball lands in the water, it is 100 ft below the cannon. Therefore, the vertical component of the position vector is equal to $-100.$ Setting the vertical component of $\mathbf{s}(t)$ equal to $-100$ and solving, we obtain

$$
\begin{array}{rcl}
300t-16t^2 &=& -100 \\[4pt]
16t^2-300t-100 &=& 0 \\[4pt]
4t^2-75t-25 &=& 0 \\[4pt]
t &=& \tfrac{75\pm\sqrt{(-75)^2-4(4)(-25)}}{2(4)} \\[4pt]
&=& \tfrac{75\pm\sqrt{6{,}025}}{8} \\[4pt]
&=& \tfrac{75\pm5\sqrt{241}}{8}.
\end{array}
$$

The positive value of $t$ that solves this equation is approximately 19.08. Therefore, the cannonball hits the water after approximately 19.08 sec.

c. To find the distance out to sea, we simply substitute the answer from part (b) into $\mathbf{s}(t)\text{:}$

$$
\begin{aligned}
\mathbf{s}(19.08)&=300(19.08)\sqrt{3}\,\mathbf{i}+(300(19.08)-16(19.08)^2)\mathbf{j} \\[4pt]
&=9{,}914.26\mathbf{i}-100.7424\mathbf{j}.
\end{aligned}
$$

Therefore, the ball hits the water about 9,914.26 ft away from the base of the cliff. Notice that the vertical component of the position vector is very close to $-100,$ which tells us that the ball just hit the water. Note that 9,914.26 feet is not the true range of the cannon since the cannonball lands in the ocean at a location below the cannon. The range of the cannon would be determined by finding how far out the cannonball is when its height is 100 ft above the water (the same as the altitude of the cannon).

{{< fillin
  question="An archer fires an arrow at an angle of $40^\circ$ above the horizontal with an initial speed of 98 m/sec. The height of the archer is 171.5 cm. Find the horizontal distance the arrow travels before it hits the ground. Use $g=9.8\text{ m/sec}^2.$ Enter the distance in meters. Use the unrounded time, and round to two decimal places."
  answer="967.15"
  answerForm="decimal"
  answerDisplay="$967.15$ m"
  hint="The equation for the position vector needs to account for the height of the archer in meters."
>}}

One final question remains: In general, what is the maximum distance a projectile can travel, given its initial speed? To determine this distance, we assume the projectile is fired from ground level and we wish it to return to ground level. In other words, we want to determine an equation for the range. In this case, the equation of projectile motion is

$$\mathbf{s}(t)=v_0t\cos\theta\,\mathbf{i}+\left(v_0t\sin\theta-\tfrac{1}{2}gt^2\right)\mathbf{j}.$$

Setting the second component equal to zero and solving for $t$ yields

$$
\begin{array}{rcl}
v_0t\sin\theta-\tfrac{1}{2}gt^2 &=& 0 \\[4pt]
t\left(v_0\sin\theta-\tfrac{1}{2}gt\right) &=& 0.
\end{array}
$$

Therefore, either $t=0$ or $t=\tfrac{2v_0\sin\theta}{g}.$ We are interested in the second value of $t,$ so we substitute this into $\mathbf{s}(t),$ which gives

$$
\begin{aligned}
\mathbf{s}\left(\tfrac{2v_0\sin\theta}{g}\right)&=v_0\left(\tfrac{2v_0\sin\theta}{g}\right)\cos\theta\,\mathbf{i}+\left(v_0\left(\tfrac{2v_0\sin\theta}{g}\right)\sin\theta-\tfrac{1}{2}g\left(\tfrac{2v_0\sin\theta}{g}\right)^2\right)\mathbf{j} \\[4pt]
&=\left(\tfrac{2v_0^2\sin\theta\cos\theta}{g}\right)\mathbf{i} \\[4pt]
&=\tfrac{v_0^2\sin2\theta}{g}\mathbf{i}.
\end{aligned}
$$

Thus, the expression for the range of a projectile fired at an angle $\theta$ is

$$R=\tfrac{v_0^2\sin2\theta}{g}.$$

The only variable in this expression is $\theta.$ To maximize the distance traveled, take the derivative of the coefficient of $\mathbf{i}$ with respect to $\theta$ and set it equal to zero:

$$
\begin{array}{rcl}
\tfrac{d}{d\theta}\left(\tfrac{v_0^2\sin2\theta}{g}\right) &=& 0 \\[4pt]
\tfrac{2v_0^2\cos2\theta}{g} &=& 0 \\[4pt]
\theta &=& 45^\circ.
\end{array}
$$

This value of $\theta$ is the smallest positive value that makes the derivative equal to zero. Therefore, in the absence of air resistance, the best angle to fire a projectile (to maximize the range) is at a $45^\circ$ angle. The distance it travels is given by

$$\mathbf{s}\left(\tfrac{2v_0\sin45^\circ}{g}\right)=\tfrac{v_0^2\sin90^\circ}{g}\mathbf{i}=\tfrac{v_0^2}{g}\mathbf{i}.$$

Therefore, the range for an angle of $45^\circ$ is $v_0^2/g.$

*Source note:* the source writes the range $R,$ a number, with a factor $\mathbf{i}$ as if it were a vector, and ends the last display with $\mathbf{j}$ in place of $\mathbf{i}$; both are corrected here.

## Kepler’s Laws

During the early 1600s, Johannes Kepler was able to use the amazingly accurate data from his mentor Tycho Brahe to formulate his three laws of planetary motion, now known as **Kepler’s laws of planetary motion**. These laws also apply to other objects in the solar system in orbit around the Sun, such as comets (e.g., Halley’s comet) and asteroids. Variations of these laws apply to satellites in orbit around Earth.

{{< callout type="info" >}}
**Kepler’s Laws of Planetary Motion**

1. The path of any planet about the Sun is elliptical in shape, with the center of the Sun located at one focus of the ellipse (the law of ellipses).
2. A line drawn from the center of the Sun to the center of a planet sweeps out equal areas in equal time intervals (the law of equal areas) (see the following figure).
3. The ratio of the squares of the periods of any two planets is equal to the ratio of the cubes of the lengths of their semimajor orbital axes (the law of harmonies).
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse labeled Planet’s orbit, traced counterclockwise, with the Sun at its left focus, a cross at its center, and a dot at its empty focus. Points A to F lie on the ellipse in the direction of motion, and each is joined to the Sun. The regions between A and B, between C and D, and between E and F are shaded, and the three sectors, measured from the center of the Sun, have equal areas.","xMin":1.1,"xMax":5.6,"yMin":1.2,"yMax":4.9,"unit":100,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"2+1.0766cos(t)/(1-0.69cos(t))","y":"3+1.0766sin(t)/(1-0.69cos(t))","from":0,"to":"2pi","orientation":[1.25,4.3,5.75]}],"areas":[{"parametric":{"x":"2+1.0766cos(t)/(1-0.69cos(t))","y":"3+1.0766sin(t)/(1-0.69cos(t))","from":2.2515,"to":3.9619},"inner":{"x":"2+0.16cos(t)","y":"3+0.16sin(t)","from":2.2515,"to":3.9619}},{"parametric":{"x":"2+1.0766cos(t)/(1-0.69cos(t))","y":"3+1.0766sin(t)/(1-0.69cos(t))","from":4.9393,"to":5.2877},"inner":{"x":"2+0.16cos(t)","y":"3+0.16sin(t)","from":4.9393,"to":5.2877}},{"parametric":{"x":"2+1.0766cos(t)/(1-0.69cos(t))","y":"3+1.0766sin(t)/(1-0.69cos(t))","from":0.2094,"to":0.2823},"inner":{"x":"2+0.16cos(t)","y":"3+0.16sin(t)","from":0.2094,"to":0.2823}}],"circles":[{"at":[2,3],"r":0.16}],"segments":[{"from":[1.8993,3.1243],"to":[1.5276,3.5834]},{"from":[1.8909,2.883],"to":[1.5007,2.4646]},{"from":[2.036,2.8441],"to":[2.2867,1.7582]},{"from":[2.087,2.8658],"to":[2.9378,1.5537]},{"from":[2.1565,3.0333],"to":[5.2395,3.6886]},{"from":[2.1537,3.0446],"to":[5.0655,3.889]},{"from":[3.358,3],"to":[3.478,3]},{"from":[3.418,2.94],"to":[3.418,3.06]}],"points":[{"at":[1.5276,3.5834]},{"at":[1.5007,2.4646]},{"at":[2.2867,1.7582]},{"at":[2.9378,1.5537]},{"at":[5.2395,3.6886]},{"at":[5.0655,3.889]},{"at":[4.8359,3]}],"texts":[{"at":[1.3276,3.6334],"text":"A","italic":true,"fontSize":14},{"at":[1.3007,2.3446],"text":"B","italic":true,"fontSize":14},{"at":[2.1667,1.5182],"text":"C","italic":true,"fontSize":14},{"at":[2.8978,1.3137],"text":"D","italic":true,"fontSize":14},{"at":[5.3395,3.6486],"text":"E","italic":true,"fontSize":14},{"at":[5.1255,3.989],"text":"F","italic":true,"fontSize":14},{"at":[1.98,3.25],"text":"Sun","fontSize":14},{"at":[3.418,2.76],"text":"Center of","fontSize":14,"anchor":"middle"},{"at":[3.418,2.57],"text":"ellipse","fontSize":14,"anchor":"middle"},{"at":[4.8359,2.76],"text":"Empty","fontSize":14,"anchor":"middle"},{"at":[4.8359,2.57],"text":"focus","fontSize":14,"anchor":"middle"},{"at":[3.418,4.6074],"text":"Planet’s orbit","fontSize":14,"anchor":"middle"}]}
{{< /apfigure >}}

*Kepler’s first and second laws are pictured here. The Sun is located at a focus of the elliptical orbit of any planet. Furthermore, the shaded areas are all equal, assuming that the amount of time measured as the planet moves is the same for each region.*

Kepler’s third law is especially useful when using appropriate units. In particular, *1 astronomical unit* is defined to be the average distance from Earth to the Sun, and is now recognized to be 149,597,870,700 m, or approximately 93,000,000 mi. We therefore write 1 A.U. = 93,000,000 mi. Since the time it takes for Earth to orbit the Sun is 1 year, we use Earth years for units of time. Then, substituting 1 year for the period of Earth and 1 A.U. for the average distance to the Sun, Kepler’s third law can be written as

$$T_p^2=D_p^3$$

for any planet in the solar system, where $T_p$ is the period of that planet measured in Earth years and $D_p$ is the average distance from that planet to the Sun measured in astronomical units. Therefore, if we know the average distance from a planet to the Sun (in astronomical units), we can then calculate the length of its year (in Earth years), and vice versa.

Kepler’s laws were formulated based on observations from Brahe; however, they were not proved formally until Sir Isaac Newton was able to apply calculus. Furthermore, Newton was able to generalize Kepler’s third law to other orbital systems, such as a moon orbiting around a planet. Kepler’s original third law only applies to objects orbiting the Sun.

**Proof**

Let’s now prove Kepler’s first law using the calculus of vector-valued functions. First we need a coordinate system. Let’s place the Sun at the origin of the coordinate system and let the vector-valued function $\mathbf{r}(t)$ represent the location of a planet as a function of time. Newton proved Kepler’s law using his second law of motion and his law of universal gravitation. Newton’s second law of motion can be written as $\mathbf{F}=m\mathbf{a},$ where $\mathbf{F}$ represents the net force acting on the planet. His law of universal gravitation can be written in the form $\mathbf{F}=-\tfrac{GmM}{\lVert\mathbf{r}\rVert^2}\cdot\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert},$ which indicates that the force resulting from the gravitational attraction of the Sun points back toward the Sun, and has magnitude $\tfrac{GmM}{\lVert\mathbf{r}\rVert^2}$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse with the Sun at its left focus and Earth, a smaller dot, at a point on the right side of the ellipse. A segment joining the two is labeled Gravitational force.","xMin":0.9,"xMax":5,"yMin":1.2,"yMax":4.8,"unit":90,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"2+1.41cos(t)/(1-0.5cos(t))","y":"3+1.41sin(t)/(1-0.5cos(t))","from":0,"to":"2pi"}],"circles":[{"at":[2,3],"r":0.2}],"segments":[{"from":[2.1879,3.0684],"to":[4.4992,3.9096]}],"points":[{"at":[4.4992,3.9096]}],"texts":[{"at":[2,2.58],"text":"Sun","fontSize":14,"anchor":"middle"},{"at":[4.5992,3.9696],"text":"Earth","fontSize":14},{"at":[2.95,2.95],"text":"Gravitational","fontSize":14},{"at":[2.95,2.75],"text":"force","fontSize":14}]}
{{< /apfigure >}}

*The gravitational force between Earth and the Sun is equal to the mass of the earth times its acceleration.*

Setting these two forces equal to each other, and using the fact that $\mathbf{a}(t)=\mathbf{v}'(t),$ we obtain

$$m\mathbf{v}'(t)=-\tfrac{GmM}{\lVert\mathbf{r}\rVert^2}\cdot\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert},$$

which can be rewritten as

$$\tfrac{d\mathbf{v}}{dt}=-\tfrac{GM}{\lVert\mathbf{r}\rVert^3}\mathbf{r}.$$

This equation shows that the vectors $d\mathbf{v}/dt$ and $\mathbf{r}$ are parallel to each other, so $d\mathbf{v}/dt\times\mathbf{r}=\mathbf{0}.$ Next, let’s differentiate $\mathbf{r}\times\mathbf{v}$ with respect to time:

$$\tfrac{d}{dt}(\mathbf{r}\times\mathbf{v})=\tfrac{d\mathbf{r}}{dt}\times\mathbf{v}+\mathbf{r}\times\tfrac{d\mathbf{v}}{dt}=\mathbf{v}\times\mathbf{v}+\mathbf{0}=\mathbf{0}.$$

This proves that $\mathbf{r}\times\mathbf{v}$ is a constant vector, which we call $\mathbf{C}.$ Since $\mathbf{r}$ and $\mathbf{v}$ are both perpendicular to $\mathbf{C}$ for all values of $t,$ they must lie in a plane perpendicular to $\mathbf{C}.$ Therefore, the motion of the planet lies in a plane.

Next we calculate the expression $d\mathbf{v}/dt\times\mathbf{C}\text{:}$

$$\tfrac{d\mathbf{v}}{dt}\times\mathbf{C}=-\tfrac{GM}{\lVert\mathbf{r}\rVert^3}\mathbf{r}\times(\mathbf{r}\times\mathbf{v})=-\tfrac{GM}{\lVert\mathbf{r}\rVert^3}\left[(\mathbf{r}\cdot\mathbf{v})\mathbf{r}-(\mathbf{r}\cdot\mathbf{r})\mathbf{v}\right].$$

The last equality in this equation is from the triple cross product formula.

Visit this [website](https://www.openstax.org/l/20_triplecross) for an explanation of the triple cross product formula.

We need an expression for $\mathbf{r}\cdot\mathbf{v}.$ To calculate this, we differentiate $\mathbf{r}\cdot\mathbf{r}$ with respect to time:

$$\tfrac{d}{dt}(\mathbf{r}\cdot\mathbf{r})=\tfrac{d\mathbf{r}}{dt}\cdot\mathbf{r}+\mathbf{r}\cdot\tfrac{d\mathbf{r}}{dt}=2\mathbf{r}\cdot\tfrac{d\mathbf{r}}{dt}=2\mathbf{r}\cdot\mathbf{v}.$$

Since $\mathbf{r}\cdot\mathbf{r}=\lVert\mathbf{r}\rVert^2,$ we also have

$$\tfrac{d}{dt}(\mathbf{r}\cdot\mathbf{r})=\tfrac{d}{dt}\lVert\mathbf{r}\rVert^2=2\lVert\mathbf{r}\rVert\tfrac{d}{dt}\lVert\mathbf{r}\rVert.$$

Combining the last two equations, we get

$$
\begin{array}{rcl}
2\mathbf{r}\cdot\mathbf{v} &=& 2\lVert\mathbf{r}\rVert\tfrac{d}{dt}\lVert\mathbf{r}\rVert \\[4pt]
\mathbf{r}\cdot\mathbf{v} &=& \lVert\mathbf{r}\rVert\tfrac{d}{dt}\lVert\mathbf{r}\rVert.
\end{array}
$$

Substituting this into the equation for $d\mathbf{v}/dt\times\mathbf{C}$ gives us

$$
\begin{aligned}
\tfrac{d\mathbf{v}}{dt}\times\mathbf{C}&=-\tfrac{GM}{\lVert\mathbf{r}\rVert^3}\left[(\mathbf{r}\cdot\mathbf{v})\mathbf{r}-(\mathbf{r}\cdot\mathbf{r})\mathbf{v}\right] \\[4pt]
&=-\tfrac{GM}{\lVert\mathbf{r}\rVert^3}\left[\lVert\mathbf{r}\rVert\left(\tfrac{d}{dt}\lVert\mathbf{r}\rVert\right)\mathbf{r}-\lVert\mathbf{r}\rVert^2\mathbf{v}\right] \\[4pt]
&=-GM\left[\tfrac{1}{\lVert\mathbf{r}\rVert^2}\left(\tfrac{d}{dt}\lVert\mathbf{r}\rVert\right)\mathbf{r}-\tfrac{1}{\lVert\mathbf{r}\rVert}\mathbf{v}\right] \\[4pt]
&=GM\left[\tfrac{\mathbf{v}}{\lVert\mathbf{r}\rVert}-\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert^2}\left(\tfrac{d}{dt}\lVert\mathbf{r}\rVert\right)\right].
\end{aligned}
$$

However,

$$
\begin{aligned}
\tfrac{d}{dt}\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert}&=\tfrac{\tfrac{d}{dt}(\mathbf{r})\lVert\mathbf{r}\rVert-\mathbf{r}\tfrac{d}{dt}\lVert\mathbf{r}\rVert}{\lVert\mathbf{r}\rVert^2} \\[4pt]
&=\tfrac{\tfrac{d\mathbf{r}}{dt}}{\lVert\mathbf{r}\rVert}-\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert^2}\tfrac{d}{dt}\lVert\mathbf{r}\rVert \\[4pt]
&=\tfrac{\mathbf{v}}{\lVert\mathbf{r}\rVert}-\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert^2}\tfrac{d}{dt}\lVert\mathbf{r}\rVert.
\end{aligned}
$$

Therefore, the equation for $d\mathbf{v}/dt\times\mathbf{C}$ becomes

$$\tfrac{d\mathbf{v}}{dt}\times\mathbf{C}=GM\left(\tfrac{d}{dt}\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert}\right).$$

Since $\mathbf{C}$ is a constant vector, we can integrate both sides and obtain

$$\mathbf{v}\times\mathbf{C}=GM\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert}+\mathbf{D},$$

where $\mathbf{D}$ is a constant vector. Our goal is to solve for $\lVert\mathbf{r}\rVert.$ Let’s start by calculating $\mathbf{r}\cdot(\mathbf{v}\times\mathbf{C})\text{:}$

$$\mathbf{r}\cdot(\mathbf{v}\times\mathbf{C})=\mathbf{r}\cdot\left(GM\tfrac{\mathbf{r}}{\lVert\mathbf{r}\rVert}+\mathbf{D}\right)=GM\tfrac{\lVert\mathbf{r}\rVert^2}{\lVert\mathbf{r}\rVert}+\mathbf{r}\cdot\mathbf{D}=GM\lVert\mathbf{r}\rVert+\mathbf{r}\cdot\mathbf{D}.$$

However, $\mathbf{r}\cdot(\mathbf{v}\times\mathbf{C})=(\mathbf{r}\times\mathbf{v})\cdot\mathbf{C},$ so

$$(\mathbf{r}\times\mathbf{v})\cdot\mathbf{C}=GM\lVert\mathbf{r}\rVert+\mathbf{r}\cdot\mathbf{D}.$$

Since $\mathbf{r}\times\mathbf{v}=\mathbf{C},$ we have

$$\lVert\mathbf{C}\rVert^2=GM\lVert\mathbf{r}\rVert+\mathbf{r}\cdot\mathbf{D}.$$

Note that $\mathbf{r}\cdot\mathbf{D}=\lVert\mathbf{r}\rVert\,\lVert\mathbf{D}\rVert\cos\theta,$ where $\theta$ is the angle between $\mathbf{r}$ and $\mathbf{D}.$ Therefore,

$$\lVert\mathbf{C}\rVert^2=GM\lVert\mathbf{r}\rVert+\lVert\mathbf{r}\rVert\,\lVert\mathbf{D}\rVert\cos\theta.$$

Solving for $\lVert\mathbf{r}\rVert,$

$$\lVert\mathbf{r}\rVert=\tfrac{\lVert\mathbf{C}\rVert^2}{GM+\lVert\mathbf{D}\rVert\cos\theta}=\tfrac{\lVert\mathbf{C}\rVert^2}{GM}\left(\tfrac{1}{1+e\cos\theta}\right),$$

where $e=\lVert\mathbf{D}\rVert/GM.$ This is the polar equation of a conic with a focus at the origin, which we set up to be the Sun. It is a hyperbola if $e>1,$ a parabola if $e=1,$ or an ellipse if $e<1.$ Since planets have closed orbits, the only possibility is an ellipse. However, at this point it should be mentioned that hyperbolic comets do exist. These are objects that are merely passing through the solar system at speeds too great to be trapped into orbit around the Sun. As they pass close enough to the Sun, the gravitational field of the Sun deflects the trajectory enough so the path becomes hyperbolic.

□

### Example: Using Kepler’s Third Law for Nonheliocentric Orbits

Kepler’s third law of planetary motion can be modified to the case of one object in orbit around an object other than the Sun, such as the Moon around the Earth. In this case, Kepler’s third law becomes

$$P^2=\tfrac{4\pi^2a^3}{G(m+M)},$$

where $m$ is the mass of the Moon and $M$ is the mass of Earth, $a$ represents the length of the semimajor axis of the elliptical orbit, and $P$ represents the period.

Given that the mass of the Moon is $7.35\times10^{22}\text{ kg},$ the mass of Earth is $5.97\times10^{24}\text{ kg},$ $G=6.67\times10^{-11}\text{ m}^3/\text{kg}\cdot\text{sec}^2,$ and the period of the Moon is 27.3 days, let’s find the length of the semimajor axis of the orbit of the Moon around Earth.

*Source note:* the source calls $a$ the length of the major axis in both places. The $a$ in Kepler’s third law is the semimajor axis, half of that length, and the value found below is the Moon’s average distance from Earth.

**Solution**

It is important to be consistent with units. Since the universal gravitational constant contains seconds in the units, we need to use seconds for the period of the Moon as well:

$$27.3\text{ days}\times\tfrac{24\text{ hr}}{1\text{ day}}\times\tfrac{3{,}600\text{ sec}}{1\text{ hour}}=2{,}358{,}720\text{ sec}.$$

Substitute all the data into the formula for $P^2$ and solve for $a\text{:}$

$$
\begin{aligned}
(2{,}358{,}720\text{ sec})^2 &= \frac{4\pi^2a^3}{\left(6.67\times10^{-11}\tfrac{\text{m}^3}{\text{kg}\cdot\text{sec}^2}\right)(7.35\times10^{22}\text{ kg}+5.97\times10^{24}\text{ kg})} \\[12pt]
5.564\times10^{12} &= \frac{4\pi^2a^3}{(6.67\times10^{-11}\text{ m}^3)(6.04\times10^{24})} \\[12pt]
4\pi^2a^3 &= (5.564\times10^{12})(6.67\times10^{-11}\text{ m}^3)(6.04\times10^{24}) \\[8pt]
a^3 &= \frac{2.242\times10^{27}}{4\pi^2}\text{ m}^3 \\[12pt]
a &= 3.84\times10^8\text{ m} \\[4pt]
&\approx 384{,}000\text{ km}.
\end{aligned}
$$

*Source note:* The source prints $5.563\times10^{12}$ for the square of the period, which is cut short, not rounded. The product that follows uses the rounded value, and the length of the semimajor axis is the same.

**Analysis**

According to solarsystem.nasa.gov, the actual average distance from the Moon to Earth is 384,400 km. This is calculated using reflectors left on the Moon by Apollo astronauts back in the 1960s.

{{< fillin
  question="Titan is the largest moon of Saturn. The mass of Titan is approximately $1.35\times10^{23}$ kg. The mass of Saturn is approximately $5.68\times10^{26}$ kg. Titan takes approximately 16 days to orbit Saturn. Use this information, along with the universal gravitation constant $G=6.67\times10^{-11}\text{ m}^3/\text{kg}\cdot\text{sec}^2$ to estimate the distance from Titan to Saturn. Enter the distance in meters, in scientific notation, rounded to four significant figures."
  answer="1.224\times10^{9}"
  answerForm="sig-figs:4 last-digit:0 scientific-notation"
  answerDisplay="$a=1.224\times10^9\text{ m}\approx1{,}224{,}000\text{ km}$"
  hint="Make sure your units agree, then use the formula for $P^2$ in the example above."
>}}

### Example: Chapter Opener: Halley’s Comet

We now return to the chapter opener, which discusses the motion of Halley’s comet around the Sun. Kepler’s first law states that Halley’s comet follows an elliptical path around the Sun, with the Sun as one focus of the ellipse. The period of Halley’s comet is approximately 76.1 years, depending on how closely it passes by Jupiter and Saturn as it passes through the outer solar system. Let’s use $T=76.1$ years. What is the average distance of Halley’s comet from the Sun?

**Solution**

Using the equation $T^2=D^3$ with $T=76.1,$ we obtain $D^3=5{,}791.21,$ so $D\approx17.96$ A.U. This comes out to approximately $1.67\times10^9$ mi.

A natural question to ask is: What are the maximum (aphelion) and minimum (perihelion) distances from Halley’s Comet to the Sun? The eccentricity of the orbit of Halley’s Comet is 0.967 (Source: <http://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html>). Recall that the formula for the eccentricity of an ellipse is $e=c/a,$ where $a$ is the length of the semimajor axis and $c$ is the distance from the center to either focus. Therefore, $0.967=c/17.96$ and $c\approx17.37$ A.U. Subtracting this from $a$ gives the perihelion distance $p=a-c=17.96-17.37=0.59$ A.U. According to the National Space Science Data Center (Source: <http://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html>), the perihelion distance for Halley’s comet is 0.587 A.U. To calculate the aphelion distance, we add

$$P=a+c=17.96+17.37=35.33\text{ A.U.}$$

This is approximately $3.3\times10^9$ mi. The average distance from Pluto to the Sun is 39.5 A.U. (Source: <http://www.oarval.org/furthest.htm>), so it would appear that Halley’s Comet stays just within the orbit of Pluto.

### Student Project: Navigating a Banked Turn

How fast can a racecar travel through a circular turn without skidding and hitting the wall? The answer could depend on several factors:

- The weight of the car;
- The friction between the tires and the road;
- The radius of the circle;
- The “steepness” of the turn.

In this project we investigate this question for NASCAR racecars at the Bristol Motor Speedway in Tennessee. Before considering this track in particular, we use vector functions to develop the mathematics and physics necessary for answering questions such as this.

A car of mass $m$ moves with constant angular speed $\omega$ around a circular curve of radius $R$ (see the following figure). The curve is banked at an angle $\theta.$ If the height of the car off the ground is $h,$ then the position of the car at time $t$ is given by the function $\mathbf{r}(t)=\langle R\cos(\omega t),R\sin(\omega t),h\rangle.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Overhead view: a circle with a dot, the car, on its upper left. An arrow labeled v leaves the car along the tangent line, down and to the left, and a shorter arrow labeled a points from the car toward the center of the circle.","unit":50,"circles":[{"at":[0,0],"r":2}],"segments":[{"from":[-1.4387,1.3893],"to":[-2.4807,0.3103],"arrow":true},{"from":[-1.4387,1.3893],"to":[-0.6834,0.6599],"arrow":true}],"points":[{"at":[-1.4387,1.3893],"r":5}],"texts":[{"at":[-1.5587,1.5293],"text":"car","anchor":"end"},{"at":[-2.5307,0.5603],"text":"\\mathbf{v}","anchor":"end"},{"at":[-0.5634,0.6099],"text":"\\mathbf{a}"},{"at":[0,-2.6],"text":"Overhead view","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Front view: a road surface that slopes up to the left from a horizontal line, at an angle θ to it. A dot on the slope is the car, and its height above the horizontal line is labeled h.","unit":50,"segments":[{"from":[0,0],"to":[5,0]},{"from":[5,0],"to":[0.6,2.8574]},{"from":[0.2,0],"to":[0.2,2.208],"arrow":"both"},{"from":[0.2,2.208],"to":[1.6,2.208],"dashed":true}],"circles":[{"at":[5,0],"r":0.95,"from":147,"to":180}],"points":[{"at":[1.6,2.208],"r":6}],"texts":[{"at":[0.05,1.024],"text":"h","anchor":"end","italic":true},{"at":[3.72,0.2],"text":"θ","italic":true},{"at":[1.76,2.328],"text":"car"},{"at":[2.5,-0.6],"text":"Front view","anchor":"middle"}]}
{{< /apfigure >}}

*Views of a race car moving around a track.*

1. Find the velocity function $\mathbf{v}(t)$ of the car. Show that $\mathbf{v}$ is tangent to the circular curve. This means that, without a force to keep the car on the curve, the car will shoot off of it.
2. Show that the speed of the car is $\omega R.$ Use this to show that $(2\pi R)/\lvert\mathbf{v}\rvert=(2\pi)/\omega.$
3. Find the acceleration $\mathbf{a}.$ Show that this vector points toward the center of the circle and that $\lvert\mathbf{a}\rvert=R\omega^2.$
4. The force required to produce this circular motion is called the *centripetal force*, and it is denoted $\mathbf{F}_{\text{cent}}.$ This force points toward the center of the circle (not toward the ground). Show that $\lvert\mathbf{F}_{\text{cent}}\rvert=(m\lvert\mathbf{v}\rvert^2)/R.$

As the car moves around the curve, three forces act on it: gravity, the force exerted by the road (this force is perpendicular to the road), and the friction force (see the following figure). Because describing the frictional force generated by the tires and the road is complex, we use a standard approximation for the frictional force. Assume that $\lvert\mathbf{f}\rvert=\mu\lvert\mathbf{N}\rvert$ for some positive constant $\mu.$ The constant $\mu$ is called the *coefficient of friction*.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A road surface sloping up to the right at an angle θ to a horizontal line, with a dot on it for the car. Three arrows leave the car: N at a right angle to the road, up and to the left; f along the road, down the slope; and mg straight down.","unit":50,"segments":[{"from":[0,0],"to":[4.6,0]},{"from":[0,0],"to":[4.0256,2.6143]},{"from":[2.1805,1.4161],"to":[1.1457,3.0095],"arrow":true},{"from":[2.1805,1.4161],"to":[0.9645,0.6263],"arrow":true},{"from":[2.1805,1.4161],"to":[2.1805,0.1661],"arrow":true}],"circles":[{"at":[0,0],"r":0.75,"from":0,"to":33}],"points":[{"at":[2.1805,1.4161],"r":6}],"texts":[{"at":[0.84,0.13],"text":"θ","italic":true},{"at":[1.0257,2.9095],"text":"\\mathbf{N}","anchor":"end"},{"at":[0.9145,0.8263],"text":"\\mathbf{f}","anchor":"end"},{"at":[2.3005,0.4661],"text":"\\mathit{m}\\mathbf{g}"},{"at":[2.3805,1.2961],"text":"car"}]}
{{< /apfigure >}}

*The car has three forces acting on it: gravity (denoted by $m\mathbf{g}$), the friction force $\mathbf{f},$ and the force exerted by the road $\mathbf{N}.$*

*Source note:* the source says that the force exerted by the road is perpendicular to the ground. On a banked curve it is perpendicular to the surface of the road, as the figure above and question 5 have it.

Let $v_{\text{max}}$ denote the maximum speed the car can attain through the curve without skidding. In other words, $v_{\text{max}}$ is the fastest speed at which the car can navigate the turn. When the car is traveling at this speed, the magnitude of the centripetal force is

$$\lvert\mathbf{F}_{\text{cent}}\rvert=\tfrac{mv_{\text{max}}^2}{R}.$$

The next three questions deal with developing a formula that relates the speed $v_{\text{max}}$ to the banking angle $\theta.$

5. Show that $\lvert\mathbf{N}\rvert\cos\theta=mg+\lvert\mathbf{f}\rvert\sin\theta.$ Conclude that $\lvert\mathbf{N}\rvert=(mg)/(\cos\theta-\mu\sin\theta).$
6. The centripetal force is the sum of the forces in the horizontal direction, since the centripetal force points toward the center of the circular curve. Show that

   $$\lvert\mathbf{F}_{\text{cent}}\rvert=\lvert\mathbf{N}\rvert\sin\theta+\lvert\mathbf{f}\rvert\cos\theta.$$

   Conclude that

   $$\lvert\mathbf{F}_{\text{cent}}\rvert=\tfrac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}mg.$$

7. Show that $v_{\text{max}}^2=((\sin\theta+\mu\cos\theta)/(\cos\theta-\mu\sin\theta))gR.$ Conclude that the maximum speed does not actually depend on the mass of the car.

Now that we have a formula relating the maximum speed of the car and the banking angle, we are in a position to answer questions like the one posed at the beginning of the project.

The Bristol Motor Speedway is a NASCAR short track in Bristol, Tennessee. The track has the approximate shape shown in the following figure. Each end of the track is approximately semicircular, so when cars make turns they are traveling along an approximately circular curve. If a car takes the inside track and speeds along the bottom of turn 1, the car travels along a semicircle of radius approximately 211 ft with a banking angle of $24^\circ.$ If the car decides to take the outside track and speeds along the top of turn 1, then the car travels along a semicircle with a banking angle of $28^\circ.$ (The track has variable angle banking.)

{{< apfigure kind="figure" >}}
{"ariaLabel":"A track between an inner and an outer edge. Each edge is made of two straight sides joined by a semicircle at each end. The radius of the inner semicircle is labeled 211 ft, and the distance between the two edges is labeled 40 ft.","unit":40,"circles":[{"at":[-3.2,0],"r":2.11,"from":90,"to":270},{"at":[3.2,0],"r":2.11,"from":-90,"to":90},{"at":[-3.2,0],"r":2.51,"from":90,"to":270},{"at":[3.2,0],"r":2.51,"from":-90,"to":90}],"segments":[{"from":[-3.2,2.11],"to":[3.2,2.11]},{"from":[-3.2,-2.11],"to":[3.2,-2.11]},{"from":[-3.2,2.51],"to":[3.2,2.51]},{"from":[-3.2,-2.51],"to":[3.2,-2.51]},{"from":[3.2,0],"to":[4.8164,1.3563],"arrow":true},{"from":[5.6973,-2.0955],"to":[5.1228,-1.6134],"arrow":true},{"from":[4.2418,-0.8742],"to":[4.8164,-1.3563],"arrow":true}],"points":[{"at":[3.2,0],"r":3}],"texts":[{"at":[3.35,0.95],"text":"211 ft","anchor":"end"},{"at":[5.7773,-2.2955],"text":"40 ft"}]}
{{< /apfigure >}}

*At the Bristol Motor Speedway, Bristol, Tennessee, the turns have an inner radius of about 211 ft and a width of 40 ft.*

The coefficient of friction for a normal tire in dry conditions is approximately 0.7. Therefore, we assume the coefficient for a NASCAR tire in dry conditions is approximately 0.98.

Before answering the following questions, note that it is easier to do computations in terms of feet and seconds, and then convert the answers to miles per hour as a final step.

8. In dry conditions, how fast can the car travel through the bottom of the turn without skidding?
9. In dry conditions, how fast can the car travel through the top of the turn without skidding?
10. In wet conditions, the coefficient of friction can become as low as 0.1. If this is the case, how fast can the car travel through the bottom of the turn without skidding?
11. Suppose the measured speed of a car going along the outside edge of the turn is 105 mph. Estimate the coefficient of friction for the car’s tires.

## Key concepts

- If $\mathbf{r}(t)$ represents the position of an object at time $t,$ then $\mathbf{r}'(t)$ represents the velocity and $\mathbf{r}''(t)$ represents the acceleration of the object at time $t.$ The magnitude of the velocity vector is speed.
- The acceleration vector always points toward the concave side of the curve defined by $\mathbf{r}(t).$ The tangential and normal components of acceleration $a_{\mathbf{T}}$ and $a_{\mathbf{N}}$ are the projections of the acceleration vector onto the unit tangent and unit normal vectors to the curve.
- Kepler’s three laws of planetary motion describe the motion of objects in orbit around the Sun. His third law can be modified to describe motion of objects in orbit around other celestial objects as well.
- Newton was able to use his law of universal gravitation in conjunction with his second law of motion and calculus to prove Kepler’s three laws.

## Key equations

| | |
| :--- | :--- |
| **Velocity** | $\mathbf{v}(t)=\mathbf{r}'(t)$ |
| **Acceleration** | $\mathbf{a}(t)=\mathbf{v}'(t)=\mathbf{r}''(t)$ |
| **Speed** | $v(t)=\lVert\mathbf{v}(t)\rVert=\lVert\mathbf{r}'(t)\rVert=\tfrac{ds}{dt}$ |
| **Tangential component of acceleration** | $a_{\mathbf{T}}=\mathbf{a}\cdot\mathbf{T}=\tfrac{\mathbf{v}\cdot\mathbf{a}}{\lVert\mathbf{v}\rVert}$ |
| **Normal component of acceleration** | $a_{\mathbf{N}}=\mathbf{a}\cdot\mathbf{N}=\tfrac{\lVert\mathbf{v}\times\mathbf{a}\rVert}{\lVert\mathbf{v}\rVert}=\sqrt{\lVert\mathbf{a}\rVert^2-a_{\mathbf{T}}^2}$ |

## Key terms

- **acceleration vector** — the second derivative of the position vector
- **Kepler’s laws of planetary motion** — three laws governing the motion of planets, asteroids, and comets in orbit around the Sun
- **normal component of acceleration** — the coefficient of the unit normal vector $\mathbf{N}$ when the acceleration vector is written as a linear combination of $\mathbf{T}$ and $\mathbf{N}$
- **projectile motion** — motion of an object with an initial velocity but no force acting on it other than gravity
- **tangential component of acceleration** — the coefficient of the unit tangent vector $\mathbf{T}$ when the acceleration vector is written as a linear combination of $\mathbf{T}$ and $\mathbf{N}$
- **velocity vector** — the derivative of the position vector

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Describe the velocity and acceleration vectors of a particle moving in space

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that opens to the right, symmetric about the x-axis. It crosses the x-axis at −2 and the y-axis a little less than 1 above and below the origin, and its two branches move apart to the right, reaching heights just under 6 and just above −6 at x = 25.","xMin":-2.5,"xMax":25,"yMin":-6,"yMax":6,"xUnit":17,"yUnit":22,"xGridStep":2.5,"yGridStep":2,"xTickStep":5,"yTickStep":2,"tickLabels":true,"parametric":[{"x":"3t^2-2","y":"2t-sin(t)","from":-3,"to":3}]}
{{< /apfigure >}}

{{< fillin
  question="Given $\mathbf{r}(t)=(3t^2-2)\mathbf{i}+(2t-\sin(t))\mathbf{j},$ find the velocity of a particle moving along this curve, which is graphed above. Enter the velocity $\mathbf{v}(t).$"
  answer="\langle 6t,2-\cos t\rangle"
  answerDisplay="$\mathbf{v}(t)=(6t)\mathbf{i}+(2-\cos(t))\mathbf{j}$"
  hint="Differentiate the position function one component at a time."
>}}

{{< fillin
  question="Given the position function $\mathbf{r}(t)=\langle 3\cos t,3\sin t,t^2\rangle,$ find the velocity, acceleration, and speed in terms of the parameter $t.$ Enter the velocity $\mathbf{v}(t).$"
  answer="\langle -3\sin t,3\cos t,2t\rangle"
  answerDisplay="$\mathbf{v}(t)=\langle -3\sin t,3\cos t,2t\rangle$"
  hint="Velocity is the first derivative of position. Watch the sign when you differentiate the cosine."
>}}

{{< fillin
  question="Given the position function $\mathbf{r}(t)=\langle 3\cos t,3\sin t,t^2\rangle,$ find the velocity, acceleration, and speed in terms of the parameter $t.$ Enter the acceleration $\mathbf{a}(t).$"
  answer="\langle -3\cos t,-3\sin t,2\rangle"
  answerDisplay="$\mathbf{a}(t)=\langle -3\cos t,-3\sin t,2\rangle$"
  hint="Differentiate the position function twice."
>}}

{{< fillin
  question="Given the position function $\mathbf{r}(t)=\langle 3\cos t,3\sin t,t^2\rangle,$ find the velocity, acceleration, and speed in terms of the parameter $t.$ Enter the speed as an expression in $t.$"
  answer="\sqrt{9+4t^{2}}"
  answerDisplay="$\text{speed}=\sqrt{9+4t^2}$"
  hint="Speed is the magnitude of the velocity. A trigonometric identity simplifies the sum of squares."
>}}

{{< fillin
  question="Find the velocity, acceleration, and speed of a particle with the position function $\mathbf{r}(t)=\langle e^t,e^{-t}\rangle.$ Enter the velocity $\mathbf{v}(t).$"
  answer="\langle e^{t},-e^{-t}\rangle"
  answerDisplay="$\mathbf{v}(t)=e^t\mathbf{i}-e^{-t}\mathbf{j}$"
  hint="Use the chain rule on the second component."
>}}

{{< fillin
  question="Find the velocity, acceleration, and speed of a particle with the position function $\mathbf{r}(t)=\langle e^t,e^{-t}\rangle.$ Enter the acceleration $\mathbf{a}(t).$"
  answer="\langle e^{t},e^{-t}\rangle"
  answerDisplay="$\mathbf{a}(t)=e^t\mathbf{i}+e^{-t}\mathbf{j}$"
  hint="Differentiate each component twice, using the chain rule each time on the second one."
>}}

{{< fillin
  question="Find the velocity, acceleration, and speed of a particle with the position function $\mathbf{r}(t)=\langle e^t,e^{-t}\rangle.$ Enter the speed as an expression in $t.$"
  answer="\sqrt{e^{2t}+e^{-2t}}"
  answerDisplay="$\text{speed}=\lVert\mathbf{v}(t)\rVert=\sqrt{e^{2t}+e^{-2t}}$"
  hint="Square each component of the velocity, add, and take the square root."
>}}

{{< fillin
  question="The position function of an object is given by $\mathbf{r}(t)=\langle t^2,5t,t^2-16t\rangle.$ At what time is the speed a minimum? Enter the value of $t.$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$t=4$"
  hint="The speed is smallest when its square is smallest, and the square is a quadratic function of $t.$"
>}}

Consider the motion of a point on the circumference of a rolling circle. As the circle rolls, it generates the cycloid $\mathbf{r}(t)=(\omega t-\sin(\omega t))\mathbf{i}+(1-\cos(\omega t))\mathbf{j},$ where $\omega$ is the angular velocity of the circle:

{{< apfigure kind="graph" >}}
{"ariaLabel":"A cycloid: a row of equal arches above the x-axis. Each arch is 2 units high, and neighboring arches meet in a cusp on the x-axis. The cusps are at 0, 2π, and 4π.","xMin":-2.5,"xMax":15,"yMin":-1,"yMax":4.6,"unit":30,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":2,"yTickStep":2,"parametric":[{"x":"t-sin(t)","y":"1-cos(t)","from":-2.4,"to":15}]}
{{< /apfigure >}}

*Source note:* the source’s graph shows arches 4 units high that meet the $x$-axis at $4\pi$ and $8\pi,$ which is the cycloid of a circle of radius 2. The graph here is drawn from the function given, whose circle has radius 1.

*To enter $\omega,$ type omega.*

{{< fillin
  question="The cycloid above is given by $\mathbf{r}(t)=(\omega t-\sin(\omega t))\mathbf{i}+(1-\cos(\omega t))\mathbf{j},$ where $\omega>0$ is constant. Find the equations for the velocity, acceleration, and speed of the particle at any time. Enter the velocity $\mathbf{v}(t).$"
  answer="\langle \omega-\omega\cos(\omega t),\omega\sin(\omega t)\rangle"
  answerDisplay="$\mathbf{v}(t)=(\omega-\omega\cos(\omega t))\mathbf{i}+(\omega\sin(\omega t))\mathbf{j}$"
  hint="Treat $\omega$ as a constant, and use the chain rule on the sine and the cosine."
>}}

{{< fillin
  question="The cycloid above is given by $\mathbf{r}(t)=(\omega t-\sin(\omega t))\mathbf{i}+(1-\cos(\omega t))\mathbf{j},$ where $\omega>0$ is constant. Find the equations for the velocity, acceleration, and speed of the particle at any time. Enter the acceleration $\mathbf{a}(t).$"
  answer="\langle \omega^{2}\sin(\omega t),\omega^{2}\cos(\omega t)\rangle"
  answerDisplay="$\mathbf{a}(t)=(\omega^2\sin(\omega t))\mathbf{i}+(\omega^2\cos(\omega t))\mathbf{j}$"
  hint="Differentiate the velocity. Each use of the chain rule brings out another factor."
>}}

{{< fillin
  question="The cycloid above is given by $\mathbf{r}(t)=(\omega t-\sin(\omega t))\mathbf{i}+(1-\cos(\omega t))\mathbf{j},$ where $\omega>0$ is constant. Find the equations for the velocity, acceleration, and speed of the particle at any time. Enter the speed as an expression in $\omega$ and $t.$"
  answer="\sqrt{2\omega^{2}(1-\cos(\omega t))}"
  accept="\omega\sqrt{2(1-\cos(\omega t))}"
  answerDisplay="$\text{speed}=\sqrt{2\omega^2(1-\cos(\omega t))}$"
  hint="Find the magnitude of the velocity, and look for a squared sine and a squared cosine that combine."
>}}

{{< fillin
  question="Given that $\mathbf{r}(t)=\langle e^{-5t}\sin t,e^{-5t}\cos t,4e^{-5t}\rangle$ is the position vector of a moving particle, find the velocity of the particle. Enter the velocity $\mathbf{v}(t).$"
  answer="\langle e^{-5t}(\cos t-5\sin t),-e^{-5t}(\sin t+5\cos t),-20e^{-5t}\rangle"
  answerDisplay="$\mathbf{v}(t)=\langle e^{-5t}(\cos t-5\sin t),-e^{-5t}(\sin t+5\cos t),-20e^{-5t}\rangle$"
  hint="The first two components are products, so use the product rule on each."
>}}

{{< fillin
  question="Given that $\mathbf{r}(t)=\langle e^{-5t}\sin t,e^{-5t}\cos t,4e^{-5t}\rangle$ is the position vector of a moving particle, find the acceleration of the particle. Enter the acceleration $\mathbf{a}(t).$"
  answer="\langle e^{-5t}(24\sin t-10\cos t),e^{-5t}(24\cos t+10\sin t),100e^{-5t}\rangle"
  answerDisplay="$\mathbf{a}(t)=\langle e^{-5t}(-\sin t-5\cos t)-5e^{-5t}(\cos t-5\sin t),$ $-e^{-5t}(\cos t-5\sin t)+5e^{-5t}(\sin t+5\cos t),$ $100e^{-5t}\rangle,$ which simplifies to $\langle e^{-5t}(24\sin t-10\cos t),e^{-5t}(24\cos t+10\sin t),100e^{-5t}\rangle$"
  hint="Find the velocity first, then use the product rule on its first two components."
>}}

A projectile is shot in the air from ground level with an initial velocity of 500 m/sec at an angle of $60^\circ$ with the horizontal. The graph is shown here:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The path of a projectile: a parabola opening down that starts at the origin, rises to a highest point a little above 9,500 at x just above 11,000, and returns to the x-axis just above 22,000.","xMin":0,"xMax":24000,"yMin":0,"yMax":10000,"xUnit":0.018,"yUnit":0.032,"xGridStep":2000,"yGridStep":1000,"xTickStep":4000,"yTickStep":1000,"grid":false,"tickLabels":true,"parametric":[{"x":"250t","y":"433.0127t-4.9t^2","from":0,"to":88.36994}]}
{{< /apfigure >}}

{{< fillin
  question="For the projectile above, shot from ground level at 500 m/sec and an angle of $60^\circ$ with the horizontal, at what time does the projectile reach maximum height? Use $g=9.8\text{ m/sec}^2.$ Enter the time in seconds, rounded to three decimal places."
  answer="44.185"
  answerForm="decimal"
  answerDisplay="$44.185$ sec"
  hint="At the maximum height, the vertical component of the velocity is zero."
>}}

{{< fillin
  question="For the projectile above, shot from ground level at 500 m/sec and an angle of $60^\circ$ with the horizontal, what is the total flight time of the projectile? Use $g=9.8\text{ m/sec}^2.$ Enter the time in seconds, rounded to two decimal places."
  answer="88.37"
  answerForm="decimal"
  answerDisplay="$88.37$ sec"
  hint="Set the vertical component of the position equal to zero and take the solution that is not the starting time."
>}}

{{< fillin
  question="A projectile is fired at a height of 1.5 m above the ground with an initial velocity of 100 m/sec and at an angle of $30^\circ$ above the horizontal. Determine the range of the projectile, that is, the horizontal distance it travels before it hits the ground. Use $g=9.8\text{ m/sec}^2.$ Enter the distance in meters. Use the unrounded time, and round to two decimal places."
  answer="886.29"
  answerForm="decimal"
  answerDisplay="The range is approximately $886.29$ m."
  hint="Include the starting height in the vertical component of the position, and solve for the time when that component is zero."
>}}

{{< fillin
  question="A projectile is fired from ground level at an angle of $8^\circ$ with the horizontal. The projectile is to have a range of 50 m. Find the minimum velocity necessary to achieve this range. Use $g=9.8\text{ m/sec}^2.$ Enter the speed in meters per second, rounded to two decimal places."
  answer="42.16"
  answerForm="decimal"
  answerDisplay="$42.16$ m/sec"
  hint="Put the range and the angle into the formula for the range of a projectile, and solve for $v_0.$"
>}}

{{< fillin
  question="The acceleration of an object is given by $\mathbf{a}(t)=t\mathbf{j}+t\mathbf{k}.$ The velocity at $t=1$ sec is $\mathbf{v}(1)=5\mathbf{j}$ and the position of the object at $t=1$ sec is $\mathbf{r}(1)=0\mathbf{i}+0\mathbf{j}+0\mathbf{k}.$ Find the object’s position at any time. Enter $\mathbf{r}(t)$ as a vector."
  answer="\langle 0,\frac{1}{6}t^{3}+\frac{9}{2}t-\frac{14}{3},\frac{t^{3}}{6}-\frac{1}{2}t+\frac{1}{3}\rangle"
  answerDisplay="$\mathbf{r}(t)=0\mathbf{i}+\left(\tfrac{1}{6}t^3+4.5t-\tfrac{14}{3}\right)\mathbf{j}+\left(\tfrac{t^3}{6}-\tfrac{1}{2}t+\tfrac{1}{3}\right)\mathbf{k}$"
  hint="Integrate twice. After each integration, use the value given at $t=1$ to find the constant vector."
>}}

*To enter $v_0,$ type v_0.*

{{< fillin
  question="The force on a particle is given by $\mathbf{f}(t)=(\cos t)\mathbf{i}+(\sin t)\mathbf{j}.$ The particle is located at point $(c,0)$ at $t=0.$ The initial velocity of the particle is given by $\mathbf{v}(0)=v_0\mathbf{j}.$ Find the path of the particle of mass $m.$ (Recall, $\mathbf{F}=m\mathbf{a}.$) Enter $\mathbf{r}(t)$ in terms of $m,$ $c,$ $v_0,$ and $t.$"
  answer="\langle -\frac{1}{m}\cos t+c+\frac{1}{m},-\frac{\sin t}{m}+(v_{0}+\frac{1}{m})t\rangle"
  answerDisplay="$\mathbf{r}(t)=\left(\tfrac{-1}{m}\cos t+c+\tfrac{1}{m}\right)\mathbf{i}+\left(\tfrac{-\sin t}{m}+\left(v_0+\tfrac{1}{m}\right)t\right)\mathbf{j}$"
  hint="Divide the force by the mass to get the acceleration, then integrate twice, finding a constant vector each time from the values at $t=0.$"
>}}

### Explain the tangential and normal components of acceleration

*To enter $\omega,$ type omega.*

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=a\cos(\omega t)\mathbf{i}+a\sin(\omega t)\mathbf{j}$ at $t=0,$ where $a$ and $\omega$ are positive constants. Enter the tangential component $a_{\mathbf{T}}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$a_{\mathbf{T}}=0$"
  hint="Evaluate the velocity and the acceleration at $t=0$ before you take their dot product."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=a\cos(\omega t)\mathbf{i}+a\sin(\omega t)\mathbf{j}$ at $t=0,$ where $a$ and $\omega$ are positive constants. Enter the normal component $a_{\mathbf{N}}$ in terms of $a$ and $\omega.$"
  answer="a\omega^{2}"
  accept="\sqrt{a^{2}\omega^{4}}"
  answerDisplay="$a_{\mathbf{N}}=a\omega^2$"
  hint="Use the formula for $a_{\mathbf{N}}$ that needs only $\lVert\mathbf{a}\rVert$ and $a_{\mathbf{T}}.$"
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\langle e^t\cos t,e^t\sin t,e^t\rangle.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="\sqrt{3}e^{t}"
  answerDisplay="$a_{\mathbf{T}}=\sqrt{3}e^t$"
  hint="Factor $e^t$ out of the velocity and the acceleration before you calculate the dot product and the magnitude."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\langle e^t\cos t,e^t\sin t,e^t\rangle.$ Enter the normal component $a_{\mathbf{N}}.$"
  answer="\sqrt{2}e^{t}"
  answerDisplay="$a_{\mathbf{N}}=\sqrt{2}e^t$"
  hint="Find $\lVert\mathbf{a}\rVert^2$ and subtract the square of the tangential component."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\left\langle 2t,t^2,\tfrac{t^3}{3}\right\rangle.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="2t"
  answerDisplay="$a_{\mathbf{T}}=2t$"
  hint="The expression under the radical in $\lVert\mathbf{v}\rVert$ is a perfect square."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\left\langle 2t,t^2,\tfrac{t^3}{3}\right\rangle.$ Enter the normal component $a_{\mathbf{N}}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$a_{\mathbf{N}}=2$"
  hint="Subtract the square of the tangential component from $\lVert\mathbf{a}\rVert^2,$ and simplify before you take the square root."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\langle 6t,3t^2,2t^3\rangle.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="\frac{6t+12t^{3}}{\sqrt{1+t^{4}+t^{2}}}"
  answerDisplay="$a_{\mathbf{T}}=\tfrac{6t+12t^3}{\sqrt{1+t^4+t^2}}$"
  hint="Find $\mathbf{v}$ and $\mathbf{a},$ and divide their dot product by the speed."
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=\langle 6t,3t^2,2t^3\rangle.$ Enter the normal component $a_{\mathbf{N}}.$"
  answer="6\sqrt{\frac{1+4t^{2}+t^{4}}{1+t^{2}+t^{4}}}"
  answerDisplay="$a_{\mathbf{N}}=6\sqrt{\tfrac{1+4t^2+t^4}{1+t^2+t^4}}$"
  hint="The formula with the cross product $\mathbf{v}\times\mathbf{a}$ is shorter here than the one with $a_{\mathbf{T}}.$"
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=3\cos(2\pi t)\mathbf{i}+3\sin(2\pi t)\mathbf{j}.$ Enter the tangential component $a_{\mathbf{T}}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$a_{\mathbf{T}}=0$"
  hint="Calculate $\mathbf{v}\cdot\mathbf{a}$ for a general $t.$"
>}}

{{< fillin
  question="Find the tangential and normal components of acceleration for $\mathbf{r}(t)=3\cos(2\pi t)\mathbf{i}+3\sin(2\pi t)\mathbf{j}.$ Enter the normal component $a_{\mathbf{N}}.$ Enter the exact value."
  answer="12\pi^{2}"
  answerForm="single-term"
  answerDisplay="$a_{\mathbf{N}}=12\pi^2$"
  hint="Use the chain rule twice to find the acceleration, and then find its magnitude."
>}}

{{< fillin
  question="Suppose that the position function for an object in three dimensions is given by the equation $\mathbf{r}(t)=t\cos(t)\mathbf{i}+t\sin(t)\mathbf{j}+3t\mathbf{k}.$ Find the tangential and normal components of acceleration when $t=1.5.$ Enter the tangential component $a_{\mathbf{T}}.$ Round to two decimal places."
  answer="0.43"
  answerForm="decimal"
  answerDisplay="$a_{\mathbf{T}}=0.43$"
  hint="Find $\mathbf{v}\cdot\mathbf{a}$ and $\lVert\mathbf{v}\rVert$ as functions of $t,$ simplify them, and then use $t=1.5$ with the calculator in radian mode."
>}}

{{< fillin
  question="Suppose that the position function for an object in three dimensions is given by the equation $\mathbf{r}(t)=t\cos(t)\mathbf{i}+t\sin(t)\mathbf{j}+3t\mathbf{k}.$ Find the tangential and normal components of acceleration when $t=1.5.$ Enter the normal component $a_{\mathbf{N}}.$ Round to two decimal places."
  answer="2.46"
  answerForm="decimal"
  answerDisplay="$a_{\mathbf{N}}=2.46$"
  hint="Use the unrounded value of the tangential component in $\sqrt{\lVert\mathbf{a}\rVert^2-a_{\mathbf{T}}^2}.$"
>}}

### State Kepler’s laws of planetary motion

{{< multiplechoice
  question="According to Kepler’s second law, where in its orbit does a planet move fastest?"
  answer="at the point nearest the Sun"
  hint="In equal times, the line from the Sun to the planet sweeps out equal areas. Compare how far the planet travels along its orbit in equal times when that line is short and when it is long."
>}}
at the point farthest from the Sun
at the two points halfway between the nearest and the farthest
at the point nearest the Sun
at every point equally
{{< /multiplechoice >}}

{{< fillin
  question="An asteroid orbits the Sun at an average distance of 2.5 A.U. Use Kepler’s third law to find the period of the asteroid. Enter the period in Earth years, rounded to two decimal places."
  answer="3.95"
  answerForm="decimal"
  answerDisplay="$3.95$ Earth years"
  hint="Use the form of the law that has the period in Earth years and the distance in astronomical units."
>}}

{{< fillin
  question="Using Kepler’s laws, it can be shown that $v_0=\sqrt{\tfrac{2GM}{r_0}}$ is the minimum speed needed so that an object will escape from the pull of a central force resulting from mass $M.$ Use this result to find the minimum speed for a space capsule to escape from the gravitational pull of Earth if the capsule is at an altitude of 300 km above Earth’s surface. Use $G=6.67\times10^{-11}\text{ m}^3/\text{kg}\cdot\text{sec}^2$ and $5.97\times10^{24}$ kg for the mass of Earth; Earth’s radius is about 6,370 km. Enter the speed in kilometers per second, rounded to two decimal places."
  answer="10.93"
  answerForm="decimal"
  answerDisplay="$10.93$ km/sec"
  hint="The distance $r_0$ is measured from the center of Earth. Put it in meters to agree with the units of $G.$"
>}}

*Source note:* the source prints a speed 0.01 km/sec away from the one its own values of $G$ and Earth’s mass give, and it does not say which values it used. The question states the values, and its answer follows from them.

---

<small>This section is adapted from [Calculus Volume 3, Section 3.4: Motion in Space](https://openstax.org/books/calculus-volume-3/pages/3-4-motion-in-space) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Every source figure is redrawn as a line drawing in one color. The cars, the road, the cannon, the cliff, the ball, the grass, the Sun, and Earth are replaced by dots, lines, circles, and word labels. In the figure of the parabola, a dot marks the point where the velocity vector starts. The units in the solution of the first checkpoint are given with each of its answers. In the figure of the car’s trajectory, the vector $\mathbf{R}$ is drawn as long as the radius of curvature of the curve. In the figure of the projectile, the vertical components of the velocity are drawn to scale, and in the figure of the cannonball the path leaves the edge of the cliff at the stated angle. In the figures of the two orbits, the Sun is drawn exactly at a focus, and in the first of them the three shaded sectors, measured from the Sun’s center, are drawn with equal areas. The two views of the race car are set as two figures, and the track is drawn to the scale of its radius and width, with a dot at the center of one turn, a radius drawn from it, and a second arrow added to mark the width. The photographs of Halley’s Comet and of the Bristol Motor Speedway are left out, with the part labels and the credit in the caption of the second. Cross-references to numbered figures and equations are reworded to point to them in place. In the example on the cannonball, the source’s statement of the maximum height does not agree with its own calculation and is corrected, and the angles in its position equation and in the last display on the range carry their degree signs. In the discussion of the range, the range is written as a number rather than a vector, and the unit vector at the end of the last display is corrected. In the example on the Moon, the source calls the semimajor axis the major axis twice; both are corrected. In the example on components of acceleration, the source’s formula at the start of the calculation of $a_{\mathbf{N}}$ prints the subscript of $a_{\mathbf{T}}$ as a factor; it is corrected. The wording of two sentences, on the force resulting from gravity and on the force that acts on a rider, is corrected. The force vectors in the discussion of projectile motion and the position function in the project are set in bold as vectors, the integrand of the position integral is set in parentheses, and the subscripts of the period and the distance in Kepler’s third law are written alike. In the project, the radius in the second question is written $R$ as in the rest of the project, misplaced absolute value bars are corrected, the force exerted by the road is said to be perpendicular to the road rather than to the ground, and the maximum speed in the seventh question is set in italic type as a number. Numbers of four or more digits are written with a thousands separator, except inside polynomials. Each checkpoint is an interactive component, a checkpoint with several parts being one component for each quantity asked; the sentences that say how to type a vector, $\omega,$ and $v_0$ are added. The checkpoint on the archer states the value of $g$ and a rounding instruction, and the checkpoint on Titan asks for its distance in meters, in scientific notation. Selected end-of-section exercises are adapted into interactive practice: the instruction of each set is carried in the questions; velocity, acceleration, and speed are asked one at a time, as are the tangential and normal components of acceleration; the unit and the rounding are named in each question that has them, and the value of $g$ in each question on a projectile; the acceleration in the exercise on the exponential path is graded in simplified form; the constants in the exercises on the cycloid and on circular motion are said to be positive; the exercise on the projectile fired above the ground says what its range means; and the units printed with the last pair of components, which the exercise does not give, are left out. The three-dimensional computer graphs beside two of the exercises are left out, with the words that point to them. The source’s graph of the cycloid does not agree with its function and is redrawn from the function. The exercise on the escape of a space capsule states the values of its constants, and its answer is corrected to agree with them. The questions on a planet’s speed in its orbit and on the period of an asteroid are written for this page. In the figure of the car’s path, the components of the acceleration are labeled $a_{\mathbf{T}}$ and $a_{\mathbf{N}},$ as in the text, where the source’s art has $\mathbf{a}_t$ and $\mathbf{a}_r,$ and the velocities in the figure of the projectile are set in lowercase, as in the text. The square of the Moon’s period is rounded, not cut short, with a note in place. The curve $C$ is named in the statement on the plane of the acceleration vector, the exercise on the space capsule calls the craft by one name and drops an angle that it does not define, and three small slips of wording, punctuation, and capitalization are corrected.</small>
