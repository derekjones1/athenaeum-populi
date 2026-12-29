---
title: Chapter 9 Review
description: >-
  The key equations of Chapter 9, Linear Momentum and Collisions, and its
  Additional Problems and Challenge Problems — adapted from OpenStax University
  Physics Volume 1, Chapter 9.
source_review: "9"
weight: 8
---

This page holds the key equations of Chapter 9 and the problems the book sets on the chapter as a whole. The summary, key terms, and practice of each section are on that section’s page.

## Key equations

| Name | Equation |
|---|---|
| Definition of momentum | $\vec{\mathbf{p}} = m\vec{\mathbf{v}}$ |
| Impulse | $\vec{\mathbf{J}} \equiv \int_{t_\text{i}}^{t_\text{f}}\vec{\mathbf{F}}(t)\,dt\ \text{or}\ \vec{\mathbf{J}} = \vec{\mathbf{F}}_\text{ave}\Delta t$ |
| Impulse-momentum theorem | $\vec{\mathbf{J}} = \Delta\vec{\mathbf{p}}$ |
| Average force from momentum | $\displaystyle\vec{\mathbf{F}} = \frac{\Delta\vec{\mathbf{p}}}{\Delta t}$ |
| Instantaneous force from momentum (Newton’s second law) | $\displaystyle\vec{\mathbf{F}}(t) = \frac{d\vec{\mathbf{p}}}{dt}$ |
| Conservation of momentum | $\displaystyle\frac{d\vec{\mathbf{p}}_1}{dt} + \frac{d\vec{\mathbf{p}}_2}{dt} = 0\ \text{or}\ \vec{\mathbf{p}}_1 + \vec{\mathbf{p}}_2 = \text{constant}$ |
| Generalized conservation of momentum | $\sum_{j=1}^N\vec{\mathbf{p}}_j = \text{constant}$ |
| Conservation of momentum in two dimensions | $\begin{aligned}&p_{\text{f},x} = p_{1,\text{i},x} + p_{2,\text{i},x} \\ &p_{\text{f},y} = p_{1,\text{i},y} + p_{2,\text{i},y}\end{aligned}$ |
| External forces | $\displaystyle\vec{\mathbf{F}}_\text{ext} = \sum_{j=1}^N\frac{d\vec{\mathbf{p}}_j}{dt}$ |
| Newton’s second law for an extended object | $\displaystyle\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}_\text{CM}}{dt}$ |
| Acceleration of the center of mass | $\vec{\mathbf{a}}_\text{CM} = \frac{d^2}{dt^2}\left(\frac{1}{M}\sum_{j=1}^Nm_j\vec{\mathbf{r}}_j\right) = \frac{1}{M}\sum_{j=1}^Nm_j\vec{\mathbf{a}}_j$ |
| Position of the center of mass for a system of particles | $\vec{\mathbf{r}}_\text{CM} \equiv \frac{1}{M}\sum_{j=1}^Nm_j\vec{\mathbf{r}}_j$ |
| Velocity of the center of mass | $\vec{\mathbf{v}}_\text{CM} = \frac{d}{dt}\left(\frac{1}{M}\sum_{j=1}^Nm_j\vec{\mathbf{r}}_j\right) = \frac{1}{M}\sum_{j=1}^Nm_j\vec{\mathbf{v}}_j$ |
| Position of the center of mass of a continuous object | $\vec{\mathbf{r}}_\text{CM} \equiv \frac{1}{M}\int\vec{\mathbf{r}}\,dm$ |
| Rocket equation | $\Delta v = u\ln\left(\frac{m_\text{i}}{m}\right)$ |

## Additional problems

{{< multiplechoice
  question="Which has a larger magnitude of momentum: a 3000-kg elephant moving at 40 km/h or a 60-kg cheetah moving at 112 km/h?"
  answer="the elephant"
  hint="Use the definition of momentum for each animal."
>}}
the elephant
the cheetah
{{< /multiplechoice >}}

{{< selfcheck question="Your friend claims that momentum is mass multiplied by velocity, so things with more mass have more momentum. Do you agree? Explain." hint="Use the definition of momentum, and try the claim on pairs of objects that differ in mass and in velocity." >}}
A good answer says whether each part of the claim is true and gives the reason. Answers may vary. Sample answer: The first clause is true, but the second clause is not true in general because the velocity of an object with small mass may be large enough so that the momentum of the object is greater than that of a larger-mass object with a smaller velocity.
===CHECKS===
says whether each part of the claim is true
gives the reason
{{< /selfcheck >}}

*Source note:* the stem of the item above corrects one word that the source misprints.

{{< fillin
  question="Your 1500-kg sports car accelerates from 0 to 30 m/s in 10 s. What average force is exerted on it during this acceleration? Enter the magnitude of the average force in newtons."
  answer="4500"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4{,}500\ \text{N}$"
  hint="Use the key equation for the average force from momentum."
>}}

{{< fillin
  question="A ball of mass $m$ is dropped. What is the formula for the impulse exerted on the ball from the instant it is dropped to an arbitrary time $\tau$ later, including a drag force due to air of $\vec{\mathbf{f}}_\text{drag} = -b\vec{\mathbf{v}}$? Take the impulse to be that of the net force on the ball. Enter the impulse in terms of $m$, $b$, $g$, and $\tau$, with downward as the positive direction."
  answer="\frac{m^{2}g}{b}\left(1-e^{-b\tau/m}\right)"
  answerDisplay="$\frac{m^2g}{b}\left(1 - e^{-b\tau/m}\right)$"
  hint="Section 6.4 Drag Force and Terminal Speed finds the velocity of a falling object with a drag force of this form. Use that velocity in the impulse-momentum theorem."
>}}

*Source note:* the answer graded here is not the one the source prints for the impulse; the source’s value does not follow from the stem’s data. The stem of the item gains the arrow over $f_\text{drag}$ that the source leaves out.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A car crashes into a large tree that does not move. The car goes from 30 m/s to 0 in 1.3 m. What impulse is applied to the 70 kg driver by the seatbelt, assuming he follows the same motion as the car? Enter the impulse as a vector, in kg·m/s, with the positive $x$-axis in the direction of the car’s motion."
  answer="\langle -2.1\times10^{3},0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-2.1 \times 10^{3}\,\hat{\mathbf{i}}\ \text{kg} \cdot \text{m/s}$"
  hint="Use the impulse-momentum theorem for the driver."
>}}

{{< fillin
  question="A car crashes into a large tree that does not move. The car goes from 30 m/s to 0 in 1.3 m. The mass of the driver is 70 kg, and he follows the same motion as the car. What is the average force applied to the driver by the seatbelt? Enter the average force as a vector, in newtons, with the positive $x$-axis in the direction of the car’s motion."
  answer="\langle -2.4\times10^{4},0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-2.4 \times 10^{4}\,\hat{\mathbf{i}}\ \text{N}$"
  hint="Find the time in which the car stops with the equations of Section 3.4 Motion with Constant Acceleration, then use the key equation for the average force from momentum."
>}}

{{< fillin
  question="You are coasting on your 10-kg bicycle at 15 m/s and a 5.0-g bug splatters on your helmet. The bug was initially moving at 2.0 m/s in the same direction as you. If your mass is 60 kg, what is the initial momentum of you plus your bicycle? Enter the momentum as a vector, in kg·m/s, with the positive $x$-axis in your direction of motion."
  answer="\langle 1.1\times10^{3},0\rangle"
  accept="\langle 1.0\times10^{3},0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.1 \times 10^{3}\,\hat{\mathbf{i}}\ \text{kg} \cdot \text{m/s}$"
  hint="Use the definition of momentum for what the question names, with the mass in kilograms."
>}}

{{< fillin
  question="You are coasting on your 10-kg bicycle at 15 m/s and a 5.0-g bug splatters on your helmet. The bug was initially moving at 2.0 m/s in the same direction as you. What is the initial momentum of the bug? Enter the momentum as a vector, in kg·m/s, with the positive $x$-axis in your direction of motion."
  answer="\langle 0.010,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.010\hat{\mathbf{i}}\ \text{kg} \cdot \text{m/s}$"
  hint="Use the definition of momentum for what the question names, with the mass in kilograms."
>}}

{{< fillin
  question="You are coasting on your 10-kg bicycle at 15 m/s and a 5.0-g bug splatters on your helmet. The bug was initially moving at 2.0 m/s in the same direction as you. If your mass is 60 kg, what is your change in velocity due to the collision with the bug? Enter the change in velocity as a vector, in m/s, with the positive $x$-axis in your direction of motion."
  answer="\langle -0.00093,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.00093\hat{\mathbf{i}}\ \text{m/s}$"
  hint="Write the conservation of momentum for you, the bicycle, and the bug, and solve it for the change in velocity before you put in the numbers."
>}}

{{< fillin
  question="You are coasting on your 10-kg bicycle at 15 m/s and a 5.0-g bug splatters on your helmet. The bug was initially moving at 2.0 m/s in the same direction as you. If your mass is 60 kg, what would the change in velocity have been if the bug were traveling in the opposite direction? Enter the change in velocity as a vector, in m/s, with the positive $x$-axis in your direction of motion."
  answer="\langle -0.0012,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.0012\hat{\mathbf{i}}\ \text{m/s}$"
  hint="Write the conservation of momentum for you, the bicycle, and the bug, and solve it for the change in velocity before you put in the numbers."
>}}

{{< fillin
  question="Two carts on a straight track collide head on. The first cart was moving at 3.6 m/s in the positive $x$ direction and the second was moving at 2.4 m/s in the opposite direction. After the collision, the second cart continues moving in its initial direction of motion at 0.24 m/s. If the mass of the second cart is 5.0 times that of the first, what is the final velocity of the first cart? Enter the final velocity as a vector, in m/s."
  answer="\langle -7.2,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-7.2\hat{\mathbf{i}}\ \text{m/s}$"
  hint="Write the conservation of momentum for the two carts, with the mass of the second in terms of the mass of the first and a sign for the direction of each velocity."
>}}

*Source note:* the source calls the carts cars in three places of this stem. With the speeds it prints, the carts have more kinetic energy after the collision than before it, so the collision must also release stored energy. The answer graded here follows the stem as printed.

{{< fillin
  question="Derive the equations giving the final speeds for two objects that collide elastically, with the mass of the objects being $m_1$ and $m_2$ and the initial speeds being $v_{1,\text{i}}$ and $v_{2,\text{i}} = 0$ (i.e., second object is initially stationary). Enter the final velocity of the first object in terms of $m_1$, $m_2$, and $v_{1,\text{i}}$, with the direction of the first object’s initial motion as the positive direction."
  answer="\frac{m_1-m_2}{m_1+m_2}v_{1,i}"
  answerDisplay="$\frac{m_1 - m_2}{m_1 + m_2}v_{1,\text{i}}$"
  hint="Write the conservation of momentum and the conservation of kinetic energy for the two objects, and solve the two equations together."
>}}

{{< fillin
  question="Derive the equations giving the final speeds for two objects that collide elastically, with the mass of the objects being $m_1$ and $m_2$ and the initial speeds being $v_{1,\text{i}}$ and $v_{2,\text{i}} = 0$ (i.e., second object is initially stationary). Enter the final velocity of the second object in terms of $m_1$, $m_2$, and $v_{1,\text{i}}$, with the direction of the first object’s initial motion as the positive direction."
  answer="\frac{2m_1}{m_1+m_2}v_{1,i}"
  answerDisplay="$\frac{2m_1}{m_1 + m_2}v_{1,\text{i}}$"
  hint="Write the conservation of momentum and the conservation of kinetic energy for the two objects, and solve the two equations together."
>}}

{{< fillin
  question="A child sleds down a hill and collides at 5.6 m/s into a stationary sled that is identical to his. The child is launched forward at the same speed, leaving behind the two sleds that lock together and slide forward more slowly. What is the speed of the two sleds after this collision? Enter the speed in m/s."
  answer="2.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.8\ \text{m/s}$"
  hint="Write the conservation of momentum for the child and the two sleds, with the velocity of each before and after the collision."
>}}

{{< fillin
  question="A 90-kg football player jumps vertically into the air to catch a 0.50-kg football that is thrown essentially horizontally at him at 17 m/s. What is his horizontal speed after catching the ball? Enter the speed in m/s."
  answer="0.094"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.094\ \text{m/s}$"
  hint="Write the conservation of momentum in the horizontal direction for the player and the ball."
>}}

{{< fillin
  question="Two billiard balls are at rest and touching each other on a pool table. The cue ball travels at 3.8 m/s along the line of symmetry between these balls and strikes them simultaneously. If the collision is elastic, what is the velocity of the three balls after the collision? Assume that the three balls are identical and smooth, so that they push on each other only along the lines that join their centers. Enter the final velocity of the cue ball as a vector, in m/s, with the positive $x$-axis in its initial direction of motion."
  answer="\langle -0.76,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.76\hat{\mathbf{i}}\ \text{m/s}$"
  hint="Draw the three balls at the instant of contact, then write the conservation of momentum and the conservation of kinetic energy."
>}}

{{< fillin
  question="Two billiard balls are at rest and touching each other on a pool table. The cue ball travels at 3.8 m/s along the line of symmetry between these balls and strikes them simultaneously. If the collision is elastic, what is the velocity of the three balls after the collision? Assume that the three balls are identical and smooth, so that they push on each other only along the lines that join their centers. Enter the final speed of each of the other two balls in m/s."
  answer="2.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.6\ \text{m/s}$"
  hint="Draw the three balls at the instant of contact, then write the conservation of momentum and the conservation of kinetic energy."
>}}

{{< fillin
  question="Two billiard balls are at rest and touching each other on a pool table. The cue ball travels at 3.8 m/s along the line of symmetry between these balls and strikes them simultaneously. If the collision is elastic, what is the velocity of the three balls after the collision? Assume that the three balls are identical and smooth, so that they push on each other only along the lines that join their centers. Enter the size of the angle between the initial direction of the cue ball and the direction in which each of the other two balls moves, in degrees."
  answer="30"
  answerForm="decimal"
  answerDisplay="$30^\circ$"
  hint="Draw the three balls at the instant of contact, then write the conservation of momentum and the conservation of kinetic energy."
>}}

{{< fillin
  question="Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $(2R, 0)$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth, so that they push on each other only along the line that joins their centers. Enter the final velocity of ball 1 as a vector, in m/s."
  answer="\langle -1.4,-0.4\rangle"
  answerForm="decimal"
  answerDisplay="$(-1.4\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Find the components of each velocity along the line that joins the centers and perpendicular to it, and ask what the collision does to each component."
>}}

{{< fillin
  question="Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $(2R, 0)$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth, so that they push on each other only along the line that joins their centers. Enter the final velocity of ball 2 as a vector, in m/s."
  answer="\langle 2.2,2.4\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(2.2\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Find the components of each velocity along the line that joins the centers and perpendicular to it, and ask what the collision does to each component."
>}}

{{< fillin
  question="Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $\left(\frac{\sqrt{3}R}{2}, \frac{R}{2}\right)$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth, so that they push on each other only along the line that joins their centers. Enter the final velocity of ball 1 as a vector, in m/s."
  answer="\langle 0.71,-1.3\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(0.71\hat{\mathbf{i}} - 1.3\hat{\mathbf{j}})\ \text{m/s}$"
  hint="Find the components of each velocity along the line that joins the centers and perpendicular to it, and ask what the collision does to each component."
>}}

{{< fillin
  question="Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $\left(\frac{\sqrt{3}R}{2}, \frac{R}{2}\right)$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth, so that they push on each other only along the line that joins their centers. Enter the $x$-component of the final velocity of ball 2 in m/s."
  answer="0.088"
  accept="0.090"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.088\ \text{m/s}$"
  hint="Find the components of each velocity along the line that joins the centers and perpendicular to it, and ask what the collision does to each component."
>}}

{{< fillin
  question="Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $\left(\frac{\sqrt{3}R}{2}, \frac{R}{2}\right)$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth, so that they push on each other only along the line that joins their centers. Enter the $y$-component of the final velocity of ball 2 in m/s."
  answer="3.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.3\ \text{m/s}$"
  hint="Find the components of each velocity along the line that joins the centers and perpendicular to it, and ask what the collision does to each component."
>}}

*Source note:* the answers graded for the three items above are not the ones the source prints for the final velocities of the two balls; the source’s values do not follow from the stem’s data. The point the stem gives for ball 2 is one radius from the origin, and the centers of two balls that touch are two radii apart; the line through the two centers is the same at both distances.

{{< fillin
  question="Where is the center of mass of a slice of pizza that was cut into eight equal slices? Assume the origin is at the apex of the slice and measure angles with respect to an edge of the slice. The radius of the pizza is $R$. Enter the angle $\theta_\text{cm}$ of the center of mass in radians, in terms of $\pi$, measured from an edge of the slice."
  answer="\frac{\pi}{8}"
  answerDisplay="$\frac{\pi}{8}\ \text{rad}$"
  hint="Use the symmetry of the slice."
>}}

*Source note:* the answer graded here is not the one the source prints for the angle of the center of mass; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Where is the center of mass of a slice of pizza that was cut into eight equal slices? Assume the origin is at the apex of the slice and measure angles with respect to an edge of the slice. The radius of the pizza is $R$. Enter the distance $r_\text{cm}$ of the center of mass from the apex in terms of $R$, with an exact coefficient."
  answer="\frac{8R}{3\pi}\sqrt{2-\sqrt{2}}"
  answerDisplay="$\frac{8R}{3\pi}\sqrt{2 - \sqrt{2}}$"
  hint="Use the key equation for the position of the center of mass of a continuous object, with elements of area in polar coordinates, and find the distance from the two components."
>}}

{{< selfcheck question="Your friend wonders how a rocket continues to climb into the sky once it is sufficiently high above the surface of Earth so that its expelled gasses no longer push on the surface. How do you respond?" hint="Take the rocket and the gas it expels as one system, and ask what stays constant for that system." >}}
A good answer says whether the rocket needs the surface of Earth to push on, and names what moves the rocket forward. Answers may vary. Sample answer: The rocket is propelled forward not by the gasses pushing against the surface of Earth, but by conservation of momentum. The momentum of the gas being expelled out the back of the rocket must be compensated by an increase in the forward momentum of the rocket.
===CHECKS===
says whether the rocket needs the surface of Earth to push on
names what moves the rocket forward
{{< /selfcheck >}}

*Source note:* the stem of the item above corrects one word that the source misprints.

## Challenge problems

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Falling_img" kind="diagram" alt="A person in the air just above the ground, drawn from the front, with both arms raised and the feet apart. At the left, two small axes show x to the right and y upward. At the right, a green arrow points down and to the right. The label above it reads: vector v sub i = (3.0 m/s) i hat − (9.0 m/s) j hat." eager="true" >}}
{{< /mediafigure >}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. First find the impulse on the person from the impact on the ground. Calculate both its magnitude and direction. Neglect the weight of the person during the impact. Enter the magnitude of the impulse in N·s."
  answer="620"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$620\ \text{N} \cdot \text{s}$"
  hint="Use the impulse-momentum theorem for each component, then draw the impulse and its two components as a right triangle."
>}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. First find the impulse on the person from the impact on the ground. Calculate both its magnitude and direction. Neglect the weight of the person during the impact. Enter the direction of the impulse as an angle in degrees, measured counterclockwise from the positive $x$-axis."
  answer="108"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$108^\circ$"
  hint="Use the impulse-momentum theorem for each component, then draw the impulse and its two components as a right triangle."
>}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. Find the force on his feet in each case. Find the average force on the feet if the person keeps his leg stiff and straight and his center of mass drops by only 1 cm vertically and 1 cm horizontally during the impact. You will need to find the time the impact lasts by making reasonable assumptions about the acceleration opposite to the motion. Although the force is not constant during the impact, working with constant average force for this problem is acceptable. Neglect the weight of the person during the impact. Treat the horizontal and the vertical motion separately, each brought to rest by a constant force over the distance given for it. Enter the magnitude of the horizontal component of the average force in newtons."
  answer="2.9\times10^{4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.9 \times 10^{4}\ \text{N}$"
  hint="Find the time in which the motion in that direction stops, with the equations of Section 3.4 Motion with Constant Acceleration, then use the key equation for the average force from momentum for that component."
>}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. Find the force on his feet in each case. Find the average force on the feet if the person keeps his leg stiff and straight and his center of mass drops by only 1 cm vertically and 1 cm horizontally during the impact. You will need to find the time the impact lasts by making reasonable assumptions about the acceleration opposite to the motion. Although the force is not constant during the impact, working with constant average force for this problem is acceptable. Neglect the weight of the person during the impact. Treat the horizontal and the vertical motion separately, each brought to rest by a constant force over the distance given for it. Enter the magnitude of the vertical component of the average force in newtons."
  answer="2.6\times10^{5}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.6 \times 10^{5}\ \text{N}$"
  hint="Find the time in which the motion in that direction stops, with the equations of Section 3.4 Motion with Constant Acceleration, then use the key equation for the average force from momentum for that component."
>}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. Find the force on his feet in each case. Find the average force on the feet if the person bends his legs throughout the impact so that his center of mass drops by 50 cm vertically and 5 cm horizontally during the impact. You will need to find the time the impact lasts by making reasonable assumptions about the acceleration opposite to the motion. Although the force is not constant during the impact, working with constant average force for this problem is acceptable. Neglect the weight of the person during the impact. Treat the horizontal and the vertical motion separately, each brought to rest by a constant force over the distance given for it. Enter the magnitude of the horizontal component of the average force in newtons."
  answer="5900"
  accept="5800"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5{,}900\ \text{N}$"
  hint="Find the time in which the motion in that direction stops, with the equations of Section 3.4 Motion with Constant Acceleration, then use the key equation for the average force from momentum for that component."
>}}

{{< fillin
  question="A 65-kg person jumps from the first floor window of a burning building and lands almost vertically on the ground with a horizontal velocity of 3 m/s and vertical velocity of −9 m/s, as shown in the figure above. Upon impact with the ground he is brought to rest in a short time. The force experienced by his feet depends on whether he keeps his knees stiff or bends them. Find the force on his feet in each case. Find the average force on the feet if the person bends his legs throughout the impact so that his center of mass drops by 50 cm vertically and 5 cm horizontally during the impact. You will need to find the time the impact lasts by making reasonable assumptions about the acceleration opposite to the motion. Although the force is not constant during the impact, working with constant average force for this problem is acceptable. Neglect the weight of the person during the impact. Treat the horizontal and the vertical motion separately, each brought to rest by a constant force over the distance given for it. Enter the magnitude of the vertical component of the average force in newtons."
  answer="5300"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5{,}300\ \text{N}$"
  hint="Find the time in which the motion in that direction stops, with the equations of Section 3.4 Motion with Constant Acceleration, then use the key equation for the average force from momentum for that component."
>}}

{{< selfcheck question="Two identical objects (such as billiard balls) have a one-dimensional collision in which one is initially motionless. After the collision, the moving object is stationary and the other moves with the same speed as the other originally had. Show that both momentum and kinetic energy are conserved." hint="Write each conservation equation for the two objects, then put in what the question says about the masses and the speeds." >}}
Conservation of momentum demands $m_1v_{1,\text{i}} + m_2v_{2,\text{i}} = m_1v_{1,\text{f}} + m_2v_{2,\text{f}}$. We are given that $m_1 = m_2$, $v_{1,\text{i}} = v_{2,\text{f}}$, and $v_{2,\text{i}} = v_{1,\text{f}} = 0$. Combining these equations with the equation given by conservation of momentum gives $v_{1,\text{i}} = v_{1,\text{i}}$, which is true, so conservation of momentum is satisfied. Conservation of energy demands $\frac{1}{2}m_1v_{1,\text{i}}^2 + \frac{1}{2}m_2v_{2,\text{i}}^2 = \frac{1}{2}m_1v_{1,\text{f}}^2 + \frac{1}{2}m_2v_{2,\text{f}}^2$. Again combining this equation with the conditions given above gives $v_{1,\text{i}} = v_{1,\text{i}}$, so conservation of energy is satisfied.

*Source note:* one misprinted word is corrected in this answer.
===CHECKS===
combining these equations with the equation given by conservation of momentum gives v₁,ᵢ = v₁,ᵢ
conservation of energy is satisfied
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_09_06_CProb1_img" kind="diagram" alt="A structure in the shape of a person, made of blue pieces with narrow gaps between them. The head is labeled “sphere, radius = 8 cm”. The body below it is a rectangle labeled 25 cm wide and 60 cm high. On each side, level with the top of the body, is an arm and then a small square hand. Two legs stand under the outer edges of the body, and under each leg is a foot that starts at the leg’s inner edge and reaches outward past the leg. Labels on one side only: arm 60 cm long; arm and hand “width 5 cm”, marked from top to bottom; leg 70 cm high and 8 cm wide; foot 3 cm high and 15 cm wide." >}}
{{< /mediafigure >}}

{{< fillin
  question="Find the center of mass of the structure given in the figure above. Assume a uniform thickness of 20 cm, and a uniform density of 1 g/cm³. Take the origin on the centerline of the structure at the level of the floor. Take each hand to be a square 5 cm on a side, and the pieces to touch one another. Enter the $x$-coordinate of the center of mass in centimeters."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{cm}$"
  hint="Find the mass and the center of each piece, then use the key equation for the position of the center of mass for a system of particles, one coordinate at a time. The head is a sphere, and the other pieces have the stated thickness."
>}}

{{< fillin
  question="Find the center of mass of the structure given in the figure above. Assume a uniform thickness of 20 cm, and a uniform density of 1 g/cm³. Take the origin on the centerline of the structure at the level of the floor. Take each hand to be a square 5 cm on a side, and the pieces to touch one another. Enter the $y$-coordinate of the center of mass in centimeters."
  answer="86"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$86\ \text{cm}$"
  hint="Find the mass and the center of each piece, then use the key equation for the position of the center of mass for a system of particles, one coordinate at a time. The head is a sphere, and the other pieces have the stated thickness."
>}}

---

<small>This chapter review is adapted from [University Physics Volume 1, Chapter 9: Linear Momentum and Collisions](https://openstax.org/books/university-physics-volume-1/pages/9-key-equations) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the 15 key equations set as a table and typeset as KaTeX math, with their vectors and subscripts in one style of type; the letters that stand for quantities in the exercises set as math, and the unit vectors of each velocity in the two exercises on billiard balls whose centers are given set in one parenthesis with the unit after it; the 18 exercises the source keys at the end of the chapter (15 Additional Problems and three Challenge Problems) adapted as 35 items (31 fill-ins, one multiple-choice item, and three self-checks), one item per lettered part and per quantity asked, with a sentence added after each fill-in stem naming what to enter; each lettered part restated with the exercise’s lead-in, but the instruction to find the force on the feet, and that exercise’s two closing sentences on the time and the average force, given only with its parts that ask a force, and the rider’s mass left out of the question on the momentum of the bug, which does not use it; the second part of the exercise on the seatbelt giving the driver’s mass and motion as a statement; a line on how to type a vector added above the first vector question; the direction of the positive $x$-axis named in the questions on the seatbelt, the bicycle, and the cue ball, whose stems name no axis; the magnitude alone asked for the average force on the sports car and for the components of the force on the feet, where the source’s answers print no direction; in the question on the dropped ball, which the source asks as a repeat of the problem before it, that problem’s text, without its words on air resistance, given in place of the reference, an arrow supplied on the symbol of the drag force, a sentence added saying that the impulse is that of the net force, and the source’s key corrected, with a Source note; in the question on the two carts, “car” changed to “cart” in three places, with a Source note that also speaks of the kinetic energy; in the exercise on the elastic collision of two objects, each final velocity asked with its positive direction named, and the derivation, which the source’s answer does not print, not asked for separately; a sentence added to the questions on the cue ball saying that the balls are identical and smooth, one to the questions on the two identical billiard balls saying that the collision is elastic and the balls smooth, and in both what smooth balls do to each other: they push only along the line that joins their centers; the second of those two exercises, which the source asks as a repeat, given the data of the first with its own point for the center of ball 2, and the source’s keys for both balls corrected, with a Source note that also speaks of that point; the source’s key for the angle in the exercise on the slice of pizza corrected, with a Source note; one misprinted word corrected in the stem of each of the two questions about a friend, with Source notes, and a sentence saying what a good answer contains and the label “Sample answer” added to their model answers; “as shown in the figure above” added to the exercise on the jump from a window, and “the figure below” given as “the figure above” in the exercise on the structure; sentences added to the exercise on the jump saying that the weight is neglected and, for the forces, that the horizontal and the vertical motion are treated separately, and its last part, a comparison to which the source prints no answer, omitted; one misprinted word corrected in the model answer on the two identical objects, with a Source note inside it; sentences added to the exercise on the structure saying where the origin is, what size the hands are, and that the pieces touch; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the two figures re-encoded as WebP and marked as diagrams, with alt text written from the artwork; and the 18 exercises of the two sets that the source prints no answer for omitted (16 Additional Problems and two Challenge Problems), with the one figure that belongs to them.</small>
