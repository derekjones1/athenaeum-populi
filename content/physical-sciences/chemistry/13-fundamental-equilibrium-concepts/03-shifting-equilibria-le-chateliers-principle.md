---
title: "Shifting Equilibria: Le Châtelier’s Principle"
description: >-
  How changes in concentration, volume, and temperature stress an equilibrium,
  how Le Châtelier’s principle predicts the shift, why a catalyst leaves the
  equilibrium constant unchanged, and the Haber-Bosch synthesis of ammonia —
  adapted from OpenStax Chemistry 2e, Section 13.3.
source_section: "13.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the ways in which an equilibrium system can be stressed
- Predict the response of a stressed equilibrium using Le Châtelier’s principle
{{< /callout >}}

A system at equilibrium is in a state of dynamic balance, with forward and reverse reactions taking place at equal rates. If an equilibrium system is subjected to a change in conditions that affects these reaction rates differently (a *stress*), then the rates are no longer equal and the system is not at equilibrium. The system will subsequently experience a net reaction in the direction of greater rate (a *shift*) that will re-establish the equilibrium. This phenomenon is summarized by **Le Châtelier’s principle**: *if an equilibrium system is stressed, the system will experience a shift in response to the stress that re-establishes equilibrium*.

Reaction rates are affected primarily by concentrations, as described by the reaction’s rate law, and temperature, as described by the Arrhenius equation. Consequently, changes in concentration and temperature are the two stresses that can shift an equilibrium.

## Effect of a Change in Concentration

If an equilibrium system is subjected to a change in the concentration of a reactant or product species, the rate of either the forward or the reverse reaction will change. As an example, consider the equilibrium reaction

$$\ce{H2(g) + I2(g) <=> 2HI(g)} \qquad K_c = 50.0 \text{ at } 400\ {}^\circ\text{C}$$

*Source note:* the exercises of [Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/) and [Section 13.4 Equilibrium Calculations](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations/) give this constant as 50.2 at 448 °C. The enthalpies of formation in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) make the reaction exothermic, so the constant at 400 °C, the lower temperature, would be the larger of the two; nothing in this section depends on the value.

The rate laws for the forward and reverse reactions are

$$
\begin{aligned}
&\textit{forward} \quad \ce{H2(g) + I2(g) -> 2HI(g)} && \text{rate}_\text{f} = k_\text{f}[\ce{H2}]^m[\ce{I2}]^n \\
&\textit{reverse} \quad \ce{2HI(g) -> H2(g) + I2(g)} && \text{rate}_\text{r} = k_\text{r}[\ce{HI}]^x
\end{aligned}
$$

When this system is at equilibrium, the forward and reverse reaction rates are equal.

$$\text{rate}_\text{f} = \text{rate}_\text{r}$$

If the system is stressed by adding reactant, either H₂ or I₂, the resulting increase in concentration causes the rate of the forward reaction to increase, exceeding that of the reverse reaction:

$$\text{rate}_\text{f} > \text{rate}_\text{r}$$

The system will experience a temporary net reaction in the forward direction to re-establish equilibrium (*the equilibrium will shift right*). This same shift will result if some product HI is removed from the system, which decreases the rate of the reverse reaction, again resulting in the same imbalance in rates.

The same logic can be used to explain the left shift that results from either removing reactant or adding product to an equilibrium system. Adding product increases the rate of the reverse reaction, and removing reactant decreases the rate of the forward reaction; either way, the result is an imbalance in rates

$$\text{rate}_\text{f} < \text{rate}_\text{r}$$

and a temporary net reaction in the reverse direction to re-establish equilibrium.

*Source note:* the source says that both stresses increase the rate of the reverse reaction. Removing a reactant leaves the reverse rate as it was and lowers the forward rate, as the paragraph on the right shift says of removing HI and the reverse rate.

As an alternative to this kinetic interpretation, the effect of changes in concentration on equilibria can be rationalized in terms of reaction quotients. When the system is at equilibrium,

$$Q_c = \frac{[\ce{HI}]^2}{[\ce{H2}][\ce{I2}]} = K_c$$

If reactant is added (increasing the denominator of the reaction quotient) or product is removed (decreasing the numerator), then $Q_c < K_c$ and the equilibrium will shift right. Note that the three different ways of inducing this stress result in three different changes in the composition of the equilibrium mixture. If H₂ is added, the right shift will consume I₂ and produce HI as equilibrium is re-established, yielding a mixture with greater concentrations of H₂ and HI and a lesser concentration of I₂ than was present before. If I₂ is added, the new equilibrium mixture will have greater concentrations of I₂ and HI and a lesser concentration of H₂. Finally, if HI is removed, the concentrations of all three species will be lower when equilibrium is reestablished. Despite these differences in composition, *the value of the equilibrium constant will be the same after the stress as it was before* (per the law of mass action). The same logic may be applied for stresses involving removing reactants or adding product, in which case $Q_c > K_c$ and the equilibrium will shift left.

For gas-phase equilibria such as this one, some additional perspectives on changing the concentrations of reactants and products are worthy of mention. The partial pressure $P$ of an ideal gas is proportional to its molar concentration $M$,

$$M = \frac{n}{V} = \frac{P}{RT}$$

and so changes in the partial pressures of any reactant or product are essentially changes in concentrations and thus yield the same effects on equilibria. Aside from adding or removing reactant or product, the pressures (concentrations) of species in a gas-phase equilibrium can also be changed by *changing the volume occupied by the system*. Since all species of a gas-phase equilibrium occupy the same volume, a given change in volume will change the concentrations of all reactants and products by the same factor. In order to discern what shift, if any, this type of stress will induce, the stoichiometry of the reaction must be considered.

*Source note:* the source says that a change in volume causes “the same change in concentration” for reactants and products. Species at different concentrations change by different amounts; what is the same for all of them is the factor, as the example below shows.

At equilibrium, the reaction H₂(*g*) + I₂(*g*) ⇌ 2HI(*g*) is described by the reaction quotient

$$Q_P = \frac{{P_\ce{HI}}^2}{P_{\ce{H2}}\,P_{\ce{I2}}} = K_P$$

If the volume occupied by an equilibrium mixture of these species is decreased by a factor of 3, the partial pressures of all three species will be increased by a factor of 3:

$$
\begin{aligned}
Q_P' &= \frac{(3P_\ce{HI})^2}{3P_{\ce{H2}}\,3P_{\ce{I2}}} = \frac{9{P_\ce{HI}}^2}{9P_{\ce{H2}}\,P_{\ce{I2}}} \\[6pt]
&= \frac{{P_\ce{HI}}^2}{P_{\ce{H2}}\,P_{\ce{I2}}} = Q_P = K_P \\[6pt]
Q_P' &= Q_P = K_P
\end{aligned}
$$

And so, changing the volume of this gas-phase equilibrium mixture does not result in a shift of the equilibrium.

A similar treatment of a different system, 2NO₂(*g*) ⇌ 2NO(*g*) + O₂(*g*), however, yields a different result:

$$
\begin{aligned}
Q_P &= \frac{{P_\ce{NO}}^2\,P_{\ce{O2}}}{{P_{\ce{NO2}}}^2} \\[6pt]
Q_P' &= \frac{(3P_\ce{NO})^2\,3P_{\ce{O2}}}{(3P_{\ce{NO2}})^2} = \frac{9{P_\ce{NO}}^2\,3P_{\ce{O2}}}{9{P_{\ce{NO2}}}^2} \\[6pt]
&= \frac{27{P_\ce{NO}}^2\,P_{\ce{O2}}}{9{P_{\ce{NO2}}}^2} = \frac{3{P_\ce{NO}}^2\,P_{\ce{O2}}}{{P_{\ce{NO2}}}^2} = 3Q_P > K_P \\[6pt]
Q_P' &= 3Q_P > K_P
\end{aligned}
$$

In this case, the change in volume results in a reaction quotient greater than the equilibrium constant, and so the equilibrium will shift left.

These results illustrate the relationship between the stoichiometry of a gas-phase equilibrium and the effect of a volume-induced pressure (concentration) change. If the total molar amounts of reactants and products are equal, as in the first example, a change in volume does not shift the equilibrium. If the molar amounts of reactants and products are different, a change in volume will shift the equilibrium in a direction that better “accommodates” the volume change. In the second example, two moles of reactant (NO₂) yield three moles of product (2NO + O₂), and so decreasing the system volume causes the equilibrium to shift left since the reverse reaction produces less gas (2 mol) than the forward reaction (3 mol). Conversely, increasing the volume of this equilibrium system would result in a shift towards products.

{{< callout type="info" >}}
**Link to Learning**

Check out this [link to see a dramatic visual demonstration of how equilibrium changes with pressure changes](http://openstax.org/l/16equichange).
{{< /callout >}}

{{< callout type="info" >}}
**Chemistry in Everyday Life.** *Equilibrium and Soft Drinks.*

The connection between chemistry and carbonated soft drinks goes back to 1767, when Joseph Priestley (1733–1804) developed a method of infusing water with carbon dioxide to make carbonated water. Priestley’s approach involved production of carbon dioxide by reacting oil of vitriol (sulfuric acid) with chalk (calcium carbonate).

The carbon dioxide was then dissolved in water, reacting to produce carbonic acid, a weak acid that subsequently ionized to yield bicarbonate and hydrogen ions:

$$
\begin{aligned}
&\text{dissolution} && \ce{CO2(g) <=> CO2(aq)} \\
&\text{hydrolysis} && \ce{CO2(aq) + H2O(l) <=> H2CO3(aq)} \\
&\text{ionization} && \ce{H2CO3(aq) <=> HCO3-(aq) + H+(aq)}
\end{aligned}
$$

*Source note:* the source names the acid “hydrogen carbonate”; [Section 2.7 Chemical Nomenclature](/physical-sciences/chemistry/02-atoms-molecules-and-ions/07-chemical-nomenclature/) names H₂CO₃ carbonic acid.

These same equilibrium reactions are the basis of today’s soft-drink carbonation process. Beverages are exposed to a high pressure of gaseous carbon dioxide during the process to shift the first equilibrium above to the right, resulting in desirably high concentrations of dissolved carbon dioxide and, per similar shifts in the other two equilibria, its hydrolysis and ionization products. A bottle or can is then nearly filled with the carbonated beverage, leaving a relatively small volume of air in the container above the beverage surface (the *headspace*) before it is sealed. The pressure of carbon dioxide in the container headspace is very low immediately after sealing, but it rises as the dissolution equilibrium is re-established by shifting to the left. Since the volume of the beverage is significantly greater than the volume of the headspace, only a relatively small amount of dissolved carbon dioxide is lost to the headspace.

When a carbonated beverage container is opened, a hissing sound is heard as pressurized CO₂ escapes from the headspace. This causes the dissolution equilibrium to shift left, resulting in a decrease in the concentration of dissolved CO₂ and subsequent left-shifts of the hydrolysis and ionization equilibria. Fortunately for the consumer, the dissolution equilibrium is usually re-established slowly, and so the beverage may be enjoyed while its dissolved carbon dioxide concentration remains palatably high. Once the equilibria are re-established, the CO₂(*aq*) concentration will be significantly lowered, and the beverage acquires a characteristic taste referred to as “flat.”

{{< mediafigure src="chemistry/CNX_Chem_13_01_SuperSat" kind="photo" eager="true" alt="A close-up photograph of the shoulder of a clear bottle of dark brown cola, a thumb at its lower left. A thick layer of tan foam stands above the dark liquid, below the empty neck. Drawn over the liquid are thirteen small molecular models, each a dark gray ball between two red balls, and seven curved white arrows that point upward from among the models toward the foam." >}}
Opening a soft-drink bottle lowers the CO₂ pressure above the beverage, shifting the dissolution equilibrium and releasing dissolved CO₂ from the beverage. (credit: modification of work by “D Coetzee”/Flickr)
{{< /mediafigure >}}
{{< /callout >}}

## Effect of a Change in Temperature

Consistent with the law of mass action, an equilibrium stressed by a change in concentration will shift to re-establish equilibrium without any change in the value of the equilibrium constant, $K$. When an equilibrium shifts in response to a temperature change, however, it is re-established with a different relative composition that exhibits a different value for the equilibrium constant.

To understand this phenomenon, consider the elementary reaction

$$A \rightleftharpoons B$$

Since this is an elementary reaction, the rate laws for the forward and reverse may be derived directly from the balanced equation’s stoichiometry:

$$
\begin{aligned}
\text{rate}_\text{f} &= k_\text{f}[A] \\
\text{rate}_\text{r} &= k_\text{r}[B]
\end{aligned}
$$

When the system is at equilibrium,

$$\text{rate}_\text{r} = \text{rate}_\text{f}$$

Substituting the rate laws into this equality and rearranging gives

$$
\begin{aligned}
k_\text{f}[A] &= k_\text{r}[B] \\[6pt]
\frac{[B]}{[A]} &= \frac{k_\text{f}}{k_\text{r}} = K_c
\end{aligned}
$$

The equilibrium constant is seen to be a mathematical function of the rate constants for the forward and reverse reactions. Since the rate constants vary with temperature as described by the Arrhenius equation, it stands to reason that the equilibrium constant will likewise vary with temperature (assuming the rate constants are affected to different extents by the temperature change). For more complex reactions involving multistep reaction mechanisms, a similar but more complex mathematical relation exists between the equilibrium constant and the rate constants of the steps in the mechanism. Regardless of how complex the reaction may be, the temperature-dependence of its equilibrium constant persists.

Predicting the shift an equilibrium will experience in response to a change in temperature is most conveniently accomplished by considering the enthalpy change of the reaction. For example, the decomposition of dinitrogen tetroxide is an endothermic (heat-consuming) process:

$$\ce{N2O4(g) <=> 2NO2(g)} \qquad \Delta H = +57.20\ \text{kJ}$$

For purposes of applying Le Châtelier’s principle, heat ($q$) may be viewed as a reactant:

$$\text{heat} + \ce{N2O4(g) <=> 2NO2(g)}$$

Raising the temperature of the system is akin to increasing the amount of a reactant, and so the equilibrium will shift to the right. Lowering the system temperature will likewise cause the equilibrium to shift left. For exothermic processes, heat is viewed as a product of the reaction and so the opposite temperature dependence is observed.

## Effect of a Catalyst

The kinetics chapter of this text ([Section 12.7 Catalysis](/physical-sciences/chemistry/12-kinetics/07-catalysis/)) identifies a *catalyst* as a substance that enables a reaction to proceed via a different mechanism with an accelerated rate. The catalyzed reaction mechanism involves a lower energy transition state than the uncatalyzed reaction, resulting in a lower activation energy, $E_\text{a}$, and a correspondingly greater rate constant.

To discern the effect of catalysis on an equilibrium system, consider the reaction diagram for a simple one-step (elementary) reaction shown in the figure below. The lowered transition state energy of the catalyzed reaction results in lowered activation energies for both the forward and the reverse reactions. Consequently, both forward and reverse reactions are accelerated, and equilibrium is achieved more quickly *but without a change in the equilibrium constant*.

{{< mediafigure src="chemistry/CNX_Chem_13_03_catalyst" kind="diagram" alt="An energy diagram: energy on the vertical axis against extent of reaction on the horizontal axis, with no scale. A red curve and a blue curve start on one level at the left, rise to a peak, and fall to one lower level at the right. The red peak is the higher, reaching a black dashed line labeled “Transition state”; the blue peak reaches a lower blue dashed line. In each color, an arrow labeled Eₐ forward spans from the starting level up to that curve’s dashed line, and an arrow labeled Eₐ reverse from the final level up to it; the red arrows are the longer." >}}
Reaction diagrams for an elementary process in the absence (red) and presence (blue) of a catalyst. The presence of catalyst lowers the activation energies of both the forward and reverse reactions but does not affect the value of the equilibrium constant.
{{< /mediafigure >}}

An interesting case study highlighting these equilibrium concepts is the industrial production of ammonia, NH₃. This substance is among the “top 10” industrial chemicals with regard to production, with roughly 38 billion pounds produced annually in the US. Ammonia is used as a chemical feedstock to synthesize a wide range of commercially useful compounds, including fertilizers, plastics, dyes, and explosives.

*Source note:* the source prints “roughly two billion pounds”. The U.S. Geological Survey’s [*Mineral Commodity Summaries 2024*, Nitrogen (Fixed)—Ammonia](https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-nitrogen.pdf) lists U.S. ammonia production of 14,000 thousand metric tons of contained nitrogen for 2023, which is about 17 million metric tons, or 38 billion pounds, of ammonia.

Most industrial production of ammonia uses the *Haber-Bosch process* based on the following equilibrium reaction:

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \qquad \Delta H = -92.2\ \text{kJ}$$

The traits of this reaction present challenges to its use in an efficient industrial process. The equilibrium constant is relatively small ($K_P$ on the order of $10^{-5}$ at 500 °C), meaning very little ammonia is present in an equilibrium mixture. Also, the rate of this reaction is relatively slow at low temperatures. To raise the yield of ammonia, the industrial process is designed to operate under conditions favoring product formation:

- High pressures (concentrations) of reactants are used, ~150–250 atm, to shift the equilibrium right, favoring product formation.
- Ammonia is continually removed (collected) from the equilibrium mixture during the process, lowering its concentration and also shifting the equilibrium right.
- Although low temperatures favor product formation for this exothermic process, the reaction rate at low temperatures is inefficiently slow. A catalyst is used to accelerate the reaction to reasonable rates at relatively moderate temperatures (400–500 °C).

*Source note:* the source prints the $K_P$ on the order of $10^{-5}$, given above the list, as the constant at 25 °C. The free energies of formation in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/) give a constant of about $6 \times 10^{5}$ at 25 °C; a value on the order of $10^{-5}$ is reached near 500 °C, in the range of temperatures the list above gives for the process.

A diagram illustrating a typical industrial setup for production of ammonia via the Haber-Bosch process is shown in the figure below.

{{< mediafigure src="chemistry/CNX_Chem_13_03_factory" kind="diagram" alt="A flow diagram of an ammonia plant. N₂ and H₂ feed gases pass through a compressor into the top of a tall catalyst chamber, labeled 400 to 500 °C, that holds a heat exchanger, three catalyst beds, and a heater coil. A pipe carries NH₃ and unreacted N₂ and H₂ from its top through a second heat exchanger and down into a water-cooled condenser, below which a refrigeration stage sits on a storage tank of NH₃(l). Recycled N₂ and H₂ rise from below the condenser back through the heat exchanger and down through a second compressor into the bottom of the chamber." longdesc="Left: N₂ and H₂ feed gases, labeled at the upper left, enter a pipe with blue arrows, pass a fan-shaped compressor labeled “Compressor”, and turn down into the top of a tall rounded vessel. Labels down the vessel’s left side read “Heat exchanger” (a grille of tubes at the top inside), “Catalyst chamber 400 to 500 °C” (the vessel wall), “Catalyst” (three green beds stacked in the middle), “Heater” (a red coil near the bottom), and “Preheated feed gases” (the space at the bottom). Inside, an arrow runs down along each wall, shading from blue at the top to red at the bottom, and a red arrow rises up the center through the heater, the catalyst beds, and the heat exchanger. From the top of the vessel a pipe with red arrows, labeled “NH₃ and unreacted N₂, H₂”, rises and runs right into a horizontal heat exchanger at the top center, labeled “Heat exchanger”. A pipe with orange arrows, labeled “NH₃ and unreacted N₂, H₂” again, leaves it to the right and turns down into the top of a condenser on the right, labeled “Condenser”: a vessel of light blue water with a zigzag pipe inside, “Cold water in” entering at its lower right with a blue arrow and “Hot water out” leaving at its upper right with a red arrow. Below the condenser a narrow section labeled “Refrigeration” holds a blue coil, and a green arrow inside it points down into a tank labeled “Storage”, whose green contents are labeled “NH₃(l)”. From the base of the condenser a pipe with blue arrows runs left and then up into the bottom of the top heat exchanger; a pipe with orange arrows runs from the heat exchanger down to a second compressor, labeled “Compressor”, and left into the bottom of the vessel. The label “Recycled N₂, H₂” stands between these two vertical pipes." >}}
The figure shows a typical industrial setup for the commercial production of ammonia by the Haber-Bosch process. The process operates under conditions that stress the chemical equilibrium to favor product formation.
{{< /mediafigure >}}

## Summary

- Systems at equilibrium can be disturbed by changes to temperature, concentration, and, in some cases, volume and pressure. The system’s response to these disturbances is described by Le Châtelier’s principle: An equilibrium system subjected to a disturbance will shift in a way that counters the disturbance and re-establishes equilibrium. A catalyst will increase the rate of both the forward and reverse reactions of a reversible process, increasing the rate at which equilibrium is reached but not altering the equilibrium mixture’s composition ($K$ does not change).

## Key terms

- **Le Châtelier’s principle** — an equilibrium subjected to stress will shift in a way to counter the stress and re-establish equilibrium.

## Practice

### Describe the ways in which an equilibrium system can be stressed

{{< selfcheck question="The following equation represents a reversible decomposition: $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$. Under what conditions will decomposition in a closed container proceed to completion so that no CaCO₃ remains?" hint="Write the equilibrium constant for this heterogeneous equilibrium, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants does, and ask what must be true for the solid to be used up before the system can reach equilibrium." >}}
The amount of CaCO₃ must be so small that $P_{\ce{CO2}}$ is less than $K_P$ when the CaCO₃ has completely decomposed. In other words, the starting amount of CaCO₃ cannot completely generate the full CO₂ pressure required for equilibrium.
===CHECKS===
the amount of CaCO₃ must be so small
the starting amount of CaCO₃ cannot completely generate the full CO₂ pressure required for equilibrium
{{< /selfcheck >}}

{{< multiplechoice
  question="The following reaction occurs when a burner on a gas stove is lit: $\ce{CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(g)}$. Is an equilibrium among CH₄, O₂, CO₂, and H₂O established under these conditions?"
  answer="no"
  hint="Recall the kind of system in which an equilibrium can be established, as Section 13.1 Chemical Equilibria describes, and compare a lit burner with it."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="The following reaction occurs when a burner on a gas stove is lit: $\ce{CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(g)}$. Is an equilibrium among CH₄, O₂, CO₂, and H₂O established under these conditions? Explain your answer." hint="Recall the kind of system in which an equilibrium can be established, as Section 13.1 Chemical Equilibria describes, and compare a lit burner with it." >}}
No, it is not at equilibrium. Because the system is not confined, products continuously escape from the region of the flame; reactants are also added continuously from the burner and surrounding atmosphere.
===CHECKS===
no, it is not at equilibrium
because the system is not confined, products continuously escape from the region of the flame
reactants are also added continuously from the burner and surrounding atmosphere
{{< /selfcheck >}}

{{< selfcheck question="Suggest four ways in which the concentration of hydrazine, N₂H₄, could be increased in an equilibrium described by the following equation: $\ce{N2(g) + 2H2(g) <=> N2H4(g)}$, with $\Delta H$ = 95 kJ." hint="Take each kind of stress this section describes in turn, and ask which change of it shifts the equilibrium toward hydrazine." >}}
Add N₂; add H₂; decrease the container volume; heat the mixture.
===CHECKS===
add N₂
add H₂
decrease the container volume
heat the mixture
{{< /selfcheck >}}

{{< selfcheck question="Suggest two ways in which the equilibrium concentration of Ag⁺ can be reduced in a solution of Na⁺, Cl⁻, Ag⁺, and NO₃⁻, in contact with solid AgCl. $\ce{Na+(aq) + Cl-(aq) + Ag+(aq) + NO3-(aq) <=>}$ $\ce{AgCl(s) + Na+(aq) + NO3-(aq)}$, with $\Delta H$ = −65.9 kJ." hint="Take each kind of stress this section describes in turn, and ask which change of it shifts this equilibrium so that Ag⁺ is consumed." >}}
Add NaCl or some other salt that produces Cl⁻ to the solution. Cooling the solution forces the equilibrium to the right, precipitating more AgCl(*s*).
===CHECKS===
add NaCl or some other salt that produces Cl⁻ to the solution
cooling the solution forces the equilibrium to the right, precipitating more AgCl(*s*)
{{< /selfcheck >}}

{{< selfcheck question="A solution is saturated with silver sulfate and contains excess solid silver sulfate: $\ce{Ag2SO4(s) <=> 2Ag+(aq) + SO4^2-(aq)}$. A small amount of solid silver sulfate containing a radioactive isotope of silver is added to this solution. Within a few minutes, a portion of the solution phase is sampled and tests positive for radioactive Ag⁺ ions. Explain this observation." hint="Recall what is happening at the molecular level in a system at equilibrium, as Section 13.1 Chemical Equilibria describes." >}}
Though the solution is saturated, the dynamic nature of the solubility equilibrium means the opposing processes of solid dissolution and precipitation continue to occur (just at equal rates, meaning the dissolved ion concentrations and the amount of undissolved solid remain constant). The radioactive Ag⁺ ions detected in the solution phase come from dissolution of the added solid, and their presence is countered by precipitation of nonradioactive Ag⁺.
===CHECKS===
though the solution is saturated, the dynamic nature of the solubility equilibrium means the opposing processes of solid dissolution and precipitation continue to occur
just at equal rates, meaning the dissolved ion concentrations and the amount of undissolved solid remain constant
the radioactive Ag⁺ ions detected in the solution phase come from dissolution of the added solid, and their presence is countered by precipitation of nonradioactive Ag⁺
{{< /selfcheck >}}

### Predict the response of a stressed equilibrium using Le Châtelier’s principle

#### Changes in temperature and volume

{{< selfcheck question="What property of a reaction can we use to predict the effect of a change in temperature on the value of an equilibrium constant?" hint="Reread the Effect of a Change in Temperature subsection." >}}
The change in enthalpy may be used. If the reaction is exothermic, the heat produced can be thought of as a product. If the reaction is endothermic the heat added can be thought of as a reactant. Additional heat would shift an exothermic reaction back to the reactants but would shift an endothermic reaction to the products. Cooling an exothermic reaction causes the reaction to shift toward the product side; cooling an endothermic reaction would cause it to shift to the reactants’ side.
===CHECKS===
the change in enthalpy may be used
if the reaction is exothermic, the heat produced can be thought of as a product
if the reaction is endothermic the heat added can be thought of as a reactant
additional heat would shift an exothermic reaction back to the reactants but would shift an endothermic reaction to the products
cooling an exothermic reaction causes the reaction to shift toward the product side
cooling an endothermic reaction would cause it to shift to the reactants’ side
{{< /selfcheck >}}

{{< multiplechoice
  question="How will an increase in temperature affect the following equilibrium? $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $\quad \Delta H$ = 92 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will a decrease in the volume of the reaction vessel affect the following equilibrium? $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $\quad \Delta H$ = 92 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will an increase in temperature affect the following equilibrium? $\ce{N2(g) + O2(g) <=> 2NO(g)}$ $\quad \Delta H$ = 181 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will a decrease in the volume of the reaction vessel affect the following equilibrium? $\ce{N2(g) + O2(g) <=> 2NO(g)}$ $\quad \Delta H$ = 181 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="no shift"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will an increase in temperature affect the following equilibrium? $\ce{2O3(g) <=> 3O2(g)}$ $\quad \Delta H$ = −285 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will a decrease in the volume of the reaction vessel affect the following equilibrium? $\ce{2O3(g) <=> 3O2(g)}$ $\quad \Delta H$ = −285 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will an increase in temperature affect the following equilibrium? $\ce{CaO(s) + CO2(g) <=> CaCO3(s)}$ $\quad \Delta H$ = −176 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="How will a decrease in the volume of the reaction vessel affect the following equilibrium? $\ce{CaO(s) + CO2(g) <=> CaCO3(s)}$ $\quad \Delta H$ = −176 kJ. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="For a change in temperature, treat heat as a reactant or a product by the sign of $\Delta H$, as the Effect of a Change in Temperature subsection does; for a change in volume, compare the moles of gas on the two sides, as the Effect of a Change in Concentration subsection does."
>}}
left
right
no shift
{{< /multiplechoice >}}

#### Concentrations at equilibrium

{{< textin
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. Write the expression for the equilibrium constant (Kc) for the reversible reaction 2H₂(*g*) + CO(*g*) ⇌ CH₃OH(*g*), with ΔH = −90.2 kJ."
  answer="Kc = [CH₃OH]/([H₂]²[CO])"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation, as the Homogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes."
>}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of H₂ at equilibrium if more H₂ is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CO at equilibrium if more H₂ is added?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CH₃OH at equilibrium if more H₂ is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of H₂ at equilibrium if CO is removed?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CO at equilibrium if CO is removed?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CH₃OH at equilibrium if CO is removed?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of H₂ at equilibrium if CH₃OH is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CO at equilibrium if CH₃OH is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CH₃OH at equilibrium if CH₃OH is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of H₂ at equilibrium if the temperature of the system is increased?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CO at equilibrium if the temperature of the system is increased?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CH₃OH at equilibrium if the temperature of the system is increased?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of H₂ at equilibrium if more catalyst is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CO at equilibrium if more catalyst is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst. $\ce{2H2(g) + CO(g) <=> CH3OH(g)}$, with $\Delta H$ = −90.2 kJ. What will happen to the concentration of CH₃OH at equilibrium if more catalyst is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration, temperature, and catalysts, to decide whether and which way the equilibrium shifts; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< textin
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. Write the expression for the equilibrium constant for the reversible reaction C(*s*) + H₂O(*g*) ⇌ CO(*g*) + H₂(*g*), with ΔH = 131.30 kJ. Write it as Kc."
  answer="Kc = [CO][H₂]/[H₂O]"
  answerForm="mass-action"
  hint="Recall which species the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants leaves out of an equilibrium constant expression; each other concentration takes the power of its coefficient."
>}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂O at equilibrium if more C is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of CO at equilibrium if more C is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂ at equilibrium if more C is added?"
  answer="no change"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂O at equilibrium if H₂O is removed?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of CO at equilibrium if H₂O is removed?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂ at equilibrium if H₂O is removed?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂O at equilibrium if CO is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of CO at equilibrium if CO is added?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂ at equilibrium if CO is added?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂O at equilibrium if the temperature of the system is increased?"
  answer="decreases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of CO at equilibrium if the temperature of the system is increased?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< multiplechoice
  question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. What will happen to the concentration of H₂ at equilibrium if the temperature of the system is increased?"
  answer="increases"
  hint="Use Le Châtelier’s principle, with the subsections on concentration and temperature, to decide whether and which way the equilibrium shifts, recalling how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes; then follow each species through that shift."
>}}
increases
decreases
no change
{{< /multiplechoice >}}

{{< selfcheck question="Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon. $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$, with $\Delta H$ = 131.30 kJ. In each of the four changes above — more C added, H₂O removed, CO added, the temperature increased — what happens to the mass of carbon and to its concentration?" hint="Recall how a pure solid enters the equilibrium constant expression, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes." >}}
In the four changes above, the mass of carbon will change, but its concentration (activity) will not change.
===CHECKS===
the mass of carbon will change
its concentration (activity) will not change
{{< /selfcheck >}}

#### Percent of ammonia converted

{{< multiplechoice
  question="Ammonia is a weak base that reacts with water according to this equation: $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$. Will the following increase the percent of ammonia that is converted to the ammonium ion in water? Addition of NaOH."
  answer="no"
  hint="For each added substance, ask which species of the equilibrium it adds or removes, then use Le Châtelier’s principle."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Ammonia is a weak base that reacts with water according to this equation: $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$. Will the following increase the percent of ammonia that is converted to the ammonium ion in water? Addition of HCl."
  answer="yes"
  hint="For each added substance, ask which species of the equilibrium it adds or removes, then use Le Châtelier’s principle."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Ammonia is a weak base that reacts with water according to this equation: $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$. Will the following increase the percent of ammonia that is converted to the ammonium ion in water? Addition of NH₄Cl."
  answer="no"
  hint="For each added substance, ask which species of the equilibrium it adds or removes, then use Le Châtelier’s principle."
>}}
yes
no
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 13.3: Shifting Equilibria: Le Châtelier’s Principle](https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the three images re-encoded as WebP, the soft-drink photograph marked as a photo and the reaction diagram and the ammonia-plant drawing as diagrams, and every alt text written from the image (among other differences, the source alt of the soft-drink photograph describes a bottle sitting on the ground with liquid spewing out of its top, which the photograph does not show), with an extended description added to the ammonia-plant drawing; references to numbered figures replaced by “the figure below”; the reference to the kinetics chapter followed by the section meant, Section 12.7 Catalysis, linked to that section’s page; the link in the Link to Learning box extended from the word “link” over the source’s following words that describe its destination; the source’s reactions typeset as chemical equations and its equations as KaTeX math, the descriptive subscripts f, r, and a set upright, and the longest rows of the two volume-change equations broken over two rows; the pressure-based equilibrium constant that the source writes with a lowercase p in the Haber-Bosch paragraph written with a capital P, as the source writes it elsewhere in the section; the ranges of pressure and temperature in the list of Haber-Bosch conditions set with en dashes where the source prints minus signs; the stated temperature of the constant of the ammonia synthesis, the yearly U.S. production of ammonia, and the name of H₂CO₃ in the soft-drink box corrected, each with a Source note, and a Source note added after the hydrogen–iodine equilibrium on its constant, which the source’s other sections give at another temperature, the value kept; the sentence on the two stresses that shift the hydrogen–iodine equilibrium left and the sentence on the effect of a change in volume on concentrations corrected, each with a Source note, and a comma added after “this type of stress will induce”; “Le Chatelier’s” corrected to “Le Châtelier’s” and “rates laws” to “rate laws”, and the stray article in “a greater concentrations” dropped; the end-of-section exercises adapted into the interactive Practice block, with the 10 exercises the source keys carried as 48 items: 39 multiple-choice items — the eight directions of the temperature-and-volume exercise, its lead-in restated in the singular for one stress and one reaction, with the options left, right, and no shift, the third standing on every part because one part’s answer is no effect, and the question “In which direction will the system proceed to reach equilibrium?” added; the fifteen choices of the methanol exercise and the twelve of the water-gas exercise, each part’s question asked once per species, with the options increases, decreases, and no change, the two exercises’ own answer words; the yes-or-no choice of the gas-stove exercise, its “Explain your answer.” left to the self-check after it; and the three yes-or-no choices of the ammonia exercise, its lead-in turned into a question about one addition; 2 expression text-recall items, for the expressions of the methanol and water-gas exercises, the second with the sentence “Write it as Kc.” added, and in both the constant written as Kc without a subscript; and 7 self-checks carrying the source solutions to the decomposition, property-of-a-reaction, gas-stove, hydrazine, silver chloride, and silver sulfate exercises and the closing sentence of the water-gas exercise as model answers, with rubric checkpoints copied from them, capitals and periods added, and in the answer to the decomposition exercise the second pressure symbol written in words; for that closing sentence, a question added that asks it, and the parts it names by letter named as “the four changes above”; a comma and the word “with” added before an enthalpy change that follows its reaction in a stem, except in the temperature-and-volume exercise; a closing period added to the stems that end in a reaction or its enthalpy change; and the 9 exercises the source prints no answer for are omitted.</small>
