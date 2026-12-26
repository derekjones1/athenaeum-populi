---
title: Free Energy
description: >-
  Gibbs free energy and its relation to spontaneity, free energy changes from
  free energies of formation or from enthalpies and entropies, the temperature
  dependence of spontaneity, and the relation between standard free energy
  changes and equilibrium constants — adapted from OpenStax Chemistry 2e,
  Section 16.4.
source_section: "16.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Define Gibbs free energy, and describe its relation to spontaneity
- Calculate free energy change for a process using free energies of formation for its reactants and products
- Calculate free energy change for a process using enthalpies of formation and the entropies for its reactants and products
- Explain how temperature affects the spontaneity of some processes
- Relate standard free energy changes to equilibrium constants
{{< /callout >}}

One of the challenges of using the second law of thermodynamics to determine if a process is spontaneous is that it requires measurements of the entropy change for the system *and* the entropy change for the surroundings. An alternative approach involving a new thermodynamic property defined in terms of system properties only was introduced in the late nineteenth century by American mathematician Josiah Willard Gibbs. This new property is called the **Gibbs free energy ($G$)** (or simply the *free energy*), and it is defined in terms of a system’s enthalpy and entropy as the following:

$$G = H - TS$$

Free energy is a state function, and at constant temperature and pressure, the **free energy change ($\Delta G$)** may be expressed as the following:

$$\Delta G = \Delta H - T\Delta S$$

(For simplicity’s sake, the subscript “sys” will be omitted henceforth.)

The relationship between this system property and the spontaneity of a process may be understood by recalling the previously derived second law expression ([Section 16.3 The Second and Third Laws of Thermodynamics](/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics/)):

$$\Delta S_\text{univ} = \Delta S + \frac{q_\text{surr}}{T}$$

The first law requires that $q_\text{surr} = -q_\text{sys}$, and at constant pressure $q_\text{sys} = \Delta H$, so this expression may be rewritten as:

$$\Delta S_\text{univ} = \Delta S - \frac{\Delta H}{T}$$

Multiplying both sides of this equation by $-T$, and rearranging yields the following:

$$-T\Delta S_\text{univ} = \Delta H - T\Delta S$$

Comparing this equation to the previous one for free energy change shows the following relation:

$$\Delta G = -T\Delta S_\text{univ}$$

The free energy change is therefore a reliable indicator of the spontaneity of a process, being directly related to the previously identified spontaneity indicator, $\Delta S_\text{univ}$ ([Section 16.3 The Second and Third Laws of Thermodynamics](/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics/)). The table below summarizes the relation between the spontaneity of a process and the arithmetic signs of these indicators.

**Relation between Process Spontaneity and Signs of Thermodynamic Properties**

| Entropy change of the universe | Free energy change | Process |
|---|---|---|
| $\Delta S_\text{univ}$ > 0 | $\Delta G$ < 0 | spontaneous |
| $\Delta S_\text{univ}$ < 0 | $\Delta G$ > 0 | nonspontaneous |
| $\Delta S_\text{univ}$ = 0 | $\Delta G$ = 0 | at equilibrium |

## What’s “Free” about $\Delta G$?

In addition to indicating spontaneity, the free energy change also provides information regarding the amount of useful work ($w$) that may be accomplished by a spontaneous process. Although a rigorous treatment of this subject is beyond the scope of an introductory chemistry text, a brief discussion is helpful for gaining a better perspective on this important thermodynamic property.

For this purpose, consider a spontaneous, exothermic process that involves a decrease in entropy. The free energy change, as defined by

$$\Delta G = \Delta H - T\Delta S$$

may be interpreted as representing the difference between the enthalpy change of the process, $\Delta H$, and the energy lost to the surroundings, $T\Delta S$. The difference between the energy produced and the energy lost is the energy available (or “free”) to do useful work by the process, $\Delta G$. If the process somehow could be made to take place under conditions of thermodynamic reversibility, the amount of work that could be done would be maximal:

$$\Delta G = w_\text{max}$$

where $w_\text{max}$ refers to all types of work except expansion (pressure-volume) work.

However, as noted previously in this chapter ([Section 16.2 Entropy](/physical-sciences/chemistry/16-thermodynamics/02-entropy/)), such conditions are not realistic. In addition, the technologies used to extract work from a spontaneous process (e.g., batteries) are never 100% efficient, and so the work done by these processes is always less than the theoretical maximum. Similar reasoning may be applied to a nonspontaneous process, for which the free energy change represents the *minimum* amount of work that must be done *on* the system to carry out the process.

## Calculating Free Energy Change

Free energy is a state function, so its value depends only on the conditions of the initial and final states of the system. A convenient and common approach to the calculation of free energy changes for physical and chemical reactions is by use of widely available compilations of standard state thermodynamic data. One method involves the use of standard enthalpies and entropies to compute **standard free energy changes, $\Delta G^\circ$**, according to the following relation.

$$\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$$

**Example.** *Using Standard Enthalpy and Entropy Changes to Calculate $\Delta G^\circ$.* Use standard enthalpy and entropy data from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to calculate the standard free energy change for the vaporization of water at room temperature (298 K). What does the computed value for $\Delta G^\circ$ say about the spontaneity of this process?

**Solution.** The process of interest is the following:

$$\ce{H2O(l) -> H2O(g)}$$

The standard change in free energy may be calculated using the following equation:

$$\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$$

From [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/):

| Substance | $\Delta H^\circ_\text{f}$ (kJ/mol) | $S^\circ$ (J/(mol K)) |
|---|---|---|
| H₂O(*l*) | −285.83 | 70.0 |
| H₂O(*g*) | −241.82 | 188.8 |

Using the appendix data to calculate the standard enthalpy and entropy changes yields:

$$\begin{aligned} \Delta H^\circ &= \Delta H^\circ_\text{f}(\ce{H2O(g)}) - \Delta H^\circ_\text{f}(\ce{H2O(l)}) \\ &= [-241.82 - (-285.83)]\ \text{kJ/mol} = 44.01\ \text{kJ} \end{aligned}$$

$$\begin{aligned} \Delta S^\circ &= 1\ \text{mol} \times S^\circ(\ce{H2O(g)}) - 1\ \text{mol} \times S^\circ(\ce{H2O(l)}) \\ &= (1\ \text{mol})188.8\ \text{J/mol}\cdot\text{K} - (1\ \text{mol})70.0\ \text{J/mol K} \\ &= 118.8\ \text{J/K} \end{aligned}$$

Substitution into the standard free energy equation yields:

$$\begin{aligned} \Delta G^\circ &= \Delta H^\circ - T\Delta S^\circ \\[6pt] &= 44.01\ \text{kJ} - (298\ \text{K} \times 118.8\ \text{J/K}) \times \frac{1\ \text{kJ}}{1{,}000\ \text{J}} \\[6pt] &= 44.01\ \text{kJ} - 35.40\ \text{kJ} = 8.6\ \text{kJ} \end{aligned}$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

At 298 K (25 °C) $\Delta G^\circ$ > 0, so boiling is nonspontaneous (*not* spontaneous).

{{< fillin
  question="Use standard enthalpy and entropy data from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to calculate the standard free energy change for the reaction shown here (298 K). $\ce{C2H6(g) -> H2(g) + C2H4(g)}$. Enter the standard free energy change in kJ/mol."
  answer="100.4"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+100.4\ \text{kJ/mol}$"
  hint="Find the standard enthalpy and entropy changes from the values in Appendix G, then use the equation for the standard free energy change, as the example does."
>}}

{{< multiplechoice
  question="Use standard enthalpy and entropy data from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to calculate the standard free energy change for the reaction shown here (298 K). What does the computed value for $\Delta G^\circ$ say about the spontaneity of this process? $\ce{C2H6(g) -> H2(g) + C2H4(g)}$. Is the process spontaneous or nonspontaneous?"
  answer="nonspontaneous"
  hint="Find the standard enthalpy and entropy changes from the values in Appendix G, then use the equation for the standard free energy change, as the example does."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for the standard free energy change; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

The standard free energy change for a reaction may also be calculated from **standard free energy of formation $\Delta G^\circ_\text{f}$** values of the reactants and products involved in the reaction. The standard free energy of formation is the free energy change that accompanies the formation of one mole of a substance from its elements in their standard states. Similar to the standard enthalpy of formation, $\Delta G^\circ_\text{f}$ is by definition zero for elemental substances in their standard states. The approach used to calculate $\Delta G^\circ$ for a reaction from $\Delta G^\circ_\text{f}$ values is the same as that demonstrated previously for enthalpy and entropy changes. For the reaction

$$m\text{A} + n\text{B} \longrightarrow x\text{C} + y\text{D}$$

the standard free energy change at room temperature may be calculated as

$$\begin{aligned} \Delta G^\circ &= \sum \nu \Delta G^\circ_\text{f}(\text{products}) - \sum \nu \Delta G^\circ_\text{f}(\text{reactants}) \\ &= [x\Delta G^\circ_\text{f}(\text{C}) + y\Delta G^\circ_\text{f}(\text{D})] \\ &\quad - [m\Delta G^\circ_\text{f}(\text{A}) + n\Delta G^\circ_\text{f}(\text{B})] \end{aligned}$$

**Example.** *Using Standard Free Energies of Formation to Calculate $\Delta G^\circ$.* Consider the decomposition of yellow mercury(II) oxide.

$$\ce{HgO(s, yellow) -> Hg(l) + 1/2O2(g)}$$

Calculate the standard free energy change at room temperature, $\Delta G^\circ$, using (a) standard free energies of formation and (b) standard enthalpies of formation and standard entropies. Do the results indicate the reaction to be spontaneous or nonspontaneous under standard conditions?

**Solution.** The required data are available in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) and are shown here.

| Compound | $\Delta G^\circ_\text{f}$ (kJ/mol) | $\Delta H^\circ_\text{f}$ (kJ/mol) | $S^\circ$ (J/(mol K)) |
|---|---|---|---|
| HgO(*s*, yellow) | −58.43 | −90.46 | 71.13 |
| Hg(*l*) | 0 | 0 | 75.9 |
| O₂(*g*) | 0 | 0 | 205.2 |

(a) Using free energies of formation:

$$\begin{aligned} \Delta G^\circ &= \sum \nu \Delta G^\circ_\text{f}(\text{products}) - \sum \nu \Delta G^\circ_\text{f}(\text{reactants}) \\[6pt] &= \left[1\Delta G^\circ_\text{f}\,\ce{Hg(l)} + \frac{1}{2}\Delta G^\circ_\text{f}\,\ce{O2(g)}\right] - 1\Delta G^\circ_\text{f}\,\ce{HgO(s, yellow)} \\[6pt] &= \left[1\ \text{mol}(0\ \text{kJ/mol}) + \frac{1}{2}\ \text{mol}(0\ \text{kJ/mol})\right] \\[6pt] &\quad - 1\ \text{mol}(-58.43\ \text{kJ/mol}) = 58.43\ \text{kJ/mol} \end{aligned}$$

(b) Using enthalpies of formation and standard entropies:

$$\begin{aligned} \Delta H^\circ &= \sum \nu \Delta H^\circ_\text{f}(\text{products}) - \sum \nu \Delta H^\circ_\text{f}(\text{reactants}) \\[6pt] &= \left[1\Delta H^\circ_\text{f}\,\ce{Hg(l)} + \frac{1}{2}\Delta H^\circ_\text{f}\,\ce{O2(g)}\right] - 1\Delta H^\circ_\text{f}\,\ce{HgO(s, yellow)} \\[6pt] &= \left[1\ \text{mol}(0\ \text{kJ/mol}) + \frac{1}{2}\ \text{mol}(0\ \text{kJ/mol})\right] \\[6pt] &\quad - 1\ \text{mol}(-90.46\ \text{kJ/mol}) = 90.46\ \text{kJ/mol} \end{aligned}$$

$$\begin{aligned} \Delta S^\circ &= \sum \nu S^\circ(\text{products}) - \sum \nu S^\circ(\text{reactants}) \\[6pt] &= \left[1S^\circ\,\ce{Hg(l)} + \frac{1}{2}S^\circ\,\ce{O2(g)}\right] - 1S^\circ\,\ce{HgO(s, yellow)} \\[6pt] &= \left[1\ \text{mol}(75.9\ \text{J/mol K}) + \frac{1}{2}\ \text{mol}(205.2\ \text{J/mol K})\right] \\[6pt] &\quad - 1\ \text{mol}(71.13\ \text{J/mol K}) = 107.4\ \text{J/mol K} \end{aligned}$$

*Source note:* the source writes $\Delta S^\circ$ for the standard entropy, $S^\circ$, of each substance in this example’s sums and in the boiling-point example’s, and calls the standard entropies “entropies of formation”.

$$\begin{aligned} \Delta G^\circ &= \Delta H^\circ - T\Delta S^\circ \\[6pt] &= 90.46\ \text{kJ} - 298.15\ \text{K} \times 107.37\ \text{J/K}\cdot\text{mol} \times \frac{1\ \text{kJ}}{1{,}000\ \text{J}} \\[6pt] &= (90.46 - 32.01)\ \text{kJ/mol} = 58.45\ \text{kJ/mol} \end{aligned}$$

Both ways to calculate the standard free energy change at 25 °C give the same numerical value (to three significant figures), and both predict that the process is nonspontaneous (*not* spontaneous) at room temperature.

{{< fillin
  question="Calculate $\Delta G^\circ$ using free energies of formation ([Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)). $\ce{C2H4(g) -> H2(g) + C2H2(g)}$. Enter the standard free energy change in kJ/mol."
  answer="140.8"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+140.8\ \text{kJ/mol}$"
  hint="Use the two routes of the yellow mercury(II) oxide example above, with the values from Appendix G."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ using enthalpies of formation and entropies ([Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)). $\ce{C2H4(g) -> H2(g) + C2H2(g)}$. Enter the standard free energy change in kJ/mol."
  answer="141.5"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+141.5\ \text{kJ/mol}$"
  hint="Use the two routes of the yellow mercury(II) oxide example above, with the values from Appendix G."
>}}

{{< multiplechoice
  question="Calculate $\Delta G^\circ$ using free energies of formation and enthalpies of formation and entropies ([Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)). Do the results indicate the reaction to be spontaneous or nonspontaneous at 25 °C? $\ce{C2H4(g) -> H2(g) + C2H2(g)}$. Is the reaction spontaneous or nonspontaneous at 25 °C?"
  answer="nonspontaneous"
  hint="Use the two routes of the yellow mercury(II) oxide example above, with the values from Appendix G."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

## Free Energy Changes for Coupled Reactions

The use of free energies of formation to compute free energy changes for reactions as described above is possible because $G$ is a state function, and the approach is analogous to the use of Hess’s law in computing enthalpy changes (see the chapter on thermochemistry, [Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)). Consider the vaporization of water as an example:

$$\ce{H2O(l) -> H2O(g)}$$

An equation representing this process may be derived by adding the formation reactions for the two phases of water (necessarily reversing the reaction for the liquid phase). The free energy change for the sum reaction is the sum of free energy changes for the two added reactions:

$$\begin{array}{ll} \ce{H2(g) + 1/2O2(g) -> H2O(g)} & \Delta G^\circ_\text{f}\ \text{gas} \\[8pt] \ce{H2O(l) -> H2(g) + 1/2O2(g)} & -\Delta G^\circ_\text{f}\ \text{liquid} \\[8pt] \hline \rule{0pt}{2.6ex}\ce{H2O(l) -> H2O(g)} & \Delta G^\circ = \Delta G^\circ_\text{f}\ \text{gas} - \Delta G^\circ_\text{f}\ \text{liquid} \end{array}$$

This approach may also be used in cases where a nonspontaneous reaction is enabled by coupling it to a spontaneous reaction. For example, the production of elemental zinc from zinc sulfide is thermodynamically unfavorable, as indicated by a positive value for $\Delta G^\circ$:

$$\ce{ZnS(s) -> Zn(s) + S(s)} \qquad \Delta G_1^\circ = 201.3\ \text{kJ}$$

The industrial process for production of zinc from sulfidic ores involves coupling this decomposition reaction to the thermodynamically favorable oxidation of sulfur:

$$\ce{S(s) + O2(g) -> SO2(g)} \qquad \Delta G_2^\circ = -300.1\ \text{kJ}$$

*Source note:* the process this book’s [Section 18.2 Occurrence and Preparation of the Representative Metals](/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/02-occurrence-and-preparation-of-the-representative-metals/) describes heats zinc sulfide in air to form zinc oxide, which carbon then reduces to the metal; the coupled reaction here shows the thermodynamic idea.

The coupled reaction exhibits a negative free energy change and is spontaneous:

$$\begin{aligned} &\ce{ZnS(s) + O2(g) -> Zn(s) + SO2(g)} \\ &\Delta G^\circ = 201.3\ \text{kJ} + (-300.1\ \text{kJ}) = -98.8\ \text{kJ} \end{aligned}$$

This process is typically carried out at elevated temperatures, so this result obtained using standard free energy values is just an estimate. The gist of the calculation, however, holds true.

**Example.** *Calculating Free Energy Change for a Coupled Reaction.* Is a reaction coupling the decomposition of ZnS to the formation of H₂S expected to be spontaneous under standard conditions?

**Solution.** Following the approach outlined above and using free energy values from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/):

$$\begin{aligned} &\text{Decomposition of zinc sulfide:} \\ &\qquad \ce{ZnS(s) -> Zn(s) + S(s)} \qquad \Delta G_1^\circ = 201.3\ \text{kJ} \\ &\text{Formation of hydrogen sulfide:} \\ &\qquad \ce{S(s) + H2(g) -> H2S(g)} \qquad \Delta G_2^\circ = -33.4\ \text{kJ} \\ &\text{Coupled reaction:} \\ &\qquad \ce{ZnS(s) + H2(g) -> Zn(s) + H2S(g)} \\ &\qquad \Delta G^\circ = 201.3\ \text{kJ} + (-33.4\ \text{kJ}) = 167.9\ \text{kJ} \end{aligned}$$

The coupled reaction exhibits a positive free energy change and is thus nonspontaneous.

{{< fillin
  question="What is the standard free energy change for the reaction below? $\ce{FeS(s) + O2(g) -> Fe(s) + SO2(g)}$. (Standard free energies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the standard free energy change in kilojoules."
  answer="-199.7"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-199.7\ \text{kJ}$"
  hint="Write the reaction as the sum of a decomposition and a formation, as the example does."
>}}

{{< multiplechoice
  question="What is the standard free energy change for the reaction below? Is the reaction expected to be spontaneous under standard conditions? $\ce{FeS(s) + O2(g) -> Fe(s) + SO2(g)}$. (Standard free energies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Is the reaction spontaneous or nonspontaneous under standard conditions?"
  answer="spontaneous"
  hint="Write the reaction as the sum of a decomposition and a formation, as the example does."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

## Temperature Dependence of Spontaneity

As was previously demonstrated in this chapter ([Section 16.3 The Second and Third Laws of Thermodynamics](/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics/)), the spontaneity of a process may depend upon the temperature of the system. Phase transitions, for example, will proceed spontaneously in one direction or the other depending upon the temperature of the substance in question. Likewise, some chemical reactions can also exhibit temperature dependent spontaneities. To illustrate this concept, the equation relating free energy change to the enthalpy and entropy changes for the process is considered:

$$\Delta G = \Delta H - T\Delta S$$

The spontaneity of a process, as reflected in the arithmetic sign of its free energy change, is then determined by the signs of the enthalpy and entropy changes and, in some cases, the absolute temperature. Since $T$ is the absolute (kelvin) temperature, it can only have positive values. Four possibilities therefore exist with regard to the signs of the enthalpy and entropy changes:

1. **Both $\Delta H$ and $\Delta S$ are positive.** This condition describes an endothermic process that involves an increase in system entropy. In this case, $\Delta G$ will be negative if the magnitude of the $T\Delta S$ term is greater than $\Delta H$. If the $T\Delta S$ term is less than $\Delta H$, the free energy change will be positive. Such a process is *spontaneous at high temperatures and nonspontaneous at low temperatures.*
2. **Both $\Delta H$ and $\Delta S$ are negative.** This condition describes an exothermic process that involves a decrease in system entropy. In this case, $\Delta G$ will be negative if the magnitude of the $T\Delta S$ term is less than $\Delta H$. If the $T\Delta S$ term’s magnitude is greater than $\Delta H$, the free energy change will be positive. Such a process is *spontaneous at low temperatures and nonspontaneous at high temperatures.*
3. **$\Delta H$ is positive and $\Delta S$ is negative.** This condition describes an endothermic process that involves a decrease in system entropy. In this case, $\Delta G$ will be positive regardless of the temperature. Such a process is *nonspontaneous at all temperatures.*
4. **$\Delta H$ is negative and $\Delta S$ is positive.** This condition describes an exothermic process that involves an increase in system entropy. In this case, $\Delta G$ will be negative regardless of the temperature. Such a process is *spontaneous at all temperatures.*

*Source note:* in the second case $\Delta H$ is negative, so the comparison is with the magnitude of $\Delta H$.

These four scenarios are summarized in the table below. There are four possibilities regarding the signs of enthalpy and entropy changes.

**Summary of the Four Scenarios for Enthalpy and Entropy Changes**

| Entropy change | $\Delta H$ > 0 (endothermic) | $\Delta H$ < 0 (exothermic) |
|---|---|---|
| $\Delta S$ > 0 (increase in entropy) | $\begin{aligned} &\Delta G < 0\ \text{at high temperature} \\ &\Delta G > 0\ \text{at low temperature} \\ &\text{Process is spontaneous at high temperature} \end{aligned}$ | $\begin{aligned} &\Delta G < 0\ \text{at any temperature} \\ &\text{Process is spontaneous at any temperature} \end{aligned}$ |
| $\Delta S$ < 0 (decrease in entropy) | $\begin{aligned} &\Delta G > 0\ \text{at any temperature} \\ &\text{Process is nonspontaneous at any temperature} \end{aligned}$ | $\begin{aligned} &\Delta G < 0\ \text{at low temperature} \\ &\Delta G > 0\ \text{at high temperature} \\ &\text{Process is spontaneous at low temperature} \end{aligned}$ |

**Example.** *Predicting the Temperature Dependence of Spontaneity.* The incomplete combustion of carbon is described by the following equation:

$$\ce{2C(s) + O2(g) -> 2CO(g)}$$

How does the spontaneity of this process depend upon temperature?

**Solution.** Combustion processes are exothermic ($\Delta H$ < 0). This particular reaction involves an increase in entropy due to the accompanying increase in the amount of gaseous species (net gain of one mole of gas, $\Delta S$ > 0). The reaction is therefore spontaneous ($\Delta G$ < 0) at all temperatures.

{{< selfcheck question="Popular chemical hand warmers generate heat by the air-oxidation of iron: $\ce{4Fe(s) + 3O2(g) -> 2Fe2O3(s)}$. How does the spontaneity of this process depend upon temperature?" hint="Find the signs of the enthalpy and entropy changes." >}}
$\Delta H$ and $\Delta S$ are negative; the reaction is spontaneous at low temperatures.
===CHECKS===
ΔH and ΔS are negative
the reaction is spontaneous at low temperatures
{{< /selfcheck >}}

When considering the conclusions drawn regarding the temperature dependence of spontaneity, it is important to keep in mind what the terms “high” and “low” mean. Since these terms are adjectives, the temperatures in question are deemed high or low relative to some reference temperature. A process that is nonspontaneous at one temperature but spontaneous at another will necessarily undergo a change in “spontaneity” (as reflected by its $\Delta G$) as temperature varies. This is clearly illustrated by a graphical presentation of the free energy change equation, in which $\Delta G$ is plotted on the $y$ axis versus $T$ on the $x$ axis:

$$\begin{aligned} \Delta G &= \Delta H - T\Delta S \\ y &= b + mx \end{aligned}$$

Such a plot is shown in the figure below. A process whose enthalpy and entropy changes are of the same arithmetic sign will exhibit a temperature-dependent spontaneity as depicted by the two yellow lines in the plot. Each line crosses from one spontaneity domain (positive or negative $\Delta G$) to the other at a temperature that is characteristic of the process in question. This temperature is represented by the $x$-intercept of the line, that is, the value of $T$ for which $\Delta G$ is zero:

$$\Delta G = 0 = \Delta H - T\Delta S$$

$$T = \frac{\Delta H}{\Delta S}$$

So, saying a process is spontaneous at “high” or “low” temperatures means the temperature is above or below, respectively, that temperature at which $\Delta G$ for the process is zero. As noted earlier, the condition of $\Delta G$ = 0 describes a system at equilibrium.

{{< mediafigure src="chemistry/CNX_Chem_16_04_TempSpont-d7b9" kind="diagram" eager="true" alt="A graph of free energy against increasing temperature in kelvin. A dashed line marks zero; the area above it is shaded pink and labeled Nonspontaneous, with ΔG > 0 on the axis, and the area below is shaded green and labeled Spontaneous, with ΔG < 0. Four straight lines start at the vertical axis. From one point above zero, a red line labeled ΔH > 0, ΔS < 0 rises, and a yellow line labeled ΔH > 0, ΔS > 0 falls and crosses below zero. From one point below zero, a yellow line labeled ΔH < 0, ΔS < 0 rises and crosses above zero, and a green line labeled ΔH < 0, ΔS > 0 falls." longdesc="The vertical axis is labeled Free energy, with 0 at its middle, ΔG > 0 written beside its upper half, and ΔG < 0 beside its lower half. The horizontal axis is labeled Increasing temperature (K). A dashed horizontal line runs from the 0 mark. The area above it is shaded pink and labeled Nonspontaneous; the area below is shaded green and labeled Spontaneous. Two lines leave one point on the vertical axis halfway up the pink area: a red line labeled ΔH > 0 and ΔS < 0 rises to the upper right and stays in the pink area, and a yellow line labeled ΔH > 0 and ΔS > 0 falls to the right, crosses the dashed line, and ends just below it. Two lines leave one point halfway down the green area: a yellow line labeled ΔH < 0 and ΔS < 0 rises to the right, crosses the dashed line, and ends in the pink area, and a green line labeled ΔH < 0 and ΔS > 0 falls to the lower right and stays in the green area. The two yellow lines cross each other just above the dashed line." >}}
These plots show the variation in $\Delta G$ with temperature for the four possible combinations of arithmetic sign for $\Delta H$ and $\Delta S$.
{{< /mediafigure >}}

**Example.** *Equilibrium Temperature for a Phase Transition.* As defined in the chapter on liquids and solids ([Section 10.3 Phase Transitions](/physical-sciences/chemistry/10-liquids-and-solids/03-phase-transitions/)), the boiling point of a liquid is the temperature at which its liquid and gaseous phases are in equilibrium (that is, when vaporization and condensation occur at equal rates). Use the information in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to estimate the boiling point of water.

**Solution.** The process of interest is the following phase change:

$$\ce{H2O(l) -> H2O(g)}$$

When this process is at equilibrium, $\Delta G$ = 0, so the following is true:

$$0 = \Delta H^\circ - T\Delta S^\circ \qquad \text{or} \qquad T = \frac{\Delta H^\circ}{\Delta S^\circ}$$

Using the standard thermodynamic data from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/),

$$\begin{aligned} \Delta H^\circ &= 1\ \text{mol} \times \Delta H^\circ_\text{f}(\ce{H2O(g)}) - 1\ \text{mol} \times \Delta H^\circ_\text{f}(\ce{H2O(l)}) \\ &= (1\ \text{mol})(-241.82\ \text{kJ/mol}) - (1\ \text{mol})(-285.83\ \text{kJ/mol}) \\ &= 44.01\ \text{kJ} \end{aligned}$$

*Source note:* the source prints −286.83 kJ/mol for the enthalpy of formation of liquid water in this line. [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/), and the table of its values in the vaporization example above, give −285.83 kJ/mol, the value the line’s result of 44.01 kJ follows from.

$$\begin{aligned} \Delta S^\circ &= 1\ \text{mol} \times S^\circ(\ce{H2O(g)}) - 1\ \text{mol} \times S^\circ(\ce{H2O(l)}) \\ &= (1\ \text{mol})188.8\ \text{J/K}\cdot\text{mol} - (1\ \text{mol})70.0\ \text{J/K}\cdot\text{mol} \\ &= 118.8\ \text{J/K} \end{aligned}$$

$$\begin{aligned} T &= \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{44.01 \times 10^{3}\ \text{J}}{118.8\ \text{J/K}} = 370.5\ \text{K} \\[6pt] T &= 370.45\ \text{K} - 273.15 = 97.3\ {}^\circ\text{C} \end{aligned}$$

The accepted value for water’s normal boiling point is 373.2 K (100.0 °C), and so this calculation is in reasonable agreement. Note that the values for the enthalpy and entropy changes used here were derived from standard data at 298 K ([Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)). If desired, you could obtain more accurate results by using enthalpy and entropy changes determined at (or at least closer to) the actual boiling point.

{{< fillin
  question="Use the information in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to estimate the boiling point of CS₂. Enter the boiling point in kelvin."
  answer="314"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$314\ \text{K}\ (\text{accepted value } 319\ \text{K})$"
  hint="At the boiling point the free energy change of vaporization is zero."
>}}

*Source note:* the answer graded here is not the one the source prints for the boiling point; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

## Free Energy and Equilibrium

The free energy change for a process may be viewed as a measure of its driving force. A negative value for $\Delta G$ represents a driving force for the process in the forward direction, while a positive value represents a driving force for the process in the reverse direction. When $\Delta G$ is zero, the forward and reverse driving forces are equal, and the process occurs in both directions at the same rate (the system is at equilibrium).

In the chapter on equilibrium ([Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/)) the *reaction quotient*, $Q$, was introduced as a convenient measure of the status of an equilibrium system. Recall that $Q$ is the numerical value of the mass action expression for the system, and that you may use its value to identify the direction in which a reaction will proceed in order to achieve equilibrium. When $Q$ is less than the equilibrium constant, $K$, the reaction will proceed in the forward direction until equilibrium is reached and $Q = K$. Conversely, if $Q > K$, the process will proceed in the reverse direction until equilibrium is achieved.

The free energy change for a process taking place with reactants and products present under *nonstandard conditions* (pressures other than 1 bar; concentrations other than 1 *M*) is related to the standard free energy change according to this equation:

$$\Delta G = \Delta G^\circ + RT \ln Q$$

$R$ is the gas constant (8.314 J/(mol K)), $T$ is the kelvin or absolute temperature, and $Q$ is the reaction quotient. For gas phase equilibria, the pressure-based reaction quotient, $Q_P$, is used. The concentration-based reaction quotient, $Q_c$, is used for condensed phase equilibria. This equation may be used to predict the spontaneity for a process under any given set of conditions as illustrated in the example below.

**Example.** *Calculating $\Delta G$ under Nonstandard Conditions.* What is the free energy change for the process shown here under the specified conditions?

$T$ = 25 °C, $P_{\ce{N2}}$ = 0.870 atm, $P_{\ce{H2}}$ = 0.250 atm, and $P_{\ce{NH3}}$ = 12.9 atm

$$\ce{2NH3(g) -> 3H2(g) + N2(g)} \qquad \Delta G^\circ = 33.0\ \text{kJ/mol}$$

**Solution.** The equation relating free energy change to standard free energy change and reaction quotient may be used directly:

$$\begin{aligned} \Delta G &= \Delta G^\circ + RT \ln Q \\[6pt] &= 33.0\ \frac{\text{kJ}}{\text{mol}} + \left(8.314\ \frac{\text{J}}{\text{mol K}} \times 298\ \text{K} \times \ln \frac{(0.250^{3}) \times 0.870}{12.9^{2}}\right) \\[6pt] &= 9.7\ \text{kJ/mol} \end{aligned}$$

*Source note:* the source prints this result as 9680 J/mol or 9.68 kJ/mol. The sum of 33.0 kJ/mol and −23.3 kJ/mol is known only to the tenths of a kilojoule, so the result has two significant figures.

Since the computed value for $\Delta G$ is positive, the reaction is nonspontaneous under these conditions.

{{< fillin
  question="Calculate the free energy change for this same reaction at 875 °C for a mixture containing each gas at a partial pressure of 1.88 atm. (Take the standard free energy change to be the example’s 33.0 kJ/mol.) $\ce{2NH3(g) -> 3H2(g) + N2(g)}$. Enter the free energy change in kJ/mol."
  answer="45.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+45.1\ \text{kJ/mol}$"
  hint="Use the equation that relates the free energy change to the standard free energy change and the reaction quotient."
>}}

{{< multiplechoice
  question="Calculate the free energy change for this same reaction at 875 °C for a mixture containing each gas at a partial pressure of 1.88 atm. (Take the standard free energy change to be the example’s 33.0 kJ/mol.) $\ce{2NH3(g) -> 3H2(g) + N2(g)}$. Is the reaction spontaneous under these conditions?"
  answer="no"
  hint="Use the equation that relates the free energy change to the standard free energy change and the reaction quotient."
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* this question carries the example’s standard free energy change, a value at 25 °C, to 875 °C, where the reaction’s standard free energy change is not that value ([Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) holds the data for it). The answer graded here follows the stem as printed.

For a system at equilibrium, $Q = K$ and $\Delta G$ = 0, and the previous equation may be written as

$$0 = \Delta G^\circ + RT \ln K \qquad (\text{at equilibrium})$$

$$\Delta G^\circ = -RT \ln K \qquad \text{or} \qquad K = e^{-\Delta G^\circ/RT}$$

This form of the equation provides a useful link between these two essential thermodynamic properties, and it can be used to derive equilibrium constants from standard free energy changes and vice versa. The relations between standard free energy changes and equilibrium constants are summarized in the table below.

**Relations between Standard Free Energy Changes and Equilibrium Constants**

| $K$ | $\Delta G^\circ$ | Composition of an Equilibrium Mixture |
|---|---|---|
| > 1 | < 0 | Products are more abundant |
| < 1 | > 0 | Reactants are more abundant |
| = 1 | = 0 | Reactants and products are comparably abundant |

**Example.** *Calculating an Equilibrium Constant using Standard Free Energy Change.* Given that the standard free energies of formation of Ag⁺(*aq*), Cl⁻(*aq*), and AgCl(*s*) are 77.1 kJ/mol, −131.2 kJ/mol, and −109.8 kJ/mol, respectively, calculate the solubility product, $K_\text{sp}$, for AgCl.

**Solution.** The reaction of interest is the following:

$$\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)} \qquad K_\text{sp} = [\ce{Ag+}][\ce{Cl-}]$$

The standard free energy change for this reaction is first computed using standard free energies of formation for its reactants and products:

$$\begin{aligned} \Delta G^\circ &= [\Delta G^\circ_\text{f}(\ce{Ag+(aq)}) + \Delta G^\circ_\text{f}(\ce{Cl-(aq)})] - [\Delta G^\circ_\text{f}(\ce{AgCl(s)})] \\ &= [77.1\ \text{kJ/mol} - 131.2\ \text{kJ/mol}] - [-109.8\ \text{kJ/mol}] \\ &= 55.7\ \text{kJ/mol} \end{aligned}$$

The equilibrium constant for the reaction may then be derived from its standard free energy change:

$$\begin{aligned} K_\text{sp} &= e^{-\Delta G^\circ/RT} = \exp\left(-\frac{\Delta G^\circ}{RT}\right) \\[6pt] &= \exp\left(-\frac{55.7 \times 10^{3}\ \text{J/mol}}{8.314\ \text{J/mol}\cdot\text{K} \times 298.15\ \text{K}}\right) \\[6pt] &= \exp(-22.470) = e^{-22.470} = 1.74 \times 10^{-10} \end{aligned}$$

This result is in reasonable agreement with the value provided in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).

{{< fillin
  question="Use the thermodynamic data provided in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to calculate the equilibrium constant for the dissociation of dinitrogen tetroxide at 25 °C: $\ce{N2O4(g) <=> 2NO2(g)}$. Enter the value of $K$."
  answer="0.32"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.32$"
  hint="Find the standard free energy change from the free energies of formation, then relate it to the equilibrium constant."
>}}

*Source note:* the source prints this equation in the other direction; it is written here as the dissociation the question names. The answer graded here is the one Appendix G’s values give. The exercise on this reaction in the Practice block below, and [Section 18.7 Occurrence, Preparation, and Properties of Nitrogen](/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/07-occurrence-preparation-and-properties-of-nitrogen/) for the reverse reaction, state equilibrium constants for it that correspond to a smaller constant than the appendix’s values give; the tables of the National Bureau of Standards print a smaller enthalpy and free energy of formation for N₂O₄(*g*) than the appendix does.

To further illustrate the relation between these two essential thermodynamic concepts, consider the observation that reactions spontaneously proceed in a direction that ultimately establishes equilibrium. As may be shown by plotting the free energy versus the extent of the reaction (for example, as reflected in the value of $Q$), equilibrium is established when the system’s free energy is minimized (shown in the figure below). If a system consists of reactants and products in nonequilibrium amounts ($Q \neq K$), the reaction will proceed spontaneously in the direction necessary to establish equilibrium.

{{< mediafigure src="chemistry/CNX_Chem_16_04_Gibbs-1aa8" kind="diagram" alt="Three graphs, (a), (b), and (c), of Gibbs free energy against reaction progress from reactants at the left to products at the right, each a purple curve with one minimum. In (a) the curve starts at the higher dashed level, G° (reactants), ends at the lower, G° (products), an arrow between them reads ΔG° < 0, and the minimum, near the products, is marked Q = K > 1. In (b) G° (products) is the higher level, the arrow reads ΔG° > 0, and the minimum, near the reactants, is marked Q = K < 1. In (c) both ends share one level marked ΔG° = 0, and the minimum, in the middle, is marked Q = K = 1." longdesc="Each graph has a vertical axis labeled Gibbs free energy (G) and a horizontal axis labeled Reaction progress, with Reactants at its left end and Products at its right end. Graph (a): a dashed horizontal line at the top of the graph is labeled G° (reactants), where the curve starts; a lower dashed line is labeled G° (products), where the curve ends; a vertical arrow with a head at each end spans the two dashed lines and is labeled ΔG° < 0. The curve falls to a minimum about three quarters of the way toward the products and rises a little to its end; a dashed line drops from the minimum to the horizontal axis, and a leader from its foot is labeled Q = K > 1. Graph (b) is the mirror image: the curve starts at a lower dashed line labeled G° (reactants), dips to a minimum about a quarter of the way along, and rises to an upper dashed line labeled G° (products); the arrow between the levels is labeled ΔG° > 0, and the leader from the minimum is labeled Q = K < 1. Graph (c): the curve starts and ends at one dashed line, labeled G° (reactants) at the left, G° (products) at the right, and ΔG° = 0 below it; the curve falls steeply to a minimum at the middle of the axis and rises symmetrically, and the leader from the minimum is labeled Q = K = 1." >}}
These plots show the free energy versus reaction progress for systems whose standard free energy changes are (a) negative, (b) positive, and (c) zero. Nonequilibrium systems will proceed spontaneously in whatever direction is necessary to minimize free energy and establish equilibrium.
{{< /mediafigure >}}

## Summary

- Gibbs free energy ($G$) is a state function defined with regard to system quantities only and may be used to predict the spontaneity of a process. A negative value for $\Delta G$ indicates a spontaneous process; a positive $\Delta G$ indicates a nonspontaneous process; and a $\Delta G$ of zero indicates that the system is at equilibrium. A number of approaches to the computation of free energy changes are possible.

## Key equations

- $\Delta G = \Delta H - T\Delta S$

## Key terms

- **Gibbs free energy ($G$)** — thermodynamic property defined in terms of system enthalpy and entropy; all spontaneous processes involve a decrease in $G$.
- **standard free energy change ($\Delta G^\circ$)** — change in free energy for a process occurring under standard conditions (1 bar pressure for gases, 1 *M* concentration for solutions).
- **standard free energy of formation ($\Delta G^\circ_\text{f}$)** — change in free energy accompanying the formation of one mole of substance from its elements in their standard states.

## Practice

### Define Gibbs free energy, and describe its relation to spontaneity

{{< multiplechoice
  question="When ammonium chloride is added to water and stirred, it dissolves spontaneously and the resulting solution feels cold. Without doing any calculations, deduce the signs of $\Delta G$, $\Delta H$, and $\Delta S$ for this process. Is $\Delta G$ positive or negative?"
  answer="negative"
  hint="Connect each observation to one of the three quantities."
>}}
positive
negative
{{< /multiplechoice >}}

{{< multiplechoice
  question="When ammonium chloride is added to water and stirred, it dissolves spontaneously and the resulting solution feels cold. Without doing any calculations, deduce the signs of $\Delta G$, $\Delta H$, and $\Delta S$ for this process. Is $\Delta H$ positive or negative?"
  answer="positive"
  hint="Connect each observation to one of the three quantities."
>}}
positive
negative
{{< /multiplechoice >}}

{{< multiplechoice
  question="When ammonium chloride is added to water and stirred, it dissolves spontaneously and the resulting solution feels cold. Without doing any calculations, deduce the signs of $\Delta G$, $\Delta H$, and $\Delta S$ for this process. Is $\Delta S$ positive or negative?"
  answer="positive"
  hint="Connect each observation to one of the three quantities."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="When ammonium chloride is added to water and stirred, it dissolves spontaneously and the resulting solution feels cold. Without doing any calculations, deduce the signs of $\Delta G$, $\Delta H$, and $\Delta S$ for this process. Give the reason for your answer." hint="Connect each observation to one of the three quantities." >}}
$\Delta G$ is negative as the process is spontaneous. $\Delta H$ is positive as with the solution becoming cold, the dissolving must be endothermic. $\Delta S$ must be positive as this drives the process, and it is expected for the dissolution of many soluble ionic compounds.
===CHECKS===
ΔG is negative as the process is spontaneous
ΔH is positive as with the solution becoming cold, the dissolving must be endothermic
ΔS must be positive as this drives the process
{{< /selfcheck >}}

*Source note:* the last clause of this model answer says “many” where the source says “any”; [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s entropies give a negative entropy change for the dissolution of some soluble salts.

{{< multiplechoice
  question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{S(s) + O2(g) -> SO2(g)}$."
  answer="more negative"
  hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it."
>}}
more negative
more positive
{{< /multiplechoice >}}

{{< multiplechoice
  question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{2SO2(g) + O2(g) -> 2SO3(g)}$."
  answer="more negative"
  hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it."
>}}
more negative
more positive
{{< /multiplechoice >}}

{{< multiplechoice
  question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{HgO(s) -> Hg(l) + 1/2O2(g)}$."
  answer="more positive"
  hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it."
>}}
more negative
more positive
{{< /multiplechoice >}}

{{< selfcheck question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{S(s) + O2(g) -> SO2(g)}$. Give the reason for your answer." hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it." >}}
Increasing the oxygen partial pressure will yield a decrease in $Q$ and $\Delta G$ thus becomes more negative.
===CHECKS===
Increasing the oxygen partial pressure will yield a decrease in Q
ΔG thus becomes more negative
{{< /selfcheck >}}

{{< selfcheck question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{2SO2(g) + O2(g) -> 2SO3(g)}$. Give the reason for your answer." hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it." >}}
Increasing the oxygen partial pressure will yield a decrease in $Q$ and $\Delta G$ thus becomes more negative.
===CHECKS===
Increasing the oxygen partial pressure will yield a decrease in Q
ΔG thus becomes more negative
{{< /selfcheck >}}

{{< selfcheck question="What happens to $\Delta G$ (becomes more negative or more positive) for the following chemical reaction when the partial pressure of oxygen is increased? $\ce{HgO(s) -> Hg(l) + 1/2O2(g)}$. Give the reason for your answer." hint="Consider how the reaction quotient changes when the partial pressure of oxygen increases, and how the free energy change depends on it." >}}
Increasing the oxygen partial pressure will yield an increase in $Q$ and $\Delta G$ thus becomes more positive.
===CHECKS===
Increasing the oxygen partial pressure will yield an increase in Q
ΔG thus becomes more positive
{{< /selfcheck >}}

*Source note:* the equation in this question is balanced here; the source prints it with O₂ and no coefficient.

{{< textin
  question="Complete the sentence from the subsection on what is “free” about the free energy change: “If the process somehow could be made to take place under conditions of thermodynamic ________, the amount of work that could be done would be maximal.”"
  answer="reversibility"
  hint="Reread the subsection on what is “free” about the free energy change."
>}}

### Calculate free energy change for a process using free energies of formation for its reactants and products

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{MnO2(s) -> Mn(s) + O2(g)}$. Enter the free energy change in kilojoules."
  answer="465.1"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+465.1\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{MnO2(s) -> Mn(s) + O2(g)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="nonspontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{H2(g) + Br2(l) -> 2HBr(g)}$. Enter the free energy change in kilojoules."
  answer="-106.86"
  answerForm="sig-figs:5 last-digit:1"
  answerDisplay="$-106.86\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{H2(g) + Br2(l) -> 2HBr(g)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{Cu(s) + S(g) -> CuS(s)}$. Enter the free energy change in kilojoules."
  answer="-291.8"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-291.8\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{Cu(s) + S(g) -> CuS(s)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for the free energy change of the formation of copper(II) sulfide; the source’s printed answer is not rounded by the significant-figure rules of [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/).

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{2LiOH(s) + CO2(g) -> Li2CO3(s) + H2O(g)}$. Enter the free energy change in kilojoules."
  answer="-83.4"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-83.4\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient (Appendix G lists lithium hydroxide as Li(OH))."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{2LiOH(s) + CO2(g) -> Li2CO3(s) + H2O(g)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient (Appendix G lists lithium hydroxide as Li(OH))."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{CH4(g) + O2(g) -> C(s, graphite) + 2H2O(g)}$. Enter the free energy change in kilojoules."
  answer="-406.7"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-406.7\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{CH4(g) + O2(g) -> C(s, graphite) + 2H2O(g)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{CS2(g) + 3Cl2(g) -> CCl4(g) + S2Cl2(g)}$. Enter the free energy change in kilojoules."
  answer="-154.2"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-154.2\ \text{kJ}$"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}

{{< multiplechoice
  question="Use the standard free energy of formation data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the free energy change for the following reaction, which is run under standard state conditions and 25 °C. Identify it as either spontaneous or nonspontaneous at these conditions: $\ce{CS2(g) + 3Cl2(g) -> CCl4(g) + S2Cl2(g)}$. Is the reaction spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Find the standard free energy change from the standard free energies of formation of the products and the reactants, each weighted by its coefficient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for the free energy change of the reaction of carbon disulfide with chlorine; the source’s printed answer is not rounded by the significant-figure rules of [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/).

{{< fillin
  question="Given: $\ce{P4(s) + 5O2(g) -> P4O10(s)}$, with $\Delta G^\circ$ = −2697.0 kJ/mol; $\ce{2H2(g) + O2(g) -> 2H2O(g)}$, with $\Delta G^\circ$ = −457.18 kJ/mol; $\ce{6H2O(g) + P4O10(s) -> 4H3PO4(l)}$, with $\Delta G^\circ$ = −428.66 kJ/mol. Determine the standard free energy of formation, $\Delta G^\circ_\text{f}$, for phosphoric acid. Enter the free energy of formation in kJ/mol."
  answer="-1124.3"
  answerForm="sig-figs:5 last-digit:0"
  answerDisplay="$-1{,}124.3\ \text{kJ/mol}$"
  hint="Combine the three reactions, each times a factor, so that they add to the formation of phosphoric acid from its elements, and recall what kind of property free energy is."
>}}

{{< selfcheck question="Given: $\ce{P4(s) + 5O2(g) -> P4O10(s)}$, with $\Delta G^\circ$ = −2697.0 kJ/mol; $\ce{2H2(g) + O2(g) -> 2H2O(g)}$, with $\Delta G^\circ$ = −457.18 kJ/mol; $\ce{6H2O(g) + P4O10(s) -> 4H3PO4(l)}$, with $\Delta G^\circ$ = −428.66 kJ/mol. Determine the standard free energy of formation, $\Delta G^\circ_\text{f}$, for phosphoric acid. How does your calculated result compare to the value in Appendix G? Explain." hint="Combine the three reactions, each times a factor, so that they add to the formation of phosphoric acid from its elements, and recall what kind of property free energy is." >}}
The calculated value, −1124.3 kJ/mol, is the one the source’s Appendix G printed for H₃PO₄(*l*); this book’s Appendix G omits it (the note under its table says why). Free energy is a state function (just like the enthalpy and entropy), so its change depends only on the initial and final states, not the path between them.
===CHECKS===
the calculated value, −1124.3 kJ/mol
Free energy is a state function
its change depends only on the initial and final states, not the path between them
{{< /selfcheck >}}

*Source note:* the first sentence of the model answer above is not the source’s: the source says the calculation agrees with the value in its Appendix G, which this book’s Appendix G does not print.

### Calculate free energy change for a process using enthalpies of formation and the entropies for its reactants and products

{{< multiplechoice
  question="Consider the decomposition of red mercury(II) oxide under standard state conditions: $\ce{2HgO(s, red) -> 2Hg(l) + O2(g)}$. (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Is the decomposition spontaneous or nonspontaneous under standard state conditions?"
  answer="nonspontaneous"
  hint="Use the equation that relates the free energy change to the enthalpy and entropy changes, with the standard values from Appendix G."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Consider the decomposition of red mercury(II) oxide under standard state conditions: $\ce{2HgO(s, red) -> 2Hg(l) + O2(g)}$. Above what temperature does the reaction become spontaneous? (Take 0 °C as 273.15 K. Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the temperature in degrees Celsius."
  answer="566.2"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$566.2\ {}^\circ\text{C}$"
  hint="Use the equation that relates the free energy change to the enthalpy and entropy changes, with the standard values from Appendix G."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Calculate the equilibrium constant at the temperature given: $\ce{O2(g) + 2F2(g) -> 2F2O(g)}$ ($T$ = 100 °C). (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="1.07\times10^{-13}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.07 \times 10^{-13}$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, then relate it to the equilibrium constant."
>}}

{{< fillin
  question="Calculate the equilibrium constant at the temperature given: $\ce{I2(s) + Br2(l) -> 2IBr(g)}$ ($T$ = 0.0 °C). (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="2.42\times10^{-3}"
  answerForm="sig-figs:3 last-digit:2"
  answerDisplay="$2.42 \times 10^{-3}$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, then relate it to the equilibrium constant."
>}}

*Source note:* the answer graded here is not the one the source prints for the equilibrium constant; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

{{< fillin
  question="Calculate the equilibrium constant at the temperature given: $\ce{2LiOH(s) + CO2(g) -> Li2CO3(s) + H2O(g)}$ ($T$ = 575 °C). (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="2.73\times10^{4}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.73 \times 10^{4}$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, then relate it to the equilibrium constant (Appendix G lists lithium hydroxide as Li(OH))."
>}}

{{< fillin
  question="Calculate the equilibrium constant at the temperature given: $\ce{N2O3(g) -> NO(g) + NO2(g)}$ ($T$ = −10.0 °C). (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="0.229"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$0.229$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, then relate it to the equilibrium constant."
>}}

*Source note:* the answer graded here is not the one the source prints for the equilibrium constant; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

{{< fillin
  question="Calculate the equilibrium constant at the temperature given: $\ce{SnCl4(l) -> SnCl4(g)}$ ($T$ = 200 °C). (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="16.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$16.1$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, then relate it to the equilibrium constant."
>}}

### Explain how temperature affects the spontaneity of some processes

{{< fillin
  question="A reaction has $\Delta H^\circ$ = 100 kJ/mol and $\Delta S^\circ$ = 250 J/(mol K). Under what temperature conditions will the reaction become spontaneous? Enter the temperature, in kelvin, at which the free energy change is zero."
  answer="400"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$400\ \text{K}$"
  hint="Set the free energy change to zero in the equation that relates it to the enthalpy and entropy changes, with both in the same energy unit."
>}}

{{< multiplechoice
  question="A reaction has $\Delta H^\circ$ = 100 kJ/mol and $\Delta S^\circ$ = 250 J/(mol K). Is the reaction spontaneous at room temperature? If not, under what temperature conditions will it become spontaneous? At room temperature, is the reaction spontaneous or nonspontaneous?"
  answer="nonspontaneous"
  hint="Set the free energy change to zero in the equation that relates it to the enthalpy and entropy changes, with both in the same energy unit."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< selfcheck question="A reaction has $\Delta H^\circ$ = 100 kJ/mol and $\Delta S^\circ$ = 250 J/(mol K). Is the reaction spontaneous at room temperature? If not, under what temperature conditions will it become spontaneous? Give the reason for your answer." hint="Set the free energy change to zero in the equation that relates it to the enthalpy and entropy changes, with both in the same energy unit." >}}
The reaction is nonspontaneous at room temperature: at 298 K, $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ = 100 − (298)(0.250) = +25.5 kJ/mol. $\Delta G^\circ$ is zero at $T = \Delta H^\circ/\Delta S^\circ$ = 400 K. Above 400 K, $\Delta G$ will become negative, and the reaction will become spontaneous.
===CHECKS===
the reaction is nonspontaneous at room temperature
at 298 K, ΔG° = ΔH° − TΔS° = 100 − (298)(0.250) = +25.5 kJ/mol
Above 400 K, ΔG will become negative
{{< /selfcheck >}}

{{< fillin
  question="Under what conditions is $\ce{N2O3(g) -> NO(g) + NO2(g)}$ spontaneous? (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the temperature, in kelvin, at which the free energy change is zero."
  answer="286"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$286\ \text{K}$"
  hint="Find the temperature at which the free energy change is zero from the standard enthalpy and entropy changes."
>}}

{{< selfcheck question="Under what conditions is $\ce{N2O3(g) -> NO(g) + NO2(g)}$ spontaneous? (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).)" hint="Find the temperature at which the free energy change is zero from the standard enthalpy and entropy changes." >}}
The reaction will be spontaneous at temperatures greater than 286 K.
===CHECKS===
the reaction will be spontaneous
at temperatures greater than 286 K
{{< /selfcheck >}}

*Source note:* the answer graded here, which the model answer above also shows, is not the one the source prints for the temperature; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

### Relate standard free energy changes to equilibrium constants

#### Standard free energy changes from equilibrium constants

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{N2(g) + O2(g) -> 2NO(g)}$, $T$ = 2000 °C, $K_P$ = $4.1 \times 10^{-4}$. Enter the standard free energy change in kilojoules."
  answer="1.5\times10^{2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+1.5 \times 10^{2}\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{H2(g) + I2(g) -> 2HI(g)}$, $T$ = 400 °C, $K_P$ = 50.0. Enter the standard free energy change in kilojoules."
  answer="-21.9"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-21.9\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{CO2(g) + H2(g) -> CO(g) + H2O(g)}$, $T$ = 980 °C, $K_P$ = 1.67. Enter the standard free energy change in kilojoules."
  answer="-5.34"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-5.34\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $T$ = 900 °C, $K_P$ = 1.04. Enter the standard free energy change in kilojoules."
  answer="-0.383"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-0.383\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{HF(aq) + H2O(l) -> H3O+(aq) + F-(aq)}$, $T$ = 25 °C, $K_\text{a}$ = $7.2 \times 10^{-4}$. Enter the standard free energy change in kilojoules."
  answer="18"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+18\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate $\Delta G^\circ$ for the following reaction from the equilibrium constant at the temperature given: $\ce{AgBr(s) -> Ag+(aq) + Br-(aq)}$, $T$ = 25 °C, $K_\text{sp}$ = $3.3 \times 10^{-13}$. Enter the standard free energy change in kilojoules."
  answer="71"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+71\ \text{kJ}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

#### Equilibrium constants from standard free energy changes

{{< fillin
  question="Calculate the equilibrium constant at 25 °C for the following reaction from the value of $\Delta G^\circ$ given: $\ce{O2(g) + 2F2(g) -> 2OF2(g)}$, $\Delta G^\circ$ = −9.2 kJ. Enter the value of $K$."
  answer="41"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$41$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

*Source note:* the standard free energy change this question gives is not the one [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data give for the reaction. The answer graded here follows the stem as printed.

{{< fillin
  question="Calculate the equilibrium constant at 25 °C for the following reaction from the value of $\Delta G^\circ$ given: $\ce{I2(s) + Br2(l) -> 2IBr(g)}$, $\Delta G^\circ$ = 7.3 kJ. Enter the value of $K$."
  answer="0.053"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.053$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate the equilibrium constant at 25 °C for the following reaction from the value of $\Delta G^\circ$ given: $\ce{2LiOH(s) + CO2(g) -> Li2CO3(s) + H2O(g)}$, $\Delta G^\circ$ = −79 kJ. Enter the value of $K$."
  answer="6.9\times10^{13}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.9 \times 10^{13}$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

*Source note:* the standard free energy change this question gives is not the one [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data give for the reaction. The answer graded here follows the stem as printed.

{{< fillin
  question="Calculate the equilibrium constant at 25 °C for the following reaction from the value of $\Delta G^\circ$ given: $\ce{N2O3(g) -> NO(g) + NO2(g)}$, $\Delta G^\circ$ = −1.6 kJ. Enter the value of $K$."
  answer="1.9"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.9$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Calculate the equilibrium constant at 25 °C for the following reaction from the value of $\Delta G^\circ$ given: $\ce{SnCl4(l) -> SnCl4(g)}$, $\Delta G^\circ$ = 8.0 kJ. Enter the value of $K$."
  answer="0.040"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.040$"
  hint="Use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

#### Equilibrium compositions and free energy under nonstandard conditions

{{< fillin
  question="Consider the following reaction at 298 K: $\ce{N2O4(g) <=> 2NO2(g)}$, $K_P$ = 0.142. What is the standard free energy change at this temperature? Enter the standard free energy change in kJ/mol."
  answer="4.84"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+4.84\ \text{kJ/mol}$"
  hint="Relate the standard free energy change to the equilibrium constant; then compare the reaction quotient of the standard-state mixture with the equilibrium constant."
>}}

{{< multiplechoice
  question="Consider the following reaction at 298 K: $\ce{N2O4(g) <=> 2NO2(g)}$, $K_P$ = 0.142. What is the standard free energy change at this temperature? Describe what happens to the initial system, where the reactants and products are in standard states, as it approaches equilibrium. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Relate the standard free energy change to the equilibrium constant; then compare the reaction quotient of the standard-state mixture with the equilibrium constant."
>}}
left
right
{{< /multiplechoice >}}

{{< selfcheck question="Consider the following reaction at 298 K: $\ce{N2O4(g) <=> 2NO2(g)}$, $K_P$ = 0.142. What is the standard free energy change at this temperature? Describe what happens to the initial system, where the reactants and products are in standard states, as it approaches equilibrium. Give the reason for your answer." hint="Relate the standard free energy change to the equilibrium constant; then compare the reaction quotient of the standard-state mixture with the equilibrium constant." >}}
The standard free energy change is $\Delta G^\circ = -RT \ln K$ = 4.84 kJ/mol. When reactants and products are in their standard states (1 bar or 1 atm), $Q$ = 1. As the reaction proceeds toward equilibrium, the reaction shifts left (the amount of products drops while the amount of reactants increases): $Q$ < 1, and $\Delta G$ becomes less positive as it approaches zero. At equilibrium, $Q = K$, and $\Delta G$ = 0.
===CHECKS===
When reactants and products are in their standard states (1 bar or 1 atm), Q = 1
the reaction shifts left
ΔG becomes less positive as it approaches zero
{{< /selfcheck >}}

*Source note:* the equilibrium constant this question gives is not the one [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data give for the reaction at this temperature. The answer graded here follows the stem as printed.

{{< fillin
  question="Hydrogen sulfide is a pollutant found in natural gas. Following its removal, it is converted to sulfur by the reaction $\ce{2H2S(g) + SO2(g) <=> 3/8S8(s, rhombic) + 2H2O(l)}$. What is the equilibrium constant for this reaction? (Take the temperature as 298.15 K. Standard free energies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the value of $K$."
  answer="6.3\times10^{18}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.3 \times 10^{18}$"
  hint="Find the standard free energy change and the standard enthalpy change from the values of formation in Appendix G, and relate the free energy change to the equilibrium constant."
>}}

{{< multiplechoice
  question="Hydrogen sulfide is a pollutant found in natural gas. Following its removal, it is converted to sulfur by the reaction $\ce{2H2S(g) + SO2(g) <=> 3/8S8(s, rhombic) + 2H2O(l)}$. What is the equilibrium constant for this reaction? (Standard enthalpies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Is the reaction endothermic or exothermic?"
  answer="exothermic"
  hint="Find the standard free energy change and the standard enthalpy change from the values of formation in Appendix G, and relate the free energy change to the equilibrium constant."
>}}
endothermic
exothermic
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for the equilibrium constant; the source’s value does not follow from [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)’s data.

{{< fillin
  question="In the laboratory, hydrogen chloride (HCl(*g*)) and ammonia (NH₃(*g*)) often escape from bottles of their solutions and react to form the ammonium chloride (NH₄Cl(*s*)), the white glaze often seen on glassware. Assuming that the number of moles of each gas that escapes into the room is the same, what is the maximum partial pressure of HCl and NH₃ in the laboratory at room temperature? (Hint: The partial pressures will be equal and are at their maximum value when at equilibrium.) (Standard free energies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the partial pressure in atmospheres."
  answer="1.0\times10^{-8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.0 \times 10^{-8}\ \text{atm}$"
  hint="Find the standard free energy change of the reaction that forms the solid, relate it to the equilibrium constant, and write the constant in terms of the two equal partial pressures."
>}}

{{< fillin
  question="Carbon dioxide decomposes into CO and O₂ at elevated temperatures. What is the equilibrium partial pressure of oxygen in a sample at 1000 °C for which the initial pressure of CO₂ was 1.15 atm? (Standard enthalpies of formation and standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the partial pressure in atmospheres."
  answer="1.29\times10^{-5}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.29 \times 10^{-5}\ \text{atm}$"
  hint="Find the standard free energy change at this temperature from the enthalpy and entropy changes, relate it to the equilibrium constant, then set up a table of initial pressures, changes, and equilibrium pressures."
>}}

{{< mediafigure src="chemistry/CNX_Chem_16_04_aceticdimr_img" kind="diagram" alt="Two acetic acid molecules joined in an eight-membered ring by two hydrogen bonds, each drawn as a dotted line from the hydroxyl hydrogen of one molecule to the double-bonded oxygen of the other." >}}
{{< /mediafigure >}}

{{< fillin
  question="Acetic acid, CH₃CO₂H, can form a dimer, (CH₃CO₂H)₂, in the gas phase: $\ce{2CH3CO2H(g) -> (CH3CO2H)2(g)}$. The dimer is held together by two hydrogen bonds with a total strength of 66.5 kJ per mole of dimer, shown in the figure above. At 25 °C, the equilibrium constant for the dimerization is $1.3 \times 10^{3}$ (pressure in atm). What is $\Delta S^\circ$ for the reaction? Enter the entropy change in kJ/K."
  answer="-0.16"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$-0.16\ \text{kJ/K}$"
  hint="Find the standard free energy change from the equilibrium constant, then use the equation that relates it to the enthalpy and entropy changes."
>}}

{{< fillin
  question="Determine $\Delta G^\circ$ for the following reaction. Antimony pentachloride decomposes at 448 °C. The reaction is: $\ce{SbCl5(g) -> SbCl3(g) + Cl2(g)}$. An equilibrium mixture in a 5.00 L flask at 448 °C contains 3.85 g of SbCl₅, 9.14 g of SbCl₃, and 2.84 g of Cl₂. (Use the equilibrium constant in terms of concentrations, $K_c$.) Enter the standard free energy change in kilojoules."
  answer="22.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+22.1\ \text{kJ}$"
  hint="Find the equilibrium constant from the equilibrium amounts, then use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

{{< fillin
  question="Determine $\Delta G^\circ$ for the following reaction. Chlorine molecules dissociate according to this reaction: $\ce{Cl2(g) -> 2Cl(g)}$. 1.00% of Cl₂ molecules dissociate at 975 K and a pressure of 1.00 atm. (Use the equilibrium constant in terms of concentrations, $K_c$.) Enter the standard free energy change in kJ/mol."
  answer="98.9"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+98.9\ \text{kJ/mol}$"
  hint="Find the equilibrium constant from the equilibrium amounts, then use the equation that relates the standard free energy change to the equilibrium constant, with the temperature in kelvin."
>}}

*Source note:* the source’s answers for the two items above are worked from $K_c$, as the added sentence in each asks; this section’s text uses the pressure-based quotient for gas-phase equilibria.

{{< fillin
  question="Determine the standard free energy change, $\Delta G^\circ_\text{f}$, for the formation of S²⁻(*aq*) given that the $\Delta G^\circ_\text{f}$ for Ag⁺(*aq*) and Ag₂S(*s*) are 77.1 kJ/mole and −39.5 kJ/mole respectively, and the solubility product for Ag₂S(*s*) is $8 \times 10^{-51}$. Enter the free energy of formation in kJ/mol."
  answer="92"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+92\ \text{kJ/mol}$"
  hint="Find the standard free energy change of the dissolution from the solubility product, then combine it with the free energies of formation."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< multiplechoice
  question="The evaporation of one mole of water at 298 K has a standard free energy change of 8.58 kJ: $\ce{H2O(l) <=> H2O(g)}$, $\Delta G^\circ$ = 8.58 kJ. Is the evaporation of water under standard thermodynamic conditions spontaneous? Is the evaporation spontaneous or nonspontaneous under standard thermodynamic conditions?"
  answer="nonspontaneous"
  hint="Use the equations that relate the free energy change to the standard free energy change, the reaction quotient, and the equilibrium constant."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="The evaporation of one mole of water at 298 K has a standard free energy change of 8.58 kJ: $\ce{H2O(l) <=> H2O(g)}$, $\Delta G^\circ$ = 8.58 kJ. Determine the equilibrium constant, $K_P$, for this physical process. Enter the value of $K_P$."
  answer="0.0313"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$0.0313$"
  hint="Use the equations that relate the free energy change to the standard free energy change, the reaction quotient, and the equilibrium constant."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< multiplechoice
  question="The evaporation of one mole of water at 298 K has a standard free energy change of 8.58 kJ: $\ce{H2O(l) <=> H2O(g)}$, $\Delta G^\circ$ = 8.58 kJ. By calculating $\Delta G$, determine if the evaporation of water at 298 K is spontaneous when the partial pressure of water, $P_{\ce{H2O}}$, is 0.011 atm. Is the evaporation spontaneous or nonspontaneous at these conditions?"
  answer="spontaneous"
  hint="Use the equations that relate the free energy change to the standard free energy change, the reaction quotient, and the equilibrium constant."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< selfcheck question="The evaporation of one mole of water at 298 K has a standard free energy change of 8.58 kJ: $\ce{H2O(l) <=> H2O(g)}$, $\Delta G^\circ$ = 8.58 kJ. If the evaporation of water were always nonspontaneous at room temperature, wet laundry would never dry when placed outside. In order for laundry to dry, what must be the value of $P_{\ce{H2O}}$ in the air?" hint="Use the equations that relate the free energy change to the standard free energy change, the reaction quotient, and the equilibrium constant." >}}
$P_{\ce{H2O}}$ must always be less than $K_P$ or less than 0.0313 atm. 0.0313 atm represents air saturated with water vapor at 25 °C, or 100% humidity.
===CHECKS===
less than 0.0313 atm
0.0313 atm represents air saturated with water vapor at 25 °C, or 100% humidity
{{< /selfcheck >}}

*Source note:* the model answer above prints the pressure as the equilibrium constant is graded above; the source’s answer prints it with fewer significant figures.

{{< multiplechoice
  question="One of the important reactions in the biochemical pathway glycolysis is the reaction of glucose-6-phosphate (G6P) to form fructose-6-phosphate (F6P): $\ce{\text{G6P} <=> \text{F6P}}$, $\Delta G^\circ$ = 1.7 kJ. Is the reaction spontaneous or nonspontaneous under standard thermodynamic conditions?"
  answer="nonspontaneous"
  hint="Compare the free energy change under each set of conditions with zero, using the equation that relates the free energy change to the standard free energy change and the reaction quotient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="One of the important reactions in the biochemical pathway glycolysis is the reaction of glucose-6-phosphate (G6P) to form fructose-6-phosphate (F6P): $\ce{\text{G6P} <=> \text{F6P}}$, $\Delta G^\circ$ = 1.7 kJ. Standard thermodynamic conditions imply the concentrations of G6P and F6P to be 1 *M*, however, in a typical cell, they are not even close to these values. Calculate $\Delta G$ when the concentrations of G6P and F6P are 120 µ*M* and 28 µ*M* respectively. Assume the temperature is 37 °C. Enter the free energy change in kilojoules."
  answer="-2.1"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$-2.1\ \text{kJ}$"
  hint="Compare the free energy change under each set of conditions with zero, using the equation that relates the free energy change to the standard free energy change and the reaction quotient."
>}}

{{< multiplechoice
  question="One of the important reactions in the biochemical pathway glycolysis is the reaction of glucose-6-phosphate (G6P) to form fructose-6-phosphate (F6P): $\ce{\text{G6P} <=> \text{F6P}}$, $\Delta G^\circ$ = 1.7 kJ. Standard thermodynamic conditions imply the concentrations of G6P and F6P to be 1 *M*, however, in a typical cell, they are not even close to these values. Calculate $\Delta G$ when the concentrations of G6P and F6P are 120 µ*M* and 28 µ*M* respectively, and discuss the spontaneity of the forward reaction under these conditions. Assume the temperature is 37 °C. Is the forward reaction spontaneous or nonspontaneous under these conditions?"
  answer="spontaneous"
  hint="Compare the free energy change under each set of conditions with zero, using the equation that relates the free energy change to the standard free energy change and the reaction quotient."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 16.4: Free Energy](https://openstax.org/books/chemistry-2e/pages/16-4-free-energy) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the source’s reactions typeset as chemical equations and its equations as KaTeX math, the long solution lines of the examples broken into aligned rows to fit the column, the comma after the display of the general reaction and the period after the general free energy sum dropped, the free energy equation and its straight-line form set as one aligned display, and the line under the two added formation reactions of water set as a rule; the substances of the general reaction set upright, the free energy equation printed once where the source repeats it before “Substitution into the standard free energy equation yields”, the last steps of the vaporization and yellow mercury(II) oxide examples aligned under the steps before them, and negative numbers added in the coupled reactions set in parentheses; the Δ the source leaves out of the first sum of the yellow mercury(II) oxide example restored, and the first line of the general free energy sum written with the free energies of formation, $\Delta G^\circ_\text{f}$, where the source prints $\Delta G^\circ$; the gas constant’s unit written J/(mol K) where the source prints J/K mol, and the entropy unit of the two example tables and of the stem of the exercise on a reaction’s temperature conditions written J/(mol K) where the source prints J/K·mol or J/mol·K; the kJ/mol of the first term of the vaporization example’s enthalpy line printed once, outside the bracket; the standard entropy of each substance in the yellow mercury(II) oxide and boiling-point examples written $S^\circ$ where the source writes $\Delta S^\circ$, and the heading “Using enthalpies and entropies of formation” written “Using enthalpies of formation and standard entropies”, with a Source note; the reaction quotients and equilibrium constants the source writes $Q_C$ and $K_p$ written $Q_c$ and $K_P$, this book’s symbols; the references to the two tables, the three figures, and the nonstandard-conditions example by number written as “the table below”, “the figure below”, and “the example below”; each reference to another section of this book linked to that section’s page, the references to the second law and to the earlier spontaneity indicator linked to Section 16.3, “as noted previously in this chapter” resolved to Section 16.2, the demonstration that spontaneity depends on temperature referred to Section 16.3, which prints it, where the source names the section on entropy, and the chapters on thermochemistry, on liquids and solids, and on equilibrium resolved to Sections 5.3, 10.3, and 13.2; the references to Appendix G and Appendix J linked to their pages in this book, and a parenthesis linking Appendix G added to the iron(II) sulfide Check Your Learning, to both items of the red mercury(II) oxide exercise, to each part of the exercise on equilibrium constants at a given temperature, and to the dinitrogen trioxide, hydrogen sulfide, hydrogen chloride and ammonia, and carbon dioxide exercises, the source linking nothing there; the table of the relation between spontaneity and the signs of the properties given three column headings, “Entropy change of the universe”, “Free energy change”, and “Process”, where the source prints only its title row; the figure summarizing the four scenarios, a table printed as an image, transcribed as a Markdown table with the image dropped, its caption kept as the sentence that introduces it, its printed title set as the bold line above it, a heading “Entropy change” added over its first column, and the lines of each cell kept as lines; the intermediate values of the first two examples, and the boiling point of water in kelvin where the boiling-point example converts it to degrees Celsius, printed with the digits that are carried, with a Source note; the enthalpy of formation of liquid water in the boiling-point example printed as Appendix G gives it, with a Source note; a Source note after the zinc paragraph on how zinc is produced in industrial practice, and one after the four possibilities on the second case’s comparison; the result of the nonstandard-conditions example printed to the significant figures its data give, with a Source note; the three figures re-encoded as WebP and marked as diagrams, and the alt of the acetic acid dimer rewritten from the drawing, the source’s alt calling the ring six-sided; the seven worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text — the first three as fill-ins, each followed by a multiple-choice item on whether the reaction is spontaneous (the ethylene Check Your Learning as one fill-in per lettered part, each restated in the singular, and one multiple-choice item on both results), the temperature-dependence one as a self-check, the boiling-point and dinitrogen tetroxide ones as one fill-in each, and the nonstandard-conditions one as a fill-in and a yes-or-no multiple-choice item — with a sentence added after each stem naming the quantity to enter or the question asked; the keys of the ethane and carbon disulfide Check Your Learning items corrected against Appendix G, each with a Source note; the nonstandard-conditions Check Your Learning given a parenthesis taking the standard free energy change to be the example’s 33.0 kJ/mol, which the source’s answer assumes, its reaction restated in each item, with a Source note; the dinitrogen tetroxide Check Your Learning’s equation written as the dissociation its words name, the source printing it in the other direction, with a Source note that also says the constant Appendix G’s values give is larger than the ones the Practice exercise and Section 18.7 state for this reaction; the 19 end-of-section exercises the source keys adapted into the interactive Practice block as 65 items (36 fill-ins, 20 multiple-choice items, and 9 self-checks), one item per lettered part, the lead-in of each lettered part restated in the singular for its one part, with a sentence added after each fill-in stem saying what to enter and a closing question added to a multiple-choice item whose stem prints no options or that follows a fill-in under one shared stem; the fill-ins of the ethane, ethylene, iron(II) sulfide, and nonstandard-conditions Check Your Learning items and of the dinitrogen tetroxide, hydrogen sulfide, and glycolysis exercises stopping at the question they key, without the source’s question on spontaneity, its request to describe what happens to the system, its question on whether the reaction is endothermic, and its request to discuss the spontaneity, which the items after each keep; each question on whether a reaction is spontaneous asked as a multiple-choice item with the options spontaneous and nonspontaneous, the words of the source’s answers, the multiple-choice items of the nonstandard-conditions Check Your Learning and of the mercury(II) oxide and hydrogen sulfide exercises asking once, as their closing question, the question the source prints before the equation or the added parenthesis; the fill-ins of the exercise on a reaction’s temperature conditions and of the dinitrogen trioxide exercise closing with a sentence that asks for the temperature at which the free energy change is zero, the first without the source’s question on spontaneity at room temperature, which the item after it keeps, and with its “If not,” question restated as a question of its own, each followed by a self-check carrying the source’s answer, the dinitrogen trioxide self-check’s model answer printing the corrected temperature; the red mercury(II) oxide temperature item’s stem told to take 0 °C as 273.15 K; the ammonium chloride exercise asked as three multiple-choice items, one per quantity, then a self-check that carries its request to justify the choices as the sentence “Give the reason for your answer.”; that sentence added to the stems of the self-checks of the oxygen partial-pressure exercise, of the exercise on a reaction’s temperature conditions, and of the dinitrogen tetroxide exercise; “with” set before the free energy change of each reaction the phosphoric acid exercise gives; the three choices of the oxygen partial-pressure exercise placed before its three self-checks, so that no self-check’s answer stands above a later choice; the keys of the copper(II) sulfide and carbon disulfide parts of the free energy of formation exercise decided by the rounding rule of Section 1.5, each with a Source note; the keys of the red mercury(II) oxide temperature, the tin(IV) chloride part of the exercise on equilibrium constants at 25 °C, the free energy of formation of the sulfide ion, and the water-vapor equilibrium constant written to the significant figures their data give, each with a Source note, and the pressure in the model answer of the self-check on drying laundry printed with those figures, with a Source note; the keys of the iodine monobromide and dinitrogen trioxide parts of the exercise on equilibrium constants at a given temperature, of the dinitrogen trioxide exercise, and of the hydrogen sulfide exercise corrected against Appendix G, each with a Source note; the hydrogen sulfide exercise’s stem given the temperature of 298.15 K, which its key needs and the source does not state; the tin(IV) chloride part of the exercise on equilibrium constants at 25 °C printed with gaseous SnCl₄ as its product, where the source prints SnCl₄(*l*) on both sides; a Source note after the oxygen difluoride part of that exercise and one after its lithium hydroxide part, whose given free energy changes differ from Appendix G’s data, and one after the dinitrogen tetroxide exercise, whose given equilibrium constant differs from them; the two parts of the antimony pentachloride and chlorine exercise each given a parenthesis asking for the concentration-based equilibrium constant, which the source’s answers use, with a Source note; the first sentence of the model answer of the phosphoric acid comparison replaced, since this book’s Appendix G does not print the value it compares with, with a Source note, and that item’s reference to Appendix G left unlinked, since the appendix’s note under its table prints the value the exercise’s first part asks for; the last clause of the ammonium chloride self-check’s model answer saying “many soluble ionic compounds” where the source says “any soluble ionic compound”, with a Source note; the mercury(II) oxide equation of the oxygen partial-pressure exercise balanced, with a Source note; the acetic acid dimer exercise asking for the entropy change in kJ/K, an entropy’s unit, where the source’s answer prints kJ; the source’s “Δ*G*º” with an ordinal sign written ΔG°, and the Greek μ of “120 μ*M*” written with the micro sign; small wording corrections: “Hess’s law” for “Hess’ Law”, “the enthalpy and entropy changes used here” for “enthalpy and entropy changes data used”, “less than” for “lesser than”, and the Key terms entry headed “Gibbs free energy”, where the source heads it “Gibbs free energy change”; the last objective’s group divided by three sub-headings; the 18 exercises the source prints no answer for are omitted; and one text-recall item added to the first objective’s group, since no keyed exercise or Check Your Learning asks about the subsection on what is “free” about ΔG: a cloze on the body sentence about the greatest work a process can do.</small>
