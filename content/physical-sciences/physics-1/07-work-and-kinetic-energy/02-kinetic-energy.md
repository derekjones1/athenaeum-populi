---
title: Kinetic Energy
description: >-
  The classical definition of kinetic energy for a particle and for a system
  of particles, its expression in terms of momentum, its dependence on the
  frame of reference, and the names given to its types — adapted from OpenStax
  University Physics Volume 1, Section 7.2.
source_section: "7.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the kinetic energy of a particle given its mass and its velocity or momentum
- Evaluate the kinetic energy of a body, relative to different frames of reference
{{< /callout >}}

It’s plausible to suppose that the greater the velocity of a body, the greater effect it could have on other bodies. This does not depend on the direction of the velocity, only its magnitude. At the end of the seventeenth century, a quantity was introduced into mechanics to explain collisions between two perfectly elastic bodies, in which one body makes a head-on collision with an identical body at rest. The first body stops, and the second body moves off with the initial velocity of the first body. (If you have ever played billiards or croquet, or seen a model of Newton’s Cradle, you have observed this type of collision.) The idea behind this quantity was related to the forces acting on a body and was referred to as “the energy of motion.” Later on, during the eighteenth century, the name **kinetic energy** was given to energy of motion.

*Source note:* the quantity introduced at the end of the seventeenth century was Leibniz’s *vis viva*, or “living force.” The name “kinetic energy” is William Thomson and P. G. Tait’s, from the nineteenth century, not the eighteenth ([Encyclopedia.com](https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/scientific-and-technical-understanding-energy)).

With this history in mind, we can now state the classical definition of kinetic energy. Note that when we say “classical,” we mean non-relativistic, that is, at speeds much less than the speed of light. At speeds comparable to the speed of light, the special theory of relativity requires a different expression for the kinetic energy of a particle, as discussed in “Relativity” in *University Physics Volume 3*.

Since objects (or systems) of interest vary in complexity, we first define the kinetic energy of a particle with mass $m$.

{{< titledbox title="Kinetic Energy" >}}
The kinetic energy of a particle is one-half the product of the particle’s mass $m$ and the square of its speed $v$:

$$K = \frac{1}{2}mv^2$$
{{< /titledbox >}}

We then extend this definition to any system of particles by adding up the kinetic energies of all the constituent particles:

$$K = \sum \frac{1}{2}mv^2$$

Note that just as we can express Newton’s second law in terms of either the rate of change of momentum or mass times the rate of change of velocity, so the kinetic energy of a particle can be expressed in terms of its mass and momentum ($\vec{\mathbf{p}} = m\vec{\mathbf{v}}$), instead of its mass and velocity. Since $v = p/m$, we see that

$$K = \frac{1}{2}m\left(\frac{p}{m}\right)^2 = \frac{p^2}{2m}$$

also expresses the kinetic energy of a single particle. Sometimes, this expression is more convenient to use than the definition in the box above.

The units of kinetic energy are mass times the square of speed, or kg·m²/s². But the units of force are mass times acceleration, kg·m/s², so the units of kinetic energy are also the units of force times distance, which are the units of work, or joules. You will see in the next section ([Section 7.3 Work-Energy Theorem](/physical-sciences/physics-1/07-work-and-kinetic-energy/03-work-energy-theorem/)) that work and kinetic energy have the same units, because they are different forms of the same, more general, physical property.

**Example.** *Kinetic Energy of an Object.* (a) What is the kinetic energy of an 80-kg athlete, running at 10 m/s? (b) The Chicxulub crater in Yucatan, one of the largest existing impact craters on Earth, is thought to have been created by an asteroid, traveling at 22 km/s and releasing $4.2 \times 10^{23}$ J of kinetic energy upon impact. What was its mass? (c) In nuclear reactors, thermal neutrons, traveling at about 2.2 km/s, play an important role. What is the kinetic energy of such a particle?

**Strategy.** To answer these questions, you can use the definition of kinetic energy in the box above. You also have to look up the [mass of a neutron](/physical-sciences/physics-1/appendices/c-fundamental-constants/).

**Solution.** Don’t forget to convert km into m to do these calculations, although, to save space, we omitted showing these conversions.

(a) $K = \frac{1}{2}(80\ \text{kg})(10\ \text{m/s})^2 = 4.0\ \text{kJ}$.

(b) $m = 2K/v^2 = 2(4.2 \times 10^{23}\ \text{J})/(22\ \text{km/s})^2 = 1.7 \times 10^{15}\ \text{kg}$.

(c) $K = \frac{1}{2}(1.675 \times 10^{-27}\ \text{kg})(2.2\ \text{km/s})^2 = 4.1 \times 10^{-21}\ \text{J}$.

*Source note:* the source prints $1.68 \times 10^{-27}$ kg for the mass of the neutron in part (c). The value here is the one that [Appendix C](/physical-sciences/physics-1/appendices/c-fundamental-constants/) gives, to four figures; the result is the same.

**Significance.** In this example, we used the way mass and speed are related to kinetic energy, and we encountered a very wide range of values for the kinetic energies. Different units are commonly used for such very large and very small values. The energy of the impactor in part (b) can be compared to the explosive yield of TNT and nuclear explosions, $1\ \text{megaton} = 4.18 \times 10^{15}\ \text{J}$. The Chicxulub asteroid’s kinetic energy was about a hundred million megatons. At the other extreme, the energy of a subatomic particle is expressed in electron-volts, $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$. The thermal neutron in part (c) has a kinetic energy of about one fortieth of an electron-volt.

{{< multiplechoice
  question="A car and a truck are each moving with the same kinetic energy. Assume that the truck has more mass than the car. Which has the greater speed?"
  answer="the car"
  hint="Write the definition of kinetic energy for each vehicle, and hold fixed the quantity that the question says is the same for both."
>}}
the car
the truck
{{< /multiplechoice >}}

{{< multiplechoice
  question="A car and a truck are each moving with the same speed. Assume that the truck has more mass than the car. Which has the greater kinetic energy?"
  answer="the truck"
  hint="Write the definition of kinetic energy for each vehicle, and hold fixed the quantity that the question says is the same for both."
>}}
the car
the truck
{{< /multiplechoice >}}

Because velocity is a relative quantity, you can see that the value of kinetic energy must depend on your frame of reference. You can generally choose a frame of reference that is suited to the purpose of your analysis and that simplifies your calculations. One such frame of reference is the one in which the observations of the system are made (likely an external frame). Another choice is a frame that is attached to, or moves with, the system (likely an internal frame). The equations for relative motion, discussed in the chapter on motion in two and three dimensions ([Section 4.5 Relative Motion in One and Two Dimensions](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/05-relative-motion-in-one-and-two-dimensions/)), provide a link to calculating the kinetic energy of an object with respect to different frames of reference.

**Example.** *Kinetic Energy Relative to Different Frames.* A 75.0-kg person walks down the central aisle of a subway car at a speed of 1.50 m/s relative to the car, whereas the train is moving at 15.0 m/s relative to the tracks. (a) What is the person’s kinetic energy relative to the car? (b) What is the person’s kinetic energy relative to the tracks? (c) What is the person’s kinetic energy relative to a frame moving with the person?

**Strategy.** Since speeds are given, we can use $\frac{1}{2}mv^2$ to calculate the person’s kinetic energy. However, in part (a), the person’s speed is relative to the subway car (as given); in part (b), it is relative to the tracks; and in part (c), it is zero. If we denote the car frame by C, the track frame by T, and the person by P, the relative velocities in part (b) are related by $\vec{\mathbf{v}}_\text{PT} = \vec{\mathbf{v}}_\text{PC} + \vec{\mathbf{v}}_\text{CT}$. We can assume that the central aisle and the tracks lie along the same line, but the direction the person is walking relative to the car isn’t specified, so we will give an answer for each possibility, $v_\text{PT} = v_\text{CT} \pm v_\text{PC}$, as shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_07_02_Train" kind="diagram" eager="true" alt="Two side views of a train car on a track. In each, a walking person is drawn over the side of the car, the head and upper body in front of a window and the legs, faded, below it, and a long green arrow labeled vector v sub CT points to the right, past the right end of the car. In (a), the person faces right, and a shorter green arrow labeled vector v sub PC points to the right. In (b), the person faces left, and the shorter arrow labeled vector v sub PC points to the left." >}}
The possible motions of a person walking in a train are (a) toward the front of the car and (b) toward the back of the car.
{{< /mediafigure >}}

**Solution.** (a) $K = \frac{1}{2}(75.0\ \text{kg})(1.50\ \text{m/s})^2 = 84.4\ \text{J}$.

(b) $v_\text{PT} = (15.0 \pm 1.50)\ \text{m/s}$. Therefore, the two possible values for kinetic energy relative to the track are

$$K = \frac{1}{2}(75.0\ \text{kg})(13.5\ \text{m/s})^2 = 6.83\ \text{kJ}$$

and

$$K = \frac{1}{2}(75.0\ \text{kg})(16.5\ \text{m/s})^2 = 10.2\ \text{kJ}$$

(c) In a frame where $v_\text{P} = 0$, $K = 0$ as well.

**Significance.** You can see that the kinetic energy of an object can have very different values, depending on the frame of reference. However, the kinetic energy of an object can never be negative, since it is the product of the mass and the square of the speed, both of which are always positive or zero.

*Source note:* the kinetic energy is one-half of the product of the mass and the square of the speed; the last sentence above leaves out the one-half.

{{< multiplechoice
  question="You are rowing a boat parallel to the banks of a river. Your kinetic energy relative to the banks is less than your kinetic energy relative to the water. Are you rowing with or against the current?"
  answer="against"
  hint="Compare your speed relative to the banks with your speed relative to the water, and ask how the motion of the water relates the two."
>}}
with
against
{{< /multiplechoice >}}

The kinetic energy of a particle is a single quantity, but the kinetic energy of a system of particles can sometimes be divided into various types, depending on the system and its motion. For example, if all the particles in a system have the same velocity, the system is undergoing translational motion and has translational kinetic energy. If an object is rotating, it could have rotational kinetic energy, or if it’s vibrating, it could have vibrational kinetic energy. The kinetic energy of a system, relative to an internal frame of reference, may be called internal kinetic energy. The kinetic energy associated with random molecular motion may be called thermal energy. These names will be used in later chapters of the book, when appropriate. Regardless of the name, every kind of kinetic energy is the same physical quantity, representing energy associated with motion.

**Example.** *Special Names for Kinetic Energy.* (a) A player lobs a mid-court pass with a 624-g basketball, which covers 15 m in 2 s. What is the basketball’s horizontal translational kinetic energy while in flight? (b) An average molecule of air, in the basketball in part (a), has a mass of 29 u, and an average speed of 500 m/s, relative to the basketball. There are about $3 \times 10^{23}$ molecules inside it, moving in random directions, when the ball is properly inflated. What is the average translational kinetic energy of the random motion of all the molecules inside, relative to the basketball? (c) How fast would the basketball have to travel relative to the court, as in part (a), so as to have a kinetic energy equal to the amount in part (b)?

*Source note:* the average kinetic energy of the molecules in part (b) follows from their root-mean-square speed, which is what 500 m/s is for air at about room temperature; their mean speed is somewhat lower.

**Strategy.** In part (a), first find the horizontal speed of the basketball and then use the definition of kinetic energy in terms of mass and speed, $K = \frac{1}{2}mv^2$. Then in part (b), convert unified units to kilograms and then use $K = \frac{1}{2}mv^2$ to get the average translational kinetic energy of one molecule, relative to the basketball. Then multiply by the number of molecules to get the total result. Finally, in part (c), we can substitute the amount of kinetic energy in part (b), and the mass of the basketball in part (a), into the definition $K = \frac{1}{2}mv^2$, and solve for $v$.

**Solution.** (a) The horizontal speed is (15 m)/(2 s), so the horizontal kinetic energy of the basketball is

$$\frac{1}{2}(0.624\ \text{kg})(7.5\ \text{m/s})^2 = 17.6\ \text{J}$$

(b) The average translational kinetic energy of a molecule is

$$\begin{aligned} &\frac{1}{2}(29\ \text{u})(1.66 \times 10^{-27}\ \text{kg/u})(500\ \text{m/s})^2 \\ &\quad = 6.02 \times 10^{-21}\ \text{J} \end{aligned}$$

and the total kinetic energy of all the molecules is

$$(3 \times 10^{23})(6.0175 \times 10^{-21}\ \text{J}) = 1.81\ \text{kJ}$$

(c) $v = \sqrt{2(1.805\ \text{kJ})/(0.624\ \text{kg})} = 76.1\ \text{m/s}$.

*Source note:* the source prints 1.80 kJ for the total kinetic energy of the molecules, and 76.0 m/s for the speed, which it computes from that rounded value. Here each value is given rounded where it is found, and where a later step computes with it, it is printed there with the digits carried; the two results are then 1.81 kJ and 76.1 m/s.

**Significance.** In part (a), this kind of kinetic energy can be called the horizontal kinetic energy of an object (the basketball), relative to its surroundings (the court). If the basketball were spinning, all parts of it would have not just the average speed, but it would also have rotational kinetic energy. Part (b) reminds us that this kind of kinetic energy can be called internal or thermal kinetic energy. Notice that this energy is about a hundred times the energy in part (a). How to make use of thermal energy will be the subject of the chapters on thermodynamics in *University Physics Volume 2*. In part (c), since the energy in part (b) is about 100 times that in part (a), the speed should be about 10 times as big, which it is (76 compared to 7.5 m/s).

## Summary

- The kinetic energy of a particle is the product of one-half its mass and the square of its speed, for non-relativistic speeds.
- The kinetic energy of a system is the sum of the kinetic energies of all the particles in the system.
- Kinetic energy is relative to a frame of reference, is always positive or zero, and is sometimes given special names for different types of motion.

*Source note:* in the last point above, the words “or zero” are added here; a body at rest in a frame of reference has no kinetic energy relative to that frame.

## Key terms

- **kinetic energy** — energy of motion, one-half an object’s mass times the square of its speed.

## Practice

### Calculate the kinetic energy of a particle given its mass and its velocity or momentum

{{< fillin
  question="One particle has mass $m$ and a second particle has mass $2m$. The second particle is moving with speed $v$ and the first with speed $2v$. How do their kinetic energies compare? Enter the ratio of the kinetic energy of the first particle to the kinetic energy of the second particle as a single number."
  answer="2"
  answerForm="whole-number"
  answerDisplay="$2$"
  hint="Write the definition of kinetic energy for each particle, with its own mass and its own speed in terms of $m$ and $v$."
>}}

{{< followup >}}
{{< selfcheck question="One particle has mass $m$ and a second particle has mass $2m$. The second particle is moving with speed $v$ and the first with speed $2v$. How do their kinetic energies compare? Give the reason for your answer." hint="Write the definition of kinetic energy for each particle, with its own mass and its own speed in terms of $m$ and $v$." >}}
The first particle has a kinetic energy of $4(\frac{1}{2}mv^2)$ whereas the second particle has a kinetic energy of $2(\frac{1}{2}mv^2)$, so the first particle has twice the kinetic energy of the second particle.
===CHECKS===
the first particle has a kinetic energy of 4(½mv²)
the second particle has a kinetic energy of 2(½mv²)
the first particle has twice the kinetic energy of the second particle
{{< /selfcheck >}}
{{< /followup >}}

{{< fillin
  question="How fast must a 3000-kg elephant move to have the same kinetic energy as a 65.0-kg sprinter running at 10.0 m/s? Enter the speed in m/s."
  answer="1.47"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.47\ \text{m/s}$"
  hint="Write the definition of kinetic energy for each of the two, and use what the question says about the two kinetic energies."
>}}

{{< selfcheck question="Discuss how the larger energies needed for the movement of larger animals would relate to metabolic rates." hint="Ask where an animal’s body gets the energy it needs to move, and what a metabolic rate measures." >}}
A good answer says that an animal’s body must supply the energy of its movement, and that a larger animal therefore needs a higher metabolic rate, the rate at which its whole body uses energy. Answers may vary.
===CHECKS===
an animal’s body must supply the energy of its movement
a larger animal therefore needs a higher metabolic rate
{{< /selfcheck >}}

{{< fillin
  question="Calculate the kinetic energy of a 2000.0-kg automobile moving at 100.0 km/h. Enter the kinetic energy in kilojoules."
  answer="771.6"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$771.6\ \text{kJ}$"
  hint="Use the definition of kinetic energy, which gives joules when the mass is in kilograms and the speed is in m/s."
>}}

{{< fillin
  question="Calculate the kinetic energy of an 80.-kg runner sprinting at 10. m/s. Enter the kinetic energy in kilojoules."
  answer="4.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.0\ \text{kJ}$"
  hint="Use the definition of kinetic energy, which gives joules when the mass is in kilograms and the speed is in m/s."
>}}

{{< fillin
  question="Calculate the kinetic energy of a $9.1 \times 10^{-31}$-kg electron moving at $2.0 \times 10^{7}$ m/s. Enter the kinetic energy in joules."
  answer="1.8\times10^{-16}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.8 \times 10^{-16}\ \text{J}$"
  hint="Use the definition of kinetic energy, which gives joules when the mass is in kilograms and the speed is in m/s."
>}}

{{< fillin
  question="An 8.0-g bullet has a speed of 800 m/s. What is its kinetic energy? Enter the kinetic energy in kilojoules."
  answer="2.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.6\ \text{kJ}$"
  hint="Use the definition of kinetic energy, with the mass in kilograms and the speed that the question describes in m/s."
>}}

{{< fillin
  question="An 8.0-g bullet has a speed of 800 m/s. What is its kinetic energy if the speed is halved? Enter the kinetic energy in joules."
  answer="640"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$640\ \text{J}$"
  hint="Use the definition of kinetic energy, with the mass in kilograms and the speed that the question describes in m/s."
>}}

### Evaluate the kinetic energy of a body, relative to different frames of reference

{{< multiplechoice
  question="Which kind of frame does the following most likely describe: “a frame that is attached to, or moves with, the system”?"
  answer="an internal frame"
  hint="Reread the paragraph on choosing a frame of reference, which names two choices, and ask where an observer at rest in each frame would be."
>}}
an external frame
an internal frame
{{< /multiplechoice >}}

{{< textin
  question="Complete the sentence from the example on the person walking in a subway car, on what stays true in every frame of reference: “However, the kinetic energy of an object can never be ________ ….”"
  answer="negative"
  accept="a negative number|less than zero|less than 0|below zero|below 0"
  hint="Reread the Significance of that example."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 7.2: Kinetic Energy](https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; one long display broken onto separate rows; the three worked examples set as prose, with the parts the source titles; the first part of the first example has the data of the fill-in on the runner and prints its answer, and both remain as the source has them; numbered references to equations and to the figure replaced by descriptions; the reference to the chapter on motion in two and three dimensions followed by the section meant, and the source’s “the next section” by its number and title, each linked to its page; the references to the chapters on relativity and on thermodynamics given with the volumes that hold them; the words “mass of a neutron” linked to Appendix C, the source linking nothing there; one misspelled word corrected in the sentence on classical speeds, and one missing word supplied in the sentence on subatomic particles; the mass of the neutron in the first example given as Appendix C has it, and in the last example the total kinetic energy of the molecules corrected, and two values printed with their carried digits where a later step computes with them, which changes the speed, each with a Source note; two words added to the last point of the Summary, with a Source note; Source notes added on the history of the name “kinetic energy,” on the one-half left out of a sentence in the Significance of the example on the subway car, and on the kind of average that the speed of the air molecules is; the two Check Your Understanding exercises carried as three multiple-choice items at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; the four end-of-section exercises the source keys (one Conceptual Question and three Problems) carried in the interactive Practice block as nine items (seven fill-ins and two self-checks), and the five exercises without a printed answer omitted; each exercise with lettered parts divided into one item per part, the lead-in on the automobile, the runner, and the electron restated in the singular, and the assumption about the two vehicles’ masses repeated in the second question on the car and the truck; a sentence added after each fill-in stem naming what to enter; the comparison of the two particles asked first as a ratio and then as a self-check, with a sentence asking for the reason added to that self-check’s stem, which appears only when the fill-in before it is answered correctly; in the model answer on metabolic rates, for which the source prints only that answers may vary, an opening sentence added that says what a good answer contains; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; two items added for the objective on frames of reference, which no keyed end-of-section exercise tests: a multiple-choice item on the paragraph about choosing a frame, and a text-recall item, a cloze on a sentence from the Significance of the example on the subway car, shortened; and the figure re-encoded as WebP, with alt text written from the artwork.</small>
