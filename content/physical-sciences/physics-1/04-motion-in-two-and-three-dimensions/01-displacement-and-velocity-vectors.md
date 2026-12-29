---
title: Displacement and Velocity Vectors
description: >-
  Position, displacement, and velocity as vectors in two and three
  dimensions, average velocity, and the independence of perpendicular
  motions — adapted from OpenStax University Physics Volume 1, Section 4.1.
source_section: "4.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate position vectors in a multidimensional displacement problem.
- Solve for the displacement in two or three dimensions.
- Calculate the velocity vector given the position vector as a function of time.
- Calculate the average velocity in multiple dimensions.
{{< /callout >}}

Displacement and velocity in two or three dimensions are straightforward extensions of the one-dimensional definitions. However, now they are vector quantities, so calculations with them have to follow the rules of vector algebra, not scalar algebra.

## Displacement Vector

To describe motion in two and three dimensions, we must first establish a coordinate system and a convention for the axes. We generally use the coordinates $x$, $y$, and $z$ to locate a particle at point $P(x, y, z)$ in three dimensions. If the particle is moving, the variables $x$, $y$, and $z$ are functions of time ($t$):

$$x = x(t) \quad y = y(t) \quad z = z(t)$$

The **position vector** from the origin of the coordinate system to point $P$ is $\vec{\mathbf{r}}(t)$. In unit vector notation, introduced in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/), $\vec{\mathbf{r}}(t)$ is

{{< equationbox >}}
$$\vec{\mathbf{r}}(t) = x(t)\hat{\mathbf{i}} + y(t)\hat{\mathbf{j}} + z(t)\hat{\mathbf{k}}$$
{{< /equationbox >}}

The figure below shows the coordinate system and the vector to point $P$, where a particle could be located at a particular time $t$. Note the orientation of the $x$, $y$, and $z$ axes. This orientation is called a right-handed coordinate system ([Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/)) and it is used throughout the chapter.

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Coordsys" kind="diagram" eager="true" alt="Three axes meet at an origin: z points up, y to the right, and x toward the lower left. A purple arrow labeled vector r(t) runs from the origin up and to the right to a point labeled P(x(t), y(t), z(t)). A dashed segment labeled z(t) runs from P straight down to a corner level with the plane of the x- and y-axes. From that corner, a dashed segment labeled y(t) runs left to the x-axis, and a dashed segment labeled x(t) runs up and to the right to the y-axis." >}}
A three-dimensional coordinate system with a particle at position $P(x(t), y(t), z(t))$.
{{< /mediafigure >}}

With our definition of the position of a particle in three-dimensional space, we can formulate the three-dimensional displacement. The figure of two position vectors below shows a particle at time $t_1$ located at $P_1$ with position vector $\vec{\mathbf{r}}(t_1)$. At a later time $t_2$, the particle is located at $P_2$ with position vector $\vec{\mathbf{r}}(t_2)$. The **displacement vector** $\Delta\vec{\mathbf{r}}$ is found by subtracting $\vec{\mathbf{r}}(t_1)$ from $\vec{\mathbf{r}}(t_2)$:

{{< equationbox >}}
$$\Delta\vec{\mathbf{r}} = \vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1)$$
{{< /equationbox >}}

Vector addition is discussed in the chapter on vectors ([Section 2.3 Algebra of Vectors](/physical-sciences/physics-1/02-vectors/03-algebra-of-vectors/)). Note that this is the same operation we did in one dimension, but now the vectors are in three-dimensional space.

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Displ" kind="diagram" alt="Three axes meet at an origin: z points up, y to the right, and x toward the lower left. Two purple arrows start at the origin: vector r(t₁) runs up and to the right to point P₁, and vector r(t₂) runs to the right and lower on the page to point P₂. A third purple arrow, labeled vector Δr, runs from P₁ to P₂." >}}
The displacement $\Delta\vec{\mathbf{r}} = \vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1)$ is the vector from $P_1$ to $P_2$.
{{< /mediafigure >}}

The following examples illustrate the concept of displacement in multiple dimensions.

**Example.** *Polar Orbiting Satellite.* A satellite is in a circular polar orbit around Earth at an altitude of 400 km—meaning, it passes directly overhead at the North and South Poles. What is the magnitude and direction of the displacement vector from when it is directly over the North Pole to when it is at −45° latitude?

**Strategy.** We make a picture of the problem to visualize the solution graphically. This will aid in our understanding of the displacement. We then use unit vectors to solve for the displacement.

**Solution.** The figure of the orbit below shows the surface of Earth and a circle that represents the orbit of the satellite. Although satellites are moving in three-dimensional space, they follow trajectories of ellipses, which can be graphed in two dimensions. The position vectors are drawn from the center of Earth, which we take to be the origin of the coordinate system, with the $y$-axis as north and the $x$-axis as east. The vector between them is the displacement of the satellite. We take the radius of Earth as 6370 km, so the length of each position vector is 6770 km.

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Satorb" kind="diagram" alt="Earth inside a larger blue circle, the satellite’s orbit. Two axes cross at Earth’s center, one labeled East, x, pointing right and one labeled North, y, pointing up. An orange arrow, vector r(t₁), runs from the center straight up to the orbit. A second orange arrow, vector r(t₂), runs from the center down and to the right to the orbit, and a thin black line that continues outward from its head is labeled −45°. A purple arrow, vector Δr, runs from the head of vector r(t₁) to the head of vector r(t₂). A small black circle surrounds each of the two heads." >}}
Two position vectors are drawn from the center of Earth, which is the origin of the coordinate system, with the $y$-axis as north and the $x$-axis as east. The vector between them is the displacement of the satellite.
{{< /mediafigure >}}

In unit vector notation, the position vectors are

$$\begin{aligned} \vec{\mathbf{r}}(t_1) &= 6{,}770\ \text{km}\ \hat{\mathbf{j}} \\ \vec{\mathbf{r}}(t_2) &= 6{,}770\ \text{km}\ (\cos(-45^\circ))\hat{\mathbf{i}} \\ &\quad + 6{,}770\ \text{km}\ (\sin(-45^\circ))\hat{\mathbf{j}} \end{aligned}$$

Evaluating the sine and cosine, we have

$$\begin{aligned} \vec{\mathbf{r}}(t_1) &= 6{,}770\hat{\mathbf{j}} \\ \vec{\mathbf{r}}(t_2) &= 4{,}787\hat{\mathbf{i}} - 4{,}787\hat{\mathbf{j}} \end{aligned}$$

Now we can find $\Delta\vec{\mathbf{r}}$, the displacement of the satellite:

$$\Delta\vec{\mathbf{r}} = \vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1) = 4{,}787\hat{\mathbf{i}} - 11{,}557\hat{\mathbf{j}}$$

The magnitude of the displacement is

$$\begin{aligned} |\Delta\vec{\mathbf{r}}| &= \sqrt{(4{,}787.1)^2 + (-11{,}557.1)^2} \\ &= 12{,}509\ \text{km} \end{aligned}$$

The angle the displacement makes with the $x$-axis is

$$\theta = \tan^{-1}\left(\frac{-11{,}557.1}{4{,}787.1}\right) = -67.5^\circ$$

*Source note:* the source works the magnitude and the angle from components it has already rounded, 4787 and −11,557. Here those values are printed in the last two steps with the digits that are carried, and only the results are rounded; the results are the same.

**Significance.** Plotting the displacement gives information and meaning to the unit vector solution to the problem. When plotting the displacement, we need to include its components as well as its magnitude and the angle it makes with a chosen axis—in this case, the $x$-axis (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Dispvec" kind="diagram" alt="Three arrows form a right triangle, beside a pair of axes labeled East, x, pointing right and North, y, pointing up. A light blue arrow labeled 4787 km, (vector Δr) sub x, points right. From its head, a light blue arrow labeled 11,557 km, (vector Δr) sub y, points straight down. A dark blue arrow labeled 12,509 km, vector Δr, runs from the tail of the first arrow to the head of the second. A curved black arrow from the first arrow to the dark blue one is labeled −67.5°." >}}
Displacement vector with components, angle, and magnitude.
{{< /mediafigure >}}

Note that the satellite took a curved path along its circular orbit to get from its initial position to its final position in this example. It also could have traveled 4787 km east, then 11,557 km south to arrive at the same location. Both of these paths are longer than the length of the displacement vector. In fact, the displacement vector gives the shortest path between two points in one, two, or three dimensions.

Many applications in physics can have a series of displacements, as discussed in the previous chapter ([Section 3.1 Position, Displacement, and Average Velocity](/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity/)). The total displacement is the sum of the individual displacements, only this time, we need to be careful, because we are adding vectors. We illustrate this concept with an example of Brownian motion.

**Example.** *Brownian Motion.* Brownian motion is a chaotic random motion of particles suspended in a fluid, resulting from collisions with the molecules of the fluid. This motion is three-dimensional. The displacements in numerical order of a particle undergoing Brownian motion could look like the following, in micrometers (shown in the figure below):

$$\begin{aligned} \Delta\vec{\mathbf{r}}_1 &= 2.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 3.0\hat{\mathbf{k}} \\ \Delta\vec{\mathbf{r}}_2 &= -\hat{\mathbf{i}} + 3.0\hat{\mathbf{k}} \\ \Delta\vec{\mathbf{r}}_3 &= 4.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}} + \hat{\mathbf{k}} \\ \Delta\vec{\mathbf{r}}_4 &= -3.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 2.0\hat{\mathbf{k}} \end{aligned}$$

What is the total displacement of the particle from the origin?

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Browmot" kind="diagram" alt="Three axes in micrometers cross at an origin: z up, x toward the lower left, and y toward the lower right, each with tick marks and a 5 on its positive side. Four blue segments, labeled vectors Δr₁, Δr₂, Δr₃, and Δr₄, join end to end. They start at a black dot at the origin and go up and to the left, up and to the right to the z-axis, straight left, and up and to the right to a second black dot, left of the z-axis. A red segment labeled vector Δr sub total joins the two dots. A key gives the red segment as 2 i hat + 0 j hat + 9 k hat, vector Δr sub total." >}}
Trajectory of a particle undergoing random displacements of Brownian motion. The total displacement is shown in red.
{{< /mediafigure >}}

**Solution.** We form the sum of the displacements and add them as vectors:

$$\begin{aligned} \Delta\vec{\mathbf{r}}_\text{Total} &= \sum \Delta\vec{\mathbf{r}}_i = \Delta\vec{\mathbf{r}}_1 + \Delta\vec{\mathbf{r}}_2 + \Delta\vec{\mathbf{r}}_3 + \Delta\vec{\mathbf{r}}_4 \\ &= (2.0 - 1.0 + 4.0 - 3.0)\hat{\mathbf{i}} + (1.0 + 0 - 2.0 + 1.0)\hat{\mathbf{j}} \\ &\quad + (3.0 + 3.0 + 1.0 + 2.0)\hat{\mathbf{k}} \\ &= 2.0\hat{\mathbf{i}} + 0\hat{\mathbf{j}} + 9.0\hat{\mathbf{k}}\ \mu\text{m} \end{aligned}$$

To complete the solution, we express the displacement as a magnitude and direction,

$$\begin{aligned} |\Delta\vec{\mathbf{r}}_\text{Total}| &= \sqrt{2.0^2 + 0^2 + 9.0^2} = 9.2\ \mu\text{m} \\[6pt] \theta &= \tan^{-1}\left(\frac{9}{2}\right) = 77^\circ \end{aligned}$$

with respect to the $x$-axis in the $xz$-plane.

**Significance.** From the figure we can see the magnitude of the total displacement is less than the sum of the magnitudes of the individual displacements.

## Velocity Vector

In the previous chapter ([Section 3.2 Instantaneous Velocity and Speed](/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed/)) we found the instantaneous velocity by calculating the derivative of the position function with respect to time. We can do the same operation in two and three dimensions, but we use vectors. The instantaneous **velocity vector** is now

{{< equationbox >}}
$$\vec{\mathbf{v}}(t) = \lim_{\Delta t \to 0}\frac{\vec{\mathbf{r}}(t + \Delta t) - \vec{\mathbf{r}}(t)}{\Delta t} = \frac{d\vec{\mathbf{r}}(t)}{dt}$$
{{< /equationbox >}}

Let’s look at the relative orientation of the position vector and velocity vector graphically. In the figure below we show the vectors $\vec{\mathbf{r}}(t)$ and $\vec{\mathbf{r}}(t + \Delta t)$, which give the position of a particle moving along a path represented by the gray line. As $\Delta t$ goes to zero, the velocity vector, given by the equation above, becomes tangent to the path of the particle at time $t$.

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Velvec" kind="diagram" alt="A pair of axes, x to the right and y up, with a gray curve above the x-axis. Two red arrows run from the origin to the curve: vector r(t) and, ending farther along the curve and lower, vector r(t + Δt). From its left end the curve descends to the right, more and more steeply as far as the head of vector r(t); beyond the head of vector r(t + Δt) it descends gently, then rises slightly at its right end. A black arrow labeled vector Δr runs from the head of vector r(t) to the head of vector r(t + Δt), in place of the piece of curve between them." >}}
A particle moves along a path given by the gray line. In the limit as $\Delta t$ approaches zero, the velocity vector becomes tangent to the path of the particle.
{{< /mediafigure >}}

The equation for the velocity vector can also be written in terms of the components of $\vec{\mathbf{v}}(t)$. Since

$$\vec{\mathbf{r}}(t) = x(t)\hat{\mathbf{i}} + y(t)\hat{\mathbf{j}} + z(t)\hat{\mathbf{k}}$$

we can write

{{< equationbox >}}
$$\vec{\mathbf{v}}(t) = v_x(t)\hat{\mathbf{i}} + v_y(t)\hat{\mathbf{j}} + v_z(t)\hat{\mathbf{k}}$$
{{< /equationbox >}}

where

{{< equationbox >}}
$$v_x(t) = \frac{dx(t)}{dt}, \quad v_y(t) = \frac{dy(t)}{dt}, \quad v_z(t) = \frac{dz(t)}{dt}$$
{{< /equationbox >}}

If only the average velocity is of concern, we have the vector equivalent of the one-dimensional average velocity for two and three dimensions:

{{< equationbox >}}
$$\vec{\mathbf{v}}_\text{avg} = \frac{\vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1)}{t_2 - t_1}$$
{{< /equationbox >}}

**Example.** *Calculating the Velocity Vector.* The position function of a particle is $\vec{\mathbf{r}}(t) = 2.0t^2\hat{\mathbf{i}} + (2.0 + 3.0t)\hat{\mathbf{j}} + 5.0t\hat{\mathbf{k}}\ \text{m}$. (a) What is the instantaneous velocity and speed at $t$ = 2.0 s? (b) What is the average velocity between 1.0 s and 3.0 s?

**Solution.** Using the equation for the velocity vector in terms of its components and the equations for those components, and taking the derivative of the position function with respect to time, we find

(a) $\vec{\mathbf{v}}(t) = \frac{d\vec{\mathbf{r}}(t)}{dt} = 4.0t\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}}\ \text{m/s}$

$\vec{\mathbf{v}}(2.0\ \text{s}) = 8.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}}\ \text{m/s}$

Speed $|\vec{\mathbf{v}}(2.0\ \text{s})| = \sqrt{8^2 + 3^2 + 5^2} = 9.9\ \text{m/s}$.

(b) From the equation for the average velocity,

$$\begin{aligned} \vec{\mathbf{v}}_\text{avg} &= \frac{\vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1)}{t_2 - t_1} = \frac{\vec{\mathbf{r}}(3.0\ \text{s}) - \vec{\mathbf{r}}(1.0\ \text{s})}{3.0\ \text{s} - 1.0\ \text{s}} \\[6pt] &= \frac{(18\hat{\mathbf{i}} + 11\hat{\mathbf{j}} + 15\hat{\mathbf{k}})\ \text{m} - (2\hat{\mathbf{i}} + 5\hat{\mathbf{j}} + 5\hat{\mathbf{k}})\ \text{m}}{2.0\ \text{s}} \\[6pt] &= \frac{(16\hat{\mathbf{i}} + 6\hat{\mathbf{j}} + 10\hat{\mathbf{k}})\ \text{m}}{2.0\ \text{s}} \\[6pt] &= 8.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}}\ \text{m/s} \end{aligned}$$

**Significance.** We see the average velocity is the same as the instantaneous velocity at $t$ = 2.0 s, as a result of the velocity function being linear. This need not be the case in general. In fact, most of the time, instantaneous and average velocities are not the same.

*Source note:* the source gives only the first of two reasons for this agreement. The velocity function has the form the paragraph above names, and 2.0 s is the midpoint of the interval from 1.0 s to 3.0 s; the two velocities agree because both are true.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="The position function of a particle is $\vec{\mathbf{r}}(t) = 3.0t^3\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}}$. (Position is in meters and time is in seconds.) What is the instantaneous velocity at $t$ = 3 s? Enter the instantaneous velocity as a vector, in m/s."
  answer="\langle 81,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$81\hat{\mathbf{i}}\ \text{m/s}$"
  hint="Use the equations above for the components of the velocity vector, then evaluate them at the time the question names."
>}}

{{< multiplechoice
  question="The position function of a particle is $\vec{\mathbf{r}}(t) = 3.0t^3\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}}$. (Position is in meters and time is in seconds.) Is the average velocity between 2 s and 4 s equal to the instantaneous velocity at $t$ = 3 s?"
  answer="no"
  hint="Work out the average velocity with the equation for it above, and set it beside the instantaneous velocity."
>}}
yes
no
{{< /multiplechoice >}}

## The Independence of Perpendicular Motions

When we look at the three-dimensional equations for position and velocity written in unit vector notation, the boxed equations for $\vec{\mathbf{r}}(t)$ and $\vec{\mathbf{v}}(t)$ in terms of their components, we see the components of these equations are separate and unique functions of time that do not depend on one another. Motion along the $x$ direction has no part of its motion along the $y$ and $z$ directions, and similarly for the other two coordinate axes. Thus, the motion of an object in two or three dimensions can be divided into separate, independent motions along the perpendicular axes of the coordinate system in which the motion takes place.

To illustrate this concept with respect to displacement, consider a woman walking from point $A$ to point $B$ in a city with square blocks. The woman taking the path from $A$ to $B$ may walk east for so many blocks and then north (two perpendicular directions) for another set of blocks to arrive at $B$. How far she walks east is affected only by her motion eastward. Similarly, how far she walks north is affected only by her motion northward.

{{< titledbox title="Independence of Motion" >}}
In the kinematic description of motion, we are able to treat the horizontal and vertical components of motion separately. In many cases, motion in the horizontal direction does not affect motion in the vertical direction, and vice versa.
{{< /titledbox >}}

An example illustrating the independence of vertical and horizontal motions is given by two baseballs. One baseball is dropped from rest. At the same instant, another is thrown horizontally from the same height and it follows a curved path. A stroboscope captures the positions of the balls at fixed time intervals as they fall (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_04_01_Motion" kind="diagram" alt="A red ball on the left and a blue ball on the right, drawn at five instants from top to bottom. At each instant a dashed horizontal line joins the two, and the drop from one instant to the next grows. The red ball stays in one column; the blue ball stands farther right each time, by about equal steps. A purple arrow points down from each ball; the two at one instant are equally long, and they are longer lower down. A green arrow points right from the blue ball only, with the same length each time. Labels read “Horizontal motion, constant velocity” and “Vertical motion, constant acceleration.”" >}}
A diagram of the motions of two identical balls: one falls from rest and the other has an initial horizontal velocity. Each subsequent position is an equal time interval. Arrows represent the horizontal and vertical velocities at each position. The ball on the right has an initial horizontal velocity whereas the ball on the left has no horizontal velocity. Despite the difference in horizontal velocities, the vertical velocities and positions are identical for both balls, which shows the vertical and horizontal motions are independent.
{{< /mediafigure >}}

*Source note:* at the first position both balls have just been released, so their vertical velocity there is zero. The drawing’s vertical arrows show the direction of that velocity and that it grows, not its size to scale.

It is remarkable that for each flash of the strobe, the vertical positions of the two balls are the same. This similarity implies vertical motion is independent of whether the ball is moving horizontally. (Assuming no air resistance, the vertical motion of a falling object is influenced by gravity only, not by any horizontal forces.) Careful examination of the ball thrown horizontally shows it travels the same horizontal distance between flashes. This is because there are no additional forces on the ball in the horizontal direction after it is thrown. This result means horizontal velocity is constant and is affected neither by vertical motion nor by gravity (which is vertical). Note this case is true for ideal conditions only. In the real world, air resistance affects the speed of the balls in both directions.

The two-dimensional curved path of the horizontally thrown ball is composed of two independent one-dimensional motions (horizontal and vertical). The key to analyzing such motion, called *projectile motion*, is to resolve it into motions along perpendicular directions. Resolving two-dimensional motion into perpendicular components is possible because the components are independent.

## Summary

- The position function $\vec{\mathbf{r}}(t)$ gives the position as a function of time of a particle moving in two or three dimensions. Graphically, it is a vector from the origin of a chosen coordinate system to the point where the particle is located at a specific time.
- The displacement vector $\Delta\vec{\mathbf{r}}$ gives the shortest distance between any two points on the trajectory of a particle in two or three dimensions.
- Instantaneous velocity gives the speed and direction of a particle at a specific time on its trajectory in two or three dimensions, and is a vector in two and three dimensions.
- The velocity vector is tangent to the trajectory of the particle.
- Displacement $\vec{\mathbf{r}}(t)$ can be written as a vector sum of the one-dimensional displacements $\vec{\mathbf{x}}(t)$, $\vec{\mathbf{y}}(t)$, $\vec{\mathbf{z}}(t)$ along the $x$, $y$, and $z$ directions.
- Velocity $\vec{\mathbf{v}}(t)$ can be written as a vector sum of the one-dimensional velocities $v_x(t)$, $v_y(t)$, $v_z(t)$ along the $x$, $y$, and $z$ directions.
- Motion in any given direction is independent of motion in a perpendicular direction.

*Source note:* four points of this Summary are loose. In the second, it is the magnitude of the displacement vector that gives the shortest distance. In the fifth, $\vec{\mathbf{r}}(t)$ is the position vector; the displacement is $\Delta\vec{\mathbf{r}}$. In the sixth, $v_x(t)$, $v_y(t)$, and $v_z(t)$ are components, and each is multiplied by its unit vector before they are added. The seventh holds in many cases, as the box on the independence of motion says, not in all.

## Key terms

- **displacement vector** — vector from the initial position to a final position on a trajectory of a particle.
- **position vector** — vector from the origin of a chosen coordinate system to the position of a particle in two- or three-dimensional space.
- **velocity vector** — vector that gives the instantaneous speed and direction of a particle; tangent to the trajectory.

## Practice

### Calculate position vectors in a multidimensional displacement problem

{{< fillin
  question="The coordinates of a particle in a rectangular coordinate system are (1.0, −4.0, 6.0). What is the position vector of the particle? Enter the position vector in component form."
  answer="\langle 1.0,-4.0,6.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.0\hat{\mathbf{i}} - 4.0\hat{\mathbf{j}} + 6.0\hat{\mathbf{k}}$"
  hint="Use the first boxed equation of the section, which writes the position vector in unit vector notation."
>}}

{{< textin
  question="Complete the sentence from the Summary, on the position function: “Graphically, it is a vector from the ________ of a chosen coordinate system to the point where the particle is located at a specific time.”"
  answer="origin"
  hint="Reread the Summary, or the start of the Displacement Vector subsection."
>}}

### Solve for the displacement in two or three dimensions

{{< textin
  question="What form does the trajectory of a particle have if the distance from any point *A* to point *B* is equal to the magnitude of the displacement from *A* to *B*?"
  answer="straight line"
  accept="line|straight|straight path|straight-line path|linear"
  hint="Reread the end of the satellite example, which compares the lengths of different paths with the length of the displacement vector."
>}}

{{< fillin
  question="The 18th hole at Pebble Beach Golf Course is a dogleg to the left of length 496.0 m. The fairway off the tee is taken to be the $x$ direction. A golfer hits his tee shot a distance of 300.0 m, corresponding to a displacement $\Delta\vec{\mathbf{r}}_1 = 300.0\hat{\mathbf{i}}$ m, and hits his second shot 189.0 m with a displacement $\Delta\vec{\mathbf{r}}_2 = (172.0\hat{\mathbf{i}} + 80.3\hat{\mathbf{j}})$ m. What is the final displacement of the golf ball from where it started? Enter the $x$-component of the total displacement in meters."
  answer="472.0"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$472.0\ \text{m}$"
  hint="The total displacement is the vector sum of the individual displacements, as in the example on Brownian motion."
>}}

{{< fillin
  question="The 18th hole at Pebble Beach Golf Course is a dogleg to the left of length 496.0 m. The fairway off the tee is taken to be the $x$ direction. A golfer hits his tee shot a distance of 300.0 m, corresponding to a displacement $\Delta\vec{\mathbf{r}}_1 = 300.0\hat{\mathbf{i}}$ m, and hits his second shot 189.0 m with a displacement $\Delta\vec{\mathbf{r}}_2 = (172.0\hat{\mathbf{i}} + 80.3\hat{\mathbf{j}})$ m. What is the final displacement of the golf ball from where it started? Enter the $y$-component of the total displacement in meters."
  answer="80.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$80.3\ \text{m}$"
  hint="The total displacement is the vector sum of the individual displacements, as in the example on Brownian motion."
>}}

*Source note:* the length the question gives for the second shot is not the length its two components give. The answers graded here use the components.

{{< fillin
  question="A cyclist rides 5.0 km due east, then 10.0 km $20^\circ$ west of north. From this point she rides 8.0 km due west. What is the final displacement from where the cyclist started? Take the $x$-axis to the east and the $y$-axis to the north. Enter the final displacement as a vector, in kilometers."
  answer="\langle -6.4,9.4\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(-6.4\hat{\mathbf{i}} + 9.4\hat{\mathbf{j}})\ \text{km}$"
  hint="Sketch the three legs tail to head on the two axes, and write each leg as a vector in terms of its components before you find their sum."
>}}

{{< fillin
  question="The F-35B Lightning II is a short-takeoff and vertical landing fighter jet. If it does a vertical takeoff to 20.00-m height above the ground and then follows a flight path angled at $30^\circ$ with respect to the ground for 20.00 km, what is the final displacement? Take $\hat{\mathbf{i}}$ horizontal, in the direction of the flight, and $\hat{\mathbf{j}}$ upward. Enter the final displacement, $\Delta\vec{\mathbf{r}}$, as a vector, in meters."
  answer="\langle 1.7\times10^{4},1.0\times10^{4}\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(1.7 \times 10^{4}\,\hat{\mathbf{i}} + 1.0 \times 10^{4}\,\hat{\mathbf{j}})\ \text{m}$"
  hint="Write each stage of the flight as a displacement vector, both in the same unit, before you find their sum."
>}}

*Source note:* the name of the jet in the question above is not spelled as the source prints it.

### Calculate the velocity vector given the position vector as a function of time

{{< selfcheck question="If the instantaneous velocity is zero, what can be said about the slope of the position function?" hint="Reread how the Velocity Vector subsection gets the instantaneous velocity from the position function." >}}
The slope must be zero because the velocity vector is tangent to the graph of the position function.

*Source note:* the reason the source gives is not the one that decides this. The velocity vector is tangent to the trajectory of the particle, not to a graph of its position against time. The slope of the position function at any instant is the instantaneous velocity at that instant, so where one is zero, the other is too.
===CHECKS===
the slope must be zero
the slope of the position function at any instant is the instantaneous velocity at that instant
{{< /selfcheck >}}

{{< fillin
  question="The position of a particle is $\vec{\mathbf{r}}(t) = 4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}}$ m. What is the velocity of the particle at 0 s and at 1.0 s? Enter the velocity at $t$ = 0 s as a vector, in m/s."
  answer="\langle 0,0,0\rangle"
  accept="0"
  answerDisplay="$0\ \text{m/s}$"
  hint="Use the equations for the components of the velocity vector, then evaluate them at the time the question names."
>}}

{{< fillin
  question="The position of a particle is $\vec{\mathbf{r}}(t) = 4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}}$ m. What is the velocity of the particle at 0 s and at 1.0 s? Enter the velocity at $t$ = 1.0 s as a vector, in m/s."
  answer="\langle 8.0,0,6.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(8.0\hat{\mathbf{i}} + 6.0\hat{\mathbf{k}})\ \text{m/s}$"
  hint="Use the equations for the components of the velocity vector, then evaluate them at the time the question names."
>}}

### Calculate the average velocity in multiple dimensions

{{< fillin
  question="The position of a particle is $\vec{\mathbf{r}}(t) = 4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}}$ m. What is the average velocity between 0 s and 1.0 s? Enter the average velocity as a vector, in m/s."
  answer="\langle 4.0,0,2.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(4.0\hat{\mathbf{i}} + 2.0\hat{\mathbf{k}})\ \text{m/s}$"
  hint="Use the boxed equation for the average velocity, with the position vector evaluated at the two times."
>}}

{{< textin
  question="Complete the sentence from the subsection on the independence of perpendicular motions, on the ball thrown horizontally: “This result means horizontal velocity is ________ and is affected neither by vertical motion nor by gravity (which is vertical).”"
  answer="constant"
  accept="unchanged|unchanging|uniform"
  hint="Reread the paragraph after the drawing of the two balls."
>}}

{{< textin
  question="Complete the sentence from the Velocity Vector subsection, on the example that calculates a velocity vector: “We see the average velocity is the same as the instantaneous velocity at *t* = 2.0 s, as a result of the velocity function being ________.” (The velocity in that example changes with time.)"
  answer="linear"
  accept="linear in time|linear in t|a linear function"
  hint="Reread the Significance of that example, and look at how *t* enters the velocity it finds."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 4.1: Displacement and Velocity Vectors](https://openstax.org/books/university-physics-volume-1/pages/4-1-displacement-and-velocity-vectors) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its six boxed equations kept in boxes; its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, its axis letters, point letters, and quantity symbols set as math in running text, and digit-grouping commas added to the four-digit numbers inside math; long equations broken onto further rows; numbered references to equations and figures replaced with descriptions, and each reference to another section or chapter of this book linked to the page of the section meant; the three worked examples set as prose, with the parts the source titles; in the satellite example, the magnitude and the angle set as display equations and worked from components printed with the digits that are carried, with a note after them; in the same example, the decimal point that ends the four-digit length of the position vectors dropped; in the example on calculating the velocity vector, the arrow missing from the position vector in the derivative added, and the unit s set upright; a note added after that example, on why its two velocities agree; the seven figures re-encoded as WebP and marked as diagrams, with their descriptions rewritten from the artwork (the source’s description of the Brownian motion figure gives two of the displacements components that are not those of the example); the drawing that only an omitted exercise uses left out; a note added under the drawing of the two falling balls, on their vertical velocity and its arrows; in the Summary, the arrows of the three one-dimensional displacements set bold, and a note added after the list, on its second, fifth, sixth, and seventh points; the Check Your Understanding exercise carried as two items at its source position (one fill-in and one multiple-choice item), without its label, their printed answers serving as the keys rather than appearing as text, with a sentence giving the units of position and time added to both stems, and with a sentence on how to type a vector above the first; the seven end-of-section exercises the source keys (two Conceptual Questions and five Problems) carried in the interactive Practice block as 10 items (eight fill-ins, one text-recall item, and one self-check), and the five exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter; the golf exercise divided into one item per component, and the unit of its two displacements set once, after each vector, with a note after the items on the length given for the second shot; the exercise on a particle whose position is given as a function of time divided into one item per velocity asked, each restating the position function; a sentence naming the directions of the axes added to the stems of the exercises on the cyclist and the fighter jet; the name of the jet corrected in its stem, with a note after the item; a note added inside the model answer on the slope of the position function, on the reason the source gives; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and three text-recall items added, a cloze on the first point of the Summary, one on the paragraph after the drawing of the two balls, since no keyed exercise asks about that subsection, and one on the Significance of the example on calculating the velocity vector, with a sentence on that example’s velocity added after it, the last two placed after the exercise on average velocity.</small>
