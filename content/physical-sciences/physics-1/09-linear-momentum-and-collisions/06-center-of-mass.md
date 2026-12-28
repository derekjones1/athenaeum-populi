---
title: Center of Mass
description: >-
  Internal and external forces on an extended object, the center of mass of a
  system of particles and of a continuous object, and the motion of the
  center of mass when momentum is conserved — adapted from OpenStax
  University Physics Volume 1, Section 9.6.
source_section: "9.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning and usefulness of the concept of center of mass
- Calculate the center of mass of a given system
- Apply the center of mass concept in two and three dimensions
- Calculate the velocity and acceleration of the center of mass
{{< /callout >}}

We have been avoiding an important issue up to now: When we say that an object moves (more correctly, accelerates) in a way that obeys Newton’s second law, we have been ignoring the fact that all objects are actually made of many constituent particles. A car has an engine, steering wheel, seats, passengers; a football is leather and rubber surrounding air; a brick is made of atoms. There are many different types of particles, and they are generally not distributed uniformly in the object. How do we include these facts into our calculations?

Then too, an extended object might change shape as it moves, such as a water balloon or a cat falling (shown in the figure below). This implies that the constituent particles are applying internal forces on each other, in addition to the external force that is acting on the object as a whole. We want to be able to handle this, as well.

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_Cat" kind="diagram" eager="true" alt="An engraving: two rows of images of a white cat falling, in order from left to right. In the top row, of 10 images, a pair of hands reaching down from a rail holds the cat upside down by its feet and then lets it go, and the cat turns over in the air. In the bottom row, of nine images, the cat is right side up with its legs reaching down, and in the last images it stands on the ground with its tail raised." >}}
As the cat falls, its body performs complicated motions so it can land on its feet, but one point in the system moves with the simple uniform acceleration of gravity.
{{< /mediafigure >}}

The problem before us, then, is to determine what part of an extended object is obeying Newton’s second law when an external force is applied and to determine how the motion of the object as a whole is affected by both the internal and external forces.

Be warned: To treat this new situation correctly, we must be rigorous and completely general. We won’t make any assumptions about the nature of the object, or of its constituent particles, or either the internal or external forces. Thus, the arguments will be complex.

## Internal and External Forces

Suppose we have an extended object of mass $M$, made of $N$ interacting particles. Let’s label their masses as $m_j$, where $j = 1, 2, 3, \ldots, N$. Note that

$$M = \sum_{j=1}^{N} m_j$$

If we apply some net **external force** $\vec{\mathbf{F}}_\text{ext}$ on the object, every particle experiences some “share” or some fraction of that external force. Let:

$$\begin{aligned} \vec{\mathbf{f}}_j^{\,\text{ext}} = {} &\text{the fraction of the external force} \\ &\text{that the } j\text{th particle experiences} \end{aligned}$$

Notice that these fractions of the total force are not necessarily equal; indeed, they virtually never are. (They *can* be, but they usually aren’t.) In general, therefore,

$$\vec{\mathbf{f}}_1^{\,\text{ext}} \ne \vec{\mathbf{f}}_2^{\,\text{ext}} \ne \cdots \ne \vec{\mathbf{f}}_N^{\,\text{ext}}$$

Next, we assume that each of the particles making up our object can interact with (apply forces on) every other particle of the object. We won’t try to guess what kind of forces they are; but since these forces are the result of particles of the object acting on other particles of the same object, we refer to them as **internal forces** $\vec{\mathbf{f}}_j^{\,\text{int}}$; thus:

$\vec{\mathbf{f}}_j^{\,\text{int}}$ = the net internal force that the $j$th particle experiences from all the other particles that make up the object.

Now, the *net* force, internal plus external, on the $j$th particle is the vector sum of these:

$$\vec{\mathbf{f}}_j = \vec{\mathbf{f}}_j^{\,\text{int}} + \vec{\mathbf{f}}_j^{\,\text{ext}}$$

where again, this is for all $N$ particles; $j = 1, 2, 3, \ldots, N$.

As a result of this fractional force, the momentum of each particle gets changed:

$$\begin{aligned} \vec{\mathbf{f}}_j &= \frac{d\vec{\mathbf{p}}_j}{dt} \\[6pt] \vec{\mathbf{f}}_j^{\,\text{int}} + \vec{\mathbf{f}}_j^{\,\text{ext}} &= \frac{d\vec{\mathbf{p}}_j}{dt} \end{aligned}$$

The net force $\vec{\mathbf{F}}$ on the *object* is the vector sum of these forces:

$$\begin{aligned} \vec{\mathbf{F}}_\text{net} &= \sum_{j=1}^{N} \left(\vec{\mathbf{f}}_j^{\,\text{int}} + \vec{\mathbf{f}}_j^{\,\text{ext}}\right) \\ &= \sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{int}} + \sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{ext}} \end{aligned}$$

This net force changes the momentum of the object as a whole, and the net change of momentum of the object must be the vector sum of all the individual changes of momentum of all of the particles:

$$\vec{\mathbf{F}}_\text{net} = \sum_{j=1}^{N} \frac{d\vec{\mathbf{p}}_j}{dt}$$

Combining the two equations above for $\vec{\mathbf{F}}_\text{net}$ gives

$$\sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{int}} + \sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{ext}} = \sum_{j=1}^{N} \frac{d\vec{\mathbf{p}}_j}{dt}$$

Let’s now think about these summations. First consider the internal forces term; remember that each $\vec{\mathbf{f}}_j^{\,\text{int}}$ is the force on the $j$th particle from the other particles in the object. But by Newton’s third law, for every one of these forces, there must be another force that has the same magnitude, but the opposite sign (points in the opposite direction). These forces do not cancel; however, that’s not what we’re doing in the summation. Rather, we’re simply *mathematically adding up* all the internal force vectors. That is, in general, the internal forces for any individual part of the object won’t cancel, but when all the internal forces are added up, the internal forces must cancel in pairs. It follows, therefore, that the sum of all the internal forces must be zero:

$$\sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{int}} = 0$$

(This argument is subtle, but crucial; take plenty of time to completely understand it.)

For the external forces, this summation is simply the total external force that was applied to the whole object:

$$\sum_{j=1}^{N} \vec{\mathbf{f}}_j^{\,\text{ext}} = \vec{\mathbf{F}}_\text{ext}$$

As a result,

{{< equationbox >}}
$$\vec{\mathbf{F}}_\text{ext} = \sum_{j=1}^{N} \frac{d\vec{\mathbf{p}}_j}{dt}$$
{{< /equationbox >}}

This is an important result. The equation in the box above tells us that the total change of momentum of the entire object (all $N$ particles) is due only to the external forces; the internal forces do not change the momentum of the object as a whole. This is why you can’t lift yourself in the air by standing in a basket and pulling up on the handles: For the system of you + basket, your upward pulling force is an internal force.

## Force and Momentum

Remember that our actual goal is to determine the equation of motion for the entire object (the entire system of particles). To that end, let’s define:

$\vec{\mathbf{p}}_\text{CM}$ = the total momentum of the system of $N$ particles (the reason for the subscript will become clear shortly)

Then we have

$$\vec{\mathbf{p}}_\text{CM} \equiv \sum_{j=1}^{N} \vec{\mathbf{p}}_j$$

and therefore the boxed equation at the end of the previous subsection can be written simply as

{{< equationbox >}}
$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$$
{{< /equationbox >}}

Since this change of momentum is caused by only the net external force, we have dropped the “ext” subscript.

This is Newton’s second law, but now for the entire extended object. If this feels a bit anticlimactic, remember what is hiding inside it: $\vec{\mathbf{p}}_\text{CM}$ is the vector sum of the momentum of (in principle) hundreds of thousands of billions of billions of particles ($6.02 \times 10^{23}$), all caused by one simple net external force—a force that you can calculate.

## Center of Mass

Our next task is to determine what part of the extended object, if any, is obeying $\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$.

It’s tempting to take the next step; does the following equation mean anything?

$$\vec{\mathbf{F}} = M\vec{\mathbf{a}}$$

If it *does* mean something (acceleration of what, exactly?), then we could write

$$M\vec{\mathbf{a}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$$

and thus

$$M\vec{\mathbf{a}} = \sum_{j=1}^{N} \frac{d\vec{\mathbf{p}}_j}{dt} = \frac{d}{dt}\sum_{j=1}^{N} \vec{\mathbf{p}}_j$$

which follows because the derivative of a sum is equal to the sum of the derivatives.

Now, $\vec{\mathbf{p}}_j$ is the momentum of the $j$th particle. Defining the positions of the constituent particles (relative to some coordinate system) as $\vec{\mathbf{r}}_j = (x_j, y_j, z_j)$, we thus have

$$\vec{\mathbf{p}}_j = m_j\vec{\mathbf{v}}_j = m_j\frac{d\vec{\mathbf{r}}_j}{dt}$$

Substituting back, we obtain

$$\begin{aligned} M\vec{\mathbf{a}} &= \frac{d}{dt}\sum_{j=1}^{N} m_j\frac{d\vec{\mathbf{r}}_j}{dt} \\[6pt] &= \frac{d^2}{dt^2}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j \end{aligned}$$

Dividing both sides by $M$ (the total mass of the extended object) gives us

{{< equationbox >}}
$$\vec{\mathbf{a}} = \frac{d^2}{dt^2}\left(\frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j\right)$$
{{< /equationbox >}}

Thus, the point in the object that traces out the trajectory dictated by the applied force in $\vec{\mathbf{F}} = M\vec{\mathbf{a}}$ is inside the parentheses in the boxed equation above.

Looking at this calculation, notice that (inside the parentheses) we are calculating the product of each particle’s mass with its position, adding all $N$ of these up, and dividing this sum by the total mass of particles we summed. This is reminiscent of an average; inspired by this, we’ll (loosely) interpret it to be the weighted average position of the mass of the extended object. It’s actually called the **center of mass** of the object. Notice that the position of the center of mass has units of meters; that suggests a definition:

{{< equationbox >}}
$$\vec{\mathbf{r}}_\text{CM} \equiv \frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j$$
{{< /equationbox >}}

So, the point that obeys $\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$ (and therefore $\vec{\mathbf{F}} = M\vec{\mathbf{a}}$ as well) is the center of mass of the object, which is located at the position vector $\vec{\mathbf{r}}_\text{CM}$.

It may surprise you to learn that there does not have to be any actual mass at the center of mass of an object. For example, a hollow steel sphere with a vacuum inside it is spherically symmetrical (meaning its mass is uniformly distributed about the center of the sphere); all of the sphere’s mass is out on its surface, with no mass inside. But it can be shown that the center of mass of the sphere is at its geometric center, which seems reasonable. Thus, there is no mass at the position of the center of mass of the sphere. (Another example is a doughnut.) The procedure to find the center of mass is illustrated in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_cm" kind="diagram" alt="Four panels, each with an x-axis and a y-axis. (a) Three balls, m₁, m₂, and m₃, with vectors r₁, r₂, and r₃ drawn to them from the origin. (b) Vectors m₁r₁, m₂r₂, and m₃r₃, each drawn from the origin in the direction of its vector in panel a. (c) The three vectors of panel b placed head to tail, starting at the origin, and a red vector, labeled m₁r₁ + m₂r₂ + m₃r₃, from the origin to the head of the last one. (d) A shorter red vector in the same direction, labeled with that sum divided by m₁ + m₂ + m₃." longdesc="Panel a: ball m₁ is in the second quadrant, ball m₂ in the first, and ball m₃ in the fourth. Vector r₁ is the shortest of the three position vectors, and vector r₂ is the longest. Panel b: vector m₁r₁ points into the second quadrant and is the longest vector of the panel. Vector m₂r₂ points into the first quadrant and vector m₃r₃ into the fourth; they are about equally long. Vector m₁r₁ is longer than r₁ in panel a, and vectors m₂r₂ and m₃r₃ are shorter than r₂ and r₃. Panel c: vector m₁r₁ starts at the origin, vector m₂r₂ starts at its head, and vector m₃r₃ starts at the head of m₂r₂. The red sum vector runs from the origin to the head of m₃r₃, in the second quadrant and close to the y-axis. Panel d: the red vector starts at the origin, points the same way as the sum in panel c, and is about half as long. No ball is drawn at its head." >}}
Finding the center of mass of a system of three different particles. (a) Position vectors are created for each object. (b) The position vectors are multiplied by the mass of the corresponding object. (c) The scaled vectors from part (b) are added together. (d) The final vector is divided by the total mass. This vector points to the center of mass of the system. Note that no mass is actually present at the center of mass of this system.
{{< /mediafigure >}}

Since $\vec{\mathbf{r}}_j = x_j\hat{\mathbf{i}} + y_j\hat{\mathbf{j}} + z_j\hat{\mathbf{k}}$, it follows that:

$$\begin{aligned} r_{\text{CM},x} &= \frac{1}{M}\sum_{j=1}^{N} m_jx_j \\[6pt] r_{\text{CM},y} &= \frac{1}{M}\sum_{j=1}^{N} m_jy_j \\[6pt] r_{\text{CM},z} &= \frac{1}{M}\sum_{j=1}^{N} m_jz_j \end{aligned}$$

and thus

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= r_{\text{CM},x}\hat{\mathbf{i}} + r_{\text{CM},y}\hat{\mathbf{j}} + r_{\text{CM},z}\hat{\mathbf{k}} \\ r_\text{CM} &= |\vec{\mathbf{r}}_\text{CM}| \\ &= \left(r_{\text{CM},x}^2 + r_{\text{CM},y}^2 + r_{\text{CM},z}^2\right)^{1/2} \end{aligned}$$

Therefore, you can calculate the components of the center of mass vector individually.

Finally, to complete the kinematics, the instantaneous velocity of the center of mass is calculated exactly as you might suspect:

{{< equationbox >}}
$$\begin{aligned} \vec{\mathbf{v}}_\text{CM} &= \frac{d}{dt}\left(\frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j\right) \\[6pt] &= \frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{v}}_j \end{aligned}$$
{{< /equationbox >}}

and this, like the position, has $x$-, $y$-, and $z$-components.

To calculate the center of mass in actual situations, we recommend the following procedure:

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Calculating the Center of Mass.*

The center of mass of an object is a position vector. Thus, to calculate it, do these steps:

1. Define your coordinate system. Typically, the origin is placed at the location of one of the particles. This is not required, however.
2. Determine the $x$, $y$, $z$-coordinates of each particle that makes up the object.
3. Determine the mass of each particle, and sum them to obtain the total mass of the object. Note that the mass of the object at the origin *must* be included in the total mass.
4. Calculate the $x$-, $y$-, and $z$-components of the center of mass vector, using the three equations above for $r_{\text{CM},x}$, $r_{\text{CM},y}$, and $r_{\text{CM},z}$.
5. If required, use the Pythagorean theorem to determine its magnitude.
{{< /callout >}}

Here are two examples that will give you a feel for what the center of mass is.

**Example.** *Center of Mass of the Earth-Moon System.* Using data from [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/), determine how far the center of mass of the Earth-moon system is from the center of Earth. Compare this distance to the radius of Earth, and comment on the result. Ignore the other objects in the solar system.

**Strategy.** We get the masses and separation distance of the Earth and moon, impose a coordinate system, and use the boxed definition of $\vec{\mathbf{r}}_\text{CM}$ with just $N$ = 2 objects. We use a subscript “e” to refer to Earth, and subscript “m” to refer to the moon.

**Solution.** Define the origin of the coordinate system as the center of Earth. Then, with just two objects, the definition of $\vec{\mathbf{r}}_\text{CM}$ becomes

$$R = \frac{m_\text{e}r_\text{e} + m_\text{m}r_\text{m}}{m_\text{e} + m_\text{m}}$$

From [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/),

$$\begin{aligned} m_\text{e} &= 5.97 \times 10^{24}\ \text{kg} \\ m_\text{m} &= 7.36 \times 10^{22}\ \text{kg} \\ r_\text{m} &= 3.84 \times 10^{8}\ \text{m} \end{aligned}$$

We defined the center of Earth as the origin, so $r_\text{e}$ = 0 m. Inserting these into the equation for $R$ gives

$$\begin{aligned} R &= \frac{\begin{aligned} &(5.97 \times 10^{24}\ \text{kg})(0\ \text{m}) \\ &\quad + (7.36 \times 10^{22}\ \text{kg})(3.84 \times 10^{8}\ \text{m}) \end{aligned}}{5.97 \times 10^{24}\ \text{kg} + 7.36 \times 10^{22}\ \text{kg}} \\[6pt] &= 4.68 \times 10^{6}\ \text{m} \end{aligned}$$

**Significance.** The radius of Earth is $6.37 \times 10^{6}$ m, so the center of mass of the Earth-moon system is $(6.37 - 4.68) \times 10^{6}\ \text{m} = 1.69 \times 10^{6}\ \text{m} = 1{,}690\ \text{km}$ (roughly 1050 miles) *below* the surface of Earth. The location of the center of mass is shown (not to scale).

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_cm_img" kind="diagram" alt="Earth is drawn centered on the origin of an x-axis and a y-axis, and the much smaller Moon is on the x-axis to the right, well away from Earth. A red arrow labeled vector R sub CM starts at the center of Earth and points to the right along the x-axis; its head is inside Earth, a little more than halfway to the edge." >}}
{{< /mediafigure >}}

*Source note:* the example above the drawing is worked here with the Moon’s distance that Appendix D of this book gives, $3.84 \times 10^{8}$ m. The source prints $3.82 \times 10^{8}$ m and, as the result, $4.64 \times 10^{6}$ m, which does not follow from it; it places the center of mass 1730 km, or roughly 1080 miles, below the surface.

{{< selfcheck question="Suppose we included the sun in the system. Approximately where would the center of mass of the Earth-moon-sun system be located? (Feel free to actually calculate it.)" hint="Take the origin at the Sun, and treat Earth and the Moon as one mass at Earth’s distance from the Sun. The masses and the distance are in Appendix D, Astronomical Data." >}}
The average radius of Earth’s orbit around the Sun is $1.496 \times 10^{11}$ m. Taking the Sun to be the origin, and noting that the mass of the Sun is approximately the same as the masses of the Sun, Earth, and Moon combined, the center of mass of the Earth + Moon system and the Sun is

$$\begin{aligned} R_\text{CM} &= \frac{m_\text{Sun}R_\text{Sun} + m_\text{em}R_\text{em}}{m_\text{Sun}} \\[6pt] &= \frac{\begin{aligned} &(1.989 \times 10^{30}\ \text{kg})(0) \\ &\quad + (5.97 \times 10^{24}\ \text{kg} \\ &\qquad + 7.36 \times 10^{22}\ \text{kg}) \\ &\qquad \times (1.496 \times 10^{11}\ \text{m}) \end{aligned}}{1.989 \times 10^{30}\ \text{kg}} \\[6pt] &= 455\ \text{km} \end{aligned}$$

Thus, the center of mass of the Sun, Earth, Moon system is 455 km from the center of the Sun.

*Source note:* the distance in the last sentence is corrected here to the result of the calculation above it; the source prints 4.6 km there.
===CHECKS===
the center of mass of the Sun, Earth, Moon system
455 km from the center of the Sun
{{< /selfcheck >}}

**Example.** *Center of Mass of a Salt Crystal.* The figure below shows a single crystal of sodium chloride—ordinary table salt. The sodium and chloride ions form a single unit, NaCl. When multiple NaCl units group together, they form a cubic lattice. The smallest possible cube (called the *unit cell*) consists of four sodium ions and four chloride ions, alternating. The length of one edge of this cube (i.e., the bond length) is $2.36 \times 10^{-10}$ m. Find the location of the center of mass of the unit cell. Specify it either by its coordinates $(r_{\text{CM},x}, r_{\text{CM},y}, r_{\text{CM},z})$, or by $r_\text{CM}$ and two angles.

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_NaCI" kind="diagram" alt="A cube-shaped lattice of balls joined by straight black lines, three balls along each edge. Larger green balls, labeled Chloride ion, alternate with smaller red balls, labeled Sodium ion, along every line. At the upper left, one small cube of the lattice, with a ball at each of its eight corners, is outlined in dashed orange lines and labeled Unit cell." >}}
A drawing of a sodium chloride (NaCl) crystal.
{{< /mediafigure >}}

*Source note:* the length that the problem above the drawing gives, $2.36 \times 10^{-10}$ m, is that of a free NaCl molecule. In the crystal, neighboring ions are $2.82 \times 10^{-10}$ m apart ([University Physics Volume 3, Section 9.3](https://openstax.org/books/university-physics-volume-3/pages/9-3-bonding-in-crystalline-solids)), and each coordinate found below would be $1.41 \times 10^{-10}$ m. The small cube of eight ions is also not the unit cell in the usual sense, the cube that repeats to build the crystal: that one has edges twice as long. In the drawing the outlined cube has a sodium ion at its lower front left corner, while the solution takes a neighboring cube, which has a chloride ion there.

**Strategy.** We can look up all the ion masses. If we impose a coordinate system on the unit cell, this will give us the positions of the ions. We can then apply the three equations above for $r_{\text{CM},x}$, $r_{\text{CM},y}$, and $r_{\text{CM},z}$ (along with the Pythagorean theorem).

**Solution.** Define the origin to be at the location of the chloride ion at the bottom left of the unit cell. The figure below shows the coordinate system.

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_unitcell" kind="diagram" alt="A cube drawn in dashed orange lines on x-, y-, and z-axes, with a ball at each of its eight corners. Four balls are green: m₁ at the origin, m₃ in the xy-plane diagonally across from the origin, m₆ directly above m₂, and m₈ directly above m₄. Four balls are red: m₂ on the x-axis, m₄ on the y-axis, m₅ on the z-axis, and m₇ directly above m₃, at the corner farthest from the origin." >}}
A single unit cell of a NaCl crystal.
{{< /mediafigure >}}

There are eight ions in this crystal, so $N$ = 8:

$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\sum_{j=1}^{8} m_j\vec{\mathbf{r}}_j$$

The mass of each of the chloride ions is

$$\begin{aligned} &35.453\ \text{u} \times \frac{1.660 \times 10^{-27}\ \text{kg}}{\text{u}} \\[6pt] &\quad = 5.885 \times 10^{-26}\ \text{kg} \end{aligned}$$

so we have

$$m_1 = m_3 = m_6 = m_8 = 5.885 \times 10^{-26}\ \text{kg}$$

For the sodium ions,

$$m_2 = m_4 = m_5 = m_7 = 3.816 \times 10^{-26}\ \text{kg}$$

The total mass of the unit cell is therefore

$$\begin{aligned} M &= (4)(5.885 \times 10^{-26}\ \text{kg}) \\ &\quad + (4)(3.816 \times 10^{-26}\ \text{kg}) \\ &= 3.880 \times 10^{-25}\ \text{kg} \end{aligned}$$

From the geometry, the locations are

$$\begin{aligned} \vec{\mathbf{r}}_1 &= 0 \\ \vec{\mathbf{r}}_2 &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{i}} \\ \vec{\mathbf{r}}_3 &= r_{3x}\hat{\mathbf{i}} + r_{3y}\hat{\mathbf{j}} \\ &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{i}} \\ &\quad + (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{j}} \\ \vec{\mathbf{r}}_4 &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{j}} \\ \vec{\mathbf{r}}_5 &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{k}} \\ \vec{\mathbf{r}}_6 &= r_{6x}\hat{\mathbf{i}} + r_{6z}\hat{\mathbf{k}} \\ &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{i}} \\ &\quad + (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{k}} \\ \vec{\mathbf{r}}_7 &= r_{7x}\hat{\mathbf{i}} + r_{7y}\hat{\mathbf{j}} + r_{7z}\hat{\mathbf{k}} \\ &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{i}} \\ &\quad + (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{j}} \\ &\quad + (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{k}} \\ \vec{\mathbf{r}}_8 &= r_{8y}\hat{\mathbf{j}} + r_{8z}\hat{\mathbf{k}} \\ &= (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{j}} \\ &\quad + (2.36 \times 10^{-10}\ \text{m})\hat{\mathbf{k}} \end{aligned}$$

Substituting:

$$\begin{aligned} &r_{\text{CM},x} = \frac{1}{M}\sum_{j=1}^{8} m_j(r_x)_j \\[6pt] &= \frac{1}{M}(m_1r_{1x} + m_2r_{2x} + m_3r_{3x} \\ &\quad + m_4r_{4x} + m_5r_{5x} + m_6r_{6x} \\ &\quad + m_7r_{7x} + m_8r_{8x}) \\[6pt] &= \frac{1}{3.8804 \times 10^{-25}\ \text{kg}} \\ &\quad \times [(5.885 \times 10^{-26}\ \text{kg})(0\ \text{m}) \\ &\quad + (3.816 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + (5.885 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + 0 + 0 \\ &\quad + (5.885 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + (3.816 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + 0] \\[6pt] &= 1.18 \times 10^{-10}\ \text{m} \end{aligned}$$

Similar calculations give $r_{\text{CM},y} = r_{\text{CM},z} = 1.18 \times 10^{-10}\ \text{m}$ (you could argue that this must be true, by symmetry, but it’s a good idea to check).

**Significance.** Although this is a great exercise to determine the center of mass given a chloride ion at the origin, in fact the origin could be chosen at any location. Therefore, there is no meaningful application of the center of mass of a unit cell beyond as an exercise.

*Source note:* two terms of the sum for $r_{\text{CM},x}$ are corrected here. The source gives the fourth ion, which is on the $y$-axis, the product of its mass and $2.36 \times 10^{-10}$ m, and gives the sixth, which has that $x$-coordinate, zero; its terms add up to $1.05 \times 10^{-10}$ m, not to the result it prints. The source also sets that component as the magnitude of a vector. As for the origin, another choice changes the coordinates of the center of mass, but not where it lies among the ions.

{{< multiplechoice
  question="Suppose you have a macroscopic salt crystal (that is, a crystal that is large enough to be visible with your unaided eye). It is made up of a *huge* number of unit cells. Is the center of mass of this crystal necessarily at the geometric center of the crystal?"
  answer="yes"
  hint="Compare the size of a unit cell with the size of the crystal, and ask how the mass is spread through it."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Suppose you have a macroscopic salt crystal (that is, a crystal that is large enough to be visible with your unaided eye). It is made up of a *huge* number of unit cells. Is the center of mass of this crystal necessarily at the geometric center of the crystal? Give the reason for your answer." hint="Compare the size of a unit cell with the size of the crystal, and ask how the mass is spread through it." >}}
On a macroscopic scale, the size of a unit cell is negligible and the crystal mass may be considered to be distributed homogeneously throughout the crystal. Thus,

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= \frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j = \frac{1}{M}\sum_{j=1}^{N} m\vec{\mathbf{r}}_j \\[6pt] &= \frac{m}{M}\sum_{j=1}^{N} \vec{\mathbf{r}}_j = \frac{Nm}{M}\frac{\sum_{j=1}^{N} \vec{\mathbf{r}}_j}{N} \end{aligned}$$

where we sum over the number $N$ of unit cells in the crystal and $m$ is the mass of a unit cell. Because $Nm = M$, we can write

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= \frac{m}{M}\sum_{j=1}^{N} \vec{\mathbf{r}}_j = \frac{Nm}{M}\frac{\sum_{j=1}^{N} \vec{\mathbf{r}}_j}{N} \\[6pt] &= \frac{1}{N}\sum_{j=1}^{N} \vec{\mathbf{r}}_j \end{aligned}$$

This is the definition of the geometric center of the crystal, so the center of mass is at the same point as the geometric center.
===CHECKS===
the size of a unit cell is negligible
the crystal mass may be considered to be distributed homogeneously throughout the crystal
the center of mass is at the same point as the geometric center
{{< /selfcheck >}}

Two crucial concepts come out of these examples:

1. As with all problems, you must define your coordinate system and origin. For center-of-mass calculations, it often makes sense to choose your origin to be located at one of the masses of your system. That choice automatically defines its distance in the definition of $\vec{\mathbf{r}}_\text{CM}$ to be zero. However, you must still include the mass of the object at your origin in your calculation of $M$, the total mass (the sum of all the $m_j$). In the Earth-moon system example, this means including the mass of Earth. If you hadn’t, you’d have ended up with the center of mass of the system being at the center of the moon, which is clearly wrong.
2. In the second example (the salt crystal), notice that there is no mass at all at the location of the center of mass. This is an example of what we stated above, that there does not have to be any actual mass at the center of mass of an object.

## Center of Mass of Continuous Objects

If the object in question has its mass distributed continuously in space, rather than as a collection of discrete particles, then $m_j \to dm$, and the summation becomes an integral:

{{< equationbox >}}
$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\int \vec{\mathbf{r}}\,dm$$
{{< /equationbox >}}

In this context, $\vec{\mathbf{r}}$ is the position vector of the mass element $dm$. To generate an integrand that can actually be calculated, you need to express the differential mass element $dm$ as a function of the mass density of the continuous object, and the position. An example will clarify this.

*Source note:* two statements about the equation in the box are corrected here. The source has “distributed uniformly” before it, but the integral holds for a density that varies as well. After it, the source calls $r$ “a characteristic dimension of the object (the radius of a sphere, the length of a long rod),” and its next sentence has “the dimension $r$” where this page has “the position”; only in the hoop below is the distance to every element the radius.

**Example.** *CM of a Uniform Thin Hoop.* Find the center of mass of a uniform thin hoop (or ring) of mass $M$ and radius $r$.

**Strategy.** First, the hoop’s symmetry suggests the center of mass should be at its geometric center. If we define our coordinate system such that the origin is located at the center of the hoop, the integral should evaluate to zero.

We replace $dm$ with an expression involving the density of the hoop and the radius of the hoop. We then have an expression we can actually integrate. Since the hoop is described as “thin,” we treat it as a one-dimensional object, neglecting the thickness of the hoop. Therefore, its density is expressed as the number of kilograms of material per meter. Such a density is called a **linear mass density**, and is given the symbol $\lambda$; this is the Greek letter “lambda,” which is the equivalent of the English letter “l” (for “linear”).

Since the hoop is described as uniform, this means that the linear mass density $\lambda$ is constant. Thus, to get our expression for the differential mass element $dm$, we multiply $\lambda$ by a differential length of the hoop, substitute, and integrate (with appropriate limits for the definite integral).

**Solution.** First, define our coordinate system and the relevant variables (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_ThinHoop" kind="diagram" alt="A thin gray hoop centered on the origin of an x-axis and a y-axis. A short piece of the hoop in the first quadrant is colored orange; a red arrow points to it from the label dm, and two marks across the hoop show its length, labeled ds. An arrow labeled r runs from the origin to the piece. The angle from the positive x-axis to this arrow is labeled θ. A dashed vertical line drops from the piece to the x-axis, and the distance from the origin to its foot is labeled x." >}}
Finding the center of mass of a uniform hoop. We express the coordinates of a differential piece of the hoop, and then integrate around the hoop.
{{< /mediafigure >}}

The center of mass is calculated with the boxed equation above:

$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\int_a^b \vec{\mathbf{r}}\,dm$$

We have to determine the limits of integration $a$ and $b$. Expressing $\vec{\mathbf{r}}$ in component form gives us

$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\int_a^b \left[(r\cos\theta)\hat{\mathbf{i}} + (r\sin\theta)\hat{\mathbf{j}}\right]dm$$

In the diagram, we highlighted a piece of the hoop that is of differential length $ds$; it therefore has a differential mass $dm = \lambda\,ds$. Substituting:

$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\int_a^b \left[(r\cos\theta)\hat{\mathbf{i}} + (r\sin\theta)\hat{\mathbf{j}}\right]\lambda\,ds$$

However, the arc length $ds$ subtends a differential angle $d\theta$, so we have

$$ds = r\,d\theta$$

and thus

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= \frac{1}{M}\int_a^b \left[(r\cos\theta)\hat{\mathbf{i}} + (r\sin\theta)\hat{\mathbf{j}}\right] \\ &\qquad \times \lambda r\,d\theta \end{aligned}$$

One more step: Since $\lambda$ is the linear mass density, it is computed by dividing the total mass by the length of the hoop:

$$\lambda = \frac{M}{2\pi r}$$

giving us

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= \frac{1}{M}\int_a^b \left[(r\cos\theta)\hat{\mathbf{i}} + (r\sin\theta)\hat{\mathbf{j}}\right] \\[6pt] &\qquad \times \left(\frac{M}{2\pi r}\right)r\,d\theta \\[6pt] &= \frac{1}{2\pi}\int_a^b \left[(r\cos\theta)\hat{\mathbf{i}} + (r\sin\theta)\hat{\mathbf{j}}\right]d\theta \end{aligned}$$

Notice that the variable of integration is now the angle $\theta$. This tells us that the limits of integration (around the circular hoop) are $\theta = 0$ to $\theta = 2\pi$, so $a = 0$ and $b = 2\pi$. Also, for convenience, we separate the integral into the $x$- and $y$-components of $\vec{\mathbf{r}}_\text{CM}$. The final integral expression is

$$\begin{aligned} \vec{\mathbf{r}}_\text{CM} &= r_{\text{CM},x}\hat{\mathbf{i}} + r_{\text{CM},y}\hat{\mathbf{j}} \\[6pt] &= \left[\frac{1}{2\pi}\int_0^{2\pi} (r\cos\theta)\,d\theta\right]\hat{\mathbf{i}} \\[6pt] &\quad + \left[\frac{1}{2\pi}\int_0^{2\pi} (r\sin\theta)\,d\theta\right]\hat{\mathbf{j}} \\[6pt] &= 0\hat{\mathbf{i}} + 0\hat{\mathbf{j}} = \vec{\mathbf{0}} \end{aligned}$$

as expected.

## Center of Mass and Conservation of Momentum

How does all this connect to conservation of momentum?

Suppose you have $N$ objects with masses $m_1, m_2, m_3, \ldots, m_N$ and initial velocities $\vec{\mathbf{v}}_1, \vec{\mathbf{v}}_2, \vec{\mathbf{v}}_3, \ldots, \vec{\mathbf{v}}_N$. The center of mass of the objects is

$$\vec{\mathbf{r}}_\text{CM} = \frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j$$

Its velocity is

$$\vec{\mathbf{v}}_\text{CM} = \frac{d\vec{\mathbf{r}}_\text{CM}}{dt} = \frac{1}{M}\sum_{j=1}^{N} m_j\frac{d\vec{\mathbf{r}}_j}{dt}$$

and thus the initial momentum of the center of mass is

$$\begin{aligned} \left[M\frac{d\vec{\mathbf{r}}_\text{CM}}{dt}\right]_\text{i} &= \sum_{j=1}^{N} m_j\frac{d\vec{\mathbf{r}}_{j,\text{i}}}{dt} \\[6pt] M\vec{\mathbf{v}}_\text{CM,i} &= \sum_{j=1}^{N} m_j\vec{\mathbf{v}}_{j,\text{i}} \end{aligned}$$

After these masses move and interact with each other, the momentum of the center of mass is

$$M\vec{\mathbf{v}}_\text{CM,f} = \sum_{j=1}^{N} m_j\vec{\mathbf{v}}_{j,\text{f}}$$

But conservation of momentum tells us that the right-hand side of both equations must be equal, which says

{{< equationbox >}}
$$M\vec{\mathbf{v}}_\text{CM,f} = M\vec{\mathbf{v}}_\text{CM,i}$$
{{< /equationbox >}}

This result implies that conservation of momentum is expressed in terms of the center of mass of the system. Notice that as an object moves through space with no net external force acting on it, an individual particle of the object may accelerate in various directions, with various magnitudes, depending on the net internal force acting on that particle at any time. (Remember, it is only the vector sum of all the internal forces that vanishes, not the internal force on a single particle.) Thus, such a particle’s momentum will not be constant—but the momentum of the entire extended object will be, in accord with the equation in the box above.

*Source note:* the source has “acting on that object” where this paragraph has “acting on that particle”; the internal forces on the whole object add up to zero.

The equation in the box above implies another important result: Since $M$ represents the mass of the entire system of particles, it is necessarily constant. (If it isn’t, we don’t have a closed system, so we can’t expect the system’s momentum to be conserved.) As a result, the same equation implies that, for a closed system,

{{< equationbox >}}
$$\vec{\mathbf{v}}_\text{CM,f} = \vec{\mathbf{v}}_\text{CM,i}$$
{{< /equationbox >}}

That is to say, *in the absence of an external force*, *the velocity of the center of mass never changes*.

You might be tempted to shrug and say, “Well yes, that’s just Newton’s first law,” but remember that Newton’s first law discusses the constant velocity of a particle, whereas the equation in the box above applies to the center of mass of a (possibly vast) collection of interacting particles, and that there may not be any particle at the center of mass at all! So, this really is a remarkable result.

**Example.** *Fireworks Display.* When a fireworks rocket explodes, thousands of glowing fragments fly outward in all directions, and fall to Earth in an elegant and beautiful display (shown in the figure below). Describe what happens, in terms of conservation of momentum and center of mass.

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_Fireworks" kind="photo" alt="Fireworks in a black sky. At the upper right, a large burst of yellow streaks spreads in all directions from its center, with a white trail in the sky below it. At the left and at the lower middle, two large, overlapping bursts of red streaks spread from their centers, the outer ends of the streaks curving downward. Small white sparks are scattered among the bursts." >}}
These exploding fireworks are a vivid example of conservation of momentum and the motion of the center of mass.
{{< /mediafigure >}}

The picture shows radial symmetry about the central points of the explosions; this suggests the idea of center of mass. We can also see the parabolic motion of the glowing particles; this brings to mind projectile motion ideas.

**Solution.** Initially, the fireworks rocket is launched and flies more or less straight upward; this is the cause of the more-or-less-straight, white trail going high into the sky below the explosion in the upper-right of the picture (the yellow explosion). This trail is not parabolic because the explosive shell, during its launch phase, is actually a rocket; the impulse applied to it by the ejection of the burning fuel applies a force on the shell during the rise-time interval. (This is a phenomenon we will study in the next section, [Section 9.7 Rocket Propulsion](/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion/).) The shell has multiple forces on it; thus, it is not in free-fall prior to the explosion.

At the instant of the explosion, the thousands of glowing fragments fly outward in a radially symmetrical pattern. The symmetry of the explosion is the result of all the internal forces summing to zero $\left(\sum_j \vec{\mathbf{f}}_j^{\,\text{int}} = 0\right)$; for every internal force, there is another that is equal in magnitude and opposite in direction.

However, as we learned above, these internal forces cannot change the momentum of the center of mass of the (now exploded) shell. Since the rocket force has now vanished, the center of mass of the shell is now a projectile (the only force on it is gravity), so its trajectory does become parabolic. The two red explosions on the left show the path of their centers of mass at a slightly longer time after explosion compared to the yellow explosion on the upper right.

In fact, if you look carefully at all three explosions, you can see that the glowing trails are not truly radially symmetric; rather, they are somewhat denser on one side than the other. Specifically, the yellow explosion and the lower middle explosion are slightly denser on their right sides, and the upper-left explosion is denser on its left side. This is because of the momentum of their centers of mass; the differing trail densities are due to the momentum each piece of the shell had at the moment of its explosion. The fragment for the explosion on the upper left of the picture had a momentum that pointed upward and to the left; the middle fragment’s momentum pointed upward and slightly to the right; and the right-side explosion clearly upward and to the right (as evidenced by the white rocket exhaust trail visible below the yellow explosion).

Finally, each fragment is a projectile on its own, thus tracing out thousands of glowing parabolas.

*Source note:* the internal forces add up to zero in every explosion, also in one that is not symmetrical; the pattern is symmetrical because the fragments are thrown out alike in all directions. The paths are parabolas only as far as the resistance of the air can be neglected.

**Significance.** In the discussion above, we said, “…the center of mass of the shell is now a projectile (the only force on it is gravity)….” This is not quite accurate, for there may not be any mass at all at the center of mass; in which case, there could not be a force acting on it. This is actually just verbal shorthand for describing the fact that the gravitational forces on all the particles act so that the center of mass changes position exactly as if all the mass of the shell were always located at the position of the center of mass.

{{< selfcheck question="How would the firework display change in deep space, far away from any source of gravity?" hint="Ask what acts on the pieces after the explosion near Earth, and what it does to their paths." >}}
The explosions would essentially be spherically symmetric, because gravity would not act to distort the trajectories of the expanding projectiles.
===CHECKS===
the explosions would essentially be spherically symmetric
gravity would not act to distort the trajectories of the expanding projectiles
{{< /selfcheck >}}

You may sometimes hear someone describe an explosion by saying something like, “the fragments of the exploded object always move in a way that makes sure that the center of mass continues to move on its original trajectory.” This makes it sound as if the process is somewhat magical: how can it be that, in *every* explosion, it *always* works out that the fragments move in just the right way so that the center of mass’ motion is unchanged? Phrased this way, it would be hard to believe no explosion ever does anything differently.

The explanation of this apparently astonishing coincidence is: We defined the center of mass precisely so this is exactly what we would get. Recall that first we defined the momentum of the system:

$$\vec{\mathbf{p}}_\text{CM} = \sum_{j=1}^{N} \vec{\mathbf{p}}_j$$

We then concluded that the net external force on the system (if any) changed this momentum:

$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$$

and then—and here’s the point—we defined an acceleration that would obey Newton’s second law. That is, we demanded that we should be able to write

$$\vec{\mathbf{a}} = \frac{\vec{\mathbf{F}}}{M}$$

which requires that

$$\vec{\mathbf{a}} = \frac{d^2}{dt^2}\left(\frac{1}{M}\sum_{j=1}^{N} m_j\vec{\mathbf{r}}_j\right)$$

where the quantity inside the parentheses is the center of mass of our system. So, it’s not astonishing that the center of mass obeys Newton’s second law; we defined it so that it would.

## Summary

- An extended object (made up of many objects) has a defined position vector called the center of mass.
- The center of mass can be thought of, loosely, as the average location of the total mass of the object.
- The center of mass of an object traces out the trajectory dictated by Newton’s second law, due to the net external force.
- The internal forces within an extended object cannot alter the momentum of the extended object as a whole.

## Key terms

- **center of mass** — weighted average position of the mass.
- **external force** — force applied to an extended object that changes the momentum of the extended object as a whole.
- **internal force** — force that the simple particles that make up an extended object exert on each other. Internal forces can be attractive or repulsive.
- **linear mass density** — $\lambda$, expressed as the number of kilograms of material per meter.

## Practice

### Explain the meaning and usefulness of the concept of center of mass

{{< multiplechoice
  question="Which kind of force does the following statement describe? “Force applied to an extended object that changes the momentum of the extended object as a whole.”"
  answer="external force"
  hint="Ask where each kind of force comes from, and use the result that the first subsection of the body reaches for the sum over all the particles."
>}}
internal force
external force
{{< /multiplechoice >}}

{{< textin
  question="Complete the sentence from the Summary, on what the center of mass tells us about an object: “The center of mass can be thought of, loosely, as the ________ location of the total mass of the object.”"
  answer="average"
  accept="mean|weighted average|weighted mean|average location|mean location|weighted average location|weighted mean location"
  hint="Reread the Summary, and look at what the boxed definition of the center of mass does with the positions of the particles."
>}}

### Calculate the center of mass of a given system

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_prob1_img" kind="diagram" alt="A right triangle with a dot at each corner. The dot at the lower right, where the horizontal and vertical sides meet, is labeled 150 g. The dot at the lower left, at the other end of the horizontal side, is labeled 100 g. The dot at the upper right, at the top of the vertical side, is labeled 75 g. The horizontal side is labeled 4 cm and the vertical side is labeled 3 cm." >}}
{{< /mediafigure >}}

{{< fillin
  question="Three point masses are placed at the corners of a triangle as shown in the figure above. Find the center of mass of the three-mass system. Take the origin at the 150-g mass, with the positive $x$-axis to the right and the positive $y$-axis upward. Enter the $x$-coordinate of the center of mass in centimeters."
  answer="-1.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-1.2\ \text{cm}$"
  hint="Write down the coordinates of each mass from the figure, then use the equation for that component of the center of mass vector. The mass at the origin counts in the total mass."
>}}

{{< fillin
  question="Three point masses are placed at the corners of a triangle as shown in the figure above. Find the center of mass of the three-mass system. Take the origin at the 150-g mass, with the positive $x$-axis to the right and the positive $y$-axis upward. Enter the $y$-coordinate of the center of mass in centimeters."
  answer="0.69"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.69\ \text{cm}$"
  hint="Write down the coordinates of each mass from the figure, then use the equation for that component of the center of mass vector. The mass at the origin counts in the total mass."
>}}

{{< fillin
  question="Find the center of mass of a rod of length $L$ whose mass density changes from one end to the other quadratically. That is, if the rod is laid out along the $x$-axis with one end at the origin and the other end at $x = L$, the density is given by $\rho(x) = \rho_0 + (\rho_1 - \rho_0)\left(\frac{x}{L}\right)^2$, where $\rho_0$ and $\rho_1$ are constant values. Enter the $x$-coordinate of the center of mass in terms of $L$, $\rho_0$, and $\rho_1$."
  answer="\frac{3}{4}L\frac{\rho_1+\rho_0}{\rho_1+2\rho_0}"
  answerDisplay="$\frac{3}{4}L\left(\frac{\rho_1 + \rho_0}{\rho_1 + 2\rho_0}\right)$"
  hint="Use the equation for the center of mass of a continuous object, with $dm = \rho(x)\,dx$, and find the total mass by an integral of the same kind."
>}}

### Apply the center of mass concept in two and three dimensions

{{< fillin
  question="Find the center of mass of a rectangular material of length $a$ and width $b$ made up of a material of nonuniform density. The density is such that when the rectangle is placed in the $xy$-plane, the density is given by $\rho(x, y) = \rho_0xy$. Take one corner of the rectangle to be at the origin, with the side of length $a$ along the positive $x$-axis and the side of length $b$ along the positive $y$-axis. Enter the center of mass as a point $(x_\text{CM}, y_\text{CM})$, in terms of $a$ and $b$, with exact coefficients."
  answer="\left(\frac{2a}{3},\frac{2b}{3}\right)"
  answerDisplay="$\left(\frac{2a}{3}, \frac{2b}{3}\right)$"
  hint="Use the equation for the center of mass of a continuous object, with $dm = \rho(x, y)\,dx\,dy$, one coordinate at a time."
>}}

{{< fillin
  question="Find the center of mass of a cone of uniform density that has a radius $R$ at the base, height $h$, and mass $M$. Let the origin be at the center of the base of the cone and have $+z$ going through the cone vertex. Enter the center of mass as a point $(x_\text{CM}, y_\text{CM}, z_\text{CM})$, in terms of $h$."
  answer="\left(0,0,\frac{h}{4}\right)"
  answerDisplay="$\left(0, 0, \frac{h}{4}\right)$"
  hint="Use the equation for the center of mass of a continuous object. Cut the cone into thin disks parallel to its base, and express the radius of each disk in terms of its height above the base."
>}}

{{< fillin
  question="Find the center of mass of a uniform thin semicircular plate of radius $R$. Let the origin be at the center of the semicircle, the plate arc from the $+x$ axis to the $-x$ axis, and the $z$ axis be perpendicular to the plate. Take the plate to lie on the side of the $x$-axis where $y$ is positive. Enter the center of mass as a point $(x_\text{CM}, y_\text{CM}, z_\text{CM})$, in terms of $R$, with exact coefficients."
  answer="\left(0,\frac{4R}{3\pi},0\right)"
  answerDisplay="$\left(0, \frac{4R}{3\pi}, 0\right)$"
  hint="Use the equation for the center of mass of a continuous object. Cut the plate into thin strips parallel to the $x$-axis, and express the length of each strip in terms of its distance from that axis."
>}}

### Calculate the velocity and acceleration of the center of mass

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ separated by a horizontal distance $D$ are let go from the same height $h$ at different times. Particle 1 starts at $t = 0$, and particle 2 is let go at $t = T$. Find the vertical position of the center of mass at a time before the first particle strikes the ground. Assume no air resistance. Measure the vertical position upward from the ground. Enter the vertical position of the center of mass for $0 \le t < T$ in terms of $m_1$, $m_2$, $h$, $g$, and $t$."
  answer="h-\frac{m_1gt^{2}}{2(m_1+m_2)}"
  answerDisplay="$h - \frac{m_1gt^2}{2(m_1 + m_2)}$"
  hint="Write the height of each particle at a time $t$ in the interval the question names, then use the equation for the $y$-component of the center of mass vector."
>}}

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ separated by a horizontal distance $D$ are let go from the same height $h$ at different times. Particle 1 starts at $t = 0$, and particle 2 is let go at $t = T$. Find the vertical position of the center of mass at a time before the first particle strikes the ground. Assume no air resistance. Measure the vertical position upward from the ground. Enter the vertical position of the center of mass for $t \ge T$ in terms of $m_1$, $m_2$, $h$, $g$, $t$, and $T$."
  answer="h-\frac{g\left(m_1t^{2}+m_2(t-T)^{2}\right)}{2(m_1+m_2)}"
  answerDisplay="$h - \frac{g\left(m_1t^2 + m_2(t - T)^2\right)}{2(m_1 + m_2)}$"
  hint="Write the height of each particle at a time $t$ in the interval the question names, then use the equation for the $y$-component of the center of mass vector."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints for the vertical position of the center of mass; the source’s values do not follow from the stem’s data.

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Find the radii of the circles of motion of both particles. Enter the radius $R_1$ in meters."
  answer="4"
  answerForm="decimal"
  answerDisplay="$4\ \text{m}$"
  hint="Find the distance of the particle from the origin from its two coordinates."
>}}

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Find the radii of the circles of motion of both particles. Enter the radius $R_2$ in meters."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2\ \text{m}$"
  hint="Find the distance of the particle from the origin from its two coordinates."
>}}

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Find the $x$- and $y$-coordinates of the center of mass. Enter the $x$-coordinate of the center of mass in terms of $m_1$, $m_2$, $x_1$, and $x_2$."
  answer="\frac{m_1x_1+m_2x_2}{m_1+m_2}"
  answerDisplay="$\frac{m_1x_1 + m_2x_2}{m_1 + m_2}$"
  hint="Use the equation for that component of the center of mass vector, with a sum over two particles."
>}}

{{< fillin
  question="Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Find the $x$- and $y$-coordinates of the center of mass. Enter the $y$-coordinate of the center of mass in terms of $m_1$, $m_2$, $y_1$, and $y_2$."
  answer="\frac{m_1y_1+m_2y_2}{m_1+m_2}"
  answerDisplay="$\frac{m_1y_1 + m_2y_2}{m_1 + m_2}$"
  hint="Use the equation for that component of the center of mass vector, with a sum over two particles."
>}}

{{< multiplechoice
  question="Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Decide if the center of mass moves in a circle by plotting its trajectory. Does the center of mass move in a circle?"
  answer="no"
  hint="Choose a value for each mass, and plot the two coordinates of the center of mass at many times."
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for whether the center of mass moves in a circle.

---

<small>This section is adapted from [University Physics Volume 1, Section 9.6: Center of Mass](https://openstax.org/books/university-physics-volume-1/pages/9-6-center-of-mass) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols set as math in running text; its eight boxed equations kept in boxes; the Problem-Solving Strategy rendered as a callout; long displays broken into aligned rows, and the three equations for the components of the center of mass set as one display, as are the three values taken from Appendix D in the example on Earth and the Moon; numbered references to figures and equations replaced by descriptions or by the equation meant; the words “text appendix” replaced by the name of the appendix, and both references to Appendix D linked to its page in this book; in the example on Earth and the Moon, the Moon’s distance taken from that appendix and the results that follow from it corrected, with a Source note; the section meant by “the next section” named and linked to its page; in the salt-crystal example, two terms of the sum for a coordinate of the center of mass corrected and that coordinate written without the marks of a vector’s magnitude, with a Source note, a Source note added on the length of the bond and on the unit cell, the arrow over one unit vector replaced by a hat, and one capital letter in “chloride” made small; in the subsection on continuous objects, the word for how the mass is distributed and the two sentences that say what $r$ stands for corrected, with a Source note; in the last subsection, one word on the force that acts on a particle corrected, with a Source note, a Source note added on the symmetry and the paths of the fireworks, and the subscript of the momentum in the sum that defines the momentum of the system supplied; the four worked examples set as prose, with the parts the source titles; the eight figures re-encoded as WebP, with alt text written from the artwork and an extended description added to one; periods added to the key terms; the three Check Your Understanding exercises carried as one multiple-choice item and three self-checks at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; in the one on the Sun, the distance in the last sentence of the model answer corrected, with a Source note inside it; in the one on the macroscopic crystal, a sentence asking for the reason added to the self-check’s stem; the seven end-of-section exercises the source keys (all of them Problems) carried in the interactive Practice block as 12 fill-ins and one multiple-choice item, and the eight exercises without a printed answer (one Conceptual Question and seven Problems) omitted; a sentence added after each fill-in stem naming what to enter; the exercises that ask for more than one quantity divided into one item for each, every item keeping the whole of the source’s opening text; “the figure below” changed to “the figure above” in the exercise on the three point masses; a sentence added to four exercises to settle their reading: the origin and the axes for the three point masses, the ground as the level from which the vertical position is measured for the two falling particles, the corner and the sides placed on the axes for the rectangle, and the side of the $x$-axis on which the semicircular plate lies; a question added to the multiple-choice item on the trajectory of the center of mass; the source’s answers for the vertical position of the center of mass of the two falling particles, in both intervals, and for the trajectory of the center of mass of the two circling particles corrected, each with a Source note; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and, since no keyed end-of-section exercise tests the first objective, two items added under it: one multiple-choice item that quotes a definition from the Key terms, and one text-recall item on a sentence of the Summary.</small>
