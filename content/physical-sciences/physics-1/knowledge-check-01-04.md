---
title: "Knowledge Check: Chapters 1–4"
description: >-
  A cumulative self-test on Chapters 1–4 of OpenStax University Physics
  Volume 1 — units, conversions, dimensions, estimates, and significant
  figures; vectors, their components, their algebra, and their products;
  motion along a straight line; and motion in two and three dimensions —
  with its calculation questions re-asking the chapters’ worked examples
  and the rest written from the chapters’ own text.
source_chapters: "1-4"
weight: 5
---

{{< callout type="info" >}}
  **Test yourself on Chapters 1–4.** Every calculation question below, and
  a few of the others, re-asks a worked example from these chapters and is
  graded against the answer that example reaches on its section page; work
  each one without looking back at its solution. The rest were written from
  the chapters’ own text. No question repeats a practice question from the
  section pages or the Chapter Review pages. There are no hints: this is a
  self-test. Questions are grouped by the section they come from, so a miss
  points you to exactly the section to review.
{{< /callout >}}

## Chapter 1: Units and Measurement

### 1.1 The Scope and Scale of Physics

{{< textin
  question="The word *physics* comes from the Greek *phúsis*, which means “________.”"
  answer="nature"
>}}

{{< textin
  question="To find the order of magnitude of a number, take the base-10 ________ of the number and round it to the nearest integer; the order of magnitude is then the resulting power of 10."
  answer="logarithm"
  accept="log"
>}}

{{< multiplechoice
  question="Which term is usually reserved for a concise and very general statement that describes phenomena in nature?"
  answer="law"
>}}
model
theory
law
principle
{{< /multiplechoice >}}

### 1.2 Units and Standards

{{< textin
  question="In 1983, the meter was given its current definition as the distance light travels in a ________ in 1/299,792,458 of a second."
  answer="vacuum"
>}}

{{< multiplechoice
  question="Which of these derived quantities can be defined as the ratio of one length to another?"
  answer="angle"
>}}
angle
area
density
speed
{{< /multiplechoice >}}

{{< textin
  question="Restate the mass 1.93 × 10¹³ kg using a metric prefix such that the resulting numerical value is bigger than one but less than 1000. Enter the name of the prefix."
  answer="peta"
>}}

### 1.3 Unit Conversion

{{< fillin
  question="The density of iron is 7.86 g/cm³ under standard conditions. Convert this to kg/m³. Enter the density in kg/m³."
  answer="7.86\times10^{3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.86 \times 10^{3}\ \text{kg/m}^3$"
>}}

{{< selfcheck question="On September 23, 1999, NASA lost contact with the *Mars Climate Orbiter* while attempting to guide the probe into its planned orbit around Mars. How did a failure to pay attention to unit conversions lead to the loss of the probe?" >}}
A piece of software called SM_FORCES (or “small forces”) was recording thruster performance data in the English units of pound-force-seconds (lbf-s). However, other pieces of software that used these values for course corrections expected them to be recorded in the SI units of newton-seconds (N-s). This error caused the probe to follow a very different trajectory from what NASA thought it was following, which most likely caused the probe either to burn up in the Martian atmosphere or to shoot out into space.
===CHECKS===
was recording thruster performance data in the English units of pound-force-seconds
other pieces of software that used these values for course corrections expected them to be recorded in the SI units of newton-seconds
caused the probe to follow a very different trajectory from what NASA thought it was following
{{< /selfcheck >}}

### 1.4 Dimensional Analysis

{{< multiplechoice
  question="Which base quantity has the dimension whose symbol is J?"
  answer="luminous intensity"
>}}
current
thermodynamic temperature
amount of substance
luminous intensity
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Is the equation $v = \sin(at^2/s)$ dimensionally consistent?"
  answer="no"
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Suppose you only half remember an equation. How far can dimensional analysis help you recall it?" >}}
Knowing that true equations are dimensionally consistent, we can match expressions from our imperfect memories to the quantities for which they might be expressions. Doing this will not help us remember dimensionless factors that appear in the equations, but it does help us remember the correct basic form of equations.
===CHECKS===
we can match expressions from our imperfect memories to the quantities for which they might be expressions
will not help us remember dimensionless factors that appear in the equations
it does help us remember the correct basic form of equations
{{< /selfcheck >}}

### 1.5 Estimates and Fermi Calculations

{{< multiplechoice
  question="Which strategy for making an estimate has you first introduce a simple model of a complex object, such as a sphere or a box?"
  answer="Get areas and volumes from lengths"
>}}
Get big lengths from smaller lengths
Get areas and volumes from lengths
Get masses from volumes and densities
If all else fails, bound it
{{< /multiplechoice >}}

{{< textin
  question="If you know only an upper and a lower bound for a quantity and need a single number for a later calculation, you can take the ________ of the two bounds—that is, you multiply them together and then take the square root."
  answer="geometric mean"
  accept="geometric average"
>}}

{{< selfcheck question="How can the height of a building be estimated from the height of a person?" >}}
To estimate the height of a building, first count how many floors it has. Then, estimate how big a single floor is by imagining how many people would have to stand on each other’s shoulders to reach the ceiling. Last, estimate the height of a person. The product of these three estimates is your estimate of the height of the building.
===CHECKS===
count how many floors it has
estimate how big a single floor is by imagining how many people would have to stand on each other’s shoulders to reach the ceiling
the product of these three estimates is your estimate
{{< /selfcheck >}}

### 1.6 Significant Figures

{{< textin
  question="Zeros are significant except when they serve only as ________."
  answer="placeholders"
  accept="place holders|placekeepers|place keepers"
>}}

{{< selfcheck question="The packaging of some printer paper states that the paper is 11.0 in. long. You measure the length of the paper and express the result as 11.1 ± 0.15 in. Does the measured value agree with the accepted reference value? Explain why or why not." >}}
Since the discrepancy of 0.1 in. is less than the uncertainty of 0.15 in., we might say the measured value agrees with the accepted reference value to within experimental uncertainty.
===CHECKS===
the discrepancy of 0.1 in. is less than the uncertainty of 0.15 in.
the measured value agrees with the accepted reference value to within experimental uncertainty
{{< /selfcheck >}}

{{< fillin
  question="A grocery store sells 5-lb bags of apples. Let’s say we purchase four bags during the course of a month and weigh the bags each time. We obtain the following measurements: Week 1 weight: 4.8 lb; Week 2 weight: 5.3 lb; Week 3 weight: 4.9 lb; Week 4 weight: 5.4 lb. We then determine the average weight of the 5-lb bag of apples is 5.1 ± 0.3 lb from using half of the range. What is the percent uncertainty of the bag’s weight? Enter the percent uncertainty as a number, without the percent sign, to one significant figure."
  answer="6"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$6\%$"
>}}

### 1.7 Solving Problems in Physics

{{< selfcheck question="Why should you identify the physical principles involved in a problem before you look for an equation?" >}}
When you have identified the physical principles, it is much easier to find and apply the equations representing those principles. Although finding the correct equation is essential, keep in mind that equations represent physical principles, laws of nature, and relationships among physical quantities. Without a conceptual understanding of a problem, a numerical solution is meaningless.
===CHECKS===
it is much easier to find and apply the equations representing those principles
equations represent physical principles, laws of nature, and relationships among physical quantities
without a conceptual understanding of a problem, a numerical solution is meaningless
{{< /selfcheck >}}

{{< multiplechoice
  question="In which stage of the process for solving physics problems do you check the equations you derived for dimensional consistency, to find a mistake?"
  answer="significance"
>}}
strategy
solution
significance
{{< /multiplechoice >}}

## Chapter 2: Vectors

### 2.1 Scalars and Vectors

{{< multiplechoice
  question="Which of the following operations with scalars and vectors cannot be done?"
  answer="adding a scalar to a vector"
>}}
adding a vector to another vector
adding a scalar to a vector
multiplying a vector by a scalar
dividing a vector by a nonzero scalar
{{< /multiplechoice >}}

{{< fillin
  question="A long measuring stick rests against a wall in a physics laboratory with its 200-cm end at the floor. A ladybug lands on the 100-cm mark and crawls randomly along the stick. It first walks 15 cm toward the floor, then it walks 56 cm toward the wall, then it walks 3 cm toward the floor again. Then, after a brief stop, it continues for 25 cm toward the floor and then, again, it crawls up 19 cm toward the wall before coming to a complete rest. Find the vector of its total displacement and its final resting position on the stick. Write the total displacement as a number of centimeters times $\hat{\mathbf{u}}$, the unit vector that points toward the floor, and enter that number."
  answer="-32"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-32\ \text{cm}\ \hat{\mathbf{u}}$"
>}}

{{< selfcheck question="Two vectors in a plane that are not parallel are added by the parallelogram rule. Why is the magnitude of the resultant vector not equal to the sum of the magnitudes of the two vectors?" >}}
From the origin of the two vectors we draw a diagonal that is the resultant of the two vectors. The length of a diagonal cannot be expressed as a simple sum of side lengths.
===CHECKS===
a diagonal that is the resultant of the two vectors
the length of a diagonal cannot be expressed as a simple sum of side lengths
{{< /selfcheck >}}

### 2.2 Coordinate Systems and Components of a Vector

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A rescue party for a missing child follows a search dog named Trooper. Trooper wanders a lot and makes many trial sniffs along many different paths. Trooper eventually finds the child and the story has a happy ending, but his displacements on various legs seem to be truly convoluted. On one of the legs he walks 200.0 m southeast. Find the scalar components of Trooper’s displacement vector and his displacement vector in vector component form for this leg. Enter the displacement as a vector, in meters, with the $x$-axis to the east and the $y$-axis to the north."
  answer="\langle 141.4,-141.4\rangle"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$(141.4\hat{\mathbf{i}} - 141.4\hat{\mathbf{j}})\ \text{m}$"
>}}

{{< multiplechoice
  question="A vector in a plane is written as $\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}}$. Which term names the product $A_x\hat{\mathbf{i}}$?"
  answer="vector component"
>}}
scalar component
unit vector
component form
vector component
{{< /multiplechoice >}}

{{< fillin
  question="You move a mouse pointer on the display monitor from its initial position at point (6.0 cm, 1.6 cm) to an icon located at point (2.0 cm, 4.5 cm). What are the magnitude and direction of the displacement vector of the pointer? Enter the magnitude of the displacement in centimeters."
  answer="4.9"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.9\ \text{cm}$"
>}}

### 2.3 Algebra of Vectors

{{< fillin
  question="Find the magnitude of the vector $\vec{\mathbf{C}}$ that satisfies the equation $2\vec{\mathbf{A}} - 6\vec{\mathbf{B}} + 3\vec{\mathbf{C}} = 2\hat{\mathbf{j}}$, where $\vec{\mathbf{A}} = \hat{\mathbf{i}} - 2\hat{\mathbf{k}}$ and $\vec{\mathbf{B}} = -\hat{\mathbf{j}} + \hat{\mathbf{k}}/2$. Enter the exact magnitude."
  answer="\sqrt{\frac{23}{3}}"
  answerDisplay="$\sqrt{\frac{23}{3}}$"
>}}

{{< fillin
  question="Starting at a ski lodge, a cross-country skier goes 5.0 km north, then 3.0 km west, and finally 4.0 km southwest before taking a rest. How far and in what direction must they ski from the rest point to return directly to the lodge? Enter the distance in kilometers."
  answer="6.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.2\ \text{km}$"
>}}

### 2.4 Products of Vectors

{{< multiplechoice
  question="Which property do the scalar product and the vector product of two vectors both have?"
  answer="distributive property"
>}}
distributive property
commutative property
anticommutative property
{{< /multiplechoice >}}

{{< fillin
  question="Three dogs are pulling on a stick in different directions. The first dog pulls with force $\vec{\mathbf{F}}_1 = (10.0\hat{\mathbf{i}} - 20.4\hat{\mathbf{j}} + 2.0\hat{\mathbf{k}})$ N, the second dog pulls with force $\vec{\mathbf{F}}_2 = (-15.0\hat{\mathbf{i}} - 6.2\hat{\mathbf{k}})$ N, and the third dog pulls with force $\vec{\mathbf{F}}_3 = (5.0\hat{\mathbf{i}} + 12.5\hat{\mathbf{j}})$ N. What is the angle between forces $\vec{\mathbf{F}}_1$ and $\vec{\mathbf{F}}_2$? Enter the angle between the two forces in degrees."
  answer="116.0"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$116.0^\circ$"
>}}

{{< fillin
  question="The mechanical advantage that a familiar tool called a *wrench* provides depends on magnitude $F$ of the applied force, on its direction with respect to the wrench handle, and on how far from the nut this force is applied. The distance $R$ from the nut to the point where force vector $\vec{\mathbf{F}}$ is attached is represented by the radial vector $\vec{\mathbf{R}}$. The physical vector quantity that makes the nut turn is called *torque* (denoted by $\vec{\boldsymbol{\tau}}$), and it is the vector product of the distance between the pivot to force with the force: $\vec{\boldsymbol{\tau}} = \vec{\mathbf{R}} \times \vec{\mathbf{F}}$. To loosen a rusty nut, a 20.00-N force is applied to the wrench handle at angle $\varphi$ = $40^\circ$ and at a distance of 0.25 m from the nut. For what value of angle $\varphi$ does the torque have the largest magnitude? Enter the angle $\varphi$ in degrees, measured between the radial vector and the force."
  answer="90"
  answerForm="whole-number"
  answerDisplay="$90^\circ$"
>}}

## Chapter 3: Motion Along a Straight Line

### 3.1 Position, Displacement, and Average Velocity

{{< textin
  question="The description of motion without considering its causes is called ________."
  answer="kinematics"
>}}

{{< multiplechoice
  question="Which quantity is the sum of the magnitudes of the individual displacements of an object in motion?"
  answer="distance traveled"
>}}
total displacement
magnitude of the total displacement
distance traveled
{{< /multiplechoice >}}

{{< fillin
  question="Jill sets out from her home to deliver flyers for her yard sale, traveling due east along her street lined with houses. At 0.5 km and 9 minutes later she runs out of flyers and has to retrace her steps back to her house to get more. This takes an additional 9 minutes. After picking up more flyers, she sets out again on the same path, continuing where she left off, and ends up 1.0 km from her house. This third leg of her trip takes 15 minutes. At this point she turns back toward her house, heading west. After 1.75 km and 25 minutes she stops to rest. What is the average velocity during her entire trip? Enter the average velocity in km/min, with east as the positive direction."
  answer="-0.013"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.013\ \text{km/min}$"
>}}

### 3.2 Instantaneous Velocity and Speed

{{< fillin
  question="The position of a particle is given by $x(t) = (3.0\ \text{m/s})t + (0.50\ \text{m/s}^3)t^3$. Using the definition of instantaneous velocity and the power rule, find the instantaneous velocity at $t$ = 2.0 s. Enter the instantaneous velocity in m/s."
  answer="9.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.0\ \text{m/s}$"
>}}

{{< selfcheck question="A particle is moving along the $x$-axis at +7.0 m/s, and another particle is moving along the same axis at −7.0 m/s. How do the velocities and the speeds of the two particles compare?" >}}
They have different velocities, but both have the same speed of 7.0 m/s.
===CHECKS===
they have different velocities
both have the same speed
{{< /selfcheck >}}

### 3.3 Average and Instantaneous Acceleration

{{< fillin
  question="A racehorse coming out of the gate accelerates from rest to a velocity of 15.0 m/s due west in 1.80 s. What is its average acceleration? Enter the average acceleration in m/s², with east as the positive direction."
  answer="-8.33"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-8.33\ \text{m/s}^2$"
>}}

{{< fillin
  question="A particle is in motion and is accelerating. The functional form of the velocity is $v(t) = (20\ \text{m/s}^2)t - (5\ \text{m/s}^3)t^2$. Find the functional form of the acceleration. Enter the acceleration $a(t)$ in m/s², as an expression in $t$."
  answer="20-10t"
  answerDisplay="$(20 - 10t)\ \text{m/s}^2$"
>}}

{{< selfcheck question="When an object slows down, its acceleration is commonly referred to as deceleration. Why can that term cause confusion in the analysis of motion?" >}}
The term *deceleration* can cause confusion in our analysis because it is not a vector and it does not point to a specific direction with respect to a coordinate system, so we do not use it.
===CHECKS===
it is not a vector
it does not point to a specific direction with respect to a coordinate system
{{< /selfcheck >}}

### 3.4 Motion with Constant Acceleration

{{< fillin
  question="On dry concrete, a car can accelerate opposite to the motion at a rate of 7.00 m/s², whereas on wet concrete it can accelerate opposite to the motion at only 5.00 m/s². Find the distance necessary to stop a car moving at 30.0 m/s (about 110 km/h) on dry concrete. Enter the distance in meters."
  answer="64.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$64.3\ \text{m}$"
>}}

{{< fillin
  question="A cheetah waits in hiding behind a bush. The cheetah spots a gazelle running past at 10 m/s. At the instant the gazelle passes the cheetah, the cheetah accelerates from rest at 4 m/s² to catch the gazelle. How long does it take the cheetah to catch the gazelle? Enter the time in seconds."
  answer="5"
  answerForm="decimal"
  answerDisplay="$5\ \text{s}$"
>}}

{{< selfcheck question="How can equations that hold only for constant acceleration describe a motion during which the acceleration changes drastically, such as that of a car that accelerates to top speed and then brakes to a stop?" >}}
For motion during which acceleration changes drastically, such as a car accelerating to top speed and then braking to a stop, motion can be considered in separate parts, each of which has its own constant acceleration.
===CHECKS===
motion can be considered in separate parts
each of which has its own constant acceleration
{{< /selfcheck >}}

### 3.5 Free Fall

{{< fillin
  question="A ball is thrown from the top of a 98-m-high building with an initial velocity of 4.9 m/s downward. How much time elapses before the ball reaches the ground? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="4.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.0\ \text{s}$"
>}}

{{< fillin
  question="A small rocket with a booster blasts off and heads straight upward. When at a height of 5.0 km and velocity of 200.0 m/s, it releases its booster. What is the maximum height the booster attains? Neglect air resistance. Use $g$ = 9.80 m/s². Enter the height in kilometers."
  answer="7.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.0\ \text{km}$"
>}}

{{< selfcheck question="A ball is thrown straight upward and is caught at the height from which it was thrown. If air resistance is negligible, how does its speed when it is caught compare with its speed when it was thrown, and does the comparison depend on the initial velocity?" >}}
The ball returns with the speed it had when it left. This is a general property of free fall for any initial velocity.
===CHECKS===
the ball returns with the speed it had when it left
this is a general property of free fall for any initial velocity
{{< /selfcheck >}}

### 3.6 Finding Velocity and Displacement from Acceleration

{{< fillin
  question="A motorboat is traveling at a constant velocity of 5.0 m/s when it starts to accelerate opposite to the motion to arrive at the dock. Its acceleration is $a(t) = -\frac{1}{4}t\ \text{m/s}^3$. What is the velocity function of the motorboat? Enter the velocity $v(t)$ in m/s, as an expression in $t$."
  answer="5.0-\frac{1}{8}t^{2}"
  answerDisplay="$(5.0 - \frac{1}{8}t^2)\ \text{m/s}$"
>}}

{{< selfcheck question="Use integral calculus to derive the velocity function of a particle whose acceleration is a constant, $a$, and whose initial velocity is $v_0$. Call the constant of integration $C_1$." >}}
The velocity is given by $v(t) = \int a(t)\,dt + C_1$, where $C_1$ is a constant of integration. With $a(t) = a$ a constant, and doing the integration, we find $v(t) = at + C_1$. If the initial velocity is $v(0) = v_0$, then $v_0 = 0 + C_1$. Then, $C_1 = v_0$ and $v(t) = v_0 + at$.
===CHECKS===
v(t) = at + C₁
C₁ = v₀
v(t) = v₀ + at
{{< /selfcheck >}}

## Chapter 4: Motion in Two and Three Dimensions

### 4.1 Displacement and Velocity Vectors

{{< fillin
  question="Brownian motion is a chaotic random motion of particles suspended in a fluid, resulting from collisions with the molecules of the fluid. This motion is three-dimensional. The displacements in numerical order of a particle undergoing Brownian motion could look like the following, in micrometers: $\Delta\vec{\mathbf{r}}_1 = 2.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 3.0\hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_2 = -\hat{\mathbf{i}} + 3.0\hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_3 = 4.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}} + \hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_4 = -3.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 2.0\hat{\mathbf{k}}$. What is the total displacement of the particle from the origin? Enter the total displacement as a vector, in micrometers."
  answer="\langle 2.0,0,9.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(2.0\hat{\mathbf{i}} + 9.0\hat{\mathbf{k}})\ \mu\text{m}$"
>}}

{{< fillin
  question="The position function of a particle is $\vec{\mathbf{r}}(t) = 2.0t^2\hat{\mathbf{i}} + (2.0 + 3.0t)\hat{\mathbf{j}} + 5.0t\hat{\mathbf{k}}$ m. What is the instantaneous velocity at $t$ = 2.0 s? Enter the instantaneous velocity as a vector, in m/s."
  answer="\langle 8.0,3.0,5.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(8.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})\ \text{m/s}$"
>}}

{{< selfcheck question="One baseball is dropped from rest. At the same instant, another is thrown horizontally from the same height, and a stroboscope captures the positions of the balls at fixed time intervals as they fall. Assuming no air resistance, how do the vertical positions of the two balls compare at each flash, and what does the comparison imply?" >}}
It is remarkable that for each flash of the strobe, the vertical positions of the two balls are the same. This similarity implies vertical motion is independent of whether the ball is moving horizontally.
===CHECKS===
the vertical positions of the two balls are the same
vertical motion is independent of whether the ball is moving horizontally
{{< /selfcheck >}}

### 4.2 Acceleration Vector

{{< fillin
  question="A particle has a velocity of $\vec{\mathbf{v}}(t) = 5.0t\hat{\mathbf{i}} + t^2\hat{\mathbf{j}} - 2.0t^3\hat{\mathbf{k}}$ m/s. What is the acceleration function? Enter the acceleration $\vec{\mathbf{a}}(t)$ as a vector, in m/s², with its components as expressions in $t$, with $t$ in seconds."
  answer="\langle 5.0,2.0t,-6.0t^{2}\rangle"
  answerDisplay="$(5.0\hat{\mathbf{i}} + 2.0t\hat{\mathbf{j}} - 6.0t^2\hat{\mathbf{k}})\ \text{m/s}^2$"
>}}

{{< textin
  question="The acceleration vector of a particle can be written in terms of the ________ of its position function."
  answer="second derivative"
  accept="2nd derivative|second time derivative|second derivative with respect to time|2nd time derivative|second-order derivative|second derivative with respect to t"
>}}

{{< selfcheck question="In two and three dimensions, what can be said about the direction of a particle’s acceleration vector, compared with the components of its velocity?" >}}
In two and three dimensions, the acceleration vector can have an arbitrary direction and does not necessarily point along a given component of the velocity.
===CHECKS===
the acceleration vector can have an arbitrary direction
does not necessarily point along a given component of the velocity
{{< /selfcheck >}}

### 4.3 Projectile Motion

{{< fillin
  question="During a fireworks display, a shell is shot into the air with an initial speed of 70.0 m/s at an angle of $75.0^\circ$ above the horizontal. The fuse is timed to ignite the shell just as it reaches its highest point above the ground. What is the horizontal displacement of the shell when it explodes? Use $g$ = 9.80 m/s². Enter the horizontal displacement in meters."
  answer="125"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$125\ \text{m}$"
>}}

{{< multiplechoice
  question="A projectile is launched from a flat horizontal surface and lands on it. Neglect air resistance. The range of the projectile is directly proportional to which of the following?"
  answer="the square of the initial speed"
>}}
the acceleration of gravity
the launch angle
the square of the initial speed
the initial speed
{{< /multiplechoice >}}

### 4.4 Uniform and Nonuniform Circular Motion

{{< selfcheck question="A particle moves in a circle at a constant speed. Why does it have an acceleration?" >}}
Even if the speed is a constant, a particle can have acceleration if it moves along a curved trajectory such as a circle. In this case the velocity vector is changing. The velocity vector has constant magnitude and is tangent to the path as it changes from $\vec{\mathbf{v}}(t)$ to $\vec{\mathbf{v}}(t + \Delta t)$, changing its direction only.
===CHECKS===
the velocity vector is changing
changing its direction only
{{< /selfcheck >}}

{{< textin
  question="For a particle moving in a circle, the directions of the centripetal and tangential accelerations can be described more conveniently in terms of a ________ coordinate system, with unit vectors in the radial and tangential directions."
  answer="polar"
  accept="polar coordinate|polar coordinate system"
>}}

{{< textin
  question="A particle moves in a circle at a constant speed, and its position vector is drawn from the center of the circle. The velocity vector of the particle is ________ to its position vector."
  answer="perpendicular"
  accept="orthogonal|at right angles|at a right angle|at 90 degrees"
>}}

### 4.5 Relative Motion in One and Two Dimensions

{{< textin
  question="The coordinate system in which the position, velocity, and acceleration of an object at rest or moving are measured is called a ________."
  answer="reference frame"
  accept="frame of reference"
>}}

{{< fillin
  question="A truck is traveling south at a speed of 70 km/h toward an intersection. A car is traveling east toward the intersection at a speed of 80 km/h. What is the velocity of the car relative to the truck? Enter the magnitude of the velocity in km/h."
  answer="106"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$106\ \text{km/h}$"
>}}

{{< fillin
  question="A pilot must fly a plane due north to reach their destination. The plane can fly at 300 km/h in still air. A wind is blowing out of the northeast at 90 km/h. In what direction must the pilot head the plane to fly due north? Enter the direction in which the plane is headed as an angle in degrees, measured east of north."
  answer="12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$12^\circ$ east of north"
>}}

---

<small>This knowledge check is written for Chapters 1–4 of [University Physics Volume 1](https://openstax.org/books/university-physics-volume-1/pages/1-introduction) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: every fill-in, and each multiple-choice or text question that gives a worked example’s own data, re-asks the question of a worked example of the named section and is graded against the answer its solution prints on the section page, with a sentence added after each fill-in’s stem naming what to enter, and one after the text question that re-asks a worked example, a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none, a lettered example asked as one of its parts with its lead-in restated for that part, an example that asks for more than one thing asked for one of them, a question that opens on its figure restated without it, and a pointer to a figure dropped; every other question is locally written from the pinned text of the chapters’ own modules — their key terms, summaries, and body passages — and none is transcribed from the book’s exercise sets, which the section pages and the Chapter Review pages already carry; a line on how to type a vector stands above the first vector question; no question carries a hint, and every self-check carries a rubric.</small>
