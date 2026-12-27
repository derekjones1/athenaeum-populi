---
title: Potential Energy of a System
description: >-
  Potential energy as the negative of the work done by gravity or by a
  spring, the choice of its zero, and the gravitational and elastic
  potential energy of simple systems — adapted from OpenStax University
  Physics Volume 1, Section 8.1.
source_section: "8.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Relate the difference of potential energy to work done on a particle for a system without friction or air drag
- Explain the meaning of the zero of the potential energy function for a system
- Calculate and apply the gravitational potential energy for an object near Earth’s surface and the elastic potential energy of a mass-spring system
{{< /callout >}}

In [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/), we saw that the work done on an object by the constant gravitational force, near the surface of Earth, over any displacement is a function only of the difference in the positions of the end-points of the displacement. This property allows us to define a different kind of energy for the system than its kinetic energy, which is called **potential energy**. We consider various properties and types of potential energy in the following subsections.

## Potential Energy Basics

In the chapter on motion in two and three dimensions ([Section 4.3 Projectile Motion](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion/)), we analyzed the motion of a projectile, like kicking a football in the figure below. For this example, let’s ignore friction and air resistance and begin the analysis immediately after the kick, at the start of the projectile motion of the ball. As the football rises, the work done by the gravitational force on the football is negative, because the ball’s displacement is positive vertically and the force due to gravity is negative vertically. We also noted that the ball slowed down until it reached its highest point in the motion, thereby decreasing the ball’s kinetic energy. This loss in kinetic energy translates to a gain in gravitational potential energy of the football-Earth system.

As the football falls toward Earth, the work done on the football is now positive, because the displacement and the gravitational force both point vertically downward. The ball also speeds up, which indicates an increase in kinetic energy. Therefore, energy is converted from gravitational potential energy back into kinetic energy.

{{< mediafigure src="physics-1/CNX_UPhysics_08_01_football" kind="diagram" eager="true" alt="A football player at the left kicks a ball along an arched path to a receiver at the right, with a ball drawn at each of five numbered points. 1. Immediately after the kicker does work on the ball, the ball has maximum kinetic energy; potential energy is minimum. 2. Ball ascends, kinetic energy decreases, potential energy increases. 3. At highest point, kinetic energy is minimum, potential energy is maximum. 4. Ball descends, kinetic energy increases, potential energy decreases. 5. Receiver catches the ball, kinetic energy equals maximum, potential energy is minimum." >}}
As a football starts its descent toward the wide receiver, gravitational potential energy is converted back into kinetic energy.
{{< /mediafigure >}}

*Source note:* the label at the catch holds for a ball caught at the height from which it was kicked; the drawing puts the catch higher than the kick.

Based on this scenario, we can define the difference of potential energy from point $A$ to point $B$ as the negative of the work done:

{{< equationbox >}}
$$\Delta U_{AB} = U_B - U_A = -W_{AB}$$
{{< /equationbox >}}

This formula explicitly states a **potential energy difference**, not just an absolute potential energy. Therefore, we need to define potential energy at a given position in such a way as to state standard values of potential energy on their own, rather than potential energy differences. We do this by rewriting the potential energy function in terms of an arbitrary constant,

{{< equationbox >}}
$$\Delta U = U(\vec{\mathbf{r}}) - U(\vec{\mathbf{r}}_0)$$
{{< /equationbox >}}

The choice of the potential energy at a starting location of $\vec{\mathbf{r}}_0$ is made out of convenience in the given problem. Most importantly, whatever choice is made should be stated and kept consistent throughout the given problem. There are some well-accepted choices of initial potential energy. For example, the lowest height in a problem is usually defined as zero potential energy, or if an object is in space, the farthest point away from the system is often defined as zero potential energy. Then, the potential energy, with respect to zero at $\vec{\mathbf{r}}_0$, is just $U(\vec{\mathbf{r}})$.

As long as there is no friction or air resistance, the change in kinetic energy of the football equals negative of the change in gravitational potential energy of the football. This can be generalized to any potential energy:

$$\Delta K_{AB} = -\Delta U_{AB}$$

Let’s look at a specific example, choosing zero potential energy for gravitational potential energy at convenient points.

**Example.** *Basic Properties of Potential Energy.* A particle moves along the $x$-axis under the action of a force given by $F = -ax^2$, where $a$ = 3 N/m². (a) What is the difference in its potential energy as it moves from $x_A$ = 1 m to $x_B$ = 2 m? (b) What is the particle’s potential energy at $x$ = 1 m with respect to a given 0.5 J of potential energy at $x = 0$?

**Strategy.** (a) The difference in potential energy is the negative of the work done, as defined by the equation for the potential energy difference above. The work is defined in the previous chapter ([Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/)) as the dot product of the force with the distance. Since the particle is moving forward in the $x$-direction, the dot product simplifies to a multiplication ($\hat{\mathbf{i}} \cdot \hat{\mathbf{i}} = 1$). To find the total work done, we need to integrate the function between the given limits. After integration, we can state the work or the change in potential energy. (b) The potential energy function, with respect to the given 0.5 J at $x = 0$, is the indefinite integral encountered in part (a), with the constant of integration determined from the equation for the potential energy function in terms of an arbitrary constant above. Then, we substitute the $x$-value into the function of potential energy to calculate the potential energy at $x$ = 1 m.

*Source note:* the source says “with respect to zero at $x = 0$” of the function in part (b), where the problem gives 0.5 J, and it takes the constant of integration from the equation that relates the changes in kinetic and potential energy, which this example does not use.

**Solution.** (a) The work done by the given force as the particle moves from coordinate $x$ to $x + dx$ in one dimension is

$$dW = \vec{\mathbf{F}} \cdot d\vec{\mathbf{r}} = F\,dx = -ax^2\,dx$$

Substituting this expression into the equation for the potential energy difference, we obtain

$$\begin{aligned} \Delta U = -W &= \int_{x_1}^{x_2} ax^2\,dx \\[6pt] &= \frac{1}{3}(3\ \text{N/m}^2)\,x^3\Big|_{1\ \text{m}}^{2\ \text{m}} \\[6pt] &= 7\ \text{J} \end{aligned}$$

(b) The indefinite integral for the potential energy function in part (a) is

$$U(x) = \frac{1}{3}ax^3 + \text{const}$$

and we want the constant to be determined by

$$U(0) = 0.5\ \text{J}$$

Thus, the potential energy with respect to 0.5 J at $x = 0$ is just

$$U(x) = \frac{1}{3}ax^3 + 0.5\ \text{J}$$

Therefore, the potential energy at $x$ = 1 m is

$$\begin{aligned} U(1\ \text{m}) &= \frac{1}{3}(3\ \text{N/m}^2)(1\ \text{m})^3 + 0.5\ \text{J} \\[6pt] &= 1.5\ \text{J} \end{aligned}$$

*Source note:* the source says “with respect to zero at $x = 0$” of the function that is 0.5 J there.

**Significance.** In this one-dimensional example, any function we can integrate, independent of path, is conservative. Notice how we applied the definition of potential energy difference to determine the potential energy function with respect to a given value at a chosen point. Also notice that the potential energy, as determined in part (b), at $x$ = 1 m is $U(1\ \text{m})$ = 1.5 J and at $x$ = 2 m is $U(2\ \text{m})$ = 8.5 J; their difference is the result in part (a).

*Source note:* the source says “with respect to zero at a chosen point” here too, and it gives these two energies as 1 J and 8 J, the values for a constant of zero; the values here are those of the function found in part (b), and the difference is the same.

{{< fillin
  question="In the example above, what are the potential energies of the particle at $x$ = 1 m and $x$ = 2 m with respect to zero at $x$ = 1.5 m? (The force on the particle in the example above is $F = -ax^2$, with $a$ = 3 N/m².) Enter the potential energy at $x$ = 1 m, in joules."
  answer="-2.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-2.4\ \text{J}$"
  hint="Start from the potential energy function found in the example, and choose its constant so that the function is zero where the question sets the zero."
>}}

{{< fillin
  question="In the example above, what are the potential energies of the particle at $x$ = 1 m and $x$ = 2 m with respect to zero at $x$ = 1.5 m? (The force on the particle in the example above is $F = -ax^2$, with $a$ = 3 N/m².) Enter the potential energy at $x$ = 2 m, in joules."
  answer="4.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.6\ \text{J}$"
  hint="Start from the potential energy function found in the example, and choose its constant so that the function is zero where the question sets the zero."
>}}

{{< followup >}}
{{< selfcheck question="In the example above, what are the potential energies of the particle at $x$ = 1 m and $x$ = 2 m with respect to zero at $x$ = 1.5 m? (The force on the particle in the example above is $F = -ax^2$, with $a$ = 3 N/m².) Verify that the difference of potential energy is still 7 J." hint="Use the definition of the potential energy difference between two points." >}}
$(4.6\ \text{J}) - (-2.4\ \text{J}) = 7.0\ \text{J}$
===CHECKS===
(4.6 J) − (−2.4 J) = 7.0 J
{{< /selfcheck >}}
{{< /followup >}}

## Systems of Several Particles

In general, a system of interest could consist of several particles. The difference in the potential energy of the system is the negative of the work done by gravitational or elastic forces, which, as we will see in the next section ([Section 8.2 Conservative and Non-Conservative Forces](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces/)), are conservative forces. The potential energy difference depends only on the initial and final positions of the particles, and on some parameters that characterize the interaction (like mass for gravity or the spring constant for a Hooke’s law force).

It is important to remember that potential energy is a property of the interactions between objects in a chosen system, and not just a property of each object. This is especially true for electric forces, although in the examples of potential energy we consider below, parts of the system are either so big (like Earth, compared to an object on its surface) or so small (like a massless spring), that the changes those parts undergo are negligible when included in the system.

## Types of Potential Energy

For each type of interaction present in a system, you can label a corresponding type of potential energy. The total potential energy of the system is the sum of the potential energies of all the types. (This follows from the additive property of the dot product in the expression for the work done.) Let’s look at some specific examples of types of potential energy discussed in [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/). First, we consider each of these forces when acting separately, and then when both act together.

*Source note:* [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/) finds the work done by gravity and by a spring; the potential energies that go with them are found in this section.

### Gravitational potential energy near Earth’s surface

The system of interest consists of our planet, Earth, and one or more particles near its surface (or bodies small enough to be considered as particles, compared to Earth). The gravitational force on each particle (or body) is just its weight $mg$ near the surface of Earth, acting vertically down. According to Newton’s third law, each particle exerts a force on Earth of equal magnitude but in the opposite direction. Newton’s second law tells us that the magnitude of the acceleration produced by each of these forces on Earth is $mg$ divided by Earth’s mass. Since the ratio of the mass of any ordinary object to the mass of Earth is vanishingly small, the motion of Earth can be completely neglected. Therefore, we consider this system to be a group of single-particle systems, subject to the uniform gravitational force of Earth.

In [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/), the work done on a body by Earth’s uniform gravitational force, near its surface, depended on the mass of the body, the acceleration due to gravity, and the difference in height the body traversed, as given by that section’s equation for the work done by gravity. By definition, this work is the negative of the difference in the gravitational potential energy, so that difference is

$$\Delta U = -W_{AB} = mg(y_B - y_A)$$

You can see from this that the gravitational potential energy function, near Earth’s surface, is

{{< equationbox >}}
$$U(y) = mgy + \text{const}$$
{{< /equationbox >}}

You can choose the value of the constant, as described in the discussion of the potential energy function in terms of an arbitrary constant; however, for solving most problems, the most convenient constant to choose is zero for when $y = 0$, which is the lowest vertical position in the problem.

*Source note:* this choice is convenient, but $y = 0$ is not always the lowest point of a problem: in the example of the hiker below, sea level is under it, and in the example of the vertical mass-spring system it is the highest point.

**Example.** *Gravitational Potential Energy of a Hiker.* The summit of Great Blue Hill in Milton, MA, is 147 m above its base and has an elevation above sea level of 195 m (shown in the figure below). (Its Native American name, *Massachusett*, was adopted by settlers for naming the Bay Colony and state near its location.) A 75-kg hiker ascends from the base to the summit. What is the gravitational potential energy of the hiker-Earth system with respect to zero gravitational potential energy at base height, when the hiker is (a) at the base of the hill, (b) at the summit, and (c) at sea level, afterward?

{{< mediafigure src="physics-1/CNX_UPhysics_08_01_GrBlueHill" kind="diagram" alt="A low, wide hill in profile, with three dashed horizontal lines. The highest, level with the top of the hill, is labeled “Summit (195 m above sea level)”. The middle one, along the foot of the hill, is labeled “Base”. The lowest, along the bottom of a brown band of ground under the hill, is labeled “Sea level”. A vertical double-headed arrow labeled 147 m runs between the summit line and the base line." >}}
Sketch of the profile of Great Blue Hill, Milton, MA. The altitudes of the three levels are indicated.
{{< /mediafigure >}}

**Strategy.** First, we need to pick an origin for the $y$-axis and then determine the value of the constant that makes the potential energy zero at the height of the base. Then, we can determine the potential energies from the gravitational potential energy function above, based on the relationship between the zero potential energy height and the height at which the hiker is located.

**Solution.** (a) Let’s choose the origin for the $y$-axis at base height, where we also want the zero of potential energy to be. This choice makes the constant equal to zero and

$$U(\text{base}) = U(0) = 0$$

(b) At the summit, $y$ = 147 m, so

$$\begin{aligned} U(\text{summit}) &= U(147\ \text{m}) = mgh \\ &= (75 \times 9.8\ \text{N})(147\ \text{m}) \\ &= 108\ \text{kJ} \end{aligned}$$

(c) At sea level, $y = (147 - 195)\ \text{m} = -48\ \text{m}$, so

$$\begin{aligned} U(\text{sea-level}) &= (75 \times 9.8\ \text{N})(-48\ \text{m}) \\ &= -35.3\ \text{kJ} \end{aligned}$$

**Significance.** Besides illustrating the use of the equations above for the difference in gravitational potential energy and for the gravitational potential energy function, the values of gravitational potential energy we found are reasonable. The gravitational potential energy is higher at the summit than at the base, and lower at sea level than at the base. Gravity does work on you on your way up, too! It does negative work and not quite as much (in magnitude), as your muscles do. But it certainly does work. Similarly, your muscles do work on your way down, as negative work. The numerical values of the potential energies depend on the choice of zero of potential energy, but the physically meaningful differences of potential energy do not. [Note that since the equation for the potential energy function in terms of an arbitrary constant is a difference, the numerical values do not depend on the origin of coordinates.]

{{< fillin
  question="What are the values of the gravitational potential energy of the hiker at the base, summit, and sea level, with respect to a sea-level zero of potential energy? (The hiker in the example above has a mass of 75 kg, and the summit is 147 m above the base and 195 m above sea level.) Use $g$ = 9.80 m/s². Enter the potential energy at the base, in kilojoules."
  answer="35"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$35\ \text{kJ}$"
  hint="Use the gravitational potential energy function, with the origin of the $y$-axis at the level where the question sets the zero."
>}}

{{< fillin
  question="What are the values of the gravitational potential energy of the hiker at the base, summit, and sea level, with respect to a sea-level zero of potential energy? (The hiker in the example above has a mass of 75 kg, and the summit is 147 m above the base and 195 m above sea level.) Use $g$ = 9.80 m/s². Enter the potential energy at the summit, in kilojoules."
  answer="140"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$140\ \text{kJ}$"
  hint="Use the gravitational potential energy function, with the origin of the $y$-axis at the level where the question sets the zero."
>}}

{{< fillin
  question="What are the values of the gravitational potential energy of the hiker at the base, summit, and sea level, with respect to a sea-level zero of potential energy? (The hiker in the example above has a mass of 75 kg, and the summit is 147 m above the base and 195 m above sea level.) Enter the potential energy at sea level, in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Use the gravitational potential energy function, with the origin of the $y$-axis at the level where the question sets the zero."
>}}

### Elastic potential energy

In [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/), we saw that the work done by a perfectly elastic spring, in one dimension, depends only on the spring constant and the squares of the displacements from the unstretched position, as given in that section’s equation for the work done by the spring force. This work involves only the properties of a Hooke’s law interaction and not the properties of real springs and whatever objects are attached to them. Therefore, we can define the difference of elastic potential energy for a spring force as the negative of the work done by the spring force in this equation, before we consider systems that embody this type of force. Thus,

$$\Delta U = -W_{AB} = \frac{1}{2}k(x_B^2 - x_A^2)$$

where the object travels from point $A$ to point $B$. The potential energy function corresponding to this difference is

{{< equationbox >}}
$$U(x) = \frac{1}{2}kx^2 + \text{const}$$
{{< /equationbox >}}

If the spring force is the only force acting, it is simplest to take the zero of potential energy at $x = 0$, when the spring is at its unstretched length. Then, the constant in the elastic potential energy function above is zero. (Other choices may be more convenient if other forces are acting.)

**Example.** *Spring Potential Energy.* A system contains a perfectly elastic spring, with an unstretched length of 20 cm and a spring constant of 4 N/cm. (a) How much elastic potential energy does the spring contribute when its length is 23 cm? (b) How much more potential energy does it contribute if its length increases to 26 cm?

**Strategy.** When the spring is at its unstretched length, it contributes nothing to the potential energy of the system, so we can use the elastic potential energy function above with the constant equal to zero. The value of $x$ is the length minus the unstretched length. When the spring is expanded, the spring’s displacement or difference between its relaxed length and stretched length should be used for the $x$-value in calculating the potential energy of the spring.

**Solution.** (a) The displacement of the spring is $x = 23\ \text{cm} - 20\ \text{cm} = 3\ \text{cm}$, so the contributed potential energy is ${U = \frac{1}{2}kx^2 = \frac{1}{2}(4\ \text{N/cm})(3\ \text{cm})^2 = 0.18\ \text{J}}$.

(b) When the spring’s displacement is $x = 26\ \text{cm} - 20\ \text{cm} = 6\ \text{cm}$, the potential energy is ${U = \frac{1}{2}kx^2 = \frac{1}{2}(4\ \text{N/cm})(6\ \text{cm})^2 = 0.72\ \text{J}}$, which is a 0.54-J increase over the amount in part (a).

**Significance.** Calculating the elastic potential energy and potential energy differences from the elastic potential energy function involves solving for the potential energies based on the given lengths of the spring. Since $U$ depends on $x^2$, the potential energy for a compression (negative $x$) is the same as for an extension of equal magnitude.

{{< fillin
  question="When the length of the spring in the example above changes from an initial value of 22.0 cm to a final value, the elastic potential energy it contributes changes by 0.0800 J. (The spring in the example above has an unstretched length of 20 cm and a spring constant of 4 N/cm.) The spring is still stretched at its final length. Find the final length. Enter the final length in centimeters."
  answer="23"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$23\ \text{cm}$"
  hint="Use the equation for the difference of elastic potential energy, with each displacement measured from the unstretched length and with units that agree."
>}}

### Gravitational and elastic potential energy

A simple system embodying both gravitational and elastic types of potential energy is a one-dimensional, vertical mass-spring system. This consists of a massive particle (or block), hung from one end of a perfectly elastic, massless spring, the other end of which is fixed, as illustrated in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_08_01_VertM-S_new" kind="diagram" alt="Three drawings, side by side, of a block labeled m hanging from a spring that is fixed to a ceiling. At the left, block A hangs from a spring with its coils close together, and a dashed line at the top of the block is labeled y = 0. In the middle, block B hangs lower, from a longer spring. At the right, block C hangs lowest, from the longest spring." >}}
A vertical mass-spring system, with the positive $y$-axis pointing upward. The mass is initially at an unstretched spring length, point A. Then it is released, expanding past point B to point C, where it comes to a stop.
{{< /mediafigure >}}

First, let’s consider the potential energy of the system. We need to define the constant in the gravitational potential energy function above. Often, the ground is a suitable choice for when the gravitational potential energy is zero; however, in this case, the highest point or when $y = 0$ is a convenient location for zero gravitational potential energy. Note that this choice is arbitrary, and the problem can be solved correctly even if another choice is picked.

We must also define the elastic potential energy of the system and the corresponding constant, as detailed in the elastic potential energy function above. This is where the spring is unstretched, or at the $y = 0$ position.

If we consider that the total energy of the system is conserved, then the energy at point A equals point C. The block is placed just on the spring so its initial kinetic energy is zero. By the setup of the problem discussed previously, both the gravitational potential energy and elastic potential energy are equal to zero. Therefore, the initial energy of the system is zero. When the block arrives at point C, its kinetic energy is zero. However, it now has both gravitational potential energy and elastic potential energy. Therefore, we can solve for the distance $y$ that the block travels before coming to a stop:

$$\begin{aligned} K_\text{A} + U_\text{A} &= K_\text{C} + U_\text{C} \\[6pt] 0 &= 0 + mgy_\text{C} + \frac{1}{2}k(y_\text{C})^2 \\[6pt] y_\text{C} &= \frac{-2mg}{k} \end{aligned}$$

{{< mediafigure src="physics-1/CNX_UPhysics_08_01_Bungee" kind="photo" alt="A person in a dark T-shirt and shorts in midair against a clear blue sky, leaning head up and to the right with both arms spread. Straps around the ankles join at a red connector, and from it a thick, pale cord hangs down in a slack curve that rises again to the left edge of the picture." >}}
A bungee jumper transforms gravitational potential energy at the start of the jump into elastic potential energy at the bottom of the jump.
{{< /mediafigure >}}

**Example.** *Potential Energy of a Vertical Mass-Spring System.* A block weighing 1.2 N is hung from a spring with a spring constant of 6.0 N/m, as shown in the figure of the vertical mass-spring system above. (a) What is the maximum expansion of the spring, as seen at point C? (b) What is the total potential energy at point B, halfway between A and C? (c) What is the speed of the block at point B?

**Strategy.** In part (a) we calculate the distance $y_\text{C}$ as discussed in the previous text. Then in part (b), we use half of the $y$ value to calculate the potential energy at point B using the equations above for the differences in gravitational and in elastic potential energy. This energy must be equal to the negative of the kinetic energy, given by the equation in [Section 7.2 Kinetic Energy](/physical-sciences/physics-1/07-work-and-kinetic-energy/02-kinetic-energy/), at point B since the initial energy of the system is zero. By calculating the kinetic energy at point B, we can now calculate the speed of the block at point B.

*Source note:* the source says that this energy must be equal to the kinetic energy; the two add to zero, so one is the negative of the other.

**Solution.** (a) Since the total energy of the system is zero at point A as discussed previously, the maximum expansion of the spring is calculated to be:

$$\begin{aligned} y_\text{C} &= \frac{-2mg}{k} \\[6pt] y_\text{C} &= \frac{-2(1.2\ \text{N})}{(6.0\ \text{N/m})} = -0.40\ \text{m} \end{aligned}$$

*Source note:* −0.40 m is the coordinate $y_\text{C}$ of the block at point C; the expansion of the spring is its size, 0.40 m.

(b) The position of $y_\text{B}$ is half of the position at $y_\text{C}$ or $y_\text{B} = y_\text{C}/2 = -mg/k$. The total potential energy at point B would therefore be:

$$\begin{aligned} U_\text{B} &= mg(y_\text{C}/2) + \frac{1}{2}k(y_\text{C}/2)^2 \\[6pt] U_\text{B} &= mg(-mg/k) + \left(\frac{1}{2}\right)k(-mg/k)^2 \\[6pt] U_\text{B} &= -(mg)^2/(2k) \\[6pt] U_\text{B} &= (1.2\ \text{N})(-0.20\ \text{m}) \\ &\quad + \frac{1}{2}(6\ \text{N/m})(-0.20\ \text{m})^2 \\[6pt] U_\text{B} &= -0.12\ \text{J} \end{aligned}$$

where we have used $y_\text{C} = -2mg/k$ from part (a).

(c) The mass of the block is the weight divided by gravity.

$$m = \frac{F_\text{w}}{g} = \frac{1.2\ \text{N}}{9.8\ \text{m/s}^2} = 0.12\ \text{kg}$$

The kinetic energy at point B therefore is 0.12 J because the total energy is zero. Therefore, the speed of the block at point B is equal to

$$\begin{aligned} K &= \frac{1}{2}mv^2 \\[6pt] v &= \sqrt{\frac{2K}{m}} = \sqrt{\frac{2(0.12\ \text{J})}{(0.1224\ \text{kg})}} \\[6pt] &= 1.4\ \text{m/s} \end{aligned}$$

*Source note:* the source rounds the mass of the block before it uses it again. Here the step that uses the mass prints it with the digits that are carried, and only the result is rounded; the result is the same.

**Significance.** Even though the potential energy due to gravity is relative to a chosen zero location, the maximum expansion and the speed would be the same if the zero energy points were chosen at different locations.

*Source note:* the source says that “the solutions to this problem” would be the same; the total potential energy in part (b) does depend on where the zeros are chosen.

{{< multiplechoice
  question="Suppose the mass in the example above is doubled while keeping all other conditions the same. Would the maximum expansion of the spring increase, decrease, or remain the same?"
  answer="increase"
  hint="Work through the example’s solution in letters, and see how each result depends on the mass."
>}}
increase
decrease
remain the same
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose the mass in the example above is doubled while keeping all other conditions the same. Would the speed at point B be larger, smaller, or the same compared to the original mass?"
  answer="larger"
  hint="Work through the example’s solution in letters, and see how each result depends on the mass."
>}}
larger
smaller
the same
{{< /multiplechoice >}}

{{< selfcheck question="Suppose the mass in the example above is doubled while keeping all other conditions the same. Would the maximum expansion of the spring increase, decrease, or remain the same? Would the speed at point B be larger, smaller, or the same compared to the original mass? Give the reason for your answer." hint="Work through the example’s solution in letters, and see how each result depends on the mass." >}}
The maximum expansion increases, and the speed at point B is larger. The block is released from rest at the unstretched length, so the block stops where the total potential energy is zero again: $\frac{1}{2}ky_\text{C}^2 + mgy_\text{C} = 0$, or $y_\text{C} = -\frac{2mg}{k}$, which doubles when the mass doubles. Point B is halfway down, where the same balance of energies gives $v_\text{B} = g\sqrt{\frac{m}{k}}$, so the speed there grows with the mass, by a factor of $\sqrt{2}$.

*Source note:* the source’s question names an equation that has no mass in it; the block and point B are those of the example. The source’s answer gives no reply on the speed, and its reason speaks of a force that pulls the block down, where the block is released; the reply on the speed and the reason are added here.
===CHECKS===
the maximum expansion increases
the speed at point B is larger
the block stops where the total potential energy is zero again
the speed there grows with the mass
{{< /selfcheck >}}

*Source note:* the stem of the item above leaves out one word that the source prints by mistake.

{{< callout type="info" >}}
**Interactive**

Engage the [simulation](https://openstax.org/l/21conenerskat) to learn about conservation of energy with a skater! Build tracks, ramps and jumps for the skater and view the kinetic energy, potential energy and friction as he moves. You can also take the skater to different planets or even space!
{{< /callout >}}

A sample chart of a variety of energies is shown in the table below to give you an idea about typical energy values associated with certain events. Some of these are calculated using kinetic energy, whereas others are calculated by using quantities found in a form of potential energy that may not have been discussed at this point.

**Energy of Various Objects and Phenomena**

| Object/phenomenon | Energy in joules |
|---|---|
| Big Bang | $10^{68}$ |
| Annual world energy use | $4.0 \times 10^{20}$ |
| Large fusion bomb (9 megaton) | $3.8 \times 10^{16}$ |
| Hiroshima-size fission bomb (10 kiloton) | $4.2 \times 10^{13}$ |
| 1 barrel crude oil | $5.9 \times 10^{9}$ |
| 1 metric ton TNT | $4.2 \times 10^{9}$ |
| 1 gallon of gasoline | $1.2 \times 10^{8}$ |
| Daily adult food intake (recommended) | $1.2 \times 10^{7}$ |
| 1000-kg car at 90 km/h | $3.1 \times 10^{5}$ |
| Tennis ball at 100 km/h | 22 |
| Mosquito ($10^{-2}$ g at 0.5 m/s) | $1.3 \times 10^{-6}$ |
| Single electron in a TV tube beam | $4.0 \times 10^{-15}$ |
| Energy to break one DNA strand | $10^{-19}$ |
| 1 kg hydrogen (fusion to helium) | $6.4 \times 10^{14}$ |
| 1 kg uranium (nuclear fission) | $8.0 \times 10^{13}$ |

*Source note:* the best estimate of the yield of the Hiroshima bomb is 15 kilotons, or about $6.3 \times 10^{13}$ J ([Los Alamos report LA-8819](https://www.osti.gov/biblio/1489669)), where the table has 10 kilotons, and the world’s annual energy use [has grown](https://ourworldindata.org/energy-production-consumption) since the source’s figure was given.

## Summary

- For a single-particle system, the difference of potential energy is the opposite of the work done by the conservative forces acting on the particle as it moves from one position to another.
- Since only differences of potential energy are physically meaningful, the zero of the potential energy function can be chosen at a convenient location.
- The potential energies for Earth’s constant gravity, near its surface, and for a Hooke’s law force are linear and quadratic functions of position, respectively.

*Source note:* the first point above says “the forces acting on the particle” in the source; the work done by friction, for example, is not part of a difference of potential energy.

## Key terms

- **potential energy** — function of position, energy possessed by an object relative to the system considered.
- **potential energy difference** — negative of the work done acting between two points in space.

## Practice

### Relate the difference of potential energy to work done on a particle for a system without friction or air drag

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. What is the kinetic energy of the ball as it leaves the hand? Enter the kinetic energy in joules."
  answer="0.068"
  accept="0.067"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.068\ \text{J}$"
  hint="Use the equation for kinetic energy, with the mass in the SI unit."
>}}

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. How much work is done by the gravitational force during the ball’s rise to its peak? Enter the work in joules."
  answer="-0.068"
  accept="-0.067"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.068\ \text{J}$"
  hint="Ask what the ball’s kinetic energy is at its peak, then use the equation that relates the changes in kinetic and potential energy and the definition of the potential energy difference."
>}}

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. What is the change in the gravitational potential energy of the ball during the rise to its peak? Enter the change in potential energy in joules."
  answer="0.068"
  accept="0.067"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.068\ \text{J}$"
  hint="Ask what the ball’s kinetic energy is at its peak, then use the equation that relates the changes in kinetic and potential energy and the definition of the potential energy difference."
>}}

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. If the gravitational potential energy is taken to be zero at the point where it leaves your hand, what is the gravitational potential energy when it reaches the maximum height? Enter the potential energy in joules."
  answer="0.068"
  accept="0.067"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.068\ \text{J}$"
  hint="Ask what the ball’s kinetic energy is at its peak, then use the equation that relates the changes in kinetic and potential energy and the definition of the potential energy difference."
>}}

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. What if the gravitational potential energy is taken to be zero at the maximum height the ball reaches, what would the gravitational potential energy be when it leaves the hand? Enter the potential energy in joules."
  answer="-0.068"
  accept="-0.067"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.068\ \text{J}$"
  hint="Ask what the ball’s kinetic energy is at its peak, then use the equation that relates the changes in kinetic and potential energy and the definition of the potential energy difference."
>}}

{{< fillin
  question="A cat’s crinkle ball toy of mass 15 g is thrown straight up with an initial speed of 3 m/s. Assume in this problem that air drag is negligible. What is the maximum height the ball reaches? Use $g$ = 9.80 m/s². Enter the maximum height in centimeters."
  answer="46"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$46\ \text{cm}$"
  hint="Use the equation that relates the changes in kinetic and potential energy, with the gravitational potential energy difference written in terms of the height."
>}}

{{< textin
  question="Complete the sentence from the Systems of Several Particles subsection, on what a difference of potential energy depends on: “The potential energy difference depends only on the initial and final ________ of the particles, and on some parameters that characterize the interaction (like mass for gravity or the spring constant for a Hooke’s law force).”"
  answer="positions"
  accept="locations|coordinates|places"
  hint="Reread the Systems of Several Particles subsection."
>}}

### Explain the meaning of the zero of the potential energy function for a system

{{< selfcheck question="The kinetic energy of a system must always be positive or zero. Explain whether this is true for the potential energy of a system." hint="Think about what fixes the value of a potential energy, in the Potential Energy Basics subsection." >}}
The potential energy of a system can be negative because its value is relative to a defined point.
===CHECKS===
the potential energy of a system can be negative
its value is relative to a defined point
{{< /selfcheck >}}

{{< fillin
  question="A camera weighing 10 N falls from a small drone hovering 20 m overhead and enters free fall. What is the gravitational potential energy change of the camera from the drone to the ground if you take a reference point of the ground being zero gravitational potential energy? Take the drone to be 20 m above the ground. Enter the change in potential energy in joules."
  answer="-200"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-200\ \text{J}$"
  hint="Use the gravitational potential energy function near Earth’s surface, in which $mg$ is the weight, with its constant chosen so that the function is zero at the reference point."
>}}

{{< fillin
  question="A camera weighing 10 N falls from a small drone hovering 20 m overhead and enters free fall. What is the gravitational potential energy change of the camera from the drone to the ground if you take a reference point of the drone being zero gravitational potential energy? Take the drone to be 20 m above the ground. Enter the change in potential energy in joules."
  answer="-200"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-200\ \text{J}$"
  hint="Use the gravitational potential energy function near Earth’s surface, in which $mg$ is the weight, with its constant chosen so that the function is zero at the reference point."
>}}

{{< fillin
  question="A camera weighing 10 N falls from a small drone hovering 20 m overhead and enters free fall. What is the gravitational potential energy of the camera before it falls from the drone if the reference point of zero gravitational potential energy is taken to be a second person looking out of a building 30 m from the ground? Take the drone to be 20 m above the ground. Enter the potential energy in joules."
  answer="-100"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-100\ \text{J}$"
  hint="Use the gravitational potential energy function near Earth’s surface, in which $mg$ is the weight, with its constant chosen so that the function is zero at the reference point."
>}}

{{< fillin
  question="A camera weighing 10 N falls from a small drone hovering 20 m overhead and enters free fall. What is the gravitational potential energy of the camera after the camera lands on the ground if the reference point of zero gravitational potential energy is taken to be a second person looking out of a building 30 m from the ground? Take the drone to be 20 m above the ground. Enter the potential energy in joules."
  answer="-300"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-300\ \text{J}$"
  hint="Use the gravitational potential energy function near Earth’s surface, in which $mg$ is the weight, with its constant chosen so that the function is zero at the reference point."
>}}

### Calculate and apply the gravitational potential energy for an object near Earth’s surface and the elastic potential energy of a mass-spring system

{{< selfcheck question="Describe the gravitational potential energy transfers and transformations for a javelin, starting from the point at which an athlete picks up the javelin and ending when the javelin is stuck into the ground after being thrown." hint="Choose a zero of gravitational potential energy, then follow the height of the javelin through the throw and compare its height at the end with its height as it is released." >}}
If the reference point of the ground is zero gravitational potential energy, the javelin first increases its gravitational potential energy, followed by a decrease in its gravitational potential energy as it is thrown until it hits the ground. The overall change in gravitational potential energy of the javelin is zero unless the center of mass of the javelin is lower than from where it is initially thrown, and therefore would have slightly less gravitational potential energy.

*Source note:* the source’s answer compares the javelin’s final height with its height where it is thrown, not with its height where it is picked up, which is where the question starts.
===CHECKS===
the javelin first increases its gravitational potential energy, followed by a decrease in its gravitational potential energy as it is thrown until it hits the ground
the overall change in gravitational potential energy of the javelin is zero unless the center of mass of the javelin is lower than from where it is initially thrown
{{< /selfcheck >}}

{{< selfcheck question="What is the dominant factor that affects the speed of an object that started from rest down a frictionless incline if the only work done on the object is from gravitational forces?" hint="Write the equation that relates the changes in kinetic and potential energy for the object, and see which quantities stay in it." >}}
The dominant factor is the vertical height from the ground to the object.
===CHECKS===
the dominant factor is the vertical height from the ground to the object
{{< /selfcheck >}}

{{< fillin
  question="Using values from the table of energies above (at the end of the Gravitational and elastic potential energy subsection), how many DNA molecules could be broken by the energy carried by a single electron in the beam of an old-fashioned TV tube? (These electrons were not dangerous in themselves, but they did create dangerous X-rays. Later-model tube TVs had shielding that absorbed X-rays before they escaped and exposed viewers.) Enter the number of DNA molecules."
  answer="4.0\times10^{4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.0 \times 10^{4}$"
  hint="Find two energies in the table: the one a single electron in a TV tube beam carries, and the one that breaks one DNA strand."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 8.1: Potential Energy of a System](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its four boxed equations kept in boxes, its axis letters and quantity symbols set as math in running text, and the subscripts A, B, and C of the vertical mass-spring system set upright; long equations broken into aligned rows to fit the column, with the words the source sets inside one of them moved below it; one typo corrected, a stray equals sign after the expression for the height of point B in the last example; cross-references to numbered equations, figures, examples, and the table replaced by describing phrases, and each reference to another section of this book linked to that section’s page; the four worked examples set as prose, with the parts the source titles; in the example on the basic properties of potential energy, the value at the starting point, the equation that fixes the constant, and the two energies named in the Significance corrected, with three Source notes; in the example on the vertical mass-spring system, the relation between the potential and kinetic energy at point B and the sentence on what the choice of zeros leaves unchanged corrected, and the mass of the block printed with the digits carried in the step that uses it, each with a Source note, and a Source note added on the sign of the value found for point C; the first Summary point corrected, with a Source note; Source notes added on the football drawing, on the reference to Section 7.1 for types of potential energy, on the choice of the level of zero height, and, under the table of energies, on the Hiroshima bomb and the world’s energy use; the chapter on motion in two and three dimensions named in a phrase; the four figures re-encoded as WebP, with alt text written from the artwork; the embedded skater simulation given as a link; the four Check Your Understanding questions adapted as six fill-ins, two multiple-choice items, and two self-checks where the source prints them, without their label, their printed answers serving as the keys rather than appearing as text, one item per question and per quantity asked, with a sentence added after each fill-in’s stem naming what to enter; data of the examples restated in parentheses in the first three of those questions, and a sentence added to the spring question saying that the spring is still stretched; the first question’s check of the difference written with the figures of the two items before it and held in a follow-up, which appears only when the fill-in before it is answered correctly; in the question on the doubled mass, a stray word dropped, with a Source note, the example named where the source names a numbered equation, a sentence asking for the reason added to the self-check’s stem, and the reply on the speed and the reason written for this page, with a Source note; the six end-of-section exercises the source keys (three Conceptual Questions and three Problems) adapted into the interactive Practice block as 11 fill-ins and three self-checks, one item per lettered part, each with the exercise’s lead-in and any condition its parts share, and with a sentence added after each fill-in’s stem naming what to enter; a sentence added to each camera question saying how high the drone is above the ground; a phrase added to the question on DNA molecules saying where its table stands; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the model answer on the incline, a phrase in the source, written as a sentence in the question’s own words; a Source note added inside the model answer on the javelin; one text-recall item added, a cloze on a sentence of the Systems of Several Particles subsection, since no keyed exercise or Check Your Understanding question asks about that subsection; and the five end-of-section exercises the source prints no answer for omitted.</small>
