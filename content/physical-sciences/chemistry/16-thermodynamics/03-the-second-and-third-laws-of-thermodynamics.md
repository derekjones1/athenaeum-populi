---
title: The Second and Third Laws of Thermodynamics
description: >-
  The second law of thermodynamics and the entropy change of the universe, the
  third law and absolute entropy, and standard entropy changes for phase
  transitions and chemical reactions — adapted from OpenStax Chemistry 2e,
  Section 16.3.
source_section: "16.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State and explain the second and third laws of thermodynamics
- Calculate entropy changes for phase transitions and chemical reactions under standard conditions
{{< /callout >}}

## The Second Law of Thermodynamics

In the quest to identify a property that may reliably predict the spontaneity of a process, a promising candidate has been identified: entropy. Processes that involve an increase in entropy *of the system* ($\Delta S$ > 0) are very often spontaneous; however, examples to the contrary are plentiful. By expanding consideration of entropy changes to include *the surroundings*, we may reach a significant conclusion regarding the relation between this property and spontaneity. In thermodynamic models, the system and surroundings comprise everything, that is, the universe, and so the following is true:

$$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr}$$

To illustrate this relation, consider again the process of heat flow between two objects, one identified as the system and the other as the surroundings. There are three possibilities for such a process:

1. The objects are at different temperatures, and heat flows from the hotter to the cooler object. *This is always observed to occur spontaneously.* Designating the hotter object as the system and invoking the definition of entropy yields the following:

   $$\Delta S_\text{sys} = \frac{-q_\text{rev}}{T_\text{sys}} \qquad \text{and} \qquad \Delta S_\text{surr} = \frac{q_\text{rev}}{T_\text{surr}}$$

   The magnitudes of $-q_\text{rev}$ and $q_\text{rev}$ are equal, their opposite arithmetic signs denoting loss of heat by the system and gain of heat by the surroundings. Since $T_\text{sys} > T_\text{surr}$ in this scenario, the entropy *decrease* of the system will be less than the entropy *increase* of the surroundings, and so *the entropy of the universe will increase*:

   $$\begin{aligned} &\lvert \Delta S_\text{sys} \rvert < \lvert \Delta S_\text{surr} \rvert \\ &\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} > 0 \end{aligned}$$

2. The objects are at different temperatures, and heat flows from the cooler to the hotter object. *This is never observed to occur spontaneously.* Again designating the hotter object as the system and invoking the definition of entropy yields the following:

   $$\Delta S_\text{sys} = \frac{q_\text{rev}}{T_\text{sys}} \qquad \text{and} \qquad \Delta S_\text{surr} = \frac{-q_\text{rev}}{T_\text{surr}}$$

   The arithmetic signs of $q_\text{rev}$ denote the gain of heat by the system and the loss of heat by the surroundings. The magnitude of the entropy change for the surroundings will again be greater than that for the system, but in this case, the signs of the heat changes (that is, *the direction of the heat flow*) will yield a negative value for $\Delta S_\text{univ}$. *This process involves a decrease in the entropy of the universe.*

3. The objects are at essentially the same temperature, $T_\text{sys} \approx T_\text{surr}$, and so the magnitudes of the entropy changes are essentially the same for both the system and the surroundings. In this case, the entropy change of the universe is zero, and the system is *at equilibrium*.

   $$\begin{aligned} &\lvert \Delta S_\text{sys} \rvert \approx \lvert \Delta S_\text{surr} \rvert \\ &\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} = 0 \end{aligned}$$

These results lead to a profound statement regarding the relation between entropy and spontaneity known as the **second law of thermodynamics**: *all spontaneous changes cause an increase in the entropy of the universe.* A summary of these three relations is provided in the table below.

**The Second Law of Thermodynamics**

| Entropy change of the universe | Process |
|---|---|
| $\Delta S_\text{univ}$ > 0 | spontaneous |
| $\Delta S_\text{univ}$ < 0 | nonspontaneous (spontaneous in opposite direction) |
| $\Delta S_\text{univ}$ = 0 | at equilibrium |

For many realistic applications, the surroundings are vast in comparison to the system. In such cases, the heat gained or lost by the surroundings as a result of some process represents a very small, nearly infinitesimal, fraction of its total thermal energy. For example, combustion of a fuel in air involves transfer of heat from a system (the fuel and oxygen molecules undergoing reaction) to surroundings that are infinitely more massive (the earth’s atmosphere). As a result, $q_\text{surr}$ is a good approximation of $q_\text{rev}$, and the second law may be stated as the following:

$$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} = \Delta S_\text{sys} + \frac{q_\text{surr}}{T}$$

We may use this equation to predict the spontaneity of a process as illustrated in the example below.

**Example.** *Will Ice Spontaneously Melt?* The entropy change for the process

$$\ce{H2O(s) -> H2O(l)}$$

is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system. Is the process spontaneous at −10.00 °C? Is it spontaneous at +10.00 °C?

**Solution.** We can assess the spontaneity of the process by calculating the entropy change of the universe. If $\Delta S_\text{univ}$ is positive, then the process is spontaneous. At both temperatures, $\Delta S_\text{sys}$ = 22.1 J/K and $q_\text{surr}$ = −6.00 kJ.

At −10.00 °C (263.15 K), the following is true:

$$\begin{aligned} \Delta S_\text{univ} &= \Delta S_\text{sys} + \Delta S_\text{surr} = \Delta S_\text{sys} + \frac{q_\text{surr}}{T} \\[6pt] &= 22.1\ \text{J/K} + \frac{-6.00 \times 10^{3}\ \text{J}}{263.15\ \text{K}} = -0.7\ \text{J/K} \end{aligned}$$

$\Delta S_\text{univ}$ < 0, so melting is nonspontaneous (*not* spontaneous) at −10.0 °C.

*Source note:* the source writes $S_\text{univ}$ in this example’s conclusions, in its Check Your Learning, and in the summary, where the change, $\Delta S_\text{univ}$, is meant.

At 10.00 °C (283.15 K), the following is true:

$$\begin{aligned} \Delta S_\text{univ} &= \Delta S_\text{sys} + \frac{q_\text{surr}}{T} \\[6pt] &= 22.1\ \text{J/K} + \frac{-6.00 \times 10^{3}\ \text{J}}{283.15\ \text{K}} = +0.9\ \text{J/K} \end{aligned}$$

$\Delta S_\text{univ}$ > 0, so melting *is* spontaneous at 10.00 °C.

{{< fillin
  question="The entropy change for the process $\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\Delta S_\text{univ}$? Enter the entropy change of the universe for the freezing at −10.00 °C in J/K."
  answer="0.7"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$+0.7\ \text{J/K}$"
  hint="Freezing is the reverse of melting: find the entropy change of the system and the heat the surroundings exchange for the reverse process, then use the second law in the form the example uses."
>}}

{{< multiplechoice
  question="The entropy change for the process $\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\Delta S_\text{univ}$? At −10.00 °C, is the freezing spontaneous or nonspontaneous?"
  answer="spontaneous"
  hint="Freezing is the reverse of melting: find the entropy change of the system and the heat the surroundings exchange for the reverse process, then use the second law in the form the example uses."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="The entropy change for the process $\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\Delta S_\text{univ}$? Enter the entropy change of the universe for the freezing at +10.00 °C in J/K."
  answer="-0.9"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$-0.9\ \text{J/K}$"
  hint="Freezing is the reverse of melting: find the entropy change of the system and the heat the surroundings exchange for the reverse process, then use the second law in the form the example uses."
>}}

{{< multiplechoice
  question="The entropy change for the process $\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\Delta S_\text{univ}$? At +10.00 °C, is the freezing spontaneous or nonspontaneous?"
  answer="nonspontaneous"
  hint="Freezing is the reverse of melting: find the entropy change of the system and the heat the surroundings exchange for the reverse process, then use the second law in the form the example uses."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< selfcheck question="The entropy change for the process $\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K, and the process requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\Delta S_\text{univ}$? Give the reason for your answer." hint="Freezing is the reverse of melting: find the entropy change of the system and the heat the surroundings exchange for the reverse process, then use the second law in the form the example uses." >}}
Entropy is a state function, so $\Delta S_\text{freezing} = -\Delta S_\text{melting}$ = −22.1 J/K and $q_\text{surr}$ = +6.00 kJ. At −10.00 °C spontaneous, +0.7 J/K; at +10.00 °C nonspontaneous, −0.9 J/K.
===CHECKS===
entropy is a state function
at −10.00 °C spontaneous, +0.7 J/K
at +10.00 °C nonspontaneous, −0.9 J/K
{{< /selfcheck >}}

## The Third Law of Thermodynamics

The previous section ([Section 16.2 Entropy](/physical-sciences/chemistry/16-thermodynamics/02-entropy/)) described the various contributions of matter and energy dispersal that contribute to the entropy of a system. With these contributions in mind, consider the entropy of a pure, perfectly crystalline solid possessing no kinetic energy (that is, at a temperature of absolute zero, 0 K). This system may be described by a single microstate, as its purity, perfect crystallinity and complete lack of motion means there is but one possible location for each identical atom or molecule comprising the crystal ($W$ = 1). According to the Boltzmann equation, the entropy of this system is zero.

$$S = k \ln W = k \ln(1) = 0$$

This limiting condition for a system’s entropy represents the **third law of thermodynamics**: *the entropy of a pure, perfect crystalline substance at 0 K is zero.*

Careful calorimetric measurements can be made to determine the temperature dependence of a substance’s entropy and to derive absolute entropy values under specific conditions. **Standard entropies ($S^\circ$)** are for one mole of substance under standard conditions (a pressure of 1 bar and a temperature of 298.15 K; see details regarding standard conditions in the thermochemistry chapter of this text, [Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)). The **standard entropy change ($\Delta S^\circ$)** for a reaction may be computed using standard entropies as shown below:

$$\Delta S^\circ = \sum \nu S^\circ(\text{products}) - \sum \nu S^\circ(\text{reactants})$$

where $\nu$ represents stoichiometric coefficients in the balanced equation representing the process. For example, $\Delta S^\circ$ for the following reaction at room temperature

$$m\text{A} + n\text{B} \longrightarrow x\text{C} + y\text{D}$$

is computed as:

$$\Delta S^\circ = [xS^\circ(\text{C}) + yS^\circ(\text{D})] - [mS^\circ(\text{A}) + nS^\circ(\text{B})]$$

*Source note:* the standard state specifies a pressure, 1 bar, and no temperature; 298.15 K is the temperature at which standard entropies are usually tabulated, as [Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/) and this section’s Key terms say.

A partial listing of standard entropies is provided in the table below, and additional values are provided in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/). The example exercises that follow demonstrate the use of $S^\circ$ values in calculating standard entropy changes for physical and chemical processes.

**Standard entropies for selected substances measured at 1 atm and 298.15 K**

| Substance | $S^\circ$ (J/(mol K)) |
|---|---|
| **carbon** |  |
| C(*s*, graphite) | 5.740 |
| C(*s*, diamond) | 2.38 |
| CO(*g*) | 197.7 |
| CO₂(*g*) | 213.8 |
| CH₄(*g*) | 186.3 |
| C₂H₄(*g*) | 219.3 |
| C₂H₆(*g*) | 229.2 |
| CH₃OH(*l*) | 126.8 |
| C₂H₅OH(*l*) | 160.7 |
| **hydrogen** |  |
| H₂(*g*) | 130.7 |
| H(*g*) | 114.7 |
| H₂O(*g*) | 188.8 |
| H₂O(*l*) | 70.0 |
| HCl(*g*) | 186.8 |
| H₂S(*g*) | 205.7 |
| **oxygen** |  |
| O₂(*g*) | 205.2 |

(Values are approximately equal to those measured at 1 bar, the currently accepted standard state pressure.)

*Source note:* this table prints 186.8 for HCl(*g*) and 205.7 for H₂S(*g*); [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) prints 186.9 and 205.8.

**Example.** *Determination of $\Delta S^\circ$.* Calculate the standard entropy change for the following process:

$$\ce{H2O(g) -> H2O(l)}$$

**Solution.** Calculate the entropy change using standard entropies as shown above:

$$\begin{aligned} \Delta S^\circ &= (1\ \text{mol})(70.0\ \text{J}\ \text{mol}^{-1}\ \text{K}^{-1}) \\ &\quad - (1\ \text{mol})(188.8\ \text{J}\ \text{mol}^{-1}\ \text{K}^{-1}) \\ &= -118.8\ \text{J/K} \end{aligned}$$

The value for $\Delta S^\circ$ is negative, as expected for this phase transition (condensation), which the previous section ([Section 16.2 Entropy](/physical-sciences/chemistry/16-thermodynamics/02-entropy/)) discussed.

{{< fillin
  question="Calculate the standard entropy change for the following process: $\ce{H2(g) + C2H4(g) -> C2H6(g)}$. Enter the standard entropy change in J/K."
  answer="-120.8"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-120.8\ \text{J/K}$"
  hint="Use the equation for the standard entropy change above, taking each substance’s standard entropy from the table of standard entropies above and its coefficient from the balanced equation."
>}}

*Source note:* the answer graded here is not the one the source prints for the standard entropy change; the source’s value does not follow from the table’s data.

**Example.** *Determination of $\Delta S^\circ$.* Calculate the standard entropy change for the combustion of methanol, CH₃OH:

$$\ce{2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)}$$

**Solution.** Calculate the entropy change using standard entropies as shown above:

$$\Delta S^\circ = \sum \nu S^\circ(\text{products}) - \sum \nu S^\circ(\text{reactants})$$

$$\begin{aligned} \Delta S^\circ &= [2\ \text{mol} \times S^\circ(\ce{CO2(g)}) + 4\ \text{mol} \times S^\circ(\ce{H2O(l)})] \\ &\quad - [2\ \text{mol} \times S^\circ(\ce{CH3OH(l)}) + 3\ \text{mol} \times S^\circ(\ce{O2(g)})] \\ &= \{[2(213.8) + 4 \times 70.0] - [2(126.8) + 3(205.2)]\} \\ &= -161.6\ \text{J/K} \end{aligned}$$

{{< fillin
  question="Calculate the standard entropy change for the following reaction: $\ce{Ca(OH)2(s) -> CaO(s) + H2O(l)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the standard entropy change in J/K."
  answer="24.7"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+24.7\ \text{J/K}$"
  hint="Use the equation for the standard entropy change above, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

## Summary

- The second law of thermodynamics states that a spontaneous process increases the entropy of the universe, $\Delta S_\text{univ}$ > 0. If $\Delta S_\text{univ}$ < 0, the process is nonspontaneous, and if $\Delta S_\text{univ}$ = 0, the system is at equilibrium. The third law of thermodynamics establishes the zero for entropy as that of a perfect, pure crystalline solid at 0 K. With only one possible microstate, the entropy is zero. We may compute the standard entropy change for a process by using standard entropy values for the reactants and products involved in the process.

## Key equations

- $\Delta S^\circ = \sum \nu S^\circ(\text{products}) - \sum \nu S^\circ(\text{reactants})$
- $$\Delta S = \frac{q_\text{rev}}{T}$$
- $\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr}$
- $$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} = \Delta S_\text{sys} + \frac{q_\text{surr}}{T}$$

## Key terms

- **second law of thermodynamics** — all spontaneous processes involve an increase in the entropy of the universe.
- **standard entropy ($S^\circ$)** — entropy for one mole of a substance at 1 bar pressure; tabulated values are usually determined at 298.15 K.
- **standard entropy change ($\Delta S^\circ$)** — change in entropy for a reaction calculated using the standard entropies.
- **third law of thermodynamics** — entropy of a perfect crystal at absolute zero (0 K) is zero.

## Practice

### State and explain the second and third laws of thermodynamics

{{< multiplechoice
  question="By calculating $\Delta S_\text{univ}$ at each temperature, determine if the melting of 1 mole of NaCl(*s*) is spontaneous at 500 °C and at 700 °C. $S^\circ_{\ce{NaCl(s)}}$ = 72.11 J/(mol K); $S^\circ_{\ce{NaCl(l)}}$ = 95.06 J/(mol K); $\Delta H^\circ_\text{fusion}$ = 27.95 kJ/mol. At 500 °C, is the melting spontaneous or nonspontaneous?"
  answer="nonspontaneous"
  hint="Find the entropy change of the system from the two standard entropies and the entropy change of the surroundings from the heat they exchange at each temperature in kelvin, then combine the two by the second law."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="By calculating $\Delta S_\text{univ}$ at each temperature, determine if the melting of 1 mole of NaCl(*s*) is spontaneous at 500 °C and at 700 °C. $S^\circ_{\ce{NaCl(s)}}$ = 72.11 J/(mol K); $S^\circ_{\ce{NaCl(l)}}$ = 95.06 J/(mol K); $\Delta H^\circ_\text{fusion}$ = 27.95 kJ/mol. At 700 °C, is the melting spontaneous or nonspontaneous?"
  answer="nonspontaneous"
  hint="Find the entropy change of the system from the two standard entropies and the entropy change of the surroundings from the heat they exchange at each temperature in kelvin, then combine the two by the second law."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< selfcheck question="By calculating $\Delta S_\text{univ}$ at each temperature, determine if the melting of 1 mole of NaCl(*s*) is spontaneous at 500 °C and at 700 °C. $S^\circ_{\ce{NaCl(s)}}$ = 72.11 J/(mol K); $S^\circ_{\ce{NaCl(l)}}$ = 95.06 J/(mol K); $\Delta H^\circ_\text{fusion}$ = 27.95 kJ/mol. What assumptions are made about the thermodynamic information (entropy and enthalpy values) used to solve this problem?" hint="Find the entropy change of the system from the two standard entropies and the entropy change of the surroundings from the heat they exchange at each temperature in kelvin, then combine the two by the second law." >}}
As $\Delta S_\text{univ}$ < 0 at each of these temperatures, melting is not spontaneous at either of them. The given values for entropy and enthalpy are for NaCl at 298 K. It is assumed that these do not change significantly at the higher temperatures used in the problem.
===CHECKS===
melting is not spontaneous at either of them
the given values for entropy and enthalpy are for NaCl at 298 K
it is assumed that these do not change significantly at the higher temperatures
{{< /selfcheck >}}

{{< textin
  question="Complete the statement of the third law of thermodynamics from the body of the section: “the entropy of a pure, perfect ________ substance at 0 K is zero.”"
  answer="crystalline"
  hint="Reread the paragraph that follows the Boltzmann equation in the subsection on the third law."
>}}

### Calculate entropy changes for phase transitions and chemical reactions under standard conditions

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{SnCl4(l) -> SnCl4(g)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="107.2"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+107.2\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{CS2(g) -> CS2(l)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="-86.7"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-86.7\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{Cu(s) -> Cu(g)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="133.23"
  answerForm="sig-figs:5 last-digit:1"
  answerDisplay="$+133.23\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{H2O(l) -> H2O(g)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="118.8"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+118.8\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{2H2(g) + O2(g) -> 2H2O(l)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="-326.6"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-326.6\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{2HCl(g) + Pb(s) -> PbCl2(s) + H2(g)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="-171.9"
  answerForm="sig-figs:4 last-digit:2"
  answerDisplay="$-171.9\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Calculate $\Delta S^\circ$ for the following change: $\ce{Zn(s) + CuSO4(s) -> Cu(s) + ZnSO4(s)}$. (Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="-7.2"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$-7.2\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Determine the entropy change for the combustion of gaseous propane, C₃H₈, under the standard conditions to give gaseous carbon dioxide and water. (The water forms as a gas. Standard entropies are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/).) Enter the entropy change in J/K."
  answer="100.3"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+100.3\ \text{J/K}$"
  hint="Write the balanced equation for the combustion, then use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G."
>}}

{{< fillin
  question="Using the relevant $S^\circ$ values listed in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/), calculate $\Delta S^\circ_{298}$ for the following change: $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$. Enter the entropy change in J/K."
  answer="-198.1"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-198.1\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Using the relevant $S^\circ$ values listed in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/), calculate $\Delta S^\circ_{298}$ for the following change: $\ce{N2(g) + 5/2O2(g) -> N2O5(g)}$. Enter the entropy change in J/K."
  answer="-348.9"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-348.9\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{C(s, graphite) + O2(g) -> CO2(g)}$. Enter the entropy change in J/K."
  answer="2.9"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+2.9\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{O2(g) + N2(g) -> 2NO(g)}$. Enter the entropy change in J/K."
  answer="24.8"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+24.8\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{2Cu(s) + S(g) -> Cu2S(s)}$. Enter the entropy change in J/K."
  answer="-113.2"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-113.2\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{CaO(s) + H2O(l) -> Ca(OH)2(s)}$. Enter the entropy change in J/K."
  answer="-24.7"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-24.7\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{Fe2O3(s) + 3CO(g) -> 2Fe(s) + 3CO2(g)}$. Enter the entropy change in J/K."
  answer="15.5"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+15.5\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

{{< fillin
  question="Use the standard entropy data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\ce{CaSO4*2H2O(s) -> CaSO4(s) + 2H2O(g)}$. Enter the entropy change in J/K."
  answer="290.0"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+290.0\ \text{J/K}$"
  hint="Use the equation for the standard entropy change, taking each substance’s standard entropy from Appendix G and its coefficient from the balanced equation."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 16.3: The Second and Third Laws of Thermodynamics](https://openstax.org/books/chemistry-2e/pages/16-3-the-second-and-third-laws-of-thermodynamics) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the source’s reactions typeset as chemical equations and its equations as KaTeX math, the solution lines of the three worked examples broken into aligned rows to fit the column, the comma after the display of the general reaction dropped, and the left side of the display that follows it, $\Delta S^\circ$, supplied where the source prints none, as it is before the first line of the methanol example’s calculation, and the substances of the general reaction set upright; “and the process requires” for “and requires” in the ice-melting example, a wording correction; the references to the two tables and to the first worked example by number written as “the table below” and “the example below”; each reference to another section of this book linked to that section’s page, the reference to the thermochemistry chapter resolved to Section 5.3; the table of the three cases of the second law given its title as a bold line and two column headings, “Entropy change of the universe” and “Process”, where the source prints only its title row, and the caption of the table of standard entropies set as the bold line above it and its sentence in parentheses as a line below it, its carbon, hydrogen, and oxygen group rows set in bold, as Appendix G sets its group rows, where the source prints them plain; the source’s $S_\text{univ}$ in the conclusions of the ice-melting example, in its Check Your Learning, and in the summary printed as $\Delta S_\text{univ}$, with a Source note; a Source note under the table of standard entropies on its two values that differ from Appendix G; a Source note after the passage that defines standard entropies and their sum, on the temperature its parenthesis gives the standard conditions; the unit of entropy per mole written J/(mol K) in the table heading and the stems, where the source prints $\text{J}\ \text{mol}^{-1}\ \text{K}^{-1}$ or stacks J over mol·K, display math keeping the source’s form; the three worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text — the ice-melting example’s as two fill-ins, each followed by a multiple-choice item on whether the freezing is spontaneous at that temperature, then a self-check carrying the source’s answer, the sentence “Give the reason for your answer.” added to its stem, each stem restating the example’s data, and the other two as one fill-in each — with a sentence added after each stem naming the quantity to enter or the question asked; the unit of the ethane Check Your Learning given as J/K where the source’s answer prints $\text{J}\ \text{K}^{-1}\ \text{mol}^{-1}$, and its key corrected against the table of standard entropies, with a Source note; the 5 end-of-section exercises the source keys adapted into the interactive Practice block as 19 items (16 fill-ins, 2 multiple-choice items, and 1 self-check), one item per lettered part, the lead-in of each lettered part restated in the singular for its one part (“The process occurs” for “All the processes occur”), with a sentence added after each fill-in stem saying what to enter; the sodium chloride exercise asked as two multiple-choice items, one per temperature, each closing with a question added on the melting at that temperature, then as a self-check carrying the whole exercise, its line of data set inline in the stem; the propane exercise’s stem given a parenthesis saying the water forms as a gas, which the source’s key needs and its stem does not state; the references to Appendix G linked to its page in this book, and a parenthesis linking Appendix G added to each part of the first exercise, to the propane exercise, and to the Check Your Learning of the methanol example, the source linking nothing there; the keys of the tin(IV) chloride and solid copper parts of the first exercise and of the graphite part of the last written to the significant figures their data give, each with a Source note; the 5 exercises the source prints no answer for are omitted; and one text-recall item added to the first objective’s group, to bring it to the practice floor: a cloze on the body sentence that states the third law.</small>
