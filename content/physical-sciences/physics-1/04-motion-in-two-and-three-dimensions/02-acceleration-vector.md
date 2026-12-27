---
title: Acceleration Vector
description: >-
  The acceleration vector as the derivative of the velocity function, and
  motion with constant acceleration in two and three dimensions, solved one
  axis at a time — adapted from OpenStax University Physics Volume 1,
  Section 4.2.
source_section: "4.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the acceleration vector given the velocity function in unit vector notation.
- Describe the motion of a particle with a constant acceleration in three dimensions.
- Use the one-dimensional motion equations along perpendicular axes to solve a problem in two or three dimensions with a constant acceleration.
- Express the acceleration in unit vector notation.
{{< /callout >}}

## Instantaneous Acceleration

In addition to obtaining the displacement and velocity vectors of an object in motion, we often want to know its **acceleration vector** at any point in time along its trajectory. This acceleration vector is the instantaneous acceleration and it can be obtained from the derivative with respect to time of the velocity function, as we have seen in a previous chapter ([Section 3.3 Average and Instantaneous Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/03-average-and-instantaneous-acceleration/)). The only difference in two or three dimensions is that these are now vector quantities. Taking the derivative with respect to time of $\vec{\mathbf{v}}(t)$, we find

{{< equationbox >}}
$$\vec{\mathbf{a}}(t) = \lim_{\Delta t \to 0} \frac{\vec{\mathbf{v}}(t + \Delta t) - \vec{\mathbf{v}}(t)}{\Delta t} = \frac{d\vec{\mathbf{v}}(t)}{dt}$$
{{< /equationbox >}}

The acceleration in terms of components is

{{< equationbox >}}
$$\begin{aligned} \vec{\mathbf{a}}(t) &= \frac{dv_x(t)}{dt}\hat{\mathbf{i}} + \frac{dv_y(t)}{dt}\hat{\mathbf{j}} + \frac{dv_z(t)}{dt}\hat{\mathbf{k}} \\[6pt] &= a_x(t)\hat{\mathbf{i}} + a_y(t)\hat{\mathbf{j}} + a_z(t)\hat{\mathbf{k}} \end{aligned}$$
{{< /equationbox >}}

Also, since the velocity is the derivative of the position function, we can write the acceleration in terms of the second derivative of the position function:

{{< equationbox >}}
$$\vec{\mathbf{a}}(t) = \frac{d^2x(t)}{dt^2}\hat{\mathbf{i}} + \frac{d^2y(t)}{dt^2}\hat{\mathbf{j}} + \frac{d^2z(t)}{dt^2}\hat{\mathbf{k}}$$
{{< /equationbox >}}

**Example.** *Finding an Acceleration Vector.* A particle has a velocity of $\vec{\mathbf{v}}(t) = 5.0t\hat{\mathbf{i}} + t^2\hat{\mathbf{j}} - 2.0t^3\hat{\mathbf{k}}\ \text{m/s}$. (a) What is the acceleration function? (b) What is the acceleration vector at $t$ = 2.0 s? Find its magnitude and direction.

**Solution.** (a) We take the first derivative with respect to time of the velocity function to find the acceleration. The derivative is taken component by component:

$$\vec{\mathbf{a}}(t) = 5.0\hat{\mathbf{i}} + 2.0t\hat{\mathbf{j}} - 6.0t^2\hat{\mathbf{k}}\ \text{m/s}^2$$

(b) Evaluating $\vec{\mathbf{a}}(2.0\ \text{s}) = 5.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}} - 24.0\hat{\mathbf{k}}\ \text{m/s}^2$ gives us the direction in unit vector notation. The magnitude of the acceleration is

$$\begin{aligned} |\vec{\mathbf{a}}(2.0\ \text{s})| &= \sqrt{5.0^2 + 4.0^2 + (-24.0)^2} \\ &= 24.8\ \text{m/s}^2 \end{aligned}$$

**Significance.** In this example we find that acceleration has a time dependence and is changing throughout the motion. Let’s consider a different velocity function for the particle.

**Example.** *Finding a Particle Acceleration.* A particle has a position function $\vec{\mathbf{r}}(t) = (10t - t^2)\hat{\mathbf{i}} + 5t\hat{\mathbf{j}} + 5t\hat{\mathbf{k}}\ \text{m}$. (a) What is the velocity? (b) What is the acceleration? (c) Describe the motion from $t$ = 0 s.

**Strategy.** We can gain some insight into the problem by looking at the position function. It is linear in $y$ and $z$, so we know the acceleration in these directions is zero when we take the second derivative. Also, note that the position in the $x$ direction is zero for $t$ = 0 s and $t$ = 10 s.

**Solution.** (a) Taking the derivative with respect to time of the position function, we find

$$\vec{\mathbf{v}}(t) = (10 - 2t)\hat{\mathbf{i}} + 5\hat{\mathbf{j}} + 5\hat{\mathbf{k}}\ \text{m/s}$$

The velocity function is linear in time in the $x$ direction and is constant in the $y$ and $z$ directions.

(b) Taking the derivative of the velocity function, we find

$$\vec{\mathbf{a}}(t) = -2\hat{\mathbf{i}}\ \text{m/s}^2$$

The acceleration vector is a constant in the negative $x$-direction.

(c) The trajectory of the particle can be seen in the figure below. Let’s look in the $y$ and $z$ directions first. The particle’s position increases steadily as a function of time with a constant velocity in these directions. In the $x$ direction, however, the particle follows a path in positive $x$ until $t$ = 5 s, when it reverses direction. We know this from looking at the velocity function, which becomes zero at this time and negative thereafter. We also know this because the acceleration is negative and constant—meaning, the particle is accelerating in the opposite direction. The particle’s position reaches 25 m, where it then reverses direction and begins to move in the negative $x$ direction. The position reaches zero at $t$ = 10 s.

{{< mediafigure src="physics-1/CNX_UPhysics_04_02_Trajectory" kind="diagram" eager="true" alt="A three-dimensional coordinate system with its x-, y-, and z-axes in meters, the positive part of each marked every 10 from 10 to 50. Eleven red stars start at the origin and climb away from it as y and z both increase; the last, above y = 50 m, is labeled t = 10 s. Below them, ten blue dots in the xy-plane curve out toward positive x and then bend back to the y-axis at 50 m. Four dashed vertical lines each join a star to the blue dot below it." longdesc="The z-axis is vertical, the y-axis runs to the right and slightly down, and the x-axis runs down and to the left, toward the viewer. Each axis also continues past the origin in its negative direction, with tick marks that carry no numbers. On the page, the red stars rise slowly near the origin and more steeply farther out. Counting the star at the origin as the first, dashed lines run down from the third, sixth, ninth, and eleventh stars to blue dots. The label t = 6 s is printed just below the seventh star, to the right of the sixth, and the label t = 10 s beside the eleventh. The blue dots leave the region of the origin, reach their farthest distance from the y-axis about halfway along, and come back to the y-axis under the last star." >}}
The particle starts at point $(x, y, z) = (0, 0, 0)$ with position vector $\vec{\mathbf{r}} = 0$ as shown with red stars. The projection of the trajectory onto the $xy$-plane is shown with blue dots. The values of $y$ and $z$ increase linearly as a function of time, whereas $x$ has a turning point at $t$ = 5 s and 25 m, when it reverses direction. At this point, the $x$ component of the velocity becomes negative. At $t$ = 10 s, the particle is back to 0 m in the $x$ direction.
{{< /mediafigure >}}

*Source note:* the paragraph above the figure says in the source that the particle “begins to accelerate” in the negative $x$ direction at 25 m; its acceleration is in that direction from the start, and what begins there is its motion in that direction.

**Significance.** By graphing the trajectory of the particle, we can better understand its motion, given by the numerical results of the kinematic equations.

{{< selfcheck question="Suppose the acceleration function has the form $\vec{\mathbf{a}}(t) = a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}}$ m/s², where $a$, $b$, and $c$ are constants. What can be said about the functional form of the velocity function?" hint="Use the relation between the acceleration function and the velocity function in the first boxed equation above." >}}
The acceleration vector is constant and doesn’t change with time. If $a$, $b$, and $c$ are not zero, then the velocity function must be linear in time. We have

$$\begin{aligned} \vec{\mathbf{v}}(t) &= \int \vec{\mathbf{a}}\,dt = \int (a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}})\,dt \\[6pt] &= (a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}})t\ \text{m/s} \end{aligned}$$

since taking the derivative of the velocity function produces $\vec{\mathbf{a}}(t)$. If any of the components of the acceleration are zero, then that component of the velocity would be a constant.

*Source note:* the integral above leaves out its constant, the velocity $\vec{\mathbf{v}}_0$ at $t = 0$. With it, $\vec{\mathbf{v}}(t) = \vec{\mathbf{v}}_0 + (a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}})t$, and a component whose acceleration is zero keeps its value in $\vec{\mathbf{v}}_0$.
===CHECKS===
the acceleration vector is constant and doesn’t change with time
the velocity function must be linear in time
if any of the components of the acceleration are zero, then that component of the velocity would be a constant
{{< /selfcheck >}}

## Constant Acceleration

Multidimensional motion with constant acceleration can be treated the same way as shown in the previous chapter for one-dimensional motion ([Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/)). Earlier we showed that three-dimensional motion is equivalent to three one-dimensional motions, each along an axis perpendicular to the others ([Section 4.1 Displacement and Velocity Vectors](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/01-displacement-and-velocity-vectors/)). To develop the relevant equations in each direction, let’s consider the two-dimensional problem of a particle moving in the $xy$-plane with constant acceleration, ignoring the $z$-component for the moment. The acceleration vector is

$$\vec{\mathbf{a}} = a_x\hat{\mathbf{i}} + a_y\hat{\mathbf{j}}$$

Each component of the motion has a separate set of equations similar to those of the previous chapter on one-dimensional motion, from $x = x_0 + \overline{v}t$ to $v^2 = v_0^2 + 2a(x - x_0)$ in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/). We show only the equations for position and velocity in the $x$- and $y$-directions. A similar set of kinematic equations could be written for motion in the $z$-direction:

$$\begin{aligned} x(t) &= x_0 + (v_x)_\text{avg}t \\[6pt] \vec{\mathbf{a}}_\text{avg} &= \frac{\vec{\mathbf{v}}(t_2) - \vec{\mathbf{v}}(t_1)}{t_2 - t_1} \\[6pt] v_x(t) &= v_{0x} + a_xt \\[6pt] x(t) &= x_0 + v_{0x}t + \frac{1}{2}a_xt^2 \\[6pt] v_x^2(t) &= v_{0x}^2 + 2a_x(x - x_0) \\[6pt] y(t) &= y_0 + (v_y)_\text{avg}t \\[6pt] v_y(t) &= v_{0y} + a_yt \\[6pt] y(t) &= y_0 + v_{0y}t + \frac{1}{2}a_yt^2 \\[6pt] v_y^2(t) &= v_{0y}^2 + 2a_y(y - y_0) \end{aligned}$$

Here the subscript 0 denotes the initial position or velocity. The equations for $x$, $v_x$, $y$, and $v_y$ above can be substituted into the component forms of $\vec{\mathbf{r}}(t)$ and $\vec{\mathbf{v}}(t)$ in [Section 4.1 Displacement and Velocity Vectors](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/01-displacement-and-velocity-vectors/) without the $z$-component to obtain the position vector and velocity vector as a function of time in two dimensions:

$$\begin{aligned} \vec{\mathbf{r}}(t) &= x(t)\hat{\mathbf{i}} + y(t)\hat{\mathbf{j}}\quad\text{and} \\ \vec{\mathbf{v}}(t) &= v_x(t)\hat{\mathbf{i}} + v_y(t)\hat{\mathbf{j}} \end{aligned}$$

The following example illustrates a practical use of the kinematic equations in two dimensions.

**Example.** *A Skier.* The figure below shows a skier moving with an acceleration of 2.1 m/s² down a slope of 15° at $t = 0$. With the origin of the coordinate system at the front of the lodge, her initial position and velocity are

$$\vec{\mathbf{r}}(0) = (75.0\hat{\mathbf{i}} - 20.0\hat{\mathbf{j}})\ \text{m}$$

and

$$\vec{\mathbf{v}}(0) = (4.1\hat{\mathbf{i}} - 1.1\hat{\mathbf{j}})\ \text{m/s}$$

(a) What are the $x$- and $y$-components of the skier’s position and velocity as functions of time? (b) What are her position and velocity at $t$ = 10.0 s?

{{< mediafigure src="physics-1/CNX_UPhysics_04_02_Skier" kind="diagram" alt="A skier goes down a straight slope that falls to the right from the foot of a ski lodge. The origin of the coordinate system is at the foot of the lodge’s wall, with the y-axis pointing straight up and the x-axis pointing horizontally to the right. The angle between the x-axis and the slope below it is labeled 15°. Above the skier, a purple arrow parallel to the slope points down and to the right and is labeled a = 2.1 m/s²." >}}
A skier has an acceleration of 2.1 m/s² down a slope of 15°. The origin of the coordinate system is at the ski lodge.
{{< /mediafigure >}}

**Strategy.** Since we are evaluating the components of the motion equations in the $x$ and $y$ directions, we need to find the components of the acceleration and put them into the kinematic equations. The components of the acceleration are found by referring to the coordinate system in the figure above. Then, by inserting the components of the initial position and velocity into the motion equations, we can solve for her position and velocity at a later time $t$.

**Solution.** (a) The origin of the coordinate system is at the top of the hill with $y$-axis vertically upward and the $x$-axis horizontal. By looking at the trajectory of the skier, the $x$-component of the acceleration is positive and the $y$-component is negative. Since the angle is 15° down the slope, we find

$$\begin{aligned} a_x &= (2.1\ \text{m/s}^2)\cos(15^\circ) = 2.0\ \text{m/s}^2 \\ a_y &= (-2.1\ \text{m/s}^2)\sin 15^\circ = -0.54\ \text{m/s}^2 \end{aligned}$$

Inserting the initial position and velocity into the equations for $v_x(t)$ and for $x(t)$ in terms of $v_{0x}$ and $a_x$, we have for $x$

$$\begin{aligned} x(t) &= 75.0\ \text{m} + (4.1\ \text{m/s})t \\ &\quad + \frac{1}{2}(2.0\ \text{m/s}^2)t^2 \\[6pt] v_x(t) &= 4.1\ \text{m/s} + (2.0\ \text{m/s}^2)t \end{aligned}$$

For $y$, we have

$$\begin{aligned} y(t) &= -20.0\ \text{m} + (-1.1\ \text{m/s})t \\ &\quad + \frac{1}{2}(-0.54\ \text{m/s}^2)t^2 \\[6pt] v_y(t) &= -1.1\ \text{m/s} + (-0.54\ \text{m/s}^2)t \end{aligned}$$

(b) Now that we have the equations of motion for $x$ and $y$ as functions of time, we can evaluate them at $t$ = 10.0 s:

$$\begin{aligned} x(10.0\ \text{s}) &= 75.0\ \text{m} + (4.1\ \text{m/s})(10.0\ \text{s}) \\ &\quad + \frac{1}{2}(2.028\ \text{m/s}^2)(10.0\ \text{s})^2 \\ &= 217.4\ \text{m} \\[6pt] v_x(10.0\ \text{s}) &= 4.1\ \text{m/s} \\ &\quad + (2.028\ \text{m/s}^2)(10.0\ \text{s}) \\ &= 24.4\ \text{m/s} \\[6pt] y(10.0\ \text{s}) &= -20.0\ \text{m} \\ &\quad + (-1.1\ \text{m/s})(10.0\ \text{s}) \\ &\quad + \frac{1}{2}(-0.5435\ \text{m/s}^2)(10.0\ \text{s})^2 \\ &= -58.2\ \text{m} \\[6pt] v_y(10.0\ \text{s}) &= -1.1\ \text{m/s} \\ &\quad + (-0.5435\ \text{m/s}^2)(10.0\ \text{s}) \\ &= -6.5\ \text{m/s} \end{aligned}$$

The position and velocity at $t$ = 10.0 s are, finally,

$$\begin{aligned} \vec{\mathbf{r}}(10.0\ \text{s}) &= (217.4\hat{\mathbf{i}} - 58.2\hat{\mathbf{j}})\ \text{m} \\ \vec{\mathbf{v}}(10.0\ \text{s}) &= (24.4\hat{\mathbf{i}} - 6.5\hat{\mathbf{j}})\ \text{m/s} \end{aligned}$$

The magnitude of the velocity of the skier at 10.0 s is 25 m/s, which is 56 mi/h.

*Source note:* the source works part (b) with the components of the acceleration rounded to 2.0 m/s² and −0.54 m/s², and prints 216.0 m, 24.1 m/s, and −58.0 m for the first three results. Here the components are carried with more digits and only the results are rounded. The source also prints the 4.1 m/s of the first line with the unit m/s², and gives the final speed as 60 mi/h; 25 m/s is 56 mi/h.

**Significance.** It is useful to know that, given the initial conditions of position, velocity, and acceleration of an object, we can find the position, velocity, and acceleration at any later time.

*Source note:* this holds where the acceleration is constant, or is known as a function of time.

With the three boxed equations for the acceleration above, we have completed the set of expressions for the position, velocity, and acceleration of an object moving in two or three dimensions. If the trajectories of the objects look something like the “Red Arrows” in the [opening picture for the chapter](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/), then the expressions for the position, velocity, and acceleration can be quite complicated. In the sections to follow we examine two special cases of motion in two and three dimensions by looking at projectile motion ([Section 4.3 Projectile Motion](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion/)) and circular motion ([Section 4.4 Uniform and Nonuniform Circular Motion](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/04-uniform-and-nonuniform-circular-motion/)).

{{< callout type="info" >}}
**Interactive**

At this [University of Colorado Boulder website](https://openstax.org/l/21phetmotladyb), you can explore the position, velocity, and acceleration of a ladybug with an interactive simulation that allows you to change these parameters.
{{< /callout >}}

## Summary

- In two and three dimensions, the acceleration vector can have an arbitrary direction and does not necessarily point along a given component of the velocity.
- The instantaneous acceleration is produced by a change in velocity taken over a very short (infinitesimal) time period. Instantaneous acceleration is a vector in two or three dimensions. It is found by taking the derivative of the velocity function with respect to time.
- In three dimensions, acceleration $\vec{\mathbf{a}}(t)$ can be written as a vector sum of the one-dimensional accelerations $a_x(t)$, $a_y(t)$, and $a_z(t)$ along the $x$-, $y$-, and $z$-axes.
- The kinematic equations for constant acceleration can be written as the vector sum of the constant acceleration equations in the $x$, $y$, and $z$ directions.

*Source note:* two points of this Summary are loose. In the third, $a_x(t)$, $a_y(t)$, and $a_z(t)$ are the components of the acceleration, and each is multiplied by its unit vector before they are added. The fourth is true of the equations for position and velocity, but not of the equation that holds the squares of the velocity components.

## Key terms

- **acceleration vector** — instantaneous acceleration found by taking the derivative of the velocity function with respect to time in unit vector notation.

## Practice

### Calculate the acceleration vector given the velocity function in unit vector notation

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the velocity as a function of time? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$, with $t$ in seconds."
  answer="\langle 6.0t,-21t^{2},10t^{-3}\rangle"
  answerDisplay="$(6.0t\hat{\mathbf{i}} - 21t^2\hat{\mathbf{j}} + 10t^{-3}\hat{\mathbf{k}})\ \text{m/s}$"
  hint="Take the derivative with respect to time component by component, as in the first example of this section."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the acceleration as a function of time? Enter the acceleration $\vec{\mathbf{a}}(t)$ as a vector, in m/s², with its components as expressions in $t$, with $t$ in seconds."
  answer="\langle 6.0,-42t,-30t^{-4}\rangle"
  answerDisplay="$(6.0\hat{\mathbf{i}} - 42t\hat{\mathbf{j}} - 30t^{-4}\hat{\mathbf{k}})\ \text{m/s}^2$"
  hint="Use the boxed equation that gives the acceleration in terms of the position function."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $x$-component of the velocity in m/s."
  answer="12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$12\ \text{m/s}$"
  hint="Find the velocity as a function of time first, then evaluate the component asked for at the given time."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $y$-component of the velocity in m/s."
  answer="-84"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-84\ \text{m/s}$"
  hint="Find the velocity as a function of time first, then evaluate the component asked for at the given time."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $z$-component of the velocity in m/s."
  answer="1.3"
  accept="1.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.3\ \text{m/s}$"
  hint="Find the velocity as a function of time first, then evaluate the component asked for at the given time."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is its speed at $t$ = 1.0 s and $t$ = 3.0 s? Enter the speed at $t$ = 1.0 s in m/s."
  answer="24"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$24\ \text{m/s}$"
  hint="The speed is the magnitude of the velocity vector at that time."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is its speed at $t$ = 1.0 s and $t$ = 3.0 s? Enter the speed at $t$ = 3.0 s in m/s."
  answer="190"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$190\ \text{m/s}$"
  hint="The speed is the magnitude of the velocity vector at that time."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $x$-component of the average velocity in m/s."
  answer="9"
  answerForm="decimal"
  answerDisplay="$9\ \text{m/s}$"
  hint="Use the definition of average velocity, which starts from the displacement between the two times."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $y$-component of the average velocity in m/s."
  answer="-49"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-49\ \text{m/s}$"
  hint="Use the definition of average velocity, which starts from the displacement between the two times."
>}}

{{< fillin
  question="The position of a particle for $t > 0$ is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $z$-component of the average velocity in m/s."
  answer="3.8"
  accept="3.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.8\ \text{m/s}$"
  hint="Use the definition of average velocity, which starts from the displacement between the two times."
>}}

### Describe the motion of a particle with a constant acceleration in three dimensions

{{< multiplechoice
  question="If an object has a constant $x$-component of the velocity and suddenly experiences an acceleration in the $y$ direction, does the $x$-component of its velocity change?"
  answer="no"
  hint="Look at the kinematic equations for each component in the Constant Acceleration subsection, and ask what each velocity depends on."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="The particle of the example “Finding a Particle Acceleration” moves in three dimensions with a constant acceleration. Which component of its velocity is linear in time?"
  answer="the $x$-component"
  hint="Reread the solution of that example."
>}}
the $x$-component
the $y$-component
the $z$-component
{{< /multiplechoice >}}

### Use the one-dimensional motion equations along perpendicular axes to solve a problem in two or three dimensions with a constant acceleration

{{< fillin
  question="A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t = 0$, its position and velocity are zero. What are the particle’s position and velocity as functions of time? Enter the position $\vec{\mathbf{r}}(t)$ as a vector, in meters, with its components as expressions in $t$."
  answer="\langle 2.0t^{2},1.5t^{2}\rangle"
  answerDisplay="$(2.0t^2\hat{\mathbf{i}} + 1.5t^2\hat{\mathbf{j}})\ \text{m}$"
  hint="Use the kinematic equations for constant acceleration along each axis, with the initial values the exercise gives."
>}}

{{< fillin
  question="A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t = 0$, its position and velocity are zero. What are the particle’s position and velocity as functions of time? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$."
  answer="\langle 4.0t,3.0t\rangle"
  answerDisplay="$(4.0t\hat{\mathbf{i}} + 3.0t\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Use the kinematic equations for constant acceleration along each axis, with the initial values the exercise gives."
>}}

{{< fillin
  question="A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t = 0$, its position and velocity are zero. Find the equation of the path of the particle. Enter the particle’s $y$-coordinate as an expression in $x$."
  answer="\frac{3}{4}x"
  answerDisplay="$\frac{3}{4}x$"
  hint="Write $x$ and $y$ as functions of time, then eliminate $t$ between them."
>}}

{{< followup >}}
{{< selfcheck question="A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t = 0$, its position and velocity are zero. Draw the $x$- and $y$-axes and sketch the trajectory of the particle." hint="Start from where the particle is at $t = 0$, and ask how each coordinate changes after that." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_04_02_Ex5_img" kind="diagram" alt="A horizontal x-axis and a vertical y-axis with no scale. A purple arrow starts at the origin and runs in a straight line up and to the right. It is labeled y = ¾x." >}}
{{< /mediafigure >}}

The trajectory is a straight line that starts at the origin. It runs between the positive $x$-axis and the positive $y$-axis, along $y = \frac{3}{4}x$.
===CHECKS===
the trajectory is a straight line that starts at the origin
it runs between the positive x-axis and the positive y-axis, along y = ¾x
{{< /selfcheck >}}
{{< /followup >}}

### Express the acceleration in unit vector notation

{{< fillin
  question="A particle has a position function $\vec{\mathbf{r}}(t) = \cos(1.0t)\hat{\mathbf{i}} + \sin(1.0t)\hat{\mathbf{j}} + t\hat{\mathbf{k}}$, where the arguments of the cosine and sine functions are in radians. What is the velocity vector? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, with its components as expressions in $t$."
  answer="\langle -\sin(1.0t),\cos(1.0t),1\rangle"
  answerDisplay="$-\sin(1.0t)\hat{\mathbf{i}} + \cos(1.0t)\hat{\mathbf{j}} + \hat{\mathbf{k}}$"
  hint="Differentiate component by component: the position function gives the velocity, and the velocity function gives the acceleration."
>}}

{{< fillin
  question="A particle has a position function $\vec{\mathbf{r}}(t) = \cos(1.0t)\hat{\mathbf{i}} + \sin(1.0t)\hat{\mathbf{j}} + t\hat{\mathbf{k}}$, where the arguments of the cosine and sine functions are in radians. What is the acceleration vector? Enter the acceleration $\vec{\mathbf{a}}(t)$ as a vector, with its components as expressions in $t$."
  answer="\langle -\cos(1.0t),-\sin(1.0t),0\rangle"
  accept="\langle -\cos(1.0t),-\sin(1.0t)\rangle"
  answerDisplay="$-\cos(1.0t)\hat{\mathbf{i}} - \sin(1.0t)\hat{\mathbf{j}}$"
  hint="Differentiate component by component: the position function gives the velocity, and the velocity function gives the acceleration."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 4.2: Acceleration Vector](https://openstax.org/books/university-physics-volume-1/pages/4-2-acceleration-vector) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its three boxed equations kept in boxes, and its quantity symbols and axis letters set as math in running text; the kinematic equations set as one aligned group, long equations broken into aligned rows to fit the column, and the magnitude in the first example set as a display; small corrections made, a missing “of” before the velocity function in the opening paragraph, missing commas in the sentence on the simulation, a hyphen added in “$xy$-plane,” and the subscript “ave” in one of the kinematic equations written “avg,” as in the others; cross-references to numbered equations and figures replaced by describing phrases, and each reference to another section of this book linked to that section’s page, and the words “opening picture for the chapter” linked to the chapter’s opening page; the simulation kept as a link; the three worked examples set as prose, with the parts the source titles; in the second of them, the statement of what begins at the turning point corrected, with a Source note; in the example on the skier, the components of the acceleration carried with more digits into the last step, so that three of its results change, one unit corrected, and the final speed in miles per hour corrected, with a Source note; notes added on the statement about finding the motion at any later time, after that example, and on two points of the Summary; the three figures re-encoded as WebP, with alt text, and an extended description for one, written from the artwork; the Check Your Understanding question adapted as a self-check at its source position, without its label, its printed answer serving as the model answer, with a Source note inside it on the constant its integral leaves out; the four end-of-section exercises the source keys (one Conceptual Question and three Problems) adapted into the interactive Practice block as 15 fill-ins and one multiple-choice item, with a further item that appears once the path is answered correctly, one item per lettered part and per quantity asked, each keeping the exercise’s lead-in, and grouped by objective, with the reason that the source’s answer to the Conceptual Question gives left out, since the question asks for none; the two vectors of the exercise on a particle’s position for $t > 0$ that are asked at given times or between them each divided into one item per component; a sentence added after each fill-in’s stem naming what to enter, the unit of time named in that sentence for the first two parts of the exercise on a particle’s position for $t > 0$, and a line on how to type a vector above the first of them; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; one multiple-choice item added to the objective on motion in three dimensions, which had one keyed exercise, from a sentence of the second example’s solution; and the six end-of-section exercises the source prints no answer for (two Conceptual Questions and four Problems) omitted.</small>
