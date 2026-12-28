---
title: Collisions in Multiple Dimensions
description: >-
  Momentum as a two-dimensional vector, conservation of momentum written in
  component form, and collisions and explosions solved one direction at a
  time — adapted from OpenStax University Physics Volume 1, Section 9.5.
source_section: "9.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Express momentum as a two-dimensional vector
- Write equations for momentum conservation in component form
- Calculate momentum in two dimensions, as a vector quantity
{{< /callout >}}

It is far more common for collisions to occur in two dimensions; that is, the velocities before and after the collision do not all lie along one line. Let’s see what complications arise from this.

*Source note:* the source has “the angle between the initial velocity vectors is neither zero nor 180°” here. A collision with an object at rest, which has no such angle, can be two-dimensional too.

The first idea we need is that momentum is a vector; like all vectors, it can be expressed as a sum of perpendicular components (usually, though not always, an $x$-component and a $y$-component, and a $z$-component if necessary). Thus, when we write down the statement of conservation of momentum for a problem, our momentum vectors can be, and usually will be, expressed in component form.

The second idea we need comes from the fact that momentum is related to force:

$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}}{dt}$$

Expressing both the force and the momentum in component form,

$$F_x = \frac{dp_x}{dt}, \quad F_y = \frac{dp_y}{dt}, \quad F_z = \frac{dp_z}{dt}$$

Remember, these equations are simply Newton’s second law, in vector form and in component form. We know that Newton’s second law is true in each direction, independently of the others. It follows therefore (via Newton’s third law) that conservation of momentum is also true in each direction independently.

These two ideas motivate the solution to two-dimensional problems: We write down the expression for conservation of momentum twice: once in the $x$-direction and once in the $y$-direction.

{{< equationbox >}}
$$\begin{aligned} p_{\text{f},x} &= p_{1,\text{i},x} + p_{2,\text{i},x} \\ p_{\text{f},y} &= p_{1,\text{i},y} + p_{2,\text{i},y} \end{aligned}$$
{{< /equationbox >}}

This procedure is shown graphically in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_Vector_add" kind="diagram" eager="true" alt="Three vector diagrams, one above another. (a) Two solid blue arrows, vector p sub 1,i and vector p sub 2,i, are placed head to tail, each with two dashed blue component arrows; a solid red arrow, vector p sub f, runs from the tail of the first to the head of the second. (b) The dashed vertical arrows stand together at the top and the dashed horizontal arrows below them, each set with one dashed red arrow. (c) The two dashed red arrows are the legs of a right triangle whose hypotenuse is the solid red arrow, vector p sub f." longdesc="Diagram (a) is titled “Break initial momentum into x and y components”. Vector p sub 1,i, solid blue, points down and to the right. Its dashed components are p sub 1,i,y, which points down from the tail of p sub 1,i, and p sub 1,i,x, which points right from the head of that component to the head of p sub 1,i. Vector p sub 2,i, solid blue and shorter, starts at the head of p sub 1,i and points up and to the right. Its dashed components are p sub 2,i,x, which points right from the tail of p sub 2,i, and p sub 2,i,y, which points up to the head of p sub 2,i. Vector p sub f, solid red, starts at the tail of p sub 1,i, ends at the head of p sub 2,i, and points right and slightly down. Diagram (b) is titled “Add x and y components to obtain x and y components of final momentum”. In the vertical set, dashed blue p sub 1,i,y points down; beside it, dashed blue p sub 2,i,y points up from the level of its head, and a short dashed red arrow labeled p sub 2,f,y points down from the level of the tail of p sub 1,i,y to the head of p sub 2,i,y. In the horizontal set, dashed blue p sub 1,i,x and p sub 2,i,x point right, one after the other, and a dashed red arrow labeled p sub 2,f,x runs right above them, as long as the two together. Diagram (c) is titled “Add x and y components of final momentum”. The dashed red arrow labeled p sub 2,f,x points right, the dashed red arrow labeled p sub 2,f,y points down from its head, and the solid red vector p sub f runs from the tail of the first to the head of the second. Two curved black arrows lead from the red arrows of diagram (b) to the same arrows in diagram (c)." >}}
(a) For two-dimensional momentum problems, break the initial momentum vectors into their $x$- and $y$-components. (b) Add the $x$- and $y$-components together separately. This gives you the $x$- and $y$-components of the final momentum, which are shown as red dashed vectors. (c) Adding these components together gives the final momentum.
{{< /mediafigure >}}

*Source note:* in parts (b) and (c) the drawing labels the components of the final momentum with the subscript 2,f. They are the components of the momentum of the whole system, $p_{\text{f},x}$ and $p_{\text{f},y}$ in the equations above, and not of object 2 alone.

We solve each of these two component equations independently to obtain the $x$- and $y$-components of the desired velocity vector:

$$\begin{aligned} v_{\text{f},x} &= \frac{m_1v_{1,\text{i},x} + m_2v_{2,\text{i},x}}{m} \\[6pt] v_{\text{f},y} &= \frac{m_1v_{1,\text{i},y} + m_2v_{2,\text{i},y}}{m} \end{aligned}$$

(Here, $m$ represents the total mass of the system.) Finally, combine these components using the Pythagorean theorem,

$$v_\text{f} = |\vec{\mathbf{v}}_\text{f}| = \sqrt{v_{\text{f},x}^2 + v_{\text{f},y}^2}$$

*Source note:* the equations for $v_{\text{f},x}$ and $v_{\text{f},y}$ give the velocity of the objects when they move off together after the collision. When they separate, the final momentum on the left side of the two boxed equations is the sum of the momenta of all of them.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Conservation of Momentum in Two Dimensions.*

The method for solving a two-dimensional (or even three-dimensional) conservation of momentum problem is generally the same as the method for solving a one-dimensional problem, except that you have to conserve momentum in both (or all three) dimensions simultaneously:

1. Identify a closed system.
2. Write down the equation that represents conservation of momentum in the $x$-direction, and solve it for the desired quantity. If you are calculating a vector quantity (velocity, usually), this will give you the $x$-component of the vector.
3. Write down the equation that represents conservation of momentum in the $y$-direction, and solve. This will give you the $y$-component of your vector quantity.
4. Assuming you are calculating a vector quantity, use the Pythagorean theorem to calculate its magnitude, using the results of steps 2 and 3.
{{< /callout >}}

*Source note:* in step 4 the source says “the results of steps 3 and 4”; the two components come from steps 2 and 3.

**Example.** *Traffic Collision.* A small car of mass 1200 kg traveling east at 60 km/hr collides at an intersection with a truck of mass 3000 kg that is traveling due north at 40 km/hr (shown in the figure below). The two vehicles are locked together. What is the velocity of the combined wreckage?

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_CarTruck" kind="diagram" alt="A car and a truck seen from above on a set of x- and y-axes. The car, labeled m sub c = 1200 kg, is on the negative x-axis and faces right; an arrow labeled v sub c points right from its front, past the origin. The truck, labeled m sub T = 3000 kg, is on the negative y-axis and faces up; a shorter arrow labeled v sub T points up from its front, toward the origin." >}}
A large truck moving north is about to collide with a small car moving east. The final momentum vector has both $x$- and $y$-components.
{{< /mediafigure >}}

**Strategy.** First off, we need a closed system. The natural system to choose is the (car + truck), but this system is not closed; friction from the road acts on both vehicles. We avoid this problem by restricting the question to finding the velocity at the instant just after the collision, so that friction has not yet had any effect on the system. With that restriction, momentum is conserved for this system.

Since there are two directions involved, we do conservation of momentum twice: once in the $x$-direction and once in the $y$-direction.

**Solution.** *Before* the collision the total momentum is

$$\vec{\mathbf{p}} = m_\text{c}\vec{\mathbf{v}}_\text{c} + m_\text{T}\vec{\mathbf{v}}_\text{T}$$

*After* the collision, the wreckage has momentum

$$\vec{\mathbf{p}} = (m_\text{c} + m_\text{T})\vec{\mathbf{v}}_\text{w}$$

Since the system is closed, momentum must be conserved, so we have

$$m_\text{c}\vec{\mathbf{v}}_\text{c} + m_\text{T}\vec{\mathbf{v}}_\text{T} = (m_\text{c} + m_\text{T})\vec{\mathbf{v}}_\text{w}$$

We have to be careful; the two initial momenta are not parallel. We must add vectorially (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_Ex1" kind="diagram" alt="Two solid arrows placed head to tail. The first, labeled vector p sub t, points straight up. The second, labeled vector p sub c and shorter, points right from the head of the first. A dashed line runs from the tail of p sub t to the head of p sub c. The angle at the tail of p sub t, between that arrow and the dashed line, is labeled θ." >}}
Graphical addition of momentum vectors. Notice that, although the car’s velocity is larger than the truck’s, its momentum is smaller.
{{< /mediafigure >}}

If we define the $+x$-direction to point east and the $+y$-direction to point north, as in the figure of the car and the truck above, then (conveniently),

$$\begin{aligned} \vec{\mathbf{p}}_\text{c} &= p_\text{c}\hat{\mathbf{i}} = m_\text{c}v_\text{c}\hat{\mathbf{i}} \\ \vec{\mathbf{p}}_\text{T} &= p_\text{T}\hat{\mathbf{j}} = m_\text{T}v_\text{T}\hat{\mathbf{j}} \end{aligned}$$

Therefore, in the $x$-direction:

$$\begin{aligned} m_\text{c}v_\text{c} &= (m_\text{c} + m_\text{T})v_{\text{w},x} \\[6pt] v_{\text{w},x} &= \left(\frac{m_\text{c}}{m_\text{c} + m_\text{T}}\right)v_\text{c} \end{aligned}$$

and in the $y$-direction:

$$\begin{aligned} m_\text{T}v_\text{T} &= (m_\text{c} + m_\text{T})v_{\text{w},y} \\[6pt] v_{\text{w},y} &= \left(\frac{m_\text{T}}{m_\text{c} + m_\text{T}}\right)v_\text{T} \end{aligned}$$

Applying the Pythagorean theorem gives

$$\begin{aligned} |\vec{\mathbf{v}}_\text{w}| &= \sqrt{\left[\left(\frac{m_\text{c}}{m_\text{c} + m_\text{T}}\right)v_\text{c}\right]^2 + \left[\left(\frac{m_\text{T}}{m_\text{c} + m_\text{T}}\right)v_\text{T}\right]^2} \\[6pt] &= \sqrt{\left[\left(\frac{1{,}200\ \text{kg}}{4{,}200\ \text{kg}}\right)(16.667\ \text{m/s})\right]^2 + \left[\left(\frac{3{,}000\ \text{kg}}{4{,}200\ \text{kg}}\right)(11.111\ \text{m/s})\right]^2} \\[6pt] &= \sqrt{(4.762\ \text{m/s})^2 + (7.936\ \text{m/s})^2} \\[6pt] &= 9.26\ \text{m/s} \approx 33.3\ \text{km/hr} \end{aligned}$$

As for its direction, using the angle shown in the figure of the momentum vectors above,

$$\begin{aligned} \theta &= \tan^{-1}\left(\frac{v_{\text{w},x}}{v_{\text{w},y}}\right) \\[6pt] &= \tan^{-1}\left(\frac{4.762\ \text{m/s}}{7.936\ \text{m/s}}\right) \\[6pt] &= 31^\circ \end{aligned}$$

This angle is east of north, or 59° counterclockwise from the $+x$-direction.

*Source note:* two results of the solution above are corrected. The source works the speed from values rounded to 11.1 m/s, 4.76 m/s, and 7.93 m/s and prints 9.25 m/s; with the digits carried it is 9.26 m/s. The source also divides $v_{\text{w},y}$ by $v_{\text{w},x}$, which gives 59°, the angle from the $+x$-direction, and calls it the angle east of north; the angle $\theta$ of the figure, between north and the final momentum, is 31°.

**Significance.** As a practical matter, accident investigators usually work in the “opposite direction”; they measure the distance of skid marks on the road (which gives the stopping distance) and use the work-energy theorem along with conservation of momentum to determine the speeds and directions of the cars prior to the collision. We saw that analysis in an earlier section (the example on analyzing a car crash in [Section 9.4 Types of Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions/)).

{{< selfcheck question="Suppose the initial velocities were *not* at right angles to each other. How would this change both the physical result and the mathematical analysis of the collision?" hint="Go through the solution of the traffic collision above, and ask which of its steps use the right angle between the two velocities." >}}
Were the initial velocities not at right angles, then one or both of the velocities would have to be expressed in component form. The mathematical analysis of the problem would be slightly more involved. The final velocity would be different, but momentum would still be conserved in each direction.

*Source note:* the last sentence of this answer is corrected here; the source says that the physical result would not change. The final velocity depends on the angle between the initial velocities.
===CHECKS===
one or both of the velocities would have to be expressed in component form
the mathematical analysis of the problem would be slightly more involved
the final velocity would be different, but momentum would still be conserved in each direction
{{< /selfcheck >}}

**Example.** *Exploding Scuba Tank.* A common scuba tank is an aluminum cylinder that weighs 31.7 pounds empty (shown in the figure below). When full of compressed air, the internal pressure is between 2500 and 3000 psi (pounds per square inch). Suppose such a tank, which had been sitting motionless, suddenly explodes into three pieces. The first piece, weighing 10 pounds, shoots off horizontally at 235 miles per hour; the second piece (7 pounds) shoots off at 172 miles per hour, also in the horizontal plane, but at a 19° angle to the first piece. What is the mass and initial velocity of the third piece? (Do all work, and express your final answer, in SI units.)

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_scubatank" kind="diagram" alt="At the left, a gray scuba tank with a valve on top and a jagged yellow burst drawn over its side. An arrow points right to three separate torn pieces of the tank: a long, curved strip of the wall; a small, narrow piece from the rounded top; and the largest piece, a tall section with its base." >}}
A scuba tank explodes into three pieces.
{{< /mediafigure >}}

**Strategy.** To use conservation of momentum, we need a closed system. If we define the system to be the scuba tank, this is not a closed system, since gravity is an external force. However, the problem asks for just the initial velocity of the third piece, so we can neglect the effect of gravity and consider the tank by itself as a closed system. Notice that, for this system, the initial momentum vector is zero.

We choose a coordinate system where all the motion happens in the $xy$-plane. We then write down the equations for conservation of momentum in each direction, thus obtaining the $x$- and $y$-components of the momentum of the third piece, from which we obtain its magnitude (via the Pythagorean theorem) and its direction. Finally, dividing this momentum by the mass of the third piece gives us the velocity.

**Solution.** First, let’s get all the conversions to SI units out of the way:

$$\begin{aligned} &31.7\ \text{lb} \times \frac{1\ \text{kg}}{2.2\ \text{lb}} \rightarrow 14.4\ \text{kg} \\[6pt] &10\ \text{lb} \rightarrow 4.5\ \text{kg} \\[6pt] &235\ \frac{\text{miles}}{\text{hour}} \times \frac{1\ \text{hour}}{3{,}600\ \text{s}} \times \frac{1{,}609\ \text{m}}{\text{mile}} \\[6pt] &\qquad = 105\ \text{m/s} \\[6pt] &7\ \text{lb} \rightarrow 3.2\ \text{kg} \\[6pt] &172\ \frac{\text{mile}}{\text{hour}} = 77\ \text{m/s} \\[6pt] &m_3 = 14.409\ \text{kg} - (4.545\ \text{kg} + 3.182\ \text{kg}) \\[6pt] &\qquad = 6.7\ \text{kg} \end{aligned}$$

Now apply conservation of momentum in each direction.

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_Ex2_img" kind="diagram" alt="The three pieces of the tank on a set of x- and y-axes, each with an arrow pointing away from the origin. The curved strip is on the positive x-axis, and its arrow, vector p₁, points right along the axis. The small piece is above the positive x-axis; its arrow, vector p₂, points right and up along a dashed line from the origin, and the angle between that line and the axis is labeled θ. The largest piece is on the left; its arrow, vector p₃, points left and slightly down along a dashed line from the origin, and the angle between that line and the negative x-axis is labeled φ." >}}
{{< /mediafigure >}}

$x$-direction:

$$\begin{aligned} p_{\text{f},x} &= p_{0,x} \\ p_{1,x} + p_{2,x} + p_{3,x} &= 0 \\ m_1v_{1,x} + m_2v_{2,x} + p_{3,x} &= 0 \\ p_{3,x} &= -m_1v_{1,x} \\ &\quad - m_2v_{2,x} \end{aligned}$$

$y$-direction:

$$\begin{aligned} p_{\text{f},y} &= p_{0,y} \\ p_{1,y} + p_{2,y} + p_{3,y} &= 0 \\ m_1v_{1,y} + m_2v_{2,y} + p_{3,y} &= 0 \\ p_{3,y} &= -m_1v_{1,y} \\ &\quad - m_2v_{2,y} \end{aligned}$$

From our chosen coordinate system, we write the $x$-components as

$$\begin{aligned} p_{3,x} &= -m_1v_1 - m_2v_2\cos\theta \\ &= -(4.545\ \text{kg})(105.03\ \text{m/s}) \\ &\qquad - (3.182\ \text{kg})(76.87\ \text{m/s})\cos(19^\circ) \\ &= -709\ \text{kg} \cdot \text{m/s} \end{aligned}$$

For the $y$-direction, we have

$$\begin{aligned} p_{3,y} &= 0 - m_2v_2\sin\theta \\ &= -(3.182\ \text{kg})(76.87\ \text{m/s})\sin(19^\circ) \\ &= -79.6\ \text{kg} \cdot \text{m/s} \end{aligned}$$

This gives the magnitude of $p_3$:

$$\begin{aligned} p_3 &= \sqrt{p_{3,x}^2 + p_{3,y}^2} \\[6pt] &= \sqrt{(-708.7)^2 + (-79.63)^2}\ \text{kg} \cdot \text{m/s} \\[6pt] &= 713\ \text{kg} \cdot \text{m/s} \end{aligned}$$

The velocity of the third piece is therefore

$$\begin{aligned} v_3 = \frac{p_3}{m_3} &= \frac{713.2\ \text{kg} \cdot \text{m/s}}{6.682\ \text{kg}} \\[6pt] &= 107\ \text{m/s} \end{aligned}$$

The direction of its velocity vector is the same as the direction of its momentum vector:

$$\begin{aligned} \phi &= \tan^{-1}\left(\frac{p_{3,y}}{p_{3,x}}\right) \\[6pt] &= \tan^{-1}\left(\frac{79.63\ \text{kg} \cdot \text{m/s}}{708.7\ \text{kg} \cdot \text{m/s}}\right) \\[6pt] &= 6.41^\circ \end{aligned}$$

Because $\phi$ is below the $-x$-axis, the actual angle is 186.4° from the $+x$-direction.

*Source note:* the source works this solution from values rounded to 4.5 kg, 3.2 kg, 77 m/s, and 6.7 kg, and prints −705 and −80.2 kg·m/s for the components of the momentum, 710 kg·m/s for its magnitude, 106 m/s for the velocity, and 6.49° for $\phi$. Here the equations carry more digits of those values (4.545 kg, 3.182 kg, 76.87 m/s, 6.682 kg), and only the results are rounded. The source also leaves out the square on the second term under the root, and gives the actual angle as 183.5°; an angle of 6.41° below the $-x$-axis is 186.4° from the $+x$-direction.

**Significance.** The enormous velocities here are typical; an exploding tank of any compressed gas can easily punch through the wall of a house and cause significant injury, or death. Fortunately, such explosions are extremely rare, on a percentage basis.

{{< selfcheck question="Notice that the mass of the air in the tank was neglected in the analysis and solution. How would the solution method change if the air was included? How large a difference do you think it would make in the final answer?" hint="Estimate the mass of the air in a full tank from its pressure and volume with the ideal gas law, $PV = nRT$, and compare it with the masses used in the solution above." >}}
The volume of a scuba tank is about 11 L. Assuming air is an ideal gas, the number of moles of gas in the tank is

$$
\begin{aligned}
PV &= nRT \\[6pt]
n &= \frac{PV}{RT} \\[6pt]
&= \frac{(2{,}500\ \text{psi})(0.011\ \text{m}^3)}{(8.31\ \text{J/mol} \cdot \text{K})(300\ \text{K})} \\[6pt]
&\quad \times \left(\frac{6{,}894.8\ \text{Pa}}{1\ \text{psi}}\right) \\[6pt]
&= 7.61 \times 10^1\ \text{mol}
\end{aligned}
$$

The average molar mass of air is 29 g/mol, so the mass of air contained in the tank is about 2.2 kg. This is between 6 and 7 times less than the mass of the tank, so neglecting it is a rough approximation. Also, the initial force of the air pressure is roughly proportional to the surface area of each piece, which is in turn proportional to the mass of each piece (assuming uniform thickness). Thus, the initial acceleration of each piece would change very little if we explicitly consider the air. If the air were included, its momentum would be one more term in the equation for each direction.

*Source note:* five things are corrected in this answer: the source calls the number of moles the number of gas molecules and writes it $N$, calls the molar mass of air its molecular mass, prints 7.59 for 7.61, says that the mass of the air is about 10 times less than the mass of the tank, and says that it is safe to neglect it. The mass of the air is about 15 percent of the mass of the tank. The last sentence is added here, since the source does not say how the solution method would change.
===CHECKS===
the mass of air contained in the tank is about 2.2 kg
neglecting it is a rough approximation
the initial acceleration of each piece would change very little if we explicitly consider the air
if the air were included, its momentum would be one more term in the equation for each direction
{{< /selfcheck >}}

*Source note:* the stem of the item above corrects one word that the source misprints.

## Summary

- The approach to two-dimensional collisions is to choose a convenient coordinate system and break the motion into components along perpendicular axes.
- Momentum is conserved in both directions simultaneously and independently.
- The Pythagorean theorem gives the magnitude of the momentum vector using the $x$- and $y$-components, calculated using conservation of momentum in each direction.

## Practice

### Express momentum as a two-dimensional vector

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A 200-kg rocket in deep space moves with a velocity of $(121\hat{\mathbf{i}} + 38.0\hat{\mathbf{j}})$ m/s. Suddenly, it explodes into three pieces, with the first (78 kg) moving at $(-321\hat{\mathbf{i}} + 228\hat{\mathbf{j}})$ m/s and the second (56 kg) moving at $(16.0\hat{\mathbf{i}} - 88.0\hat{\mathbf{j}})$ m/s. Find the velocity of the third piece. Enter the velocity as a vector, in m/s."
  answer="\langle 7.3\times10^{2},-8.0\times10^{1}\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(7.3 \times 10^{2}\,\hat{\mathbf{i}} - 8.0 \times 10^{1}\,\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Find the mass of the third piece, then write the conservation of momentum separately for the $x$- and the $y$-direction."
>}}

{{< fillin
  question="Three 70-kg deer are standing on a flat 200-kg rock that is on an ice-covered pond. A gunshot goes off and the deer scatter, with deer A running at $(15\hat{\mathbf{i}} + 5.0\hat{\mathbf{j}})$ m/s, deer B running at $(-12\hat{\mathbf{i}} + 8.0\hat{\mathbf{j}})$ m/s, and deer C running at $(1.2\hat{\mathbf{i}} - 18.0\hat{\mathbf{j}})$ m/s. What is the velocity of the rock on which they were standing? Enter the velocity as a vector, in m/s."
  answer="\langle -1.5,1.8\rangle"
  accept="\langle -1.5,1.7\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(-1.5\hat{\mathbf{i}} + 1.8\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Ask what the total momentum of the rock and the three deer is before the gunshot, then write the conservation of momentum separately for the $x$- and the $y$-direction."
>}}

### Write equations for momentum conservation in component form

{{< selfcheck question="Momentum for a system can be conserved in one direction while not being conserved in another. What is the angle between the directions? Give an example." hint="Look at the equations for $F_x$, $F_y$, and $F_z$ near the start of this section, and ask what each one says when that component of the momentum stays constant." >}}
The angle between the directions must be 90°. Any system that has zero net external force in one direction and nonzero net external force in a perpendicular direction will satisfy these conditions. One example is a projectile in flight without air resistance: its momentum is conserved in the horizontal direction and not in the vertical direction.

*Source note:* the last sentence of this answer is added here, since the source’s answer gives no example. The angle of 90° is the one between the direction in which the net external force is zero and the direction in which that force points; in a direction between those two, momentum is not conserved either.
===CHECKS===
the angle between the directions must be 90°
zero net external force in one direction and nonzero net external force in a perpendicular direction
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_Proj_img" kind="diagram" alt="A projectile at three moments. At “Launch”, lower left, an arrow labeled vector v sub i = (50.0 m/s) v hat sub i makes an angle labeled 40° with a dashed horizontal line. At “At peak before explosion”, an arrow labeled vector v sub i,x = (v sub i,x) x hat points right. At “At peak after explosion” there are three pieces: m₃ = 0.3 kg, its arrow up, labeled vector v sub 3,f = (v sub 3,f) j hat; m₂ = 0.7 kg, its arrow to the right, labeled vector v sub 2,f = (v sub 2,f) i hat; and m₁ = 1.0 kg, its arrow down, labeled vector v sub 1,f = −(10.0 m/s) j hat." >}}
{{< /mediafigure >}}

{{< fillin
  question="A projectile of mass 2.0 kg is fired in the air at an angle of $40.0^\circ$ to the horizon at a speed of 50.0 m/s. At the highest point in its flight, the projectile breaks into three parts of mass 1.0 kg, 0.7 kg, and 0.3 kg, as shown in the figure above. The 1.0-kg part falls straight down after breakup with an initial speed of 10.0 m/s, the 0.7-kg part moves in the original forward direction, and the 0.3-kg part goes straight up. Find the speeds of the 0.3-kg and 0.7-kg pieces immediately after the break-up. Enter the speed of the 0.3-kg piece in m/s."
  answer="33"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$33\ \text{m/s}$"
  hint="Find the velocity of the projectile at the highest point, then write the conservation of momentum separately for the horizontal and the vertical direction."
>}}

{{< fillin
  question="A projectile of mass 2.0 kg is fired in the air at an angle of $40.0^\circ$ to the horizon at a speed of 50.0 m/s. At the highest point in its flight, the projectile breaks into three parts of mass 1.0 kg, 0.7 kg, and 0.3 kg, as shown in the figure above. The 1.0-kg part falls straight down after breakup with an initial speed of 10.0 m/s, the 0.7-kg part moves in the original forward direction, and the 0.3-kg part goes straight up. Find the speeds of the 0.3-kg and 0.7-kg pieces immediately after the break-up. Enter the speed of the 0.7-kg piece in m/s."
  answer="110"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$110\ \text{m/s}$"
  hint="Find the velocity of the projectile at the highest point, then write the conservation of momentum separately for the horizontal and the vertical direction."
>}}

{{< fillin
  question="A projectile of mass 2.0 kg is fired in the air at an angle of $40.0^\circ$ to the horizon at a speed of 50.0 m/s. At the highest point in its flight, the projectile breaks into three parts of mass 1.0 kg, 0.7 kg, and 0.3 kg, as shown in the figure above. The 1.0-kg part falls straight down after breakup with an initial speed of 10.0 m/s, the 0.7-kg part moves in the original forward direction, and the 0.3-kg part goes straight up. How high from the break-up point does the 0.3-kg piece go before coming to rest? Use $g$ = 9.80 m/s². Enter the height in meters."
  answer="57"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$57\ \text{m}$"
  hint="Find the speed of this piece just after the break-up, then treat its rise as free fall, with the equations of Section 3.5 Free Fall."
>}}

{{< fillin
  question="A projectile of mass 2.0 kg is fired in the air at an angle of $40.0^\circ$ to the horizon at a speed of 50.0 m/s. At the highest point in its flight, the projectile breaks into three parts of mass 1.0 kg, 0.7 kg, and 0.3 kg, as shown in the figure above. The 1.0-kg part falls straight down after breakup with an initial speed of 10.0 m/s, the 0.7-kg part moves in the original forward direction, and the 0.3-kg part goes straight up. Where does the 0.7-kg piece land relative to where it was fired from? Assume that the ground is level. Use $g$ = 9.80 m/s². Enter the horizontal distance from the launch point in meters."
  answer="480"
  accept="490"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$480\ \text{m}$"
  hint="Treat the motion in two stages, before and after the break-up, with the equations of Section 4.3 Projectile Motion."
>}}

### Calculate momentum in two dimensions, as a vector quantity

{{< mediafigure src="physics-1/CNX_UPhysics_09_05_hawk_dove_img" kind="diagram" alt="A falcon dives down and to the right toward a pigeon that is flying to the right. The arrow from the falcon’s head is labeled vector v sub 1,i = (28.0 m/s) v hat sub 1,i, and the angle between it and a dashed horizontal line is labeled 35°. A shorter arrow, pointing right from the pigeon’s head, is labeled vector v sub 2,i = (7.00 m/s) i hat." >}}
(credit “falcon”: modification of work by “USFWS Mountain-Prairie”/Flickr; credit “pigeon”: modification of work by Jacob Spinks)
{{< /mediafigure >}}

{{< fillin
  question="A 0.90-kg falcon is diving at 28.0 m/s at a downward angle of $35^\circ$. It catches a 0.325-kg pigeon from behind in midair, as shown in the figure above. What is their combined velocity after impact if the pigeon’s initial velocity was 7.00 m/s directed horizontally? Note that $\hat{\mathbf{v}}_{1,\text{i}}$ is a unit vector pointing in the direction in which the falcon is initially flying. Enter the magnitude of the velocity in m/s."
  answer="22"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$22\ \text{m/s}$"
  hint="Write the conservation of momentum separately for the horizontal and the vertical direction, then draw the right triangle that the two components of the final velocity form."
>}}

{{< fillin
  question="A 0.90-kg falcon is diving at 28.0 m/s at a downward angle of $35^\circ$. It catches a 0.325-kg pigeon from behind in midair, as shown in the figure above. What is their combined velocity after impact if the pigeon’s initial velocity was 7.00 m/s directed horizontally? Note that $\hat{\mathbf{v}}_{1,\text{i}}$ is a unit vector pointing in the direction in which the falcon is initially flying. Enter the direction of the velocity as an angle in degrees, measured below the horizontal."
  answer="32"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$32^\circ$ below the horizontal"
  hint="Write the conservation of momentum separately for the horizontal and the vertical direction, then draw the right triangle that the two components of the final velocity form."
>}}

{{< fillin
  question="An oxygen atom (mass 16 u) moving at 733 m/s at $15.0^\circ$ with respect to the $\hat{\mathbf{i}}$ direction collides and sticks to an oxygen molecule (mass 32 u) moving at 528 m/s at $128^\circ$ with respect to the $\hat{\mathbf{i}}$ direction. The two stick together to form ozone. What is the final velocity of the ozone molecule? Enter the magnitude of the final velocity in m/s."
  answer="340"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$340\ \text{m/s}$"
  hint="Write the conservation of momentum separately for the $x$- and the $y$-direction, then draw the right triangle that the two components of the final velocity form."
>}}

{{< fillin
  question="An oxygen atom (mass 16 u) moving at 733 m/s at $15.0^\circ$ with respect to the $\hat{\mathbf{i}}$ direction collides and sticks to an oxygen molecule (mass 32 u) moving at 528 m/s at $128^\circ$ with respect to the $\hat{\mathbf{i}}$ direction. The two stick together to form ozone. What is the final velocity of the ozone molecule? Enter the direction of the final velocity as an angle in degrees, measured counterclockwise from the $\hat{\mathbf{i}}$ direction."
  answer="87"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$87^\circ$"
  hint="Write the conservation of momentum separately for the $x$- and the $y$-direction, then draw the right triangle that the two components of the final velocity form."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 9.5: Collisions in Multiple Dimensions](https://openstax.org/books/university-physics-volume-1/pages/9-5-collisions-in-multiple-dimensions) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its boxed equation kept in a box, its axis letters and quantity symbols set as math in running text, the subscripts of the car, of the truck, and of the wreckage each set one way throughout the traffic example, the subscript of the final velocity set upright in the equation for its magnitude, a missing comma added to one subscript in the scuba-tank example, the unit of one square root there written once after it, the units the source stacks as fractions written with a slash outside the unit conversions, and digit-grouping commas added to the four-digit numbers inside math; long equations broken into aligned rows to fit the column; cross-references to numbered figures replaced by describing phrases; the Problem-Solving Strategy rendered as a callout, with the step numbers its last step names corrected and a Source note; the sentence on what makes a collision two-dimensional corrected, with a Source note, and a Source note added on when the equations for the components of the final velocity hold; the two worked examples set as prose, with the parts the source titles; in the traffic example, the intermediate values printed with the digits carried, the speed and the angle of the wreckage corrected, with a Source note, and the earlier section its Significance refers to named and linked to its page; in the scuba-tank example, the intermediate values printed with the digits carried, the results that change with them and the final angle corrected, and a missing square supplied, with a Source note; the seven figures re-encoded as WebP, with alt text written from the artwork and an extended description added to one; a Source note added on two labels of the figure of the momentum components; the two Check Your Understanding questions adapted as two self-checks at their source positions, without their label, their printed answers serving as the model answers rather than appearing as text; the last sentence of the model answer on velocities that are not at right angles corrected, with a Source note; in the question on the air in the tank, one misprinted word of the stem corrected, with a Source note, and, in its model answer, the names of two quantities and the letter for one of them, one computed value, one comparison, and what is said of neglecting the air corrected, and a sentence on the solution method added, with a Source note; the six end-of-section exercises the source keys (one Conceptual Question and five Problems) adapted into the interactive Practice block as 10 fill-ins and one self-check, one item per lettered part and per quantity asked, each with its exercise’s lead-in, and with a sentence added after each fill-in’s stem naming what to enter; a phrase added to the stems of the falcon and the projectile exercises pointing to the figure above them; a sentence added to the question on where the projectile’s 0.7-kg piece lands saying that the ground is level; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the unit vectors of the velocities in two stems set in one parenthesis with the unit after it; a line on how to type a vector added above the first vector question; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; a sentence with an example added to the model answer on momentum conserved in one direction, with a Source note; and the five end-of-section exercises the source prints no answer for omitted.</small>
