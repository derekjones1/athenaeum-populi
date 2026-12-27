---
title: Instantaneous Velocity and Speed
description: >-
  Instantaneous velocity as the limit of the average velocity and as the
  derivative of the position function, average and instantaneous speed, and
  how velocity and speed differ — adapted from OpenStax University Physics
  Volume 1, Section 3.2.
source_section: "3.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the difference between average velocity and instantaneous velocity.
- Describe the difference between velocity and speed.
- Calculate the instantaneous velocity given the mathematical equation for the position.
- Calculate the speed given the instantaneous velocity.
{{< /callout >}}

We have now seen how to calculate the average velocity between two positions. However, since objects in the real world move continuously through space and time, we would like to find the velocity of an object at any single point. We can find the velocity of the object anywhere along its path by using some fundamental principles of calculus. This section gives us better insight into the physics of motion and will be useful in later chapters.

## Instantaneous Velocity

The quantity that tells us how fast an object is moving anywhere along its path is the **instantaneous velocity**, usually called simply *velocity*. It is the average velocity between two points on the path in the limit that the time (and therefore the displacement) between the two events approaches zero. To illustrate this idea mathematically, we need to express position $x$ as a continuous function of $t$ denoted by $x(t)$. The expression for the average velocity between two points using this notation is $\overline{v} = \frac{x(t_2) - x(t_1)}{t_2 - t_1}$. To find the instantaneous velocity at any position, we let $t_1 = t$ and $t_2 = t + \Delta t$. After inserting these expressions into the equation for the average velocity and taking the limit as $\Delta t \to 0$, we find the expression for the instantaneous velocity:

$$v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx(t)}{dt} = \frac{d}{dt}x(t)$$

{{< titledbox title="Instantaneous Velocity" >}}
The instantaneous velocity of an object is the limit of the average velocity as the elapsed time approaches zero, or the derivative of $x$ with respect to $t$:

$$v(t) = \frac{d}{dt}x(t)$$
{{< /titledbox >}}

Like average velocity, instantaneous velocity is a vector with dimension of length per time. The instantaneous velocity at a specific time point $t_0$ is the rate of change of the position function, which is the slope of the position function $x(t)$ at $t_0$. The figure below shows how the average velocity $\overline{v} = \frac{\Delta x}{\Delta t}$ between two times approaches the instantaneous velocity at $t_0$. The instantaneous velocity is shown at time $t_0$, which happens to be at the maximum of the position function. The slope of the position graph is zero at this point, and thus the instantaneous velocity is zero. At other times, $t_1$, $t_2$, and so on, the instantaneous velocity is not zero because the slope of the position graph would be positive or negative. If the position function had a minimum, the slope of the position graph would also be zero, giving an instantaneous velocity of zero there as well. Thus, the velocity function is zero at a minimum or a maximum of the position function.

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_InstVel" kind="diagram" eager="true" alt="A graph of position x against time t, headed “v(t₀) = slope of tangent line.” A black curve rises, levels off at a single highest point, and falls. Seven times are marked on the time axis, in the order t₁, t₂, t₃, t₀, t₄, t₅, t₆, each joined to the curve by a dashed vertical line. A level blue line touches the curve at its top, at t₀. Three slanted lines each cut the curve at two times: a red one at t₁ and t₆, a green one at t₂ and t₅, and a purple one at t₃ and t₄." >}}
In a graph of position versus time, the instantaneous velocity is the slope of the tangent line at a given point. The average velocities $\overline{v} = \frac{\Delta x}{\Delta t} = \frac{x_\text{f} - x_\text{i}}{t_\text{f} - t_\text{i}}$ between times $\Delta t = t_6 - t_1$, $\Delta t = t_5 - t_2$, and $\Delta t = t_4 - t_3$ are shown. When $\Delta t \to 0$, the average velocity approaches the instantaneous velocity at $t = t_0$.
{{< /mediafigure >}}

*Source note:* the paragraph above the graph ends, in the source, by saying that the zeros of the velocity function give the minimum and maximum of the position function. The velocity can also be zero where the position has neither, as it is at $t = 0$ for $x = t^3$.

**Example.** *Finding Velocity from a Position-Versus-Time Graph.* Given the position-versus-time graph in the figure below, find the velocity-versus-time graph.

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_PosGraph" kind="diagram" alt="A graph titled Position vs. Time, with position in meters from 0 to 1 and time in seconds from 0 to 2. The graph is three straight segments: it rises from 0 at 0 s to 0.5 m at about 0.5 s, stays level at 0.5 m until 1 s, and falls back to 0 at 2 s." >}}
The object starts out in the positive direction, stops for a short time, and then reverses direction, heading back toward the origin. Notice that the object comes to rest instantaneously, which would require an infinite force. Thus, the graph is an approximation of motion in the real world. (The concept of force is discussed in the chapter on Newton’s laws ([Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/)).)
{{< /mediafigure >}}

**Strategy.** The graph contains three straight lines during three time intervals. We find the velocity during each time interval by taking the slope of the line using the grid.

**Solution.** Time interval 0 s to 0.5 s:

$$\overline{v} = \frac{\Delta x}{\Delta t} = \frac{0.5\ \text{m} - 0.0\ \text{m}}{0.5\ \text{s} - 0.0\ \text{s}} = 1.0\ \text{m/s}$$

Time interval 0.5 s to 1.0 s:

$$\overline{v} = \frac{\Delta x}{\Delta t} = \frac{0.5\ \text{m} - 0.5\ \text{m}}{1.0\ \text{s} - 0.5\ \text{s}} = 0.0\ \text{m/s}$$

Time interval 1.0 s to 2.0 s:

$$\overline{v} = \frac{\Delta x}{\Delta t} = \frac{0.0\ \text{m} - 0.5\ \text{m}}{2.0\ \text{s} - 1.0\ \text{s}} = -0.5\ \text{m/s}$$

The graph of these values of velocity versus time is shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_VelGraph" kind="diagram" alt="A graph titled Velocity vs. Time, with velocity in meters per second from −1 to 2 and time in seconds from 0 to 2. The graph is three level segments: at 1 m/s from 0 s to about 0.5 s, at 0 from there to 1 s, and at −0.5 m/s from 1 s to 2 s. Dashed vertical lines join the end of each segment to the start of the next." >}}
The velocity is positive for the first part of the trip, zero when the object is stopped, and negative when the object reverses direction.
{{< /mediafigure >}}

**Significance.** During the time interval between 0 s and 0.5 s, the object’s position is moving away from the origin and the position-versus-time curve has a positive slope. At any point along the curve during this time interval, we can find the instantaneous velocity by taking its slope, which is +1 m/s, as shown in the velocity-versus-time graph above. In the subsequent time interval, between 0.5 s and 1.0 s, the position doesn’t change and we see the slope is zero. From 1.0 s to 2.0 s, the object is moving back toward the origin and the slope is −0.5 m/s. The object has reversed direction and has a negative velocity.

## Speed

In everyday language, most people use the terms *speed* and *velocity* interchangeably. In physics, however, they do not have the same meaning and are distinct concepts. One major difference is that speed has no direction; that is, speed is a scalar.

We can calculate the **average speed** by finding the total distance traveled divided by the elapsed time:

{{< equationbox >}}
$$\text{Average speed} = \overline{s} = \frac{\text{Total distance}}{\text{Elapsed time}}$$
{{< /equationbox >}}

Average speed is not necessarily the same as the magnitude of the average velocity, which is found by dividing the magnitude of the total displacement by the elapsed time. For example, if a trip starts and ends at the same location, the total displacement is zero, and therefore the average velocity is zero. The average speed, however, is not zero, because the total distance traveled is greater than zero. If we take a road trip of 300 km and need to be at our destination at a certain time, then we would be interested in our average speed.

However, we can calculate the **instantaneous speed** from the magnitude of the instantaneous velocity:

{{< equationbox >}}
$$\text{Instantaneous speed} = |v(t)|$$
{{< /equationbox >}}

If a particle is moving along the $x$-axis at +7.0 m/s and another particle is moving along the same axis at −7.0 m/s, they have different velocities, but both have the same speed of 7.0 m/s. Some typical speeds are shown in the following table.

**Speeds of Various Objects**

| Speed | m/s | mi/h |
|---|---|---|
| Continental drift | $10^{-9}$ | $2 \times 10^{-9}$ |
| Brisk walk | 1.7 | 3.9 |
| Cyclist | 4.4 | 10 |
| Sprint runner | 12.2 | 27 |
| Rural speed limit | 24.6 | 55 |
| Official land speed record | 341.1 | 763 |
| Speed of sound at sea level | 343 | 768 |
| Space shuttle on reentry | 7800 | 17,500 |
| Escape velocity of Earth\* | 11,200 | 25,000 |
| Orbital speed of Earth around the Sun | 29,783 | 66,623 |
| Speed of light in a vacuum | 299,792,458 | 670,616,629 |

\*Escape velocity is the velocity at which an object must be launched so that it overcomes Earth’s gravity and is not pulled back toward Earth.

*Source note:* the source’s table gives the rural speed limit as 56 mi/h; 24.6 m/s is 55.0 mi/h.

## Calculating Instantaneous Velocity

When calculating instantaneous velocity, we need to specify the explicit form of the position function $x(t)$. If each term in the $x(t)$ equation has the form of $At^n$ where $A$ is a constant and $n$ is an integer, this can be differentiated using the power rule to be:

{{< equationbox >}}
$$\frac{d(At^n)}{dt} = Ant^{n-1}$$
{{< /equationbox >}}

Note that if there are additional terms added together, this power rule of differentiation can be done multiple times and the solution is the sum of those terms. The following example illustrates the use of the power rule.

**Example.** *Instantaneous Velocity Versus Average Velocity.* The position of a particle is given by $x(t) = (3.0\ \text{m/s})t + (0.50\ \text{m/s}^3)t^3$. (a) Using the definition of instantaneous velocity and the power rule, find the instantaneous velocity at $t$ = 2.0 s. (b) Calculate the average velocity between 1.0 s and 3.0 s.

**Strategy.** The definition of instantaneous velocity gives the instantaneous velocity of the particle as the derivative of the position function. Looking at the form of the position function given, we see that it is a polynomial in $t$. Therefore, we can use the power rule from calculus to find the solution. We use the equation for average velocity in [Section 3.1 Position, Displacement, and Average Velocity](/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity/) to calculate the average velocity of the particle.

*Source note:* for the average velocity, the source’s strategy refers to its equation for instantaneous speed. That equation does not give an average velocity; the solution uses the equation named here.

**Solution.** (a) $v(t) = \frac{dx(t)}{dt} = (3.0\ \text{m/s}) + (1.5\ \text{m/s}^3)t^2$. Substituting $t$ = 2.0 s into this equation gives $v(2.0\ \text{s}) = (3.0\ \text{m/s}) + (1.5\ \text{m/s}^3)(2.0\ \text{s})^2 = 9.0\ \text{m/s}$.

(b) To determine the average velocity of the particle between 1.0 s and 3.0 s, we calculate the values of $x(1.0\ \text{s})$ and $x(3.0\ \text{s})$:

$$\begin{aligned} x(1.0\ \text{s}) &= [(3.0\ \text{m/s})(1.0\ \text{s}) \\ &\qquad + (0.50\ \text{m/s}^3)(1.0\ \text{s})^3] \\ &= 3.5\ \text{m} \\ x(3.0\ \text{s}) &= [(3.0\ \text{m/s})(3.0\ \text{s}) \\ &\qquad + (0.50\ \text{m/s}^3)(3.0\ \text{s})^3] \\ &= 22.5\ \text{m} \end{aligned}$$

Then the average velocity is

$$\begin{aligned} \overline{v} &= \frac{x(3.0\ \text{s}) - x(1.0\ \text{s})}{(3.0\ \text{s}) - (1.0\ \text{s})} \\[6pt] &= \frac{(22.5 - 3.5)\ \text{m}}{(3.0 - 1.0)\ \text{s}} \\[6pt] &= 9.5\ \text{m/s} \end{aligned}$$

**Significance.** In the limit that the time interval used to calculate $\overline{v}$ goes to zero, the value obtained for $\overline{v}$ converges to the value of $v$. The value of 9.0 m/s that we calculated in part (a) for the instantaneous value at $t$ = 2.0 s is close to the average value of 9.5 m/s found in (b) for a short interval that includes $t$ = 2.0 s. If we were to make the interval shorter, the values in the calculation of the average would become even closer.

**Example.** *Instantaneous Velocity Versus Speed.* Consider the motion of a particle in which the position is $x(t) = (3.0\ \text{m/s})t - (3\ \text{m/s}^2)t^2$. (a) What is the instantaneous velocity at $t$ = 0.25 s, $t$ = 0.50 s, and $t$ = 1.0 s? (b) What is the speed of the particle at these times?

**Strategy.** The instantaneous velocity is the derivative of the position function and the speed is the magnitude of the instantaneous velocity. We use the definition of instantaneous velocity and the power rule to solve for instantaneous velocity.

**Solution.** (a) $v(t) = \frac{dx(t)}{dt} = (3.0\ \text{m/s} - 6.0\ \text{m/s}^2\ t)$, $v(0.25\ \text{s})$ = 1.50 m/s, $v(0.5\ \text{s})$ = 0 m/s, $v(1.0\ \text{s})$ = −3.0 m/s

(b) $\text{Speed} = |v(t)|$ = 1.50 m/s, 0.0 m/s, and 3.0 m/s

**Significance.** The velocity of the particle gives us direction information, indicating the particle is moving to the left (west) or right (east). The speed gives the magnitude of the velocity. By graphing the position, velocity, and speed as functions of time, we can understand these concepts visually (shown in the figure below). In (a), the graph shows the particle moving in the positive direction until $t$ = 0.5 s, when it reverses direction. The reversal of direction can also be seen in (b) at 0.5 s where the velocity is zero and then turns negative. At 1.0 s it is back at the origin where it started. The particle’s velocity at 1.0 s in (b) is negative, because it is traveling in the negative direction. But in (c), however, its speed is positive and remains positive throughout the travel time. We can also interpret velocity as the slope of the position-versus-time graph. The slope of $x(t)$ is decreasing toward zero, becoming zero at 0.5 s and increasingly negative thereafter. This analysis of comparing the graphs of position, velocity, and speed helps catch errors in calculations. The graphs must be consistent with each other and help interpret the calculations.

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_PosVelSp" kind="diagram" alt="Three graphs against time in seconds, from 0 to 1.5. (a) Position, x(t), in meters: a curve that rises from 0 to a highest point at 0.5 s, crosses zero again at 1 s, and keeps falling. Three dots on the curve each carry a short tangent line. (b) Velocity, v(t), in meters per second: a straight line that falls steadily, crossing zero at 0.5 s. (c) Speed, the absolute value of v(t), in meters per second: a V shape that falls to zero at 0.5 s and then rises." longdesc="Panel (a), labeled Position, has x(t) in meters from −2.5 to 1 on its vertical axis. The curve starts at 0 at time 0, rises to its highest point, midway between 0.5 m and 1 m, at 0.5 s, comes back to 0 at 1 s, and ends a little above −2.5 m at 1.5 s. Black dots mark the curve near 0.25 s, at 0.5 s, and at 1 s, each with a short green tangent line: the first slopes upward, the second is level, and the third slopes downward. Panel (b), labeled Velocity, has v(t) in meters per second on its vertical axis. A single straight line falls from 3 m/s at time 0, through zero at 0.5 s, to the bottom corner of the grid at 1.5 s. Panel (c), labeled Speed, has the vertical axis “Speed abs v(t),” in meters per second, with the same scale as panel (b). The line falls from 3 m/s at time 0 to zero at 0.5 s, exactly as in panel (b), then turns and rises in a straight line to the top corner of the grid at 1.5 s; no part of it is below zero." >}}
(a) Position: $x(t)$ versus time. (b) Velocity: $v(t)$ versus time. The slope of the position graph is the velocity. A rough comparison of the slopes of the tangent lines in (a) at 0.25 s, 0.5 s, and 1.0 s with the values for velocity at the corresponding times indicates they are the same values. (c) Speed: $|v(t)|$ versus time. Speed is always a positive number.
{{< /mediafigure >}}

*Source note:* the caption above, and the paragraph before the figure, call the speed positive at every time. The speed is zero at 0.5 s, as the solution gives; it is never negative.

{{< fillin
  question="The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. What is the velocity of the object as a function of time? Enter the velocity $v(t)$ in m/s, as an expression in $t$."
  answer="-6t"
  answerDisplay="$-6t\ \text{m/s}$"
  hint="Use the power rule on the position function."
>}}

{{< multiplechoice
  question="The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. Is the velocity ever positive?"
  answer="no"
  hint="Find the velocity as a function of time, then ask what sign it can have."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. Is the velocity ever positive? Give the reason for your answer." hint="Find the velocity as a function of time, then ask what sign it can have." >}}
No, because time can never be negative.

*Source note:* the velocity is zero at $t = 0$ and negative at every later time, and the answer takes the motion to begin at $t = 0$.
===CHECKS===
no
the velocity is zero at t = 0 and negative at every later time
{{< /selfcheck >}}

{{< fillin
  question="The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. What are the velocity and speed at $t$ = 1.0 s? Enter the velocity in m/s."
  answer="-6"
  answerForm="decimal"
  answerDisplay="$-6\ \text{m/s}$"
  hint="Evaluate the velocity function at the given time, and recall how the instantaneous speed is found from the instantaneous velocity."
>}}

{{< fillin
  question="The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. What are the velocity and speed at $t$ = 1.0 s? Enter the speed in m/s."
  answer="6"
  answerForm="decimal"
  answerDisplay="$6\ \text{m/s}$"
  hint="Evaluate the velocity function at the given time, and recall how the instantaneous speed is found from the instantaneous velocity."
>}}

## Summary

- Instantaneous velocity is a continuous function of time and gives the velocity at any point in time during a particle’s motion. We can calculate the instantaneous velocity at a specific time by taking the derivative of the position function, which gives us the functional form of instantaneous velocity $v(t)$.
- Instantaneous velocity is a vector and can be negative.
- Instantaneous speed is found by taking the absolute value of instantaneous velocity, and it is always positive.
- Average speed is total distance traveled divided by elapsed time.
- The slope of a position-versus-time graph at a specific time gives instantaneous velocity at that time.

*Source note:* two statements of this Summary are loose. The instantaneous speed can be zero as well as positive; it is never negative. The velocity of a real object is a continuous function of time; a graph on this page whose velocity jumps from one value to another approximates a fast change.

## Key terms

- **instantaneous velocity** — the velocity at a specific instant or time point.
- **instantaneous speed** — the absolute value of the instantaneous velocity.
- **average speed** — the total distance traveled divided by elapsed time.

## Practice

### Explain the difference between average velocity and instantaneous velocity

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_Prob6_img" kind="diagram" alt="A graph titled Position vs. Time, with position in meters from −10 to 10 and time in seconds from 0 to 2. The graph is five straight segments that join, in order, 0 m at 0 s, 4 m at 0.4 s, −2 m at 0.6 s, −6 m at 1 s, −4 m at 1.6 s, and 2 m at 2 s." >}}
{{< /mediafigure >}}

{{< selfcheck question="Sketch the velocity-versus-time graph from the position-versus-time graph in the figure above." hint="Recall what the slope of a position-versus-time graph gives, and work through the graph one straight segment at a time." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_02_Prob6ans_img" kind="diagram" alt="A graph titled Velocity vs. Time, with velocity in meters per second from −40 to 40 and time in seconds from 0 to 2. The graph is five level segments: at 10 from 0 s to 0.4 s, at −30 from 0.4 s to 0.6 s, at −10 from 0.6 s to 1 s, a little above 3 from 1 s to 1.6 s, and at 15 from 1.6 s to 2 s. Dashed vertical lines join the end of each segment to the start of the next." >}}
{{< /mediafigure >}}

The velocity is the slope of the position graph, so each straight segment of the position graph becomes a level segment of the velocity graph: 10 m/s from 0 s to 0.4 s, −30 m/s from 0.4 s to 0.6 s, −10 m/s from 0.6 s to 1.0 s, about 3.3 m/s from 1.0 s to 1.6 s, and 15 m/s from 1.6 s to 2.0 s.
===CHECKS===
10 m/s from 0 s to 0.4 s
−30 m/s from 0.4 s to 0.6 s
−10 m/s from 0.6 s to 1.0 s
about 3.3 m/s from 1.0 s to 1.6 s
15 m/s from 1.6 s to 2.0 s
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_03_02_Prob8_img" kind="diagram" alt="A graph of velocity against time, with no numbers on either axis. The curve starts above the time axis and runs level at first, then bends downward, crosses the time axis about midway along the curve, and levels off below the axis, where it stays to the end." >}}
{{< /mediafigure >}}

{{< selfcheck question="Given the velocity-versus-time graph in the figure above, sketch the position-versus-time graph." hint="Recall how the velocity is related to the slope of a position-versus-time graph, and follow the velocity from the start of the motion to its end." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_02_Prob8ans_img" kind="diagram" alt="A graph of position against time, with no numbers on either axis. The curve starts on the position axis, just above the time axis, and rises less and less steeply to a single highest point about midway along. It then falls, more and more steeply at first and then in a nearly straight line, and ends a little higher than it started." >}}
{{< /mediafigure >}}

The position rises while the velocity is positive, reaches its one maximum where the velocity crosses zero, and falls while the velocity is negative, to just above where it began. The graph is straight wherever the velocity is constant.

*Source note:* the source’s curve bends from the start, where the velocity it is drawn from holds steady; a steady velocity gives a straight line there.
===CHECKS===
the position rises while the velocity is positive
reaches its one maximum where the velocity crosses zero
falls while the velocity is negative
the graph is straight wherever the velocity is constant
{{< /selfcheck >}}

{{< fillin
  question="A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the average velocity between $t$ = 2 s and $t$ = 3 s? Enter the average velocity in m/s."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{m/s}$"
  hint="Use the equation for the average velocity between two times, with the position function."
>}}

### Describe the difference between velocity and speed

{{< multiplechoice
  question="If you divide the total distance traveled on a car trip (as determined by the odometer) by the elapsed time of the trip, are you calculating average speed or magnitude of average velocity?"
  answer="average speed"
  hint="Compare what is divided by the elapsed time in each of the two quantities, in the Speed subsection above."
>}}
average speed
magnitude of average velocity
{{< /multiplechoice >}}

{{< selfcheck question="If you divide the total distance traveled on a car trip (as determined by the odometer) by the elapsed time of the trip, are you calculating average speed or magnitude of average velocity? Under what circumstances are these two quantities the same?" hint="Compare what is divided by the elapsed time in each of the two quantities, in the Speed subsection above." >}}
Average speed. They are the same if the car doesn’t reverse direction.

*Source note:* this takes the trip to be along a straight road; on a road that curves, the distance traveled is greater than the magnitude of the displacement even with no reversal.
===CHECKS===
average speed
they are the same if the car doesn’t reverse direction
{{< /selfcheck >}}

{{< selfcheck question="There is a distinction between average speed and the magnitude of average velocity. Give an example that illustrates the difference between these two quantities." hint="Compare how each of the two quantities is calculated, in the Speed subsection above, and look for a trip that makes the results differ." >}}
A good answer gives an example in which the average speed and the magnitude of the average velocity differ, and says what each of the two quantities is there. Sample answer: Average speed is the total distance traveled divided by the elapsed time. If you go for a walk, leaving and returning to your home, your average speed is a positive number. Since Average velocity = Displacement/Elapsed time, your average velocity is zero.
===CHECKS===
gives an example in which the average speed and the magnitude of the average velocity differ
says what each of the two quantities is there
{{< /selfcheck >}}

### Calculate the instantaneous velocity given the mathematical equation for the position

{{< fillin
  question="A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous velocity at $t$ = 2 s and $t$ = 3 s? Enter the instantaneous velocity at $t$ = 2 s in m/s."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2\ \text{m/s}$"
  hint="Use the power rule on each term of the position function, then evaluate the velocity function at the time the question names."
>}}

{{< fillin
  question="A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous velocity at $t$ = 2 s and $t$ = 3 s? Enter the instantaneous velocity at $t$ = 3 s in m/s."
  answer="-2"
  answerForm="decimal"
  answerDisplay="$-2\ \text{m/s}$"
  hint="Use the power rule on each term of the position function, then evaluate the velocity function at the time the question names."
>}}

### Calculate the speed given the instantaneous velocity

{{< fillin
  question="A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous speed at these times, $t$ = 2 s and $t$ = 3 s? Enter the instantaneous speed at $t$ = 2 s in m/s."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2\ \text{m/s}$"
  hint="Find the instantaneous velocity at the time the question names, then use the equation for the instantaneous speed."
>}}

{{< fillin
  question="A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous speed at these times, $t$ = 2 s and $t$ = 3 s? Enter the instantaneous speed at $t$ = 3 s in m/s."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2\ \text{m/s}$"
  hint="Find the instantaneous velocity at the time the question names, then use the equation for the instantaneous speed."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 3.2: Instantaneous Velocity and Speed](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its three boxed equations kept in boxes; its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols and axis letters set as math in running text; numbered references to equations, figures, and examples replaced with descriptions; the three worked examples set as prose, with the parts the source titles; in the first of them, the three slopes set as display equations, and in the second, three display equations broken onto further rows; in the strategy of the second example, a reference to the wrong equation replaced with one to the equation the solution uses, linked to the page of the section that gives it, with a note after it; the title of the table of speeds set above it and its footnote below it, and the rural speed limit in miles per hour corrected, with a note under the table; the sentence on the zeros of the velocity function corrected, with a note after the figure that follows it; notes added on the statements that speed is always positive, one after the figure of the three graphs and one after the Summary, the second also on the statement that velocity is a continuous function of time; the eight figures re-encoded as WebP and marked as diagrams, with their descriptions rewritten from the artwork (the source’s description of the first example’s position graph gives kilometers and minutes, where the axes print meters and seconds) and an extended description added to one; the drawing that only an omitted exercise uses left out; the Check Your Understanding exercise carried as five items at its source position (three fill-ins, one multiple-choice item, and one self-check), without its label, their printed answers serving as the keys rather than appearing as text, and with a sentence added after each fill-in stem naming the quantity to enter; a sentence asking for the reason added to that self-check’s stem, and a note added inside its model answer on the times the answer covers; the five end-of-section exercises the source keys (two Conceptual Questions and three Problems) carried in the interactive Practice block as 10 items (five fill-ins, four self-checks, and one multiple-choice item), with a sentence added after each fill-in stem saying what to enter, and the six exercises without a printed answer omitted; the exercise on a particle that moves along the $x$-axis divided into one item per lettered part and, in its first two parts, per time asked, every item restating the position function, with the two times added after the words “at these times” in its second part, and its three parts placed under the objectives they practice, the last part first; the two Conceptual Questions placed in the reverse of the source’s order, since the model answer of the first bears on the second, the question on the car trip, which asks two things, carried as a choice of the first and then as a self-check that keeps the whole stem, and a note on the shape of the road added inside its model answer; “the following” graph in the stems of the two sketching exercises replaced with the graph in the figure above; sentences describing the drawing added to the model answers of those two exercises, and a note to the second on the shape of the source’s curve; an opening sentence and the label “Sample answer:” added to the model answer that gives one possible example.</small>
