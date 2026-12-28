---
title: Projectile Motion
description: >-
  Projectile motion as two independent one-dimensional motions, with the
  maximum height, time of flight, trajectory, and range of a projectile and
  its velocity at impact — adapted from OpenStax University Physics Volume 1,
  Section 4.3.
source_section: "4.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use one-dimensional motion in perpendicular directions to analyze projectile motion.
- Calculate the range, time of flight, and maximum height of a projectile that is launched and impacts a flat, horizontal surface.
- Find the time of flight and impact velocity of a projectile that lands at a different height from that of launch.
- Calculate the trajectory of a projectile.
{{< /callout >}}

**Projectile motion** is the motion of an object thrown or projected into the air, subject only to acceleration as a result of gravity. The applications of projectile motion in physics and engineering are numerous. Some examples include meteors as they enter Earth’s atmosphere, fireworks, and the motion of any ball in sports. Such objects are called *projectiles* and their path is called a **trajectory**. The motion of falling objects as discussed in Motion Along a Straight Line ([Section 3.5 Free Fall](/physical-sciences/physics-1/03-motion-along-a-straight-line/05-free-fall/)) is a simple one-dimensional type of projectile motion in which there is no horizontal movement. In this section, we consider two-dimensional projectile motion, and our treatment neglects the effects of air resistance.

The most important fact to remember here is that *motions along perpendicular axes are independent* and thus can be analyzed separately. We discussed this fact in [Section 4.1 Displacement and Velocity Vectors](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/01-displacement-and-velocity-vectors/), where we saw that vertical and horizontal motions are independent. The key to analyzing two-dimensional projectile motion is to break it into two motions: one along the horizontal axis and the other along the vertical. (This choice of axes is the most sensible because acceleration resulting from gravity is vertical; thus, there is no acceleration along the horizontal axis when air resistance is negligible.) As is customary, we call the horizontal axis the $x$-axis and the vertical axis the $y$-axis. It is not required that we use this choice of axes; it is simply convenient in the case of gravitational acceleration. In other cases we may choose a different set of axes. The figure below illustrates the notation for displacement, where we define $\vec{\mathbf{s}}$ to be the total displacement, and $\vec{\mathbf{x}}$ and $\vec{\mathbf{y}}$ are its component vectors along the horizontal and vertical axes, respectively. The magnitudes of these vectors are $s$, $x$, and $y$.

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Soccer" kind="diagram" eager="true" alt="A soccer player at the left kicks a ball from the origin of x- and y-axes. A red curve rises from the origin, passes its highest point, and starts down; six soccer balls are drawn along it. A dark blue arrow labeled vector s runs from the origin to the last ball, at an angle Φ above the x-axis. A light blue arrow labeled vector x runs along the x-axis from the origin to the point below that ball, and another, labeled vector y, runs straight up from there to the ball. A right-angle mark stands where vector x meets vector y." >}}
The total displacement $s$ of a soccer ball at a point along its path. The vector $\vec{\mathbf{s}}$ has components $\vec{\mathbf{x}}$ and $\vec{\mathbf{y}}$ along the horizontal and vertical axes. Its magnitude is $s$ and it makes an angle $\Phi$ with the horizontal.
{{< /mediafigure >}}

To describe projectile motion completely, we must include velocity and acceleration, as well as displacement. We must find their components along the $x$- and $y$-axes. Let’s assume all forces except gravity (such as air resistance and friction, for example) are negligible. Defining the positive direction to be upward, the components of acceleration are then very simple:

$$a_y = -g = -9.8\ \text{m/s}^2\ (-32\ \text{ft/s}^2)$$

Because gravity is vertical, $a_x = 0$. If $a_x = 0$, this means the initial velocity in the $x$ direction is equal to the final velocity in the $x$ direction, or $v_x = v_{0x}$. With these conditions on acceleration and velocity, we can write the kinematic equations for the $x$ and $y$ directions in [Section 4.2 Acceleration Vector](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/02-acceleration-vector/) for motion in a uniform gravitational field, including the rest of the kinematic equations for a constant acceleration from [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/). The kinematic equations for motion in a uniform gravitational field become kinematic equations with $a_y = -g$, $a_x = 0$:

Horizontal Motion

$$v_{0x} = v_x, \quad x = x_0 + v_xt$$

Vertical Motion

$$\begin{aligned}
y &= y_0 + \frac{1}{2}(v_{0y} + v_y)t \\[6pt]
v_y &= v_{0y} - gt \\[6pt]
y &= y_0 + v_{0y}t - \frac{1}{2}gt^2 \\[6pt]
v_y^2 &= v_{0y}^2 - 2g(y - y_0)
\end{aligned}$$

Using this set of equations, we can analyze projectile motion, keeping in mind some important points.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Projectile Motion.*

1. Resolve the motion into horizontal and vertical components along the $x$- and $y$-axes. The magnitudes of the components of displacement $\vec{\mathbf{s}}$ along these axes are $x$ and $y$. The magnitudes of the components of velocity $\vec{\mathbf{v}}$ are $v_x = v\cos\theta$ and $v_y = v\sin\theta$, where $v$ is the magnitude of the velocity and $\theta$ is its direction relative to the horizontal, as shown in the figure below.
2. Treat the motion as two independent one-dimensional motions: one horizontal and the other vertical. Use the kinematic equations for horizontal and vertical motion presented earlier.
3. Solve for the unknowns in the two separate motions: one horizontal and one vertical. Note that the only common variable between the motions is time $t$. The problem-solving procedures here are the same as those for one-dimensional kinematics and are illustrated in the following solved examples.
4. Recombine quantities in the horizontal and vertical directions to find the total displacement $\vec{\mathbf{s}}$ and velocity $\vec{\mathbf{v}}$. Solve for the magnitude and direction of the displacement and velocity using

   $$\begin{aligned}
   s &= \sqrt{x^2 + y^2} \\[6pt]
   \Phi &= \tan^{-1}(y/x) \\[6pt]
   v &= \sqrt{v_x^2 + v_y^2}
   \end{aligned}$$

   where $\Phi$ is the direction of the displacement $\vec{\mathbf{s}}$.
{{< /callout >}}

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_2DMotion" kind="diagram" alt="Four panels. (a) Projectile motion: ten orange dots along an arch on x- and y-axes, each with a dark blue velocity arrow V and, except at the top, light blue arrows for the components V sub x and V sub y. The last dot is below the x-axis. (b) Horizontal component, constant velocity: a row of ten evenly spaced dots, each with an equal arrow V sub x to the right. (c) Vertical component, constant acceleration: two columns of five dots with arrows V sub y. (d) Total velocity at a point: V with its components V sub x and V sub y. The extended description follows the arrows." longdesc="Panel (a): the first dot is at the origin. Its velocity arrow V₀ points up and to the right at an angle θ₀ above the x-axis, with a light blue arrow V sub 0y pointing up and an unlabeled one pointing right. The next three dots climb. Each has V up and to the right, V sub x to the right, and V sub y up, and V sub y is shorter at each; at the second dot the angle is labeled θ. The fifth dot is the highest, and its only arrow, V, points right. The next three dots descend. Each has V down and to the right, V sub x to the right, and V sub y down, and V sub y is longer at each; at the eighth dot the angle of V below V sub x is labeled θ. The ninth dot is on the x-axis, labeled V sub y = −V sub 0y and θ = −θ₀. The tenth dot is below the x-axis and has the longest V sub y. Panel (c): the left-hand column, read from the bottom up, starts at a dot with an upward arrow V sub 0y; three more dots have shorter and shorter upward arrows V sub y, and the top dot has no arrow. The right-hand column, read from the top down, has five dots, farther and farther apart, with longer and longer downward arrows V sub y. Thick gray arrows lead from panel (b) and from panel (c) to panel (d). Panel (d): on x- and y-axes, V sub x points right from the origin, V sub y points down from the head of V sub x, and V runs from the origin to the head of V sub y, at an angle θ below the x-axis." >}}
(a) We analyze two-dimensional projectile motion by breaking it into two independent one-dimensional motions along the vertical and horizontal axes. (b) The horizontal motion is simple, because $a_x = 0$ and $v_x$ is a constant. (c) The velocity in the vertical direction begins to decrease as the object rises. At its highest point, the vertical velocity is zero. As the object falls toward Earth again, the vertical velocity increases again in magnitude but points in the opposite direction to the initial vertical velocity. (d) The $x$ and $y$ motions are recombined to give the total velocity at any given point on the trajectory.
{{< /mediafigure >}}

**Example.** *A Fireworks Projectile Explodes High and Away.* During a fireworks display, a shell is shot into the air with an initial speed of 70.0 m/s at an angle of 75.0° above the horizontal, as illustrated in the figure below. The fuse is timed to ignite the shell just as it reaches its highest point above the ground. (a) Calculate the height at which the shell explodes. (b) How much time passes between the launch of the shell and the explosion? (c) What is the horizontal displacement of the shell when it explodes? (d) What is the total displacement from the point of launch to the highest point?

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Fireworks" kind="diagram" alt="A graph of y against x. A purple curve leaves the origin, bends over to the right, and is level where it ends, in the middle of a drawn burst of fireworks. Dashed lines run from that point to the y-axis, at h = 233 m, and straight down to the x-axis; the distance along the x-axis is labeled x = 125 m. A black arrow labeled vector v₀ starts at the origin along the beginning of the curve, at an angle labeled θ₀ = 75° above the x-axis." >}}
The trajectory of a fireworks shell. The fuse is set to explode the shell at the highest point in its trajectory, which is found to be at a height of 233 m and 125 m away horizontally.
{{< /mediafigure >}}

**Strategy.** The motion can be broken into horizontal and vertical motions in which $a_x = 0$ and $a_y = -g$. We can then define $x_0$ and $y_0$ to be zero and solve for the desired quantities.

**Solution.** (a) By “height” we mean the altitude or vertical position $y$ above the starting point. The highest point in any trajectory, called the *apex*, is reached when $v_y = 0$. Since we know the initial and final velocities, as well as the initial position, we use the following equation to find $y$:

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

Because $y_0$ and $v_y$ are both zero, the equation simplifies to

$$0 = v_{0y}^2 - 2gy$$

Solving for $y$ gives

$$y = \frac{v_{0y}^2}{2g}$$

Now we must find $v_{0y}$, the component of the initial velocity in the $y$ direction. It is given by $v_{0y} = v_0\sin\theta_0$, where $v_0$ is the initial velocity of 70.0 m/s and $\theta_0$ = 75° is the initial angle. Thus,

$$\begin{aligned}
v_{0y} &= v_0\sin\theta \\
&= (70.0\ \text{m/s})\sin 75^\circ \\
&= 67.6\ \text{m/s}
\end{aligned}$$

and $y$ is

$$y = \frac{(67.615\ \text{m/s})^2}{2(9.80\ \text{m/s}^2)}$$

Thus, we have

$$y = 233\ \text{m}$$

*Source note:* the source rounds the intermediate values of this section’s worked examples before it uses them again. Here a result is given rounded where it is found, and where a later step computes with it, it is printed there with the digits carried; the results are the same, except where a note below says otherwise.

Note that because up is positive, the initial vertical velocity is positive, as is the maximum height, but the acceleration resulting from gravity is negative. Note also that the maximum height depends only on the vertical component of the initial velocity, so that any projectile with a 67.6-m/s initial vertical component of velocity reaches a maximum height of 233 m (neglecting air resistance). The numbers in this example are reasonable for large fireworks displays, the shells of which do reach such heights before exploding. In practice, air resistance is not completely negligible, so the initial velocity would have to be somewhat larger than that given to reach the same height.

(b) As in many physics problems, there is more than one way to solve for the time the projectile reaches its highest point. In this case, the easiest method is to use $v_y = v_{0y} - gt$. Because $v_y = 0$ at the apex, this equation reduces to simply

$$0 = v_{0y} - gt$$

or

$$t = \frac{v_{0y}}{g} = \frac{67.615\ \text{m/s}}{9.80\ \text{m/s}^2} = 6.90\ \text{s}$$

This time is also reasonable for large fireworks. If you are able to see the launch of fireworks, notice that several seconds pass before the shell explodes. Another way of finding the time is by using $y = y_0 + \frac{1}{2}(v_{0y} + v_y)t$. This is left for you as an exercise to complete.

(c) Because air resistance is negligible, $a_x = 0$ and the horizontal velocity is constant, as discussed earlier. The horizontal displacement is the horizontal velocity multiplied by time as given by $x = x_0 + v_xt$, where $x_0$ is equal to zero. Thus,

$$x = v_xt$$

where $v_x$ is the $x$-component of the velocity, which is given by

$$\begin{aligned}
v_x &= v_0\cos\theta \\
&= (70.0\ \text{m/s})\cos 75^\circ \\
&= 18.1\ \text{m/s}
\end{aligned}$$

Time $t$ for both motions is the same, so $x$ is

$$x = (18.117\ \text{m/s})(6.8995\ \text{s}) = 125\ \text{m}$$

Horizontal motion is a constant velocity in the absence of air resistance. The horizontal displacement found here could be useful in keeping the fireworks fragments from falling on spectators. When the shell explodes, air resistance has a major effect, and many fragments land directly below.

(d) The horizontal and vertical components of the displacement were just calculated, so all that is needed here is to find the magnitude and direction of the displacement at the highest point:

$$\begin{aligned}
\vec{\mathbf{s}} &= (125\hat{\mathbf{i}} + 233\hat{\mathbf{j}})\ \text{m} \\[6pt]
|\vec{\mathbf{s}}| &= \sqrt{125.00^2 + 233.25^2} = 265\ \text{m} \\[6pt]
\Phi &= \tan^{-1}\left(\frac{233.25}{125.00}\right) = 61.8^\circ
\end{aligned}$$

*Source note:* the source works the magnitude of the displacement from the components rounded to 125 and 233 and prints 264 m; with the digits carried it is 265 m.

Note that the angle for the displacement vector is less than the initial angle of launch. To see why this is, review the figure of the soccer ball’s path above, which shows the curvature of the trajectory toward the ground level.

When solving part (a) of the fireworks example, the expression we found for $y$ is valid for any projectile motion when air resistance is negligible. Call the maximum height $y = h$. Then,

$$h = \frac{v_{0y}^2}{2g}$$

This equation defines the *maximum height of a projectile above its launch position* and it depends only on the vertical component of the initial velocity.

{{< selfcheck question="A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. Define the origin of the coordinate system." hint="The choice is yours. Look for the one that makes the equations of motion simplest." >}}
Choose the top of the cliff where the rock is thrown from as the origin of the coordinate system. Although it is arbitrary, we typically choose time $t = 0$ to correspond to the origin.
===CHECKS===
choose the top of the cliff where the rock is thrown from
as the origin of the coordinate system
{{< /selfcheck >}}

{{< selfcheck question="A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. Which equation describes the horizontal motion?" hint="Write down the rock’s initial position and the components of its initial velocity, then go through the equations above for motion in a uniform gravitational field." >}}
The equation that describes the horizontal motion is $x = x_0 + v_xt$. With $x_0 = 0$, this equation becomes $x = v_xt$.
===CHECKS===
the equation that describes the horizontal motion is x = x₀ + vₓt
with x₀ = 0, this equation becomes x = vₓt
{{< /selfcheck >}}

{{< selfcheck question="A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. Which equations describe the vertical motion?" hint="Write down the rock’s initial position and the components of its initial velocity, then go through the equations above for motion in a uniform gravitational field." >}}
The equations for the $y$ direction in [Section 4.2 Acceleration Vector](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/02-acceleration-vector/) and the four equations for vertical motion above describe the vertical motion, but since the initial position and the initial vertical velocity are zero ($y_0 = 0$ and $v_{0y} = 0$), these equations simplify greatly to become $y = \frac{1}{2}(v_{0y} + v_y)t = \frac{1}{2}v_yt$, $v_y = -gt$, $y = -\frac{1}{2}gt^2$, and $v_y^2 = -2gy$.

*Source note:* the source names the equations by number, and the last number it gives belongs to the pair for horizontal motion. The equations named here are the ones meant.
===CHECKS===
the four equations for vertical motion above describe the vertical motion
the initial position and the initial vertical velocity are zero
y = −½gt²
{{< /selfcheck >}}

{{< fillin
  question="A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. What is the rock’s velocity at the point of impact? Use $g$ = 9.80 m/s². Enter the magnitude of the final velocity in m/s."
  answer="46.7"
  accept="46.8"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$46.7\ \text{m/s}$"
  hint="Find the two components of the velocity at the point of impact, then recombine them as in the last step of the problem-solving strategy above."
>}}

*Source note:* the answer graded here is not the one the source prints for the magnitude of the final velocity; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. What is the rock’s velocity at the point of impact? Use $g$ = 9.80 m/s². Enter the direction of the final velocity as an angle in degrees, measured below the horizontal."
  answer="71.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$71.3^\circ$ below the horizontal"
  hint="Find the two components of the velocity at the point of impact, then recombine them as in the last step of the problem-solving strategy above."
>}}

**Example.** *Calculating Projectile Motion: Tennis Player.* A tennis player wins a match at Arthur Ashe stadium and hits a ball into the stands at 30 m/s and at an angle 45° above the horizontal (shown in the figure below). On its way down, the ball is caught by a spectator 10 m above the point where the ball was hit. (a) Calculate the time it takes the tennis ball to reach the spectator. (b) What are the magnitude and direction of the ball’s velocity at impact?

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Tenplay" kind="diagram" alt="A tennis player at the left holds out a racket. A black arrow from the racket, labeled vector v₀ = 30 m/s, makes an angle labeled θ = 45° with a dashed horizontal line. A purple curve continues from the arrow, rises, turns over, and comes down to the outstretched hand of a spectator drawn in color, who sits partway up a bank of seats among spectators drawn in gray. A vertical double arrow labeled 10 m runs from the level of the dashed line to the level of that hand." >}}
The trajectory of a tennis ball hit into the stands.
{{< /mediafigure >}}

**Strategy.** Again, resolving this two-dimensional motion into two independent one-dimensional motions allows us to solve for the desired quantities. The time a projectile is in the air is governed by its vertical motion alone. Thus, we solve for $t$ first. While the ball is rising and falling vertically, the horizontal motion continues at a constant velocity. This example asks for the final velocity. Thus, we recombine the vertical and horizontal results to obtain $\vec{\mathbf{v}}$ at final time $t$, determined in the first part of the example.

**Solution.** (a) While the ball is in the air, it rises and then falls to a final position 10.0 m higher than its starting altitude. We can find the time for this by using the equation for vertical motion that contains $t^2$:

$$y = y_0 + v_{0y}t - \frac{1}{2}gt^2$$

If we take the initial position $y_0$ to be zero, then the final position is $y$ = 10 m. The initial vertical velocity is the vertical component of the initial velocity:

$$\begin{aligned}
v_{0y} &= v_0\sin\theta_0 \\
&= (30.0\ \text{m/s})\sin 45^\circ \\
&= 21.2\ \text{m/s}
\end{aligned}$$

Substituting into the equation for $y$ gives us

$$10.0\ \text{m} = (21.213\ \text{m/s})t - (4.90\ \text{m/s}^2)t^2$$

Rearranging terms gives a quadratic equation in $t$:

$$(4.90\ \text{m/s}^2)t^2 - (21.213\ \text{m/s})t + 10.0\ \text{m} = 0$$

Use of the quadratic formula yields $t$ = 3.79 s and $t$ = 0.54 s. Since the ball is at a height of 10 m at two times during its trajectory—once on the way up and once on the way down—we take the longer solution for the time it takes the ball to reach the spectator:

$$t = 3.79\ \text{s}$$

The time for projectile motion is determined completely by the vertical motion. Thus, any projectile that has an initial vertical velocity of 21.2 m/s and lands 10.0 m above its starting altitude spends 3.79 s in the air.

(b) We can find the final horizontal and vertical velocities $v_x$ and $v_y$ with the use of the result from (a). Then, we can combine them to find the magnitude of the total velocity vector $\vec{\mathbf{v}}$ and the angle $\theta$ it makes with the horizontal. Since $v_x$ is constant, we can solve for it at any horizontal location. We choose the starting point because we know both the initial velocity and the initial angle. Therefore,

$$\begin{aligned}
v_x &= v_0\cos\theta_0 \\
&= (30\ \text{m/s})\cos 45^\circ \\
&= 21.2\ \text{m/s}
\end{aligned}$$

The final vertical velocity is given by the equation for vertical motion that contains $v_y$ and $t$ but no position:

$$v_y = v_{0y} - gt$$

Since $v_{0y}$ was found in part (a) to be 21.2 m/s, we have

$$\begin{aligned}
v_y &= 21.213\ \text{m/s} - 9.8\ \text{m/s}^2(3.7908\ \text{s}) \\
&= -15.9\ \text{m/s}
\end{aligned}$$

The magnitude of the final velocity $\vec{\mathbf{v}}$ is

$$\begin{aligned}
v &= \sqrt{v_x^2 + v_y^2} \\
&= \sqrt{(21.213\ \text{m/s})^2 + (-15.937\ \text{m/s})^2} \\
&= 26.5\ \text{m/s}
\end{aligned}$$

The direction $\theta_v$ is found using the inverse tangent:

$$\begin{aligned}
\theta_v &= \tan^{-1}\left(\frac{v_y}{v_x}\right) \\[6pt]
&= \tan^{-1}\left(\frac{-15.937}{21.213}\right) \\[6pt]
&= -36.9^\circ
\end{aligned}$$

or 36.9° below the horizontal.

**Significance.** (a) As mentioned earlier, the time for projectile motion is determined completely by the vertical motion. Thus, any projectile that has an initial vertical velocity of 21.2 m/s and lands 10.0 m above its starting altitude spends 3.79 s in the air. (b) The negative angle means the velocity is 36.9° below the horizontal at the point of impact. This result is consistent with the fact that the ball is impacting at a point on the other side of the apex of the trajectory and therefore has a negative $y$ component of the velocity. The magnitude of the velocity is less than the magnitude of the initial velocity, as we expect, since it is impacting 10.0 m above the launch elevation.

*Source note:* the source sets the inverse tangent equal to 36.9°, without its sign; the inverse tangent of a negative ratio is a negative angle, the one the Significance speaks of.

## Time of Flight, Trajectory, and Range

Of interest are the time of flight, trajectory, and range for a projectile launched on a flat horizontal surface and impacting on the same surface. In this case, kinematic equations give useful expressions for these quantities, which are derived in the following sections.

### Time of flight

We can solve for the time of flight of a projectile that is both launched and impacts on a flat horizontal surface by performing some manipulations of the kinematic equations. We note the position and displacement in $y$ must be zero at launch and at impact on an even surface. Thus, we set the displacement in $y$ equal to zero and find

$$\begin{aligned}
y - y_0 &= v_{0y}t - \frac{1}{2}gt^2 \\[6pt]
&= (v_0\sin\theta_0)t - \frac{1}{2}gt^2 = 0
\end{aligned}$$

Factoring, we have

$$t\left(v_0\sin\theta_0 - \frac{gt}{2}\right) = 0$$

Solving for $t$ gives us

{{< equationbox >}}
$$T_\text{tof} = \frac{2(v_0\sin\theta_0)}{g}$$
{{< /equationbox >}}

This is the **time of flight** for a projectile both launched and impacting on a flat horizontal surface. This equation does not apply when the projectile lands at a different elevation than it was launched, as we saw in the example above of the tennis player hitting the ball into the stands. The other solution, $t = 0$, corresponds to the time at launch. The time of flight is linearly proportional to the initial velocity in the $y$ direction and inversely proportional to $g$. Thus, on the Moon, where gravity is one-sixth that of Earth, a projectile launched with the same velocity as on Earth would be airborne six times as long.

### Trajectory

The trajectory of a projectile can be found by eliminating the time variable $t$ from the kinematic equations for arbitrary $t$ and solving for $y(x)$. We take $x_0 = y_0 = 0$ so the projectile is launched from the origin. The kinematic equation for $x$ gives

$$x = v_{0x}t \Rightarrow t = \frac{x}{v_{0x}} = \frac{x}{v_0\cos\theta_0}$$

Substituting the expression for $t$ into the equation for the position $y = (v_0\sin\theta_0)t - \frac{1}{2}gt^2$ gives

$$y = (v_0\sin\theta_0)\left(\frac{x}{v_0\cos\theta_0}\right) - \frac{1}{2}g\left(\frac{x}{v_0\cos\theta_0}\right)^2$$

Rearranging terms, we have

{{< equationbox >}}
$$y = (\tan\theta_0)x - \left[\frac{g}{2(v_0\cos\theta_0)^2}\right]x^2$$
{{< /equationbox >}}

This trajectory equation is of the form $y = ax + bx^2$, which is an equation of a parabola with coefficients

$$a = \tan\theta_0, \quad b = -\frac{g}{2(v_0\cos\theta_0)^2}$$

### Range

From the trajectory equation we can also find the **range**, or the horizontal distance traveled by the projectile. Factoring the trajectory equation, we have

$$y = x\left[\tan\theta_0 - \frac{g}{2(v_0\cos\theta_0)^2}x\right]$$

The position $y$ is zero for both the launch point and the impact point, since we are again considering only a flat horizontal surface. Setting $y = 0$ in this equation gives solutions $x = 0$, corresponding to the launch point, and

$$x = \frac{2v_0^2\sin\theta_0\cos\theta_0}{g}$$

corresponding to the impact point. Using the trigonometric identity $2\sin\theta\cos\theta = \sin 2\theta$ and setting $x = R$ for range, we find

{{< equationbox >}}
$$R = \frac{v_0^2\sin 2\theta_0}{g}$$
{{< /equationbox >}}

Note particularly that this range equation is valid only for launch and impact on a horizontal surface. We see the range is directly proportional to the square of the initial speed $v_0$ and $\sin 2\theta_0$, and it is inversely proportional to the acceleration of gravity. Thus, on the Moon, the range would be six times greater than on Earth for the same initial velocity. Furthermore, we see from the factor $\sin 2\theta_0$ that the range is maximum at 45°. These results are shown in the figure below. In (a) we see that the greater the initial velocity, the greater the range. In (b), we see that the range is maximum at 45°. This is true only for conditions neglecting air resistance. If air resistance is considered, the maximum angle is somewhat smaller. It is interesting that the same range is found for two initial launch angles that sum to 90°. The projectile launched with the smaller angle has a lower apex than the higher angle, but they both have the same range.

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Trajproj" kind="diagram" alt="(a) Three arches over level ground from one launch point, their arrows along one line at an angle labeled 45°: orange, 30 m/s, range R = 91.8 m; purple, 40 m/s, R = 163 m; and teal, 50 m/s, R = 255 m. The orange arch is the lowest and the teal arch the highest. (b) Three arches from one launch point, labeled v₀ = 50 m/s. The orange arch, at 15°, and the teal arch, at 75°, come down at the same point, R = 128 m. The purple arch, at 45°, comes down at R = 255 m. The teal arch is the highest and the orange arch the lowest." >}}
Trajectories of projectiles on level ground. (a) The greater the initial speed $v_0$, the greater the range for a given initial angle. (b) The effect of initial angle $\theta_0$ on the range of a projectile with a given initial speed. Note that the range is the same for initial angles of 15° and 75°, although the maximum heights of those paths are different.
{{< /mediafigure >}}

**Example.** *Comparing Golf Shots.* A golfer encounters two different situations on different holes. On the second hole they are 120 m from the green and want to hit the ball 90 m and let it run onto the green. They angle the shot low to the ground at 30° to the horizontal to let the ball roll after impact. On the fourth hole they are 90 m from the green and want to let the ball drop with a minimum amount of rolling after impact. Here, they angle the shot at 70° to the horizontal to minimize rolling after impact. Both shots are hit and impacted on a level surface. (a) What is the initial speed of the ball at the second hole? (b) What is the initial speed of the ball at the fourth hole? (c) Write the trajectory equation for both cases. (d) Graph the trajectories.

**Strategy.** We see that the range equation has the initial speed and angle, so we can solve for the initial speed for both (a) and (b). When we have the initial speed, we can use this value to write the trajectory equation.

**Solution.** (a)

$$\begin{aligned}
R = \frac{v_0^2\sin 2\theta_0}{g} \Rightarrow v_0 &= \sqrt{\frac{Rg}{\sin 2\theta_0}} \\[6pt]
&= \sqrt{\frac{90.0\ \text{m}(9.8\ \text{m/s}^2)}{\sin(2(30^\circ))}} \\[6pt]
&= 31.9\ \text{m/s}
\end{aligned}$$

(b)

$$\begin{aligned}
R = \frac{v_0^2\sin 2\theta_0}{g} \Rightarrow v_0 &= \sqrt{\frac{Rg}{\sin 2\theta_0}} \\[6pt]
&= \sqrt{\frac{90.0\ \text{m}(9.8\ \text{m/s}^2)}{\sin(2(70^\circ))}} \\[6pt]
&= 37.0\ \text{m/s}
\end{aligned}$$

(c)

$$y = x\left[\tan\theta_0 - \frac{g}{2(v_0\cos\theta_0)^2}x\right]$$

Second hole:

$$\begin{aligned}
y &= x\biggl[\tan 30^\circ \\
&\quad {} - \frac{9.8\ \text{m/s}^2}{2[(31.913\ \text{m/s})(\cos 30^\circ)]^2}x\biggr] \\[6pt]
&= 0.58x - 0.0064x^2
\end{aligned}$$

Fourth hole:

$$\begin{aligned}
y &= x\biggl[\tan 70^\circ \\
&\quad {} - \frac{9.8\ \text{m/s}^2}{2[(37.043\ \text{m/s})(\cos 70^\circ)]^2}x\biggr] \\[6pt]
&= 2.75x - 0.0305x^2
\end{aligned}$$

*Source note:* the source works the equation for the fourth hole from the speed rounded to 37.0 m/s and prints 0.0306 for the coefficient of $x^2$; with the digits carried it is 0.0305.

(d) Using a graphing utility, we can compare the two trajectories, which are shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_GolfShot" kind="diagram" alt="A graph titled Golf Shot, with x and y in meters, each axis marked every 10 from 0 to 100. Two purple arches start at the origin and come down at x = 90. The higher one, labeled θ = 70 and v₀ = 37 m/s, has its top a little above y = 60. The lower one, labeled θ = 30 and v₀ = 31.9 m/s, has its top a little above y = 10. Both tops are midway between the two ends." >}}
Two trajectories of a golf ball with a range of 90 m. The impact points of both are at the same level as the launch point.
{{< /mediafigure >}}

**Significance.** The initial speed for the shot at 70° is greater than the initial speed of the shot at 30°. Note from the figure above that if the two projectiles were launched at the same speed but at different angles, the projectiles would have the same range only if the two angles added to 90°. The launch angles in this example add to give a number greater than 90°. Thus, the shot at 70° has to have a greater launch speed to reach 90 m, otherwise it would land at a shorter distance.

*Source note:* the source says here that the ranges would be the same as long as the angles were less than 90°; by the range equation they are the same only where the two angles add to 90°.

{{< multiplechoice
  question="If the two golf shots in the example above were launched at the same speed, which shot would have the greatest range: the shot at $30^\circ$ or the shot at $70^\circ$?"
  answer="the shot at $30^\circ$"
  hint="Look at how the launch angle enters the range equation."
>}}
the shot at $30^\circ$
the shot at $70^\circ$
{{< /multiplechoice >}}

When we speak of the range of a projectile on level ground, we assume $R$ is very small compared with the circumference of Earth. If, however, the range is large, Earth curves away below the projectile and the acceleration resulting from gravity changes direction along the path. The range is larger than predicted by the range equation given earlier because the projectile has farther to fall than it would on level ground, as shown in the figure below, which is based on a drawing in Newton’s *Principia*. If the initial speed is great enough, the projectile goes into orbit. Earth’s surface drops 5 m every 8000 m. In 1 s an object falls 5 m without air resistance. Thus, if an object is given a horizontal velocity of 8000 m/s (or 18,000 mi/h) near Earth’s surface, it will go into orbit around the planet because the surface continuously falls away from the object. This is roughly the speed of the Space Shuttle in a low Earth orbit when it was operational, or any satellite in a low Earth orbit. These and other aspects of orbital motion, such as Earth’s rotation, are covered in greater depth in Gravitation.

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Satellite" kind="diagram" alt="A globe showing Europe, Africa, and Asia, with a lattice tower far taller than any real one standing at its top. Above the tower a green arrow labeled vector v₀ points right. Five blue paths leave the top of the tower to the right. The first three curve down to the ground, each landing farther from the tower than the one before. The fourth comes down at the right-hand edge of the globe, a quarter of the way around. The fifth is a circle that goes all the way around the globe and back to the top of the tower." >}}
Projectile to satellite. In each case shown here, a projectile is launched from a very high tower to avoid air resistance. With increasing initial speed, the range increases and becomes longer than it would be on level ground because Earth curves away beneath its path. With a speed of 8000 m/s, orbit is achieved.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Interactive**

At [PhET Explorations: Projectile Motion](https://openstax.org/l/21phetpromot), learn about projectile motion in terms of the launch angle and initial velocity.
{{< /callout >}}

## Summary

- Projectile motion is the motion of an object subject only to the acceleration of gravity, where the acceleration is constant, as near the surface of Earth.
- To solve projectile motion problems, we analyze the motion of the projectile in the horizontal and vertical directions using the one-dimensional kinematic equations for $x$ and $y$.
- The time of flight of a projectile launched with initial vertical velocity $v_{0y}$ on an even surface is given by

  $$T_\text{tof} = \frac{2(v_0\sin\theta)}{g}$$

  This equation is valid only when the projectile lands at the same elevation from which it was launched.
- The maximum horizontal distance traveled by a projectile is called the range. Again, the equation for range is valid only when the projectile lands at the same elevation from which it was launched.

## Key terms

- **projectile motion** — motion of an object subject only to the acceleration of gravity.
- **range** — maximum horizontal distance a projectile travels.
- **time of flight** — elapsed time a projectile is in the air.
- **trajectory** — path of a projectile through the air.

## Practice

### Use one-dimensional motion in perpendicular directions to analyze projectile motion

{{< multiplechoice
  question="Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: Is the velocity ever zero?"
  answer="no"
  hint="Follow the horizontal and the vertical component of the velocity along the whole path, and ask how each one changes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: When is the velocity a minimum, at the apex of the trajectory or at launch and at impact?"
  answer="at the apex of the trajectory"
  hint="Follow the horizontal and the vertical component of the velocity along the whole path, and ask how each one changes."
>}}
at the apex of the trajectory
at launch and at impact
{{< /multiplechoice >}}

{{< multiplechoice
  question="Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: When is the velocity a maximum, at the apex of the trajectory or at launch and at impact?"
  answer="at launch and at impact"
  hint="Follow the horizontal and the vertical component of the velocity along the whole path, and ask how each one changes."
>}}
at the apex of the trajectory
at launch and at impact
{{< /multiplechoice >}}

{{< multiplechoice
  question="Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: Can the velocity ever be the same as the initial velocity at a time other than at $t = 0$?"
  answer="no"
  hint="Follow the horizontal and the vertical component of the velocity along the whole path, and ask how each one changes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: Can the speed ever be the same as the initial speed at a time other than at $t = 0$?"
  answer="yes"
  hint="Follow the horizontal and the vertical component of the velocity along the whole path, and ask how each one changes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="A dime is placed at the edge of a table so it hangs over slightly. A quarter is slid horizontally on the table surface perpendicular to the edge and hits the dime head on. Which coin hits the ground first: the dime, the quarter, or both at the same time?"
  answer="both at the same time"
  hint="Ask which of a coin’s two motions, the horizontal or the vertical, decides how long it is in the air."
>}}
the dime
the quarter
both at the same time
{{< /multiplechoice >}}

{{< fillin
  question="A bullet is shot horizontally from shoulder height (1.5 m) with an initial speed 200 m/s. How much time elapses before the bullet hits the ground? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="0.55"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.55\ \text{s}$"
  hint="Treat the horizontal and the vertical motion separately, and ask what the word “horizontally” says about each component of the initial velocity."
>}}

{{< fillin
  question="A bullet is shot horizontally from shoulder height (1.5 m) with an initial speed 200 m/s. How far does the bullet travel horizontally? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="110"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$110\ \text{m}$"
  hint="Treat the horizontal and the vertical motion separately, and ask what the word “horizontally” says about each component of the initial velocity."
>}}

### Calculate the range, time of flight, and maximum height of a projectile that is launched and impacts a flat, horizontal surface

{{< fillin
  question="A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the initial speed of the projectile? Use $g$ = 9.80 m/s². Enter the initial speed in m/s."
  answer="200"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$200\ \text{m/s}$"
  hint="Use the equation for the time of flight."
>}}

{{< fillin
  question="A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the maximum altitude? Use $g$ = 9.80 m/s². Enter the maximum altitude in meters."
  answer="490"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$490\ \text{m}$"
  hint="Use the equation for the time of flight and the equation for the maximum height of a projectile above its launch position."
>}}

{{< fillin
  question="A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the range? Use $g$ = 9.80 m/s². Enter the range in meters."
  answer="3400"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3{,}400\ \text{m}$"
  hint="Use the equation for the time of flight and the range equation."
>}}

{{< fillin
  question="A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. Calculate the displacement from the point of launch to the position on its trajectory at 15 s. Use $g$ = 9.80 m/s². Enter the horizontal component of the displacement in meters."
  answer="2500"
  accept="2600"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2{,}500\ \text{m}$"
  hint="Use the equation for the time of flight to find the initial velocity, then the equations for horizontal and for vertical motion."
>}}

{{< fillin
  question="A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. Calculate the displacement from the point of launch to the position on its trajectory at 15 s. Use $g$ = 9.80 m/s². Enter the vertical component of the displacement in meters."
  answer="370"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$370\ \text{m}$"
  hint="Use the equation for the time of flight to find the initial velocity, then the equations for horizontal and for vertical motion."
>}}

{{< fillin
  question="An athlete can jump a distance of 8.0 m in the broad jump. What is the maximum distance the athlete can jump on the Moon, where the gravitational acceleration is one-sixth that of Earth? Enter the distance in meters."
  answer="48"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$48\ \text{m}$"
  hint="Write the range equation for the jump on Earth and for the same jump on the Moon, and compare them."
>}}

{{< fillin
  question="An astronaut on Mars kicks a soccer ball at an angle of $45^\circ$ with an initial velocity of 15 m/s. If the acceleration of gravity on Mars is 3.7 m/s², what is the range of the soccer kick on a flat surface? Enter the range in meters."
  answer="61"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$61\ \text{m}$"
  hint="Use the range equation, with the acceleration of gravity of the world the question asks about."
>}}

{{< fillin
  question="An astronaut on Mars kicks a soccer ball at an angle of $45^\circ$ with an initial velocity of 15 m/s. What would be the range of the same kick on the Moon, where gravity is one-sixth that of Earth? Use $g$ = 9.80 m/s². Enter the range in meters."
  answer="140"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$140\ \text{m}$"
  hint="Use the range equation, with the acceleration of gravity of the world the question asks about."
>}}

{{< fillin
  question="MIT’s robot cheetah can jump over obstacles 46 cm high and has speed of 12.0 km/h. If the robot launches itself at an angle of $60^\circ$ at this speed, what is its maximum height? Use $g$ = 9.80 m/s². Enter the maximum height in meters."
  answer="0.43"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.43\ \text{m}$"
  hint="Put every quantity in SI units, and use the equation for the maximum height of a projectile above its launch position."
>}}

*Source note:* the source prints no height for this question; the answer graded here is worked from the stem’s data.

{{< fillin
  question="MIT’s robot cheetah can jump over obstacles 46 cm high and has speed of 12.0 km/h. What would the launch angle have to be to reach a height of 46 cm? Use $g$ = 9.80 m/s². Enter the launch angle in degrees, measured above the horizontal, between $0^\circ$ and $90^\circ$."
  answer="64"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$64^\circ$"
  hint="Put every quantity in SI units, and use the equation for the maximum height of a projectile above its launch position."
>}}

*Source note:* the answer graded here is not the one the source prints for the launch angle; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="Drew Brees of the New Orleans Saints can throw a football 23.0 m/s (50 mph). If he angles the throw at $10^\circ$ from the horizontal, what distance does it go if it is to be caught at the same elevation as it was thrown? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="18"
  accept="19"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{m}$"
  hint="Use the range equation, with the speed in m/s."
>}}

*Source note:* the two speeds this exercise prints are not the same speed; the answer graded here is worked from the speed in m/s.

{{< fillin
  question="In 1999, Robbie Knievel was the first to jump the Grand Canyon on a motorcycle. At a narrow part of the canyon (69.0 m wide) and traveling 35.8 m/s off the takeoff ramp, he reached the other side. What was his launch angle? Use $g$ = 9.80 m/s². Enter the launch angle in degrees, measured above the horizontal, between $0^\circ$ and $45^\circ$."
  answer="15.9"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$15.9^\circ$"
  hint="Use the range equation, and ask which angle its sine is taken of."
>}}

{{< fillin
  question="Aaron Rodgers throws a football at 20.0 m/s to his wide receiver, who is running straight down the field at 9.4 m/s. If Aaron throws the football when the wide receiver is 10.0 m in front of him, at what angle does Aaron have to launch the ball so the ball will be at the same height as the receiver when the receiver makes it to 20.0 m in front of Aaron? Use $g$ = 9.80 m/s². Enter the launch angle in degrees, measured above the horizontal, between $0^\circ$ and $45^\circ$."
  answer="15"
  accept="16"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$15^\circ$"
  hint="The receiver’s run tells how long the ball is in the air. Then use the equation for the time of flight."
>}}

*Source note:* the answer graded here is not the one the source prints for the launch angle; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< selfcheck question="Aaron Rodgers throws a football at 20.0 m/s to his wide receiver, who is running straight down the field at 9.4 m/s. If Aaron throws the football when the wide receiver is 10.0 m in front of him, at the launch angle that puts the ball at the same height as the receiver when the receiver makes it to 20.0 m in front of Aaron, will the receiver be able to catch the ball? Use $g$ = 9.80 m/s²." hint="Write the horizontal position of the ball and that of the receiver as functions of time, and ask where the two are at the same time." >}}
$x = \frac{v_0^2\sin(2\theta)}{g} = 21\ \text{m}$. Therefore, the ball will be overthrown, and the receiver will not be able to catch it.

*Source note:* the range alone does not settle the question. By these numbers the ball and the receiver are at one place, about 19.5 m from the thrower, 1.01 s after the throw, and the ball is then about 0.27 m above the height it was thrown from.
===CHECKS===
x = v₀² sin(2θ)/g = 21 m
the range alone does not settle the question
the ball and the receiver are at one place, about 19.5 m from the thrower
{{< /selfcheck >}}

### Find the time of flight and impact velocity of a projectile that lands at a different height from that of launch

{{< fillin
  question="An airplane flying horizontally with a speed of 500 km/h at a height of 800 m drops a crate of supplies. Suppose the airplane fires a projectile horizontally in its direction of motion at a speed of 300 m/s relative to the plane. How far in front of the release point does the projectile hit the ground? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="5610"
  accept="5620"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5{,}610\ \text{m}$"
  hint="Put every speed in m/s, and ask what the projectile’s initial velocity is relative to the ground."
>}}

*Source note:* the answer graded here is not the one the source prints for the distance; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="An airplane flying horizontally with a speed of 500 km/h at a height of 800 m drops a crate of supplies. Suppose the airplane fires a projectile horizontally in its direction of motion at a speed of 300 m/s relative to the plane. What is its speed when it hits the ground? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="456"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$456\ \text{m/s}$"
  hint="Put every speed in m/s, and ask what the projectile’s initial velocity is relative to the ground."
>}}

{{< fillin
  question="At a particular instant, a hot air balloon is 100 m in the air and descending at a constant speed of 2.0 m/s. At this exact instant, a girl throws a ball horizontally, relative to herself, with an initial speed of 20 m/s. When she lands, where will she find the ball? Ignore air resistance. Use $g$ = 9.80 m/s². Enter the horizontal distance of the ball from the place where she lands, in meters."
  answer="86"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$86\ \text{m}$"
  hint="Ask what the ball’s initial velocity is relative to the ground, in each direction, and find the time from the vertical motion."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How high above the edge of the cliff does the rock rise? Use $g$ = 9.80 m/s². Enter the height in meters."
  answer="29"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$29\ \text{m}$"
  hint="Use the equation for the maximum height of a projectile above its launch position."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How far has it moved horizontally when it is at maximum altitude? Use $g$ = 9.80 m/s². Enter the horizontal distance in meters."
  answer="44"
  accept="43"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$44\ \text{m}$"
  hint="Find the time to the highest point from the vertical motion, then use the horizontal motion."
>}}

*Source note:* the answer graded here is not the one the source prints for the horizontal distance; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How long after the release does it hit the ground? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="7.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.6\ \text{s}$"
  hint="Take the origin at the edge of the cliff, and ask what the rock’s vertical position is when it hits the ground."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What is the range of the rock? Use $g$ = 9.80 m/s². Enter the range in meters."
  answer="140"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$140\ \text{m}$"
  hint="Take the origin at the edge of the cliff, and ask what the rock’s vertical position is when it hits the ground."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Enter the horizontal position at $t$ = 2.0 s in meters."
  answer="36"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$36\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the vertical position at $t$ = 2.0 s in meters, with upward as the positive direction."
  answer="28"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$28\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Enter the horizontal position at $t$ = 4.0 s in meters."
  answer="72"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$72\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the vertical position at $t$ = 4.0 s in meters, with upward as the positive direction."
  answer="17"
  accept="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$17\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

*Source note:* the answer graded here is not the one the source prints for the vertical position at 4.0 s; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Enter the horizontal position at $t$ = 6.0 s in meters."
  answer="110"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$110\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

{{< fillin
  question="A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the vertical position at $t$ = 6.0 s in meters, with upward as the positive direction."
  answer="-33"
  accept="-32"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-33\ \text{m}$"
  hint="Use the equations for horizontal and for vertical motion, with the origin at the edge of the cliff."
>}}

*Source note:* the answer graded here is not the one the source prints for the vertical position at 6.0 s; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A golfer on a fairway is 70 m away from the green, which sits below the level of the fairway by 20 m. If the golfer hits the ball at an angle of $40^\circ$ with an initial speed of 20 m/s, how close to the green does she come? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="13"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$13\ \text{m}$"
  hint="Find how long the ball is in the air from the vertical motion, then how far it travels horizontally."
>}}

### Calculate the trajectory of a projectile

{{< mediafigure src="physics-1/CNX_UPhysics_04_03_Ex6_img" kind="diagram" alt="A person stands at the near end of a wooden floor, one arm stretched forward, and a dart is in the air ahead of the hand. At the far end of the floor is a blue wall with a round dartboard on it. Ahead of the dart a green arrow labeled 10 m/s points toward the wall. Beside the floor a double arrow labeled 2.4 m runs from the level of a red line at the person’s feet to the wall." >}}
{{< /mediafigure >}}

{{< fillin
  question="A dart is thrown horizontally at a speed of 10 m/s at the bull’s-eye of a dartboard 2.4 m away, as in the figure above. How far below the intended target does the dart hit? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="0.28"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.28\ \text{m}$"
  hint="Use the trajectory equation, and ask what the word “horizontally” says about the launch angle."
>}}

{{< selfcheck question="A dart is thrown horizontally at a speed of 10 m/s at the bull’s-eye of a dartboard 2.4 m away, as in the figure above. What does your answer to the previous item tell you about how proficient dart players throw their darts?" hint="Compare the place the dart was aimed at with the place it hits." >}}
They aim high.
===CHECKS===
they aim high
{{< /selfcheck >}}

{{< fillin
  question="A soccer goal is 2.44 m high. A player kicks the ball at a distance 10 m from the goal at an angle of $25^\circ$. The ball hits the crossbar at the top of the goal. What is the initial speed of the soccer ball? Use $g$ = 9.80 m/s². Enter the initial speed in m/s."
  answer="16"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$16\ \text{m/s}$"
  hint="Use the trajectory equation. The crossbar is one point of the path."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 4.3: Projectile Motion](https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its axis letters and quantity symbols set as math in running text; its three boxed equations kept in boxes; the Problem-Solving Strategy rendered as a callout; long displays broken into aligned rows, and the equations listed for the vertical motion and the three results of the fireworks example’s last part each joined in one display; numbered references to equations, figures, and examples replaced by descriptions, and each reference to a section of this book that is written linked to that section’s page, the one to the chapter on motion along a straight line leading to its section on free fall; the three worked examples set as prose, with the parts the source titles, and the lettered questions of the golf example run into its paragraph; each result of those examples given rounded where it is found and printed with the digits carried where a later step computes with it, with a note after the first of them; three of their values corrected, the magnitude of the displacement in the fireworks example, the sign of the inverse tangent in the tennis example, and one coefficient in the golf example, each with a Source note; the golf example’s statement on two shots launched at the same speed corrected, with a Source note; the word “horizon” corrected to “horizontal” and the phrase “as we expect” set right in the tennis example, the unit added to the displacement vector of the fireworks example, “mi/hr” printed as “mi/h”, and a missing word supplied in the model answer on the origin of the coordinate system; the simulation kept as a link; the seven figures of the body and the one of the dart exercise re-encoded as WebP, with alt text written from the artwork and one extended description; the two Check Your Understanding exercises carried as three self-checks, two fill-ins, and one multiple-choice item at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; the numbered equations cited in the model answer on the vertical motion named in words, with a note in it, and what its two zero conditions are said in words before the symbols; the 16 end-of-section exercises the source keys (two Conceptual Questions and 14 Problems) carried in the interactive Practice block as 39 items (31 fill-ins, six multiple-choice items, and two self-checks), and the 14 exercises without a printed answer omitted; an exercise with several parts, questions, or quantities divided into one item for each, every stem keeping the givens it needs, the lead-in of the first Conceptual Question restated in the singular and the reason its answer adds to one part and the words it adds to another, neither asked for, left out, and the gravity of Mars left out of the question about the Moon; the choices named at the end of the question in four multiple-choice stems, on the golf shots, on the least and the greatest velocity, and on the two coins; the reference to the preceding problem in the airplane exercise replaced by that problem’s first sentence, without the reference to its figure; “your answer” in the dart exercise given as “your answer to the previous item,” and the launch angle asked in the first part of the football exercise described in the stem of the second; a sentence added after each fill-in stem naming what to enter; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s keys corrected for the magnitude of the rock’s final velocity, the distance the airplane’s projectile travels, three answers on the rock thrown off a cliff at an angle (the horizontal distance at maximum altitude and the vertical positions at 4.0 s and at 6.0 s), the robot’s launch angle, and the football’s launch angle, each with a Source note; the key for the robot’s maximum height, for which the source prints no height, worked from the stem’s data, with a Source note; Source notes added on the two speeds of the football exercise that asks for a distance and, inside the model answer of the other football exercise, on whether the receiver can catch the ball; the golf example’s closing paragraph answers the multiple-choice item under it, which is kept, since the source asks it there; and the source’s answer figure for the dart exercise, which is the figure of its question again, not shown a second time.</small>
