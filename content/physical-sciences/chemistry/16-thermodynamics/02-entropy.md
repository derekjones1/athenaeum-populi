---
title: Entropy
description: >-
  Entropy as a state function, its relation to the number of microstates of a
  system, and predicting the sign of the entropy change for chemical and
  physical processes — adapted from OpenStax Chemistry 2e, Section 16.2.
source_section: "16.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Define entropy
- Explain the relationship between entropy and the number of microstates
- Predict the sign of the entropy change for chemical and physical processes
{{< /callout >}}

In 1824, at the age of 28, Nicolas Léonard Sadi Carnot (shown in the figure below) published the results of an extensive study regarding the efficiency of steam heat engines. A later review of Carnot’s findings by Rudolf Clausius introduced a new thermodynamic property that relates the spontaneous heat flow accompanying a process to the temperature at which the process takes place. This new property was expressed as the ratio of the *reversible* heat ($q_\text{rev}$) and the kelvin temperature ($T$). In thermodynamics, a **reversible process** is one that takes place at such a slow rate that it is always at equilibrium and its direction can be changed (it can be “reversed”) by an infinitesimally small change in some condition. Note that the idea of a reversible process is a formalism required to support the development of various thermodynamic concepts; no real processes are truly reversible, rather they are classified as *irreversible*.

{{< mediafigure src="chemistry/CNX_Chem_16_03_Carnot" kind="photo" eager="true" alt="Two portraits side by side, labeled (a) and (b). In (a), a printed portrait of a young man with short, wavy dark hair, wearing a dark high-collared jacket with rows of small buttons. In (b), a black-and-white photograph of an older man with white hair and a white beard along his jaw, wearing a dark jacket over a dark necktie." >}}
(a) Nicolas Léonard Sadi Carnot’s research into steam-powered machinery and (b) Rudolf Clausius’s later study of those findings led to groundbreaking discoveries about spontaneous heat flow processes.
{{< /mediafigure >}}

*Source note:* the source’s caption spells the name “Nicholas”; the spelling here is the one this section’s text uses.

Similar to other thermodynamic properties, this new quantity is a state function, so its change depends only upon the initial and final states of a system. In 1865, Clausius named this property **entropy ($S$)** and defined its change for any process as the following:

$$\Delta S = \frac{q_\text{rev}}{T}$$

The entropy change for a real, irreversible process is then equal to that for the theoretical reversible process that involves the same initial and final states.

## Entropy and Microstates

Following the work of Carnot and Clausius, Ludwig Boltzmann developed a molecular-scale statistical model that related the entropy of a system to the *number of microstates* ($W$) possible for the system. A **microstate** is a specific configuration of all the locations and energies of the atoms or molecules that make up a system. The relation between a system’s entropy and the number of possible microstates is

$$S = k \ln W$$

where $k$ is the Boltzmann constant, $1.38 \times 10^{-23}$ J/K.

As for other state functions, the change in entropy for a process is the difference between its final ($S_\text{f}$) and initial ($S_\text{i}$) values:

$$\Delta S = S_\text{f} - S_\text{i} = k \ln W_\text{f} - k \ln W_\text{i} = k \ln \frac{W_\text{f}}{W_\text{i}}$$

For processes involving an increase in the number of microstates, $W_\text{f} > W_\text{i}$, the entropy of the system increases and $\Delta S$ > 0. Conversely, processes that reduce the number of microstates, $W_\text{f} < W_\text{i}$, yield a decrease in system entropy, $\Delta S$ < 0. This molecular-scale interpretation of entropy provides a link to the probability that a process will occur as illustrated in the next paragraphs.

Consider the general case of a system comprised of $N$ particles distributed among $n$ boxes. The number of microstates possible for such a system is $n^N$. For example, distributing four particles among two boxes will result in $2^4 = 16$ different microstates as illustrated in the figure below. Microstates with equivalent particle arrangements (not considering individual particle identities) are grouped together and are called *distributions*. The probability that a system will exist with its components in a given distribution is proportional to the number of microstates within the distribution. Since entropy increases logarithmically with the number of microstates, *the most probable distribution is therefore the one of greatest entropy*.

{{< mediafigure src="chemistry/CNX_Chem_16_02_Microstates" kind="diagram" alt="Five rows labeled (a) to (e), each of rectangles split into a left box and a right box, holding four balls: red, green, blue, and yellow. Row (a) has one rectangle with all four balls on the left. Row (b) has four rectangles, each with three balls on the left and one on the right, a different ball on the right each time. Row (c) has six rectangles, each with two balls in each box. Row (d) has four rectangles, each with one ball on the left and three on the right. Row (e) has one rectangle with all four balls on the right." longdesc="Each rectangle is listed as the balls in its left box, then the balls in its right box. Row (a): red, green, blue, yellow; none. Row (b): green, blue, yellow; red. Red, blue, yellow; green. Red, green, yellow; blue. Red, green, blue; yellow. Row (c): red, green; blue, yellow. Red, blue; green, yellow. Red, yellow; green, blue. Green, blue; red, yellow. Green, yellow; red, blue. Blue, yellow; red, green. Row (d): red; green, blue, yellow. Green; red, blue, yellow. Blue; red, green, yellow. Yellow; red, green, blue. Row (e): none; red, green, blue, yellow." >}}
The sixteen microstates associated with placing four particles in two boxes are shown. The microstates are collected into five distributions—(a), (b), (c), (d), and (e)—based on the numbers of particles in each box.
{{< /mediafigure >}}

For this system, the most probable distribution is (c), in which the particles are evenly distributed between the boxes, two particles in each box; it comprises six of the sixteen microstates. The probability of finding the system in this distribution is $\frac{6}{16}$ or $\frac{3}{8}$. The least probable distributions are those in which all four particles are in one box, (a) and (e), each with a probability of $\frac{1}{16}$. The probability of finding all particles in only one box (either the left box or right box) is then $\left(\frac{1}{16} + \frac{1}{16}\right) = \frac{2}{16}$ or $\frac{1}{8}$.

*Source note:* the source calls the most probable configuration “one of the six microstates” of distribution (c). Each of the sixteen microstates is equally probable; $\frac{3}{8}$ is the probability of the distribution.

As you add more particles to the system, the number of possible microstates increases exponentially ($2^N$). A macroscopic (laboratory-sized) system would typically consist of moles of particles ($N \sim 10^{23}$), and the corresponding number of microstates would be staggeringly huge. Regardless of the number of particles in the system, however, the distributions in which roughly equal numbers of particles are found in each box are always the most probable configurations.

This matter dispersal model of entropy is often described qualitatively in terms of the *disorder* of the system. By this description, the distributions in which all the particles are in a single box are the most ordered, thus possessing the least entropy. Distributions in which the particles are more evenly spread among the boxes are more disordered, possessing greater entropy.

*Source note:* the source gives these entropies to “microstates”. By $S = k \ln W$, an entropy belongs to a distribution and depends on how many microstates the distribution has.

The previous description of an ideal gas expanding into a vacuum (the figure of a gas spreading from one flask into a second, evacuated flask in [Section 16.1 Spontaneity](/physical-sciences/chemistry/16-thermodynamics/01-spontaneity/)) is a macroscopic example of this particle-in-a-box model. For this system, the most probable distribution is confirmed to be the one in which the matter is most uniformly dispersed or distributed between the two flasks. Initially, the gas molecules are confined to just one of the two flasks. Opening the valve between the flasks increases the volume available to the gas molecules and, correspondingly, the number of microstates possible for the system. Since $W_\text{f} > W_\text{i}$, the expansion process involves an increase in entropy ($\Delta S$ > 0) and is spontaneous.

A similar approach may be used to describe the spontaneous flow of heat. Consider a system consisting of two objects, each containing two particles, and two units of thermal energy (represented as “*”) in the figure below. The hot object is comprised of particles **A** and **B** and initially contains both energy units. The cold object is comprised of particles **C** and **D** and initially has no energy units. Distribution (a) shows the three microstates possible for the initial state of the system, with both units of energy contained within the hot object. If one of the two energy units is transferred, the result is distribution (b) consisting of four microstates. If both energy units are transferred, the result is distribution (c) consisting of three microstates. Thus, we may describe this system by a total of ten microstates. The probability that the heat does not flow when the two objects are brought into contact, that is, that the system remains in distribution (a), is $\frac{3}{10}$. More likely is the flow of heat to yield one of the other two distributions, the combined probability being $\frac{7}{10}$. The most likely result is the flow of heat to yield the uniform dispersal of energy represented by distribution (b), the probability of this configuration being $\frac{4}{10}$. This supports the common observation that placing hot and cold objects in contact results in spontaneous heat flow that ultimately equalizes the objects’ temperatures. And, again, this spontaneous process is also characterized by an increase in system entropy.

{{< mediafigure src="chemistry/CNX_Chem_16_03_Energy" kind="diagram" alt="Three rows labeled (a), (b), and (c), each of rectangles split into a left box holding the red letters A and B and a right box holding the blue letters C and D. Each rectangle has two black asterisks at the letters. Row (a) has three rectangles with both asterisks in the left box: two at A, one at A and one at B, two at B. Row (b) has four rectangles with one asterisk in each box: at A and C, A and D, B and C, B and D. Row (c) has three rectangles with both asterisks in the right box: two at C, one at C and one at D, two at D." >}}
This shows a microstate model describing the flow of heat from a hot object to a cold object. (a) Before the heat flow occurs, the object comprised of particles **A** and **B** contains both units of energy, as represented by a distribution of three microstates. (b) If the heat flow results in an even dispersal of energy (one energy unit transferred), a distribution of four microstates results. (c) If both energy units are transferred, the resulting distribution has three microstates.
{{< /mediafigure >}}

**Example.** *Determination of $\Delta S$.* Calculate the change in entropy for the process depicted below.

{{< mediafigure src="chemistry/CNX_Chem_16_03_Matter_img" kind="diagram" alt="A rectangle split into a left box and a right box, with red, green, blue, and yellow balls all in the left box, then an arrow pointing right to six rectangles, each with two balls in the left box and two in the right box, a different pair on the left in each." >}}
{{< /mediafigure >}}

**Solution.** The initial number of microstates is one, the final six:

$$\begin{aligned} \Delta S &= k \ln \frac{W_\text{c}}{W_\text{a}} \\[6pt] &= 1.38 \times 10^{-23}\ \text{J/K} \times \ln \frac{6}{1} \\[6pt] &= 2.47 \times 10^{-23}\ \text{J/K} \end{aligned}$$

The sign of this result is consistent with expectation; since there are more microstates possible for the final state than for the initial state, the change in entropy should be positive.

{{< fillin
  question="Consider the system shown in the figure of heat flow from a hot object to a cold object above. What is the change in entropy for the process where *all* the energy is transferred from the hot object (**AB**) to the cold object (**CD**)? Enter the entropy change in J/K."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J/K}$"
  hint="Count the microstates of the distribution before the transfer and of the distribution after it, then use the equation for the entropy change from the numbers of microstates."
>}}

## Predicting the Sign of $\Delta S$

The relationships between entropy, microstates, and matter/energy dispersal described previously allow us to make generalizations regarding the relative entropies of substances and to predict the sign of entropy changes for chemical and physical processes. Consider the phase changes illustrated in the figure below. In the solid phase, the atoms or molecules are restricted to nearly fixed positions with respect to each other and are capable of only modest oscillations about these positions. With essentially fixed locations for the system’s component particles, the number of microstates is relatively small. In the liquid phase, the atoms or molecules are free to move over and around each other, though they remain in relatively close proximity to one another. This increased freedom of motion results in a greater variation in possible particle locations, so the number of microstates is correspondingly greater than for the solid. As a result, $S_\text{liquid} > S_\text{solid}$ and the process of converting a substance from solid to liquid (melting) is characterized by an increase in entropy, $\Delta S$ > 0. By the same logic, the reciprocal process (freezing) exhibits a decrease in entropy, $\Delta S$ < 0.

{{< mediafigure src="chemistry/CNX_Chem_16_03_Entropies" kind="diagram" alt="Three stoppered flasks in a row, labeled below Crystalline solid, Liquid, and Gas. The left flask holds green spheres packed into a compact cube on its bottom; the middle flask holds green spheres scattered loosely over its bottom; the right flask holds green spheres spread through its whole volume, each trailing a faint streak. Between each pair of flasks a right-pointing arrow is labeled ΔS > 0, with a left-pointing arrow below it labeled ΔS < 0. A long arrow across the top points right, labeled Increasing entropy." >}}
The entropy of a substance increases ($\Delta S$ > 0) as it transforms from a relatively ordered solid, to a less-ordered liquid, and then to a still less-ordered gas. The entropy decreases ($\Delta S$ < 0) as the substance transforms from a gas to a liquid and then to a solid.
{{< /mediafigure >}}

Now consider the gaseous phase, in which a given number of atoms or molecules occupy a *much* greater volume than in the liquid phase. Each atom or molecule can be found in many more locations, corresponding to a much greater number of microstates. Consequently, for any substance, $S_\text{gas} > S_\text{liquid} > S_\text{solid}$, and the processes of vaporization and sublimation likewise involve increases in entropy, $\Delta S$ > 0. Likewise, the reciprocal phase transitions, condensation and deposition, involve decreases in entropy, $\Delta S$ < 0.

According to kinetic-molecular theory, the temperature of a substance is proportional to the average kinetic energy of its particles. Raising the temperature of a substance will result in more extensive vibrations of the particles in solids and more rapid translations of the particles in liquids and gases. At higher temperatures, the distribution of kinetic energies among the atoms or molecules of the substance is also broader (more dispersed) than at lower temperatures. Thus, the entropy for any substance increases with temperature (shown in the figure below).

{{< mediafigure src="chemistry/CNX_Chem_16_02_EntGraph" kind="diagram" alt="Two graphs side by side. The left graph plots fraction of molecules against kinetic energy, with no values marked: a curve labeled T₁ rises to a tall, narrow peak at low energy, and a curve labeled T₂ has a lower, broader peak farther right and a long tail; a label reads T₂ > T₁. The right graph plots entropy (S) against temperature (K) over three shaded bands, Solid, Liquid, and Gas from left to right: a red line rises gently from 0 across each band and jumps straight up at each band boundary, the jump into the gas band the larger." longdesc="Left graph: the vertical axis is labeled Fraction of molecules and the horizontal axis Kinetic energy; neither carries values. Two blue curves start at the origin. The curve labeled T₁ climbs steeply to a tall peak close to the vertical axis and falls back to the horizontal axis a little under halfway along it. The curve labeled T₂ rises more slowly, crosses the falling T₁ curve just before it reaches a peak about half as high, farther to the right, and tails off to the axis near the right end. The label T₂ > T₁ stands to the upper right of the T₂ peak. Right graph: the vertical axis is labeled Entropy (S) and the horizontal axis Temperature (K), each with 0 at the origin and no other value. Three shaded vertical bands of equal width are labeled across the top Solid (pink), Liquid (lavender), and Gas (pale green). A red line rises at a shallow slope from the origin across the Solid band, goes straight up at the Solid–Liquid boundary, where a tick is labeled Melting, rises at a shallow slope across the Liquid band, goes straight up by a larger step at the Liquid–Gas boundary, where a tick is labeled Boiling, and rises at a shallow slope into the Gas band." >}}
Entropy increases as the temperature of a substance is raised, which corresponds to the greater spread of kinetic energies. When a substance undergoes a phase transition, its entropy changes significantly.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Use this [interactive simulator](http://openstax.org/l/16freemotion) to visualize the dependence of particle location and freedom of motion on physical state and temperature for several different atoms and molecules.
{{< /callout >}}

The entropy of a substance is influenced by the structure of the particles (atoms or molecules) that comprise the substance. With regard to atomic substances, heavier atoms possess greater entropy at a given temperature than lighter atoms, which is a consequence of the relation between a particle’s mass and the spacing of quantized translational energy levels (a topic beyond the scope of this text). For molecules, greater numbers of atoms increase the number of ways in which the molecules can vibrate and thus the number of possible microstates and the entropy of the system.

Finally, variations in the types of particles affect the entropy of a system. Compared to a pure substance, in which all particles are identical, the entropy of a mixture of two or more different particle types is greater. This is because of the additional orientations and interactions that are possible in a system comprised of nonidentical components. For example, when a solid dissolves in a liquid, the particles of the solid experience both a greater freedom of motion and additional interactions with the solvent particles. This corresponds to a more uniform dispersal of matter and energy and a greater number of microstates. The process of dissolution therefore usually involves an increase in entropy, $\Delta S$ > 0.

*Source note:* the source states this without “usually”. The standard entropies of [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) give a decrease for the dissolution of some ionic solids; for $\ce{CaSO4(s) -> Ca^2+(aq) + SO4^2-(aq)}$ the ions’ standard entropies less the solid’s give $\Delta S^\circ = -55.2 + 20.1 - 106.5 = -141.6\ \text{J/K}$.

Considering the various factors that affect entropy allows us to make informed predictions of the sign of $\Delta S$ for various chemical and physical processes as illustrated in the example below.

**Example.** *Predicting the Sign of $\Delta S$.* Predict the sign of the entropy change for the following processes. Indicate the reason for each of your predictions.

(a) One mole liquid water at room temperature ⟶ one mole liquid water at 50 °C

(b) $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$

(c) $\ce{C6H6(l) + 15/2O2(g) ->}$ $\ce{6CO2(g) + 3H2O(l)}$

(d) $\ce{NH3(s) -> NH3(l)}$

**Solution.** (a) positive, temperature increases

(b) negative, reduction in the number of ions (particles) in solution, decreased dispersal of matter

(c) negative, net decrease in the amount of gaseous species

(d) positive, phase transition from solid to liquid, net increase in dispersal of matter

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{NaNO3(s) -> Na+(aq) + NO3-(aq)}$. Is the entropy change positive or negative?"
  answer="positive"
  hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{NaNO3(s) -> Na+(aq) + NO3-(aq)}$. Give the reason for your answer." hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Positive; The solid dissolves to give an increase of mobile ions in solution.
===CHECKS===
positive
the solid dissolves to give an increase of mobile ions in solution
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: the freezing of liquid water. Is the entropy change positive or negative?"
  answer="negative"
  hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: the freezing of liquid water. Give the reason for your answer." hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Negative; The liquid becomes a more ordered solid.
===CHECKS===
negative
the liquid becomes a more ordered solid
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{CO2(s) -> CO2(g)}$. Is the entropy change positive or negative?"
  answer="positive"
  hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{CO2(s) -> CO2(g)}$. Give the reason for your answer." hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Positive; The relatively ordered solid becomes a gas.
===CHECKS===
positive
the relatively ordered solid becomes a gas
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$. Is the entropy change positive or negative?"
  answer="positive"
  hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$. Give the reason for your answer." hint="Compare how dispersed the matter is before and after the process: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Positive; There is a net increase in the amount of gaseous species.
===CHECKS===
positive
there is a net increase in the amount of gaseous species
{{< /selfcheck >}}

## Summary

- Entropy ($S$) is a state function that can be related to the number of microstates for a system (the number of ways the system can be arranged) and to the ratio of reversible heat to kelvin temperature. It may be interpreted as a measure of the dispersal or distribution of matter and/or energy in a system, and it is often described as representing the “disorder” of the system.
- For a given substance, entropy depends on phase with $S_\text{solid} < S_\text{liquid} < S_\text{gas}$. For different substances in the same physical state at a given temperature, entropy is typically greater for heavier atoms or more complex molecules. Entropy increases when a system is heated and usually when solutions form. Using these guidelines, the sign of entropy changes for some chemical reactions and physical changes may be reliably predicted.

## Key equations

- $$\Delta S = \frac{q_\text{rev}}{T}$$
- $S = k \ln W$
- $$\Delta S = k \ln \frac{W_\text{f}}{W_\text{i}}$$

## Key terms

- **entropy ($S$)** — state function that is a measure of the matter and/or energy dispersal within a system, determined by the number of system microstates; often described as a measure of the disorder of the system.
- **microstate** — possible configuration or arrangement of matter and energy within a system.
- **reversible process** — process that takes place so slowly as to be capable of reversing direction in response to an infinitesimally small change in conditions; hypothetical construct that can only be approximated by real processes.

## Practice

### Define entropy

{{< textin
  question="Complete the sentence from the opening paragraphs of the section, about entropy: “Similar to other thermodynamic properties, this new quantity is a ________, so its change depends only upon the initial and final states of a system.”"
  answer="state function"
  hint="Reread the paragraph that follows the portraits of Carnot and Clausius."
>}}

{{< textin
  question="In thermodynamics, a reversible process is one that takes place at such a slow rate that it is always at ________ and its direction can be changed (it can be “reversed”) by an infinitesimally small change in some condition."
  answer="equilibrium"
  hint="Reread the opening paragraph of the section, where Clausius’s ratio of heat to temperature is introduced."
>}}

### Explain the relationship between entropy and the number of microstates

{{< fillin
  question="In the figure of the sixteen microstates of four particles in two boxes above, all of the possible distributions and microstates are shown for four different particles shared between two boxes. Determine the entropy change, $\Delta S$, for the system when it is converted from distribution (b) to distribution (d). Enter the entropy change in J/K."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J/K}$"
  hint="Count the microstates in each of the two distributions, then use the equation for the entropy change from the numbers of microstates."
>}}

{{< fillin
  question="Consider a system similar to the one in the figure of the sixteen microstates of four particles in two boxes above, except that it contains six particles instead of four. What is the probability of having all the particles in only one of the two boxes in this case? Enter the exact probability for the six-particle system as a fraction or a decimal, without rounding."
  answer="0.03125"
  answerForm="decimal-or-fraction"
  answerDisplay="$\frac{1}{32}$"
  hint="Find the number of microstates for six particles in two boxes from the general expression for $N$ particles in $n$ boxes, then count the microstates with every particle in one box."
>}}

{{< selfcheck question="Consider a system similar to the one in the figure of the sixteen microstates of four particles in two boxes above, except that it contains six particles instead of four. What is the probability of having all the particles in only one of the two boxes in this case? Compare this with the similar probability for the system of four particles that we have derived to be equal to $\frac{1}{8}$. What does this comparison tell us about even larger systems?" hint="Find the number of microstates for six particles in two boxes from the general expression for $N$ particles in $n$ boxes, then count the microstates with every particle in one box." >}}
The probability for all the particles to be on one side is $\frac{1}{32}$. This probability is noticeably lower than the $\frac{1}{8}$ result for the four-particle system. The conclusion we can make is that the probability for all the particles to stay in only one part of the system will decrease rapidly as the number of particles increases, and, for instance, the probability for all molecules of gas to gather in only one side of a room at room temperature and pressure is negligible since the number of gas molecules in the room is very large.
===CHECKS===
this probability is noticeably lower than the 1/8 result for the four-particle system
the probability for all the particles to stay in only one part of the system will decrease rapidly as the number of particles increases
the probability for all molecules of gas to gather in only one side of a room at room temperature and pressure is negligible
{{< /selfcheck >}}

{{< fillin
  question="Consider the system shown in the figure of heat flow from a hot object to a cold object above. What is the change in entropy for the process where the energy is initially associated with particles A and B (one unit of energy on particle A and one on particle B), and the energy is distributed between two particles in different boxes (one in A-B, the other in C-D)? Enter the entropy change in J/K."
  answer="1.91\times10^{-23}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+1.91 \times 10^{-23}\ \text{J/K}$"
  hint="Count the initial and final states, then use the equation for the entropy change from the numbers of microstates."
>}}

### Predict the sign of the entropy change for chemical and physical processes

{{< selfcheck question="At room temperature, the entropy of the halogens increases from I₂ to Br₂ to Cl₂. Explain." hint="Weigh the factors that affect entropy in the subsection on predicting its sign, and ask which of them can outweigh the others." >}}
The masses of these molecules would suggest the opposite trend in their entropies. The observed trend is a result of the more significant variation of entropy with a physical state. At room temperature, I₂ is a solid, Br₂ is a liquid, and Cl₂ is a gas.
===CHECKS===
the masses of these molecules would suggest the opposite trend in their entropies
at room temperature, I₂ is a solid, Br₂ is a liquid, and Cl₂ is a gas
{{< /selfcheck >}}

{{< multiplechoice
  question="Indicate which substance in the following pair has the higher entropy value: C₂H₅OH(*l*) or C₃H₇OH(*l*)."
  answer="C₃H₇OH(*l*)"
  hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is."
>}}
C₂H₅OH(*l*)
C₃H₇OH(*l*)
{{< /multiplechoice >}}

{{< selfcheck question="Indicate which substance in the following pair has the higher entropy value: C₂H₅OH(*l*) or C₃H₇OH(*l*). Give the reason for your answer." hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is." >}}
C₃H₇OH(*l*) as it is a larger molecule (more complex and more massive), and so more microstates describing its motions are available at any given temperature.
===CHECKS===
C₃H₇OH(l)
it is a larger molecule (more complex and more massive)
more microstates describing its motions are available at any given temperature
{{< /selfcheck >}}

{{< multiplechoice
  question="Indicate which substance in the following pair has the higher entropy value: C₂H₅OH(*l*) or C₂H₅OH(*g*)."
  answer="C₂H₅OH(*g*)"
  hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is."
>}}
C₂H₅OH(*l*)
C₂H₅OH(*g*)
{{< /multiplechoice >}}

{{< selfcheck question="Indicate which substance in the following pair has the higher entropy value: C₂H₅OH(*l*) or C₂H₅OH(*g*). Give the reason for your answer." hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is." >}}
C₂H₅OH(*g*) as it is in the gaseous state.
===CHECKS===
C₂H₅OH(g)
it is in the gaseous state
{{< /selfcheck >}}

{{< multiplechoice
  question="Indicate which substance in the following pair has the higher entropy value: 2H(*g*) or H(*g*)."
  answer="2H(*g*)"
  hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is."
>}}
2H(*g*)
H(*g*)
{{< /multiplechoice >}}

{{< selfcheck question="Indicate which substance in the following pair has the higher entropy value: 2H(*g*) or H(*g*). Give the reason for your answer." hint="Weigh the factors that affect entropy in the subsection on predicting its sign — the physical state and the size and complexity of the particles — and ask whether entropy depends on how much substance there is." >}}
2H(*g*), since entropy is an extensive property, and so two H atoms (or two moles of H atoms) possess twice as much entropy as one atom (or one mole of atoms).
===CHECKS===
2H(g)
entropy is an extensive property
two H atoms (or two moles of H atoms) possess twice as much entropy as one atom (or one mole of atoms)
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{Na+(aq) + Cl-(aq) -> NaCl(s)}$. Is the entropy change positive or negative?"
  answer="negative"
  hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{Na+(aq) + Cl-(aq) -> NaCl(s)}$. Give the reason for your answer." hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Negative. The relatively ordered solid precipitating decreases the number of mobile ions in solution.
===CHECKS===
negative
the relatively ordered solid precipitating decreases the number of mobile ions in solution
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{2Fe(s) + 3/2O2(g) -> Fe2O3(s)}$. Is the entropy change positive or negative?"
  answer="negative"
  hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{2Fe(s) + 3/2O2(g) -> Fe2O3(s)}$. Give the reason for your answer." hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Negative. There is a net loss of one and a half moles of gas from reactants to products.
===CHECKS===
negative
there is a net loss of one and a half moles of gas from reactants to products
{{< /selfcheck >}}

*Source note:* the equation in the question above and the amount of gas in its model answer differ from the source’s print.

{{< multiplechoice
  question="Predict the sign of the entropy change for the following process: $\ce{2C6H14(l) + 19O2(g) -> 14H2O(g) + 12CO2(g)}$. Is the entropy change positive or negative?"
  answer="positive"
  hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="Predict the sign of the entropy change for the following process: $\ce{2C6H14(l) + 19O2(g) -> 14H2O(g) + 12CO2(g)}$. Give the reason for your answer." hint="Compare how dispersed the matter is in the reactants and in the products: the phase of each substance, any ions in solution, and the amount of gas on each side." >}}
Positive. There is a net increase of seven moles of gas from reactants to products.
===CHECKS===
positive
there is a net increase of seven moles of gas from reactants to products
{{< /selfcheck >}}

{{< textin
  question="Write the balanced chemical equation for the combustion of benzene, C₆H₆(*l*), to give carbon dioxide and water vapor. Enter the balanced equation with the smallest whole-number coefficients."
  answer="2C₆H₆(l) + 15O₂(g) ⟶ 6H₂O(g) + 12CO₂(g)"
  answerForm="equation"
  hint="Balance carbon and hydrogen first, then oxygen."
>}}

{{< multiplechoice
  question="Write the balanced chemical equation for the combustion of benzene, C₆H₆(*l*), to give carbon dioxide and water vapor. Would you expect $\Delta S$ to be positive or negative in this process?"
  answer="positive"
  hint="Count the moles of gas on each side of the balanced equation."
>}}
positive
negative
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 16.2: Entropy](https://openstax.org/books/chemistry-2e/pages/16-2-entropy) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the source’s reactions typeset as chemical equations and its equations as KaTeX math, and the solution line of the first worked example broken into aligned rows to fit the column; cross-references to the figures written as “the figure below” or “shown in the figure below”, the reference to the gas-expansion figure of Section 16.1 written out in words, and the reference to the second worked example by its number written as “the example below”; each reference to another section of this book linked to that section’s page; the portraits caption’s spelling of Carnot’s first name made the one this section’s text uses, with a Source note; every figure re-encoded as WebP and marked as a photo or a diagram, its alt text written from the artwork, with extended descriptions for the microstates figure and the pair of graphs, and the image in the first worked example given a margin and shown without a caption, as the source prints none; the two worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text — one fill-in, with a sentence added after its stem naming the quantity to enter, and four multiple-choice items, each followed by a self-check carrying the source’s reason, the lead-in restated in the singular for its one process, and the question “Is the entropy change positive or negative?” added after each multiple-choice stem, and the source’s request for a reason carried by the sentence “Give the reason for your answer.” at the end of each self-check; the three key equations listed as math; the 7 end-of-section exercises the source keys adapted into the interactive Practice block as 19 items (3 fill-ins, 7 multiple-choice items, 8 self-checks, and 1 equation text-recall item), one item per lettered part, with a sentence added after each fill-in stem saying what to enter, and each choice of the two three-part exercises followed by a self-check carrying the source’s reason; the references to the microstates and heat-flow figures in the stems written as describing phrases; the lead-in of each lettered part restated in the singular for its one part, its request for an explanation or a reason carried by the sentence “Give the reason for your answer.” at the end of each self-check, and each sign choice closing with the question “Is the entropy change positive or negative?”; the six-particle probability exercise asked first as a fill-in for its first question, its added sentence asking for the exact value, then as a self-check carrying the whole exercise; the benzene exercise asked as an equation text-recall item for its first sentence, with a sentence added saying what to enter and in what coefficients, then as a multiple-choice item for the sign, the equation keyed in whole-number coefficients where the source’s answer writes a decimal coefficient; the second worked example prints the combustion of benzene that the benzene exercise’s equation item asks for, which remains as the source asks it; the iron part’s equation printed with the formula of iron(III) oxide and its model answer’s amount of gas made to match that equation, with a Source note, where the source’s equation does not balance; the stem of the heat-flow exercise on particles A and B given a parenthesis saying which initial state the source’s answer counts; the 7 exercises the source prints no answer for are omitted; small wording corrections: “distributions” for “distribution” after “the other two”, “and initially has” for “, which initially has” in the sentence on the cold object, a comma for the “and” before “as represented” in the caption of the heat-flow figure, “this” added before “interactive simulator”, “affect” for “affects” in the sentence on types of particles, and “in this case” for “in the case” in the six-particle exercise; three statements corrected, each with a Source note: the paragraph on the most probable arrangement of four particles in two boxes, which the source describes as one of the six microstates of the even distribution rather than as that distribution, the two sentences on order and disorder, which give to microstates the entropy that belongs to distributions, and the sentence on dissolution, with the matching Summary sentence, which the source states without “usually”, against the standard entropies of Appendix G, the reference to Appendix G linked to its page in this book; and two text-recall items added to the first objective’s group, which no keyed exercise reaches, to bring it to the practice floor: a cloze on the body sentence that follows the portraits figure and a cloze on the body sentence that defines a reversible process.</small>
