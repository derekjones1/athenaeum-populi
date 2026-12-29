---
title: Work-Energy Theorem
description: >-
  The net work done on a particle and the change in its kinetic energy, with
  the work-energy theorem used to find a particle’s motion from the forces
  acting on it, and the forces from its motion — adapted from OpenStax
  University Physics Volume 1, Section 7.3.
source_section: "7.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply the work-energy theorem to find information about the motion of a particle, given the forces acting on it
- Use the work-energy theorem to find information about the forces acting on a particle, given information about its motion
{{< /callout >}}

We have discussed how to find the work done on a particle by the forces that act on it, but how is that work manifested in the motion of the particle? According to Newton’s second law of motion, the sum of all the forces acting on a particle, or the net force, determines the rate of change in the momentum of the particle, or its motion. Therefore, we should consider the work done by all the forces acting on a particle, or the **net work**, to see what effect it has on the particle’s motion.

Let’s start by looking at the net work done on a particle as it moves over an infinitesimal displacement, which is the dot product of the net force and the displacement: $dW_\text{net} = \vec{\mathbf{F}}_\text{net} \cdot d\vec{\mathbf{r}}$. Newton’s second law tells us that $\vec{\mathbf{F}}_\text{net} = m(d\vec{\mathbf{v}}/dt)$, so $dW_\text{net} = m(d\vec{\mathbf{v}}/dt) \cdot d\vec{\mathbf{r}}$. For the mathematical functions describing the motion of a physical particle, we can rearrange the differentials $dt$, etc., as algebraic quantities in this expression, that is,

$$\begin{aligned} dW_\text{net} &= m\left(\frac{d\vec{\mathbf{v}}}{dt}\right) \cdot d\vec{\mathbf{r}} \\[6pt] &= m\,d\vec{\mathbf{v}} \cdot \left(\frac{d\vec{\mathbf{r}}}{dt}\right) = m\vec{\mathbf{v}} \cdot d\vec{\mathbf{v}} \end{aligned}$$

where we substituted the velocity for the time derivative of the displacement and used the commutative property of the dot product ([Section 2.4 Products of Vectors](/physical-sciences/physics-1/02-vectors/04-products-of-vectors/)). Since derivatives and integrals of scalars are probably more familiar to you at this point, we express the dot product in terms of Cartesian coordinates before we integrate between any two points $A$ and $B$ on the particle’s trajectory. This gives us the net work done on the particle:

$$\begin{aligned} &W_{\text{net},AB} \\[6pt] &= \int_A^B (mv_x\,dv_x + mv_y\,dv_y + mv_z\,dv_z) \\[12pt] &= \frac{1}{2}m\left|v_x^2 + v_y^2 + v_z^2\right|_A^B \\[6pt] &= \left|\frac{1}{2}mv^2\right|_A^B = K_B - K_A \end{aligned}$$

In the middle step, we used the fact that the square of the velocity is the sum of the squares of its Cartesian components, and in the last step, we used the definition of the particle’s kinetic energy. This important result is called the **work-energy theorem** (see the photograph below).

{{< titledbox title="Work-Energy Theorem" >}}
The net work done on a particle equals the change in the particle’s kinetic energy:

$$W_\text{net} = K_B - K_A$$
{{< /titledbox >}}

{{< mediafigure src="physics-1/CNX_UPhysics_07_03_HorsePull" kind="photo" eager="true" alt="Two brown horses in black harness, side by side, strain to the left along a dirt track, with dust rising around their hooves. Bars and chains behind them lead to a load of large concrete blocks. A man in a brown shirt and jeans walks beside the load holding the long reins, and two other men stand beyond the first. Spectators crowd behind a metal fence, in front of a tent with blue and white stripes." >}}
Horse pulls are common events at state fairs. The work done by the horses pulling on the load results in a change in kinetic energy of the load, ultimately going faster. (credit: modification of work by “Jassen”/Flickr)
{{< /mediafigure >}}

According to this theorem, when an object slows down, its final kinetic energy is less than its initial kinetic energy, the change in its kinetic energy is negative, and so is the net work done on it. If an object speeds up, the net work done on it is positive. When calculating the net work, you must include all the forces that act on an object. If you leave out any forces that act on an object, or if you include any forces that don’t act on it, you will get a wrong result.

The importance of the work-energy theorem, and the further generalizations to which it leads, is that it makes some types of calculations much simpler to accomplish than they would be by trying to solve Newton’s second law. For example, in the chapter on Newton’s laws of motion ([Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/)), we found the speed of an object sliding down a frictionless plane by solving Newton’s second law for the acceleration and using kinematic equations for constant acceleration, obtaining

$$v_\text{f}^2 = v_\text{i}^2 + 2g(s_\text{f} - s_\text{i})\sin\theta$$

where $s$ is the displacement down the plane.

*Source note:* [Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/) finds the acceleration of an object sliding down a frictionless incline, $g\sin\theta$, but not its speed. The equation above follows from that acceleration and the equation for $v^2$ in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/).

We can also get this result from the work-energy theorem and the definition of work in [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/). Since only two forces are acting on the object—gravity and the normal force—and the normal force doesn’t do any work, the net work is just the work done by gravity. The work $dW$ is the dot product of the force of gravity or $\vec{\mathbf{F}} = -mg\hat{\mathbf{j}}$ and the displacement $d\vec{\mathbf{r}} = dx\,\hat{\mathbf{i}} + dy\,\hat{\mathbf{j}}$. After taking the dot product and integrating from an initial position $y_\text{i}$ to a final position $y_\text{f}$, one finds the net work as

$$W_\text{net} = W_\text{grav} = -mg(y_\text{f} - y_\text{i})$$

where $y$ is positive up. The work-energy theorem says that this equals the change in kinetic energy:

$$-mg(y_\text{f} - y_\text{i}) = \frac{1}{2}m(v_\text{f}^2 - v_\text{i}^2)$$

Using a right triangle, we can see that $(y_\text{f} - y_\text{i}) = -(s_\text{f} - s_\text{i})\sin\theta$, so the result for the final speed is the same.

*Source note:* the source prints the relation in the paragraph above without its minus sign. Here $s$ is measured down the plane and $y$ is positive up, so one falls as the other grows.

*Source note:* in the sentence above that opens “We can also get this result,” the source gives an equation of [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/) as the place of the work-energy theorem. That equation defines the work done by a force; the theorem is the one in the box above.

What is gained by using the work-energy theorem? The answer is that for a frictionless plane surface, not much. However, Newton’s second law is easy to solve only for this particular case, whereas the work-energy theorem gives the final speed for any shaped frictionless surface. For an arbitrary curved surface, the normal force is not constant, and Newton’s second law may be difficult or impossible to solve analytically. Constant or not, for motion along a surface, the normal force never does any work, because it’s perpendicular to the displacement. A calculation using the work-energy theorem avoids this difficulty and applies to more general situations.

*Source note:* the statement above that the normal force never does any work for motion along a surface holds for a surface at rest. The normal force from a surface that moves can do work on an object that slides along it, as a wedge that is free to recoil does on a block sliding down it.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Work-Energy Theorem.*

1. Draw a free-body diagram for each force on the object.
2. Determine whether or not each force does work over the displacement in the diagram. Be sure to keep any positive or negative signs in the work done.
3. Add up the total amount of work done by each force.
4. Set this total work equal to the change in kinetic energy and solve for any unknown parameter.
5. Check your answers. If the object is traveling at a constant speed or zero acceleration, the total work done should be zero and match the change in kinetic energy. If the total work is positive, the object must have sped up or increased kinetic energy. If the total work is negative, the object must have slowed down or decreased kinetic energy.
{{< /callout >}}

**Example.** *Loop-the-Loop.* The frictionless track for a toy car includes a loop-the-loop of radius $R$. How high, measured from the bottom of the loop, must the car be placed to start from rest on the approaching section of track and go all the way around the loop?

{{< mediafigure src="physics-1/CNX_UPhysics_07_03_Loop" kind="diagram" alt="An orange track curves down from the upper left to level ground, where it meets the bottom of a circular loop and then runs level to the right. Point 1, on the slope, is labeled v₁ = 0; its height above the ground is marked y₁ and is drawn slightly greater than the height of the loop. Point 2 is at the top of the loop, at a height marked y₂ = 2R. An arrow labeled R runs from the center of the loop to the track. At the top of the loop two red arrows point straight down, a short one labeled N and a longer one labeled mg." >}}
A frictionless track for a toy car has a loop-the-loop in it. How high must the car start so that it can go around the loop without falling off?
{{< /mediafigure >}}

*Source note:* the starting point in the figure above is not drawn to scale; the example finds how high it must be.

**Strategy.** The free-body diagram at the final position of the object is drawn in the figure above. The gravitational work is the only work done over the displacement that is not zero. Since the weight points in the same direction as the net vertical displacement, the total work done by the gravitational force is positive. From the work-energy theorem, the starting height determines the speed of the car at the top of the loop,

$$-mg(y_2 - y_1) = \frac{1}{2}mv_2^2$$

where the notation is shown in the accompanying figure. At the top of the loop, the normal force and gravity are both down and the acceleration is centripetal, so

$$a_\text{top} = \frac{F}{m} = \frac{N + mg}{m} = \frac{v_2^2}{R}$$

The condition for maintaining contact with the track is that there must be some normal force, however slight; that is, $N > 0$. Substituting for $v_2^2$ and $N$, we can find the condition for $y_1$.

**Solution.** Implement the steps in the strategy to arrive at the desired result:

$$\begin{aligned} N &= -mg + \frac{mv_2^2}{R} \\[6pt] &= \frac{-mgR + 2mg(y_1 - 2R)}{R} > 0 \\[6pt] \text{or}\quad y_1 &> \frac{5R}{2} \end{aligned}$$

**Significance.** On the surface of the loop, the normal component of gravity and the normal contact force must provide the centripetal acceleration of the car going around the loop. The tangential component of gravity slows down or speeds up the car. A child would find out how high to start the car by trial and error, but now that you know the work-energy theorem, you can predict the minimum height (as well as other more useful results) from physical principles. By using the work-energy theorem, you did not have to solve a differential equation to determine the height.

{{< fillin
  question="Suppose the radius of the loop-the-loop in the example above is 15 cm and the toy car starts from rest at a height of 45 cm above the bottom. What is its speed at the top of the loop? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="1.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.7\ \text{m/s}$"
  hint="Apply the work-energy theorem between the starting point and the top of the loop. The figure in the example shows how the height of the top is related to the radius."
>}}

{{< callout type="info" >}}
**Interactive**

Watch this [video to see a looping rollercoaster](https://openstax.org/l/21rollcoas).
{{< /callout >}}

In situations where the motion of an object is known, but the values of one or more of the forces acting on it are not known, you may be able to use the work-energy theorem to get some information about the forces. Work depends on the force and the distance over which it acts, so the information is provided via their product.

**Example.** *Determining a Stopping Force.* A bullet has a mass of 40 grains (2.59 g) and a muzzle velocity of 1100 ft./s (335 m/s). It can penetrate eight 1-inch pine boards, each with thickness 0.75 inches. What is the average stopping force exerted by the wood, as shown in the figure below?

{{< mediafigure src="physics-1/CNX_UPhysics_07_03_Ex2" kind="diagram" alt="Two drawings of the same eight upright boards, standing side by side with their faces touching. (a) Bullet strikes boards: a bullet is to the left of the boards, with a green arrow under it pointing right, labeled v = 335 m/s. (b) Boards stop bullet: the bullet is at the right end of the row, its back half inside the last board and its tip outside. A thin horizontal line runs through the boards to the back of the bullet, and a curved arrow leads to it from the words “Stopping distance.”" >}}
The boards exert a force to stop the bullet. As a result, the boards do work and the bullet loses kinetic energy.
{{< /mediafigure >}}

**Strategy.** We can assume that under the general conditions stated, the bullet loses all its kinetic energy penetrating the boards, so the work-energy theorem says its initial kinetic energy is equal to the average stopping force times the distance penetrated. The change in the bullet’s kinetic energy and the net work done stopping it are both negative, so when you write out the work-energy theorem, with the net work equal to the average force times the stopping distance, that’s what you get. The total thickness of eight 1-inch pine boards that the bullet penetrates is $8 \times \frac{3}{4}\ \text{in.} = 6\ \text{in.} = 15.2\ \text{cm}$.

**Solution.** Applying the work-energy theorem, we get

$$W_\text{net} = -F_\text{ave}\Delta s_\text{stop} = -K_\text{initial}$$

so

$$\begin{aligned} F_\text{ave} &= \frac{\frac{1}{2}mv^2}{\Delta s_\text{stop}} \\[6pt] &= \frac{\frac{1}{2}(2.6 \times 10^{-3}\ \text{kg})(335\ \text{m/s})^2}{0.152\ \text{m}} \\[6pt] &= 960\ \text{N} \end{aligned}$$

**Significance.** We could have used Newton’s second law and kinematics in this example, but the work-energy theorem also supplies an answer to less simple situations. The penetration of a bullet, fired vertically upward into a block of wood, is discussed in one section of Asif Shakur’s recent article (“Bullet-Block Science Video Puzzle.” *The Physics Teacher* (January 2015) 53(1): 15–16). If the bullet is fired dead center into the block, it loses nearly all its kinetic energy and penetrates slightly farther than if fired off-center. The reason is that if the bullet hits off-center, there is a little more kinetic energy left after it stops penetrating, because the block rotates as well as rises. The work-energy theorem implies that a smaller change in kinetic energy results in a smaller penetration. You will understand more of the physics in this interesting article after you finish reading Chapter 11, Angular Momentum.

*Source note:* in the problem of the example above, the source prints the mass of the bullet as 2.60 g. One grain is 64.79891 mg ([NIST Special Publication 811, Appendix B.8](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8)), so 40 grains is 2.59 g; the average force is still 960 N to two significant figures.

*Source note:* in the Significance of the example above, the source says that a bullet fired dead center loses all its kinetic energy, and that one fired off-center has a little kinetic energy left because the block rotates. The block rises in both cases ([Shakur, *The Physics Teacher* 53, 15–16 (2015)](https://doi.org/10.1119/1.4904234)), so some kinetic energy is left in both, and the rotation adds to it.

{{< callout type="info" >}}
**Interactive**

Learn more about work and energy in this [PhET simulation called “the ramp.”](https://openstax.org/l/21ramp) Try changing the force pushing the box and the frictional force along the incline. The work and energy plots can be examined to note the total work done and change in kinetic energy of the box.
{{< /callout >}}

## Summary

- Because the net force on a particle is equal to its mass times the derivative of its velocity, the integral for the net work done on the particle is equal to the change in the particle’s kinetic energy. This is the work-energy theorem.
- You can use the work-energy theorem to find certain properties of a system, without having to solve the differential equation for Newton’s second law.

## Key terms

- **net work** — work done by all the forces acting on an object.
- **work-energy theorem** — net work done on a particle is equal to the change in its kinetic energy.

## Practice

### Apply the work-energy theorem to find information about the motion of a particle, given the forces acting on it

{{< mediafigure src="physics-1/CNX_UPhysics_07_03_Mower_img" kind="diagram" alt="A person walks to the right behind a lawn mower on grass, with both hands on its handle, which slopes down to the mower. Three arrows start at the hands. A long blue arrow, vector d, points horizontally to the right. A red arrow, vector F, points down and to the right along the handle. A thin red arrow labeled F cos θ points to the right just above vector d and ends directly above the head of vector F, where a dashed vertical line joins the two. The angle between vectors F and d is marked θ. The equation W = Fd cos θ is printed above." >}}
{{< /mediafigure >}}

{{< selfcheck question="The person shown in the figure above does work on the lawn mower. Under what conditions would the mower gain energy from the person pushing the mower? Under what conditions would it lose energy?" hint="Use the equation for the work that the figure prints, and ask what the sign of the work done on the mower says about its energy." >}}
The mower would gain energy if $-90^\circ < \theta < 90^\circ$. It would lose energy if $90^\circ < \theta < 270^\circ$. The mower may also lose energy due to friction with the grass while pushing; however, we are not concerned with that energy loss for this problem.
===CHECKS===
the mower would gain energy if −90° < θ < 90°
it would lose energy if 90° < θ < 270°
{{< /selfcheck >}}

{{< fillin
  question="Two marbles of masses $m$ and $2m$ are dropped from a height $h$. Compare their kinetic energies when they reach the ground. Enter the ratio of the kinetic energy of the second marble to the kinetic energy of the first marble as a single number."
  answer="2"
  answerForm="whole-number"
  answerDisplay="$2$"
  hint="Apply the work-energy theorem to each marble, from the release to the ground."
>}}

{{< followup >}}
{{< selfcheck question="Two marbles of masses $m$ and $2m$ are dropped from a height $h$. Compare their kinetic energies when they reach the ground. Give the reason for your answer." hint="Apply the work-energy theorem to each marble, from the release to the ground." >}}
The second marble has twice the kinetic energy of the first because kinetic energy is directly proportional to mass, like the work done by gravity.
===CHECKS===
the second marble has twice the kinetic energy of the first
kinetic energy is directly proportional to mass, like the work done by gravity
{{< /selfcheck >}}
{{< /followup >}}

{{< fillin
  question="A constant 10-N horizontal force is applied to a 20-kg cart at rest on a level floor. If friction is negligible, what is the speed of the cart when it has been pushed 8.0 m? Enter the speed in m/s."
  answer="2.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.8\ \text{m/s}$"
  hint="Ask which of the forces on the cart do work, and apply the work-energy theorem."
>}}

{{< fillin
  question="A small object is placed at the top of an incline that is essentially frictionless. The object slides down the incline onto a rough horizontal surface, where it stops in 5.0 s after traveling 60 m. What is the speed of the object at the bottom of the incline and its acceleration along the horizontal surface? Enter the speed in m/s."
  answer="24"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$24\ \text{m/s}$"
  hint="The force of friction on the horizontal surface is constant, so the equations of Section 3.4 Motion with Constant Acceleration apply there."
>}}

{{< fillin
  question="A small object is placed at the top of an incline that is essentially frictionless. The object slides down the incline onto a rough horizontal surface, where it stops in 5.0 s after traveling 60 m. What is the speed of the object at the bottom of the incline and its acceleration along the horizontal surface? Enter the acceleration in m/s², with the direction of the object’s motion as the positive direction."
  answer="-4.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-4.8\ \text{m/s}^2$"
  hint="The force of friction on the horizontal surface is constant, so the equations of Section 3.4 Motion with Constant Acceleration apply there."
>}}

{{< fillin
  question="A small object is placed at the top of an incline that is essentially frictionless. The object slides down the incline onto a rough horizontal surface, where it stops in 5.0 s after traveling 60 m. What is the height of the incline? Use $g$ = 9.80 m/s². Enter the height in meters."
  answer="29"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$29\ \text{m}$"
  hint="Find the speed at the bottom of the incline first. Then apply the work-energy theorem to the slide down the incline."
>}}

{{< fillin
  question="A 0.22LR-caliber bullet like that mentioned in the example above on determining a stopping force is fired into a door made of a single thickness of 1-inch pine boards. How fast would the bullet be traveling after it penetrated through the door? (In the example above, the bullet’s speed is 335 m/s, and eight such boards stop it.) Enter the speed in m/s."
  answer="313"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$313\ \text{m/s}$"
  hint="Take the average force of the wood to be the same in each board, and apply the work-energy theorem to the bullet’s passage through one board."
>}}

### Use the work-energy theorem to find information about the forces acting on a particle, given information about its motion

{{< selfcheck question="Suppose you are jogging at constant velocity. Are you doing any work on the environment and vice versa?" hint="Ask what the work-energy theorem says about the total work when the velocity is constant, and which forces act between you and your surroundings." >}}
Unless the environment is nearly frictionless, you are doing some positive work on the environment to cancel out the frictional work against you, resulting in zero total work producing a constant velocity.

*Source note:* the two works in this answer are done on different bodies, you and the environment. With you treated as a particle, the total work done on you is zero because the forward force on you does as much positive work as the air does negative work.
===CHECKS===
you are doing some positive work on the environment to cancel out the frictional work against you
{{< /selfcheck >}}

{{< fillin
  question="A car’s bumper is designed to withstand a 4.0-km/h (1.1-m/s) collision with an immovable object without damage to the body of the car. The bumper cushions the shock by absorbing the force over a distance. Calculate the magnitude of the average force on a bumper that collapses 0.200 m while bringing a 900-kg car to rest from an initial speed of 1.1 m/s. Enter the magnitude of the average force in kilonewtons."
  answer="2.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.7\ \text{kN}$"
  hint="Apply the work-energy theorem to the car over the distance that the bumper collapses."
>}}

{{< fillin
  question="Using energy considerations, calculate the average force a 60.0-kg sprinter exerts backward on the track to accelerate from 2.00 to 8.00 m/s in a distance of 25.0 m, if he encounters a headwind that exerts an average force of 30.0 N against him. Enter the magnitude of the average force in newtons."
  answer="102.0"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$102.0\ \text{N}$"
  hint="Include every horizontal force on the sprinter in the net work, and apply the work-energy theorem. Newton’s third law relates the force on the track to the force on the sprinter."
>}}

{{< fillin
  question="Compare the work required to stop a 100-kg crate sliding at 1.0 m/s and an 8.0-g bullet traveling at 500 m/s. Enter the ratio of the work required to stop the bullet to the work required to stop the crate as a single number."
  answer="20"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20$"
  hint="Apply the work-energy theorem to each object, from its initial speed to rest."
>}}

{{< fillin
  question="An 8.0-g bullet with a speed of 800 m/s is shot into a wooden block and penetrates 20 cm before stopping. What is the average force of the wood on the bullet? Assume the block does not move. Enter the magnitude of the average force in kilonewtons."
  answer="13"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$13\ \text{kN}$"
  hint="Apply the work-energy theorem to the bullet over the distance that it penetrates."
>}}

{{< fillin
  question="When a 3.0-kg block is pushed against a massless spring of force constant $4.5 \times 10^{3}$ N/m, the spring is compressed 8.0 cm. The block is released, and it slides 2.0 m (from the point at which it is released) across a horizontal surface before friction stops it. What is the coefficient of kinetic friction between the block and the surface? Use $g$ = 9.80 m/s². Enter the coefficient of kinetic friction."
  answer="0.24"
  accept="0.25"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.24$"
  hint="Apply the work-energy theorem from the release of the block to its stop, with the work done by a spring from Section 7.1 Work and the work done by friction."
>}}

*Source note:* the answer graded here is not the one the source prints for the coefficient of kinetic friction; the source’s value does not follow from the stem’s data.

---

<small>This section is adapted from [University Physics Volume 1, Section 7.3: Work-Energy Theorem](https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its titled box kept as a box with its title; the Problem-Solving Strategy rendered as a callout; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities and of points set as math in running text; four long displays broken onto separate rows; the two worked examples set as prose, with the parts the source titles; numbered references to figures and to the examples replaced by descriptions, the references to equations of Section 2.4 and Section 7.1 replaced by links to those sections’ pages, the reference to the chapter on Newton’s laws of motion followed by a link to the section meant, and Chapter 11 named by its number; the sentence that places the work-energy theorem in Section 7.1 corrected, with a Source note, and a Source note added on what Section 5.6 finds; the sign of the relation between the height and the distance down the plane, and, in the example on the stopping force, the mass of the bullet in grams and the kinetic energy it has left when it stops penetrating the block, corrected, each with a Source note; Source notes added on the work of the normal force, on the starting point drawn in the figure of the loop-the-loop, and, inside the model answer, on the two works in the exercise on jogging; two hyphens that stand for dashes in the sentence on the two forces set as dashes, one in a range of pages as an en dash, the brackets around the article cited set as parentheses, and the arrow over the infinitesimal displacement set over its second letter, as elsewhere in the section; the links to the video and to the simulation placed on the words that name each; the Check Your Understanding exercise carried as one fill-in at its source position, without its label, its printed answer serving as the key rather than appearing as text, with a sentence added after its stem naming the quantity to enter; the 11 end-of-section exercises the source keys (three Conceptual Questions and eight Problems) adapted into the interactive Practice block as 14 items (11 fill-ins and three self-checks), with a sentence added after each fill-in stem naming what to enter, and the 12 exercises without a printed answer omitted; the exercise on the object that slides onto a rough surface carried as one item for each quantity it asks for, every stem keeping the givens; “shown below” in the stem on the lawn mower replaced by “shown in the figure above”; a parenthesis added to the stem on the bullet fired into a door, giving the bullet’s speed and the number of boards from the worked example; the comparison of the crate and the bullet and that of the two marbles each asked as a ratio, and the question on the marbles asked again as a self-check, with a sentence asking for the reason, which appears only when the fill-in before it is answered correctly; the magnitude alone asked for the average force of the sprinter on the track and of the wood on the bullet, where the source’s answers print no direction; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key corrected for the coefficient of kinetic friction between the block and the surface, with a Source note; and the four figures re-encoded as WebP, with alt text written from the artwork.</small>
