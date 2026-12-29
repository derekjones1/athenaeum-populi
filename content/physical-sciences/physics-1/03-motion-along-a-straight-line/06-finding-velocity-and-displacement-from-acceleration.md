---
title: Finding Velocity and Displacement from Acceleration
description: >-
  Working backward with integral calculus from the acceleration function to
  the velocity function and from the velocity function to the position
  function, and deriving the kinematic equations for constant acceleration
  — adapted from OpenStax University Physics Volume 1, Section 3.6.
source_section: "3.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Derive the kinematic equations for constant acceleration using integral calculus.
- Use the integral formulation of the kinematic equations in analyzing motion.
- Find the functional form of velocity versus time given the acceleration function.
- Find the functional form of position versus time given the velocity function.
{{< /callout >}}

This section assumes you have enough background in calculus to be familiar with integration. In [Section 3.2 Instantaneous Velocity and Speed](/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed/) and [Section 3.3 Average and Instantaneous Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/03-average-and-instantaneous-acceleration/) we introduced the kinematic functions of velocity and acceleration using the derivative. By taking the derivative of the position function we found the velocity function, and likewise by taking the derivative of the velocity function we found the acceleration function. Using integral calculus, we can work backward and calculate the velocity function from the acceleration function, and the position function from the velocity function.

## Kinematic Equations from Integral Calculus

Let’s begin with a particle with an acceleration $a(t)$ which is a known function of time. Since the time derivative of the velocity function is acceleration,

$$\frac{d}{dt}v(t) = a(t)$$

we can take the indefinite integral of both sides, finding

$$\int \frac{d}{dt}v(t)\,dt = \int a(t)\,dt + C_1$$

where $C_1$ is a constant of integration. Since $\int \frac{d}{dt}v(t)\,dt = v(t)$, the velocity is given by

{{< equationbox >}}
$$v(t) = \int a(t)\,dt + C_1$$
{{< /equationbox >}}

Similarly, the time derivative of the position function is the velocity function,

$$\frac{d}{dt}x(t) = v(t)$$

Thus, we can use the same mathematical manipulations we just used and find

{{< equationbox >}}
$$x(t) = \int v(t)\,dt + C_2$$
{{< /equationbox >}}

where $C_2$ is a second constant of integration.

We can derive the kinematic equations for a constant acceleration using these integrals. With $a(t) = a$ a constant, and doing the integration in the boxed equation for the velocity, we find

$$v(t) = \int a\,dt + C_1 = at + C_1$$

If the initial velocity is $v(0) = v_0$, then

$$v_0 = 0 + C_1$$

Then, $C_1 = v_0$ and

$$v(t) = v_0 + at$$

which is the equation for the final velocity from acceleration and time in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/). Substituting this expression into the boxed equation for the position gives

$$x(t) = \int (v_0 + at)\,dt + C_2$$

Doing the integration, we find

$$x(t) = v_0t + \frac{1}{2}at^2 + C_2$$

If $x(0) = x_0$, we have

$$x_0 = 0 + 0 + C_2$$

so, $C_2 = x_0$. Substituting back into the equation for $x(t)$, we finally have

$$x(t) = x_0 + v_0t + \frac{1}{2}at^2$$

which is the equation for the final position with constant acceleration in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/).

**Example.** *Motion of a Motorboat.* A motorboat is traveling at a constant velocity of 5.0 m/s when it starts to accelerate opposite to the motion to arrive at the dock. Its acceleration is $a(t) = -\frac{1}{4}t\ \text{m/s}^3$. (a) What is the velocity function of the motorboat? (b) At what time does the velocity reach zero? (c) What is the position function of the motorboat? (d) What is the displacement of the motorboat from the time it begins to accelerate opposite to the motion to when the velocity is zero? (e) Graph the velocity and position functions.

**Strategy.** (a) To get the velocity function we must integrate and use initial conditions to find the constant of integration. (b) We set the velocity function equal to zero and solve for $t$. (c) Similarly, we must integrate to find the position function and use initial conditions to find the constant of integration. (d) Since the initial position is taken to be zero, we only have to evaluate the position function at the time when the velocity is zero.

**Solution.** We take $t = 0$ to be the time when the boat starts to accelerate opposite to the motion.

(a) From the functional form of the acceleration we can solve the boxed equation for the velocity to get $v(t)$:

$$\begin{aligned} v(t) &= \int a(t)\,dt + C_1 = \int -\frac{1}{4}t\ \text{m/s}^3\,dt + C_1 \\[6pt] &= -\frac{1}{8}\ \text{m/s}^3\ t^2 + C_1 \end{aligned}$$

At $t = 0$ we have $v(0) = 5.0\ \text{m/s} = 0 + C_1$, so $C_1$ = 5.0 m/s or $v(t) = 5.0\ \text{m/s} - \frac{1}{8}\ \text{m/s}^3\ t^2$.

(b) $v(t) = 0 = 5.0\ \text{m/s} - \frac{1}{8}t^2\ \text{m/s}^3 \Rightarrow t = 6.3\ \text{s}$

(c) Solve the boxed equation for the position:

$$\begin{aligned} x(t) &= \int v(t)\,dt + C_2 = \int \left(5.0 - \frac{1}{8}t^2\right)dt + C_2 \\[6pt] &= 5.0t\ \text{m/s} - \frac{1}{24}t^3\ \text{m/s}^3 + C_2 \end{aligned}$$

At $t = 0$, we set $x(0) = 0 = x_0$, since we are only interested in the displacement from when the boat starts to accelerate opposite to the motion. We have

$$x(0) = 0 = C_2$$

Therefore, the equation for the position is

$$x(t) = 5.0t\ \text{m/s} - \frac{1}{24}t^3\ \text{m/s}^3$$

(d) Since the initial position is taken to be zero, we only have to evaluate the position function at the time when the velocity is zero. This occurs at $t$ = 6.3 s. Therefore, the displacement is

$$\begin{aligned} x(6.3) &= 5.0\ \text{m/s}\ (6.3\ \text{s}) \\ &\quad - \frac{1}{24}\ \text{m/s}^3\ (6.3\ \text{s})^3 \\[6pt] &= 21.1\ \text{m} \end{aligned}$$

*Source note:* in this last equation the source leaves the letters $t$ and $t^3$ standing beside the values put in for them, and it prints the exponent in the unit of the second term as a letter. Here the values stand alone and the unit is m/s³; the result is the same.

{{< mediafigure
  src="physics-1/CNX_UPhysics_03_06_Ex1"
  kind="diagram"
  eager="true"
  alt="Two graphs side by side, each with time in seconds from 0 to 10 on the horizontal axis. Graph (a), titled Velocity of the Motorboat vs. Time, plots v(t) in meters per second. A curve labeled v(t) = 5.0 − ⅛t² starts at 5 on the vertical axis, falls more and more steeply, and ends where it meets the time axis a little after 6. Graph (b), titled Position vs. Time, plots x(t) in meters. A curve labeled x(t) = 5.0t − (1/24)t³ rises from 0, levels off at a peak a little above 21, and falls to about 9 at 10 seconds. A dashed vertical line joins the peak to the time axis."
  longdesc="Graph (a), on the left, is titled Velocity of the Motorboat vs. Time. Its horizontal axis is Time in seconds and its vertical axis is v(t) in meters per second; both are marked at every whole number from 0 to 10. The curve, labeled v(t) = 5.0 − ⅛t², starts level at 5 on the vertical axis, passes through 4.5 at 2 seconds and 3 at 4 seconds, and ends on the time axis a little after 6 seconds; nothing is drawn below the axis. Graph (b), on the right, is titled Position vs. Time. Its horizontal axis is Time in seconds, marked at every whole number from 0 to 10, and its vertical axis is x(t) in meters, labeled every 5 from 0 to 25. The curve, labeled x(t) = 5.0t − (1/24)t³, starts at 0, passes through 10 at 2 seconds, reaches its peak a little above 21 meters a little after 6 seconds, and then falls to about 9 meters at 10 seconds. A dashed vertical line drops from the peak to the time axis."
>}}
(a) Velocity of the motorboat as a function of time. The motorboat decreases its velocity to zero in 6.3 s. At times greater than this, velocity becomes negative—meaning, the boat is reversing direction. (b) Position of the motorboat as a function of time. At $t$ = 6.3 s, the velocity is zero and the boat has stopped. At times greater than this, the velocity becomes negative—meaning, if the boat continues to move with the same acceleration, it reverses direction and heads back toward where it originated.
{{< /mediafigure >}}

*Source note:* the caption of the graphs above says that the boat “continues to move with the same acceleration”; what stays the same is the acceleration function, $a(t) = -\frac{1}{4}t\ \text{m/s}^3$, while the acceleration itself changes with time. The negative velocity that the caption and the paragraph below describe is not drawn: graph (a) ends where the velocity reaches zero, and only graph (b) goes on past that time.

**Significance.** The acceleration function is linear in time so the integration involves simple polynomials. In the graphs above, we see that if we extend the solution beyond the point when the velocity is zero, the velocity becomes negative and the boat reverses direction. This tells us that solutions can give us information outside our immediate interest and we should be careful when interpreting them.

{{< fillin
  question="A particle starts from rest and has an acceleration function $a(t) = \left(5 - \left(10\ \frac{1}{\text{s}}\right)t\right)\ \frac{\text{m}}{\text{s}^2}$. What is the velocity function? Enter the velocity $v(t)$ in m/s, as an expression in $t$."
  answer="5t-5t^{2}"
  answerDisplay="$(5t - 5t^2)\ \text{m/s}$"
  hint="Use the boxed equation for the velocity function, and fix its constant from the way the particle starts."
>}}

{{< fillin
  question="A particle starts from rest and has an acceleration function $a(t) = \left(5 - \left(10\ \frac{1}{\text{s}}\right)t\right)\ \frac{\text{m}}{\text{s}^2}$. What is the position function? Take the particle’s initial position as zero. Enter the position $x(t)$ in meters, as an expression in $t$, with exact coefficients."
  answer="\frac{5}{2}t^{2}-\frac{5}{3}t^{3}"
  answerDisplay="$\left(\frac{5}{2}t^2 - \frac{5}{3}t^3\right)\ \text{m}$"
  hint="Use the boxed equation for the position function, and find its constant from the condition the question gives at $t = 0$."
>}}

{{< fillin
  question="A particle starts from rest and has an acceleration function $a(t) = \left(5 - \left(10\ \frac{1}{\text{s}}\right)t\right)\ \frac{\text{m}}{\text{s}^2}$. When is the velocity zero? The velocity is zero at $t = 0$, when the particle starts from rest. Enter the other time at which the velocity is zero, in seconds."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1\ \text{s}$"
  hint="Find the velocity function first, then use the condition that the motorboat example uses to find when the boat stops."
>}}

## Summary

- Integral calculus gives us a more complete formulation of kinematics.
- If acceleration $a(t)$ is known, we can use integral calculus to derive expressions for velocity $v(t)$ and position $x(t)$.
- If acceleration is constant, the integral equations reduce to the equations for the final velocity and the final position in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/), for motion with constant acceleration.

## Practice

### Derive the kinematic equations for constant acceleration using integral calculus

{{< textin
  question="Complete the sentence from the Kinematic Equations from Integral Calculus subsection, on the equation for the velocity function: “*C*₁ is a constant of ________.”"
  answer="integration"
  hint="Reread the opening of the subsection, before it turns to a constant acceleration."
>}}

{{< multiplechoice
  question="In the derivation of $x(t) = x_0 + v_0t + \frac{1}{2}at^2$ for a constant acceleration, which quantity does the constant $C_2$ equal?"
  answer="$x_0$"
  hint="Work through the derivation in the Kinematic Equations from Integral Calculus subsection, and see how each of its two constants is found."
>}}
$a$
$v_0$
$x_0$
{{< /multiplechoice >}}

### Use the integral formulation of the kinematic equations in analyzing motion

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the acceleration of the particle as a function of time? Enter the acceleration between $t = 0$ and $t$ = 5.0 s in m/s²."
  answer="3.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.2\ \text{m/s}^2$"
  hint="Pick out the velocity function that holds on the interval the question names, and recall from Section 3.3 Average and Instantaneous Acceleration how the acceleration function is found from it."
>}}

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the acceleration of the particle as a function of time? Enter the acceleration between $t$ = 5.0 s and $t$ = 11.0 s in m/s²."
  answer="-1.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-1.5\ \text{m/s}^2$"
  hint="Pick out the velocity function that holds on the interval the question names, and recall from Section 3.3 Average and Instantaneous Acceleration how the acceleration function is found from it."
>}}

*Source note:* the answer graded here is not the one the source prints for the acceleration between 5.0 s and 11.0 s; the source’s value does not follow from the stem’s data.

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the acceleration of the particle as a function of time? Enter the acceleration after $t$ = 11.0 s in m/s²."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{m/s}^2$"
  hint="Pick out the velocity function that holds on the interval the question names, and recall from Section 3.3 Average and Instantaneous Acceleration how the acceleration function is found from it."
>}}

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the position of the particle at $t$ = 2.0 s, $t$ = 7.0 s, and $t$ = 12.0 s? Enter the position at $t$ = 2.0 s in meters."
  answer="6.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.4\ \text{m}$"
  hint="Use the boxed equation for the position function on each interval the particle has moved through, and find the constant on each one from what is known at its first instant."
>}}

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the position of the particle at $t$ = 2.0 s, $t$ = 7.0 s, and $t$ = 12.0 s? Enter the position at $t$ = 7.0 s in meters."
  answer="69"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$69\ \text{m}$"
  hint="Use the boxed equation for the position function on each interval the particle has moved through, and find the constant on each one from what is known at its first instant."
>}}

{{< fillin
  question="A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the position of the particle at $t$ = 2.0 s, $t$ = 7.0 s, and $t$ = 12.0 s? Enter the position at $t$ = 12.0 s in meters."
  answer="116"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$116\ \text{m}$"
  hint="Use the boxed equation for the position function on each interval the particle has moved through, and find the constant on each one from what is known at its first instant."
>}}

### Find the functional form of velocity versus time given the acceleration function

{{< multiplechoice
  question="Between $t = 0$ and $t = t_0$, a rocket moves straight upward with an acceleration given by $a(t) = A - Bt^{1/2}$, where $A$ and $B$ are constants. If $x$ is in meters and $t$ is in seconds, what are the units of $A$ and $B$? What is the unit of $A$?"
  answer="$\text{m/s}^{2}$"
  hint="Use the rule on the dimensions of the terms of an expression in Section 1.4 Dimensional Analysis."
>}}
$\text{m/s}^{2}$
$\text{m/s}^{5/2}$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Between $t = 0$ and $t = t_0$, a rocket moves straight upward with an acceleration given by $a(t) = A - Bt^{1/2}$, where $A$ and $B$ are constants. If $x$ is in meters and $t$ is in seconds, what are the units of $A$ and $B$? What is the unit of $B$?"
  answer="$\text{m/s}^{5/2}$"
  hint="Use the rule on the dimensions of the terms of an expression in Section 1.4 Dimensional Analysis."
>}}
$\text{m/s}^{2}$
$\text{m/s}^{5/2}$
{{< /multiplechoice >}}

{{< fillin
  question="Between $t = 0$ and $t = t_0$, a rocket moves straight upward with an acceleration given by $a(t) = A - Bt^{1/2}$, where $A$ and $B$ are constants. If the rocket starts from rest, how does the velocity vary between $t = 0$ and $t = t_0$? Enter the velocity at time $t_0$ in m/s, in terms of $A$, $B$, and $t_0$, with exact coefficients."
  answer="At_0-\frac{2}{3}Bt_0^{\frac{3}{2}}"
  answerDisplay="$At_0 - \frac{2}{3}Bt_0^{3/2}$"
  hint="Use the boxed equation for the velocity function, and fix its constant from the way the rocket starts."
>}}

### Find the functional form of position versus time given the velocity function

{{< fillin
  question="Between $t = 0$ and $t = t_0$, a rocket moves straight upward with an acceleration given by $a(t) = A - Bt^{1/2}$, where $A$ and $B$ are constants. The rocket starts from rest. If its initial position is zero, what is the rocket’s position as a function of time during this same time interval? Enter the position at time $t_0$ in meters, in terms of $A$, $B$, and $t_0$, with exact coefficients."
  answer="\frac{1}{2}At_0^{2}-\frac{4}{15}Bt_0^{\frac{5}{2}}"
  answerDisplay="$\frac{1}{2}At_0^2 - \frac{4}{15}Bt_0^{5/2}$"
  hint="Find the velocity function first, then use the boxed equation for the position function, and find its constant from the condition the question gives at $t = 0$."
>}}

{{< textin
  question="Complete the sentence from the Kinematic Equations from Integral Calculus subsection, on the position and the velocity: “The time ________ of the position function is the velocity function.”"
  answer="derivative"
  accept="rate of change"
  hint="Reread the opening of the subsection, before it turns to a constant acceleration."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 3.6: Finding Velocity and Displacement from Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-6-finding-velocity-and-displacement-from-acceleration) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its two boxed equations kept in boxes; quantity symbols set as math in running text; three long equations broken into aligned rows to fit the column; cross-references to numbered equations and to the figure replaced by describing phrases, and each reference to another section of this book linked to that section’s page; the worked example set as prose, with its Strategy, Solution, and Significance; two leftover letters and a misprinted exponent corrected in the last equation of the example, with a Source note; the figure re-encoded as WebP, with alt text and an extended description written from the artwork; a Source note added after the figure on two points, its caption’s words on the acceleration and what its first graph draws; the Check Your Understanding question adapted as three fill-ins at its source position, without its label, one item per lettered part, its printed answers serving as the keys rather than appearing as text, with a sentence added that gives the particle’s initial position, which the source’s answer assumes, and one that names the first of the two times the source’s answer gives, so that the item asks for the other; the two end-of-section exercises the source keys, both Problems, adapted into the interactive Practice block as eight fill-ins and two multiple-choice items, one item per lettered part and per quantity asked, each keeping the exercise’s lead-in; the parts of the exercise on the rocket placed under two objectives, the condition that the rocket starts from rest repeated in its last part, and its velocity and position asked at the end of the time interval, as the source’s answers give them; a sentence added after each fill-in’s stem naming what to enter, and a question added to each of the two multiple-choice items on units naming the constant it asks about; the answer for the particle’s acceleration between 5.0 s and 11.0 s corrected, with a Source note; three items added where an objective had too few keyed exercises (two text-recall items, clozes on two sentences from the opening of the Kinematic Equations from Integral Calculus subsection, and a multiple-choice item on the last steps of its derivation); and the three end-of-section exercises the source prints no answer for (one Conceptual Question and two Problems) omitted.</small>
