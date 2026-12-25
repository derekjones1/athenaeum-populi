---
title: Average and Instantaneous Acceleration
description: >-
  Average acceleration as the change in velocity over time, instantaneous
  acceleration from the velocity function and from a velocity-versus-time
  graph, and how the directions of velocity and acceleration are related —
  adapted from OpenStax University Physics Volume 1, Section 3.3.
source_section: "3.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the average acceleration between two points in time.
- Calculate the instantaneous acceleration given the functional form of velocity.
- Explain the vector nature of instantaneous acceleration and velocity.
- Explain the difference between average acceleration and instantaneous acceleration.
- Find instantaneous acceleration at a specified time on a graph of velocity versus time.
{{< /callout >}}

The importance of understanding acceleration spans our day-to-day experience, as well as the vast reaches of outer space and the tiny world of subatomic physics. In everyday conversation, to *accelerate* means to speed up; applying the brake pedal causes a vehicle to slow down. We are familiar with the acceleration of our car, for example. The greater the acceleration, the greater the change in velocity over a given time. Acceleration is widely seen in experimental physics. In linear particle accelerator experiments, for example, subatomic particles are accelerated to very high velocities in collision experiments, which tell us information about the structure of the subatomic world as well as the origin of the universe. In space, cosmic rays are subatomic particles that have been accelerated to very high energies in supernovas (exploding massive stars) and active galactic nuclei. It is important to understand the processes that accelerate cosmic rays because these rays contain highly penetrating radiation that can damage electronics flown on spacecraft, for example.

## Average Acceleration

The formal definition of acceleration is consistent with these notions just described, but is more inclusive.

{{< titledbox title="Average Acceleration" >}}
Average acceleration is the rate at which velocity changes:

$$\overline{a} = \frac{\Delta v}{\Delta t} = \frac{v_\text{f} - v_0}{t_\text{f} - t_0}$$

where $\overline{a}$ is **average acceleration**, $v$ is velocity, and $t$ is time. (The bar over the $a$ means *average* acceleration.)
{{< /titledbox >}}

Because acceleration is velocity in meters per second divided by time in seconds, the SI units for acceleration are often abbreviated m/s²—that is, meters per second squared or meters per second per second. This literally means by how many meters per second the velocity changes every second. Recall that velocity is a vector—it has both magnitude and direction—which means that a change in velocity can be a change in magnitude (or speed), but it can also be a change in direction. For example, if a runner traveling at 10 km/h due east slows to a stop, reverses direction, and continues her run at 10 km/h due west, her velocity has changed as a result of the change in direction, although the *magnitude* of the velocity is the same in both directions. Thus, acceleration occurs when velocity changes in magnitude (an increase or decrease in speed) or in direction, or both.

{{< titledbox title="Acceleration as a Vector" >}}
Acceleration is a vector in the same direction as the *change* in velocity, $\Delta v$. Since velocity is a vector, it can change in magnitude or in direction, or both. Acceleration is, therefore, a change in speed or direction, or both.
{{< /titledbox >}}

*Source note:* the last sentence of the box is loose. Acceleration is the rate of that change, not the change itself.

Keep in mind that although acceleration is in the direction of the change in velocity, it is not always in the direction of motion. When an object slows down, its acceleration is opposite to the direction of its motion. Although this is commonly referred to as *deceleration* (shown in the photograph below), we say the train is accelerating in a direction opposite to its direction of motion.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_SubTrain" kind="photo" alt="A subway train with a blue front and lit headlights comes toward the viewer along the left side of an underground platform. Two arrows are drawn over the track in front of it. A long green arrow labeled vector v points away from the train, toward the viewer. A shorter purple arrow labeled vector a points the opposite way, back toward the train. A person stands far down the platform." eager="true" >}}
A subway train in Sao Paulo, Brazil, accelerates opposite to the motion as it comes into a station. It is accelerating in a direction opposite to its direction of motion. (credit: modification of work by Yusuke Kawasaki)
{{< /mediafigure >}}

The term *deceleration* can cause confusion in our analysis because it is not a vector and it does not point to a specific direction with respect to a coordinate system, so we do not use it. Acceleration is a vector, so we must choose the appropriate sign for it in our chosen coordinate system. In the case of the train in the photograph above, acceleration is *in the negative direction in the chosen coordinate system*, so we say the train is undergoing negative acceleration.

If an object in motion has a velocity in the positive direction with respect to a chosen origin and it acquires a constant negative acceleration, the object eventually comes to a rest and reverses direction. If we wait long enough, the object passes through the origin going in the opposite direction. This is illustrated in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_NegAcc" kind="diagram" alt="A horizontal line with an arrowhead at each end, labeled West at the left and East at the right, with a tick labeled Origin a little left of its middle. Above the line, to the right of the origin, a green arrow labeled v₀ runs from a black dot toward the east. To the left of the origin, a green arrow of the same length, labeled v sub f, runs from another black dot toward the west. Below the line, a purple arrow labeled a points west." >}}
An object in motion with a velocity vector toward the east under negative acceleration comes to a rest and reverses direction. It passes the origin going in the opposite direction after a long enough time.
{{< /mediafigure >}}

**Example.** *Calculating Average Acceleration: A Racehorse Leaves the Gate.* A racehorse coming out of the gate accelerates from rest to a velocity of 15.0 m/s due west in 1.80 s. What is its average acceleration?

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_RaceHorse" kind="photo" alt="Two racehorses, seen from the side, run to the left past a crowd of spectators who stand behind a rail. The dark brown horse in front wears a white and blue hood, and its jockey wears a white helmet and a blue and white jacket. The gray horse close behind it wears a black and white hood, and its jockey wears a black helmet and a black and white checked jacket. Both jockeys crouch low over their horses’ necks. A white rail crosses the foreground." >}}
Racehorses accelerating out of the gate. (credit: modification of work by Jon Sullivan)
{{< /mediafigure >}}

**Strategy.** First we draw a sketch and assign a coordinate system to the problem (shown in the figure below). This is a simple problem, but it always helps to visualize it. Notice that we assign east as positive and west as negative. Thus, in this case, we have negative velocity.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_ExGraphs" kind="diagram" alt="At the left, a green arrow labeled v sub f = −15.0 m/s points to the left. To its right, a green dot is labeled v₀ = 0. Below them, a purple arrow labeled a = ? points to the left. At the right, two crossed axes give the directions: N (+y) up, S (−y) down, E (+x) to the right, and W (−x) to the left, with arrowheads at N and E." >}}
Identify the coordinate system, the given information, and what you want to determine.
{{< /mediafigure >}}

We can solve this problem by identifying $\Delta v$ and $\Delta t$ from the given information, and then calculating the average acceleration directly from the equation $\overline{a} = \frac{\Delta v}{\Delta t} = \frac{v_\text{f} - v_0}{t_\text{f} - t_0}$.

**Solution.** First, identify the knowns: $v_0 = 0$, $v_\text{f}$ = −15.0 m/s (the negative sign indicates direction toward the west), $\Delta t$ = 1.80 s.

Second, find the change in velocity. Since the horse is going from zero to −15.0 m/s, its change in velocity equals its final velocity:

$$\Delta v = v_\text{f} - v_0 = v_\text{f} = -15.0\ \text{m/s}$$

Last, substitute the known values ($\Delta v$ and $\Delta t$) and solve for the unknown $\overline{a}$:

$$\overline{a} = \frac{\Delta v}{\Delta t} = \frac{-15.0\ \text{m/s}}{1.80\ \text{s}} = -8.33\ \text{m/s}^2$$

**Significance.** The negative sign for acceleration indicates that acceleration is toward the west. An acceleration of 8.33 m/s² due west means the horse increases its velocity by 8.33 m/s due west each second; that is, 8.33 meters per second per second, which we write as 8.33 m/s². This is truly an average acceleration, because the ride is not smooth. We see later that an acceleration of this magnitude would require the rider to hang on with a force nearly equal to his weight.

{{< fillin
  question="Protons in a linear accelerator are accelerated from rest to $2.0 \times 10^{7}$ m/s in $10^{-4}$ s. What is the average acceleration of the protons? Enter the average acceleration in m/s²."
  answer="2.0\times10^{11}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.0 \times 10^{11}\ \text{m/s}^2$"
  hint="Use the definition of average acceleration in the box above."
>}}

## Instantaneous Acceleration

Instantaneous acceleration $a$, or *acceleration at a specific instant in time*, is obtained using the same process discussed for instantaneous velocity. That is, we calculate the average acceleration between two points in time separated by $\Delta t$ and let $\Delta t$ approach zero. The result is the derivative of the velocity function $v(t)$, which is **instantaneous acceleration** and is expressed mathematically as

{{< equationbox >}}
$$a(t) = \frac{d}{dt}v(t)$$
{{< /equationbox >}}

Thus, similar to velocity being the derivative of the position function, instantaneous acceleration is the derivative of the velocity function. We can show this graphically in the same way as instantaneous velocity. In the figure below, instantaneous acceleration at time $t_0$ is the slope of the tangent line to the velocity-versus-time graph at time $t_0$. We see that average acceleration $\overline{a} = \frac{\Delta v}{\Delta t}$ approaches instantaneous acceleration as $\Delta t$ approaches zero. Also in part (a) of the figure, we see that velocity has a maximum when its slope is zero. This time corresponds to the zero of the acceleration function. In part (b), instantaneous acceleration at the minimum velocity is shown, which is also zero, since the slope of the curve is zero there, too. Thus, for a given velocity function, the acceleration function is zero at a minimum or a maximum of the velocity.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_InstAcc" kind="diagram" alt="Two graphs of velocity against time, each headed a(t₀) = slope of tangent line. In (a) the curve rises to a highest point at t₀ and falls. In (b) it falls to a lowest point at t₀ and rises. In each, three slanted lines cut the curve at pairs of times on the two sides of t₀, a red one at t₁ and t₆, a green one at t₂ and t₅, and a purple one at t₃ and t₄, and a level blue line touches the curve at t₀." longdesc="Both graphs have Time on the horizontal axis and Velocity on the vertical axis, with no numbers. The times marked on the horizontal axis are, from left to right, t₁, t₂, t₃, t₀, t₄, t₅, and t₆, and a dashed vertical line joins each one to the curve. Above each graph is written a(t₀) = slope of tangent line. (a) A black curve rises from the lower left, is highest at t₀, and falls toward the right. A red line passes through the points of the curve at t₁ and t₆, a green line through the points at t₂ and t₅, and a purple line through the points at t₃ and t₄. All three rise gently to the right, the red one the most steeply. A level blue line touches the top of the curve at t₀. (b) A black curve falls from the upper left, is lowest at t₀, and rises toward the right. The red, green, and purple lines pass through the points at the same pairs of times and rise gently to the right, the red one now the highest of the three. A level blue line touches the bottom of the curve at t₀." >}}
In a graph of velocity versus time, instantaneous acceleration is the slope of the tangent line. (a) Shown is average acceleration $\overline{a} = \frac{\Delta v}{\Delta t} = \frac{v_\text{f} - v_\text{i}}{t_\text{f} - t_\text{i}}$ between times $\Delta t = t_6 - t_1$, $\Delta t = t_5 - t_2$, and $\Delta t = t_4 - t_3$. When $\Delta t \to 0$, the average acceleration approaches instantaneous acceleration at time $t_0$. In view (a), instantaneous acceleration is shown for the point on the velocity curve at maximum velocity. At this point, instantaneous acceleration is the slope of the tangent line, which is zero. At any other time, the slope of the tangent line—and thus instantaneous acceleration—would not be zero. (b) Same as (a) but shown for instantaneous acceleration at minimum velocity.
{{< /mediafigure >}}

*Source note:* the last sentence of the paragraph above the two graphs is corrected here. The source says that the zeros of the acceleration function give either the minimum or the maximum velocity. The acceleration can also be zero at a time when the velocity is at neither, as it is at $t = 0$ for a velocity proportional to $t^3$, which increases both before and after that time.

To illustrate this concept, let’s look at two examples. First, a simple example is shown using part (b) of the figure of position, velocity, and speed in [Section 3.2 Instantaneous Velocity and Speed](/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed/), the velocity-versus-time graph of that section’s example on instantaneous velocity versus speed, to find acceleration graphically. This graph is depicted in part (a) of the figure below, which is a straight line. The corresponding graph of acceleration versus time is found from the slope of velocity and is shown in part (b) of the figure below. In this example, the velocity function is a straight line with a constant slope, thus acceleration is a constant. In the next example, the velocity function has a more complicated functional dependence on time.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_AccTime" kind="diagram" alt="Two graphs against time, from 0 to 1.5 s. (a) Velocity, v(t) in m/s, on an axis from −6 to 6: a straight line falls from 3 m/s at 0 s through 0 at 0.5 s and −3 m/s at 1 s to −6 m/s at 1.5 s. (b) Acceleration, a(t) in m/s², on an axis marked from −6 to 6: a level line at −6 m/s² runs from 0 to 1.5 s." >}}
(a, b) The velocity-versus-time graph is linear and has a negative constant slope (a) that is equal to acceleration, shown in (b).
{{< /mediafigure >}}

If we know the functional form of velocity, $v(t)$, we can calculate instantaneous acceleration $a(t)$ at any time point in the motion using the boxed equation above.

**Example.** *Calculating Instantaneous Acceleration.* A particle is in motion and is accelerating. The functional form of the velocity is $v(t) = (20\ \text{m/s}^2)t - (5\ \text{m/s}^3)t^2$. (a) Find the functional form of the acceleration. (b) Find the instantaneous velocity at $t$ = 1, 2, 3, and 5 s. (c) Find the instantaneous acceleration at $t$ = 1, 2, 3, and 5 s. (d) Interpret the results of (c) in terms of the directions of the acceleration and velocity vectors.

**Strategy.** We find the functional form of acceleration by taking the derivative of the velocity function. Then, we calculate the values of instantaneous velocity and acceleration from the given functions for each. For part (d), we need to compare the directions of velocity and acceleration at each time.

**Solution.** (a) $a(t) = \frac{dv(t)}{dt} = (20\ \text{m/s}^2) - (10\ \text{m/s}^3)t$

(b) $v(1\ \text{s})$ = 15 m/s, $v(2\ \text{s})$ = 20 m/s, $v(3\ \text{s})$ = 15 m/s, $v(5\ \text{s})$ = −25 m/s

(c) $a(1\ \text{s})$ = 10 m/s², $a(2\ \text{s})$ = 0 m/s², $a(3\ \text{s})$ = −10 m/s², $a(5\ \text{s})$ = −30 m/s²

(d) At $t$ = 1 s, velocity $v(1\ \text{s})$ = 15 m/s is positive and acceleration is positive, so both velocity and acceleration are in the same direction. The particle is moving faster.

At $t$ = 2 s, velocity has increased to $v(2\ \text{s})$ = 20 m/s, where it is maximum, which corresponds to the time when the acceleration is zero. We see that the maximum velocity occurs when the slope of the velocity function is zero, which is just the zero of the acceleration function.

At $t$ = 3 s, velocity is $v(3\ \text{s})$ = 15 m/s and acceleration is negative. The particle has reduced its velocity and the acceleration vector is negative. The particle is slowing down.

At $t$ = 5 s, velocity is $v(5\ \text{s})$ = −25 m/s and acceleration is increasingly negative. Between the times $t$ = 3 s and $t$ = 5 s the particle has decreased its velocity to zero and then become negative, thus reversing its direction. The particle is now speeding up again, but in the opposite direction.

We can see these results graphically in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_VelAcc" kind="diagram" alt="Two graphs against time, from 0 to 5 s, one above the other. (a) Velocity, v(t) in m/s: a green curve rises from 0 to 20 m/s at 2 s and falls through 0 at 4 s to −25 m/s at 5 s. Short purple tangent lines touch it at black dots labeled t = 1 s, t = 2 s, and t = 3 s. (b) Acceleration, a(t) in m/s²: a straight blue line falls from 20 m/s² at 0 s through 0 at 2 s to −30 m/s² at 5 s, with black dots at 1, 2, 3, and 5 s." longdesc="(a) Velocity. The vertical axis is v(t) in m/s, marked every 5 from −25 to 25; the horizontal axis is Time in seconds, marked every 0.5 from 0 to 5. A green curve starts at 0, rises through 15 m/s at 1 s to its top at 20 m/s at 2 s, and falls through 15 m/s at 3 s and 0 at 4 s to −25 m/s at 5 s. Black dots stand on the curve at 1, 2, 3, and 5 s; the first three are labeled with their times. A short purple line touches the curve at each of the first three dots: it rises at 1 s, is level at 2 s, and falls at 3 s. (b) Acceleration. The vertical axis is a(t) in m/s², marked every 5 from −30 to 25; the horizontal axis is the same. A straight blue line falls from 20 m/s² at 0 s to −30 m/s² at 5 s. Black dots stand on it at 10 m/s² at 1 s, 0 at 2 s, −10 m/s² at 3 s, and −30 m/s² at 5 s; the first three are labeled with their times." >}}
(a) Velocity versus time. Tangent lines are indicated at times 1, 2, and 3 s. The slopes of the tangent lines are the accelerations. At $t$ = 3 s, velocity is positive. At $t$ = 5 s, velocity is negative, indicating the particle has reversed direction. (b) Acceleration versus time. Comparing the values of accelerations given by the black dots with the corresponding slopes of the tangent lines (slopes of lines through black dots) in (a), we see they are identical.
{{< /mediafigure >}}

**Significance.** By doing both a numerical and graphical analysis of velocity and acceleration of the particle, we can learn much about its motion. The numerical analysis complements the graphical analysis in giving a total view of the motion. The zero of the acceleration function corresponds to the maximum of the velocity in this example. Also in this example, when acceleration is positive and in the same direction as velocity, velocity increases. As acceleration tends toward zero, eventually becoming negative, the velocity reaches a maximum, after which it starts decreasing. If we wait long enough, velocity also becomes negative, indicating a reversal of direction. A real-world example of this type of motion is a car with a velocity that is increasing to a maximum, after which it starts slowing down, comes to a stop, then reverses direction.

{{< selfcheck question="An airplane lands on a runway traveling east. Describe its acceleration." hint="Choose a positive direction, and ask how the airplane’s velocity changes as it rolls along the runway." >}}
If we take east to be positive, then the airplane has negative acceleration because it is accelerating toward the west. It is also acceleration opposite to the motion; its acceleration is opposite in direction to its velocity.
===CHECKS===
if we take east to be positive, then the airplane has negative acceleration
it is accelerating toward the west
its acceleration is opposite in direction to its velocity
{{< /selfcheck >}}

## Getting a Feel for Acceleration

You are probably used to experiencing acceleration when you step into an elevator, or step on the gas pedal in your car. However, acceleration is happening to many other objects in our universe with which we don’t have direct contact. The table of typical values below presents the acceleration of various objects. We can see the magnitudes of the accelerations extend over many orders of magnitude.

**Typical Values of Acceleration**

| Acceleration | Value (m/s²) |
|---|---|
| High-speed train | 0.25 |
| Elevator | 2 |
| Cheetah | 5 |
| Object in a free fall without air resistance near the surface of Earth | 9.8 |
| Space shuttle maximum during launch | 29 |
| Parachutist peak during normal opening of parachute | 59 |
| F16 aircraft pulling out of a dive | 79 |
| Explosive seat ejection from aircraft | 147 |
| Sprint missile | 982 |
| Fastest rocket sled peak acceleration | 1540 |
| Jumping flea | 3200 |
| Baseball struck by a bat | 30,000 |
| Closing jaws of a trap-jaw ant | 1,000,000 |
| Proton in the Large Hadron Collider | $1.9 \times 10^{9}$ |

(credit: Wikipedia: Orders of Magnitude (acceleration))

*Source note:* the value in the table’s last row is not the acceleration of a proton that the collider’s ring keeps on its circular path. The ring is 26,659 m around (CERN, [The Large Hadron Collider](https://home.cern/science/accelerators/large-hadron-collider)), and a proton that goes around it at very nearly the speed of light has an acceleration of about $2.1 \times 10^{13}$ m/s², roughly 10,000 times the value printed.

In this table, we see that typical accelerations vary widely with different objects and have nothing to do with object size or how massive it is. Acceleration can also vary widely with time during the motion of an object. A drag racer has a large acceleration just after its start, but then it tapers off as the vehicle reaches a constant velocity. Its average acceleration can be quite different from its instantaneous acceleration at a particular time during its motion. The figure below compares graphically average acceleration with instantaneous acceleration for two very different motions.

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_CompAcc" kind="diagram" alt="Two graphs of acceleration, a in m/s², against time in seconds. (a) From 0 to about 5 s, a purple curve waves gently between about 1.4 and 2.1 m/s², crossing back and forth over a level black line labeled a-bar = Average at about 1.8 m/s². (b) From 0 to 6 s, the acceleration is a set of level purple segments joined by dashed vertical lines: 3, then −2, then 0, then 1.5, then 5, then −4 m/s²." longdesc="(a) The vertical axis is a in m/s², marked 0, 1.0, 2.0, and 3.0, and the horizontal axis is Time in seconds, marked from 0 to 5.0. A purple curve starts at about 1.5 m/s², rises to about 2.1 m/s² near 0.6 s, dips to about 1.5 m/s² near 2 s, rises again to about 2.1 m/s² near 3.5 s, and falls to about 1.4 m/s² near 4.9 s. A level black line at about 1.8 m/s² runs across the graph; a curved arrow points to it from the label a-bar = Average. (b) The vertical axis is a in m/s², marked every 1.0 from −5.0 to 5.0, and the horizontal axis is Time in seconds, marked from 1.0 to 6.0. The acceleration is 3 m/s² from 0 to 1.0 s, −2 m/s² from 1.0 to 3.0 s, 0 from 3.0 to about 4.2 s, 1.5 m/s² from about 4.2 to 4.8 s, 5 m/s² from about 4.8 to 5.5 s, and −4 m/s² from about 5.5 to 6.0 s. Dashed vertical lines join each level to the next, and one more, at 6.0 s, runs up from the last level toward the time axis. In both graphs the ends of the axes also carry the letters x and y." >}}
Graphs of instantaneous acceleration versus time for two different one-dimensional motions. (a) Acceleration varies only slightly and is always in the same direction, since it is positive. The average over the interval is nearly the same as the acceleration at any given time. (b) Acceleration varies greatly, perhaps representing a package on a post office conveyor belt that is accelerated forward and backward as it bumps along. It is necessary to consider small time intervals (such as from 0–1.0 s) with constant or nearly constant acceleration in such a situation.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Interactive**

Learn about position, velocity, and acceleration graphs. Move the little man back and forth with a mouse and plot his motion. Set the position, velocity, or acceleration and let the simulation move the man for you. Visit this link to use the [moving man simulation](https://openstax.org/l/21movmansimul).
{{< /callout >}}

## Summary

- Acceleration is the rate at which velocity changes. The SI unit for acceleration is meters per second squared.
- Acceleration is a vector. It has both magnitude and direction and so can be the rate of change of the magnitude or direction of the velocity, or both.
- Instantaneous acceleration $a(t)$ is a continuous function of time and gives the acceleration at any specific time during the motion. It is calculated from the derivative of the velocity function. Instantaneous acceleration is the slope of the velocity-versus-time graph.
- Negative acceleration is acceleration in the negative direction in the chosen coordinate system.

*Source note:* the third point calls $a(t)$ a continuous function of time. In an idealized motion the acceleration can jump from one value to another, as it does in part (b) of the graphs of two different motions above.

*Source note:* in the last point the source adds “(sometimes called deceleration)” after “Negative acceleration”. The two are not the same: deceleration is slowing down, whichever direction the object is moving in.

## Key terms

- **average acceleration** — the rate of change in velocity; the change in velocity over time.
- **instantaneous acceleration** — acceleration at a specific point in time.

## Practice

### Calculate the average acceleration between two points in time

{{< fillin
  question="A cheetah can accelerate from rest to a speed of 30.0 m/s in 7.00 s. What is its acceleration? Enter the acceleration in m/s²."
  answer="4.29"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.29\ \text{m/s}^2$"
  hint="Use the definition of average acceleration."
>}}

{{< fillin
  question="Assume an intercontinental ballistic missile goes from rest to a suborbital speed of 6.50 km/s in 60.0 s (the actual speed and time are classified). What is its average acceleration in meters per second squared and in multiples of $g$ (9.80 m/s²)? Enter the average acceleration in multiples of $g$."
  answer="11.1"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$11.1g$"
  hint="Convert the speed to meters per second, use the definition of average acceleration, and compare the result with $g$."
>}}

### Calculate the instantaneous acceleration given the functional form of velocity

{{< textin
  question="Complete the sentence from the Instantaneous Acceleration subsection, on the first step of a calculation: “We find the functional form of acceleration by taking the ________ of the velocity function.”"
  answer="derivative"
  accept="first derivative|time derivative"
  hint="Reread the Instantaneous Acceleration subsection, and ask which operation turns one function into the other."
>}}

{{< fillin
  question="A cart rolls along a straight track, and its velocity, in m/s, is $v(t) = 9.00 + 1.50t^3$, with $t$ in seconds. Enter the instantaneous acceleration at $t$ = 2.00 s in m/s²."
  answer="18.0"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$18.0\ \text{m/s}^2$"
  hint="Find the acceleration function first, with the boxed equation for instantaneous acceleration above."
>}}

### Explain the vector nature of instantaneous acceleration and velocity

{{< multiplechoice
  question="Is it possible for speed to be constant while acceleration is not zero? Consider motion in one dimension."
  answer="no"
  hint="List the ways a velocity can change, and ask which of them are open to an object that moves along a line at constant speed."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Is it possible for speed to be constant while acceleration is not zero? Consider motion in one dimension. Give the reason for your answer." hint="List the ways a velocity can change, and ask which of them are open to an object that moves along a line at constant speed." >}}
No, in one dimension constant speed requires zero acceleration.
===CHECKS===
in one dimension constant speed requires zero acceleration
{{< /selfcheck >}}

{{< selfcheck question="Give an example in which velocity is zero yet acceleration is not." hint="Recall how the instantaneous acceleration is found from the velocity, and ask what a velocity must be doing at an instant for the acceleration there not to be zero." >}}
A good answer describes a motion, names the instant at which its velocity is zero, and says that its acceleration at that instant is not zero. Sample answer: A ball is thrown into the air and its velocity is zero at the apex of the throw, but acceleration is not zero.
===CHECKS===
names the instant at which its velocity is zero
says that its acceleration at that instant is not zero
{{< /selfcheck >}}

{{< multiplechoice
  question="Plus and minus signs are used in one-dimensional motion to indicate direction. What is the sign of an acceleration that reduces the magnitude of a negative velocity? Of a positive velocity? Choose the sign for the negative velocity."
  answer="plus"
  hint="Reread what the Average Acceleration subsection says about an object that slows down."
>}}
plus
minus
{{< /multiplechoice >}}

{{< multiplechoice
  question="Plus and minus signs are used in one-dimensional motion to indicate direction. What is the sign of an acceleration that reduces the magnitude of a negative velocity? Of a positive velocity? Choose the sign for the positive velocity."
  answer="minus"
  hint="Reread what the Average Acceleration subsection says about an object that slows down."
>}}
plus
minus
{{< /multiplechoice >}}

### Explain the difference between average acceleration and instantaneous acceleration

{{< multiplechoice
  question="The ride of the racehorse in the example above is not smooth. The example divides the horse’s whole change in velocity by the 1.80 s that the change takes. Is the result an average acceleration or an instantaneous acceleration?"
  answer="average acceleration"
  hint="Ask whether the value belongs to an interval of time or to a single moment."
>}}
average acceleration
instantaneous acceleration
{{< /multiplechoice >}}

{{< multiplechoice
  question="A drag racer has a large acceleration just after its start, but then it tapers off as the vehicle reaches a constant velocity. Is the acceleration of the drag racer at a particular time during its motion an average acceleration or an instantaneous acceleration?"
  answer="instantaneous acceleration"
  hint="Ask whether the value belongs to an interval of time or to a single moment."
>}}
average acceleration
instantaneous acceleration
{{< /multiplechoice >}}

### Find instantaneous acceleration at a specified time on a graph of velocity versus time

{{< mediafigure src="physics-1/CNX_UPhysics_03_03_Prob8_img" kind="diagram" alt="A graph titled Velocity vs. Time. The horizontal axis is Time in seconds, marked every 10 from 0 to 100, and the vertical axis is v(t) in m/s, marked every 2 from −10 to 10. The graph is made of straight lines: from 0 at 0 s up to 6 m/s at 20 s, down to 2 m/s at 50 s, level at 2 m/s to 70 s, up to 4 m/s at 90 s, and down to −2 m/s at 100 s." >}}
{{< /mediafigure >}}

{{< selfcheck question="Sketch the acceleration-versus-time graph from the velocity-versus-time graph in the figure above." hint="Take the straight stretches of the velocity graph one at a time, and use the definition of average acceleration on each." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_03_Prob8ans_img" kind="diagram" alt="A graph titled Acceleration vs. Time. The horizontal axis is Time in seconds, marked every 10 from 0 to 100, and the vertical axis, labeled a(t)² (m/s²), is marked every 0.2 from −0.8 to 0.8. Five level segments are joined by dashed vertical lines: at 0.3 from 0 to 20 s, at about −0.1 from 20 to 50 s, at 0 from 50 to 70 s, at about 0.1 from 70 to 90 s, and at −0.6 from 90 to 100 s." >}}
{{< /mediafigure >}}

The velocity graph is made of five straight stretches, so the acceleration graph is made of five level segments: 0.30 m/s² from 0 to 20 s, −0.13 m/s² from 20 s to 50 s, 0 from 50 s to 70 s, 0.10 m/s² from 70 s to 90 s, and −0.60 m/s² from 90 s to 100 s.

*Source note:* the source’s graph draws its second level at −0.1 m/s², where the velocity graph gives −0.13 m/s², and it labels its vertical axis $a(t)^2$ where it plots $a(t)$.
===CHECKS===
the acceleration graph is made of five level segments
0.30 m/s² from 0 to 20 s
−0.13 m/s² from 20 s to 50 s
0 from 50 s to 70 s
0.10 m/s² from 70 s to 90 s
−0.60 m/s² from 90 s to 100 s
{{< /selfcheck >}}

{{< textin
  question="Complete the sentence from the Instantaneous Acceleration subsection, on what a graph of velocity shows: “In a graph of velocity versus time, instantaneous acceleration is the ________ of the tangent line.”"
  answer="slope"
  accept="gradient"
  hint="Reread the Instantaneous Acceleration subsection, where it describes acceleration graphically."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 3.3: Average and Instantaneous Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-3-average-and-instantaneous-acceleration) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations and quantity symbols typeset as KaTeX math, without the punctuation that ends the displays, and the values it sets as math inside sentences written as text; its boxed equation kept in a box, and its two titled boxes kept as boxes with their titles; the two worked examples set as prose, with the parts the source titles; the table of accelerations transcribed as a Markdown table, with its title as a bold line above it and its credit below it, and the name of the Large Hadron Collider capitalized; the sentence on the zeros of the acceleration function corrected, and the words in parentheses in the Summary’s point on negative acceleration left out, each with a Source note; notes added on the last sentence of the box on acceleration as a vector, on the table’s value for a proton in the Large Hadron Collider, and on the word “continuous” in the Summary; numbered references to figures, equations, and the table replaced by describing phrases, and the reference to a graph and an example of Section 3.2 linked to that section’s page; the Interactive box rendered as a callout, its link moved to the words that name the simulation; the 10 figures re-encoded as WebP and marked as diagrams or photographs, with alt text written from the artwork (the source’s description of the two graphs on which $t_0$ is marked says that the tangent line gives the velocity, where the figure says the acceleration, and its description of the graph that answers the sketching exercise leaves out one of its segments) and extended descriptions added to three; the two Check Your Understanding questions carried as one fill-in and one self-check at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; the six end-of-section exercises the source keys (three Conceptual Questions and three Problems) carried in the interactive Practice block as eight items (two fill-ins, three multiple-choice items, and three self-checks), and the five exercises without a printed answer omitted; a sentence added after each fill-in’s stem saying what to enter; the missile exercise asked in multiples of $g$ only, since the source’s answer gives no value in the other unit its question names; the question about constant speed asked as a choice and then as a self-check for the reason, with a sentence added to both that limits it to one dimension, as the source’s answer does, and with a sentence asking for the reason added to the self-check; the exercise on plus and minus signs, which asks two questions, divided into two items, each keeping the whole stem and closing with the one it asks; “the following velocity-versus-time graph” in the stem of the sketching exercise replaced by “the velocity-versus-time graph in the figure above”, and its model answer given a sentence listing the levels that the velocity graph gives, and a note on the source’s graph; an opening sentence and the label “Sample answer:” added to the model answer that gives one example of many; and five items added where an objective had too few keyed exercises (two text-recall items, one on a sentence of the second worked example’s Strategy and one on the caption of the graphs with tangent lines; one fill-in on the velocity function of a cart, whose data are this page’s own and not the source’s; and two multiple-choice items, one on the Significance of the racehorse example and one on the drag racer of the Getting a Feel for Acceleration subsection).</small>
