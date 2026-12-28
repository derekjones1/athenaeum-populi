---
title: Conservation of Energy
description: >-
  The mechanical energy of a particle, the conservation of mechanical energy
  with and without non-conservative forces, the energy dissipated by air
  resistance, and a particle’s motion found from its potential energy —
  adapted from OpenStax University Physics Volume 1, Section 8.3.
source_section: "8.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Formulate the principle of conservation of mechanical energy, with or without the presence of non-conservative forces
- Use the conservation of mechanical energy to calculate various properties of simple systems
{{< /callout >}}

In this section, we elaborate and extend the result we derived in [Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/), where we re-wrote the work-energy theorem in terms of the change in the kinetic and potential energies of a particle. This will lead us to a discussion of the important principle of the conservation of mechanical energy. As you continue to examine other topics in physics, in later chapters of this book, you will see how this conservation law is generalized to encompass other types of energy and energy transfers. The last section of this chapter ([Section 8.5 Sources of Energy](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/05-sources-of-energy/)) provides a preview.

The terms ‘conserved quantity’ and ‘conservation law’ have specific, scientific meanings in physics, which are different from the everyday meanings associated with the use of these words. (The same comment is also true about the scientific and everyday uses of the word ‘work.’) In everyday usage, you could conserve water by not using it, or by using less of it, or by re-using it. Water is composed of molecules consisting of two atoms of hydrogen and one of oxygen. Bring these atoms together to form a molecule and you create water; dissociate the atoms in such a molecule and you destroy water. However, in scientific usage, a **conserved quantity** for a system stays constant, changes by a definite amount that is transferred to other systems, and/or is converted into other forms of that quantity. A conserved quantity, in the scientific sense, can be transformed, but not strictly created or destroyed. Thus, there is no physical law of conservation of water.

## Systems with a Single Particle or Object

We first consider a system with a single particle or object. Returning to our development of the equation $\Delta K_{AB} = -\Delta U_{AB}$ in [Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/), recall that we first separated all the forces acting on a particle into conservative and non-conservative types, and wrote the work done by each type of force as a separate term in the work-energy theorem. We then replaced the work done by the conservative forces by the change in the potential energy of the particle, combining it with the change in the particle’s kinetic energy to get that equation. Now, we write this equation without the middle step and define the sum of the kinetic and potential energies, $K + U = E$, to be the **mechanical energy** of the particle.

*Source note:* the source refers here, by its number, to the equation for a difference of potential energy. The section linked above relates the changes in kinetic and potential energy only where no non-conservative force does work, and it does not make the step recalled here, the separation of the forces into two types. With a term for each type, the work-energy theorem is $W_{\text{nc},AB} + W_{\text{c},AB} = \Delta K_{AB}$; since $W_{\text{c},AB} = -\Delta U_{AB}$, it becomes the equation in the box below.

{{< titledbox title="Conservation of Energy" >}}
The mechanical energy $E$ of a particle stays constant unless forces outside the system or non-conservative forces do work on it, in which case, the change in the mechanical energy is equal to the work done by the non-conservative forces:

$$W_{\text{nc},AB} = \Delta(K + U)_{AB} = \Delta E_{AB}$$
{{< /titledbox >}}

*Source note:* the equation in the box leaves out the forces outside the system, which the sentence above it names. The work of such a force, where its potential energy is not counted in $U$, changes the mechanical energy too and is added to $W_{\text{nc},AB}$.

This statement expresses the concept of **energy conservation** for a classical particle as long as there is no non-conservative work. Recall that a classical particle is just a point mass, is nonrelativistic, and obeys Newton’s laws of motion. In “Relativity” in *University Physics Volume 3*, we will see that conservation of energy still applies to a non-classical particle, but for that to happen, we have to make a slight adjustment to the definition of energy.

It is sometimes convenient to separate the case where the work done by non-conservative forces is zero, either because no such forces are assumed present, or, like the normal force, they do zero work when the motion is parallel to the surface. Then

{{< equationbox >}}
$$\begin{aligned} 0 = W_{\text{nc},AB} &= \Delta(K + U)_{AB} \\ &= \Delta E_{AB} \end{aligned}$$
{{< /equationbox >}}

In this case, the conservation of mechanical energy can be expressed as follows: The mechanical energy of a particle does not change if all the non-conservative forces that may act on it do no work. Understanding the concept of energy conservation is the important thing, not the particular equation you use to express it.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Conservation of Energy.*

1. Identify the body or bodies to be studied (the system). Often, in applications of the principle of mechanical energy conservation, we study more than one body at the same time.
2. Identify all forces acting on the body or bodies.
3. Determine whether each force that does work is conservative. If a non-conservative force (e.g., friction) is doing work, then mechanical energy is not conserved. The system must then be analyzed with non-conservative work, $W_{\text{nc},AB} = \Delta(K + U)_{AB}$.
4. For every conservative force that does work, choose a reference point and determine the potential energy function for the force. The reference points for the various potential energies do not have to be at the same location.
5. If no non-conservative work is done, apply the principle of mechanical energy conservation by setting the sum of the kinetic energies and potential energies equal at every point of interest.
{{< /callout >}}

**Example.** *Simple Pendulum.* A particle of mass $m$ is hung from the ceiling by a massless string of length 1.0 m, as shown in the figure below. The particle is released from rest, when the angle between the string and the downward vertical direction is 30°. What is its speed when it reaches the lowest point of its arc?

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_SimpPend" kind="diagram" eager="true" alt="A red ball labeled m hangs from a ceiling on a straight string, drawn to the left of a vertical dashed line that starts where the string meets the ceiling. The angle between the string and the dashed line is labeled 30°, and a double-headed arrow beside the string is labeled 1 m. A horizontal dashed line joins the ball to the vertical line. A dashed arc runs from the ball down to its lowest point, on the vertical line, and up to the same height on the right. A double-headed arrow labeled h spans the height from the lowest point of the arc up to the level of the ball." >}}
A particle hung from a string constitutes a simple pendulum. It is shown when released from rest, along with some distances used in analyzing the motion.
{{< /mediafigure >}}

**Strategy.** Using our problem-solving strategy, the first step is to define that we are interested in the particle-Earth system. Second, only the gravitational force does work on the particle, which is conservative (step 3). We neglect air resistance in the problem, and no work is done by the string tension, which is perpendicular to the arc of the motion. Therefore, the mechanical energy of the system is conserved, as represented by the boxed equation above, $0 = \Delta(K + U)$. Because the particle starts from rest, the increase in the kinetic energy is just the kinetic energy at the lowest point. This increase in kinetic energy equals the decrease in the gravitational potential energy, which we can calculate from the geometry. In step 4, we choose a reference point for zero gravitational potential energy to be at the lowest vertical point the particle achieves, which is mid-swing. Lastly, in step 5, we set the sum of energies at the highest point (initial) of the swing to the lowest point (final) of the swing to ultimately solve for the final speed.

*Source note:* the source prints that only the gravitational force is acting on the particle. The string tension acts on it too; as the paragraph goes on to say, its work is zero.

**Solution.** We are neglecting non-conservative forces, so we write the energy conservation formula relating the particle at the highest point (initial) and the lowest point in the swing (final) as

$$K_\text{i} + U_\text{i} = K_\text{f} + U_\text{f}$$

Since the particle is released from rest, the initial kinetic energy is zero. At the lowest point, we define the gravitational potential energy to be zero. Therefore our conservation of energy formula reduces to

$$\begin{aligned} 0 + mgh &= \frac{1}{2}mv^2 + 0 \\[6pt] v &= \sqrt{2gh} \end{aligned}$$

The vertical height of the particle is not given directly in the problem. This can be solved for by using trigonometry and two givens: the length of the pendulum and the angle through which the particle is vertically pulled up. Looking at the diagram, the vertical dashed line is the length of the pendulum string. The vertical height is labeled $h$. The other partial length of the vertical string can be calculated with trigonometry. That piece is solved for by

$$\cos\theta = x/L, \quad x = L\cos\theta$$

Therefore, by looking at the two parts of the string, we can solve for the height $h$,

$$\begin{aligned} x + h &= L \\ L\cos\theta + h &= L \\ h &= L - L\cos\theta = L(1 - \cos\theta) \end{aligned}$$

We substitute this height into the previous expression solved for speed to calculate our result:

$$\begin{aligned} v &= \sqrt{2gL(1 - \cos\theta)} \\ &= \sqrt{2(9.8\ \text{m/s}^2)(1\ \text{m})(1 - \cos 30^\circ)} \\ &= 1.62\ \text{m/s} \end{aligned}$$

**Significance.** We found the speed directly from the conservation of mechanical energy, without having to solve the differential equation for the motion of a pendulum (see the chapter on oscillations, Section 15.4 Pendulums). We can approach this problem in terms of bar graphs of total energy. Initially, the particle has all potential energy, being at the highest point, and no kinetic energy. When the particle crosses the lowest point at the bottom of the swing, the energy moves from the potential energy column to the kinetic energy column. Therefore, we can imagine a progression of this transfer as the particle moves between its highest point, lowest point of the swing, and back to the highest point (shown in the bar graphs below). As the particle travels from the lowest point in the swing to the highest point on the far right hand side of the diagram, the energy bars go in reverse order from (c) to (b) to (a).

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_EnergyBars" kind="diagram" alt="Three bar graphs, (a), (b), and (c), each with a vertical axis labeled Energy (J) and three places on the horizontal axis labeled E, U, and K. The orange E bar has the same height in all three. (a) The purple U bar is as tall as the E bar, and there is no K bar. (b) The U bar and the teal K bar are equally tall, each half as tall as the E bar. (c) There is no U bar, and the K bar is as tall as the E bar." >}}
Bar graphs representing the total energy ($E$), potential energy ($U$), and kinetic energy ($K$) of the particle in different positions. (a) The total energy of the system equals the potential energy and the kinetic energy is zero, which is found at the highest point the particle reaches. (b) The particle is midway between the highest and lowest point, so the kinetic energy plus potential energy bar graphs equal the total energy. (c) The particle is at the lowest point of the swing, so the kinetic energy bar graph is the highest and equal to the total energy of the system.
{{< /mediafigure >}}

*Source note:* in (b), “midway” means midway in height. At half the starting angle, the particle is nearer in height to the lowest point, and its potential energy is only about a quarter of the total energy.

{{< fillin
  question="How high above the bottom of its arc is the particle in the simple pendulum above, when its speed is 0.81 m/s? (The string in the example above is 1.0 m long, and the particle is released from rest when the angle between the string and the downward vertical is $30^\circ$.) Use $g$ = 9.80 m/s². Enter the height in meters."
  answer="0.10"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.10\ \text{m}$"
  hint="Use the conservation of mechanical energy between the point of release and the point where the particle has this speed, with the height of the release point from the geometry of the string."
>}}

**Example.** *Air Resistance on a Falling Object.* A helicopter is hovering at an altitude of 1 km when a panel from its underside breaks loose and plummets to the ground (shown in the figure below). The mass of the panel is 15 kg, and it hits the ground with a speed of 45 m/s. How much mechanical energy was dissipated by air resistance during the panel’s descent?

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_Helicopter" kind="diagram" alt="Left: a long gray arrow points straight down from a blue and white helicopter to a small dark blue panel. The helicopter’s underside is labeled “Panel falls from this height,” and the panel is labeled “Terminal velocity reached here.” Right, beside the helicopter: a bar graph with an orange E bar and a purple U bar of equal height, and the label K = 0. Right, beside the panel: a bar graph with a shorter E bar, a U bar half as tall as that, and a teal K bar shorter still, with the words “E has decreased; U has decreased; K is constant.”" >}}
A helicopter loses a panel that falls until it reaches terminal velocity of 45 m/s. How much did air resistance contribute to the dissipation of energy in this problem?
{{< /mediafigure >}}

*Source note:* in the lower bar graph, the $U$ and $K$ bars together are drawn about a fifth shorter than the $E$ bar. Since $E = K + U$, the two should add up to it.

**Strategy.** Step 1: Here only one body is being investigated.

Step 2: Gravitational force is acting on the panel, as well as air resistance, which is stated in the problem.

Step 3: Gravitational force is conservative; however, the non-conservative force of air resistance does negative work on the falling panel, so we can use the conservation of mechanical energy, in the form expressed by $W_{\text{nc},AB} = \Delta(K + U)_{AB}$, to find the energy dissipated. This energy is the magnitude of the work:

$$\Delta E_\text{diss} = |W_\text{nc,if}| = |\Delta(K + U)_\text{if}|$$

Step 4: The initial kinetic energy, at $y_\text{i}$ = 1 km, is zero. We set the gravitational potential energy to zero at ground level out of convenience.

Step 5: The non-conservative work is set equal to the energies to solve for the work dissipated by air resistance.

**Solution.** The mechanical energy dissipated by air resistance is the algebraic sum of the gain in the kinetic energy and loss in potential energy. Therefore the calculation of this energy is

$$\begin{aligned} \Delta E_\text{diss} &= |K_\text{f} - K_\text{i} + U_\text{f} - U_\text{i}| \\[6pt] &= \bigg|\frac{1}{2}(15\ \text{kg})(45\ \text{m/s})^2 - 0 + 0 \\ &\quad - (15\ \text{kg})(9.8\ \text{m/s}^2)(1{,}000\ \text{m})\bigg| \\[6pt] &= 130\ \text{kJ} \end{aligned}$$

*Source note:* in step 5, “work dissipated” is to be read as “energy dissipated”. In the solution, the gain and the loss enter the algebraic sum with opposite signs: the energy dissipated is the loss of potential energy less the gain in kinetic energy.

**Significance.** Most of the initial mechanical energy of the panel ($U_\text{i}$), 147 kJ, was lost to air resistance. Notice that we were able to calculate the energy dissipated without knowing what the force of air resistance was, only that it was dissipative.

{{< multiplechoice
  question="You probably recall that, neglecting air resistance, if you throw a projectile straight up, the time it takes to reach its maximum height equals the time it takes to fall from the maximum height back to the starting height. Suppose you cannot neglect air resistance, as in the example above. Is the time the projectile takes to go up greater than, less than, or equal to the time it takes to come back down?"
  answer="less than"
  hint="Compare the projectile’s mechanical energy at one and the same height, once on the way up and once on the way down, and ask what the comparison says about its speeds there."
>}}
greater than
less than
equal to
{{< /multiplechoice >}}

{{< selfcheck question="You probably recall that, neglecting air resistance, if you throw a projectile straight up, the time it takes to reach its maximum height equals the time it takes to fall from the maximum height back to the starting height. Suppose you cannot neglect air resistance, as in the example above. Is the time the projectile takes to go up greater than, less than, or equal to the time it takes to come back down? Explain." hint="Compare the projectile’s mechanical energy at one and the same height, once on the way up and once on the way down, and ask what the comparison says about its speeds there." >}}
The time to go up is less than the time to come back down. At any given height, the gravitational potential energy is the same going up or down, but the kinetic energy is less going down than going up, since air resistance is dissipative and does negative work. Therefore, at any height, the speed going down is less than the speed going up, so it must take a longer time to go down than to go up.
===CHECKS===
at any given height, the gravitational potential energy is the same going up or down
the kinetic energy is less going down than going up
air resistance is dissipative and does negative work
at any height, the speed going down is less than the speed going up
it must take a longer time to go down than to go up
{{< /selfcheck >}}

In these examples, we were able to use conservation of energy to calculate the speed of a particle just at particular points in its motion. But the method of analyzing particle motion, starting from energy conservation, is more powerful than that. More advanced treatments of the theory of mechanics allow you to calculate the full time dependence of a particle’s motion, for a given potential energy. In fact, it is often the case that a better model for particle motion is provided by the form of its kinetic and potential energies, rather than an equation for force acting on it. (This is especially true for the quantum mechanical description of particles like electrons or atoms.)

We can illustrate some of the simplest features of this energy-based approach by considering a particle in one-dimensional motion, with potential energy $U(x)$ and no non-conservative interactions present. The equation $W_{\text{nc},AB} = \Delta E_{AB}$ and the definition of velocity require

$$\begin{aligned} K &= \frac{1}{2}mv^2 = E - U(x) \\[6pt] v &= \frac{dx}{dt} = \pm\sqrt{\frac{2(E - U(x))}{m}} \end{aligned}$$

Separate the variables $x$ and $t$ and integrate, from an initial time $t = 0$ to an arbitrary time, to get

$$t = \int_0^t dt = \int_{x_0}^x \frac{dx}{\pm\sqrt{2[E - U(x)]/m}}$$

If you can do the integral in this equation for the time $t$, then you can solve for $x$ as a function of $t$.

**Example.** *Constant Acceleration.* Use the potential energy $U(x) = E(x/x_0)$, for $E > 0$, in the equation for the time $t$ above to find the position $x$ of a particle as a function of time $t$.

**Strategy.** Since we know how the potential energy changes as a function of $x$, we can substitute for $U(x)$ in the equation for the time $t$, integrate, and then solve for $x$. This results in an expression of $x$ as a function of time with constants of energy $E$, mass $m$, and the initial position $x_0$.

**Solution.** Following the first two suggested steps in the above strategy,

$$\begin{aligned} t &= \int_{x_0}^x \frac{dx}{-\sqrt{(2E/mx_0)(x_0 - x)}} \\[6pt] &= -\frac{1}{\sqrt{(2E/mx_0)}}\left|-2\sqrt{(x_0 - x)}\right|_{x_0}^x \\[6pt] &= \frac{2\sqrt{(x_0 - x)}}{\sqrt{(2E/mx_0)}} \end{aligned}$$

Solving for the position, we obtain $x(t) = x_0 - \frac{1}{2}(E/mx_0)t^2$.

*Source note:* the source prints the square root without a sign in the two general equations above, for the velocity and for the time, and in this solution, which then ends in a negative time. The plus sign holds while the particle moves toward larger $x$, the minus sign while it moves toward smaller $x$. This particle starts at rest, and the force on it points toward smaller $x$, so the minus sign holds here and the time is positive. The position $x(t)$ comes out the same with either sign.

**Significance.** The position as a function of time, for this potential, represents one-dimensional motion with constant acceleration, $a = (-E/mx_0)$, starting at rest from position $x_0$. This is not so surprising, since this is a potential energy for a constant force, $F = -dU/dx = -E/x_0$, and $a = F/m$.

{{< fillin
  question="What potential energy $U(x)$ can you substitute in the equation for the time $t$ above that will result in motion with constant velocity of 2 m/s for a particle of mass 1 kg and mechanical energy 1 J? Enter the constant value of $U(x)$ in joules."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1\ \text{J}$"
  hint="Find the kinetic energy of the particle, and use the definition of mechanical energy."
>}}

*Source note:* the source’s question names the equation for the conservation of energy; a function $U(x)$ is substituted in the equation for the time, which the item above names.

We will look at another more physically appropriate example of the use of the equation for the time $t$ above after we have explored some further implications that can be drawn from the functional form of a particle’s potential energy ([Section 8.4 Potential Energy Diagrams and Stability](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/04-potential-energy-diagrams-and-stability/)).

*Source note:* the source gives here, too, the number of the equation for the conservation of energy; the example meant, in the section linked above, uses the equation for the time.

## Systems with Several Particles or Objects

Systems generally consist of more than one particle or object. However, the conservation of mechanical energy, in one of the forms $W_{\text{nc},AB} = \Delta E_{AB}$ or $0 = \Delta E_{AB}$, is a fundamental law of physics and applies to any system. You just have to include the kinetic and potential energies of all the particles, and the work done by all the non-conservative forces acting on them. Until you learn more about the dynamics of systems composed of many particles, in the chapters on linear momentum and collisions ([Section 9.6 Center of Mass](/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass/)), fixed-axis rotation (Section 10.4 Moment of Inertia and Rotational Kinetic Energy), and angular momentum (Section 11.3 Conservation of Angular Momentum), it is better to postpone discussing the application of energy conservation to then.

## Summary

- A conserved quantity is a physical property that stays constant regardless of the path taken.
- A form of the work-energy theorem says that the change in the mechanical energy of a particle equals the work done on it by non-conservative forces.
- If non-conservative forces do no work and there are no external forces, the mechanical energy of a particle stays constant. This is a statement of the conservation of mechanical energy and there is no change in the total mechanical energy.
- For one-dimensional particle motion, in which the mechanical energy is constant and the potential energy is known, the particle’s position, as a function of time, can be found by evaluating an integral that is derived from the conservation of mechanical energy.

*Source note:* in the first point, “regardless of the path taken” is no part of what a conserved quantity is. As the section says at its start, such a quantity stays constant for a system unless some of it is transferred to other systems or converted into other forms.

## Key terms

- **conserved quantity** — one that cannot be created or destroyed, but may be transformed between different forms of itself.
- **energy conservation** — total energy of an isolated system is constant.
- **mechanical energy** — sum of the kinetic and potential energies.

## Practice

### Formulate the principle of conservation of mechanical energy, with or without the presence of non-conservative forces

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_Q2_img" kind="diagram" alt="A road seen from the side. It runs down a hill from the left edge, dips, rises over a small crest, and runs down again to level ground, where a gasoline pump stands at the right. A blue car is on the second downhill stretch, facing down the hill. Four labels, each with an arrow pointing down, read from left to right: Coasts down hill, to the first slope; Coasts up over crest, to the rise; Coasts down hill, to the car; Stops for gasoline, to the pump." >}}
{{< /mediafigure >}}

{{< selfcheck question="Consider the following scenario. A car for which friction is *not* negligible accelerates from rest down a hill, running out of gasoline after a short distance (see the figure above). The driver lets the car coast farther down the hill, then up and over a small crest. He then coasts down that hill into a gas station, where he brakes to a stop and fills the tank with gasoline. Identify the forms of energy the car has, and how they are changed and transferred in this series of events." hint="Go through the events in order. For each one, ask which forms of energy grow, which shrink, and which forces do work on the car." >}}
The car experiences a change in gravitational potential energy as it goes down the hills because the vertical distance is decreasing. Some of this change of gravitational potential energy will be taken away by work done by friction. The rest of the energy results in a kinetic energy increase, making the car go faster. Lastly, the car brakes and will lose its kinetic energy to the work done by braking to a stop.

*Source note:* the source’s answer leaves out some of the events. Before the gasoline runs out, the engine also adds to the car’s mechanical energy, and on the climb to the crest kinetic energy turns back into gravitational potential energy. Filling the tank adds chemical energy, and the energy taken by friction and by the brakes becomes thermal energy.
===CHECKS===
the car experiences a change in gravitational potential energy as it goes down the hills
some of this change of gravitational potential energy will be taken away by work done by friction
the rest of the energy results in a kinetic energy increase
the car brakes and will lose its kinetic energy to the work done by braking to a stop
{{< /selfcheck >}}

{{< selfcheck question="“$E = K + U$ constant is a special case of the work-energy theorem.” Discuss this statement." hint="Recall how the work-energy theorem is written in terms of mechanical energy, and ask when that energy does not change." >}}
It states that total energy of the system $E$ is conserved as long as the non-conservative forces do no work on the object.

*Source note:* the source prints “there are no non-conservative forces acting on the object”. A non-conservative force may act on the object and do no work, as the normal force does on an object that slides along a surface at rest. When the work of all such forces is zero, the work-energy theorem in the form $W_{\text{nc},AB} = \Delta E_{AB}$ gives $\Delta E_{AB} = 0$, which is the special case.
===CHECKS===
total energy of the system E is conserved
the non-conservative forces do no work
{{< /selfcheck >}}

{{< selfcheck question="A child jumps up and down on a bed, reaching a higher height after each bounce. Explain how the child can increase his maximum gravitational potential energy with each bounce." hint="The mechanical energy grows from bounce to bounce, so ask what does work on the system during each bounce." >}}
He puts energy into the system through his legs compressing and expanding.
===CHECKS===
he puts energy into the system through his legs compressing and expanding
{{< /selfcheck >}}

{{< fillin
  question="A boy throws a ball of mass 0.25 kg straight upward with an initial speed of 20 m/s. When the ball returns to the boy, its speed is 17 m/s. How much work does air resistance do on the ball during its flight? Enter the work in joules."
  answer="-14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-14\ \text{J}$"
  hint="Use the equation that relates the work done by non-conservative forces to the change in mechanical energy, from the throw to the return."
>}}

*Source note:* the stem of the item above leaves out one word that the source prints by mistake.

{{< fillin
  question="A sled of mass 70 kg starts from rest and slides down a $10^\circ$ incline 80 m long. It then travels for 20 m horizontally before starting back up an $8^\circ$ incline. It travels 80 m along this incline before coming to rest. What is the magnitude of the net work done on the sled by friction? Use $g$ = 9.80 m/s². Enter the magnitude of the work in joules."
  answer="1900"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1{,}900\ \text{J}$"
  hint="Use the equation that relates the work done by non-conservative forces to the change in mechanical energy, from the start to the point where the sled comes to rest. A right triangle on each incline gives its height."
>}}

{{< fillin
  question="A baseball of mass 0.25 kg is hit at home plate with a speed of 40 m/s. When it lands in a seat in the left-field bleachers a horizontal distance 120 m from home plate, it is moving at 30 m/s. If the ball lands 20 m above the spot where it was hit, how much work is done on it by air resistance? Use $g$ = 9.80 m/s². Enter the work in joules."
  answer="-39"
  accept="-38"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-39\ \text{J}$"
  hint="Use the equation that relates the work done by non-conservative forces to the change in mechanical energy, and ask which of the given distances the potential energy depends on."
>}}

### Use the conservation of mechanical energy to calculate various properties of simple systems

{{< fillin
  question="Neglecting air resistance, how much would I have to raise the vertical height if I wanted to double the impact speed of a falling object? Enter the new height as a multiple of the original height."
  answer="4"
  answerForm="whole-number"
  answerDisplay="$4$"
  hint="Use the conservation of mechanical energy to relate the height of the fall to the impact speed."
>}}

{{< selfcheck question="Using energy considerations and assuming negligible air resistance, show that a rock thrown from a bridge 20.0 m above water with an initial speed of 15.0 m/s strikes the water with a speed of 24.8 m/s independent of the direction thrown. (*Hint:* show that $K_\text{i} + U_\text{i} = K_\text{f} + U_\text{f}$.) Use $g$ = 9.80 m/s²." hint="Write the mechanical energy of the rock at the bridge and at the water, and solve for the final speed." >}}
With negligible air resistance, only gravity does work on the rock, so its mechanical energy is conserved: $K_\text{i} + U_\text{i} = K_\text{f} + U_\text{f}$. With zero potential energy at the water and the bridge at the height $h$, this is

$$\frac{1}{2}mv_\text{i}^2 + mgh = \frac{1}{2}mv_\text{f}^2 + 0$$

The mass cancels, and

$$\begin{aligned} v_\text{f}^2 &= v_\text{i}^2 + 2gh \\ &= (15.0\ \text{m/s})^2 \\ &\quad + 2(9.80\ \text{m/s}^2)(20.0\ \text{m}) \\ &= 617\ \text{m}^2/\text{s}^2 \end{aligned}$$

The final speed is the square root, $v_\text{f}$ = 24.8 m/s.

Of the initial velocity, only the speed enters this result, not the direction, so the rock strikes the water at the same speed whatever the direction in which it is thrown.
===CHECKS===
only gravity does work on the rock, so its mechanical energy is conserved
the mass cancels
the final speed is the square root
only the speed enters this result, not the direction
{{< /selfcheck >}}

{{< fillin
  question="Ignoring details associated with friction, extra forces exerted by arm and leg muscles, and other factors, we can consider a pole vault as the conversion of an athlete’s running kinetic energy to gravitational potential energy. If an athlete is to lift their body 4.8 m during a vault, what speed must they have when they plant the pole? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="9.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.7\ \text{m/s}$"
  hint="Use the conservation of mechanical energy between the moment the pole is planted and the top of the vault."
>}}

{{< fillin
  question="Assume that the force of a bow on an arrow behaves like the spring force. In aiming the arrow, an archer pulls the bow back 50 cm and holds it in position with a force of 150 N. If the mass of the arrow is 50 g and the “spring” is massless, what is the speed of the arrow immediately after it leaves the bow? Enter the speed in m/s."
  answer="39"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$39\ \text{m/s}$"
  hint="Hooke’s law, in Section 5.6 Common Forces, gives the force constant of the bow. Then use the conservation of mechanical energy with the elastic potential energy, defined in Section 8.1 Potential Energy of a System."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_08_03_P9_img" kind="diagram" alt="Three views of a spring gun, a yellow tube that points straight up with a spring in its lower part. Left: the spring is compressed, and the projectile, a blue ball, rests on its upper end. Middle: the spring is expanded, the ball is on its upper end, and a green arrow labeled v points up above the ball. The distance between the two positions of the spring’s upper end is marked d = ?. Right: the spring is expanded, and the ball is in the air above the gun. The height of the ball above the upper end of the spring is labeled 0.50 m." >}}
{{< /mediafigure >}}

{{< fillin
  question="The massless spring of a spring gun has a force constant $k$ = 12 N/m. When the gun is aimed vertically, a 15-g projectile is shot to a height of 0.50 m above the end of the expanded spring, as shown in the figure above. How much was the spring compressed initially? Use $g$ = 9.80 m/s². Enter the compression in meters."
  answer="0.12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.12\ \text{m}$"
  hint="Use the conservation of mechanical energy between the compressed position and the top of the flight, with every height measured from one reference point. Section 8.1 Potential Energy of a System has the equation for the elastic potential energy."
>}}

{{< multiplechoice
  question="When the conservation of mechanical energy is applied to a system of several particles, the kinetic and potential energies of all the particles are included. The work done by which type of force must be included as well?"
  answer="non-conservative"
  hint="Reread the Systems with Several Particles or Objects subsection."
>}}
conservative
non-conservative
{{< /multiplechoice >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 8.3: Conservation of Energy](https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols set as math in running text; its titled box kept as a box with its title; its boxed equation kept in a box; the Problem-Solving Strategy rendered as a callout; long displays broken into aligned rows; numbered references to figures, equations, and examples replaced by descriptions or by the equation meant, the two boxed equations among them; each reference to another section of this chapter linked to that section’s page, the last section of the chapter and the section with the further example named, the references to the chapters on oscillations, linear momentum and collisions, fixed-axis rotation, and angular momentum followed by the sections meant, the section on the center of mass as a link to its page, and the link to “Relativity” given in words, since that chapter is in another volume; the equation of Section 8.1 to which the text returns, and the equation to be used in the further example announced at the end of the first subsection, corrected, each with a Source note, the first of which also says that Section 8.1 does not separate the forces into two types; in the pendulum example, the statement that only the gravitational force is acting on the particle corrected to say that only it does work, with a Source note; the sign of the square root supplied in the equations for the velocity and the time and in the example on constant acceleration, with a Source note; Source notes added on the work of forces outside the system in the titled box, on the word “midway” in the caption of the energy bar graphs, on the energy dissipated in the example on the falling panel, on the first point of the Summary, and on the bars drawn in the helicopter figure; the three worked examples set as prose, with the parts the source titles; the five figures re-encoded as WebP, with alt text written from the artwork; the three Check Your Understanding exercises carried as two fill-ins, one multiple-choice item, and one self-check at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; in the one on the pendulum, the length and the angle of its worked example added in parentheses; in the one on the projectile, the letters of the three choices left out, the choice written in words at the start of the model answer, and “Explain” kept in the self-check only; in the one on constant velocity, the equation named in the question corrected, with a Source note; the 11 end-of-section exercises the source keys (four Conceptual Questions and seven Problems) carried in the interactive Practice block as seven fill-ins and four self-checks, and the 12 exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; “see below” replaced by a mention of the figure above in the exercises on the car and on the spring gun; a repeated word dropped and two missing periods supplied in the exercise on the ball thrown upward, with a Source note; the argument in the self-check on the rock written for this page, where the source’s answer prints only “proof”; the period supplied at the end of that exercise’s hint; a Source note added inside the model answer on the car; in the model answer on the special case of the work-energy theorem, the condition that no non-conservative forces act corrected to say that they do no work, with a Source note inside it; and one multiple-choice item added on the last subsection of the body, which no keyed exercise reaches.</small>
