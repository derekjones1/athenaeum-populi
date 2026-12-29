---
title: Types of Collisions
description: >-
  Explosions, inelastic and perfectly inelastic collisions, and elastic
  collisions, told apart by what happens to the kinetic energy of the system,
  and the collision experiments that revealed the atomic nucleus — adapted from
  OpenStax University Physics Volume 1, Section 9.4.
source_section: "9.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify the type of collision
- Correctly label a collision as elastic or inelastic
- Use kinetic energy along with momentum and impulse to analyze a collision
{{< /callout >}}

Although momentum is conserved in all interactions, not all interactions (collisions or explosions) are the same. The possibilities include:

- A single object can explode into multiple objects (explosions).
- Multiple objects can collide and bounce off each other, called an elastic collision, resulting in the same kinetic energy of the system before and after the collision.
- Multiple objects can collide and the system loses kinetic energy, called an inelastic collision. One such case is where the two objects stick together, forming a single object.

*Source note:* momentum is conserved in an interaction when the objects that interact form a closed system ([Section 9.3 Conservation of Linear Momentum](/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum/)). Objects that bounce off each other can lose kinetic energy too, and their collision is then inelastic.

It’s useful, therefore, to categorize different types of interactions, according to how the interacting objects move before and after the interaction.

## Explosions

The first possibility is that a single object may break apart into two or more pieces. An example of this is a firecracker, or a bow and arrow, or a rocket rising through the air toward space. These can be difficult to analyze if the number of fragments after the collision is more than about three or four; but nevertheless, the total momentum of the system before and after the explosion is identical.

Note that if the object is initially motionless, then the system (which is just the object) has no momentum and no kinetic energy. After the explosion, the net momentum of all the pieces of the object must sum to zero (since the momentum of this closed system cannot change). However, the system *will* have a great deal of kinetic energy after the explosion, although it had none before. Thus, we see that, although the momentum of the system is conserved in an explosion, the kinetic energy of the system most definitely is not; it increases. This interaction—one object becoming many, with an increase of kinetic energy of the system—is called an **explosion**.

Where does the energy come from? Does conservation of energy still hold? Yes; some form of potential energy is converted to kinetic energy. In the case of gunpowder burning and pushing out a bullet, chemical potential energy is converted to kinetic energy of the bullet, and of the recoiling gun. For a bow and arrow, it is elastic potential energy in the bowstring.

## Inelastic

The second possibility is the reverse: that two or more objects collide with each other and stick together, thus (after the collision) forming one single composite object. The total mass of this composite object is the sum of the masses of the original objects, and the new single object moves with a velocity dictated by the conservation of momentum. However, it turns out again that, although the total momentum of the system of objects remains constant, the kinetic energy doesn’t; but this time, the kinetic energy decreases. This type of collision is called **inelastic**.

Any collision where the objects stick together will result in the maximum loss of kinetic energy (i.e., $K_\text{f}$ will be a minimum).

Such a collision is called **perfectly inelastic**. In the extreme case, multiple objects collide, stick together, and remain motionless after the collision. Since the objects are all motionless after the collision, the final kinetic energy is also zero; therefore, the loss of kinetic energy is a maximum.

- If $0 \le K_\text{f} < K_\text{i}$, the collision is inelastic.
- If $K_\text{f}$ is the lowest energy, or the kinetic energy lost by the system is the most, the collision is perfectly inelastic (objects stick together).
- If $K_\text{f} = K_\text{i}$, the collision is elastic.

*Source note:* the first two conditions are corrected here. The source prints $0 < K_\text{f}$, which leaves out a collision after which nothing moves, and “the energy lost by both objects,” where it is the system that loses kinetic energy: one of the objects can gain some. Every collision in which the system loses kinetic energy is inelastic, also one in which the objects do not stick together.

## Elastic

The extreme case on the other end is if two or more objects approach each other, collide, and bounce off each other, moving away from each other at the same relative speed at which they approached each other. In this case, the total kinetic energy of the system is conserved. Such an interaction is called **elastic**.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Collisions.*

A closed system always conserves momentum; it might also conserve kinetic energy, but very often it doesn’t. Energy-momentum problems confined to a line (as ours are) usually have two unknowns. Generally, this approach works well:

1. Define a closed system.
2. Write down the expression for conservation of momentum.
3. If kinetic energy is conserved, write down the expression for conservation of kinetic energy; if not, write down the expression for the change of kinetic energy.
4. You now have two equations in two unknowns, which you solve by standard methods.
{{< /callout >}}

*Source note:* the source has “confined to a plane” in the callout above. In a plane, conservation of momentum gives an equation for each of two directions, and the two final velocities have four components.

**Example.** *Formation of a Deuteron.* A proton (mass $1.67 \times 10^{-27}$ kg) collides with a neutron (with essentially the same mass as the proton) to form a particle called a *deuteron*. What is the velocity of the deuteron if it is formed from a proton moving with velocity $7.0 \times 10^{6}$ m/s to the right and a neutron moving with velocity $4.0 \times 10^{6}$ m/s to the left?

{{< mediafigure src="physics-1/CNX_UPhysics_09_04_Deuteron_img" kind="diagram" eager="true" alt="Two drawings side by side. In the first, headed “Before collision,” a blue ball has a green arrow pointing right, labeled vector v sub proton = (7.0 × 10⁶ m/s) i hat. To its right, a red ball has a shorter green arrow pointing left, labeled vector v sub neutron = −(4.0 × 10⁶ m/s) i hat. In the second, headed “After collision,” the blue ball and the red ball are joined, the blue one on the left, with no arrow, and are labeled vector v sub deuteron = ?." >}}
{{< /mediafigure >}}

**Strategy.** Define the system to be the two particles. This is a collision, so we should first identify what kind. Since we are told the two particles form a single particle after the collision, this means that the collision is perfectly inelastic. Thus, kinetic energy is not conserved, but momentum is. Thus, we use conservation of momentum to determine the final velocity of the system.

**Solution.** Treat the two particles as having identical masses $M$. Use the subscripts p, n, and d for proton, neutron, and deuteron, respectively. This is a one-dimensional problem, so we have

$$Mv_\text{p} - Mv_\text{n} = 2Mv_\text{d}$$

The masses divide out:

$$\begin{gathered} v_\text{p} - v_\text{n} = 2v_\text{d} \\ 7.0 \times 10^{6}\ \text{m/s} - 4.0 \times 10^{6}\ \text{m/s} = 2v_\text{d} \\ v_\text{d} = 1.5 \times 10^{6}\ \text{m/s} \end{gathered}$$

The velocity is thus $\vec{\mathbf{v}}_\text{d} = (1.5 \times 10^{6}\ \text{m/s})\hat{\mathbf{i}}$.

**Significance.** This is essentially how particle colliders like the Large Hadron Collider work: They accelerate particles up to very high speeds (large momenta), but in opposite directions. This maximizes the creation of so-called “daughter particles.”

*Source note:* the example leaves out the energy that is released when a deuteron forms, about 2.2 MeV by [the masses in NIST’s table of constants](https://physics.nist.gov/cuu/Constants/Table/allascii.txt). This energy leaves as a gamma ray, which carries momentum, so the velocity of the deuteron can differ from $1.5 \times 10^{6}$ m/s by up to about a quarter of that value.

**Example.** *Ice Hockey 2.* (This is a variation of an earlier example, *Ice Hockey 1* in [Section 9.3 Conservation of Linear Momentum](/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum/).)

Two ice hockey pucks of different masses are on a flat, horizontal hockey rink. The red puck has a mass of 15 grams, and is motionless; the blue puck has a mass of 12 grams, and is moving at 2.5 m/s to the left. It collides with the motionless red puck (shown in the figure below). If the collision is perfectly elastic, what are the final velocities of the two pucks?

{{< mediafigure src="physics-1/CNX_UPhysics_09_04_CollPuck" kind="diagram" alt="Two drawings, one above the other. In the top one, a red puck on the left is labeled 0 m/s and has no arrow, and a smaller blue puck on the right has a green arrow pointing left, toward the red puck, labeled 2.5 m/s. In the bottom one, both pucks stand farther to the left, the red puck still on the left, and each has a green arrow pointing left: the red puck’s is labeled vector v sub 1,f = ?, and the blue puck’s is labeled vector v sub 2,f = ?." >}}
Two different hockey pucks colliding. The top diagram shows the pucks the instant before the collision, and the bottom diagram shows the pucks the instant after the collision. The net external force is zero.
{{< /mediafigure >}}

*Source note:* the source’s caption has “the bottom diagram show the pucks”; the verb here is “shows”.

**Strategy.** We’re told that we have two colliding objects, and we’re told their masses and initial velocities; we’re asked for both final velocities. Conservation of momentum seems like a good strategy; define the system to be the two pucks. There is no friction, so we have a closed system. We have two unknowns (the two final velocities), but only one equation. The comment about the collision being perfectly elastic is the clue; it suggests that kinetic energy is also conserved in this collision. That gives us our second equation.

The initial momentum and initial kinetic energy of the system reside entirely and only in the second puck (the blue one); the collision transfers some of this momentum and energy to the first puck.

**Solution.** Conservation of momentum, in this case, reads

$$\begin{aligned} p_\text{i} &= p_\text{f} \\ m_2v_{2,\text{i}} &= m_1v_{1,\text{f}} + m_2v_{2,\text{f}} \end{aligned}$$

Conservation of kinetic energy reads

$$\begin{aligned} K_\text{i} &= K_\text{f} \\[6pt] \frac{1}{2}m_2v_{2,\text{i}}^2 &= \frac{1}{2}m_1v_{1,\text{f}}^2 + \frac{1}{2}m_2v_{2,\text{f}}^2 \end{aligned}$$

There are our two equations in two unknowns. The algebra is tedious but not terribly difficult; you definitely should work it through. The solution is

$$\begin{aligned} v_{1,\text{f}} &= \frac{(m_1 - m_2)v_{1,\text{i}} + 2m_2v_{2,\text{i}}}{m_1 + m_2} \\[6pt] v_{2,\text{f}} &= \frac{(m_2 - m_1)v_{2,\text{i}} + 2m_1v_{1,\text{i}}}{m_1 + m_2} \end{aligned}$$

Substituting with the given numbers where a positive direction is to the left, we obtain

$$\begin{aligned} v_{1,\text{f}} &= 2.22\ \frac{\text{m}}{\text{s}} \\[6pt] v_{2,\text{f}} &= -0.28\ \frac{\text{m}}{\text{s}} \end{aligned}$$

**Significance.** Notice that after the collision, the blue puck is moving to the right; its direction of motion was reversed. The red puck is now moving to the left.

*Source note:* the bottom drawing above has the blue puck’s arrow pointing to the left, the direction taken as positive. The solution’s negative sign says that this puck moves to the right. Since the blue puck is turned back, the red puck leaves with more than “some” of the momentum that the Strategy speaks of: 33.3 g·m/s, where the blue puck brought 30 g·m/s.

{{< selfcheck question="There is a possible mathematical second solution to the system of equations solved in the example above (because the energy equation is quadratic): $v_{1,\text{f}} = 0$, $v_{2,\text{f}}$ = 2.5 m/s. This solution is unacceptable on physical grounds; what’s wrong with it?" hint="Compare each puck’s velocity in this solution with its velocity before the collision." >}}
This solution represents the case in which no interaction takes place: the second puck misses the first puck and continues on with a velocity of 2.5 m/s to the left. This case offers no meaningful physical insights.

*Source note:* the source’s answer has the first puck and the second puck exchanged; in the example, the second puck is the one that moves before the collision.
===CHECKS===
this solution represents the case in which no interaction takes place
the second puck misses the first puck and continues on with a velocity of 2.5 m/s to the left
{{< /selfcheck >}}

*Source note:* the stem of the item above supplies one word that the source leaves out, and gives the second velocity the sign that the example’s positive direction gives it.

**Example.** *Thor vs. Iron Man.* The 2012 movie “The Avengers” has a scene where Iron Man and Thor fight. At the beginning of the fight, Thor throws his hammer at Iron Man, hitting him and throwing him slightly up into the air and against a small tree, which breaks. From the video, Iron Man is standing still when the hammer hits him. The distance between Thor and Iron Man is approximately 10 m, and the hammer takes about 1 s to reach Iron Man after Thor releases it. The tree is about 2 m behind Iron Man, which he hits in about 0.75 s. Also from the video, Iron Man’s trajectory to the tree is very close to horizontal. Assuming Iron Man’s total mass is 200 kg: (a) Estimate the mass of Thor’s hammer. (b) Estimate how much kinetic energy was lost in this collision.

**Strategy.** After the collision, Thor’s hammer is in contact with Iron Man for the entire time, so this is a perfectly inelastic collision. Thus, with the correct choice of a closed system, we expect momentum is conserved, but not kinetic energy. We use the given numbers to estimate the initial momentum, the initial kinetic energy, and the final kinetic energy. Because this is a one-dimensional problem, we can go directly to the scalar form of the equations.

**Solution.** (a) First, we posit conservation of momentum. For that, we need a closed system. The choice here is the system (hammer + Iron Man), from the time of collision to the moment just before Iron Man and the hammer hit the tree. Let:

- $M_\text{H}$ = mass of the hammer
- $M_\text{I}$ = mass of Iron Man
- $v_\text{H}$ = velocity of the hammer before hitting Iron Man
- $v$ = combined velocity of Iron Man + hammer after the collision

Again, Iron Man’s initial velocity was zero. Conservation of momentum here reads:

$$M_\text{H}v_\text{H} = (M_\text{H} + M_\text{I})v$$

We are asked to find the mass of the hammer, so we have

$$\begin{aligned} M_\text{H}v_\text{H} &= M_\text{H}v + M_\text{I}v \\[6pt] M_\text{H}(v_\text{H} - v) &= M_\text{I}v \\[6pt] M_\text{H} &= \frac{M_\text{I}v}{v_\text{H} - v} \\[6pt] &= \frac{(200\ \text{kg})\left(\frac{2\ \text{m}}{0.75\ \text{s}}\right)}{10\ \frac{\text{m}}{\text{s}} - \left(\frac{2\ \text{m}}{0.75\ \text{s}}\right)} \\[6pt] &= 73\ \text{kg} \end{aligned}$$

Considering the uncertainties in our estimates, this should be expressed with just one significant figure; thus, $M_\text{H}$ = $7 \times 10^{1}$ kg.

(b) The initial kinetic energy of the system, like the initial momentum, is all in the hammer:

$$\begin{aligned} K_\text{i} &= \frac{1}{2}M_\text{H}v_\text{H}^2 \\[6pt] &= \frac{1}{2}(72.73\ \text{kg})(10\ \text{m/s})^2 \\[6pt] &= 3{,}640\ \text{J} \end{aligned}$$

After the collision,

$$\begin{aligned} K_\text{f} &= \frac{1}{2}(M_\text{H} + M_\text{I})v^2 \\[6pt] &= \frac{1}{2}(72.73\ \text{kg} + 200\ \text{kg})(2.667\ \text{m/s})^2 \\[6pt] &= 970\ \text{J} \end{aligned}$$

Thus, there was a loss of $3{,}640\ \text{J} - 970\ \text{J} = 2{,}670\ \text{J}$.

*Source note:* the source works part (b) from the mass already rounded to 70 kg and prints 3500 J, 960 J, and 2540 J. Here part (b) prints the mass and the velocity with the digits that are carried, and only the results are rounded.

**Significance.** From other scenes in the movie, Thor apparently can control the hammer’s velocity with his mind. It is possible, therefore, that he mentally causes the hammer to maintain its initial velocity of 10 m/s while Iron Man is being driven backward toward the tree. If so, this would represent an external force on our system, so it would not be closed. Thor’s mental control of his hammer is beyond the scope of this book, however.

**Example.** *Analyzing a Car Crash.* At a stoplight, a small car (1200 kg) collides with a motionless large truck (3000 kg). The car comes to an instantaneous stop; the truck slides straight ahead, coming to a stop after sliding 10 meters. The measured coefficient of friction between the truck’s tires and the road was 0.62. How fast was the car moving at the moment of impact?

**Strategy.** At first it may seem we don’t have enough information to solve this problem. Although we know the initial speed of the truck, we don’t know the speed of the car (indeed, that’s what we’re asked to find), so we don’t know the initial momentum of the system. Similarly, we know the final speed of the car, but not the speed of the truck immediately after impact. The fact that the truck eventually slid to a speed of zero doesn’t help with the final momentum, since an external friction force caused that. Nor can we calculate an impulse, since we don’t know the collision time, or the amount of time the truck slid before stopping. A useful strategy is to impose a restriction on the analysis.

Suppose we define a system consisting of just the car and the truck. The momentum of this system isn’t conserved, because of the friction between the truck and the road. But if we *could* find the speed of the truck the instant after impact—before friction had any measurable effect on the truck—then we could consider the momentum of the system to be conserved, with that restriction.

Can we find the final speed of the truck? Yes; we invoke the work-energy theorem.

**Solution.** First, define some variables. Let:

- $M_\text{c}$ and $M_\text{T}$ be the masses of the car and truck, respectively
- $v_\text{T,i}$ and $v_\text{T,f}$ be the velocities of the truck before and after the collision, respectively
- $v_\text{c,i}$ and $v_\text{c,f}$ be the velocities of the car before and after the collision, respectively
- $K_\text{i}$ and $K_\text{f}$ be the kinetic energies of the truck immediately after the collision, and after the truck has stopped sliding (so $K_\text{f} = 0$).
- $d$ be the distance the truck slides after the collision before eventually coming to a stop.

Since we actually want the initial speed of the car, and since the car is not part of the work-energy calculation, let’s start with conservation of momentum. For the car + truck system, conservation of momentum reads

$$\begin{aligned} p_\text{i} &= p_\text{f} \\ M_\text{T}v_\text{T,i} + M_\text{c}v_\text{c,i} &= M_\text{T}v_\text{T,f} + M_\text{c}v_\text{c,f} \end{aligned}$$

Since the truck’s initial velocity was zero, as was the car’s final velocity, this simplifies to

$$v_\text{c,i} = \frac{M_\text{T}}{M_\text{c}}v_\text{T,f}$$

So now we need the truck’s speed immediately after impact. Recall that

$$W = \Delta K$$

where

$$\begin{aligned} \Delta K &= K_\text{f} - K_\text{i} \\[6pt] &= 0 - \frac{1}{2}M_\text{T}v_\text{T,f}^2 \end{aligned}$$

Also,

$$W = \vec{\mathbf{F}} \cdot \vec{\mathbf{d}} = Fd\cos\theta$$

The work is done over the distance the truck slides, which we’ve called $d$. Equating:

$$Fd\cos\theta = -\frac{1}{2}M_\text{T}v_\text{T,f}^2$$

Friction is the force on the truck that does the work to stop the sliding. With a level road, the friction force is

$$F = \mu_\text{k}M_\text{T}g$$

Since the angle between the directions of the friction force vector and the displacement $d$ is 180°, and $\cos(180^\circ) = -1$, we have

$$-(\mu_\text{k}M_\text{T}g)d = -\frac{1}{2}M_\text{T}v_\text{T,f}^2$$

(Notice that the truck’s mass divides out; evidently the mass of the truck doesn’t matter.)

Solving for the truck’s speed immediately after the collision gives

$$v_\text{T,f} = \sqrt{2\mu_\text{k}gd}$$

Substituting the given numbers:

$$\begin{aligned} v_\text{T,f} &= \sqrt{2(0.62)\left(9.81\ \frac{\text{m}}{\text{s}^2}\right)(10\ \text{m})} \\[6pt] &= 11.0\ \text{m/s} \end{aligned}$$

Now we can calculate the initial speed of the car:

$$\begin{aligned} v_\text{c,i} &= \left(\frac{3{,}000\ \text{kg}}{1{,}200\ \text{kg}}\right)\left(11.03\ \frac{\text{m}}{\text{s}}\right) \\[6pt] &= 27.6\ \text{m/s} \end{aligned}$$

**Significance.** This is an example of the type of analysis done by investigators of major car accidents. A great deal of legal and financial consequences depend on an accurate analysis and calculation of momentum and energy.

This collision converted some of the initial kinetic energy to other forms (presumably the deformation of the car and truck and some heat and sound):

$$\begin{aligned} K_\text{i} &= \frac{1}{2}(1{,}200\ \text{kg})(27.57\ \text{m/s})^2 \\[6pt] &= 4.6 \times 10^{5}\ \text{J} \end{aligned}$$

$$\begin{aligned} K_\text{f} &= \frac{1}{2}(3{,}000\ \text{kg})(11.03\ \text{m/s})^2 \\[6pt] &= 1.8 \times 10^{5}\ \text{J} \end{aligned}$$

Change in kinetic energy = $2.7 \times 10^{5}$ J

*Source note:* the source works the car’s speed and the energies from the truck’s speed rounded to 11.0 m/s, and prints 27.5 m/s and $4.5 \times 10^{5}$ J; with the digits carried they are 27.6 m/s and $4.6 \times 10^{5}$ J. The last line gives the size of the change, found from the energies before they are rounded; the kinetic energy decreases.

{{< selfcheck question="Suppose there had been no friction (the collision happened on ice); that would make $\mu_\text{k}$ zero, and thus $v_\text{T,f} = \sqrt{2\mu_\text{k}gd} = 0$, which is obviously wrong. What is the mistake in this conclusion?" hint="Look at each quantity under the square root, and ask whether it would stay the same on ice." >}}
If zero friction acts on the truck, then it will continue to slide indefinitely ($d \to \infty$), so we cannot use the work-energy theorem as is done in the example. Thus, we could not solve the problem from the information given.

*Source note:* the source’s answer speaks of the car; in the example, the truck is the vehicle that slides.
===CHECKS===
if zero friction acts on the truck, then it will continue to slide indefinitely
we cannot use the work-energy theorem as is done in the example
{{< /selfcheck >}}

*Source note:* the stem of the item above corrects one symbol that the source misprints.

## Subatomic Collisions and Momentum

Conservation of momentum is crucial to our understanding of atomic and subatomic particles because much of what we know about these particles comes from collision experiments.

At the beginning of the twentieth century, there was considerable interest in, and debate about, the structure of the atom. It was known that atoms contain two types of electrically charged particles: negatively charged electrons and positively charged protons. (The existence of an electrically neutral particle was suspected, but would not be confirmed until 1932.) The question was, how were these particles arranged in the atom? Were they distributed uniformly throughout the volume of the atom (as J.J. Thomson proposed), or arranged at the corners of regular polygons (which was Gilbert Lewis’ model), or rings of negative charge that surround the positively charged nucleus—rather like the planetary rings surrounding Saturn (as suggested by Hantaro Nagaoka), or something else?

The New Zealand physicist Ernest Rutherford (along with the German physicist Hans Geiger and the British physicist Ernest Marsden) performed the crucial experiment in 1909. They bombarded a thin sheet of gold foil with a beam of high-energy (that is, high-speed) alpha-particles (the nucleus of a helium atom). The alpha-particles collided with the gold atoms, and their subsequent velocities were detected and analyzed, using conservation of momentum and conservation of energy.

If the charges of the gold atoms were distributed uniformly (per Thomson), then the alpha-particles should collide with them and nearly all would be deflected through many angles, all small; the Nagaoka model would produce a similar result. If the atoms were arranged as regular polygons (Lewis), the alpha-particles would deflect at a relatively small number of angles.

*Source note:* four statements in the three paragraphs above differ from the papers of the time. Physicists knew of “positive electricity” in the atom, but not yet of protons. Lewis’s model puts the electrons at the corners of a cube, and he first published it in 1916 ([Lewis](https://www.chemteam.info/Chem-History/Lewis-1916/Lewis-1916.html)). Nagaoka’s atom has its attracting mass at the center, and Rutherford found that it would give practically the same chance of a large deflection as his own. The experiment counted the alpha-particles that struck a screen at each angle, by the flashes they made there; it did not measure their velocities ([Rutherford, 1911](https://www.chemteam.info/Chem-History/Rutherford-1911/Rutherford-1911.html)).

What *actually* happened is that nearly *none* of the alpha-particles were deflected. Those that were, were deflected at large angles, some close to 180°—those alpha-particles reversed direction completely (shown in the figure below). None of the existing atomic models could explain this. Eventually, Rutherford developed a model of the atom that was much closer to what we now have—again, using conservation of momentum and energy as his starting point.

{{< mediafigure src="physics-1/CNX_UPhysics_09_04_TvsR" kind="diagram" alt="Two columns of drawings, headed Thomson Model and Rutherford Model. At the top of each, six orange paths of α particles enter an atom from the left. In the Thomson atom, a uniform orange disk with electrons scattered through it, all six pass straight through. In the Rutherford atom, which has a nucleus at its center, four pass straight through, one bends slightly, and one turns back. Below, a beam strikes gold foil inside a ring-shaped screen: for Thomson, the expected result is one spot behind the foil; for Rutherford, the observed result is many spots." longdesc="The figure has two columns, each with an atom above and an experiment below, joined by a gray arrow that points down. Left column, Thomson Model: the atom is a solid orange disk with seven small blue balls spread through it, two of them labeled Electrons. Six horizontal orange arrows cross it from left to right without bending; the label reads “Alpha particles pass through undeflected.” Below it, a box labeled “Source of α particles” sends a beam through a gap in a ring-shaped screen to a sheet of gold foil at the center. Behind the foil the beam spreads very little and strikes the screen in one place; the label reads “Expected result: Particles detected in only one spot.” Right column, Rutherford Model: the atom is a pale disk with a dashed edge, six small blue balls, and a larger dark blue ball at its center, labeled Nucleus. Of six orange paths that enter from the left, the first, second, fifth, and sixth from the top go straight through. The third turns sharply just before the nucleus and leaves toward the upper left. The fourth passes just below the nucleus, bends slightly downward, and leaves on the right. The label reads “Some alpha particles are deflected.” Below it is the same source, gold foil, and screen. Eleven paths fan out behind the foil to eleven spots on the far side of the screen. Two more paths leave from the front of the foil: one runs to a spot on the left part of the screen, and one runs toward the near part of the screen, whose inner face is hidden. The label reads “Observed result: Particles detected in many spots.”" >}}
The Thomson and Rutherford models of the atom. The Thomson model predicted that nearly all of the incident alpha-particles would be scattered and at small angles. Rutherford and Geiger found that nearly none of the alpha particles were scattered, but those few that were deflected did so through very large angles. The results of Rutherford’s experiments were inconsistent with the Thomson model. Rutherford used conservation of momentum and energy to develop a new, and better model of the atom—the nuclear model.
{{< /mediafigure >}}

*Source note:* the paragraph above the drawing, and the caption, say that nearly none of the alpha-particles were deflected. It is large deflections that were rare: about 1 in 20,000 of the particles was turned through an average angle of 90 degrees ([Rutherford, 1911](https://www.chemteam.info/Chem-History/Rutherford-1911/Rutherford-1911.html)). For the Thomson model the drawing’s labels say “undeflected” and “only one spot,” where the text and the caption say, more exactly, that nearly all of the particles would be deflected through small angles.

## Summary

- An elastic collision is one that conserves kinetic energy.
- An inelastic collision does not conserve kinetic energy.
- Momentum is conserved regardless of whether or not kinetic energy is conserved.
- Analysis of kinetic energy changes and conservation of momentum together allow the final velocities to be calculated in terms of initial velocities and masses in one-dimensional, two-body collisions.

## Key terms

- **elastic** — collision that conserves kinetic energy.
- **explosion** — single object breaks up into multiple objects; kinetic energy is not conserved in explosions.
- **inelastic** — collision that does not conserve kinetic energy.
- **perfectly inelastic** — collision after which all objects are stuck together, moving with the same velocity; momentum is conserved, and the loss of kinetic energy is a maximum.

## Practice

### Identify the type of collision

{{< multiplechoice
  question="Two objects of equal mass are moving with equal and opposite velocities when they collide. Can all the kinetic energy be lost in the collision?"
  answer="yes"
  hint="Find the total momentum of the two objects, and ask what motion after the collision it allows."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Two objects of equal mass are moving with equal and opposite velocities when they collide. Can all the kinetic energy be lost in the collision? Give the reason for your answer." hint="Find the total momentum of the two objects, and ask what motion after the collision it allows." >}}
Yes, all the kinetic energy can be lost if the two masses come to rest due to the collision (i.e., they stick together).
===CHECKS===
all the kinetic energy can be lost if the two masses come to rest due to the collision
{{< /selfcheck >}}

{{< fillin
  question="A 35-kg child rides a relatively massless sled down a hill and then coasts along the flat section at the bottom, where a second 35-kg child jumps on the sled as it passes by her. If the speed of the sled is 3.5 m/s before the second child jumps on, what is its speed after she jumps on? Enter the speed in m/s."
  answer="1.8"
  accept="1.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.8\ \text{m/s}$"
  hint="Decide which type of collision this is, and write the conservation of momentum along the flat section."
>}}

### Correctly label a collision as elastic or inelastic

{{< fillin
  question="A 5.50-kg bowling ball moving at 9.00 m/s collides with a 0.850-kg bowling pin, which is scattered at an angle of $15.8^\circ$ to the initial direction of the bowling ball and with a speed of 15.0 m/s. Calculate the final velocity (magnitude and direction) of the bowling ball. Enter the magnitude of the final velocity in m/s."
  answer="6.80"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.80\ \text{m/s}$"
  hint="Write the conservation of momentum along the initial direction of the bowling ball and perpendicular to it."
>}}

{{< fillin
  question="A 5.50-kg bowling ball moving at 9.00 m/s collides with a 0.850-kg bowling pin, which is scattered at an angle of $15.8^\circ$ to the initial direction of the bowling ball and with a speed of 15.0 m/s. Calculate the final velocity (magnitude and direction) of the bowling ball. Take the angle at which the bowling pin is scattered to be positive. Enter the direction of the final velocity as an angle in degrees, measured from the initial direction of the bowling ball, between $-90^\circ$ and $90^\circ$."
  answer="-5.33"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-5.33^\circ$"
  hint="Write the conservation of momentum along the initial direction of the bowling ball and perpendicular to it."
>}}

{{< multiplechoice
  question="A 5.50-kg bowling ball moving at 9.00 m/s collides with a 0.850-kg bowling pin, which is scattered at an angle of $15.8^\circ$ to the initial direction of the bowling ball and with a speed of 15.0 m/s. Is the collision elastic?"
  answer="yes"
  hint="Find the ratio of the total kinetic energy before the collision to the total kinetic energy after it."
>}}
yes
no
{{< /multiplechoice >}}

### Use kinetic energy along with momentum and impulse to analyze a collision

{{< fillin
  question="A 90.0-kg ice hockey player hits a 0.150-kg puck, giving the puck a velocity of 45.0 m/s. If both are initially at rest and if the ice is frictionless, how far does the player recoil in the time it takes the puck to reach the goal 15.0 m away? Enter the distance in centimeters."
  answer="2.50"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.50\ \text{cm}$"
  hint="Write the conservation of momentum for the player and the puck, and find the time the puck takes."
>}}

{{< fillin
  question="In an elastic collision, a 400-kg bumper car collides directly from behind with a second, identical bumper car that is traveling in the same direction. The initial speed of the leading bumper car is 5.60 m/s and that of the trailing car is 6.00 m/s. Assuming that the mass of the drivers is much, much less than that of the bumper cars, what are their final speeds? Enter the final speed of the leading bumper car in m/s."
  answer="6.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.00\ \text{m/s}$"
  hint="Write the conservation of momentum and the conservation of kinetic energy for the two cars, and solve the two equations together."
>}}

{{< fillin
  question="In an elastic collision, a 400-kg bumper car collides directly from behind with a second, identical bumper car that is traveling in the same direction. The initial speed of the leading bumper car is 5.60 m/s and that of the trailing car is 6.00 m/s. Assuming that the mass of the drivers is much, much less than that of the bumper cars, what are their final speeds? Enter the final speed of the trailing bumper car in m/s."
  answer="5.60"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5.60\ \text{m/s}$"
  hint="Write the conservation of momentum and the conservation of kinetic energy for the two cars, and solve the two equations together."
>}}

{{< fillin
  question="An alpha particle (⁴He) undergoes an elastic collision with a stationary uranium nucleus (²³⁵U). What percent of the kinetic energy of the alpha particle is transferred to the uranium nucleus? Assume the collision is one-dimensional. (The masses of the alpha particle and the uranium nucleus are 4 u and 235 u, where u is the atomic mass unit.) Enter the percent of the kinetic energy as a number, without the percent sign."
  answer="6.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.6\%$"
  hint="Find the final velocity of a target at rest from the general solution in the example on the two hockey pucks, and compare the two kinetic energies as a ratio."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 9.4: Types of Collisions](https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols set as math in running text; the Problem-Solving Strategy rendered as a callout; the two references to numbered figures replaced by descriptions; two conditions in the list that tells kinds of collision apart and one word in the Problem-Solving Strategy corrected, each with a Source note; Source notes added on the list of kinds of interaction, on the energy released when a deuteron forms, on the structure of the atom and the experiment with gold foil, and on the drawing of that experiment; the four worked examples set as prose, each with its Strategy, Solution, and Significance, and the lettered parts of the example on Thor and Iron Man run into its paragraphs; in the example on the two hockey pucks, the verb “resides” made plural, the comma supplied in the subscript of one final velocity, one word of the figure’s caption corrected, with a Source note, the earlier example it varies named and linked, and a Source note added on the direction of an arrow in the figure and on the momentum transferred; in the example on Thor and Iron Man, the kinetic energies and the loss worked with the digits carried from the mass and the velocity, with a Source note; in the example on the car crash, a stray letter dropped from the list of variables, the car’s speed and the kinetic energies worked with the digits carried from the truck’s speed, and a Source note on both and on the sign of the change in kinetic energy; the display for the car’s speed and those for the two kinetic energies broken into two rows, with the units supplied in the last two, and those kinetic energies written $K$ where the source prints KE; the three figures re-encoded as WebP, with alt text written from the artwork and an extended description added to one; the two Check Your Understanding exercises carried as two self-checks at their source positions, without their label, their printed answers serving as the model answers rather than appearing as text; in the first of them, a missing word supplied and the sign of one velocity corrected in the stem, “this example” replaced by “the example above”, and the two pucks exchanged in the model answer, with Source notes; in the second, one subscript corrected in the stem and the vehicle named in the model answer corrected, with Source notes; the six end-of-section exercises the source keys (one Conceptual Question and five Problems) carried in the interactive Practice block as 10 items (seven fill-ins, two multiple-choice items, and one self-check), one item per lettered part and per quantity asked, each with the givens it needs, and the six exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter; a sentence asking for the reason added to the self-check on the two objects of equal mass; a sentence added to the question on the direction of the bowling ball, saying that the pin’s angle is taken as positive, which the source leaves open; the masses of the two nuclei added in parentheses to the question on the alpha particle; and answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers.</small>
