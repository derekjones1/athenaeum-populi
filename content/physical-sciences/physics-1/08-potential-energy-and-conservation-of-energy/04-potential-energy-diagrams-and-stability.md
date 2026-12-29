---
title: Potential Energy Diagrams and Stability
description: >-
  Reading a graph of potential energy as a function of position — allowed
  regions, turning points, equilibrium points and their stability, and the
  position of a mass-spring system as a function of time — adapted from
  OpenStax University Physics Volume 1, Section 8.4.
source_section: "8.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Create and interpret graphs of potential energy
- Explain the connection between stability and potential energy
{{< /callout >}}

Often, you can get a good deal of useful information about the dynamical behavior of a mechanical system just by interpreting a graph of its potential energy as a function of position, called a **potential energy diagram**. This is most easily accomplished for a one-dimensional system, whose potential energy can be plotted in one two-dimensional graph—for example, $U(x)$ versus $x$—on a piece of paper or a computer program. For systems whose motion is in more than one dimension, the motion needs to be studied in three-dimensional space. We will simplify our procedure for one-dimensional motion only.

First, let’s look at an object, freely falling vertically, near the surface of Earth, in the absence of air resistance. The mechanical energy of the object is conserved, $E = K + U$, and the potential energy, with respect to zero at ground level, is $U(y) = mgy$, which is a straight line through the origin with slope $mg$. In the graph shown in the figure below, the $x$-axis is the height above the ground $y$ and the $y$-axis is the object’s energy.

{{< mediafigure src="physics-1/CNX_UPhysics_08_04_PEgrav" kind="diagram" alt="A graph of energy, in joules, against height above ground, in meters. A straight red line labeled U(y) = mgy rises from the origin, which is marked y₀ = 0. A horizontal line labeled E = K + U = constant runs from the energy axis to a dot on the red line; a dashed vertical line drops from the dot to the mark y sub max on the height axis. Another dashed vertical line stands at the mark y sub A. Beside it, a brace labeled U sub A spans from the height axis up to the red line, and a brace labeled K sub A spans from the red line up to the horizontal line." eager="true" >}}
The potential energy graph for an object in vertical free fall, with various quantities indicated.
{{< /mediafigure >}}

The line at energy $E$ represents the constant mechanical energy of the object, whereas the kinetic and potential energies, $K_A$ and $U_A$, are indicated at a particular height $y_A$. You can see how the total energy is divided between kinetic and potential energy as the object’s height changes. Since kinetic energy can never be negative, there is a maximum potential energy and a maximum height, which an object with the given total energy cannot exceed:

$$\begin{aligned} K = E - U &\ge 0 \\ U &\le E \end{aligned}$$

If we use the gravitational potential energy reference point of zero at $y_0$, we can rewrite the gravitational potential energy $U$ as $mgy$. Solving for $y$ results in

$$y \le E/mg = y_\text{max}$$

We note in this expression that the quantity of the total energy divided by the weight ($mg$) is located at the maximum height of the particle, or $y_\text{max}$. At the maximum height, the kinetic energy and the speed are zero, so if the object were initially traveling upward, its velocity would go through zero there, and $y_\text{max}$ would be a turning point in the motion. At ground level, $y_0 = 0$, the potential energy is zero, and the kinetic energy and the speed are maximum:

$$\begin{aligned} U_0 &= 0 = E - K_0 \\[6pt] E &= K_0 = \frac{1}{2}mv_0^2 \\[6pt] v_0 &= \pm\sqrt{2E/m} \end{aligned}$$

The maximum speed $v_0$ gives the initial velocity $+v_0$ necessary to reach $y_\text{max}$, the maximum height, and $-v_0$ represents the final velocity, after falling from $y_\text{max}$. You can read all this information, and more, from the potential energy diagram we have shown.

*Source note:* the source writes the maximum speed above as $\pm v_0$. A speed is not negative: here $v_0$ is the speed, and the two signs in the last of the equations above belong to the velocities, $+v_0$ upward at the start and $-v_0$ downward at the end.

Consider a mass-spring system on a frictionless, stationary, horizontal surface, so that gravity and the normal contact force do no work and can be ignored (shown in the figure below). This is like a one-dimensional system, whose mechanical energy $E$ is a constant and whose potential energy, with respect to zero energy at zero displacement from the spring’s unstretched length, $x = 0$, is $U(x) = \frac{1}{2}kx^2$.

{{< mediafigure src="physics-1/CNX_UPhysics_08_04_PEspring" kind="diagram" alt="Two panels. (a) An orange glider on a horizontal air track, with a spring attached to each of its two ends. (b) A graph of energy, in joules, against displacement from unstretched length, in meters. A red parabola labeled U(x) = ½kx² opens upward from a dot at the origin, labeled equilibrium point. A horizontal line labeled E = K + U = constant joins two dots on the parabola, each labeled turning point, above the marks −X sub max and +X sub max." longdesc="Panel (a), left: a drawing of a gray air track with the label Air track. An orange glider, labeled Glider, sits across the top of the track. A coiled spring runs from the glider’s left end to the left edge of the drawing, and another, labeled Spring, runs from its right end to the right edge. Panel (b), right: a graph. The vertical axis is Energy (J) and the horizontal axis is Displacement from unstretched length (m). The horizontal axis has three marks: −X sub max on the left, X sub O = 0 at the vertical axis, and +X sub max on the right. A red curve labeled U(x) = ½kx² is a parabola that opens upward, with its lowest point at a dot at the origin; an arrow from the words Equilibrium point points to this dot. A horizontal line labeled E = K + U = constant runs from a dot on the left arm of the parabola to a dot on the right arm; an arrow from the words Turning point points to each dot, and a dashed vertical line drops from each to the marks −X sub max and +X sub max. Between the left turning point and the origin, one more dashed vertical line runs from the horizontal axis up to the horizontal line. Beside it, a brace labeled U spans from the axis up to the curve, and a brace labeled K spans from the curve up to the horizontal line. A short dashed straight line, labeled Slope, touches the curve on the same side and falls from left to right." >}}
(a) A glider between springs on an air track is an example of a horizontal mass-spring system. (b) The potential energy diagram for this system, with various quantities indicated.
{{< /mediafigure >}}

You can read off the same type of information from the potential energy diagram in this case, as in the case for the body in vertical free fall, but since the spring potential energy describes a variable force, you can learn more from this graph. As for the object in vertical free fall, you can deduce the physically allowable range of motion and the maximum values of distance and speed, from the limits on the kinetic energy, $0 \le K \le E$. Therefore, $K = 0$ and $U = E$ at a **turning point**, of which there are two for the elastic spring potential energy,

$$x_\text{max} = \pm\sqrt{2E/k}$$

The glider’s motion is confined to the region between the turning points, $-x_\text{max} \le x \le x_\text{max}$. This is true for any (positive) value of $E$ because the potential energy is unbounded with respect to $x$. For this reason, as well as the shape of the potential energy curve, $U(x)$ is called an infinite potential well. At the bottom of the potential well, $x = 0$, $U = 0$ and the kinetic energy is a maximum, $K = E$, so $v_\text{max} = \pm\sqrt{2E/m}$.

*Source note:* the source writes the maximum speed with both signs, as it did for the object in free fall. The speed at the bottom of the well is $\sqrt{2E/m}$; the two signs are those of the glider’s velocity there, positive when it moves toward larger $x$ and negative when it moves toward smaller $x$.

However, from the slope of this potential energy curve, you can also deduce information about the force on the glider and its acceleration. We saw earlier ([Section 8.2 Conservative and Non-Conservative Forces](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces/)) that the negative of the slope of the potential energy is the spring force, which in this case is also the net force, and thus is proportional to the acceleration. When $x = 0$, the slope, the force, and the acceleration are all zero, so this is an **equilibrium point**. The negative of the slope, on either side of the equilibrium point, gives a force pointing back to the equilibrium point, $F = -kx$, so the equilibrium is termed stable and the force is called a restoring force. This implies that $U(x)$ has a relative minimum there. If the force on either side of an equilibrium point has a direction that is the same as the direction of position change, pointing away from the equilibrium point, the equilibrium is termed unstable, and this implies that $U(x)$ has a relative maximum there.

*Source note:* the source prints $F = \pm kx$ for the force in the paragraph above. The slope of $U(x)$ is $kx$, so the force is $-kx$ on both sides of the equilibrium point: it is negative where $x$ is positive, and positive where $x$ is negative.

**Example.** *Quartic and Quadratic Potential Energy Diagram.* The potential energy for a particle undergoing one-dimensional motion along the $x$-axis is $U(x) = 2(x^4 - x^2)$, where $U$ is in joules and $x$ is in meters. The particle is not subject to any non-conservative forces and its mechanical energy is constant at $E$ = −0.25 J. (a) Is the motion of the particle confined to any regions on the $x$-axis, and if so, what are they? (b) Are there any equilibrium points, and if so, where are they and are they stable or unstable?

**Strategy.** First, we need to graph the potential energy as a function of $x$. The function is zero at the origin, becomes negative as $x$ increases in the positive or negative directions ($x^2$ is larger than $x^4$ for $|x|$ < 1), and then becomes positive at sufficiently large $|x|$. Your graph should look like a double potential well, with the zeros determined by solving the equation $U(x) = 0$, and the extremes determined by examining the first and second derivatives of $U(x)$, as shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_08_04_PE2blWell" kind="diagram" alt="A graph on a grid of the potential energy U, in joules, against x, in meters. A red curve labeled U(x) = 2(x⁴ − x²) has the shape of a rounded letter W: it falls from the upper left through a dot at x = −1, reaches a low point, rises to a dot at the origin, falls to a second low point at the same level, and climbs through a dot at x = 1. A horizontal line at the level −0.25 = E crosses the curve at four dots. Dashed vertical lines join these dots and the two low points to the x-axis, where they are labeled, from left to right, −R, −Q, −P, P, Q, and R." longdesc="The horizontal axis, x (m), is labeled at −1, −0.5, 0, 0.5, and 1, with grid lines every 0.1. The vertical axis, U (J), is labeled from −0.5 to 0.5 in steps of 0.1, with grid lines every 0.05. The curve crosses the x-axis at dots at x = −1 and x = 1 and touches it from below at a dot at the origin. Its two low points are dots at the level −0.5, one under the label −Q, near x = −0.7, and one under the label Q, near x = 0.7. The horizontal line at the level −0.25, labeled −0.25 = E beside a dot on the vertical axis, meets the curve at four dots, under the labels −R (near x = −0.92), −P (near x = −0.38), P (near x = 0.38), and R (near x = 0.92). The line is solid from −R to −P and from P to R, where the curve lies below it, and dashed elsewhere." >}}
The potential energy graph for a one-dimensional, quartic and quadratic potential energy, with various quantities indicated.
{{< /mediafigure >}}

*Source note:* in the paragraph above the figure, the source compares $x^2$ with $x^4$ “for $x$ < 1,” which takes in numbers below −1, where $x^4$ is the larger. The comparison holds between −1 and 1, except at 0, where the two are equal.

You can find the values of (a) the allowed regions along the $x$-axis, for the given value of the mechanical energy, from the condition that the kinetic energy can’t be negative, and (b) the equilibrium points and their stability from the properties of the force (stable for a relative minimum and unstable for a relative maximum of potential energy).

You can just eyeball the graph to reach qualitative answers to the questions in this example. That, after all, is the value of potential energy diagrams. You can see that there are two allowed regions for the motion ($E > U$) and three equilibrium points (slope $dU/dx = 0$), of which the central one is unstable ($d^2U/dx^2 < 0$), and the other two are stable ($d^2U/dx^2 > 0$).

**Solution.** (a) To find the allowed regions for $x$, we use the condition

$$K = E - U = -\frac{1}{4} - 2(x^4 - x^2) \ge 0$$

If we complete the square in $x^2$, this condition simplifies to $2\left(x^2 - \frac{1}{2}\right)^2 \le \frac{1}{4}$, which we can solve to obtain

$$\frac{1}{2} - \sqrt{\frac{1}{8}} \le x^2 \le \frac{1}{2} + \sqrt{\frac{1}{8}}$$

This represents two allowed regions, $x_P \le x \le x_R$ and $-x_R \le x \le -x_P$, where $x_P$ = 0.38 and $x_R$ = 0.92 (in meters).

(b) To find the equilibrium points, we solve the equation

$$dU/dx = 8x^3 - 4x = 0$$

and find $x = 0$ and $x = \pm x_Q$, where $x_Q = 1/\sqrt{2} = 0.707$ (meters). The second derivative

$$d^2U/dx^2 = 24x^2 - 4$$

is negative at $x = 0$, so that position is a relative maximum and the equilibrium there is unstable. The second derivative is positive at $x = \pm x_Q$, so these positions are relative minima and represent stable equilibria.

**Significance.** The particle in this example can oscillate in the allowed region about either of the two stable equilibrium points we found, but it does not have enough energy to escape from whichever potential well it happens to initially be in. The conservation of mechanical energy and the relations between kinetic energy and speed, and potential energy and force, enable you to deduce much information about the qualitative behavior of the motion of a particle, as well as some quantitative information, from a graph of its potential energy.

{{< multiplechoice
  question="Repeat the example above when the particle’s mechanical energy is +0.25 J. (The potential energy in the example above is $U(x) = 2(x^4 - x^2)$.) Is the particle’s motion confined?"
  answer="yes"
  hint="Ask what must be true of the kinetic energy wherever the particle can be, and compare $U(x)$ with the mechanical energy."
>}}
yes
no
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Repeat the example above when the particle’s mechanical energy is +0.25 J. (The potential energy in the example above is $U(x) = 2(x^4 - x^2)$.) Enter the greatest distance from the origin that the particle reaches, in meters."
  answer="1.1"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.1\ \text{m}$"
  hint="Use the condition that holds at a turning point, and complete the square in $x^2$ as the example does."
>}}
{{< /followup >}}

{{< selfcheck question="Repeat the example above when the particle’s mechanical energy is +0.25 J. (The potential energy in the example above is $U(x) = 2(x^4 - x^2)$.) Are there any equilibrium points, and if so, where are they and are they stable or unstable?" hint="Ask which properties of the function $U(x)$ locate an equilibrium point and decide its kind." >}}
Same equilibrium points and types as in the example above: the particle has an unstable equilibrium at $x = 0$, and it has stable equilibria at $x$ = −0.707 m and $x$ = +0.707 m. These points follow from the slope of $U(x)$ and do not depend on the mechanical energy.
===CHECKS===
the particle has an unstable equilibrium at x = 0
it has stable equilibria at x = −0.707 m and x = +0.707 m
{{< /selfcheck >}}

Before ending this section, let’s practice applying the method based on the potential energy of a particle to find its position as a function of time, for the one-dimensional, mass-spring system considered earlier in this section.

**Example.** *Sinusoidal Oscillations.* Find $x(t)$ for a particle moving with a constant mechanical energy $E > 0$ and a potential energy $U(x) = \frac{1}{2}kx^2$, when the particle starts from rest at time $t = 0$.

**Strategy.** We follow the same steps as we did in the example “Constant Acceleration” in [Section 8.3 Conservation of Energy](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/03-conservation-of-energy/). Substitute the potential energy $U$ into that section’s equation for the time $t$ and factor out the constants, like $m$ or $k$. Integrate the function and solve the resulting expression for position, which is now a function of time.

**Solution.** Substitute the potential energy in the equation for the time and integrate using an integral solver found on a web search:

$$\begin{aligned} t &= \int_{x_0}^{x} \frac{dx}{\sqrt{(k/m)\left[(2E/k) - x^2\right]}} \\[6pt] &= \sqrt{\frac{m}{k}}\left[\sin^{-1}\left(\frac{x}{\sqrt{2E/k}}\right)\right. \\[6pt] &\qquad \left. {} - \sin^{-1}\left(\frac{x_0}{\sqrt{2E/k}}\right)\right] \end{aligned}$$

From the initial conditions at $t = 0$, the initial kinetic energy is zero and the initial potential energy is $\frac{1}{2}kx_0^2 = E$, from which you can see that $x_0/\sqrt{(2E/k)} = \pm 1$ and $\sin^{-1}(\pm 1) = \pm 90^\circ$. Now you can solve for $x$:

$$\begin{aligned} x(t) &= \sqrt{(2E/k)}\,\sin\left[\left(\sqrt{k/m}\right)t \pm 90^\circ\right] \\ &= \pm\sqrt{(2E/k)}\,\cos\left[\left(\sqrt{k/m}\right)t\right] \end{aligned}$$

*Source note:* the positive square root in the integral above is for motion toward larger $x$; a particle that starts from rest at the positive end moves toward smaller $x$, and the root is then negative. The result holds in both cases, because the cosine is an even function. In the sine, $\left(\sqrt{k/m}\right)t$ is in radians, so the angle added to it is $\pm\pi/2$ in the same unit.

**Significance.** This mass-spring system is an example of a harmonic oscillator. Here, we anticipate that a harmonic oscillator executes sinusoidal oscillations with a maximum displacement of $\sqrt{(2E/k)}$ (called the amplitude) and a rate of oscillation of $(1/2\pi)\sqrt{k/m}$ (called the frequency). Further discussions about oscillations can be found in Chapter 15, Oscillations.

*Source note:* the source says that it called this mass-spring system a harmonic oscillator “a few paragraphs earlier”; no earlier passage of this chapter does.

{{< fillin
  question="Find $x(t)$ for the mass-spring system in the example above if the particle starts from $x_0 = 0$ at $t = 0$. Take the particle to move in the positive direction at $t = 0$. Enter the position $x(t)$ as an expression in $t$, $E$, $k$, and $m$."
  answer="\sqrt{\frac{2E}{k}}\sin\left(\sqrt{\frac{k}{m}}t\right)"
  accept="\frac{\sqrt{2Ek}}{k}\sin\left(\sqrt{\frac{k}{m}}t\right);;\sqrt{\frac{2E}{k}}\sin\left(\frac{\sqrt{km}}{m}t\right);;\frac{\sqrt{2Ek}}{k}\sin\left(\frac{\sqrt{km}}{m}t\right)"
  answerDisplay="$\sqrt{2E/k}\,\sin\left(\sqrt{k/m}\,t\right)$"
  hint="Put this starting position into the example’s expression for the time, then solve for $x$."
>}}

{{< fillin
  question="Find $x(t)$ for the mass-spring system in the example above if the particle starts from $x_0 = 0$ at $t = 0$. What is the particle’s initial velocity? Take the particle to move in the positive direction at $t = 0$. Enter the initial velocity in terms of $E$ and $m$."
  answer="\sqrt{\frac{2E}{m}}"
  accept="\frac{\sqrt{2Em}}{m}"
  answerDisplay="$\sqrt{2E/m}$"
  hint="Ask how the mechanical energy is divided between kinetic and potential energy at the starting position."
>}}

## Summary

- Interpreting a one-dimensional potential energy diagram allows you to obtain qualitative, and some quantitative, information about the motion of a particle.
- At a turning point, the potential energy equals the mechanical energy and the kinetic energy is zero, indicating that the direction of the velocity reverses there.
- The negative of the slope of the potential energy curve, for a particle, equals the one-dimensional component of the conservative force on the particle. At an equilibrium point, the slope is zero and is a stable (unstable) equilibrium for a potential energy minimum (maximum).

## Key terms

- **equilibrium point** — position where the assumed conservative, net force on a particle, given by the slope of its potential energy curve, is zero.
- **potential energy diagram** — graph of a particle’s potential energy as a function of position.
- **turning point** — position where the velocity of a particle, in one-dimensional motion, changes sign.

## Practice

### Create and interpret graphs of potential energy

{{< fillin
  question="A mysterious constant force of 10 N acts horizontally on everything. The direction of the force is found to be always pointed toward a wall in a big hall. Find the potential energy of a particle due to this force when it is at a distance $x$ from the wall, assuming the potential energy at the wall to be zero. Enter the potential energy $U(x)$ in joules, as an expression in $x$, with $x$ in meters."
  answer="10x"
  answerDisplay="$10x\ \text{J}$"
  hint="Use the relation between a conservative force and the slope of its potential energy function, with the $x$-axis pointing away from the wall."
>}}

{{< fillin
  question="A particle of mass 4.0 kg is constrained to move along the $x$-axis under a single force $F(x) = -cx^3$, where $c$ = 8.0 N/m³. The particle’s speed at $A$, where $x_A$ = 1.0 m, is 6.0 m/s. What is its speed at $B$, where $x_B$ = −2.0 m? Enter the speed in m/s."
  answer="4.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.6\ \text{m/s}$"
  hint="Find the potential energy function that belongs to this force, then use the conservation of mechanical energy between $A$ and $B$."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph of the force F(x), in newtons, against the position x, in meters. The force is −5.0 N from x = 0 to x = 3.0 m, rises along a straight line that crosses the x-axis at x = 4.0 m, reaches 5.0 N at x = 5.0 m, and stays at 5.0 N to x = 8.0 m. Dashed lines continue the level of −5.0 N to the left of x = 0 and the level of 5.0 N from x = 8.0 m to x = 10.0 m.","xMin":-4.6,"xMax":10.9,"yMin":-12,"yMax":12,"xUnit":28,"yUnit":9,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","polylines":[{"through":[[0,-5],[3,-5],[5,5],[8,5]]},{"through":[[8.18,5],[10,5]],"dashed":true},{"through":[[-4.4,-5],[-1.7,-5]],"dashed":true}],"xMarks":[{"at":1},{"at":2,"label":"2.0"},{"at":3},{"at":4},{"at":5},{"at":6,"label":"6.0"},{"at":7},{"at":8,"label":"8.0"},{"at":9},{"at":10,"label":"10.0"}],"yMarks":[{"at":-10,"label":"−10.0"},{"at":-5,"label":"−5.0"},{"at":5,"label":"5.0"},{"at":10,"label":"10.0"}],"texts":[{"at":[3.98,-2],"text":"4.0","fontSize":11},{"at":[9.7,1],"text":"\\mathit{x} (m)"},{"at":[0.35,12.2],"text":"\\mathit{F}(\\mathit{x}) (N)"}]}
{{< /apfigure >}}

{{< fillin
  question="A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above. The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. Find the particle’s speed at $x$ = 2.0 m, 4.0 m, and 10.0 m. (The dashed lines show that the force stays constant beyond the part drawn.) Enter the speed at $x$ = 2.0 m, in m/s."
  answer="5.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.6\ \text{m/s}$"
  hint="The work done by a force is the signed area between its graph and the $x$-axis; the work-energy theorem of Section 7.3 Work-Energy Theorem relates that work to the particle’s kinetic energy, which is never negative."
>}}

{{< fillin
  question="A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above. The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. Find the particle’s speed at $x$ = 2.0 m, 4.0 m, and 10.0 m. (The dashed lines show that the force stays constant beyond the part drawn.) Enter the speed at $x$ = 4.0 m, in m/s."
  answer="5.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.2\ \text{m/s}$"
  hint="The work done by a force is the signed area between its graph and the $x$-axis; the work-energy theorem of Section 7.3 Work-Energy Theorem relates that work to the particle’s kinetic energy, which is never negative."
>}}

{{< fillin
  question="A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above. The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. Find the particle’s speed at $x$ = 2.0 m, 4.0 m, and 10.0 m. (The dashed lines show that the force stays constant beyond the part drawn.) Enter the speed at $x$ = 10.0 m, in m/s."
  answer="6.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.4\ \text{m/s}$"
  hint="The work done by a force is the signed area between its graph and the $x$-axis; the work-energy theorem of Section 7.3 Work-Energy Theorem relates that work to the particle’s kinetic energy, which is never negative."
>}}

{{< multiplechoice
  question="A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above. (The dashed lines show that the force stays constant beyond the part drawn.) The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. Does the particle turn around at some point and head back toward the origin?"
  answer="no"
  hint="The work done by a force is the signed area between its graph and the $x$-axis; the work-energy theorem of Section 7.3 Work-Energy Theorem relates that work to the particle’s kinetic energy, which is never negative."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above. (The dashed lines show that the force stays constant beyond the part drawn.) Does the particle turn around at some point and head back toward the origin if $v$ = 2.0 m/s at $x = 0$?"
  answer="yes"
  hint="The work done by a force is the signed area between its graph and the $x$-axis; the work-energy theorem of Section 7.3 Work-Energy Theorem relates that work to the particle’s kinetic energy, which is never negative."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Sketch a graph of the potential energy function $U(x) = kx^2/2 + Ae^{-\alpha x^2}$, where $k$, $A$, and $\alpha$ are constants." hint="Sketch each of the two terms on its own first, then ask which of them matters near the origin and which matters far from it." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_08_04_P7_img" kind="diagram" alt="A graph on a grid, its axes numbered but not named: the horizontal axis from −25 to 25 in steps of 5, the vertical axis from 0.5 to 4.5 in steps of 0.5. A blue curve, the same on both sides of the vertical axis, starts at height 4 at −20, falls through height 1 at −10, and meets the horizontal axis near −2. It rises steeply to a narrow peak of height 1 at 0, falls back to the horizontal axis near 2, and then climbs through height 1 at 10 to height 4 at 20." >}}
{{< /mediafigure >}}

The graph is drawn for one choice of the constants, where $k$ = 0.02, $A$ = 1, $\alpha$ = 1. Far from the origin the graph follows a parabola that opens upward. The graph has a peak of height $A$ at the origin where $2\alpha A$ is greater than $k$, the case sketched here, and in that case there is a minimum on each side of the peak. Where $2\alpha A$ is not greater than $k$, the graph has one minimum, at the origin, and no peak.
===CHECKS===
far from the origin the graph follows a parabola that opens upward
the graph has a peak of height A at the origin where 2αA is greater than k
in that case there is a minimum on each side of the peak
{{< /selfcheck >}}

{{< fillin
  question="Consider the potential energy function $U(x) = kx^2/2 + Ae^{-\alpha x^2}$, where $k$, $A$, and $\alpha$ are constants. What is the force corresponding to this potential energy? Enter the force $F(x)$ in terms of $k$, $A$, $\alpha$, and $x$."
  answer="-kx+2A\alpha xe^{-\alpha x^{2}}"
  answerDisplay="$-kx + 2A\alpha xe^{-\alpha x^2}$"
  hint="Use the relation between a conservative force and the slope of its potential energy function."
>}}

{{< selfcheck question="Consider the potential energy function $U(x) = kx^2/2 + Ae^{-\alpha x^2}$, where $k$, $A$, and $\alpha$ are constants. Suppose a particle of mass $m$ moving with this potential energy has a velocity $v_a$ when its position is $x = a$. Show that the particle does not pass through the origin unless $\displaystyle A \le \frac{mv_a^2 + ka^2}{2(1 - e^{-\alpha a^2})}$." hint="Write the mechanical energy at each of the two positions, and recall which kind of energy cannot be negative." >}}
The potential energy at $x = 0$ must be less than the kinetic plus potential energy at $x = a$ or $A \le \frac{1}{2}mv_a^2 + \frac{1}{2}ka^2 + Ae^{-\alpha a^2}$. Solving this for $A$ matches results in the problem: moving the exponential term to the left and factoring out $A$ gives $A(1 - e^{-\alpha a^2}) \le \frac{1}{2}mv_a^2 + \frac{1}{2}ka^2$, and the factor in parentheses is positive.

*Source note:* the source’s answer writes the velocity in its inequality without a subscript; it is the $v_a$ of the question.
===CHECKS===
the potential energy at x = 0 must be less than the kinetic plus potential energy at x = a
moving the exponential term to the left and factoring out A
the factor in parentheses is positive
{{< /selfcheck >}}

### Explain the connection between stability and potential energy

{{< multiplechoice
  question="The potential energy of a particle in one-dimensional motion has a relative maximum at an equilibrium point. Is the equilibrium there stable or unstable?"
  answer="unstable"
  hint="Ask which way the force on the particle points when the particle is a little to either side of the equilibrium point."
>}}
stable
unstable
{{< /multiplechoice >}}

{{< textin
  question="Complete the sentence from the body, on the slope of the glider’s potential energy curve: “The negative of the slope, on either side of the equilibrium point, gives a force pointing back to the equilibrium point, *F* = −*kx*, so the equilibrium is termed stable and the force is called a ________ force.”"
  answer="restoring"
  accept="restoring force"
  hint="Reread the discussion of the force on the glider, below the diagram for the mass-spring system."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 8.4: Potential Energy Diagrams and Stability](https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols and axis letters set as math in running text; two long displays of the second example broken into aligned rows to fit the column; numbered references to figures, examples, and an equation replaced by descriptions, the reference to Section 8.3 linked to that section’s page, Section 8.2 named and linked where the text says “We saw earlier,” and Chapter 15 named by its number; the two worked examples set as prose, each with its Strategy, Solution, and Significance, and the lettered parts of the first example’s solution run into its paragraphs; in the first example, the subscript of the inner limits of the allowed regions set as the capital P that the figure prints; in the second, the 1 the source leaves out after the plus-or-minus sign in an inverse sine supplied, and a zero set as a superscript replaced by the degree sign; five statements corrected, each with a Source note: the sign of the maximum speed of the object in free fall, the sign of the maximum speed of the glider, the expression for the force on the glider, the range of $x$ over which the first example’s Strategy compares two powers, and the sentence that opens the second example’s Significance; a Source note added on the square root and the angle in the second example’s Solution; three figures of the text and one in a model answer re-encoded as WebP, with alt text written from the artwork and extended descriptions added to two; the graph of the force in the exercise on the 4.0-kg particle redrawn from its printed values, since questions read values from it, with a tick mark at every meter, a label added at 10.0 m, the label at 4.0 m moved off the line, the axis names moved to the other side of their axes, arrowheads at both ends of each axis, no zero at the origin, and the line in black; the two Check Your Understanding questions adapted as five items (three fill-ins, one multiple-choice item, and one self-check) at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; the first of them asked as one item for each question the example puts, with the example’s potential energy function restated in parentheses, one further question held in a follow-up, which appears once the item before it is answered correctly, and the equilibrium points written out in the model answer, where the source’s answer refers to the example, with a sentence added there on what fixes them; a sentence added to both items on the mass-spring system, saying which way the particle moves at the start, which the source leaves open; the text on the glider and the display on the object in free fall print the expression that the item on the initial velocity asks for, which remains as the source asks it; the four end-of-section exercises the source keys (all Problems) adapted into the interactive Practice block as 10 items (six fill-ins, two multiple-choice items, and two self-checks), one item per lettered part and per quantity asked, each with the givens it needs; “appears below” replaced by “appears in the figure above” in the exercise on the 4.0-kg particle, and a sentence on what its graph’s dashed lines show added to each of its items; “Repeat part (d)” in the last part of that exercise written out as the question it repeats, and the velocity given for the other parts left out of it, since it gives its own; “Consider the potential energy function” written before the function in the second and third parts of the last exercise; a sentence added after each fill-in stem naming what to enter; an opening sentence on the choice of constants and a description, with the condition under which the shape drawn appears, added to the model answer that shows a graph; in the model answer of the last exercise’s third part, the steps of the algebra written out and the subscript of the velocity supplied, with a Source note on the subscript; capitals and periods added to model answers; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; two items added to the objective on stability, for which the source keys no end-of-section exercise, a multiple-choice item on the last sentence of the paragraph on the slope of the glider’s potential energy curve and a text-recall item, a cloze on an earlier sentence of the same paragraph; and the three end-of-section exercises the source prints no answer for omitted.</small>
