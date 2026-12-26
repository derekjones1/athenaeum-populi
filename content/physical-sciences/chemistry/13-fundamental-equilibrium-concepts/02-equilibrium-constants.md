---
title: Equilibrium Constants
description: >-
  Reaction quotients and equilibrium constants, predicting the direction of a
  reaction, homogeneous and heterogeneous equilibria, the relation between
  Kc and KP, and coupled equilibria — adapted from OpenStax Chemistry 2e,
  Section 13.2.
source_section: "13.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Derive reaction quotients from chemical equations representing homogeneous and heterogeneous reactions
- Calculate values of reaction quotients and equilibrium constants, using concentrations and pressures
- Relate the magnitude of an equilibrium constant to properties of the chemical system
{{< /callout >}}

The status of a reversible reaction is conveniently assessed by evaluating its **reaction quotient ($Q$)**. For a reversible reaction described by

$$m\text{A} + n\text{B} \rightleftharpoons x\text{C} + y\text{D}$$

the reaction quotient is derived directly from the stoichiometry of the balanced equation as

$$Q_c = \frac{[\text{C}]^x[\text{D}]^y}{[\text{A}]^m[\text{B}]^n}$$

where the subscript c denotes the use of molar concentrations in the expression. If the reactants and products are gaseous, a reaction quotient may be similarly derived using partial pressures:

$$Q_P = \frac{{P_\text{C}}^x\,{P_\text{D}}^y}{{P_\text{A}}^m\,{P_\text{B}}^n}$$

Note that the reaction quotient equations above are a simplification of more rigorous expressions that use *relative* values for concentrations and pressures rather than *absolute* values. These relative concentration and pressure values are dimensionless (they have no units); consequently, so are the reaction quotients. For purposes of this introductory text, it will suffice to use the simplified equations and to disregard units when computing $Q$. In most cases, this will introduce only modest errors in calculations involving reaction quotients.

**Example.** *Writing Reaction Quotient Expressions.* Write the concentration-based reaction quotient expression for each of the following reactions:

(a) $\ce{3O2(g) <=> 2O3(g)}$

(b) $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$

(c) $\ce{4NH3(g) + 7O2(g) <=>}$ $\ce{4NO2(g) + 6H2O(g)}$

**Solution.**

(a) $\displaystyle Q_c = \frac{[\ce{O3}]^2}{[\ce{O2}]^3}$

(b) $\displaystyle Q_c = \frac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$

(c) $\displaystyle Q_c = \frac{[\ce{NO2}]^4[\ce{H2O}]^6}{[\ce{NH3}]^4[\ce{O2}]^7}$

{{< textin
  question="Write the concentration-based reaction quotient expression for the following reaction: 2SO₂(*g*) + O₂(*g*) ⇌ 2SO₃(*g*)."
  answer="Qc = [SO₃]²/([SO₂]²[O₂])"
  answerForm="mass-action"
  hint="Use the general reaction quotient expression at the start of the section: each concentration takes the power of its coefficient in the balanced equation."
>}}

{{< textin
  question="Write the concentration-based reaction quotient expression for the following reaction: C₄H₈(*g*) ⇌ 2C₂H₄(*g*)."
  answer="Qc = [C₂H₄]²/[C₄H₈]"
  answerForm="mass-action"
  hint="Use the general reaction quotient expression at the start of the section: each concentration takes the power of its coefficient in the balanced equation."
>}}

{{< textin
  question="Write the concentration-based reaction quotient expression for the following reaction: 2C₄H₁₀(*g*) + 13O₂(*g*) ⇌ 8CO₂(*g*) + 10H₂O(*g*)."
  answer="Qc = [CO₂]⁸[H₂O]¹⁰/([C₄H₁₀]²[O₂]¹³)"
  answerForm="mass-action"
  hint="Use the general reaction quotient expression at the start of the section: each concentration takes the power of its coefficient in the balanced equation."
>}}

The numerical value of $Q$ varies as a reaction proceeds towards equilibrium; therefore, it can serve as a useful indicator of the reaction’s status. To illustrate this point, consider the oxidation of sulfur dioxide:

$$\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$$

Two different experimental scenarios are depicted in the figure below, one in which this reaction is initiated with a mixture of reactants only, SO₂ and O₂, and another that begins with only product, SO₃. For the reaction that begins with a mixture of reactants only, $Q$ is initially equal to zero:

$$Q_c = \frac{[\ce{SO3}]^2}{[\ce{SO2}]^2[\ce{O2}]} = \frac{0^2}{[\ce{SO2}]^2[\ce{O2}]} = 0$$

{{< mediafigure src="chemistry/CNX_Chem_13_02_quotient" kind="diagram" eager="true" alt="Four graphs in two columns, labeled (a) on the left and (b) on the right, each marked “Equilibrium is reached” at a dashed vertical line. Top: concentration against time. In (a), [SO₂] (green) and [O₂] (red) start above zero and fall while [SO₃] (yellow) rises from zero. In (b), [SO₃] starts high and falls while [SO₂] and [O₂] rise from zero. In both, the curves level off with [SO₃] highest and [O₂] lowest. Bottom: reaction quotient against time, rising from zero in (a) and falling from high in (b), both leveling off at a dashed horizontal line marked K." longdesc="Column (a), left. Top graph: concentration on the vertical axis against time on the horizontal axis, with no scale. The green curve, labeled [SO₂], starts near the top of the axis, falls steeply and then more gradually, and levels off in the middle of the graph. The red curve, labeled [O₂], starts at about half that height, falls the same way, and levels off lowest. The yellow curve, labeled [SO₃], starts at zero, rises steeply and then more gradually, crosses both falling curves, and levels off highest. A dashed vertical line toward the right, labeled “Equilibrium is reached”, stands where all three curves have become flat. Bottom graph: reaction quotient against time. A purple curve starts at zero, rises slowly, then steeply, then flattens onto a dashed horizontal line; an arrow from the italic label K points to where that line meets the vertical axis. A dashed vertical line labeled “Equilibrium is reached” stands where the curve has become flat. Column (b), right. Top graph: the yellow [SO₃] curve starts near the top of the axis and falls; the green [SO₂] and red [O₂] curves start at zero and rise. The three level off at the same heights as in column (a), [SO₃] highest, [SO₂] in the middle, and [O₂] lowest, and the dashed vertical line labeled “Equilibrium is reached” stands near the middle of the graph. Bottom graph: the purple curve starts high, near the top of the axis, falls steeply, and flattens onto the dashed horizontal line marked K, at the same height as in column (a); the dashed vertical line labeled “Equilibrium is reached” stands toward the right." >}}
Changes in concentrations and $Q_c$ for a chemical equilibrium achieved beginning with (a) a mixture of reactants only and (b) products only.
{{< /mediafigure >}}

As the reaction proceeds toward equilibrium in the forward direction, reactant concentrations decrease (as does the denominator of $Q_c$), product concentration increases (as does the numerator of $Q_c$), and the reaction quotient consequently increases. When equilibrium is achieved, the concentrations of reactants and product remain constant, as does the value of $Q_c$.

If the reaction begins with only product present, the value of $Q_c$ is initially undefined (immeasurably large, or infinite):

$$Q_c = \frac{[\ce{SO3}]^2}{[\ce{SO2}]^2[\ce{O2}]} = \frac{[\ce{SO3}]^2}{0} \rightarrow \infty$$

In this case, the reaction proceeds toward equilibrium in the reverse direction. The product concentration and the numerator of $Q_c$ decrease with time, the reactant concentrations and the denominator of $Q_c$ increase, and the reaction quotient consequently decreases until it becomes constant at equilibrium.

The constant value of $Q$ exhibited by a system at equilibrium is called the **equilibrium constant, $K$**:

$$K \equiv Q \quad \text{at equilibrium}$$

Comparison of the data plots in the figure above shows that both experimental scenarios resulted in the same value for the equilibrium constant. This is a general observation for all equilibrium systems, known as the **law of mass action**: At a given temperature, the reaction quotient for a system at equilibrium is constant.

**Example.** *Evaluating a Reaction Quotient.* Gaseous nitrogen dioxide forms dinitrogen tetroxide according to this equation:

$$\ce{2NO2(g) <=> N2O4(g)}$$

When 0.10 mol NO₂ is added to a 1.0-L flask at 25 °C, the concentration changes so that at equilibrium, [NO₂] = 0.016 *M* and [N₂O₄] = 0.042 *M*.

(a) What is the value of the reaction quotient before any reaction occurs?

(b) What is the value of the equilibrium constant for the reaction?

**Solution.** As for all equilibrium calculations in this text, use the simplified equations for $Q$ and $K$ and disregard any concentration or pressure units, as noted previously in this section.

(a) Before any product is formed, $[\ce{NO2}] = \frac{0.10\ \text{mol}}{1.0\ \text{L}} = 0.10\ M$, and [N₂O₄] = 0 *M*. Thus,

$$Q_c = \frac{[\ce{N2O4}]}{[\ce{NO2}]^2} = \frac{0}{0.10^2} = 0$$

(b) At equilibrium, $K_c = Q_c = \frac{[\ce{N2O4}]}{[\ce{NO2}]^2} = \frac{0.042}{0.016^2} = 1.6 \times 10^{2}$. The equilibrium constant is $1.6 \times 10^{2}$.

{{< fillin
  question="For the reaction $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, the concentrations at equilibrium are [SO₂] = 0.90 *M*, [O₂] = 0.35 *M*, and [SO₃] = 1.1 *M*. What is the value of the equilibrium constant, $K_c$?"
  answer="4.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.3$"
  hint="Write the reaction quotient expression from the balanced equation; at equilibrium its value is the equilibrium constant."
>}}

By its definition, the magnitude of an equilibrium constant explicitly reflects the composition of a reaction mixture at equilibrium, and it may be interpreted with regard to the extent of the forward reaction. A reaction exhibiting a large $K$ will reach equilibrium when most of the reactant has been converted to product, whereas a small $K$ indicates the reaction achieves equilibrium after very little reactant has been converted. It’s important to keep in mind that the magnitude of $K$ does *not* indicate how rapidly or slowly equilibrium will be reached. Some equilibria are established so quickly as to be nearly instantaneous, and others so slowly that no perceptible change is observed over the course of days, years, or longer.

The equilibrium constant for a reaction can be used to predict the behavior of mixtures containing its reactants and/or products. As demonstrated by the sulfur dioxide oxidation process described above, a chemical reaction will proceed in whatever direction is necessary to achieve equilibrium. Comparing $Q$ to $K$ for an equilibrium system of interest allows prediction of what reaction (forward or reverse), if any, will occur.

To further illustrate this important point, consider the reversible reaction shown below:

$$\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)} \qquad K_c = 0.640 \qquad T = 800\ {}^\circ\text{C}$$

The bar charts in the figure below represent changes in reactant and product concentrations for three different reaction mixtures. The reaction quotients for mixtures 1 and 3 are initially lesser than the reaction’s equilibrium constant, so each of these mixtures will experience a net forward reaction to achieve equilibrium. The reaction quotient for mixture 2 is initially greater than the equilibrium constant, so this mixture will proceed in the reverse direction until equilibrium is established.

{{< mediafigure src="chemistry/CNX_Chem_13_02_mixtures" kind="diagram" alt="Two stacked bar charts with one key: [CO] pink, [H₂O] lavender, [CO₂] green, [H₂] yellow. Each plots concentration (M), 0.00 to 0.10, for mixtures 1, 2, and 3. Before reaction (left): mixture 1 holds only CO and H₂O, Q = 0.000; mixture 2 only CO₂ and H₂, Q → ∞; mixture 3 mostly CO and H₂O with thin layers of CO₂ and H₂, Q = 0.00446. At equilibrium (right): every mixture holds all four, each bar as tall as before, and each is labeled Q = K = 0.640." longdesc="Key, across the top: [CO] pink, [H₂O] lavender, [CO₂] green, [H₂] yellow. Left chart, titled “Before reaction”: the vertical axis is Concentration (M), from 0.00 to 0.10 in steps of 0.02, and each bar is a stack, bottom to top. Mixture 1: [CO] 0.0243 and [H₂O] 0.0243, labeled Q = 0.000. Mixture 2: [CO₂] 0.0468 and [H₂] 0.0468, labeled Q → ∞. Mixture 3: [CO] 0.0330, [H₂O] 0.0190, and two thin layers, [CO₂] 0.00175 and [H₂] 0.00160, whose values are printed beside the bar; labeled Q = 0.00446. Right chart, titled “At equilibrium”, with the same axis. Mixture 1: [CO] 0.0135, [H₂O] 0.0135, [CO₂] 0.0108, [H₂] 0.0108. Mixture 2: [CO] 0.0260, [H₂O] 0.0260, [CO₂] 0.0208, [H₂] 0.0208. Mixture 3: [CO] 0.0231, [H₂O] 0.00909, [CO₂] 0.0115, [H₂] 0.0117. Each bar of the right chart is labeled Q = K = 0.640." >}}
Compositions of three mixtures before ($Q_c \ne K_c$) and after ($Q_c = K_c$) equilibrium is established for the reaction $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$.
{{< /mediafigure >}}

*Source note:* the figure prints Q = 0.00446 for mixture 3 before reaction; the concentrations it prints for that mixture give 0.00447. For mixture 3 at equilibrium it prints [CO₂] = 0.0115 and [H₂] = 0.0117; the two form one for one from the mixture’s starting 0.00175 and 0.00160, so its own starting values give [CO₂] = 0.0117 and [H₂] = 0.0115.

**Example.** *Predicting the Direction of Reaction.* Given here are the starting concentrations of reactants and products for three experiments involving this reaction:

$$\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$$

$$K_c = 0.64$$

Determine in which direction the reaction proceeds as it goes to equilibrium in each of the three experiments shown.

| Reactants/Products | Experiment 1 | Experiment 2 | Experiment 3 |
|---|---|---|---|
| [CO]ᵢ | 0.020 *M* | 0.011 *M* | 0.0094 *M* |
| [H₂O]ᵢ | 0.020 *M* | 0.0011 *M* | 0.0025 *M* |
| [CO₂]ᵢ | 0.0040 *M* | 0.037 *M* | 0.0015 *M* |
| [H₂]ᵢ | 0.0040 *M* | 0.046 *M* | 0.0076 *M* |

**Solution.** Experiment 1:

$$Q_c = \frac{[\ce{CO2}][\ce{H2}]}{[\ce{CO}][\ce{H2O}]} = \frac{(0.0040)(0.0040)}{(0.020)(0.020)} = 0.040$$

$Q_c < K_c \ (0.040 < 0.64)$

The reaction will proceed in the forward direction.

Experiment 2:

$$Q_c = \frac{[\ce{CO2}][\ce{H2}]}{[\ce{CO}][\ce{H2O}]} = \frac{(0.037)(0.046)}{(0.011)(0.0011)} = 1.4 \times 10^{2}$$

$Q_c > K_c \ (140 > 0.64)$

The reaction will proceed in the reverse direction.

Experiment 3:

$$Q_c = \frac{[\ce{CO2}][\ce{H2}]}{[\ce{CO}][\ce{H2O}]} = \frac{(0.0015)(0.0076)}{(0.0094)(0.0025)} = 0.49$$

*Source note:* the source prints this quotient as 0.48, here and in the comparison below; the experiment’s concentrations give 0.485, which rounds to 0.49.

$Q_c < K_c \ (0.49 < 0.64)$

The reaction will proceed in the forward direction.

{{< fillin
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 1.00-L flask containing 0.0500 mol of NO(*g*), 0.0155 mol of Cl₂(*g*), and 0.500 mol of NOCl: $\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$, with $K_c$ = $4.6 \times 10^{4}$. Enter the reaction quotient."
  answer="6.45\times10^{3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.45 \times 10^{3}$"
  hint="Find each species’ molar concentration from its amount and the flask’s volume (a mass first converted to moles with a molar mass computed from the formula), then evaluate the reaction quotient expression."
>}}

{{< multiplechoice
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 1.00-L flask containing 0.0500 mol of NO(*g*), 0.0155 mol of Cl₂(*g*), and 0.500 mol of NOCl: $\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$, with $K_c$ = $4.6 \times 10^{4}$. In which direction will the system proceed to reach equilibrium?"
  answer="forward"
  hint="Compare the reaction quotient with $K_c$, as the example “Predicting the Direction of Reaction” does."
>}}
forward
reverse
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 5.0-L flask containing 17 g of NH₃, 14 g of N₂, and 12 g of H₂: $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c$ = 0.060. Enter the reaction quotient."
  answer="0.24"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.24$"
  hint="Find each species’ molar concentration from its amount and the flask’s volume (a mass first converted to moles with a molar mass computed from the formula), then evaluate the reaction quotient expression."
>}}

*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through. The answers here are worked from this book’s table (Appendix A), and only the final result is rounded, so some differ from the source’s in their last digits.

{{< multiplechoice
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 5.0-L flask containing 17 g of NH₃, 14 g of N₂, and 12 g of H₂: $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c$ = 0.060. In which direction will the system proceed to reach equilibrium?"
  answer="reverse"
  hint="Compare the reaction quotient with $K_c$, as the example “Predicting the Direction of Reaction” does."
>}}
forward
reverse
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 2.00-L flask containing 230 g of SO₃(*g*): $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_c$ = 0.230. Enter the reaction quotient."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Find each species’ molar concentration from its amount and the flask’s volume (a mass first converted to moles with a molar mass computed from the formula), then evaluate the reaction quotient expression."
>}}

{{< multiplechoice
  question="Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. A 2.00-L flask containing 230 g of SO₃(*g*): $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_c$ = 0.230. In which direction will the system proceed to reach equilibrium?"
  answer="forward"
  hint="Compare the reaction quotient with $K_c$, as the example “Predicting the Direction of Reaction” does."
>}}
forward
reverse
{{< /multiplechoice >}}

## Homogeneous Equilibria

A **homogeneous equilibrium** is one in which all reactants and products (and any catalysts, if applicable) are present in the same phase. By this definition, homogeneous equilibria take place in *solutions*. These solutions are most commonly either liquid or gaseous phases, as shown by the examples below:

$$
\begin{aligned}
\ce{C2H2(aq) + 2Br2(aq) &<=> C2H2Br4(aq)} && K_c = \frac{[\ce{C2H2Br4}]}{[\ce{C2H2}][\ce{Br2}]^2} \\[6pt]
\ce{I2(aq) + I-(aq) &<=> I3-(aq)} && K_c = \frac{[\ce{I3-}]}{[\ce{I2}][\ce{I-}]} \\[6pt]
\ce{HF(aq) + H2O(l) &<=> H3O+(aq) + F-(aq)} && K_c = \frac{[\ce{H3O+}][\ce{F-}]}{[\ce{HF}]} \\[6pt]
\ce{NH3(aq) + H2O(l) &<=> NH4+(aq) + OH-(aq)} && K_c = \frac{[\ce{NH4+}][\ce{OH-}]}{[\ce{NH3}]}
\end{aligned}
$$

These examples all involve aqueous solutions, those in which water functions as the solvent. In the last two examples, water also functions as a reactant, but its concentration is *not* included in the reaction quotient. The reason for this omission is related to the more rigorous form of the $Q$ (or $K$) expression mentioned previously in this chapter (earlier in this section), in which *relative concentrations for liquids and solids are equal to 1 and needn’t be included*. Consequently, reaction quotients include concentration or pressure terms only for gaseous and solute species.

The equilibria below all involve gas-phase solutions:

$$
\begin{aligned}
\ce{C2H6(g) &<=> C2H4(g) + H2(g)} && K_c = \frac{[\ce{C2H4}][\ce{H2}]}{[\ce{C2H6}]} \\[6pt]
\ce{3O2(g) &<=> 2O3(g)} && K_c = \frac{[\ce{O3}]^2}{[\ce{O2}]^3} \\[6pt]
\ce{N2(g) + 3H2(g) &<=> 2NH3(g)} && K_c = \frac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}
\end{aligned}
$$

$$
\begin{aligned}
&\ce{C3H8(g) + 5O2(g) <=> 3CO2(g) + 4H2O(g)} \\[6pt]
&K_c = \frac{[\ce{CO2}]^3[\ce{H2O}]^4}{[\ce{C3H8}][\ce{O2}]^5}
\end{aligned}
$$

For gas-phase solutions, the equilibrium constant may be expressed in terms of either the molar concentrations ($K_c$) or partial pressures ($K_P$) of the reactants and products. A relation between these two $K$ values may be simply derived from the ideal gas equation and the definition of molarity:

$$
\begin{aligned}
PV &= nRT \\[6pt]
P &= \left(\frac{n}{V}\right)RT \\[6pt]
&= MRT
\end{aligned}
$$

where $P$ is partial pressure, $V$ is volume, $n$ is molar amount, $R$ is the gas constant, $T$ is temperature, and $M$ is molar concentration.

For the gas-phase reaction $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$:

$$
\begin{aligned}
K_P &= \frac{(P_\text{C})^c(P_\text{D})^d}{(P_\text{A})^a(P_\text{B})^b} \\[6pt]
&= \frac{([\text{C}] \times RT)^c([\text{D}] \times RT)^d}{([\text{A}] \times RT)^a([\text{B}] \times RT)^b} \\[6pt]
&= \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} \times \frac{(RT)^{c+d}}{(RT)^{a+b}} \\[6pt]
&= K_c(RT)^{(c+d)-(a+b)} \\
&= K_c(RT)^{\Delta n}
\end{aligned}
$$

And so, the relationship between $K_c$ and $K_P$ is

$$K_P = K_c(RT)^{\Delta n}$$

where $\Delta n$ is the difference in the molar amounts of product and reactant gases, in this case:

$$\Delta n = (c + d) - (a + b)$$

**Example.** *Calculation of $K_P$.* Write the equations relating $K_c$ to $K_P$ for each of the following reactions:

(a) $\ce{C2H6(g) <=> C2H4(g) + H2(g)}$

(b) $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$

(c) $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$

(d) $K_c$ is equal to 0.28 for the following reaction at 900 °C:

$$\ce{CS2(g) + 4H2(g) <=> CH4(g) + 2H2S(g)}$$

What is $K_P$ at this temperature?

**Solution.**

$$
\begin{aligned}
\text{(a)} && \Delta n &= (2) - (1) = 1 \\
&& K_P &= K_c(RT)^{\Delta n} = K_c(RT)^1 = K_c(RT)
\end{aligned}
$$

$$
\begin{aligned}
\text{(b)} && \Delta n &= (2) - (2) = 0 \\
&& K_P &= K_c(RT)^{\Delta n} = K_c(RT)^0 = K_c
\end{aligned}
$$

$$
\begin{aligned}
\text{(c)} && \Delta n &= (2) - (1 + 3) = -2 \\
&& K_P &= K_c(RT)^{\Delta n} = K_c(RT)^{-2} = \frac{K_c}{(RT)^2}
\end{aligned}
$$

$$
\begin{aligned}
\text{(d)} && K_P &= K_c(RT)^{\Delta n} \\
&& &= (0.28)[(0.0821)(1{,}173.15)]^{-2} \\
&& &= 3.0 \times 10^{-5}
\end{aligned}
$$

*Source note:* the source converts 900 °C to kelvin by adding 273 and prints the temperature in this calculation as 1173. Here the temperature is converted with 273.15 ([Section 1.6 Mathematical Treatment of Measurement Results](/physical-sciences/chemistry/01-essential-ideas/06-mathematical-treatment-of-measurement-results/)) and printed with the digits that are carried, and only the result is rounded; the result is the same.

{{< textin
  question="Write the equation relating Kc to KP for the following reaction: 2SO₂(*g*) + O₂(*g*) ⇌ 2SO₃(*g*). Write KP in terms of Kc, R, and T."
  answer="KP = Kc(RT)⁻¹"
  answerForm="mass-action"
  hint="Find Δn, the difference in the molar amounts of gaseous product and reactant, and use the relationship between Kc and KP above."
>}}

{{< textin
  question="Write the equation relating Kc to KP for the following reaction: N₂O₄(*g*) ⇌ 2NO₂(*g*). Write KP in terms of Kc, R, and T."
  answer="KP = Kc(RT)"
  answerForm="mass-action"
  hint="Find Δn, the difference in the molar amounts of gaseous product and reactant, and use the relationship between Kc and KP above."
>}}

{{< textin
  question="Write the equation relating Kc to KP for the following reaction: C₃H₈(*g*) + 5O₂(*g*) ⇌ 3CO₂(*g*) + 4H₂O(*g*). Write KP in terms of Kc, R, and T."
  answer="KP = Kc(RT)"
  answerForm="mass-action"
  hint="Find Δn, the difference in the molar amounts of gaseous product and reactant, and use the relationship between Kc and KP above."
>}}

{{< fillin
  question="At 227 °C, the following reaction has $K_c$ = 0.0952: $\ce{CH3OH(g) <=> CO(g) + 2H2(g)}$. What would be the value of $K_P$ at this temperature? (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).)"
  answer="160"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$160$"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ for this reaction, the temperature in kelvin, and the gas constant in L atm/(mol K)."
>}}

## Heterogeneous Equilibria

A **heterogeneous equilibrium** involves reactants and products in two or more different phases, as illustrated by the following examples:

$$
\begin{aligned}
\ce{PbCl2(s) &<=> Pb^2+(aq) + 2Cl-(aq)} && K_c = [\ce{Pb^2+}][\ce{Cl-}]^2 \\[6pt]
\ce{CaO(s) + CO2(g) &<=> CaCO3(s)} && K_c = \frac{1}{[\ce{CO2}]} \\[6pt]
\ce{C(s) + 2S(g) &<=> CS2(g)} && K_c = \frac{[\ce{CS2}]}{[\ce{S}]^2} \\[6pt]
\ce{Br2(l) &<=> Br2(g)} && K_c = [\ce{Br2(g)}]
\end{aligned}
$$

Again, note that concentration terms are only included for gaseous and solute species, as discussed previously.

Two of the above examples include terms for gaseous species only in their equilibrium constants, and so $K_P$ expressions may also be written:

$$
\begin{aligned}
\ce{CaO(s) + CO2(g) &<=> CaCO3(s)} && K_P = \frac{1}{P_{\ce{CO2}}} \\[6pt]
\ce{C(s) + 2S(g) &<=> CS2(g)} && K_P = \frac{P_{\ce{CS2}}}{(P_\ce{S})^2}
\end{aligned}
$$

*Source note:* the bromine example above, Br₂(*l*) ⇌ Br₂(*g*), also includes a term for a gaseous species only, so a pressure-based constant can be written for it as well.

## Coupled Equilibria

The equilibrium systems discussed so far have all been relatively simple, involving just single reversible reactions. Many systems, however, involve two or more *coupled* equilibrium reactions, those which have in common one or more reactant or product species. Since the law of mass action allows for a straightforward derivation of equilibrium constant expressions from balanced chemical equations, the $K$ value for a system involving coupled equilibria can be related to the $K$ values of the individual reactions. Three basic manipulations are involved in this approach, as described below.

1\. Changing the direction of a chemical equation essentially swaps the identities of “reactants” and “products,” and so the equilibrium constant for the reversed equation is simply the reciprocal of that for the forward equation.

$$
\begin{aligned}
\text{A} &\rightleftharpoons \text{B} && K_c = \frac{[\text{B}]}{[\text{A}]} \\[6pt]
\text{B} &\rightleftharpoons \text{A} && K_{c'} = \frac{[\text{A}]}{[\text{B}]}
\end{aligned}
$$

$$K_{c'} = \frac{1}{K_c}$$

2\. Changing the stoichiometric coefficients in an equation by some factor $x$ results in an exponential change in the equilibrium constant by that same factor:

$$
\begin{aligned}
\text{A} &\rightleftharpoons \text{B} && K_c = \frac{[\text{B}]}{[\text{A}]} \\[6pt]
x\text{A} &\rightleftharpoons x\text{B} && K_{c'} = \frac{[\text{B}]^x}{[\text{A}]^x}
\end{aligned}
$$

$$K_{c'} = {K_c}^x$$

3\. Adding two or more equilibrium equations together yields an overall equation whose equilibrium constant is the mathematical product of the individual reactions’ $K$ values:

$$
\begin{aligned}
\text{A} &\rightleftharpoons \text{B} && K_{c1} = \frac{[\text{B}]}{[\text{A}]} \\[6pt]
\text{B} &\rightleftharpoons \text{C} && K_{c2} = \frac{[\text{C}]}{[\text{B}]}
\end{aligned}
$$

The net reaction for these coupled equilibria is obtained by summing the two equilibrium equations and canceling any redundancies:

$$
\begin{aligned}
\text{A} + \text{B} &\rightleftharpoons \text{B} + \text{C} \\
\text{A} + \cancel{\text{B}}\; &\rightleftharpoons \;\cancel{\text{B}} + \text{C} \\
\text{A} &\rightleftharpoons \text{C} && K_{c'} = \frac{[\text{C}]}{[\text{A}]}
\end{aligned}
$$

Comparing the equilibrium constant for the net reaction to those for the two coupled equilibrium reactions reveals the following relationship:

$$K_{c1}K_{c2} = \frac{[\text{B}]}{[\text{A}]} \times \frac{[\text{C}]}{[\text{B}]} = \frac{\cancel{[\text{B}]}[\text{C}]}{[\text{A}]\cancel{[\text{B}]}} = \frac{[\text{C}]}{[\text{A}]} = K_{c'}$$

$$K_{c'} = K_{c1}K_{c2}$$

The example “Equilibrium Constants for Coupled Reactions” below demonstrates the use of this strategy in describing coupled equilibrium processes.

**Example.** *Equilibrium Constants for Coupled Reactions.* A mixture containing nitrogen, hydrogen, and iodine established the following equilibrium at 400 °C:

$$\ce{2NH3(g) + 3I2(g) <=> N2(g) + 6HI(g)}$$

Use the information below to calculate $K_c$ for this reaction.

$$
\begin{aligned}
\ce{N2(g) + 3H2(g) &<=> 2NH3(g)} && K_{c1} = 0.50 \text{ at } 400\ {}^\circ\text{C} \\
\ce{H2(g) + I2(g) &<=> 2HI(g)} && K_{c2} = 50 \text{ at } 400\ {}^\circ\text{C}
\end{aligned}
$$

**Solution.** The equilibrium equation of interest and its $K$ value may be derived from the equations for the two coupled reactions as follows.

Reverse the first coupled reaction equation:

$$
\begin{aligned}
&\ce{2NH3(g) <=> N2(g) + 3H2(g)} \\[6pt]
&K_{c1'} = \frac{1}{K_{c1}} = \frac{1}{0.50} = 2.0
\end{aligned}
$$

Multiply the second coupled reaction by 3:

$$
\begin{aligned}
&\ce{3H2(g) + 3I2(g) <=> 6HI(g)} \\
&K_{c2'} = {K_{c2}}^3 = 50^3 = 1.25 \times 10^{5}
\end{aligned}
$$

Finally, add the two revised equations:

$$
\begin{aligned}
\ce{2NH3(g)} + \cancel{\ce{3H2(g)}} + \ce{3I2(g)} &\mathrel{\ce{<=>}} \ce{N2(g)} + \cancel{\ce{3H2(g)}} + \ce{6HI(g)} \\
\ce{2NH3(g) + 3I2(g)} &\mathrel{\ce{<=>}} \ce{N2(g) + 6HI(g)} \\
K_c = K_{c1'}K_{c2'} &= (2.0)(1.25 \times 10^{5}) = 2.5 \times 10^{5}
\end{aligned}
$$

*Source note:* the source rounds the cube to $1.2 \times 10^{5}$ before it multiplies, and prints the result as $2.4 \times 10^{5}$. Here the cube is printed with the digits that are carried, and the result is rounded only at the end.

{{< fillin
  question="Use the provided information to calculate $K_c$ for the following reaction at 550 °C: $\ce{H2(g) + CO2(g) <=> CO(g) + H2O(g)}$, with $K_c$ = ?; $\ce{CoO(s) + CO(g) <=> Co(s) + CO2(g)}$, with $K_{c1}$ = 490; $\ce{CoO(s) + H2(g) <=> Co(s) + H2O(g)}$, with $K_{c2}$ = 67."
  answer="0.14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.14$"
  hint="Reverse or combine the given equations so that they add up to the reaction asked, and apply the three manipulations of the Coupled Equilibria subsection to their constants."
>}}

## Summary

- The composition of a reaction mixture may be represented by a mathematical function known as the reaction quotient, $Q$. For a reaction at equilibrium, the composition is constant, and $Q$ is called the equilibrium constant, $K$.
- A homogeneous equilibrium is an equilibrium in which all components are in the same phase. A heterogeneous equilibrium is an equilibrium in which components are in two or more phases.

## Key equations

- $\displaystyle Q_c = \frac{[\text{C}]^x[\text{D}]^y}{[\text{A}]^m[\text{B}]^n}$ for the reaction $m\text{A} + n\text{B} \rightleftharpoons x\text{C} + y\text{D}$
- $\displaystyle Q_P = \frac{{P_\text{C}}^x\,{P_\text{D}}^y}{{P_\text{A}}^m\,{P_\text{B}}^n}$ for the reaction $m\text{A} + n\text{B} \rightleftharpoons x\text{C} + y\text{D}$
- $P = MRT$
- $K_c = Q_c$ at equilibrium
- $K_P = Q_P$ at equilibrium
- $K_P = K_c(RT)^{\Delta n}$

## Key terms

- **equilibrium constant ($K$)** — value of the reaction quotient for a system at equilibrium; may be expressed using concentrations ($K_c$) or partial pressures ($K_P$).
- **heterogeneous equilibria** — equilibria in which reactants and products occupy two or more different phases.
- **homogeneous equilibria** — equilibria in which all reactants and products occupy the same phase.
- **law of mass action** — when a reversible reaction has attained equilibrium at a given temperature, the reaction quotient remains constant.
- **reaction quotient ($Q$)** — mathematical function describing the relative amounts of reactants and products in a reaction mixture; may be expressed in terms of concentrations ($Q_c$) or pressures ($Q_P$).

## Practice

### Derive reaction quotients from chemical equations representing homogeneous and heterogeneous reactions

{{< selfcheck question="Explain why an equilibrium between $\ce{Br2(l)}$ and $\ce{Br2(g)}$ would not be established if the container were not a closed vessel, like the one in the photograph of a sealed tube of liquid and gaseous bromine in [Section 13.1 Chemical Equilibria](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/01-chemical-equilibria/)." hint="Recall what a liquid and its vapor need in order to reach equilibrium, as the paragraph on liquid bromine in Section 13.1 Chemical Equilibria describes." >}}
Equilibrium cannot be established between the liquid and the gas phase if the container is open, because the system is not closed; one of the components of the equilibrium, the Br₂ vapor, would escape from the container until all liquid disappeared. Thus, more liquid would evaporate than can condense back from the gas phase to the liquid phase.
===CHECKS===
the system is not closed
the Br₂ vapor, would escape from the container until all liquid disappeared
more liquid would evaporate than can condense back from the gas phase to the liquid phase
{{< /selfcheck >}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: CH₄(*g*) + Cl₂(*g*) ⇌ CH₃Cl(*g*) + HCl(*g*)."
  answer="Qc = [CH₃Cl][HCl]/([CH₄][Cl₂])"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: N₂(*g*) + O₂(*g*) ⇌ 2NO(*g*)."
  answer="Qc = [NO]²/([N₂][O₂])"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: 2SO₂(*g*) + O₂(*g*) ⇌ 2SO₃(*g*)."
  answer="Qc = [SO₃]²/([SO₂]²[O₂])"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: BaSO₃(*s*) ⇌ BaO(*s*) + SO₂(*g*)."
  answer="Qc = [SO₂]"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: P₄(*g*) + 5O₂(*g*) ⇌ P₄O₁₀(*s*)."
  answer="Qc = 1/([P₄][O₂]⁵)"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: Br₂(*g*) ⇌ 2Br(*g*)."
  answer="Qc = [Br]²/[Br₂]"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: CH₄(*g*) + 2O₂(*g*) ⇌ CO₂(*g*) + 2H₂O(*l*)."
  answer="Qc = [CO₂]/([CH₄][O₂]²)"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< textin
  question="Write the mathematical expression for the reaction quotient, Qc, for the following reaction: CuSO₄·5H₂O(*s*) ⇌ CuSO₄(*s*) + 5H₂O(*g*)."
  answer="Qc = [H₂O]⁵"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species a reaction quotient includes."
>}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{CH4(g) + Cl2(g) <=> CH3Cl(g) + HCl(g)}$."
  answer="homogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{N2(g) + O2(g) <=> 2NO(g)}$."
  answer="homogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$."
  answer="homogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{BaSO3(s) <=> BaO(s) + SO2(g)}$."
  answer="heterogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{P4(g) + 5O2(g) <=> P4O10(s)}$."
  answer="heterogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{Br2(g) <=> 2Br(g)}$."
  answer="homogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(l)}$."
  answer="heterogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\ce{CuSO4*5H2O(s) <=> CuSO4(s) + 5H2O(g)}$."
  answer="heterogeneous"
  hint="Read the state symbol of every reactant and product, and ask how many phases they occupy."
>}}
homogeneous
heterogeneous
{{< /multiplechoice >}}

{{< textin
  question="Write the reaction quotient expression for the ionization of NH₃ in water."
  answer="Qc = [NH₄⁺][OH⁻]/[NH₃]"
  answerForm="mass-action"
  hint="Write the equation for ammonia accepting a hydrogen ion from water first, then build the expression from it with only the gaseous and solute species."
>}}

### Calculate values of reaction quotients and equilibrium constants, using concentrations and pressures

#### Reaction quotients and the direction of reaction

{{< fillin
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$, with $K_c$ = 17; [NH₃] = 0.20 *M*, [N₂] = 1.00 *M*, [H₂] = 1.00 *M*. Enter the reaction quotient."
  answer="25"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$25$"
  hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures."
>}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$, with $K_c$ = 17; [NH₃] = 0.20 *M*, [N₂] = 1.00 *M*, [H₂] = 1.00 *M*. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< fillin
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$, with $K_P$ = $6.8 \times 10^{4}$; NH₃ = 3.0 atm, N₂ = 2.0 atm, H₂ = 1.0 atm. Enter the reaction quotient."
  answer="0.22"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.22$"
  hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures."
>}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$, with $K_P$ = $6.8 \times 10^{4}$; NH₃ = 3.0 atm, N₂ = 2.0 atm, H₂ = 1.0 atm. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_c$ = 0.230; [SO₃] = 0.00 *M*, [SO₂] = 1.00 *M*, [O₂] = 1.00 *M*. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< selfcheck question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_c$ = 0.230; [SO₃] = 0.00 *M*, [SO₂] = 1.00 *M*, [O₂] = 1.00 *M*. What is the reaction quotient for these concentrations?" hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures." >}}
$Q_c$ is undefined (immeasurably large), because [SO₃] = 0.00 *M* puts zero in the denominator; the system proceeds to the left.
===CHECKS===
undefined
puts zero in the denominator
{{< /selfcheck >}}

{{< fillin
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_P$ = 16.5; SO₃ = 1.00 atm, SO₂ = 1.00 atm, O₂ = 1.00 atm. Enter the reaction quotient."
  answer="1.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.00$"
  hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures."
>}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_P$ = 16.5; SO₃ = 1.00 atm, SO₂ = 1.00 atm, O₂ = 1.00 atm. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< fillin
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$, with $K_c$ = $4.6 \times 10^{4}$; [NO] = 1.00 *M*, [Cl₂] = 1.00 *M*, [NOCl] = 0 *M*. Enter the reaction quotient."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures."
>}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$, with $K_c$ = $4.6 \times 10^{4}$; [NO] = 1.00 *M*, [Cl₂] = 1.00 *M*, [NOCl] = 0 *M*. In which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< fillin
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{N2(g) + O2(g) <=> 2NO(g)}$, with $K_P$ = 0.050; NO = 10.0 atm, N₂ = O₂ = 5 atm. Enter the reaction quotient."
  answer="4"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$4$"
  hint="Evaluate the reaction quotient expression from the balanced equation with the given concentrations or partial pressures."
>}}

{{< multiplechoice
  question="The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\ce{N2(g) + O2(g) <=> 2NO(g)}$, with $K_P$ = 0.050; NO = 10.0 atm, N₂ = O₂ = 5 atm. In which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Compare the reaction quotient with the equilibrium constant, as the example “Predicting the Direction of Reaction” does."
>}}
left
right
{{< /multiplechoice >}}

{{< multiplechoice
  question="The following reaction has $K_P$ = $4.50 \times 10^{-5}$ at 720 K. $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. If a reaction vessel is filled with each gas to the partial pressures listed, in which direction will it shift to reach equilibrium? $P$(NH₃) = 93 atm, $P$(N₂) = 48 atm, and $P$(H₂) = 52 atm."
  answer="toward the reactants"
  hint="Evaluate the reaction quotient from the partial pressures and compare it with the equilibrium constant."
>}}
toward the reactants
toward the products
{{< /multiplechoice >}}

#### Equilibrium constants in concentrations and in pressures

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{CH4(g) + Cl2(g) <=> CH3Cl(g) + HCl(g)}$."
  answer="yes"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{N2(g) + O2(g) <=> 2NO(g)}$."
  answer="yes"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{BaSO3(s) <=> BaO(s) + SO2(g)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{P4(g) + 5O2(g) <=> P4O10(s)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{Br2(g) <=> 2Br(g)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(l)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\ce{CuSO4*5H2O(s) <=> CuSO4(s) + 5H2O(g)}$."
  answer="no"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, with $K_c$ = 0.50 at 400 °C. (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the value of $K_P$."
  answer="1.6\times10^{-4}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-4}$"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction, the temperature in kelvin, and the gas constant in L atm/(mol K)."
>}}

{{< fillin
  question="Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\ce{H2(g) + I2(g) <=> 2HI(g)}$, with $K_c$ = 50.2 at 448 °C. Enter the value of $K_P$."
  answer="50.2"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$50.2$"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction, the temperature in kelvin, and the gas constant in L atm/(mol K)."
>}}

{{< fillin
  question="Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\ce{Na2SO4*10H2O(s) <=> Na2SO4(s) + 10H2O(g)}$, with $K_P$ = $4.08 \times 10^{-25}$ at 25 °C. (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/); use all of its digits. Take 25 °C as 298.15 K.) Enter the value of $K_c$."
  answer="5.31\times10^{-39}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$5.31 \times 10^{-39}$"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction, the temperature in kelvin, and the gas constant in L atm/(mol K)."
>}}

{{< fillin
  question="Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\ce{H2O(l) <=> H2O(g)}$, with $K_P$ = 0.122 at 50 °C. (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the value of $K_c$."
  answer="4.60\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$4.60 \times 10^{-3}$"
  hint="Use the relationship between $K_c$ and $K_P$, with $\Delta n$ counted over the gases of the reaction, the temperature in kelvin, and the gas constant in L atm/(mol K)."
>}}

{{< fillin
  question="What is the value of the equilibrium constant expression for the change $\ce{H2O(l) <=> H2O(g)}$ at 30 °C? (See [Appendix E](/physical-sciences/chemistry/appendices/e-water-properties/).) Enter the value of $K_P$ for the pressure in atmospheres."
  answer="0.0418"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$0.0418$"
  hint="Write the equilibrium constant expression for a liquid and its vapor, find the vapor pressure of water at this temperature in Appendix E, and express it in atmospheres."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

### Relate the magnitude of an equilibrium constant to properties of the chemical system

{{< textin
  question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation AgCl(*s*) ⇌ Ag⁺(*aq*) + Cl⁻(*aq*). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc."
  answer="Kc = [Ag⁺][Cl⁻]"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species an equilibrium constant expression includes."
>}}

{{< multiplechoice
  question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Is $K_c$ > 1, < 1, or ≈ 1?"
  answer="$K_c$ < 1"
  hint="Ask what the solubility rule says about the solid, and what that means for the concentrations of the ions at equilibrium."
>}}
$K_c$ > 1
$K_c$ < 1
$K_c$ ≈ 1
{{< /multiplechoice >}}

{{< selfcheck question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer." hint="Ask what the solubility rule says about the solid, and what that means for the concentrations of the ions at equilibrium." >}}
$K_c = [\ce{Ag+}][\ce{Cl-}]$ < 1. AgCl is insoluble; thus, the concentrations of ions are much less than 1 *M*.
===CHECKS===
AgCl is insoluble
the concentrations of ions are much less than 1 M
{{< /selfcheck >}}

{{< textin
  question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation Pb²⁺(*aq*) + 2Cl⁻(*aq*) ⇌ PbCl₂(*s*). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc."
  answer="Kc = 1/([Pb²⁺][Cl⁻]²)"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation; the Homogeneous Equilibria subsection says which species an equilibrium constant expression includes."
>}}

{{< multiplechoice
  question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation $\ce{Pb^2+(aq) + 2Cl-(aq) <=> PbCl2(s)}$. Is $K_c$ > 1, < 1, or ≈ 1?"
  answer="$K_c$ > 1"
  hint="Ask what the solubility rule says about the solid, and what that means for the concentrations of the ions at equilibrium."
>}}
$K_c$ > 1
$K_c$ < 1
$K_c$ ≈ 1
{{< /multiplechoice >}}

{{< selfcheck question="Among the solubility rules previously discussed ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)) is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation $\ce{Pb^2+(aq) + 2Cl-(aq) <=> PbCl2(s)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer." hint="Ask what the solubility rule says about the solid, and what that means for the concentrations of the ions at equilibrium." >}}
$K_c = \frac{1}{[\ce{Pb^2+}][\ce{Cl-}]^2}$ > 1 because PbCl₂ is insoluble and formation of the solid will reduce the concentration of ions to a low level (<1 *M*).
===CHECKS===
PbCl₂ is insoluble
formation of the solid will reduce the concentration of ions to a low level
{{< /selfcheck >}}

*Source note:* the table of solubility guidelines in [Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/) lists the compounds of Cl⁻ with Ag⁺, Hg₂²⁺, and Pb²⁺ as the exceptions and does not name CuCl.

{{< multiplechoice
  question="Benzene is one of the compounds used as octane enhancers in unleaded gasoline. It is manufactured by the catalytic conversion of acetylene to benzene: $\ce{3C2H2(g) <=> C6H6(g)}$. Which value of $K_c$ would make this reaction most useful commercially? $K_c$ ≈ 0.01, $K_c$ ≈ 1, or $K_c$ ≈ 10."
  answer="$K_c$ ≈ 10"
  hint="Recall what the magnitude of an equilibrium constant says about the composition of the mixture at equilibrium."
>}}
$K_c$ ≈ 0.01
$K_c$ ≈ 1
$K_c$ ≈ 10
{{< /multiplechoice >}}

{{< selfcheck question="Benzene is one of the compounds used as octane enhancers in unleaded gasoline. It is manufactured by the catalytic conversion of acetylene to benzene: $\ce{3C2H2(g) <=> C6H6(g)}$. Which value of $K_c$ would make this reaction most useful commercially? $K_c$ ≈ 0.01, $K_c$ ≈ 1, or $K_c$ ≈ 10. Explain your answer." hint="Recall what the magnitude of an equilibrium constant says about the composition of the mixture at equilibrium." >}}
Since $K_c = \frac{[\ce{C6H6}]}{[\ce{C2H2}]^3}$, a value of $K_c$ ≈ 10 means that C₆H₆ predominates over C₂H₂. In such a case, the reaction would be commercially feasible if the rate to equilibrium is suitable.
===CHECKS===
C₆H₆ predominates over C₂H₂
the reaction would be commercially feasible if the rate to equilibrium is suitable
{{< /selfcheck >}}

*Source note:* none of the methods of manufacturing listed for commercial benzene starts from acetylene — “~30% of commercial benzene is produced by catalytic reforming”, for one ([PubChem, National Library of Medicine, benzene, “Methods of Manufacturing”](https://pubchem.ncbi.nlm.nih.gov/compound/241#section=Methods-of-Manufacturing)), and benzene in gasoline is limited, not added: refiners must meet “0.62 volume percent (vol%) for all of their gasoline, both reformulated and conventional, nationwide” ([U.S. Environmental Protection Agency, “Gasoline Mobile Source Air Toxics”](https://www.epa.gov/gasoline-standards/gasoline-mobile-source-air-toxics)). The answer graded here follows the stem as printed.

{{< multiplechoice
  question="For a titration to be effective, the reaction must be rapid and the yield of the reaction must essentially be 100%. Is $K_c$ > 1, < 1, or ≈ 1 for a titration reaction?"
  answer="$K_c$ > 1"
  hint="Recall what the magnitude of an equilibrium constant says about how far a reaction proceeds before it reaches equilibrium."
>}}
$K_c$ > 1
$K_c$ < 1
$K_c$ ≈ 1
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 13.2: Equilibrium Constants](https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the two figures re-encoded as WebP, the reaction-quotient figure set below the paragraph that introduces its reaction, both marked as diagrams, given extended descriptions, and their alt texts written from the images (the source alt of the reaction-quotient figure names four graphs labeled a, b, c, and d, where the image labels two columns (a) and (b), and gives the label of the equilibrium line as a lowercase k; the source alt of the bar-chart figure prints 0.190 for a bar the image labels 0.0190); a Source note added after the bar-chart figure on the reaction quotient it prints for mixture 3 before reaction and on the two product concentrations it prints for mixture 3 at equilibrium, the figure kept; a Source note added after the pressure-based constants of the Heterogeneous Equilibria subsection saying that the bromine example also has a gaseous term only, the source’s sentence kept; the Key equation for $Q_P$ written in the form the body gives it, where the source’s list sets each pressure in parentheses; the reference to “previously in this chapter” followed by “earlier in this section”, since the passage meant is on this page; “the individual reaction’s $K$ values” corrected to “the individual reactions’ $K$ values”; the references to the numbered figures replaced by “the figure above” and “the figure below”, and the reference to the numbered example by its title; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the cancelled species struck with a diagonal strike where the source strikes them horizontally, the longest reaction of the list of gas-phase equilibria set on its own row above its constant, and the final period inside the first quotient of the example “Predicting the Direction of Reaction” dropped; the partial-pressure constants and quotients that the source writes with a lowercase p in two body sentences, one body equation, the Key equations, and the Key terms written with a capital P, as the source writes them elsewhere; the quotient of the third experiment of the example “Predicting the Direction of Reaction”, which the source misrounds in its equation and in its comparison, corrected, with a Source note; in the example “Calculation of $K_P$”, the kelvin temperature converted with 273.15 and printed with its carried digits, with a Source note; in the example “Equilibrium Constants for Coupled Reactions”, the cube printed with its carried digits and the result corrected, since the source multiplies the rounded cube, with a Source note; the worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text, each lead-in that addresses several reactions restated in the singular for one: the reaction quotient Check Your Learning as 3 expression text-recall items; the equilibrium constant Check Your Learning as a fill-in; the direction-of-reaction Check Your Learning as 3 fill-ins, each with the sentence “Enter the reaction quotient.” added, and 3 multiple-choice items between forward and reverse, the source’s words, each with the question “In which direction will the system proceed to reach equilibrium?” added; the Check Your Learning of the example “Calculation of $K_P$” as 3 expression text-recall items, each with a sentence added naming the quantities the equation is written in, and a fill-in; and the coupled-reactions Check Your Learning as a fill-in, its second given constant labeled $K_{c2}$ where the source labels both $K_{c1}$; a Source note after the ammonia-flask fill-in saying that its answer is worked from this book’s periodic table; in the text-recall items, the constants written as Kc, KP, and Qc without subscripts; the end-of-section exercises adapted into the interactive Practice block, with the 12 exercises the source keys carried as 53 items: 10 fill-ins — the five numeric reaction quotients of the initial-conditions exercise, each with the sentence “Enter the reaction quotient.” added, the four conversions between the two constants, each with a sentence added naming the constant it asks, and the water vapor exercise, with a sentence added naming the constant and the unit of its pressure; 27 multiple-choice items — the six directions of the initial-conditions exercise between left and right, the source’s words, each with the question “In which direction will the system proceed to reach equilibrium?” added, the direction of the ammonia exercise, the eight homogeneous-or-heterogeneous items and the eight yes-or-no items of the two exercises that point at the reaction-quotient exercise, each asking about one of its reactions, restated, the two comparisons of the solubility exercise with 1, the benzene choice among the stem’s three values, and the titration choice among the stem’s three comparisons; 11 expression text-recall items — one for each of the eight reactions of the reaction-quotient exercise, one for each part of the solubility exercise, each with the sentence “Write the expression for the equilibrium constant, Kc.” added, and the ammonia ionization; and 5 self-checks carrying the source solutions to the bromine exercise, to the two parts of the solubility exercise, to the benzene exercise, and to the quotient of the initial-conditions part that starts with no sulfur trioxide as model answers, with rubric checkpoints copied from them, capitals and periods added, and the stem’s “Explain your answer.” left to the self-check where a multiple-choice item and a self-check share a stem; a comma, and in all but the ammonia-flask items the word “with”, added before a constant that follows its reaction in a stem; the model answer to the quotient of the initial-conditions part that starts with no sulfur trioxide, a fragment in the source, written as a sentence with the reason added; the lead-ins of the reaction-quotient, initial-conditions, and conversion exercises restated in the singular, and the stems of the homogeneous-or-heterogeneous and constant-equality exercises, which point at the reaction-quotient exercise, restated as a question about one of its reactions; for the initial-conditions part that starts with no sulfur trioxide, the direction asked first and the quotient after it, with the question “What is the reaction quotient for these concentrations?” added; the reference in the bromine exercise to a numbered figure of another section replaced by the photograph’s description and Section 13.1 Chemical Equilibria, linked to its page, the words “shown in” after “a closed vessel” replaced by “like the one in”, and in its model answer the open container named where the source removes the top of a bottle, which the photograph does not show; the reference to Appendix E linked to its page in this book; a parenthesis naming Appendix D, linked to its page, added for the gas constant to the stems of the four items whose answers need it, the Check Your Learning fill-in of the example “Calculation of $K_P$” and three of the conversion fill-ins, the source linking nothing there, and in the sodium sulfate conversion, whose tenth power moves its key with the last digits of the constant and the temperature, the words “use all of its digits. Take 25 °C as 298.15 K.” added in the same parenthesis; the words “the solubility rules previously discussed” in the stems of the solubility exercise followed by Section 4.2 Classifying Chemical Reactions, linked to its page; the reaction-quotient exercise repeats the first reaction of the reaction quotient Check Your Learning, and both items are kept; a Source note after the solubility exercise saying that the table of solubility guidelines in Section 4.2 does not name CuCl among the exceptions, the stems kept; a Source note after the benzene exercise on how commercial benzene is made and on the limit on benzene in gasoline, the stem kept; the key of the water vapor exercise written to the number of significant figures its data give, which is not the number the source prints, with a Source note; the equation for the oxidation of sulfur dioxide in the body prints the expression that the first item of the reaction quotient Check Your Learning, above it, and one expression text-recall item of the reaction-quotient exercise ask, and the list of aqueous equilibria in the Homogeneous Equilibria subsection prints the expression that the ammonia ionization item asks, which remain as the source asks them; and the 13 exercises the source prints no answer for are omitted.</small>
