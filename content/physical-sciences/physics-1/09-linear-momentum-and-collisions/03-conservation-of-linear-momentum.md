---
title: Conservation of Linear Momentum
description: >-
  Why the total momentum of a system is conserved, the two requirements for a
  closed system, choosing the system, and using conservation of momentum to
  find an unknown velocity — adapted from OpenStax University Physics Volume 1,
  Section 9.3.
source_section: "9.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning of “conservation of momentum”
- Correctly identify if a system is, or is not, closed
- Define a system whose momentum is conserved
- Mathematically express conservation of momentum for a given system
- Calculate an unknown quantity using conservation of momentum
{{< /callout >}}

Recall Newton’s third law: When two objects of masses $m_1$ and $m_2$ interact (meaning that they apply forces on each other), the force that object 2 applies to object 1 is equal in magnitude and opposite in direction to the force that object 1 applies on object 2. Let:

- $\vec{\mathbf{F}}_{21}$ = the force on $m_1$ from $m_2$
- $\vec{\mathbf{F}}_{12}$ = the force on $m_2$ from $m_1$

Then, in symbols, Newton’s third law says

$$\begin{aligned} \vec{\mathbf{F}}_{21} &= -\vec{\mathbf{F}}_{12} \\ m_1\vec{\mathbf{a}}_1 &= -m_2\vec{\mathbf{a}}_2 \end{aligned}$$

(Recall that these two forces do not cancel because they are applied to different objects. $F_{21}$ causes $m_1$ to accelerate, and $F_{12}$ causes $m_2$ to accelerate.)

Although the magnitudes of the forces on the objects are the same, the accelerations are not, simply because the masses (in general) are different. Therefore, the changes in velocity of each object are different:

$$\frac{d\vec{\mathbf{v}}_1}{dt} \ne \frac{d\vec{\mathbf{v}}_2}{dt}$$

However, the products of the mass and the change of velocity *are* equal (in magnitude):

{{< equationbox >}}
$$m_1\frac{d\vec{\mathbf{v}}_1}{dt} = -m_2\frac{d\vec{\mathbf{v}}_2}{dt}$$
{{< /equationbox >}}

It’s a good idea, at this point, to make sure you’re clear on the physical meaning of the derivatives in the boxed equation above. Because of the interaction, each object ends up getting its velocity changed, by an amount $dv$. Furthermore, the interaction occurs over a time interval $dt$, which means that the change of velocities also occurs over $dt$. This time interval is the same for each object.

*Source note:* the source names here the equation that defines impulse in [Section 9.2 Impulse and Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/02-impulse-and-collisions/). The derivatives that the paragraph explains are those of the boxed equation above.

Let’s assume, for the moment, that the masses of the objects do not change during the interaction. (We’ll relax this restriction later.) In that case, we can pull the masses inside the derivatives:

$$\frac{d}{dt}(m_1\vec{\mathbf{v}}_1) = -\frac{d}{dt}(m_2\vec{\mathbf{v}}_2)$$

and thus

{{< equationbox >}}
$$\frac{d\vec{\mathbf{p}}_1}{dt} = -\frac{d\vec{\mathbf{p}}_2}{dt}$$
{{< /equationbox >}}

This says that *the rate at which momentum changes is the same in magnitude for both objects.* The masses are different, and the changes of velocity are different, but the rate of change of the product of $m$ and $\vec{\mathbf{v}}$ is the same in magnitude.

*Source note:* the words “in magnitude” are added twice in the paragraph above. The source says only that the two rates are the same; by the equation above they are opposite in direction.

Physically, this means that during the interaction of the two objects ($m_1$ and $m_2$), both objects have their momentum changed; but those changes are identical in magnitude, though opposite in sign. For example, the momentum of object 1 might increase, which means that the momentum of object 2 decreases by exactly the same amount.

In light of this, let’s re-write the equation for the derivatives of $m_1\vec{\mathbf{v}}_1$ and $m_2\vec{\mathbf{v}}_2$ in a more suggestive form:

{{< equationbox >}}
$$\frac{d\vec{\mathbf{p}}_1}{dt} + \frac{d\vec{\mathbf{p}}_2}{dt} = 0$$
{{< /equationbox >}}

This says that during the interaction, although object 1’s momentum changes, and object 2’s momentum also changes, these two changes cancel each other out, so that the total change of momentum of the two objects together is zero.

Since the total combined momentum of the two objects together never changes, then we could write

$$\frac{d}{dt}(\vec{\mathbf{p}}_1 + \vec{\mathbf{p}}_2) = 0$$

from which it follows that

$$\vec{\mathbf{p}}_1 + \vec{\mathbf{p}}_2 = \text{constant}$$

As shown in the figure below, the total momentum of the system before and after the collision remains the same.

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_Balls" kind="diagram" eager="true" alt="Yellow ball 1 and blue ball 2, each with an arrow for its momentum. Before the collision, ball 1 moves down and to the right, toward ball 2, and ball 2 moves to the left and slightly down. After it, ball 1 moves to the right, and ball 2 moves down and to the left. Above each pair, the two momenta are drawn tail to head: vector p₁ then vector p₂ on the left, vector p′₁ then vector p′₂ on the right. A red arrow from the first tail to the last head is the total. The two red arrows are about equally long, and both point almost straight down." >}}
Before the collision, the two billiard balls travel with momenta $\vec{\mathbf{p}}_1$ and $\vec{\mathbf{p}}_2$. The total momentum of the system is the sum of these, as shown by the red vector labeled $\vec{\mathbf{p}}_\text{total}$ on the left. After the collision, the two billiard balls travel with different momenta $\vec{\mathbf{p}}'_1$ and $\vec{\mathbf{p}}'_2$. The total momentum, however, has not changed, as shown by the red vector arrow $\vec{\mathbf{p}}'_\text{total}$ on the right.
{{< /mediafigure >}}

Generalizing this result to $N$ objects, we obtain

{{< equationbox >}}
$$\begin{aligned} \vec{\mathbf{p}}_1 + \vec{\mathbf{p}}_2 + \vec{\mathbf{p}}_3 + \cdots + \vec{\mathbf{p}}_N &= \text{constant} \\ \sum_{j=1}^{N} \vec{\mathbf{p}}_j &= \text{constant} \end{aligned}$$
{{< /equationbox >}}

The boxed equation above is the definition of the total (or net) momentum of a system of $N$ interacting objects, along with the statement that the total momentum of a system of objects is constant in time—or better, is conserved.

{{< titledbox title="Conservation Laws" >}}
If the value of a physical quantity is constant in time, we say that the quantity is conserved.
{{< /titledbox >}}

## Requirements for Momentum Conservation

There is a complication, however. A system must meet two requirements for its momentum to be conserved:

1. *The mass of the system must remain constant during the interaction.*

   As the objects interact (apply forces on each other), they may *transfer* mass from one to another; but any mass one object gains is balanced by the loss of that mass from another. The total mass of the system of objects, therefore, remains unchanged as time passes:

   $$\left[\frac{dm}{dt}\right]_\text{system} = 0$$

2. *The net external force on the system must be zero.*

   As the objects collide, or explode, and move around, they exert forces on each other. However, all of these forces are internal to the system, and thus each of these internal forces is balanced by another internal force that is equal in magnitude and opposite in sign. As a result, the change in momentum caused by each internal force is cancelled by another momentum change that is equal in magnitude and opposite in direction. Therefore, internal forces cannot change the total momentum of a system because the changes sum to zero. However, if there is some external force that acts on all of the objects (gravity, for example, or friction), then this force changes the momentum of the system as a whole; that is to say, the momentum of the system is changed by the external force. Thus, for the momentum of the system to be conserved, we must have

   $$\vec{\mathbf{F}}_\text{ext} = \vec{\mathbf{0}}$$

A system of objects that meets these two requirements is said to be a **closed system** (also called an isolated system). Thus, the more compact way to express this is shown below.

{{< titledbox title="Law of Conservation of Momentum" >}}
The total momentum of a closed system is conserved:

$$\sum_{j=1}^{N} \vec{\mathbf{p}}_j = \text{constant}$$
{{< /titledbox >}}

This statement is called the **Law of Conservation of Momentum**. Along with the conservation of energy, it is one of the foundations upon which all of physics stands. All our experimental evidence supports this statement: from the motions of galactic clusters to the quarks that make up the proton and the neutron, and at every scale in between. *In a closed system, the total momentum never changes.*

Note that there absolutely *can* be external forces acting on the system; but for the system’s momentum to remain constant, these external forces have to cancel, so that the *net* external force is zero. Billiard balls on a table all have a weight force acting on them, but the weights are balanced (canceled) by the normal forces, so there is no *net* force.

## The Meaning of ‘System’

A **system** (mechanical) is the collection of objects in whose motion (kinematics and dynamics) you are interested. If you are analyzing the bounce of a ball on the ground, you are probably only interested in the motion of the ball, and not of Earth; thus, the ball is your system. If you are analyzing a car crash, the two cars together compose your system (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_TwoCars" kind="diagram" alt="Two drawings, Before and After, of a gray car labeled m1 behind a blue car labeled m2, both moving to the right on a road. In each, an outline around the two cars is labeled System of interest. Before: net vector F = vector 0, vector p₁ + vector p₂ = vector p tot, and the arrow vector v₁ is a little longer than the arrow vector v₂. After: vector p′₁ + vector p′₂ = vector p′ tot, and the arrow vector v′₂ is about twice as long as the arrow vector v′₁." >}}
The two cars together form the system that is to be analyzed. It is important to remember that the contents (the mass) of the system do not change before, during, or after the objects in the system interact.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Conservation of Momentum.*

Using conservation of momentum requires four basic steps. The first step is crucial:

1. Identify a closed system (total mass is constant, no net external force acts on the system).
2. Write down an expression representing the total momentum of the system before the “event” (explosion or collision).
3. Write down an expression representing the total momentum of the system after the “event.”
4. Set these two expressions equal to each other, and solve this equation for the desired quantity.
{{< /callout >}}

**Example.** *Colliding Carts.* Two carts in a physics lab roll on a level track, with negligible friction. These carts have small magnets at their ends, so that when they collide, they stick together (shown in the figure below). The first cart has a mass of 675 grams and is rolling at 0.75 m/s to the right; the second has a mass of 500 grams and is rolling at 1.33 m/s, also to the right. After the collision, what is the velocity of the two joined carts?

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_ToyCarts" kind="diagram" alt="Two carts of the same size stand end to end, touching, near the middle of a long, straight, level track. The track has a stop at each end and lies over a wooden board." >}}
Two lab carts collide and stick together after the collision.
{{< /mediafigure >}}

**Strategy.** We have a collision. We’re given masses and initial velocities; we’re asked for the final velocity. This all suggests using conservation of momentum as a method of solution. However, we can only use it if we have a closed system. So we need to be sure that the system we choose has no net external force on it, and that its mass is not changed by the collision.

Defining the system to be the two carts meets the requirements for a closed system: The combined mass of the two carts certainly doesn’t change, and while the carts definitely exert forces on each other, those forces are internal to the system, so they do not change the momentum of the system as a whole. In the vertical direction, the weights of the carts are canceled by the normal forces on the carts from the track.

**Solution.** Conservation of momentum is

$$\vec{\mathbf{p}}_\text{f} = \vec{\mathbf{p}}_\text{i}$$

Define the direction of their initial velocity vectors to be the $+x$-direction. The initial momentum is then

$$\vec{\mathbf{p}}_\text{i} = m_1v_1\hat{\mathbf{i}} + m_2v_2\hat{\mathbf{i}}$$

The final momentum of the now-linked carts is

$$\vec{\mathbf{p}}_\text{f} = (m_1 + m_2)\vec{\mathbf{v}}_\text{f}$$

Equating:

$$\begin{aligned} (m_1 + m_2)\vec{\mathbf{v}}_\text{f} &= m_1v_1\hat{\mathbf{i}} + m_2v_2\hat{\mathbf{i}} \\[6pt] \vec{\mathbf{v}}_\text{f} &= \left(\frac{m_1v_1 + m_2v_2}{m_1 + m_2}\right)\hat{\mathbf{i}} \end{aligned}$$

Substituting the given numbers:

$$\begin{aligned} \vec{\mathbf{v}}_\text{f} &= \left[\frac{(0.675\ \text{kg})(0.75\ \text{m/s}) + (0.5\ \text{kg})(1.33\ \text{m/s})}{1.175\ \text{kg}}\right]\hat{\mathbf{i}} \\[6pt] &= (0.997\ \text{m/s})\hat{\mathbf{i}} \end{aligned}$$

**Significance.** The principles that apply here to two laboratory carts apply identically to all objects of whatever type or size. Even for photons, the concepts of momentum and conservation of momentum are still crucially important even at that scale. (Since they are massless, the momentum of a photon is defined very differently from the momentum of ordinary objects. You will learn about this when you study quantum physics.)

{{< multiplechoice
  question="Suppose the second, smaller cart had been initially moving to the left. What would the sign of the final velocity have been in this case? (Its speed in the example above is 1.33 m/s.) Is the final velocity positive or negative?"
  answer="negative"
  hint="Write the conservation of momentum for the two carts as the example above does, keeping its choice of the $+x$-direction."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Suppose the second, smaller cart had been initially moving to the left. What would the sign of the final velocity have been in this case? (Its speed in the example above is 1.33 m/s.) Give the reason for your answer." hint="Write the conservation of momentum for the two carts as the example above does, keeping its choice of the $+x$-direction." >}}
If the smaller cart were rolling at 1.33 m/s to the left, then conservation of momentum gives

$$\begin{aligned} (m_1 + m_2)\vec{\mathbf{v}}_\text{f} &= m_1v_1\hat{\mathbf{i}} - m_2v_2\hat{\mathbf{i}} \\[6pt] \vec{\mathbf{v}}_\text{f} &= \left(\frac{m_1v_1 - m_2v_2}{m_1 + m_2}\right)\hat{\mathbf{i}} \end{aligned}$$

$$\begin{aligned} \vec{\mathbf{v}}_\text{f} &= \left[\frac{(0.675\ \text{kg})(0.75\ \text{m/s}) - (0.500\ \text{kg})(1.33\ \text{m/s})}{1.175\ \text{kg}}\right]\hat{\mathbf{i}} \\[6pt] &= -(0.135\ \text{m/s})\hat{\mathbf{i}} \end{aligned}$$

Thus, the final velocity is 0.135 m/s to the left. The momentum of the smaller cart, to the left, is larger in size than the momentum of the first cart, to the right, so the final velocity is to the left: its sign is negative.

*Source note:* the last sentence of this answer is added here; the source’s answer ends with the final velocity.
===CHECKS===
the momentum of the smaller cart, to the left, is larger in size than the momentum of the first cart, to the right
its sign is negative
{{< /selfcheck >}}

**Example.** *A Bouncing Superball.* A superball of mass 0.25 kg is dropped from rest from a height of $h$ = 1.50 m above the floor. It bounces with no loss of energy and returns to its initial height (shown in the figure below).

(a) What is the superball’s change of momentum during its bounce on the floor?

(b) What was Earth’s change of momentum due to the ball colliding with the floor?

(c) What was Earth’s change of velocity as a result of this collision?

(This example shows that you have to be careful about defining your system.)

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_Superball" kind="diagram" alt="One ball drawn at four times along a horizontal time axis at floor level, with y upward. At t₀ the ball is at height h above the floor, and vector p₀ = vector 0. At t₁ it is just above the floor, and an arrow from it, labeled −vector p₁, points down. At t₂ it is at the same low height, and an arrow from it, as long as the first and labeled +vector p₂, points up. At t₃ it is at height h again, and vector p₃ = vector 0." >}}
A superball is dropped to the floor ($t_0$), hits the floor ($t_1$), bounces ($t_2$), and returns to its initial height ($t_3$).
{{< /mediafigure >}}

*Source note:* the diagram labels the downward arrow $-\vec{\mathbf{p}}_1$. In the solution below, the downward momentum is $\vec{\mathbf{p}}_1$ itself, and the minus sign stands in front of its magnitude: $\vec{\mathbf{p}}_1 = -p_1\hat{\mathbf{j}}$.

**Strategy.** Since we are asked only about the ball’s change of momentum, we define our system to be the ball. But this is clearly not a closed system; gravity applies a downward force on the ball while it is falling, and the normal force from the floor applies a force during the bounce. Thus, we cannot use conservation of momentum as a strategy. Instead, we simply determine the ball’s momentum just before it collides with the floor and just after, and calculate the difference. We have the ball’s mass, so we need its velocities.

**Solution.** (a) Since this is a one-dimensional problem, we use the scalar form of the equations. Let:

- $p_0$ = the magnitude of the ball’s momentum at time $t_0$, the moment it was released; since it was dropped from rest, this is zero.
- $p_1$ = the magnitude of the ball’s momentum at time $t_1$, the instant just before it hits the floor.
- $p_2$ = the magnitude of the ball’s momentum at time $t_2$, just after it loses contact with the floor after the bounce.

The ball’s change of momentum is

$$\begin{aligned} \Delta\vec{\mathbf{p}} &= \vec{\mathbf{p}}_2 - \vec{\mathbf{p}}_1 \\ &= p_2\hat{\mathbf{j}} - (-p_1\hat{\mathbf{j}}) \\ &= (p_2 + p_1)\hat{\mathbf{j}} \end{aligned}$$

Its velocity just before it hits the floor can be determined from either conservation of energy or kinematics. We use kinematics here; you should re-solve it using conservation of energy and confirm you get the same result.

We want the velocity just before it hits the ground (at time $t_1$). We know its initial velocity $v_0 = 0$ (at time $t_0$), the height it falls, and its acceleration; we don’t know the fall time. We could calculate that, but instead we use

$$\vec{\mathbf{v}}_1 = -\hat{\mathbf{j}}\sqrt{2gy} = -5.4\ \text{m/s}\ \hat{\mathbf{j}}$$

Thus the ball has a momentum of

$$\begin{aligned} \vec{\mathbf{p}}_1 &= (0.25\ \text{kg})(-5.42\ \text{m/s}\ \hat{\mathbf{j}}) \\ &= -(1.4\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

We don’t have an easy way to calculate the momentum after the bounce. Instead, we reason from the symmetry of the situation.

Before the bounce, the ball starts with zero velocity and falls 1.50 m under the influence of gravity, achieving some amount of momentum just before it hits the ground. On the return trip (after the bounce), it starts with some amount of momentum, rises the same 1.50 m it fell, and ends with zero velocity. Thus, the motion after the bounce was the mirror image of the motion before the bounce. From this symmetry, it must be true that the ball’s momentum after the bounce must be equal and opposite to its momentum before the bounce. (This is a subtle but crucial argument; make sure you understand it before you go on.)

Therefore,

$$\vec{\mathbf{p}}_2 = -\vec{\mathbf{p}}_1 = +(1.4\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}}$$

Thus, the ball’s change of momentum during the bounce is

$$\begin{aligned} \Delta\vec{\mathbf{p}} &= \vec{\mathbf{p}}_2 - \vec{\mathbf{p}}_1 \\ &= (1.356\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \\ &\quad - (-1.356\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \\ &= +(2.7\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

(b) What was Earth’s change of momentum due to the ball colliding with the floor?

Your instinctive response may well have been either “zero; the Earth is just too massive for that tiny ball to have affected it” or possibly, “more than zero, but utterly negligible.” But no—if we re-define our system to be the Superball + Earth, then this system is closed (neglecting the gravitational pulls of the Sun, the Moon, and the other planets in the solar system), and therefore the total change of momentum of this new system must be zero. Therefore, Earth’s change of momentum is exactly the same magnitude:

$$\Delta\vec{\mathbf{p}}_\text{Earth} = -2.7\ \text{kg}\cdot\text{m/s}\ \hat{\mathbf{j}}$$

(c) What was Earth’s change of velocity as a result of this collision?

This is where your instinctive feeling is probably correct:

$$\begin{aligned} \Delta\vec{\mathbf{v}}_\text{Earth} &= \frac{\Delta\vec{\mathbf{p}}_\text{Earth}}{M_\text{Earth}} \\[6pt] &= -\frac{2.71\ \text{kg}\cdot\text{m/s}}{5.97 \times 10^{24}\ \text{kg}}\hat{\mathbf{j}} \\[6pt] &= -(4.5 \times 10^{-25}\ \text{m/s})\hat{\mathbf{j}} \end{aligned}$$

This change of Earth’s velocity *is* utterly negligible.

**Significance.** It is important to realize that the answer to part (c) is not a velocity; it is a change of velocity, which is a very different thing. Nevertheless, to give you a feel for just how small that change of velocity is, suppose you were moving with a velocity of $4.5 \times 10^{-25}$ m/s. At this speed, it would take you about 7 million years to travel a distance equal to the diameter of a hydrogen atom.

*Source note:* the source rounds the intermediate values of this example before it uses them again, and so prints 2.8 kg·m/s for the size of the two changes of momentum and $4.7 \times 10^{-25}$ m/s for the size of Earth’s change of velocity. Here a later step prints the digits that are carried, and only the results are rounded. In the product that gives $\vec{\mathbf{p}}_1$, the source also prints one minus sign too many, which is left out here.

{{< multiplechoice
  question="Would the ball’s change of momentum have been larger, smaller, or the same, if it had collided with the floor and stopped (without bouncing)?"
  answer="smaller"
  hint="In each case, find the change of momentum from the ball’s momentum just before and just after it meets the floor, with a direction for each."
>}}
larger
smaller
the same
{{< /multiplechoice >}}

{{< selfcheck question="Would the ball’s change of momentum have been larger, smaller, or the same, if it had collided with the floor and stopped (without bouncing)? Give the reason for your answer." hint="In each case, find the change of momentum from the ball’s momentum just before and just after it meets the floor, with a direction for each." >}}
If the ball does not bounce, its final momentum $\vec{\mathbf{p}}_2$ is zero, so

$$\begin{aligned} \Delta\vec{\mathbf{p}} &= \vec{\mathbf{p}}_2 - \vec{\mathbf{p}}_1 \\ &= (0)\hat{\mathbf{j}} - (-1.4\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \\ &= +(1.4\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

With the bounce, the final momentum is as large as the initial momentum and opposite to it, so the change of momentum without the bounce is half as large: it is smaller.

*Source note:* the last sentence of this answer is added here; the source’s answer gives the change of momentum without comparing it with the one in the example.
===CHECKS===
its final momentum p₂ is zero
the change of momentum without the bounce is half as large: it is smaller
{{< /selfcheck >}}

**Example.** *Ice Hockey 1.* Two hockey pucks of identical mass are on a flat, horizontal ice hockey rink. The red puck is motionless; the blue puck is moving at 2.5 m/s to the left (shown in the figure below). It collides with the motionless red puck. The pucks have a mass of 15 g. After the collision, the red puck is moving at 2.5 m/s, to the left. What is the final velocity of the blue puck?

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_HockeyPuck" kind="diagram" alt="Two drawings of a red puck to the left of a blue puck. In the top drawing the red puck is labeled 0 m/s, and an arrow labeled 2.5 m/s points left from the blue puck. In the bottom drawing both pucks are farther to the left. An arrow labeled 2.5 m/s points left from the red puck, and a shorter arrow labeled v = ?? points left from the blue puck." >}}
Two identical hockey pucks colliding. The top diagram shows the pucks the instant before the collision, and the bottom diagram shows the pucks the instant after the collision. The net external force is zero.
{{< /mediafigure >}}

*Source note:* the source’s caption has “the bottom diagram show the pucks”; the verb here is “shows”.

**Strategy.** We’re told that we have two colliding objects, we’re told the masses and initial velocities, and one final velocity; we’re asked for the other final velocity. Conservation of momentum seems like a good strategy. Define the system to be the two pucks; there’s no friction, so we have a closed system.

Before you look at the solution, what do you think the answer will be?

The blue puck final velocity will be:

- zero
- 2.5 m/s to the left
- 2.5 m/s to the right
- 1.25 m/s to the left
- 1.25 m/s to the right
- something else

**Solution.** Define the $+x$-direction to point to the right. Conservation of momentum then reads

$$\begin{aligned} \vec{\mathbf{p}}_\text{f} &= \vec{\mathbf{p}}_\text{i} \\ mv_{\text{r}_\text{f}}\hat{\mathbf{i}} + mv_{\text{b}_\text{f}}\hat{\mathbf{i}} &= mv_{\text{r}_\text{i}}\hat{\mathbf{i}} - mv_{\text{b}_\text{i}}\hat{\mathbf{i}} \end{aligned}$$

Before the collision, the momentum of the system is entirely and only in the blue puck. Thus,

$$\begin{aligned} mv_{\text{r}_\text{f}}\hat{\mathbf{i}} + mv_{\text{b}_\text{f}}\hat{\mathbf{i}} &= -mv_{\text{b}_\text{i}}\hat{\mathbf{i}} \\ v_{\text{r}_\text{f}}\hat{\mathbf{i}} + v_{\text{b}_\text{f}}\hat{\mathbf{i}} &= -v_{\text{b}_\text{i}}\hat{\mathbf{i}} \end{aligned}$$

(Remember that the masses of the pucks are equal.) Substituting numbers:

$$\begin{aligned} -(2.5\ \text{m/s})\hat{\mathbf{i}} + \vec{\mathbf{v}}_{\text{b}_\text{f}} &= -(2.5\ \text{m/s})\hat{\mathbf{i}} \\ \vec{\mathbf{v}}_{\text{b}_\text{f}} &= 0 \end{aligned}$$

**Significance.** Evidently, the two pucks simply exchanged momentum. The blue puck transferred all of its momentum to the red puck. In fact, this is what happens in similar collisions where $m_1 = m_2$.

*Source note:* in the Strategy, the source says “we’re asked for both final velocities”; the problem gives one of them. The bottom drawing gives the blue puck an arrow that points to the left, labeled $v$ = ??, for the velocity to be found; the solution finds this puck at rest. Two bodies of equal mass exchange their momentum when they meet head-on and no kinetic energy is lost, a case that [Section 9.4 Types of Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions/) calls elastic; if they stuck together, each would leave with half of the momentum.

{{< selfcheck question="Even if there were some friction on the ice, it is still possible to use conservation of momentum to solve this problem, but you would need to impose an additional condition on the problem. What is that additional condition?" hint="Treat friction as an external force on the two pucks, and use the impulse-momentum theorem of Section 9.2 Impulse and Collisions." >}}
Consider the impulse momentum theory, which is $\vec{\mathbf{J}} = \Delta\vec{\mathbf{p}}$. If $\vec{\mathbf{J}} = 0$, we have the situation described in the example. If a force acts on the system, then $\vec{\mathbf{J}} = \vec{\mathbf{F}}_\text{ave}\Delta t$. Thus, instead of $\vec{\mathbf{p}}_\text{f} = \vec{\mathbf{p}}_\text{i}$, we have

$$\vec{\mathbf{F}}_\text{ave}\Delta t = \Delta\vec{\mathbf{p}} = \vec{\mathbf{p}}_\text{f} - \vec{\mathbf{p}}_\text{i}$$

where $\vec{\mathbf{F}}_\text{ave}$ is the force due to friction. The additional condition is that the impulse of friction during the collision is small enough to neglect, or is known. Only then does the initial momentum give the final momentum.

*Source note:* the last two sentences of this answer are added here, since the source’s answer does not state the condition; its “impulse momentum theory” is the impulse-momentum theorem.
===CHECKS===
the additional condition is that the impulse of friction during the collision is small enough to neglect, or is known
only then does the initial momentum give the final momentum
{{< /selfcheck >}}

**Example.** *Landing of Philae.* On November 12, 2014, the European Space Agency successfully landed a probe named *Philae* on Comet 67P/Churyumov–Gerasimenko (shown in the figure below). During the landing, however, the probe actually landed three times, because it bounced twice. Let’s calculate how much the comet’s speed changed as a result of the first bounce.

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_Philae" kind="photo" alt="A spacecraft just above a gray, uneven, dusty surface, under a black sky. Its many-sided body is covered with dark panels marked with a grid. Three long, thin legs reach out from under the body, each ending in round pads, and its shadow lies on the ground to the right." >}}
An artist’s rendering of *Philae* landing on a comet. (credit: modification of work by “DLR German Aerospace Center”/Flickr)
{{< /mediafigure >}}

*Source note:* the comet’s name is written here as the European Space Agency writes it ([Three touchdowns for Rosetta’s lander](https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Three_touchdowns_for_Rosetta_s_lander)); the source has “67P/Churyumov/Gerasimenko” in the paragraph above the picture, and “67/P” in two places below.

Let’s define upward to be the $+y$-direction, perpendicular to the surface of the comet, and $y = 0$ to be at the surface of the comet. Here’s what we know:

- The mass of Comet 67P: $M_\text{c}$ = $1.0 \times 10^{13}$ kg
- The acceleration due to the comet’s gravity: $\vec{\mathbf{a}} = -(5.0 \times 10^{-3}\ \text{m/s}^2)\hat{\mathbf{j}}$
- *Philae’s* mass: $M_\text{p}$ = 96 kg
- Initial touchdown speed: $\vec{\mathbf{v}}_1 = -(1.0\ \text{m/s})\hat{\mathbf{j}}$
- Initial upward speed due to first bounce: $\vec{\mathbf{v}}_2 = (0.38\ \text{m/s})\hat{\mathbf{j}}$
- Landing impact time: $\Delta t$ = 1.3 s

*Source note:* the acceleration given in this list is about 20 times too large; the solution does not use it. A sphere with the mass and the volume of this comet, $1.0 \times 10^{13}$ kg and 18.7 km³ ([European Space Agency](https://sci.esa.int/web/rosetta/-/14615-comet-67p)), has a surface gravity of about $2.5 \times 10^{-4}$ m/s².

**Strategy.** We’re asked for how much the comet’s speed changed, but we don’t know much about the comet, beyond its mass and the acceleration its gravity causes. However, we *are* told that the *Philae* lander collides with (lands on) the comet, and bounces off of it. A collision suggests momentum as a strategy for solving this problem.

If we define a system that consists of both *Philae* and Comet 67P, then there is no net external force on this system, and thus the momentum of this system is conserved. (We’ll neglect the gravitational force of the sun.) Thus, if we calculate the change of momentum of the lander, we automatically have the change of momentum of the comet. Also, the comet’s change of velocity is directly related to its change of momentum as a result of the lander “colliding” with it.

**Solution.** Let $\vec{\mathbf{p}}_1$ be *Philae’s* momentum at the moment just before touchdown, and $\vec{\mathbf{p}}_2$ be its momentum just after the first bounce. Then its momentum just before landing was

$$\begin{aligned} \vec{\mathbf{p}}_1 = M_\text{p}\vec{\mathbf{v}}_1 &= (96\ \text{kg})(-1.0\ \text{m/s}\ \hat{\mathbf{j}}) \\ &= -(96\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

and just after was

$$\begin{aligned} \vec{\mathbf{p}}_2 = M_\text{p}\vec{\mathbf{v}}_2 &= (96\ \text{kg})(+0.38\ \text{m/s}\ \hat{\mathbf{j}}) \\ &= (36.5\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

Therefore, the lander’s change of momentum during the first bounce is

$$\begin{aligned} \Delta\vec{\mathbf{p}} &= \vec{\mathbf{p}}_2 - \vec{\mathbf{p}}_1 \\ &= (36.48\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \\ &\quad - (-96.0\ \text{kg}\cdot\text{m/s}\ \hat{\mathbf{j}}) \\ &= (132\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}} \end{aligned}$$

Notice how important it is to include the negative sign of the initial momentum.

Now for the comet. Since momentum of the system must be conserved, the *comet’s* momentum changed by exactly the negative of this:

$$\Delta\vec{\mathbf{p}}_\text{c} = -\Delta\vec{\mathbf{p}} = -(132\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}}$$

Therefore, its change of velocity is

$$\begin{aligned} \Delta\vec{\mathbf{v}}_\text{c} = \frac{\Delta\vec{\mathbf{p}}_\text{c}}{M_\text{c}} &= \frac{-(132.48\ \text{kg}\cdot\text{m/s})\hat{\mathbf{j}}}{1.0 \times 10^{13}\ \text{kg}} \\[6pt] &= -(1.32 \times 10^{-11}\ \text{m/s})\hat{\mathbf{j}} \end{aligned}$$

**Significance.** This is a very small change in velocity, about a hundredth of a billionth of a meter per second. Crucially, however, it is *not* zero.

*Source note:* the source rounds *Philae’s* momentum after the bounce to 36.5 kg·m/s before it uses it again, and so prints 133 kg·m/s for the size of the two changes of momentum and $1.33 \times 10^{-11}$ m/s for the size of the comet’s change of velocity. Here a later step prints the digits that are carried, and only the results are rounded. The source also calls that change of velocity about a thousandth of a billionth of a meter per second; it is about ten times as large.

{{< multiplechoice
  question="The changes of momentum for *Philae* and for Comet 67P were equal (in magnitude). How about the changes of kinetic energies? Were they equal?"
  answer="no"
  hint="Write the change of kinetic energy for each body in terms of its mass and its speeds."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="The changes of momentum for *Philae* and for Comet 67P were equal (in magnitude). Were the impulses experienced by *Philae* and the comet equal? How about the forces? How about the changes of kinetic energies?" hint="Compare the impulses, and then the forces, with the impulse-momentum theorem and Newton’s third law, directions as well as sizes. For the kinetic energies, write the change for each body in terms of its mass and its speeds." >}}
The impulse is the average force multiplied by the time for which it acts, and it equals the change in momentum. By conservation of momentum, the changes in momentum of the probe and the comet are of the same magnitude, but in opposite directions, and the interaction time for each is also the same. Therefore, the impulse each receives is of the same magnitude, but in opposite directions. Because they act in opposite directions, the impulses are not the same. As for the impulse, the force on each body acts in opposite directions, so the forces on each are not equal. However, the change in kinetic energy differs for each, because the collision is not elastic.

*Source note:* the first sentence of this answer is corrected here; the source’s says that the impulse is the change in momentum multiplied by the time. One misprinted word is corrected as well.
===CHECKS===
the impulse each receives is of the same magnitude, but in opposite directions
the force on each body acts in opposite directions
the change in kinetic energy differs for each
{{< /selfcheck >}}

## Summary

- The law of conservation of momentum says that the momentum of a closed system is constant in time (conserved).
- A closed (or isolated) system is defined to be one for which the mass remains constant, and the net external force is zero.
- The total momentum of a system is conserved *only* when the system is closed.

## Key terms

- **closed system** — system for which the mass is constant and the net external force on the system is zero.
- **Law of Conservation of Momentum** — total momentum of a closed system cannot change.
- **system** — object or collection of objects whose motion is currently under investigation; however your system is defined at the start of the problem, you must keep that definition for the entire problem.

## Practice

### Explain the meaning of “conservation of momentum”

{{< selfcheck question="Explain in terms of momentum and Newton’s laws how a car’s air resistance is due in part to the fact that it pushes air in its direction of motion." hint="Follow the momentum of the air in front of the car, then consider the pair of forces between the car and the air." >}}
To accelerate air molecules in the direction of motion of the car, the car must exert a force on these molecules by Newton’s second law $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$. By Newton’s third law, the air molecules exert a force of equal magnitude but in the opposite direction on the car. This force acts in the direction opposite the motion of the car and constitutes the force due to air resistance.
===CHECKS===
the car must exert a force on these molecules by Newton’s second law
the air molecules exert a force of equal magnitude but in the opposite direction on the car
this force acts in the direction opposite the motion of the car and constitutes the force due to air resistance
{{< /selfcheck >}}

{{< textin
  question="Complete the sentence from the titled box Conservation Laws, on what a conservation law says of a quantity: “If the value of a physical quantity is ________ in time, we say that the quantity is conserved.”"
  answer="constant"
  accept="unchanged|unchanging|fixed"
  hint="Reread the body text before the first subsection."
>}}

### Correctly identify if a system is, or is not, closed

{{< multiplechoice
  question="A sprinter accelerates out of the starting blocks. Can you consider him as a closed system?"
  answer="no"
  hint="Test the sprinter against each of the two requirements for a closed system."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="A sprinter accelerates out of the starting blocks. Can you consider him as a closed system? Explain." hint="Test the sprinter against each of the two requirements for a closed system." >}}
No, he is not a closed system because a net nonzero external force acts on him in the form of the starting blocks pushing on his feet.
===CHECKS===
a net nonzero external force acts on him in the form of the starting blocks pushing on his feet
{{< /selfcheck >}}

### Define a system whose momentum is conserved

{{< selfcheck question="Under what circumstances is momentum conserved?" hint="Recall what the Requirements for Momentum Conservation subsection asks of a system." >}}
Momentum is conserved when the mass of the system of interest remains constant during the interaction in question and when no *net* external force acts on the system during the interaction.
===CHECKS===
the mass of the system of interest remains constant during the interaction in question
no net external force acts on the system during the interaction
{{< /selfcheck >}}

{{< multiplechoice
  question="The example on the bouncing superball looks at two systems: the ball alone, and the ball and Earth together. Neglecting the pulls of the Sun, the Moon, and the other planets, as the example does, which of the two has a total momentum that is conserved while the ball bounces?"
  answer="the ball and Earth together"
  hint="For each system, list the forces that act during the bounce, and ask of each force whether the object that exerts it is part of the system."
>}}
the ball alone
the ball and Earth together
{{< /multiplechoice >}}

### Mathematically express conservation of momentum for a given system

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_Train_img" kind="diagram" alt="Two train cars on one track, a gap between them. An arrow from the left car points right, and the label above that car is vector v sub 1,i = (0.30 m/s) i hat. A shorter arrow from the right car points left, and the label above that car is vector v sub 2,i = −(0.12 m/s) i hat." >}}
{{< /mediafigure >}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="Train cars are coupled together by being bumped into one another. Suppose two loaded train cars are moving toward one another, as shown in the figure above, the first having a mass of $1.50 \times 10^{5}$ kg and a velocity of $0.30\hat{\mathbf{i}}$ m/s, and the second having a mass of $1.10 \times 10^{5}$ kg and a velocity of $-0.12\hat{\mathbf{i}}$ m/s. What is their final velocity? Enter the final velocity as a vector, in m/s."
  answer="\langle 0.12,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(0.12\ \text{m/s})\hat{\mathbf{i}}$"
  hint="Write the conservation of momentum for the two cars, which move as one after they are coupled."
>}}

{{< fillin
  question="A 4.5 kg puffer fish expands by 40% of its mass by taking in water. When the puffer fish is threatened, it releases the water toward the threat to move quickly forward. What is the ratio of the speed of the puffer fish forward to the speed of the expelled water backwards? Assume that the puffer fish and the water in it are at rest before the water is released. Enter the ratio of the speed of the puffer fish to the speed of the expelled water as a single number."
  answer="0.40"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.40$"
  hint="Write the conservation of momentum for the puffer fish and the water it releases."
>}}

*Source note:* the stem of the item above corrects one word that the source misprints.

### Calculate an unknown quantity using conservation of momentum

{{< mediafigure src="physics-1/CNX_UPhysics_09_03_EOCFigure_img" kind="diagram" alt="A block rests on a table. To the left of the block, at about the height of its middle, a bullet points right, toward the block." >}}
{{< /mediafigure >}}

{{< fillin
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the velocity of the block/bullet combination immediately after the impact? Enter the magnitude of the velocity in m/s."
  answer="47"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$47\ \text{m/s}$"
  hint="Write the conservation of momentum for the bullet and the block together."
>}}

{{< multiplechoice
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the velocity of the block/bullet combination immediately after the impact? Is the velocity directed toward the east or toward the west?"
  answer="toward the east"
  hint="Write the conservation of momentum for the bullet and the block together."
>}}
toward the east
toward the west
{{< /multiplechoice >}}

{{< fillin
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the impulse by the block on the bullet? Enter the magnitude of the impulse in N·s."
  answer="70.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$70.6\ \text{N}\cdot\text{s}$"
  hint="Use the impulse-momentum theorem for the bullet alone, and Newton’s third law to relate the impulses that the bullet and the block give each other."
>}}

{{< multiplechoice
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the impulse by the block on the bullet? Is the impulse on the bullet directed toward the east or toward the west?"
  answer="toward the west"
  hint="Use the impulse-momentum theorem for the bullet alone, and Newton’s third law to relate the impulses that the bullet and the block give each other."
>}}
toward the east
toward the west
{{< /multiplechoice >}}

{{< fillin
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the impulse from the bullet on the block? Enter the magnitude of the impulse in N·s."
  answer="70.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$70.6\ \text{N}\cdot\text{s}$"
  hint="Use the impulse-momentum theorem for the bullet alone, and Newton’s third law to relate the impulses that the bullet and the block give each other."
>}}

{{< multiplechoice
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. What is the magnitude and direction of the impulse from the bullet on the block? Is the impulse on the block directed toward the east or toward the west?"
  answer="toward the east"
  hint="Use the impulse-momentum theorem for the bullet alone, and Newton’s third law to relate the impulses that the bullet and the block give each other."
>}}
toward the east
toward the west
{{< /multiplechoice >}}

{{< fillin
  question="The figure above shows a bullet of mass 200 g traveling horizontally towards the east with speed 400 m/s, which strikes a block of mass 1.5 kg that is initially at rest on a frictionless table. After striking the block, the bullet is embedded in the block and the block and the bullet move together as one unit. If it took 3 ms for the bullet to change the speed from 400 m/s to the final speed after impact, what is the average force between the block and the bullet during this time? Enter the magnitude of the average force in newtons."
  answer="2.4\times10^{4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.4 \times 10^{4}\ \text{N}$"
  hint="Use the equation that relates an impulse to the average force, from Section 9.2 Impulse and Collisions."
>}}

{{< fillin
  question="Two figure skaters are coasting in the same direction, with the leading skater moving at 5.5 m/s and the trailing skater moving at 6.2 m/s. When the trailing skater catches up with the leading skater, he picks her up without applying any horizontal forces on his skates. If the trailing skater is 50% heavier than the 50-kg leading skater, what is their speed after he picks her up? Enter the speed in m/s."
  answer="5.9"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.9\ \text{m/s}$"
  hint="Find the mass of the trailing skater, and write the conservation of momentum for the two skaters."
>}}

*Source note:* the stem of the item above corrects one word that the source misprints.

---

<small>This section is adapted from [University Physics Volume 1, Section 9.3: Conservation of Linear Momentum](https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols set as math in running text; its four boxed equations kept in boxes; its two titled boxes kept as boxes with their titles; the Problem-Solving Strategy rendered as a callout; long displays broken into aligned rows; numbered references to figures and equations replaced by descriptions; the equation named in the paragraph on the physical meaning of the derivatives corrected, and the words “in magnitude” added to the paragraph on the rates at which two momenta change, each with a Source note; the four worked examples set as prose, each with the Strategy, Solution, and Significance the source titles; in the examples on the superball and on the landing of *Philae*, intermediate values printed with the digits that are carried, so that the changes of momentum and of velocity differ from the source’s in their last digits, one minus sign dropped in the first and the description of the size of the result corrected in the second, each with a Source note; a Source note added on a label of the superball diagram; one word of the caption of the hockey pucks corrected, with a Source note; in that example, what the Strategy says is asked for corrected, and a Source note on that, on the direction of an arrow in the figure, and on when two bodies of equal mass exchange their momentum; two words corrected in running text (the verb of the sentence on the rate of change of the product of $m$ and $\vec{\mathbf{v}}$, and “collision” made plural in the example on the hockey pucks), and one comma dropped from the definition of a system in the Key terms; the name of the comet written one way throughout, and a Source note added on it and one on the comet’s gravity; the eight figures re-encoded as WebP, with alt text written from the artwork; the four Check Your Understanding exercises carried as three multiple-choice items and four self-checks at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; in the one on the two carts, the speed of the second cart in its worked example added in parentheses, and a closing question that names the two signs added to the multiple-choice item; a sentence asking for the reason added to the self-checks on the two carts and on the ball that stops; in the one on *Philae*, the question on the kinetic energies asked by itself in the multiple-choice item; in the four model answers, with a Source note inside each, a sentence on which cart’s momentum is larger added on the two carts, a sentence of comparison added on the ball that stops, the condition stated on friction on the ice, and the sentence on what an impulse is and one misprinted word corrected on *Philae* and the comet; the seven end-of-section exercises the source keys (three Conceptual Questions and four Problems) carried in the interactive Practice block as seven fill-ins, four multiple-choice items, and three self-checks, and the seven exercises without a printed answer omitted; “Explain” kept in the self-check only in the exercise on the sprinter; the exercise on the bullet and the block divided into one item per question and per quantity, each stem keeping the givens, with its directions asked by compass, as its stem gives them; a mention of the figure above added to the exercise on the train cars and set in place of “the figure below” in the exercise on the bullet; one word corrected in the exercise on the puffer fish and one in the exercise on the skaters, each with a Source note; a sentence stating that the puffer fish and the water start at rest added to its exercise; a sentence added after each fill-in stem naming what to enter, and a line on how to type a vector above the item on the train cars; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and two items added, one text-recall item on the first titled box and one multiple-choice item on the systems of the superball example.</small>
