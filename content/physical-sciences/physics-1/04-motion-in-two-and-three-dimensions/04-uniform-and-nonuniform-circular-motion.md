---
title: Uniform and Nonuniform Circular Motion
description: >-
  Centripetal acceleration, the position, velocity, and acceleration of a
  particle in uniform circular motion, and the tangential and total
  acceleration when the speed changes — adapted from OpenStax University
  Physics Volume 1, Section 4.4.
source_section: "4.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Solve for the centripetal acceleration of an object moving on a circular path.
- Use the equations of circular motion to find the position, velocity, and acceleration of a particle executing circular motion.
- Explain the differences between centripetal acceleration and tangential acceleration resulting from nonuniform circular motion.
- Evaluate centripetal and tangential acceleration in nonuniform circular motion, and find the total acceleration vector.
{{< /callout >}}

Uniform circular motion is a specific type of motion in which an object travels in a circle with a constant speed. For example, any point on a propeller spinning at a constant rate is executing uniform circular motion. Other examples are the second, minute, and hour hands of a watch. It is remarkable that points on these rotating objects are actually accelerating, although the rotation rate is a constant. To see this, we must analyze the motion in terms of vectors.

## Centripetal Acceleration

In one-dimensional kinematics, objects with a constant speed have zero acceleration. However, in two- and three-dimensional kinematics, even if the speed is a constant, a particle can have acceleration if it moves along a curved trajectory such as a circle. In this case the velocity vector is changing, or $d\vec{\mathbf{v}}/dt \ne 0$. This is shown in the figure below. As the particle moves counterclockwise in time $\Delta t$ on the circular path, its position vector moves from $\vec{\mathbf{r}}(t)$ to $\vec{\mathbf{r}}(t + \Delta t)$. The velocity vector has constant magnitude and is tangent to the path as it changes from $\vec{\mathbf{v}}(t)$ to $\vec{\mathbf{v}}(t + \Delta t)$, changing its direction only. Since the velocity vector $\vec{\mathbf{v}}(t)$ is perpendicular to the position vector $\vec{\mathbf{r}}(t)$, the triangles formed by the position vectors and $\Delta\vec{\mathbf{r}}$, and the velocity vectors and $\Delta\vec{\mathbf{v}}$ are similar. Furthermore, since $|\vec{\mathbf{r}}(t)| = |\vec{\mathbf{r}}(t + \Delta t)|$ and $|\vec{\mathbf{v}}(t)| = |\vec{\mathbf{v}}(t + \Delta t)|$, the two triangles are isosceles. From these facts we can make the assertion

$$\frac{\Delta v}{v} = \frac{\Delta r}{r} \quad \text{or} \quad \Delta v = \frac{v}{r}\Delta r$$

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Circle" kind="diagram" alt="(a) A circle with its center labeled c. Two purple arrows run from the center to the circle, vector r(t) down to the right and vector r(t + Δt) up to the right, with the angle between them labeled Δθ. A black arrow, vector Δr, runs from the head of the first to the head of the second. A green arrow touches the circle at each head: vector v(t) points up and to the right, vector v(t + Δt) up and to the left. (b) The two green arrows drawn from one point, the angle between them labeled Δθ, and a black arrow, vector Δv, from the head of vector v(t) to the head of vector v(t + Δt)." longdesc="(a) A large black circle; its center is labeled c. A purple arrow labeled vector r(t) runs from the center down and to the right to a point on the circle. A second purple arrow of the same length, labeled vector r(t + Δt), runs from the center up and to the right to another point on the circle, directly above the first. An arc between the two arrows near the center is labeled Δθ. A black arrow labeled vector Δr runs straight up from the first point to the second. A green arrow labeled vector v(t) starts at the first point, along the tangent to the circle, and points up and to the right. A green arrow of the same length, labeled vector v(t + Δt), starts at the second point, along the tangent there, and points up and to the left. (b) The same two green arrows drawn with their tails together at the bottom: vector v(t) points up and to the right, and vector v(t + Δt) up and to the left. The arc between them is labeled Δθ. A black arrow labeled vector Δv runs from the head of vector v(t) straight to the left to the head of vector v(t + Δt) and closes the triangle." eager="true" >}}
(a) A particle is moving in a circle at a constant speed, with position and velocity vectors at times $t$ and $t + \Delta t$. (b) Velocity vectors forming a triangle. The two triangles in the figure are similar. The vector $\Delta\vec{\mathbf{v}}$ points toward the center of the circle in the limit $\Delta t \to 0$.
{{< /mediafigure >}}

We can find the magnitude of the acceleration from

$$a = \lim_{\Delta t \to 0}\left(\frac{\Delta v}{\Delta t}\right) = \frac{v}{r}\left(\lim_{\Delta t \to 0}\frac{\Delta r}{\Delta t}\right) = \frac{v^2}{r}$$

The direction of the acceleration can also be found by noting that as $\Delta t$ and therefore $\Delta\theta$ approach zero, the vector $\Delta\vec{\mathbf{v}}$ approaches a direction perpendicular to $\vec{\mathbf{v}}$. In the limit $\Delta t \to 0$, $\Delta\vec{\mathbf{v}}$ is perpendicular to $\vec{\mathbf{v}}$. Since $\vec{\mathbf{v}}$ is tangent to the circle, the acceleration $d\vec{\mathbf{v}}/dt$ points toward the center of the circle. Summarizing, a particle moving in a circle at a constant speed has an acceleration with magnitude

{{< equationbox >}}
$$a_\text{c} = \frac{v^2}{r}$$
{{< /equationbox >}}

The direction of the acceleration vector is toward the center of the circle (shown in the figure below). This is a radial acceleration and is called the **centripetal acceleration**, which is why we give it the subscript c. The word *centripetal* comes from the Latin words *centrum* (meaning “center”) and *petere* (meaning “to seek”), and thus takes the meaning “center seeking.”

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Cenacc" kind="diagram" alt="A circle with a black dot on it, at the upper right. Two arrows start at the dot: a green arrow labeled vector v, which touches the circle there and points up and to the left, and a purple arrow labeled vector a sub c, which points down and to the left, into the circle." >}}
The centripetal acceleration vector points toward the center of the circular path of motion and is an acceleration in the radial direction. The velocity vector is also shown and is tangent to the circle.
{{< /mediafigure >}}

Let’s investigate some examples that illustrate the relative magnitudes of the velocity, radius, and centripetal acceleration.

**Example.** *Creating an Acceleration of 1 $g$.* A jet is flying at 134.1 m/s along a straight line and makes a turn along a circular path level with the ground. What does the radius of the circle have to be to produce a centripetal acceleration of 1 $g$ on the pilot and jet toward the center of the circular trajectory?

**Strategy.** Given the speed of the jet, we can solve for the radius of the circle in the expression for the centripetal acceleration.

**Solution.** Set the centripetal acceleration equal to the acceleration of gravity: $9.8\ \text{m/s}^2 = v^2/r$.

Solving for the radius, we find

$$r = \frac{(134.1\ \text{m/s})^2}{9.8\ \text{m/s}^2} = 1{,}835\ \text{m} = 1.835\ \text{km}$$

**Significance.** To create a greater acceleration than $g$ on the pilot, the jet would either have to decrease the radius of its circular trajectory or increase its speed on its existing trajectory or both.

{{< fillin
  question="A flywheel has a radius of 20.0 cm. What is the speed of a point on the edge of the flywheel if it experiences a centripetal acceleration of 900.0 cm/s²? Enter the speed in cm/s."
  answer="134"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$134\ \text{cm/s}$"
  hint="Use the boxed equation for the centripetal acceleration, and solve it for the quantity the question asks for."
>}}

Centripetal acceleration can have a wide range of values, depending on the speed and radius of curvature of the circular path. Typical centripetal accelerations are given in the following table.

**Typical Centripetal Accelerations**

| Object | Centripetal Acceleration (m/s² or factors of $g$) |
|---|---|
| Earth around the Sun | $5.93 \times 10^{-3}$ |
| Moon around the Earth | $2.73 \times 10^{-3}$ |
| Satellite in geosynchronous orbit | 0.224 |
| Outer edge of a CD when playing | 5.78 |
| Jet in a barrel roll | (2–3 $g$) |
| Roller coaster | (5 $g$) |
| Electron orbiting a proton in a simple Bohr model of the atom | $9.0 \times 10^{22}$ |

*Source note:* for the satellite in geosynchronous orbit the source prints 0.233; the value shown here follows from the orbit’s radius, $4.216 \times 10^{7}$ m, and its period, 86,164 s. The value for the CD is low for a disc played at the standard speed: [a compact disc is read at a constant 1.2 to 1.4 m/s](https://volga.eng.yale.edu/teaching-resources/cds-and-dvds/application), which at the 58-mm outer radius of its program area is an acceleration of about 25 to 34 m/s².

## Equations of Motion for Uniform Circular Motion

A particle executing circular motion can be described by its position vector $\vec{\mathbf{r}}(t)$. The figure below shows a particle executing circular motion in a counterclockwise direction. As the particle moves on the circle, its position vector sweeps out the angle $\theta$ with the $x$-axis. Vector $\vec{\mathbf{r}}(t)$ making an angle $\theta$ with the $x$-axis is shown with its components along the $x$- and $y$-axes. The magnitude of the position vector is $A = |\vec{\mathbf{r}}(t)|$ and is also the radius of the circle, so that in terms of its components,

{{< equationbox >}}
$$\vec{\mathbf{r}}(t) = A\cos\omega t\,\hat{\mathbf{i}} + A\sin\omega t\,\hat{\mathbf{j}}$$
{{< /equationbox >}}

Here, $\omega$ is a constant called the **angular frequency** of the particle. The angular frequency has units of radians (rad) per second and is simply the number of radians of angular measure through which the particle passes per second. The angle $\theta$ that the position vector has at any particular time is $\omega t$.

If $T$ is the period of motion, or the time to complete one revolution ($2\pi$ rad), then

$$\omega = \frac{2\pi}{T}$$

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Pospart" kind="diagram" alt="A gray circle centered on the origin of an x-axis and a y-axis, with arrowheads around it that point counterclockwise. A dark blue arrow, vector r(t), runs from the origin up and to the right to a black dot on the circle, and the angle between it and the x-axis is labeled θ = ωt. A light blue arrow labeled |vector r(t)| cos ωt runs from the origin along the x-axis to the point below the dot, and a second one, labeled |vector r(t)| sin ωt, runs from there straight up to the dot." >}}
The position vector for a particle in circular motion with its components along the $x$- and $y$-axes. The particle moves counterclockwise. Angle $\theta$ is the angular frequency $\omega$ in radians per second multiplied by $t$.
{{< /mediafigure >}}

Velocity and acceleration can be obtained from the position function by differentiation:

{{< equationbox >}}
$$\begin{aligned}
\vec{\mathbf{v}}(t) &= \frac{d\vec{\mathbf{r}}(t)}{dt} \\[6pt]
&= -A\omega\sin\omega t\,\hat{\mathbf{i}} + A\omega\cos\omega t\,\hat{\mathbf{j}}
\end{aligned}$$
{{< /equationbox >}}

It can be shown from the figure above that the velocity vector is tangential to the circle at the location of the particle, with magnitude $A\omega$. Similarly, the acceleration vector is found by differentiating the velocity:

{{< equationbox >}}
$$\begin{aligned}
\vec{\mathbf{a}}(t) &= \frac{d\vec{\mathbf{v}}(t)}{dt} \\[6pt]
&= -A\omega^2\cos\omega t\,\hat{\mathbf{i}} - A\omega^2\sin\omega t\,\hat{\mathbf{j}}
\end{aligned}$$
{{< /equationbox >}}

From this equation we see that the acceleration vector has magnitude $A\omega^2$ and is directed opposite the position vector, toward the origin, because $\vec{\mathbf{a}}(t) = -\omega^2\vec{\mathbf{r}}(t)$.

**Example.** *Circular Motion of a Proton.* A proton has speed $5 \times 10^{6}$ m/s and is moving in a circle in the $xy$-plane of radius $r$ = 0.175 m. What is its position in the $xy$-plane at time $t$ = $2.0 \times 10^{-7}$ s = 200 ns? At $t = 0$, the position of the proton is $0.175\ \text{m}\,\hat{\mathbf{i}}$ and it circles counterclockwise. Sketch the trajectory.

**Solution.** According to the definition of average speed in [Section 3.2 Instantaneous Velocity and Speed](/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed/),

$$\text{Average speed} = \frac{\text{Total distance}}{\text{Elapsed time}}$$

Since the period $T$ is the time it takes an object to go once around a circle, and the distance around a circle is $2\pi r$, we have:

$$v = \frac{2\pi r}{T}$$

From the given data, the proton has period and angular frequency:

$$\begin{aligned}
T &= \frac{2\pi r}{v} = \frac{2\pi(0.175\ \text{m})}{5.0 \times 10^{6}\ \text{m/s}} \\[6pt]
&= 2.20 \times 10^{-7}\ \text{s}
\end{aligned}$$

$$\begin{aligned}
\omega &= \frac{2\pi}{T} = \frac{2\pi}{2.199 \times 10^{-7}\ \text{s}} \\[6pt]
&= 2.857 \times 10^{7}\ \text{rad/s}
\end{aligned}$$

The position of the particle at $t$ = $2.0 \times 10^{-7}$ s with $A$ = 0.175 m is

$$\begin{aligned}
\vec{\mathbf{r}}(2.0 \times 10^{-7}\ \text{s}) &= A\cos\omega(2.0 \times 10^{-7}\ \text{s})\,\hat{\mathbf{i}} \\
&\quad + A\sin\omega(2.0 \times 10^{-7}\ \text{s})\,\hat{\mathbf{j}} \\
&= 0.175\cos[(2.857 \times 10^{7}\ \text{rad/s})(2.0 \times 10^{-7}\ \text{s})]\,\hat{\mathbf{i}} \\
&\quad + 0.175\sin[(2.857 \times 10^{7}\ \text{rad/s})(2.0 \times 10^{-7}\ \text{s})]\,\hat{\mathbf{j}}\ \text{m} \\
&= 0.175\cos(5.714\ \text{rad})\,\hat{\mathbf{i}} + 0.175\sin(5.714\ \text{rad})\,\hat{\mathbf{j}} \\
&= 0.147\,\hat{\mathbf{i}} - 0.094\,\hat{\mathbf{j}}\ \text{m}
\end{aligned}$$

From this result we see that the proton is located slightly below the $x$-axis. This is shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Posproton" kind="diagram" alt="A graph headed Position Vector at t = 200 ns, with x (m) and y (m) each marked from −0.2 to 0.2. Eleven red dots stand around a circle centered on the origin, and ten curved gray arrows between them point counterclockwise. The first dot, on the positive x-axis, is labeled t = 0 s. The last, a little below the positive x-axis, is labeled t = 200 ns. A blue arrow runs from the origin to the last dot and is labeled 0.147 i hat − 0.095 j hat (m)." >}}
Position vector of the proton at $t$ = $2.0 \times 10^{-7}$ s = 200 ns. The trajectory of the proton is shown. The angle through which the proton travels along the circle is 5.714 rad, which is a little less than one complete revolution.
{{< /mediafigure >}}

*Source note:* the drawing places the last dot, and the arrow to it, nearer the $x$-axis than the position it prints and than the one the example finds.

**Significance.** We picked the initial position of the particle to be on the $x$-axis. This was completely arbitrary. If a different starting position were given, we would have a different final position at $t$ = 200 ns.

*Source note:* the source works this example from the period rounded to $2.20 \times 10^{-7}$ s, which gives $2.856 \times 10^{7}$ rad/s, 5.712 rad, and a $y$-component of −0.095 m. Here the period is carried as $2.199 \times 10^{-7}$ s, which gives $2.857 \times 10^{7}$ rad/s, 5.714 rad, and $0.175\sin(5.714\ \text{rad}) = -0.094$. The angle in the caption is changed to match; the label in the drawing keeps the source’s −0.095.

## Nonuniform Circular Motion

Circular motion does not have to be at a constant speed. A particle can travel in a circle and speed up or slow down, showing an acceleration in the direction of the motion.

*Source note:* when the particle slows down, the acceleration along its path points against the motion.

In uniform circular motion, the particle executing circular motion has a constant speed and the circle is at a fixed radius. If the speed of the particle is changing as well, then we introduce an additional acceleration in the direction tangential to the circle. Such accelerations occur at a point on a top that is changing its spin rate, or any accelerating rotor. Earlier in this section we showed that centripetal acceleration is the time rate of change of the direction of the velocity vector. If the speed of the particle is changing, then it has a **tangential acceleration** that is the time rate of change of the magnitude of the velocity:

{{< equationbox >}}
$$a_\text{T} = \frac{d|\vec{\mathbf{v}}|}{dt}$$
{{< /equationbox >}}

*Source note:* where the paragraph above the box says “Earlier in this section,” the source names [Section 4.1 Displacement and Velocity Vectors](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/01-displacement-and-velocity-vectors/), which does not treat centripetal acceleration; the Centripetal Acceleration subsection above does.

The direction of tangential acceleration is tangent to the circle whereas the direction of centripetal acceleration is radially inward toward the center of the circle. Thus, a particle in circular motion with a tangential acceleration has a **total acceleration** that is the vector sum of the centripetal and tangential accelerations:

{{< equationbox >}}
$$\vec{\mathbf{a}} = \vec{\mathbf{a}}_\text{c} + \vec{\mathbf{a}}_\text{T}$$
{{< /equationbox >}}

The acceleration vectors are shown in the figure below. Note that the two acceleration vectors $\vec{\mathbf{a}}_\text{c}$ and $\vec{\mathbf{a}}_\text{T}$ are perpendicular to each other, with $\vec{\mathbf{a}}_\text{c}$ in the radial direction and $\vec{\mathbf{a}}_\text{T}$ in the tangential direction. The total acceleration $\vec{\mathbf{a}}$ points at an angle between $\vec{\mathbf{a}}_\text{c}$ and $\vec{\mathbf{a}}_\text{T}$.

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Circleacc" kind="diagram" alt="A circle with a black dot on it, at the upper right. Three purple arrows start at the dot: vector a sub T, which touches the circle there and points up and to the left; vector a sub c, which points down and to the left, into the circle; and, between them, the longest, vector a, which points to the left. Dashed lines join the head of vector a to the heads of the other two." >}}
The centripetal acceleration points toward the center of the circle. The tangential acceleration is tangential to the circle at the particle’s position. The total acceleration is the vector sum of the tangential and centripetal accelerations, which are perpendicular.
{{< /mediafigure >}}

**Example.** *Total Acceleration during Circular Motion.* A particle moves in a circle of radius $r$ = 2.0 m. During the time interval from $t$ = 1.5 s to $t$ = 4.0 s its speed varies with time according to

$$\begin{gathered} v(t) = c_1 - \frac{c_2}{t^2}, \\[6pt] c_1 = 4.0\ \text{m/s}, \quad c_2 = 6.0\ \text{m} \cdot \text{s} \end{gathered}$$

What is the total acceleration of the particle at $t$ = 2.0 s?

**Strategy.** We are given the speed of the particle and the radius of the circle, so we can calculate centripetal acceleration easily. The direction of the centripetal acceleration is toward the center of the circle. We find the magnitude of the tangential acceleration by taking the derivative with respect to time of $|v(t)|$ using the boxed equation for the tangential acceleration and evaluating it at $t$ = 2.0 s. We use this and the magnitude of the centripetal acceleration to find the total acceleration.

**Solution.** Centripetal acceleration is

$$v(2.0\ \text{s}) = \left(4.0 - \frac{6.0}{(2.0)^2}\right)\text{m/s} = 2.5\ \text{m/s}$$

$$a_\text{c} = \frac{v^2}{r} = \frac{(2.5\ \text{m/s})^2}{2.0\ \text{m}} = 3.1\ \text{m/s}^2$$

directed toward the center of the circle. Tangential acceleration is

$$a_\text{T} = \frac{d|\vec{\mathbf{v}}|}{dt} = \frac{2c_2}{t^3} = \frac{12.0}{(2.0)^3}\ \text{m/s}^2 = 1.5\ \text{m/s}^2$$

Total acceleration is

$$|\vec{\mathbf{a}}| = \sqrt{3.125^2 + 1.5^2}\ \text{m/s}^2 = 3.47\ \text{m/s}^2$$

and $\theta = \tan^{-1}\frac{3.125}{1.5} = 64^\circ$ from the tangent to the circle. See the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_Totalacc" kind="diagram" alt="A circle with a black dot on it, at the upper right. Three purple arrows start at the dot. The shortest, vector a sub T, labeled with the magnitude 1.5 m/s², points up and to the left along the tangent to the circle. Vector a sub c, labeled with the magnitude 3.1 m/s², points down and to the left, into the circle. Between them, vector a, the longest, points to the left. The angle between vector a sub T and vector a is labeled 64°." >}}
The tangential and centripetal acceleration vectors. The net acceleration $\vec{\mathbf{a}}$ is the vector sum of the two accelerations.
{{< /mediafigure >}}

**Significance.** The directions of centripetal and tangential accelerations can be described more conveniently in terms of a polar coordinate system, with unit vectors in the radial and tangential directions. This coordinate system, which is used for motion along curved paths, is discussed in detail later in the book.

*Source note:* two steps of the solution above are corrected. The source sets $a_\text{T}$ equal to $|d\vec{\mathbf{v}}/dt|$, which is the magnitude of the total acceleration; the tangential acceleration is the rate of change of the speed, as in the boxed equation. The source also works the total acceleration from the centripetal acceleration rounded to 3.1 m/s², which gives 3.44 m/s²; carried unrounded, the centripetal acceleration is 3.125 m/s², and the total is 3.47 m/s².

*Source note:* polar coordinates, with their unit vectors in the radial and tangential directions, are introduced earlier in the book, in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/).

## Summary

- Uniform circular motion is motion in a circle at constant speed.
- Centripetal acceleration $\vec{\mathbf{a}}_\text{c}$ is the acceleration a particle must have to follow a circular path. Centripetal acceleration always points toward the center of rotation and has magnitude $a_\text{c} = v^2/r$.
- Nonuniform circular motion occurs when there is tangential acceleration of an object executing circular motion such that the speed of the object is changing. This acceleration is called tangential acceleration $\vec{\mathbf{a}}_\text{T}$. The magnitude of tangential acceleration is the time rate of change of the magnitude of the velocity. The tangential acceleration vector is tangential to the circle, whereas the centripetal acceleration vector points radially inward toward the center of the circle. The total acceleration is the vector sum of tangential and centripetal accelerations.
- An object executing uniform circular motion can be described with equations of motion. The position vector of the object is $\vec{\mathbf{r}}(t) = A\cos\omega t\,\hat{\mathbf{i}} + A\sin\omega t\,\hat{\mathbf{j}}$, where $A$ is the magnitude $|\vec{\mathbf{r}}(t)|$, which is also the radius of the circle, and $\omega$ is the angular frequency.

## Key terms

- **angular frequency** — $\omega$, rate of change of an angle with which an object is moving on a circular path.
- **centripetal acceleration** — component of acceleration of an object moving in a circle that is directed radially inward toward the center of the circle.
- **tangential acceleration** — magnitude of which is the time rate of change of speed. Its direction is tangent to the circle.
- **total acceleration** — vector sum of centripetal and tangential accelerations.

## Practice

### Solve for the centripetal acceleration of an object moving on a circular path

{{< fillin
  question="A particle travels in a circle of radius 10 m at a constant speed of 20 m/s. What is the magnitude of the acceleration? Enter the magnitude in m/s²."
  answer="40"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$40\ \text{m/s}^2$"
  hint="Use the boxed equation for the centripetal acceleration."
>}}

{{< fillin
  question="A fairground ride spins its occupants inside a flying saucer-shaped container. If the horizontal circular path the riders follow has an 8.00-m radius, at how many revolutions per minute are the riders subjected to a centripetal acceleration equal to that of gravity? Use $g$ = 9.80 m/s². Enter the rotation rate in rev/min."
  answer="10.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$10.6\ \text{rev/min}$"
  hint="Find the riders’ speed from the boxed equation for the centripetal acceleration, then use the relation between speed, radius, and period from the example on the proton."
>}}

{{< fillin
  question="What is the acceleration of Venus toward the Sun, assuming a circular orbit? (The mean distance of Venus from the Sun is 108.2 million km, and its period of revolution is 224.7 days.) Enter the acceleration in m/s²."
  answer="1.133\times10^{-2}"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$1.133 \times 10^{-2}\ \text{m/s}^2$"
  hint="Put the distance in meters and the period in seconds. Then use the relation between speed, radius, and period from the example on the proton, and the boxed equation for the centripetal acceleration."
>}}

*Source note:* the answer graded here is not the one the source prints for the acceleration; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

### Use the equations of circular motion to find the position, velocity, and acceleration of a particle executing circular motion

{{< fillin
  question="A fan is rotating at a constant 360.0 rev/min. What is the magnitude of the acceleration of a point on one of its blades 10.0 cm from the axis of rotation? Enter the magnitude in m/s²."
  answer="142"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$142\ \text{m/s}^2$"
  hint="Find the angular frequency in radians per second from the rotation rate, then use the magnitude of the acceleration vector from the Equations of Motion for Uniform Circular Motion subsection."
>}}

*Source note:* the answer graded here is not the one the source prints for the magnitude of the acceleration; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< textin
  question="Complete the sentence from the Equations of Motion for Uniform Circular Motion subsection, on the acceleration of the particle: “From this equation we see that the acceleration vector has magnitude *Aω*² and is directed ________ the position vector, toward the origin ….”"
  answer="opposite"
  accept="opposite to|antiparallel to|antiparallel"
  hint="Reread that subsection, and compare the acceleration vector with the position vector, component by component."
>}}

### Explain the differences between centripetal acceleration and tangential acceleration resulting from nonuniform circular motion

{{< multiplechoice
  question="Can tangential acceleration change the speed of a particle undergoing circular motion?"
  answer="yes"
  hint="Reread the definition of tangential acceleration, and ask which property of the velocity it describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which acceleration of a particle in nonuniform circular motion points radially inward toward the center of the circle?"
  answer="centripetal acceleration"
  hint="Reread the Nonuniform Circular Motion subsection, on the direction of each acceleration."
>}}
tangential acceleration
centripetal acceleration
total acceleration
{{< /multiplechoice >}}

### Evaluate centripetal and tangential acceleration in nonuniform circular motion, and find the total acceleration vector

{{< textin
  question="Complete the sentence from the Nonuniform Circular Motion subsection, on the tangential acceleration in the example on total acceleration: “We find the magnitude of the tangential acceleration by taking the ________ with respect to time of |*v*(*t*)| … and evaluating it at *t* = 2.0 s.”"
  answer="derivative"
  accept="first derivative|time derivative"
  hint="Reread the strategy of the example on total acceleration."
>}}

{{< textin
  question="Complete the sentence from the Summary, on the total acceleration: “The total acceleration is the vector ________ of tangential and centripetal accelerations.”"
  answer="sum"
  accept="vector sum|resultant|addition"
  hint="Reread the bullet of the Summary on nonuniform circular motion."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 4.4: Uniform and Nonuniform Circular Motion](https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its six boxed equations kept in boxes, its quantity symbols set as math in running text, and a digit-grouping comma added to a four-digit number inside math; the relation between the two similar triangles set as a display equation, and five equations broken into aligned rows, or into further ones, to fit the column or a phone’s screen; the subscript of the centripetal acceleration in the Summary set in lower case, as in the body; cross-references to numbered equations and figures replaced by describing phrases, and each reference to another section of this book linked to that section’s page; a missing “is” supplied in the caption of the proton’s position vector, an extra “that” dropped from the definition of angular frequency in the Key terms, “xy plane” given its hyphen, and an extra unit dropped from the proton’s position where it is written with the letter $A$, which carries its own; the three worked examples set as prose, with the parts the source titles; the example on the proton worked from the period with its digits carried, its later results and the angle in its figure’s caption changed to match, and, in the example on total acceleration, the expression for the tangential acceleration and the value of the total corrected, each example with a Source note; the value for the satellite in geosynchronous orbit corrected in the table of typical centripetal accelerations, with a Source note that also comments on the value for the CD; the source’s reference to Section 4.1 for the meaning of centripetal acceleration replaced by one to this section, with a Source note; Source notes added on the position drawn in the proton’s figure, on the acceleration of a particle that slows down, and on where the book treats polar coordinates; the six figures re-encoded as WebP, with alt text and one extended description written from the artwork; the Check Your Understanding question adapted as one fill-in at its source position, without its label, its printed answer serving as the key rather than appearing as text; the five end-of-section exercises the source keys (one Conceptual Question and four Problems) adapted into the interactive Practice block as four fill-ins and one multiple-choice item; a sentence added after each fill-in’s stem naming what to enter; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the distance and the period of Venus, which the source gives only in its answer, added to that question’s stem in parentheses with the values that [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/) prints; the source’s keys for the acceleration of Venus and for the acceleration of a point on the fan corrected, each with a Source note; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; four items added where an objective had too few keyed exercises (three text-recall items, clozes on sentences from the paragraph after the last boxed equation of the Equations of Motion for Uniform Circular Motion subsection, from the strategy of the example on total acceleration, and from the Summary’s bullet on nonuniform circular motion, and a multiple-choice item on a sentence of the Nonuniform Circular Motion subsection about directions); and the six end-of-section exercises the source prints no answer for (one Conceptual Question and five Problems) omitted.</small>
