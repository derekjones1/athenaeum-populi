---
title: Collision Theory
description: >-
  The postulates of collision theory, activation energy and the transition
  state, reaction diagrams, and the Arrhenius equation, with its use to find
  activation energies, frequency factors, and rate constants — adapted from
  OpenStax Chemistry 2e, Section 12.5.
source_section: "12.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the postulates of collision theory to explain the effects of physical state, temperature, and concentration on reaction rates
- Define the concepts of activation energy and transition state
- Use the Arrhenius equation in calculations relating rate constants to temperature
{{< /callout >}}

We should not be surprised that atoms, molecules, or ions must collide before they can react with each other. Atoms must be close together to form chemical bonds. This simple premise is the basis for a very powerful theory that explains many observations regarding chemical kinetics, including factors affecting reaction rates.

**Collision theory** is based on the following postulates:

1. The rate of a reaction is proportional to the rate of reactant collisions:

   $$\text{reaction rate} \propto \frac{\#\ \text{collisions}}{\text{time}}$$

2. The reacting species must collide in an orientation that allows contact between the atoms that will become bonded together in the product.
3. The collision must occur with adequate energy to permit mutual penetration of the reacting species’ valence shells so that the electrons can rearrange and form new bonds (and new chemical species).

We can see the importance of the two physical factors noted in postulates 2 and 3, the orientation and energy of collisions, when we consider the reaction of carbon monoxide with oxygen:

$$\ce{2CO(g) + O2(g) -> 2CO2(g)}$$

Carbon monoxide is a pollutant produced by the combustion of hydrocarbon fuels. To reduce this pollutant, automobiles have catalytic converters that use a catalyst to carry out this reaction. It is also a side reaction of the combustion of gunpowder that results in muzzle flash for many firearms. If carbon monoxide and oxygen are present in sufficient amounts, the reaction will occur at high temperature and pressure.

The first step in the gas-phase reaction between carbon monoxide and oxygen is a collision between the two molecules:

$$\ce{CO(g) + O2(g) -> CO2(g) + O(g)}$$

Although there are many different possible orientations the two molecules can have relative to each other, consider the two presented in the figure below. In the first case, the oxygen side of the carbon monoxide molecule collides with the oxygen molecule. In the second case, the carbon side of the carbon monoxide molecule collides with the oxygen molecule. The second case is clearly more likely to result in the formation of carbon dioxide, which has a central carbon atom bonded to two oxygen atoms (O=C=O). This is a rather simple example of how important the orientation of the collision is in terms of creating the desired product of the reaction.

{{< mediafigure src="chemistry/CNX_Chem_12_05_COandO2" kind="diagram" eager="true" alt="Two rows of space-filling models, each a collision followed by an arrow. Top row: a carbon monoxide molecule, a black C sphere joined to a red O sphere, meets an oxygen molecule, two red O spheres, with its oxygen end; a yellow burst marks the point of contact, and the arrow leads to the words “No reaction”. Bottom row: the carbon monoxide molecule meets the oxygen molecule with its carbon end, under the same burst; the arrow leads to a carbon dioxide molecule, a black sphere between two red ones, plus a single red oxygen atom, labeled “More CO₂ formation”." >}}
Illustrated are two collisions that might take place between carbon monoxide and oxygen molecules. The orientation of the colliding molecules partially determines whether a reaction between the two molecules will occur.
{{< /mediafigure >}}

If the collision does take place with the correct orientation, there is still no guarantee that the reaction will proceed to form carbon dioxide. In addition to a proper orientation, the collision must also occur with sufficient energy to result in product formation. When reactant species collide with both proper orientation and adequate energy, they combine to form an unstable species called an **activated complex** or a **transition state**. These species are very short lived and usually undetectable by most analytical instruments. In some cases, sophisticated spectral measurements have been used to observe transition states.

Collision theory explains why most reaction rates increase as concentrations increase. With an increase in the concentration of any reacting substance, the chances for collisions between molecules are increased because there are more molecules per unit of volume. More collisions mean a faster reaction rate, assuming the energy of the collisions is adequate.

## Activation Energy and the Arrhenius Equation

The minimum energy necessary to form a product during a collision between reactants is called the **activation energy ($E_\text{a}$)**. How this energy compares to the kinetic energy provided by colliding reactant molecules is a primary factor affecting the rate of a chemical reaction. If the activation energy is much larger than the average kinetic energy of the molecules, the reaction will occur slowly since only a few fast-moving molecules will have enough energy to react. If the activation energy is much smaller than the average kinetic energy of the molecules, a large fraction of molecules will be adequately energetic and the reaction will proceed rapidly.

The figure below shows how the energy of a chemical system changes as it undergoes a reaction converting reactants to products according to the equation

$$A + B \longrightarrow C + D$$

These **reaction diagrams** are widely used in chemical kinetics to illustrate various properties of the reaction of interest. Viewing the diagram from left to right, the system initially comprises reactants only, *A* + *B*. Reactant molecules with sufficient energy can collide to form a high-energy activated complex or transition state. The unstable transition state can then subsequently decay to yield stable products, *C* + *D*. The diagram depicts the reaction’s activation energy, $E_\text{a}$, as the energy difference between the reactants and the transition state. Using a specific energy, the *enthalpy* (see chapter on thermochemistry, [Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)), the enthalpy change of the reaction, $\Delta H$, is estimated as the energy difference between the reactants and products. In this case, the reaction is exothermic ($\Delta H$ < 0) since it yields a decrease in system enthalpy.

{{< mediafigure src="chemistry/CNX_Chem_12_05_RCooDgm" kind="diagram" alt="A graph of energy against extent of reaction. A black curve starts at the left at a level labeled A + B, rises to a single peak labeled “Transition state”, and falls to a lower level at the right labeled C + D. A dashed line at the A + B level runs from the energy axis to just past the peak, and a second dashed line at the C + D level runs from the energy axis nearly to the right end of the curve. A double-headed arrow labeled Eₐ spans from the upper dashed line to the peak, and a second, labeled ΔH, spans from the upper dashed line down to the lower one." >}}
Reaction diagram for the exothermic reaction $A + B \longrightarrow C + D$.
{{< /mediafigure >}}

The **Arrhenius equation** relates the activation energy and the rate constant, $k$, for many chemical reactions:

$$k = Ae^{-E_\text{a}/RT}$$

In this equation, $R$ is the ideal gas constant, which has a value of 8.314 J/(mol K), $T$ is temperature on the Kelvin scale, $E_\text{a}$ is the activation energy in joules per mole, $e$ is the constant 2.7183, and $A$ is a constant called the **frequency factor**, which is related to the frequency of collisions and the orientation of the reacting molecules.

Postulates of collision theory are nicely accommodated by the Arrhenius equation. The frequency factor, $A$, reflects how well the reaction conditions favor properly oriented collisions between reactant molecules. An increased probability of effectively oriented collisions results in larger values for $A$ and faster reaction rates.

The exponential term, $e^{-E_\text{a}/RT}$, describes the effect of activation energy on reaction rate. According to kinetic molecular theory (see chapter on gases, [Section 9.5 The Kinetic-Molecular Theory](/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory/)), the temperature of matter is a measure of the average kinetic energy of its constituent atoms or molecules. The distribution of energies among the molecules composing a sample of matter at any given temperature is described by the plot shown in panel (a) of the figure below. Two shaded areas under the curve represent the numbers of molecules possessing adequate energy ($RT$) to overcome the activation barriers ($E_\text{a}$). A lower activation energy results in a greater fraction of adequately energized molecules and a faster reaction.

The exponential term also describes the effect of temperature on reaction rate. A higher temperature represents a correspondingly greater fraction of molecules possessing sufficient energy ($RT$) to overcome the activation barrier ($E_\text{a}$), as shown in panel (b) of the figure below. This yields a greater value for the rate constant and a correspondingly faster reaction rate.

{{< mediafigure src="chemistry/CNX_Chem_12_05_SuccessR" kind="diagram" alt="Graphs (a) and (b) of number of molecules against kinetic energy. In (a), one red curve peaks early and tails off; two arrows point down to the tail, “Lower activation energy, Eₐ” and, further right, “Higher activation energy, Eₐ”; the area under the curve is striped gold between them and solid gold beyond the second. In (b), a red curve labeled T₁ peaks high and early, and a black curve labeled T₂ peaks lower and later and lies above the red one in the tail (label: T₁ < T₂). Beyond an arrow labeled Eₐ, the area under the red curve is solid gold and the band between the curves striped gold." >}}
Molecular energy distributions showing numbers of molecules with energies exceeding (a) two different activation energies at a given temperature, and (b) a given activation energy at two different temperatures.
{{< /mediafigure >}}

*Source note:* the source’s parentheses set $RT$ beside the energy a molecule needs. The energy needed to overcome the barrier is the activation energy, $E_\text{a}$; $RT$ measures the molecules’ thermal energy, with which $E_\text{a}$ is compared in the Arrhenius equation.

A convenient approach for determining $E_\text{a}$ for a reaction involves the measurement of $k$ at two or more different temperatures and using an alternate version of the Arrhenius equation that takes the form of a linear equation

$$
\begin{aligned}
\ln k &= \left(\frac{-E_\text{a}}{R}\right)\left(\frac{1}{T}\right) + \ln A \\[6pt]
y &= mx + b
\end{aligned}
$$

A plot of $\ln k$ versus $\frac{1}{T}$ is linear with a slope equal to $\frac{-E_\text{a}}{R}$ and a $y$-intercept equal to $\ln A$.

**Example.** *Determination of $E_\text{a}$.* The variation of the rate constant with temperature for the decomposition of HI(*g*) to H₂(*g*) and I₂(*g*) is given here. What is the activation energy for the reaction?

$$\ce{2HI(g) -> H2(g) + I2(g)}$$

| $T$ (K) | $k$ (L/mol/s) |
|---|---|
| 555 | $3.52 \times 10^{-7}$ |
| 575 | $1.22 \times 10^{-6}$ |
| 645 | $8.59 \times 10^{-5}$ |
| 700 | $1.16 \times 10^{-3}$ |
| 781 | $3.95 \times 10^{-2}$ |

**Solution.** Use the provided data to derive values of $\frac{1}{T}$ and $\ln k$:

| $\frac{1}{T}$ ($\text{K}^{-1}$) | $\ln k$ |
|---|---|
| $1.80 \times 10^{-3}$ | −14.860 |
| $1.74 \times 10^{-3}$ | −13.617 |
| $1.55 \times 10^{-3}$ | −9.362 |
| $1.43 \times 10^{-3}$ | −6.759 |
| $1.28 \times 10^{-3}$ | −3.231 |

The figure below is a graph of $\ln k$ versus $\frac{1}{T}$. In practice, the equation of the line (slope and $y$-intercept) that best fits these plotted data points would be derived using a statistical process called regression. This is helpful for most experimental data because a perfect fit of each data point with the line is rarely encountered. For the data here, the fit is nearly perfect and the slope may be estimated using any two of the provided data pairs. Using the first and last data points permits estimation of the slope.

{{< mediafigure src="chemistry/CNX_Chem_12_05_ArrhPlot" kind="diagram" alt="A graph of ln k, marked from −2 down to −14 in steps of 2, against 1/T in K⁻¹, marked at 1.4, 1.6, and 1.8 × 10⁻³. Five dots lie on one straight line that falls from upper left to lower right. A dashed vertical line labeled Δ(ln k) runs down from the first dot and a dashed horizontal line labeled Δ(1/T) runs from its foot to the last dot, forming a right triangle with the line." >}}
This graph shows the linear relationship between $\ln k$ and $\frac{1}{T}$ for the reaction $\ce{2HI -> H2 + I2}$ according to the Arrhenius equation.
{{< /mediafigure >}}

$$
\begin{aligned}
\text{Slope} &= \frac{\Delta(\ln k)}{\Delta(1/T)} \\[6pt]
&= \frac{(-14.860) - (-3.231)}{(1.8018 \times 10^{-3}\ \text{K}^{-1}) - (1.2804 \times 10^{-3}\ \text{K}^{-1})} \\[6pt]
&= \frac{-11.629}{0.5214 \times 10^{-3}\ \text{K}^{-1}} = -2.2303 \times 10^{4}\ \text{K} \\[6pt]
&= -\frac{E_\text{a}}{R} \\[6pt]
E_\text{a} &= -\text{slope} \times R \\
&= -(-2.2303 \times 10^{4}\ \text{K} \times 8.314\ \text{J mol}^{-1}\ \text{K}^{-1}) \\
&= 1.85 \times 10^{5}\ \text{J mol}^{-1} \text{ or } 185\ \text{kJ mol}^{-1}
\end{aligned}
$$

*Source note:* the source rounds the intermediate values of this example’s calculations before it subtracts or divides them. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the result is printed with three significant figures, as its data support, where the source prints two.

Alternative approach: A more expedient approach involves deriving activation energy from measurements of the rate constant at just two temperatures. In this approach, the Arrhenius equation is rearranged to a convenient two-point form:

$$\ln \frac{k_1}{k_2} = \frac{E_\text{a}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

Rearranging this equation to isolate activation energy yields:

$$E_\text{a} = -R\left(\frac{\ln k_2 - \ln k_1}{(1/T_2) - (1/T_1)}\right)$$

Any two data pairs may be substituted into this equation—for example, the first and last entries from the above data table:

$$
\begin{aligned}
E_\text{a} &= -8.314\ \text{J mol}^{-1}\ \text{K}^{-1} \\
&\quad \times \left(\frac{-3.231 - (-14.860)}{1.2804 \times 10^{-3}\ \text{K}^{-1} - 1.8018 \times 10^{-3}\ \text{K}^{-1}}\right)
\end{aligned}
$$

and the result is $E_\text{a}$ = $1.85 \times 10^{5}$ J/mol or 185 kJ/mol.

This approach yields the same result as the more rigorous graphical approach used above, as expected. In practice, the graphical approach typically provides more reliable results when working with actual experimental data.

*Source note:* the data of this example do not lie exactly on one line: its ten pairs of rows give activation energies from 165 to 198 kJ/mol. The first and last rows, used here, give 185 kJ/mol, and the graphical approach above reads its slope from the same two points.

{{< fillin
  question="The rate constant for the rate of decomposition of N₂O₅ to NO and O₂ in the gas phase is 1.66 L/mol/s at 650 K and 7.39 L/mol/s at 700 K: $\ce{2N2O5(g) -> 4NO(g) + 3O2(g)}$. Assuming the kinetics of this reaction are consistent with the Arrhenius equation, calculate the activation energy for this decomposition. Enter the activation energy in kJ/mol."
  answer="110"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$110\ \text{kJ/mol}$"
  hint="Use the two-point form of the Arrhenius equation, rearranged to isolate the activation energy, with $R$ in J/(mol K)."
>}}

*Source note:* the stem prints these rate constants in L/mol/s, the unit of a second-order rate constant, and NO as a product; [Section 12.3 Rate Laws](/physical-sciences/chemistry/12-kinetics/03-rate-laws/) gives this decomposition a first-order rate law and NO₂ as its product. The answer graded here follows the stem as printed.

## Summary

- Chemical reactions typically require collisions between reactant species. These reactant collisions must be of proper orientation and sufficient energy in order to result in product formation. Collision theory provides a simple but effective explanation for the effect of many experimental parameters on reaction rates. The Arrhenius equation describes the relation between a reaction’s rate constant, activation energy, temperature, and dependence on collision orientation.

## Key equations

- $\displaystyle k = Ae^{-E_\text{a}/RT}$
- $\displaystyle \ln k = \left(\frac{-E_\text{a}}{R}\right)\left(\frac{1}{T}\right) + \ln A$
- $\displaystyle \ln \frac{k_1}{k_2} = \frac{E_\text{a}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$

## Key terms

- **activated complex** — (also, transition state) unstable combination of reactant species formed during a chemical reaction.
- **activation energy ($E_\text{a}$)** — minimum energy necessary in order for a reaction to take place.
- **Arrhenius equation** — mathematical relationship between a reaction’s rate constant, activation energy, and temperature.
- **collision theory** — model that emphasizes the energy and orientation of molecular collisions to explain and predict reaction kinetics.
- **frequency factor ($A$)** — proportionality constant in the Arrhenius equation, related to the relative number of collisions having an orientation capable of leading to product formation.
- **reaction diagram** — graph of the energy of a system against the extent of reaction, used in chemical kinetics to illustrate various properties of a reaction.

## Practice

### Use the postulates of collision theory to explain the effects of physical state, temperature, and concentration on reaction rates

{{< selfcheck question="Chemical reactions occur when reactants collide. What are two factors that may prevent a collision from producing a chemical reaction?" hint="Reread the postulates of collision theory at the start of the section." >}}
The reactants either may be moving too slowly to have enough kinetic energy to exceed the activation energy for the reaction, or the orientation of the molecules when they collide may prevent the reaction from occurring.
===CHECKS===
the reactants either may be moving too slowly
to have enough kinetic energy to exceed the activation energy for the reaction
the orientation of the molecules when they collide may prevent the reaction from occurring
{{< /selfcheck >}}

{{< fillin
  question="The rate of a certain reaction doubles for every 10 °C rise in temperature. How much faster does the reaction proceed at 45 °C than at 25 °C? Enter how many times faster as a number."
  answer="4"
  answerForm="whole-number"
  answerDisplay="$4$"
  hint="Use the rule the stem states, applied over the whole temperature change."
>}}

{{< fillin
  question="The rate of a certain reaction doubles for every 10 °C rise in temperature. How much faster does the reaction proceed at 95 °C than at 25 °C? Enter how many times faster as a number."
  answer="128"
  answerForm="whole-number"
  answerDisplay="$128$"
  hint="Use the rule the stem states, applied over the whole temperature change."
>}}

{{< selfcheck question="Use the [PhET Reactions & Rates interactive simulation](http://openstax.org/l/16PHETreaction) to simulate a system. On the “Single collision” tab of the simulation applet, enable the “Energy view” by clicking the “+” icon. Select the first $\ce{A + BC -> AB + C}$ reaction (A is yellow, B is purple, and C is navy blue). Using the “angled shot” option, try launching the A atom with varying angles, but with more Total energy than the transition state. What happens when the A atom hits the BC molecule from different directions? Why?" hint="Compare what you see with the postulates of collision theory at the start of the section." >}}
The A atom has enough energy to react with BC; however, the different angles at which it bounces off of BC without reacting indicate that the orientation of the molecule is an important part of the reaction kinetics and determines whether a reaction will occur.
===CHECKS===
the A atom has enough energy to react with BC
the different angles at which it bounces off of BC without reacting
the orientation of the molecule is an important part of the reaction kinetics
determines whether a reaction will occur
{{< /selfcheck >}}

### Define the concepts of activation energy and transition state

{{< selfcheck question="What is the activation energy of a reaction, and how is this energy related to the activated complex of the reaction?" hint="Reread the paragraph that introduces the activated complex and the definition of activation energy that follows it." >}}
The activation energy is the minimum amount of energy necessary to form the activated complex in a reaction. It is usually expressed as the energy necessary to form one mole of activated complex.
===CHECKS===
the activation energy is the minimum amount of energy
necessary to form the activated complex in a reaction
usually expressed as the energy necessary to form one mole of activated complex
{{< /selfcheck >}}

{{< textin
  question="In chemical kinetics, a ________ is used to illustrate various properties of a reaction."
  answer="reaction diagram"
  accept="potential energy diagram|energy diagram|reaction energy diagram|reaction coordinate diagram"
  hint="Reread the definition in the Key terms list."
>}}

### Use the Arrhenius equation in calculations relating rate constants to temperature

{{< selfcheck question="Describe how graphical methods can be used to determine the activation energy of a reaction from a series of data that includes the rate of reaction at varying temperatures." hint="Reread the linear form of the Arrhenius equation and the paragraph after it." >}}
After finding $k$ at several different temperatures, a plot of $\ln k$ versus $\frac{1}{T}$ gives a straight line with the slope $\frac{-E_\text{a}}{R}$ from which $E_\text{a}$ may be determined.
===CHECKS===
after finding k at several different temperatures
a plot of ln k versus 1/T
gives a straight line with the slope −Eₐ/R
from which Eₐ may be determined
{{< /selfcheck >}}

{{< fillin
  question="The rate constant at 325 °C for the decomposition reaction $\ce{C4H8 -> 2C2H4}$ is $6.1 \times 10^{-8}$ $\text{s}^{-1}$, and the activation energy is 261 kJ per mole of C₄H₈. Determine the frequency factor for the reaction. Enter the frequency factor in $\text{s}^{-1}$."
  answer="3.8\times10^{15}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.8 \times 10^{15}\ \text{s}^{-1}$"
  hint="Rearrange the Arrhenius equation to isolate the frequency factor, with the temperature in kelvin and the activation energy in joules per mole."
>}}

*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the stem’s data.

{{< fillin
  question="An elevated level of the enzyme alkaline phosphatase (ALP) in human serum is an indication of possible liver or bone disorder. The level of serum ALP is so low that it is very difficult to measure directly. However, ALP catalyzes a number of reactions, and its relative concentration can be determined by measuring the rate of one of these reactions under controlled conditions. One such reaction is the conversion of p‑nitrophenyl phosphate (PNPP) to p‑nitrophenoxide ion (PNP) and phosphate ion. Control of temperature during the test is very important; the rate of the reaction increases 1.47 times if the temperature changes from 30 °C to 37 °C. What is the activation energy for the ALP‑catalyzed conversion of PNPP to PNP and phosphate? Enter the activation energy in kJ/mol."
  answer="40"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$40\ \text{kJ/mol}$"
  hint="Use the two-point form of the Arrhenius equation, with the ratio of the rates as the ratio of the rate constants and the temperatures in kelvin."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

Use this table for the next question.

| Temperature (K) | $k$ (L/mol/s) |
|---|---|
| 555 | $6.23 \times 10^{-7}$ |
| 575 | $2.42 \times 10^{-6}$ |
| 645 | $1.44 \times 10^{-4}$ |
| 700 | $2.01 \times 10^{-3}$ |

{{< fillin
  question="Hydrogen iodide, HI, decomposes in the gas phase to produce hydrogen, H₂, and iodine, I₂. The value of the rate constant, $k$, for the reaction was measured at several different temperatures and the data are shown here, in the table above. What is the value of the activation energy (in kJ/mol) for this reaction?"
  answer="180"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$180\ \text{kJ/mol}$"
  hint="Use the two-point form of the Arrhenius equation, or the slope of a plot of $\ln k$ against $\frac{1}{T}$; any two rows of the table give the same result."
>}}

*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the table’s data.

{{< fillin
  question="The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: $\text{rate} = k[\ce{C12H22O11}]$. (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) In neutral solution, $k$ = $2.1 \times 10^{-11}$ $\text{s}^{-1}$ at 27 °C and $8.5 \times 10^{-11}$ $\text{s}^{-1}$ at 37 °C. Determine the activation energy, the frequency factor, and the rate constant for this equation at 47 °C (assuming the kinetics remain consistent with the Arrhenius equation at this temperature). Enter the activation energy in kJ/mol."
  answer="110"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$110\ \text{kJ/mol}$"
  hint="Use the two-point form of the Arrhenius equation for the activation energy, then the Arrhenius equation itself for the frequency factor and the rate constant at 47 °C, carrying the activation energy unrounded."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: $\text{rate} = k[\ce{C12H22O11}]$. (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) In neutral solution, $k$ = $2.1 \times 10^{-11}$ $\text{s}^{-1}$ at 27 °C and $8.5 \times 10^{-11}$ $\text{s}^{-1}$ at 37 °C. Determine the activation energy, the frequency factor, and the rate constant for this equation at 47 °C (assuming the kinetics remain consistent with the Arrhenius equation at this temperature). Enter the frequency factor in $\text{s}^{-1}$."
  answer="1.4\times10^{8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.4 \times 10^{8}\ \text{s}^{-1}$"
  hint="Use the two-point form of the Arrhenius equation for the activation energy, then the Arrhenius equation itself for the frequency factor and the rate constant at 47 °C, carrying the activation energy unrounded."
>}}

*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the stem’s data.

{{< fillin
  question="The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: $\text{rate} = k[\ce{C12H22O11}]$. (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) In neutral solution, $k$ = $2.1 \times 10^{-11}$ $\text{s}^{-1}$ at 27 °C and $8.5 \times 10^{-11}$ $\text{s}^{-1}$ at 37 °C. Determine the activation energy, the frequency factor, and the rate constant for this equation at 47 °C (assuming the kinetics remain consistent with the Arrhenius equation at this temperature). Enter the rate constant at 47 °C in $\text{s}^{-1}$."
  answer="3.2\times10^{-10}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.2 \times 10^{-10}\ \text{s}^{-1}$"
  hint="Use the two-point form of the Arrhenius equation for the activation energy, then the Arrhenius equation itself for the frequency factor and the rate constant at 47 °C, carrying the activation energy unrounded."
>}}

{{< fillin
  question="The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: $\text{rate} = k[\ce{C12H22O11}]$. (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) When a solution of sucrose with an initial concentration of 0.150 *M* reaches equilibrium, the concentration of sucrose is $1.65 \times 10^{-7}$ *M*. How long will it take the solution to reach equilibrium at 27 °C in the absence of a catalyst? Because the concentration of sucrose at equilibrium is so low, assume that the reaction is irreversible. (In neutral solution, $k$ = $2.1 \times 10^{-11}$ $\text{s}^{-1}$ at 27 °C.) Enter the time in hours."
  answer="1.8\times10^{8}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.8 \times 10^{8}\ \text{h}$"
  hint="Use the integrated rate law for a first-order reaction from Section 12.4 Integrated Rate Laws, then convert seconds to hours."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< selfcheck question="The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: $\text{rate} = k[\ce{C12H22O11}]$. (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) Why does assuming that the reaction is irreversible simplify the calculation in the previous item?" hint="Recall what the integrated rate law for a first-order reaction, from Section 12.4 Integrated Rate Laws, assumes about the reaction." >}}
Assuming that the reaction is irreversible simplifies the calculation because we do not have to account for any reactant that, having been converted to product, returns to the original state.
===CHECKS===
we do not have to account for any reactant
having been converted to product, returns to the original state
{{< /selfcheck >}}

---

<small>This section is adapted from [Chemistry 2e, Section 12.5: Collision Theory](https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the four images re-encoded as WebP, every one marked as a diagram, and every alt text written from the image (among other differences, the source alt of the carbon monoxide collision figure describes surrounding molecules, a dividing dashed line, and three carbon dioxide molecules the drawing does not show; the source alt of the graph of energy against extent of reaction calls the curve dashed before its peak, where the drawing draws it solid; and the source alt of the energy-distribution figure labels its vertical axis as a fraction of molecules, where the drawing labels it the number of molecules, and names only one of the two activation energies its first graph marks); references to numbered figures replaced by describing phrases, the panels of the energy-distribution figure named by their printed letters; the two references to a chapter, on thermochemistry and on gases, each followed by the section meant, Section 5.3 Enthalpy and Section 9.5 The Kinetic-Molecular Theory, each reference to another section of this book linked to that section’s page; the unit of $R$ written J/(mol K) in the sentence that gives its value and in a hint, where the source prints J/mol/K, the worked example’s display math keeping the source’s form; after the figure of molecular energy distributions, a Source note on the source’s setting of $RT$ beside the energy needed to overcome the barrier; after the paragraph comparing the two approaches of the worked example, a Source note that its data do not lie exactly on one line; after the Check Your Learning, a Source note that its rate constants’ unit and its products differ from those Section 12.3 gives for the same decomposition; a period added after the rate law in the sucrose stems, before the parenthesis; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the longer lines of the worked example broken into aligned rows to fit the column; the units of the rate constants in the heading of the hydrogen iodide exercise’s table and of the activation energy in the result sentence of the worked example’s alternative approach written with slashes, the module’s own prose form, where the source prints negative exponents; in the worked example, the reciprocal temperatures of the first and last data points and the slope printed with the digits that are carried in both calculations, and the activation energy printed to the three significant figures its data support rather than the source’s two, with a Source note; the worked example set as prose, followed by its Check Your Learning as a fill-in with a sentence added after the stem naming the unit, the printed answer serving as its key rather than appearing as text; the end-of-section exercises adapted into the interactive Practice block, with the 9 exercises the source keys carried as 14 items: 9 fill-ins and 5 self-checks — for the doubling-rate exercise, one fill-in per pair of temperatures; for the sucrose exercise, one fill-in each for the activation energy, the frequency factor, and the rate constant at 47 °C, each repeating the stem whole, one fill-in for the time to reach equilibrium, whose stem restates the rate constant at 27 °C in a parenthesis, and a self-check, whose question names the earlier part as the previous item; and one fill-in each for the other three numeric exercises — each fill-in with a sentence added after the stem naming the quantity and its unit, except the hydrogen iodide item, whose stem names its unit; the stems of the lettered parts written as the exercise’s lead-in followed by the part, the letters dropped; the hydrogen iodide exercise’s data table placed once above its item, the stem saying “in the table above” after the words that name the data; the source’s keys for the frequency factor of the C₄H₈ decomposition, for the activation energy from the hydrogen iodide table, and for the frequency factor of the sucrose hydrolysis corrected, since they do not follow from the data, each with a Source note after its item; the keys of the alkaline phosphatase exercise, of the sucrose activation energy, and of the sucrose time to reach equilibrium written to the number of significant figures their data give, which is not the number the source prints, each with a Source note after its item; one filler text-recall item added to the group on activation energy and the transition state, which one keyed exercise reaches: a recall of the Key terms definition of the graph that illustrates a reaction’s properties, written as a sentence; “a value 8.314” printed “a value of 8.314”, a comma between a subject and its verb dropped from the model answer on graphical methods, and the dash of “ALP–catalyzed” set as a hyphen; the Key terms definition of the graph of energy against extent of reaction opened with the noun the source leaves out; reciprocal temperatures in a denominator written with a slash; a line added above the hydrogen iodide data table that says which question uses it; in the graph of the worked example, the dashed triangle redrawn to run from the first data point to the last; and the 8 exercises the source prints no answer for are omitted.</small>
