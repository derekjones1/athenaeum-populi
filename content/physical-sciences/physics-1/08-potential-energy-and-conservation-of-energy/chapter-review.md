---
title: Chapter 8 Review
description: >-
  The key equations of Chapter 8, Potential Energy and Conservation of Energy,
  and its Additional Problems — adapted from OpenStax University Physics
  Volume 1, Chapter 8.
source_review: "8"
weight: 6
---

This page holds the key equations of Chapter 8 and the problems the book sets on the chapter as a whole. The summary, key terms, and practice of each section are on that section’s page.

## Key equations

| Name | Equation |
|---|---|
| Difference of potential energy | $\Delta U_{AB} = U_B - U_A = -W_{AB}$ |
| Potential energy with respect to zero of potential energy at $\vec{\mathbf{r}}_0$ | $\Delta U = U(\vec{\mathbf{r}}) - U(\vec{\mathbf{r}}_0)$ |
| Gravitational potential energy near Earth’s surface | $U(y) = mgy + \text{const}$ |
| Potential energy for an ideal spring | $U(x) = \frac{1}{2}kx^2 + \text{const}$ |
| Work done by conservative force over a closed path | $W_\text{closed path} = \oint\vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} = 0$ |
| Condition for conservative force in two dimensions | $\left(\frac{dF_x}{dy}\right) = \left(\frac{dF_y}{dx}\right)$ |
| Conservative force is the negative derivative of potential energy | $F_l = -\frac{dU}{dl}$ |
| Conservation of energy with no non-conservative forces | $\begin{aligned} 0 = W_{\text{nc},AB} &= \Delta(K + U)_{AB} \\ &= \Delta E_{AB} \end{aligned}$ |

*Source note:* in the row for the work done over a closed path, the source prints a plain integral sign. The circle that marks a closed path is added here, as in [Section 8.2 Conservative and Non-Conservative Forces](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces/).

## Additional problems

{{< fillin
  question="A massless spring with force constant $k$ = 200 N/m hangs from the ceiling. A 2.0-kg block is attached to the free end of the spring and released. If the block falls 17 cm before starting back upwards, how much work is done by friction during its descent? Use $g$ = 9.80 m/s². Enter the work done by friction, in joules."
  answer="-0.44"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.44\ \text{J}$"
  hint="Use the equation that relates the work done by non-conservative forces to the change in mechanical energy, in Section 8.3 Conservation of Energy, from the release to the lowest point. Ask which kinds of potential energy change."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_P13_img" kind="diagram" alt="Block 2, a purple box, sits on top of a table. A cord runs from it to the right, over a pulley fixed to the corner of the table, and down to block 1, a blue weight that hangs beside the table. A green arrow above block 2 points to the right, and a green arrow beside block 1 points down." eager="true" >}}
{{< /mediafigure >}}

{{< fillin
  question="Block 2 shown in the figure above slides along a frictionless table as block 1 falls. Both blocks are attached by a frictionless pulley. Find the speed of the blocks after they have each moved 2.0 m. Assume that they start at rest and that the pulley has negligible mass. Use $m_1$ = 2.0 kg and $m_2$ = 4.0 kg. Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="3.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.6\ \text{m/s}$"
  hint="Use the conservation of mechanical energy for the two blocks together, and ask how the height and the speed of each one change."
>}}

{{< fillin
  question="A mysterious force acts on all particles along a particular line and always points towards a particular point $P$ on the line. The magnitude of the force on a particle increases as the cube of the distance from that point; that is $F \propto r^3$, if the distance from $P$ to the position of the particle is $r$. Let $b$ be the proportionality constant, and write the magnitude of the force as $F = br^3$. Find the potential energy of a particle subjected to this force when the particle is at a distance $D$ from $P$, assuming the potential energy to be zero when the particle is at $P$. Enter the potential energy in terms of $b$ and $D$."
  answer="\frac{bD^{4}}{4}"
  answerDisplay="$\frac{bD^4}{4}$"
  hint="Use the key equation for the difference of potential energy. The work is an integral of the force along the line, so compare the direction of the force with the direction in which the particle moves."
>}}

*Source note:* the stem of the item above corrects one symbol that the source misprints.

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_P17_img" kind="diagram" alt="A ball on a string that hangs from a ring under a ceiling. The ball is drawn first at the left, level with the ring, with the string horizontal and its length labeled a. A gray arrow shows its path: a circular arc that runs down to the lowest point, where the ball is drawn again in a paler color with the string vertical, and then up to the right. A short rod labeled Peg is straight below the ring, at the side of the vertical string. The vertical distance from the level of the horizontal string to the peg is labeled h." >}}
{{< /mediafigure >}}

*Source note:* the figure above is not drawn to scale. With the peg at the height where it is drawn, the ball would not swing completely around it.

{{< selfcheck question="Shown in the figure above is a small ball of mass $m$ attached to a string of length $a$. A small peg is located a distance $h$ below the point where the string is supported. If the ball is released when the string is horizontal, show that $h$ must be greater than $3a/5$ if the ball is to swing completely around the peg." hint="Find the radius of the circle in which the ball moves once the string meets the peg. Then combine the conservation of mechanical energy with Newton’s second law at the top of that circle, and ask what keeps the string taut there." >}}
The pull of the string is always perpendicular to the motion of the ball, so only gravity does work on it, and its mechanical energy is conserved. Once the string meets the peg, the ball moves in a circle about the peg, of radius $a - h$. The top of this circle is a distance $h - (a - h) = 2h - a$ below the level of the release. The ball starts from rest, so its speed $v$ at the top is given by

$$\frac{1}{2}mv^2 = mg(2h - a)$$

or $v^2 = 2g(2h - a)$. At the top, gravity and the tension $T$ of the string both point toward the peg, and together they provide the centripetal force:

$$T + mg = \frac{mv^2}{a - h}$$

The ball stays on the circle only if the string is taut at the top. The tension is then not negative, which requires $v^2 \ge g(a - h)$. With the result for $v^2$, this is

$$\begin{aligned} 2g(2h - a) &\ge g(a - h) \\ 4h - 2a &\ge a - h \\ h &\ge \frac{3a}{5} \end{aligned}$$

At $h = 3a/5$ the tension at the top is just zero, the limiting case. For the string to be taut all the way around, $h$ must be greater than $3a/5$.
===CHECKS===
only gravity does work on it, and its mechanical energy is conserved
the ball moves in a circle about the peg
the top of this circle is a distance h − (a − h) = 2h − a below the level of the release
gravity and the tension T of the string both point toward the peg
the ball stays on the circle only if the string is taut at the top
at h = 3a/5 the tension at the top is just zero, the limiting case
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_P19_img" kind="diagram" alt="A ramp at the left slopes down to the right and ends on level ground. A small block labeled m is at the top of the ramp, with the label v = 0 beside it, and the height of the top of the ramp above the ground is labeled h. Some distance to the right of the ramp, a block labeled M stands on the ground. A horizontal spring joins the right side of this block to a wall at the right edge." >}}
{{< /mediafigure >}}

{{< fillin
  question="A block of mass $m$, after sliding down a frictionless incline, strikes another block of mass $M$ that is attached to a spring of spring constant $k$ (see the figure above). The blocks stick together upon impact and travel together. Find the compression of the spring in terms of $m$, $M$, $h$, $g$, and $k$ when the combination comes to rest. Hint: The speed $v_2$ of the combined blocks, of mass $m + M$, is based on the speed $v_1$ of block $m$ just prior to the collision with the block $M$ based on the equation $v_2 = \left(\frac{m}{m + M}\right)v_1$. This will be discussed further in the chapter on linear momentum and collisions ([Section 9.4 Types of Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions/)). Enter the compression in terms of $m$, $M$, $h$, $g$, and $k$."
  answer="\sqrt{\frac{2m^{2}gh}{k(m+M)}}"
  accept="m\sqrt{\frac{2gh}{k(m+M)}};;\frac{m}{m+M}\sqrt{\frac{2gh(m+M)}{k}}"
  answerDisplay="$\sqrt{\frac{2m^2gh}{k(m + M)}}$"
  hint="Work in three stages: the slide down the incline, the impact, and the compression of the spring. Mechanical energy is conserved in the first and the last, and the question gives the equation for the impact."
>}}

*Source note:* the hint in the stem of the item above corrects the equation that the source prints for $v_2$, which does not give the source’s own answer.

{{< fillin
  question="A block of mass $m$, after sliding down a frictionless incline, strikes another block of mass $M$ that is attached to a spring of spring constant $k$ (see the figure above). The blocks stick together upon impact and travel together. The loss of kinetic energy as a result of the bonding of the two masses upon impact is stored in the so-called binding energy of the two masses. Calculate the binding energy. Enter the binding energy in terms of $m$, $M$, $g$, and $h$."
  answer="\frac{mMgh}{m+M}"
  answerDisplay="$\frac{mMgh}{m + M}$"
  hint="Compare the kinetic energy just before the impact with the kinetic energy just after it. The previous item gives the equation that relates the two speeds."
>}}

*Source note:* the source calls the kinetic energy lost in the impact a stored binding energy. Kinetic energy lost in a collision goes instead into [deforming the bodies and into heat and sound](https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions), as [Section 9.4 Types of Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions/) says of a car that hits a truck. The name does not affect the answer.

{{< fillin
  question="Consider a block of mass 0.200 kg attached to a spring of spring constant 100 N/m. The block is placed on a frictionless table, and the other end of the spring is attached to the wall so that the spring is level with the table. The block is then pushed in so that the spring is compressed by 10.0 cm. Find the speed of the block as it crosses the point when the spring is not stretched. Enter the speed in m/s."
  answer="2.24"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.24\ \text{m/s}$"
  hint="Use the conservation of mechanical energy, with the key equation for the potential energy of an ideal spring, between the release and the point the question names."
>}}

{{< fillin
  question="Consider a block of mass 0.200 kg attached to a spring of spring constant 100 N/m. The block is placed on a frictionless table, and the other end of the spring is attached to the wall so that the spring is level with the table. The block is then pushed in so that the spring is compressed by 10.0 cm. Find the speed of the block as it crosses the point 5.00 cm to the left of the point where the spring has its unstretched length. Enter the speed in m/s."
  answer="1.94"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.94\ \text{m/s}$"
  hint="Use the conservation of mechanical energy, with the key equation for the potential energy of an ideal spring, between the release and the point the question names."
>}}

{{< fillin
  question="Consider a block of mass 0.200 kg attached to a spring of spring constant 100 N/m. The block is placed on a frictionless table, and the other end of the spring is attached to the wall so that the spring is level with the table. The block is then pushed in so that the spring is compressed by 10.0 cm. Find the speed of the block as it crosses the point 5.00 cm to the right of the point where the spring has its unstretched length. Enter the speed in m/s."
  answer="1.94"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.94\ \text{m/s}$"
  hint="Use the conservation of mechanical energy, with the key equation for the potential energy of an ideal spring, between the release and the point the question names."
>}}

{{< fillin
  question="A skier starts from rest at point $A$ and slides downhill to point $B$, dropping by 20 meters in vertical height. Ignore any friction between the skis and the snow. Suppose that the work done by air resistance cannot be ignored. Let the work done by the air resistance when the skier goes from $A$ to $B$ along a hilly path be −2000 J. The work done by air resistance is negative since the air resistance acts in the opposite direction to the displacement. Supposing the mass of the skier is 50 kg, what is the speed of the skier at point $B$? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{m/s}$"
  hint="Use the equation that relates the work done by non-conservative forces to the change in mechanical energy, in Section 8.3 Conservation of Energy, from the start to point $B$."
>}}

*Source note:* the source’s problem repeats the one before it, which is not on this page, and speaks of a given path that neither problem gives; the item above states the height itself.

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_P30_img" kind="diagram" alt="A curved track above level ground, seen from the side. A car, drawn as a red square, is near the top of the highest hill, at the left, with the label v = 0; its height above the ground is labeled 50 m. To the right the track runs down into a dip, over a lower hill, down to a low point labeled A, up to the top of a hill labeled B, and down to a point labeled C, where it meets the ground. The height of A above the ground is labeled 20 m, and the height of B is labeled 40 m." >}}
{{< /mediafigure >}}

{{< fillin
  question="In an amusement park, a car rolls in a track as shown in the figure above. Find the speed of the car at $A$, $B$, and $C$. Note that the work done by the rolling friction is zero since the displacement of the point at which the rolling friction acts on the tires is momentarily at rest and therefore has a zero displacement. Use $g$ = 9.80 m/s². Enter the speed of the car at $A$, in m/s."
  answer="24"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$24\ \text{m/s}$"
  hint="Read the starting speed and the heights from the labels of the figure, and use the conservation of mechanical energy between the start and the point the question names."
>}}

{{< fillin
  question="In an amusement park, a car rolls in a track as shown in the figure above. Find the speed of the car at $A$, $B$, and $C$. Note that the work done by the rolling friction is zero since the displacement of the point at which the rolling friction acts on the tires is momentarily at rest and therefore has a zero displacement. Use $g$ = 9.80 m/s². Enter the speed of the car at $B$, in m/s."
  answer="14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14\ \text{m/s}$"
  hint="Read the starting speed and the heights from the labels of the figure, and use the conservation of mechanical energy between the start and the point the question names."
>}}

{{< fillin
  question="In an amusement park, a car rolls in a track as shown in the figure above. Find the speed of the car at $A$, $B$, and $C$. Note that the work done by the rolling friction is zero since the displacement of the point at which the rolling friction acts on the tires is momentarily at rest and therefore has a zero displacement. Use $g$ = 9.80 m/s². Enter the speed of the car at $C$, in m/s."
  answer="31"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$31\ \text{m/s}$"
  hint="Read the starting speed and the heights from the labels of the figure, and use the conservation of mechanical energy between the start and the point the question names."
>}}

*Source note:* in the three questions above, the source’s words say that a displacement is momentarily at rest. What is momentarily at rest is the point of the tire that touches the track.

{{< fillin
  question="A 300 g hockey puck is shot across an ice-covered pond. Before the hockey puck was hit, the puck was at rest. After the hit, the puck has a speed of 40 m/s. The puck comes to rest after going a distance of 30 m. The energy of the puck changes over time. Give the numerical values of any work or energy involved. Enter the energy that the puck loses, in joules."
  answer="240"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$240\ \text{J}$"
  hint="Ask what kind of energy the puck has at each stage, from before the hit until it comes to rest, and which force changes it."
>}}

{{< followup >}}
{{< selfcheck question="A 300 g hockey puck is shot across an ice-covered pond. Before the hockey puck was hit, the puck was at rest. After the hit, the puck has a speed of 40 m/s. The puck comes to rest after going a distance of 30 m. Describe how the energy of the puck changes over time, giving the numerical values of any work or energy involved." hint="Ask what kind of energy the puck has at each stage, from before the hit until it comes to rest, and which force changes it." >}}
Before the hit, the puck is at rest and has no kinetic energy. The work of the hit, 240 J, gives the puck a speed of 40 m/s and a kinetic energy of 240 J. Over the distance of 30 m, the work of friction is −240 J, and the puck comes to rest. Loss of energy is 240 N · m.

*Source note:* the source’s answer is the last sentence alone, which gives the energy lost and does not describe the change.
===CHECKS===
before the hit, the puck is at rest and has no kinetic energy
the work of the hit, 240 J, gives the puck a speed of 40 m/s and a kinetic energy of 240 J
the work of friction is −240 J, and the puck comes to rest
{{< /selfcheck >}}
{{< /followup >}}

{{< fillin
  question="A 300 g hockey puck is shot across an ice-covered pond. Before the hockey puck was hit, the puck was at rest. After the hit, the puck has a speed of 40 m/s. The puck comes to rest after going a distance of 30 m. Find the magnitude of the net friction force. Enter the magnitude of the force in newtons."
  answer="8.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.0\ \text{N}$"
  hint="Relate the work that friction does over the whole slide to the change in the puck’s energy."
>}}

{{< fillin
  question="An artillery shell is fired at a target 200 m above the ground. When the shell is 100 m in the air, it has a speed of 100 m/s. What is its speed when it hits its target? Neglect air friction. Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="89.7"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$89.7\ \text{m/s}$"
  hint="Use the conservation of mechanical energy between the two heights that the question names."
>}}

{{< fillin
  question="A box slides on a frictionless surface with a total energy of 50 J. It hits a spring and compresses the spring a distance of 25 cm from equilibrium. If the same box with the same initial energy slides on a rough surface, it only compresses the spring a distance of 15 cm, how much energy must have been lost by sliding on the rough surface? Enter the energy lost in joules."
  answer="32"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$32\ \text{J}$"
  hint="Use the key equation for the potential energy of an ideal spring for each slide. The spring is the same in both."
>}}

---

<small>This chapter review is adapted from [University Physics Volume 1, Chapter 8: Potential Energy and Conservation of Energy](https://openstax.org/books/university-physics-volume-1/pages/8-key-equations) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the eight key equations set as a table and typeset as KaTeX math, without the punctuation that ends them; in that table, the circle that marks a closed path added to the integral sign, with a Source note, the subscript “nc” set upright, and the last equation set on two lines; the letters that stand for quantities and points in the exercises set as math; the 11 Additional Problems the source keys at the end of the chapter adapted as 18 items (16 fill-ins and two self-checks), one item per lettered part and per quantity asked, with a sentence added after each fill-in stem naming what to enter; each lettered part restated with the exercise’s lead-in, and the point that parts (b) and (c) of the exercise on the block and the spring name by its part (a) described in words; “shown below” and “see below” given as “the figure above”; the symbol for proportionality corrected in the question on the mysterious force, with a Source note; in the first question on the two blocks that stick together, the equation in the hint corrected and its masses and speeds named in words, with a Source note, and the section meant by the chapter on linear momentum and collisions added in parentheses, as a link to its page; a Source note added on the binding energy in the second; in the question on the skier, which the source asks as a repeat of the problem before it, that problem’s text, without its words on air resistance, given in place of the reference, its instruction to ignore friction between the skis and the snow kept, and “the given hilly path” changed to “a hilly path,” with a Source note, and the start and the end of the descent named as points $A$ and $B$; a Source note added on the rolling friction in the three questions on the amusement park car; the energy that the hockey puck loses asked as a fill-in, whose stem gives the request for a description as a statement, and then in a self-check that keeps the source’s words and appears only when the fill-in before it is answered correctly; that energy asked for in joules, where the source’s answer prints newton-meters; the description in that self-check’s model answer written for this page, with a Source note inside it; the argument in the self-check on the ball and the peg written for this page, where the source’s answer prints only “proof”; a Source note added on the scale of the figure of the ball and the peg; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the four figures re-encoded as WebP and marked as diagrams, with alt text written from the artwork; and the 10 Additional Problems that the source prints no answer for omitted, with the three figures that belong to them.</small>
