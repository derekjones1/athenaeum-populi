---
title: Equilibrium Calculations
description: >-
  Changes in concentration from reaction stoichiometry, ICE tables, and
  calculating equilibrium constants and equilibrium concentrations, with the
  quadratic formula and with an algebra-simplifying assumption — adapted from
  OpenStax Chemistry 2e, Section 13.4.
source_section: "13.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify the changes in concentration or pressure that occur for chemical species in equilibrium systems
- Calculate equilibrium concentrations or pressures and equilibrium constants, using various algebraic approaches
{{< /callout >}}

Having covered the essential concepts of chemical equilibria in the preceding sections of this chapter, this final section will demonstrate the more practical aspect of using these concepts and appropriate mathematical strategies to perform various equilibrium calculations. These types of computations are essential to many areas of science and technology—for example, in the formulation and dosing of pharmaceutical products. After a drug is ingested or injected, it is typically involved in several chemical equilibria that affect its ultimate concentration in the body system of interest. Knowledge of the quantitative aspects of these equilibria is required to compute a dosage amount that will elicit the desired therapeutic effect.

Many of the useful equilibrium calculations that will be demonstrated here require terms representing changes in reactant and product concentrations. These terms are derived from the stoichiometry of the reaction, as illustrated by decomposition of ammonia:

$$\ce{2NH3(g) <=> N2(g) + 3H2(g)}$$

As shown earlier in this chapter ([Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/)), this equilibrium may be established within a sealed container that initially contains either NH₃ only, or a mixture of any two of the three chemical species involved in the equilibrium. Regardless of its initial composition, a reaction mixture will show the same relationships between changes in the concentrations of the three species involved, as dictated by the reaction stoichiometry (see also the related content on expressing reaction rates in the chapter on kinetics, [Section 12.1 Chemical Reaction Rates](/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates/)). For example, if the nitrogen concentration increases by an amount $x$:

$$\Delta[\ce{N2}] = +x$$

the corresponding changes in the other species concentrations are

$$\begin{aligned}
\Delta[\ce{H2}] &= \Delta[\ce{N2}]\left(\frac{3\ \text{mol}\ \ce{H2}}{1\ \text{mol}\ \ce{N2}}\right) = +3x \\[6pt]
\Delta[\ce{NH3}] &= -\Delta[\ce{N2}]\left(\frac{2\ \text{mol}\ \ce{NH3}}{1\ \text{mol}\ \ce{N2}}\right) = -2x
\end{aligned}$$

where the negative sign indicates a decrease in concentration.

**Example.** *Determining Relative Changes in Concentration.* Derive the missing terms representing concentration changes for each of the following reactions.

$$\begin{aligned}
&\text{(a)}\quad \begin{array}{llcl} \ce{C2H2(g)} + & \ce{2Br2(g)} & \ce{<=>} & \ce{C2H2Br4(g)} \\ x & \_\_\_\_\_ & & \_\_\_\_\_ \end{array} \\[12pt]
&\text{(b)}\quad \begin{array}{llcl} \ce{I2(aq)} + & \ce{I-(aq)} & \ce{<=>} & \ce{I3-(aq)} \\ \_\_\_\_\_ & \_\_\_\_\_ & & x \end{array} \\[12pt]
&\text{(c)}\quad \begin{array}{llcll} \ce{C3H8(g)} + & \ce{5O2(g)} & \ce{<=>} & \ce{3CO2(g)} + & \ce{4H2O(g)} \\ x & \_\_\_\_\_ & & \_\_\_\_\_ & \_\_\_\_\_ \end{array}
\end{aligned}$$

**Solution.**

$$\begin{aligned}
&\text{(a)}\quad \begin{array}{llcl} \ce{C2H2(g)} + & \ce{2Br2(g)} & \ce{<=>} & \ce{C2H2Br4(g)} \\ x & 2x & & -x \end{array} \\[12pt]
&\text{(b)}\quad \begin{array}{llcl} \ce{I2(aq)} + & \ce{I-(aq)} & \ce{<=>} & \ce{I3-(aq)} \\ -x & -x & & x \end{array} \\[12pt]
&\text{(c)}\quad \begin{array}{llcll} \ce{C3H8(g)} + & \ce{5O2(g)} & \ce{<=>} & \ce{3CO2(g)} + & \ce{4H2O(g)} \\ x & 5x & & -3x & -4x \end{array}
\end{aligned}$$

Use this table of changes for the next two questions.

| | $\ce{2SO2(g)}$ | $\ce{O2(g)}$ | $\ce{2SO3(g)}$ |
|---|---|---|---|
| Change | ___ | $x$ | ___ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$. The change for O₂ is $x$. Enter the change for SO₂ in terms of $x$."
  answer="2x"
  answerDisplay="$+2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions, as the changes for the decomposition of ammonia at the top of this section show."
>}}

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$. The change for O₂ is $x$. Enter the change for SO₃ in terms of $x$."
  answer="-2x"
  answerDisplay="$-2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions, as the changes for the decomposition of ammonia at the top of this section show."
>}}

Use this table of changes for the next question.

| | $\ce{C4H8(g)}$ | $\ce{2C2H4(g)}$ |
|---|---|---|
| Change | ___ | $-2x$ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{C4H8(g) <=> 2C2H4(g)}$. The change for C₂H₄ is $-2x$. Enter the change for C₄H₈ in terms of $x$."
  answer="x"
  answerDisplay="$+x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions, as the changes for the decomposition of ammonia at the top of this section show."
>}}

Use this table of changes for the next question.

| | $\ce{4NH3(g)}$ | $\ce{7O2(g)}$ | $\ce{4NO2(g)}$ | $\ce{6H2O(g)}$ |
|---|---|---|---|---|
| Change | ___ | ___ | ___ | ___ |

{{< selfcheck question="Complete the changes in concentrations for the following reaction: $\ce{4NH3(g) + 7O2(g) <=> 4NO2(g) + 6H2O(g)}$." hint="Work from the changes for the decomposition of ammonia at the top of this section, and take one species’ change as the starting point." >}}
A right row gives each change in proportion to its coefficient. The changes of the reactants have one sign, and the changes of the products have the other. Sample answer: $4x$, $7x$, $-4x$, $-6x$ or $-4x$, $-7x$, $4x$, $6x$.
===CHECKS===
a right row gives each change in proportion to its coefficient
the changes of the reactants have one sign
the changes of the products have the other
{{< /selfcheck >}}

## Calculation of an Equilibrium Constant

The equilibrium constant for a reaction is calculated from the equilibrium concentrations (or pressures) of its reactants and products. If these concentrations are known, the calculation simply involves their substitution into the $K$ expression, as was illustrated by the example “Evaluating a Reaction Quotient” in [Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/). A slightly more challenging example is provided next, in which the reaction stoichiometry is used to derive equilibrium concentrations from the information provided. The basic strategy of this computation is helpful for many types of equilibrium computations and relies on the use of terms for the reactant and product concentrations *initially* present, for how they *change* as the reaction proceeds, and for what they are when the system reaches *equilibrium*. The acronym ICE is commonly used to refer to this mathematical approach, and the concentration terms are usually gathered in a tabular format called an ICE table.

**Example.** *Calculation of an Equilibrium Constant.* Iodine molecules react reversibly with iodide ions to produce triiodide ions.

$$\ce{I2(aq) + I-(aq) <=> I3-(aq)}$$

If a solution with the concentrations of I₂ and I⁻ both equal to $1.000 \times 10^{-3}$ *M* before reaction gives an equilibrium concentration of I₂ of $6.61 \times 10^{-4}$ *M*, what is the equilibrium constant for the reaction?

**Solution.** To calculate the equilibrium constant, equilibrium concentrations are needed for all the reactants and products:

$$K_c = \frac{[\ce{I3-}]}{[\ce{I2}][\ce{I-}]}$$

Provided are the initial concentrations of the reactants and the equilibrium concentration of one reactant, I₂. Use this information to derive terms for the equilibrium concentrations of all three species, presenting all the information in an ICE table.

| | $\ce{I2}$ | $\ce{I-}$ | $\ce{I3-}$ |
|---|---|---|---|
| Initial concentration (*M*) | $1.000 \times 10^{-3}$ | $1.000 \times 10^{-3}$ | 0 |
| Change (*M*) | $-x$ | $-x$ | $+x$ |
| Equilibrium concentration (*M*) | $1.000 \times 10^{-3} - x$ | $1.000 \times 10^{-3} - x$ | $x$ |

*Source note:* the source calls the equilibrium concentration provided that of the product, and derives terms for the reactants only; the concentration given is that of I₂, a reactant.

At equilibrium the concentration of I₂ is $6.61 \times 10^{-4}$ *M* so that

$$\begin{aligned}
1.000 \times 10^{-3} - x &= 6.61 \times 10^{-4} \\
x &= 1.000 \times 10^{-3} - 6.61 \times 10^{-4} \\
&= 3.39 \times 10^{-4}\ M
\end{aligned}$$

The ICE table may now be updated with numerical values for all its concentrations:

| | $\ce{I2}$ | $\ce{I-}$ | $\ce{I3-}$ |
|---|---|---|---|
| Initial concentration (*M*) | $1.000 \times 10^{-3}$ | $1.000 \times 10^{-3}$ | 0 |
| Change (*M*) | $-3.39 \times 10^{-4}$ | $-3.39 \times 10^{-4}$ | $+3.39 \times 10^{-4}$ |
| Equilibrium concentration (*M*) | $6.61 \times 10^{-4}$ | $6.61 \times 10^{-4}$ | $3.39 \times 10^{-4}$ |

Finally, substitute the equilibrium concentrations into the $K$ expression and solve:

$$\begin{aligned}
K_c &= \frac{[\ce{I3-}]}{[\ce{I2}][\ce{I-}]} \\[6pt]
&= \frac{3.39 \times 10^{-4}\ M}{(6.61 \times 10^{-4}\ M)(6.61 \times 10^{-4}\ M)} = 776
\end{aligned}$$

{{< fillin
  question="Ethanol and acetic acid react and form water and ethyl acetate, the solvent responsible for the odor of some nail polish removers. $\ce{C2H5OH + CH3CO2H <=> CH3CO2C2H5 + H2O}$. When 1 mol each of C₂H₅OH and CH₃CO₂H are allowed to react in 1 L of the solvent dioxane, equilibrium is established when $\frac{1}{3}$ mol of each of the reactants remains. Calculate the equilibrium constant for the reaction. (Note: Water is a solute in this reaction.) Enter the value of $K_c$."
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="Set up an ICE table from the initial amounts and the amount of each reactant left, and substitute the equilibrium concentrations into the equilibrium constant expression."
>}}

## Calculation of a Missing Equilibrium Concentration

When the equilibrium constant and all but one equilibrium concentration are provided, the other equilibrium concentration(s) may be calculated. A computation of this sort is illustrated in the next example exercise.

**Example.** *Calculation of a Missing Equilibrium Concentration.* Nitrogen oxides are air pollutants produced by the reaction of nitrogen and oxygen at high temperatures. At 2000 °C, the value of the $K_c$ for the reaction, $\ce{N2(g) + O2(g) <=> 2NO(g)}$, is $4.1 \times 10^{-4}$. Calculate the equilibrium concentration of NO(*g*) in air at 1 atm pressure and 2000 °C. The equilibrium concentrations of N₂ and O₂ at this pressure and temperature are 0.036 *M* and 0.0089 *M*, respectively.

*Source note:* by the relation $M = \frac{P}{RT}$ of [Section 13.3 Shifting Equilibria: Le Châtelier’s Principle](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/03-shifting-equilibria-le-chateliers-principle/), air at 1 atm and 2000 °C would hold N₂ and O₂ at about one-eighth of the concentrations given here. The example’s calculation follows the concentrations as printed.

**Solution.** Substitute the provided quantities into the equilibrium constant expression and solve for [NO]:

$$\begin{aligned}
K_c &= \frac{[\ce{NO}]^2}{[\ce{N2}][\ce{O2}]} \\[6pt]
[\ce{NO}]^2 &= K_c[\ce{N2}][\ce{O2}] \\
[\ce{NO}] &= \sqrt{K_c[\ce{N2}][\ce{O2}]} \\
&= \sqrt{(4.1 \times 10^{-4})(0.036)(0.0089)} \\
&= \sqrt{1.31 \times 10^{-7}} \\
&= 3.6 \times 10^{-4}
\end{aligned}$$

Thus [NO] is $3.6 \times 10^{-4}$ mol/L at equilibrium under these conditions.

To confirm this result, it may be used along with the provided equilibrium concentrations to calculate a value for $K$:

$$\begin{aligned}
K_c &= \frac{[\ce{NO}]^2}{[\ce{N2}][\ce{O2}]} \\[6pt]
&= \frac{(3.6 \times 10^{-4})^2}{(0.036)(0.0089)} \\[6pt]
&= 4.0 \times 10^{-4}
\end{aligned}$$

This result is consistent with the provided value for $K$ within nominal uncertainty, differing by just 1 in the least significant digit’s place.

{{< fillin
  question="The equilibrium constant $K_c$ for the reaction of nitrogen and hydrogen to produce ammonia at a certain temperature is $6.00 \times 10^{-2}$. Calculate the equilibrium concentration of ammonia if the equilibrium concentrations of nitrogen and hydrogen are 4.26 *M* and 2.09 *M*, respectively. Enter the concentration in mol/L."
  answer="1.53"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.53\ \text{mol/L}$"
  hint="Write the balanced equation for the formation of ammonia, then solve its equilibrium constant expression for the one unknown concentration."
>}}

## Calculation of Equilibrium Concentrations from Initial Concentrations

Perhaps the most challenging type of equilibrium calculation can be one in which equilibrium concentrations are derived from initial concentrations and an equilibrium constant. For these calculations, a four-step approach is typically useful:

1. Identify the direction in which the reaction will proceed to reach equilibrium.
2. Develop an ICE table.
3. Calculate the concentration changes and, subsequently, the equilibrium concentrations.
4. Confirm the calculated equilibrium concentrations.

The last two example exercises of this chapter demonstrate the application of this strategy.

**Example.** *Calculation of Equilibrium Concentrations.* Under certain conditions, the equilibrium constant $K_c$ for the decomposition of PCl₅(*g*) into PCl₃(*g*) and Cl₂(*g*) is 0.0211. What are the equilibrium concentrations of PCl₅, PCl₃, and Cl₂ in a mixture that initially contained only PCl₅ at a concentration of 1.00 *M*?

**Solution.** Use the stepwise process described earlier.

1. *Determine the direction the reaction proceeds.*

   The balanced equation for the decomposition of PCl₅ is

   $$\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$$

   Because only the reactant is present initially, $Q_c$ = 0 and the reaction will proceed to the right.

2. *Develop an ICE table.*

   | | $\ce{PCl5}$ | $\ce{PCl3}$ | $\ce{Cl2}$ |
   |---|---|---|---|
   | Initial concentration (*M*) | 1.00 | 0 | 0 |
   | Change (*M*) | $-x$ | $+x$ | $+x$ |
   | Equilibrium concentration (*M*) | $1.00 - x$ | $x$ | $x$ |

3. *Solve for the change and the equilibrium concentrations.*

   Substituting the equilibrium concentrations into the equilibrium constant equation gives

   $$\begin{aligned}
   K_c &= \frac{[\ce{PCl3}][\ce{Cl2}]}{[\ce{PCl5}]} = 0.0211 \\[6pt]
   &= \frac{(x)(x)}{(1.00 - x)} \\[6pt]
   0.0211 &= \frac{(x)(x)}{(1.00 - x)} \\[6pt]
   0.0211(1.00 - x) &= x^2 \\
   x^2 + 0.0211x - 0.0211 &= 0
   \end{aligned}$$

   [Appendix B](/physical-sciences/chemistry/appendices/b-essential-mathematics/) shows an equation of the form $ax^2 + bx + c = 0$ can be rearranged to solve for $x$:

   $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

   In this case, $a$ = 1, $b$ = 0.0211, and $c$ = −0.0211. Substituting the appropriate values for $a$, $b$, and $c$ yields:

   $$\begin{aligned}
   x &= \frac{-0.0211 \pm \sqrt{(0.0211)^2 - 4(1)(-0.0211)}}{2(1)} \\[6pt]
   &= \frac{-0.0211 \pm \sqrt{(4.45 \times 10^{-4}) + (8.44 \times 10^{-2})}}{2} \\[6pt]
   &= \frac{-0.0211 \pm 0.29128}{2}
   \end{aligned}$$

   *Source note:* the source rounds intermediate values of this section’s calculations before it uses them again. Here the values this section’s results depend on are printed with the digits that are carried, and only the result is rounded.

   The two roots of the quadratic are, therefore,

   $$x = \frac{-0.0211 + 0.29128}{2} = 0.135$$

   and

   $$x = \frac{-0.0211 - 0.29128}{2} = -0.156$$

   For this scenario, only the positive root is physically meaningful (concentrations are either zero or positive), and so $x$ = 0.135 *M*.

   The equilibrium concentrations are

   $$\begin{aligned}
   [\ce{PCl5}] &= 1.00 - 0.13509 = 0.86\ M \\
   [\ce{PCl3}] &= x = 0.135\ M \\
   [\ce{Cl2}] &= x = 0.135\ M
   \end{aligned}$$

   *Source note:* the source prints 0.291 for the square root, subtracts the root rounded to 0.135 from 1.00, and rounds the tie 0.865 up, and so prints [PCl₅] as 0.87 *M*, here and in the check below. Carried through, the quadratic formula gives 0.86 *M*, which is printed here; the result of the check is unchanged.

4. *Confirm the calculated equilibrium concentrations.*

   Substitution into the expression for $K_c$ (to check the calculation) gives

   $$K_c = \frac{[\ce{PCl3}][\ce{Cl2}]}{[\ce{PCl5}]} = \frac{(0.135)(0.135)}{0.86} = 0.021$$

   The equilibrium constant calculated from the equilibrium concentrations is equal to the value of $K_c$ given in the problem (when rounded to the proper number of significant figures).

{{< fillin
  question="Acetic acid, CH₃CO₂H, reacts with ethanol, C₂H₅OH, to form water and ethyl acetate, CH₃CO₂C₂H₅. $\ce{CH3CO2H + C2H5OH <=> CH3CO2C2H5 + H2O}$. The equilibrium constant for this reaction with dioxane as a solvent is 4.0. What are the equilibrium concentrations for a mixture that is initially 0.15 *M* in CH₃CO₂H, 0.15 *M* in C₂H₅OH, 0.40 *M* in CH₃CO₂C₂H₅, and 0.40 *M* in H₂O? Enter the equilibrium concentration of CH₃CO₂H in mol/L."
  answer="0.18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.18\ \text{mol/L}$"
  hint="Compare the reaction quotient with the equilibrium constant to find the direction, then set up an ICE table and solve the equilibrium constant expression for the change."
>}}

{{< fillin
  question="Acetic acid, CH₃CO₂H, reacts with ethanol, C₂H₅OH, to form water and ethyl acetate, CH₃CO₂C₂H₅. $\ce{CH3CO2H + C2H5OH <=> CH3CO2C2H5 + H2O}$. The equilibrium constant for this reaction with dioxane as a solvent is 4.0. What are the equilibrium concentrations for a mixture that is initially 0.15 *M* in CH₃CO₂H, 0.15 *M* in C₂H₅OH, 0.40 *M* in CH₃CO₂C₂H₅, and 0.40 *M* in H₂O? Enter the equilibrium concentration of C₂H₅OH in mol/L."
  answer="0.18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.18\ \text{mol/L}$"
  hint="Compare the reaction quotient with the equilibrium constant to find the direction, then set up an ICE table and solve the equilibrium constant expression for the change."
>}}

{{< fillin
  question="Acetic acid, CH₃CO₂H, reacts with ethanol, C₂H₅OH, to form water and ethyl acetate, CH₃CO₂C₂H₅. $\ce{CH3CO2H + C2H5OH <=> CH3CO2C2H5 + H2O}$. The equilibrium constant for this reaction with dioxane as a solvent is 4.0. What are the equilibrium concentrations for a mixture that is initially 0.15 *M* in CH₃CO₂H, 0.15 *M* in C₂H₅OH, 0.40 *M* in CH₃CO₂C₂H₅, and 0.40 *M* in H₂O? Enter the equilibrium concentration of CH₃CO₂C₂H₅ in mol/L."
  answer="0.37"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.37\ \text{mol/L}$"
  hint="Compare the reaction quotient with the equilibrium constant to find the direction, then set up an ICE table and solve the equilibrium constant expression for the change."
>}}

{{< fillin
  question="Acetic acid, CH₃CO₂H, reacts with ethanol, C₂H₅OH, to form water and ethyl acetate, CH₃CO₂C₂H₅. $\ce{CH3CO2H + C2H5OH <=> CH3CO2C2H5 + H2O}$. The equilibrium constant for this reaction with dioxane as a solvent is 4.0. What are the equilibrium concentrations for a mixture that is initially 0.15 *M* in CH₃CO₂H, 0.15 *M* in C₂H₅OH, 0.40 *M* in CH₃CO₂C₂H₅, and 0.40 *M* in H₂O? Enter the equilibrium concentration of H₂O in mol/L."
  answer="0.37"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.37\ \text{mol/L}$"
  hint="Compare the reaction quotient with the equilibrium constant to find the direction, then set up an ICE table and solve the equilibrium constant expression for the change."
>}}

{{< fillin
  question="A 1.00-L flask is filled with 1.00 mole of H₂ and 2.00 moles of I₂. The value of the equilibrium constant for the reaction of hydrogen and iodine reacting to form hydrogen iodide is 50.5 under the given conditions. What are the equilibrium concentrations of H₂, I₂, and HI in moles/L? $\ce{H2(g) + I2(g) <=> 2HI(g)}$. Enter the equilibrium concentration of H₂."
  answer="0.07"
  accept="0.06"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$0.07\ \text{mol/L}$"
  hint="Set up an ICE table and solve the equilibrium constant expression for the change with the quadratic formula."
>}}

{{< fillin
  question="A 1.00-L flask is filled with 1.00 mole of H₂ and 2.00 moles of I₂. The value of the equilibrium constant for the reaction of hydrogen and iodine reacting to form hydrogen iodide is 50.5 under the given conditions. What are the equilibrium concentrations of H₂, I₂, and HI in moles/L? $\ce{H2(g) + I2(g) <=> 2HI(g)}$. Enter the equilibrium concentration of I₂."
  answer="1.07"
  accept="1.06"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.07\ \text{mol/L}$"
  hint="Set up an ICE table and solve the equilibrium constant expression for the change with the quadratic formula."
>}}

{{< fillin
  question="A 1.00-L flask is filled with 1.00 mole of H₂ and 2.00 moles of I₂. The value of the equilibrium constant for the reaction of hydrogen and iodine reacting to form hydrogen iodide is 50.5 under the given conditions. What are the equilibrium concentrations of H₂, I₂, and HI in moles/L? $\ce{H2(g) + I2(g) <=> 2HI(g)}$. Enter the equilibrium concentration of HI."
  answer="1.87"
  accept="1.88"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.87\ \text{mol/L}$"
  hint="Set up an ICE table and solve the equilibrium constant expression for the change with the quadratic formula."
>}}

*Source note:* the answers graded for the three items above are not the ones the source prints; the source’s values do not follow from the stem’s data.

**Example.** *Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption.* What are the concentrations at equilibrium of a 0.15 *M* solution of HCN?

$$\ce{HCN(aq) <=> H+(aq) + CN-(aq)} \qquad K_c = 4.9 \times 10^{-10}$$

**Solution.** Using “$x$” to represent the concentration of each product at equilibrium gives this ICE table.

| | $\ce{HCN(aq)}$ | $\ce{H+(aq)}$ | $\ce{CN-(aq)}$ |
|---|---|---|---|
| Initial concentration (*M*) | 0.15 | 0 | 0 |
| Change (*M*) | $-x$ | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.15 - x$ | $x$ | $x$ |

Substitute the equilibrium concentration terms into the $K_c$ expression

$$K_c = \frac{(x)(x)}{0.15 - x}$$

rearrange to the quadratic form and solve for $x$

$$\begin{aligned}
x^2 + 4.9 \times 10^{-10}x - 7.35 \times 10^{-11} &= 0 \\
x = 8.57 \times 10^{-6}\ M\ &(3\ \text{sig. figs.}) \\
= 8.6 \times 10^{-6}\ M\ &(2\ \text{sig. figs.})
\end{aligned}$$

*Source note:* the source prints the three-figure root as $8.56 \times 10^{-6}$ *M*; the quadratic gives $8.57 \times 10^{-6}$ *M*, which is printed here. The two-figure result is the source’s.

Thus $[\ce{H+}] = [\ce{CN-}] = x$ = $8.6 \times 10^{-6}$ *M* and $[\ce{HCN}] = 0.15 - x$ = 0.15 *M*.

Note in this case that the change in concentration is significantly less than the initial concentration (a consequence of the small $K$), and so the initial concentration experiences a negligible change:

$$\text{if } x \ll 0.15\ M\text{, then } (0.15 - x) \approx 0.15$$

This approximation allows for a more expedient mathematical approach to the calculation that avoids the need to solve for the roots of a quadratic equation:

$$\begin{aligned}
K_c &= \frac{(x)(x)}{0.15 - x} \approx \frac{x^2}{0.15} \\[6pt]
4.9 \times 10^{-10} &= \frac{x^2}{0.15} \\[6pt]
x^2 &= (0.15)(4.9 \times 10^{-10}) = 7.35 \times 10^{-11} \\
x &= \sqrt{7.35 \times 10^{-11}} = 8.6 \times 10^{-6}\ M
\end{aligned}$$

The value of $x$ calculated is, indeed, much less than the initial concentration

$$8.6 \times 10^{-6} \ll 0.15$$

and so the approximation was justified. If this simplified approach were to yield a value for $x$ that did *not* justify the approximation, the calculation would need to be repeated without making the approximation.

{{< fillin
  question="What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$, with $K_c$ = $1.8 \times 10^{-5}$. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="0.0021"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0021\ \text{mol/L}$"
  hint="Set up an ICE table, and test whether the change is small enough against the initial concentration to be neglected, as in the example above."
>}}

{{< fillin
  question="What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$, with $K_c$ = $1.8 \times 10^{-5}$. Enter the equilibrium concentration of NH₄⁺ in mol/L."
  answer="0.0021"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0021\ \text{mol/L}$"
  hint="Set up an ICE table, and test whether the change is small enough against the initial concentration to be neglected, as in the example above."
>}}

{{< fillin
  question="What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$, with $K_c$ = $1.8 \times 10^{-5}$. Enter the equilibrium concentration of NH₃ in mol/L."
  answer="0.25"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.25\ \text{mol/L}$"
  hint="Set up an ICE table, and test whether the change is small enough against the initial concentration to be neglected, as in the example above."
>}}

## Summary

- Calculating values for equilibrium constants and/or equilibrium concentrations is of practical benefit to many applications. A mathematical strategy that uses initial concentrations, changes in concentrations, and equilibrium concentrations (and goes by the acronym ICE) is useful for several types of equilibrium calculations.

## Practice

### Identify the changes in concentration or pressure that occur for chemical species in equilibrium systems

Use this table of changes for the next two questions.

| | $\ce{2SO3(g)}$ | $\ce{2SO2(g)}$ | $\ce{O2(g)}$ |
|---|---|---|---|
| Change | ___ | ___ | $+x$ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$. The change for O₂ is $+x$. Enter the change for SO₃ in terms of $x$."
  answer="-2x"
  answerDisplay="$-2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$. The change for O₂ is $+x$. Enter the change for SO₂ in terms of $x$."
  answer="2x"
  answerDisplay="$+2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

Use this table of changes for the next three questions.

| | $\ce{4NH3(g)}$ | $\ce{3O2(g)}$ | $\ce{2N2(g)}$ | $\ce{6H2O(g)}$ |
|---|---|---|---|---|
| Change | ___ | $+x$ | ___ | ___ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{4NH3(g) + 3O2(g) <=> 2N2(g) + 6H2O(g)}$. The change for O₂ is $+x$. Give the coefficient exactly, not as a rounded decimal. Enter the change for NH₃ in terms of $x$."
  answer="\frac{4}{3}x"
  answerDisplay="$+\frac{4}{3}x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{4NH3(g) + 3O2(g) <=> 2N2(g) + 6H2O(g)}$. The change for O₂ is $+x$. Give the coefficient exactly, not as a rounded decimal. Enter the change for N₂ in terms of $x$."
  answer="-\frac{2}{3}x"
  answerDisplay="$-\frac{2}{3}x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{4NH3(g) + 3O2(g) <=> 2N2(g) + 6H2O(g)}$. The change for O₂ is $+x$. Enter the change for H₂O in terms of $x$."
  answer="-2x"
  answerDisplay="$-2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

Use this table of changes for the next two questions.

| | $\ce{2CH4(g)}$ | $\ce{C2H2(g)}$ | $\ce{3H2(g)}$ |
|---|---|---|---|
| Change | ___ | $+x$ | ___ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{2CH4(g) <=> C2H2(g) + 3H2(g)}$. The change for C₂H₂ is $+x$. Enter the change for CH₄ in terms of $x$."
  answer="-2x"
  answerDisplay="$-2x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{2CH4(g) <=> C2H2(g) + 3H2(g)}$. The change for C₂H₂ is $+x$. Enter the change for H₂ in terms of $x$."
  answer="3x"
  answerDisplay="$+3x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

Use this table of changes for the next three questions.

| | $\ce{CH4(g)}$ | $\ce{H2O(g)}$ | $\ce{CO(g)}$ | $\ce{3H2(g)}$ |
|---|---|---|---|---|
| Change | ___ | $+x$ | ___ | ___ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$. The change for H₂O is $+x$. Enter the change for CH₄ in terms of $x$."
  answer="x"
  answerDisplay="$+x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$. The change for H₂O is $+x$. Enter the change for CO in terms of $x$."
  answer="-x"
  answerDisplay="$-x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< fillin
  question="Complete the following partial ICE table. $\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$. The change for H₂O is $+x$. Enter the change for H₂ in terms of $x$."
  answer="-3x"
  answerDisplay="$-3x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

Use this table of changes for the next question.

| | $\ce{NH4Cl(s)}$ | $\ce{NH3(g)}$ | $\ce{HCl(g)}$ |
|---|---|---|---|
| Change |  | $+x$ | ___ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$. The change for NH₃ is $+x$. Enter the change for HCl in terms of $x$."
  answer="x"
  answerDisplay="$+x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

Use this table of changes for the next question.

| | $\ce{Ni(s)}$ | $\ce{4CO(g)}$ | $\ce{Ni(CO)4(g)}$ |
|---|---|---|---|
| Change |  | $+x$ | ___ |

{{< fillin
  question="Complete the following partial ICE table. $\ce{Ni(s) + 4CO(g) <=> Ni(CO)4(g)}$. The change for CO is $+x$. Give the coefficient exactly, not as a rounded decimal. Enter the change for Ni(CO)₄ in terms of $x$."
  answer="-\frac{1}{4}x"
  answerDisplay="$-\frac{1}{4}x$"
  hint="Each species’ change is in proportion to its coefficient in the balanced equation, and reactants and products change in opposite directions."
>}}

{{< selfcheck question="Why are there no changes specified for Ni in the exercise above, $\ce{Ni(s) + 4CO(g) <=> Ni(CO)4(g)}$? What property of Ni does change?" hint="Recall how a pure solid enters an equilibrium constant expression, from the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants." >}}
Activities of pure crystalline solids equal 1 and are constant; however, the mass of Ni does change.
===CHECKS===
activities of pure crystalline solids equal 1 and are constant
the mass of Ni does change
{{< /selfcheck >}}

{{< textin
  question="Consider the equilibrium 4NO₂(*g*) + 6H₂O(*g*) ⇌ 4NH₃(*g*) + 7O₂(*g*). What is the expression for the equilibrium constant (Kc) of the reaction?"
  answer="Kc = [NH₃]⁴[O₂]⁷/([NO₂]⁴[H₂O]⁶)"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation, as the Homogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes."
>}}

{{< selfcheck question="Consider the equilibrium $\ce{4NO2(g) + 6H2O(g) <=> 4NH3(g) + 7O2(g)}$. How must the concentration of NH₃ change to reach equilibrium if the reaction quotient is less than the equilibrium constant?" hint="Ask which way the reaction must proceed for the reaction quotient to reach the equilibrium constant." >}}
[NH₃] must increase for $Q_c$ to reach $K_c$.
===CHECKS===
[NH₃] must increase
{{< /selfcheck >}}

{{< selfcheck question="Consider the equilibrium $\ce{4NO2(g) + 6H2O(g) <=> 4NH3(g) + 7O2(g)}$. If the reaction were at equilibrium, how would an increase in the volume of the reaction vessel affect the pressure of NO₂?" hint="Recall how the partial pressure of a gas depends on the volume of its container." >}}
The increase in system volume would lower the partial pressures of all reactants (including NO₂).
===CHECKS===
the increase in system volume would lower the partial pressures of all reactants
including NO₂
{{< /selfcheck >}}

{{< fillin
  question="Consider the equilibrium $\ce{4NO2(g) + 6H2O(g) <=> 4NH3(g) + 7O2(g)}$. If the change in the pressure of NO₂ is 28 torr as a mixture of the four gases reaches equilibrium, how much will the pressure of O₂ change? Enter the size of the change in torr, as a positive number."
  answer="49"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$49\ \text{torr}$"
  hint="The changes in the pressures of the gases are in the ratio of their coefficients in the balanced equation."
>}}

### Calculate equilibrium concentrations or pressures and equilibrium constants, using various algebraic approaches

#### Equilibrium constants

{{< textin
  question="A reaction is represented by this equation: A(*aq*) + 2B(*aq*) ⇌ 2C(*aq*). Write the mathematical expression for the equilibrium constant. Write it as Kc."
  answer="Kc = [C]²/([A][B]²)"
  answerForm="mass-action"
  hint="Each concentration takes the power of its coefficient in the balanced equation, as the Homogeneous Equilibria subsection of Section 13.2 Equilibrium Constants describes."
>}}

{{< selfcheck question="A reaction is represented by this equation: $\ce{A(aq) + 2B(aq) <=> 2C(aq)}$, with $K_c$ = $1 \times 10^{3}$. Using concentrations ≤1 *M*, identify two sets of concentrations that describe a mixture of A, B, and C at equilibrium." hint="Choose values for two of the concentrations, and solve the equilibrium constant expression for the third." >}}
Each set gives a concentration of A, of B, and of C, none of them greater than 1 *M*, and the three satisfy the equilibrium constant expression, $\frac{[\text{C}]^2}{[\text{A}][\text{B}]^2} = 1 \times 10^{3}$. Sample answer: [A] = 0.1 *M*, [B] = 0.1 *M*, [C] = 1 *M*; and [A] = 0.01, [B] = 0.250, [C] = 0.791.
===CHECKS===
each set gives a concentration of A, of B, and of C
none of them greater than 1 *M*
the three satisfy the equilibrium constant expression
{{< /selfcheck >}}

{{< fillin
  question="What is the value of the equilibrium constant at 500 °C for the formation of NH₃ according to the following equation? $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. An equilibrium mixture of NH₃(*g*), H₂(*g*), and N₂(*g*) at 500 °C was found to contain 1.35 *M* H₂, 1.15 *M* N₂, and $4.12 \times 10^{-1}$ *M* NH₃. Enter the value of $K_c$."
  answer="6.00\times10^{-2}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.00 \times 10^{-2}$"
  hint="Write the equilibrium constant expression from the balanced equation, and substitute the equilibrium concentrations."
>}}

{{< fillin
  question="A 0.72-mol sample of PCl₅ is put into a 1.00-L vessel and heated. At equilibrium, the vessel contains 0.40 mol of PCl₃(*g*) and 0.40 mol of Cl₂(*g*). Calculate the value of the equilibrium constant for the decomposition of PCl₅ to PCl₃ and Cl₂ at this temperature. Enter the value of $K_c$."
  answer="0.50"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.50$"
  hint="Use the reaction stoichiometry to find how much PCl₅ remains at equilibrium, then substitute the equilibrium concentrations into the equilibrium constant expression."
>}}

{{< fillin
  question="Calculate the value of the equilibrium constant $K_P$ for the reaction $\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$ from these equilibrium pressures: NO, 0.050 atm; Cl₂, 0.30 atm; NOCl, 1.2 atm."
  answer="1.9\times10^{3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.9 \times 10^{3}$"
  hint="Write the equilibrium constant expression in partial pressures from the balanced equation, and substitute the equilibrium pressures."
>}}

{{< fillin
  question="A sample of ammonium chloride was heated in a closed container. $\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$. At equilibrium, the pressure of NH₃(*g*) was found to be 1.75 atm. What is the value of the equilibrium constant $K_P$ for the decomposition at this temperature?"
  answer="3.06"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.06$"
  hint="Write the equilibrium constant expression for this heterogeneous equilibrium, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants does, and use the reaction stoichiometry to find the pressure of HCl."
>}}

#### Missing equilibrium concentrations or pressures

{{< fillin
  question="Analysis of the gases in a sealed reaction vessel containing NH₃, N₂, and H₂ at equilibrium at 400 °C established the concentration of N₂ to be 1.2 *M* and the concentration of H₂ to be 0.24 *M*. $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, with $K_c$ = 0.50 at 400 °C. Calculate the equilibrium molar concentration of NH₃. Enter the concentration in mol/L."
  answer="9.1\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.1 \times 10^{-2}\ \text{mol/L}$"
  hint="Solve the equilibrium constant expression for the one unknown concentration, as the example “Calculation of a Missing Equilibrium Concentration” does."
>}}

{{< fillin
  question="What is the pressure of BrCl in an equilibrium mixture of Cl₂, Br₂, and BrCl if the pressure of Cl₂ in the mixture is 0.115 atm and the pressure of Br₂ in the mixture is 0.450 atm? $\ce{Cl2(g) + Br2(g) <=> 2BrCl(g)}$, with $K_P$ = $4.7 \times 10^{-2}$. Enter the pressure in atmospheres."
  answer="4.9\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.9 \times 10^{-2}\ \text{atm}$"
  hint="Solve the equilibrium constant expression in partial pressures for the one unknown pressure."
>}}

{{< fillin
  question="Cobalt metal can be prepared by reducing cobalt(II) oxide with carbon monoxide. $\ce{CoO(s) + CO(g) <=> Co(s) + CO2(g)}$, with $K_c$ = $4.90 \times 10^{2}$ at 550 °C. What concentration of CO remains in an equilibrium mixture with [CO₂] = 0.100 *M*? Enter the concentration in mol/L."
  answer="2.04\times10^{-4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.04 \times 10^{-4}\ \text{mol/L}$"
  hint="Write the equilibrium constant expression for this heterogeneous equilibrium, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants does, and solve it for the one unknown concentration."
>}}

{{< fillin
  question="Sodium sulfate 10-hydrate, Na₂SO₄·10H₂O, dehydrates according to the equation $\ce{Na2SO4*10H2O(s) <=> Na2SO4(s) + 10H2O(g)}$, with $K_P$ = $4.08 \times 10^{-25}$ at 25 °C. What is the pressure of water vapor at equilibrium with a mixture of Na₂SO₄·10H₂O and Na₂SO₄? Enter the pressure in atmospheres."
  answer="3.64\times10^{-3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.64 \times 10^{-3}\ \text{atm}$"
  hint="Write the equilibrium constant expression for this heterogeneous equilibrium, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants does, and solve it for the pressure of water vapor."
>}}

#### Equilibrium concentrations from initial concentrations

{{< selfcheck question="A student solved the following problem and found the equilibrium concentrations to be [SO₂] = 0.590 *M*, [O₂] = 0.0450 *M*, and [SO₃] = 0.260 *M*. How could this student check the work without reworking the problem? The problem was: For the following reaction at 600 °C: $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, with $K_c$ = 4.32." hint="Reread the four-step approach in the Calculation of Equilibrium Concentrations from Initial Concentrations subsection." >}}
Calculate $Q$ based on the calculated concentrations and see if it is equal to $K_c$. Because $Q$ does equal 4.32, the system must be at equilibrium.
===CHECKS===
calculate Q based on the calculated concentrations
because Q does equal 4.32
the system must be at equilibrium
{{< /selfcheck >}}

{{< fillin
  question="Assume that the change in concentration of N₂O₄ is small enough to be neglected in the following problem. Calculate the equilibrium concentration of both species in 1.00 L of a solution prepared from 0.129 mol of N₂O₄ with chloroform as the solvent. $\ce{N2O4 <=> 2NO2}$, with $K_c$ = $1.07 \times 10^{-5}$ in chloroform. Enter the equilibrium concentration of NO₂ in mol/L, to three significant figures."
  answer="1.17\times10^{-3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.17 \times 10^{-3}\ \text{mol/L}$"
  hint="Set up an ICE table and make the assumption the stem states, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does."
>}}

{{< fillin
  question="Assume that the change in concentration of N₂O₄ is small enough to be neglected in the following problem. Calculate the equilibrium concentration of both species in 1.00 L of a solution prepared from 0.129 mol of N₂O₄ with chloroform as the solvent. $\ce{N2O4 <=> 2NO2}$, with $K_c$ = $1.07 \times 10^{-5}$ in chloroform. Enter the equilibrium concentration of N₂O₄ in mol/L, after subtracting the change found with that assumption."
  answer="0.128"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.128\ \text{mol/L}$"
  hint="Set up an ICE table and make the assumption the stem states, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does."
>}}

{{< selfcheck question="Assume that the change in concentration of N₂O₄ is small enough to be neglected in the following problem. The solution is 1.00 L prepared from 0.129 mol of N₂O₄ with chloroform as the solvent. $\ce{N2O4 <=> 2NO2}$, with $K_c$ = $1.07 \times 10^{-5}$ in chloroform. Confirm that the change is small enough to be neglected." hint="Compare the change with the initial concentration, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does." >}}
The assumption that $x$ is negligibly small compared to 0.129 is confirmed by comparing the initial concentration of the N₂O₄ to its concentration at equilibrium (they differ by just 1 in the least significant digit’s place).
===CHECKS===
the assumption that x is negligibly small compared to 0.129
is confirmed by comparing the initial concentration of the N₂O₄ to its concentration at equilibrium
they differ by just 1 in the least significant digit’s place
{{< /selfcheck >}}

*Source note:* the source marks both species of this exercise’s equation as gases. The stems describe a solution in chloroform, so the state labels are left out here.

{{< fillin
  question="Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. Calculate the equilibrium pressures of all species in an equilibrium mixture that results from the decomposition of H₂S with an initial pressure of 0.824 atm. $\ce{2H2S(g) <=> 2H2(g) + S2(g)}$, with $K_P$ = $2.2 \times 10^{-6}$. Enter the equilibrium pressure of H₂S in atmospheres, after subtracting the change found with that assumption."
  answer="0.810"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.810\ \text{atm}$"
  hint="Set up an ICE table in partial pressures and make the assumption the stem states, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does."
>}}

{{< fillin
  question="Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. Calculate the equilibrium pressures of all species in an equilibrium mixture that results from the decomposition of H₂S with an initial pressure of 0.824 atm. $\ce{2H2S(g) <=> 2H2(g) + S2(g)}$, with $K_P$ = $2.2 \times 10^{-6}$. Enter the equilibrium pressure of H₂ in atmospheres."
  answer="0.014"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.014\ \text{atm}$"
  hint="Set up an ICE table in partial pressures and make the assumption the stem states, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does."
>}}

{{< fillin
  question="Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. Calculate the equilibrium pressures of all species in an equilibrium mixture that results from the decomposition of H₂S with an initial pressure of 0.824 atm. $\ce{2H2S(g) <=> 2H2(g) + S2(g)}$, with $K_P$ = $2.2 \times 10^{-6}$. Enter the equilibrium pressure of S₂ in atmospheres."
  answer="0.0072"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0072\ \text{atm}$"
  hint="Set up an ICE table in partial pressures and make the assumption the stem states, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does."
>}}

{{< selfcheck question="Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. The H₂S decomposes from an initial pressure of 0.824 atm. $\ce{2H2S(g) <=> 2H2(g) + S2(g)}$, with $K_P$ = $2.2 \times 10^{-6}$. Confirm that the change is small enough to be neglected." hint="Compare the change with the initial pressure, as the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption” does." >}}
The assumption that $2x$ is negligibly small compared to 0.824 is confirmed by comparing the initial pressure of the H₂S to its pressure at equilibrium (0.824 atm versus 0.810 atm, a difference of less than 2%).
===CHECKS===
the assumption that 2x is negligibly small compared to 0.824
is confirmed by comparing the initial pressure of the H₂S to its pressure at equilibrium
0.824 atm versus 0.810 atm, a difference of less than 2%
{{< /selfcheck >}}

*Source note:* the source’s answer calls these pressures concentrations.

{{< fillin
  question="What are the concentrations of PCl₅, PCl₃, and Cl₂ in an equilibrium mixture produced by the decomposition of a sample of pure PCl₅ with [PCl₅] = 2.00 *M*? $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, with $K_c$ = 0.0211. Enter the equilibrium concentration of PCl₅ in mol/L."
  answer="1.80"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.80\ \text{mol/L}$"
  hint="Set up an ICE table and solve for the change with the quadratic formula (Appendix B), as the example “Calculation of Equilibrium Concentrations” does."
>}}

{{< fillin
  question="What are the concentrations of PCl₅, PCl₃, and Cl₂ in an equilibrium mixture produced by the decomposition of a sample of pure PCl₅ with [PCl₅] = 2.00 *M*? $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, with $K_c$ = 0.0211. Enter the equilibrium concentration of PCl₃ in mol/L."
  answer="0.195"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.195\ \text{mol/L}$"
  hint="Set up an ICE table and solve for the change with the quadratic formula (Appendix B), as the example “Calculation of Equilibrium Concentrations” does."
>}}

{{< fillin
  question="What are the concentrations of PCl₅, PCl₃, and Cl₂ in an equilibrium mixture produced by the decomposition of a sample of pure PCl₅ with [PCl₅] = 2.00 *M*? $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, with $K_c$ = 0.0211. Enter the equilibrium concentration of Cl₂ in mol/L."
  answer="0.195"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.195\ \text{mol/L}$"
  hint="Set up an ICE table and solve for the change with the quadratic formula (Appendix B), as the example “Calculation of Equilibrium Concentrations” does."
>}}

#### More missing equilibrium concentrations or pressures

{{< fillin
  question="Calculate the number of grams of HI that are at equilibrium with 1.25 mol of H₂ and 63.5 g of iodine at 448 °C. $\ce{H2 + I2 <=> 2HI}$, with $K_c$ = 50.2 at 448 °C."
  answer="507"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$507\ \text{g}$"
  hint="Convert the iodine to moles with its molar mass, write the equilibrium constant expression, and write each concentration in it as moles over the volume."
>}}

{{< fillin
  question="What is the minimum mass of CaCO₃ required to establish equilibrium at a certain temperature in a 6.50-L container if the equilibrium constant ($K_c$) is 0.50 for the decomposition reaction of CaCO₃ at that temperature? $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$. Enter the mass in grams."
  answer="330"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$330\ \text{g}$"
  hint="Write the equilibrium constant expression for this heterogeneous equilibrium, as the Heterogeneous Equilibria subsection of Section 13.2 Equilibrium Constants does, and find the amount of CO₂ the container holds at equilibrium."
>}}

{{< fillin
  question="The equilibrium constant ($K_c$) for this reaction is 5.0 at a given temperature. $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$. On analysis, an equilibrium mixture of the substances present at the given temperature was found to contain 0.20 mol of CO, 0.30 mol of water vapor, and 0.90 mol of H₂ in a liter. How many moles of CO₂ were there in the equilibrium mixture?"
  answer="0.33"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.33\ \text{mol}$"
  hint="Solve the equilibrium constant expression for the one unknown concentration; the mixture is in one liter."
>}}

{{< fillin
  question="The equilibrium constant ($K_c$) for this reaction is 5.0 at a given temperature. $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$. Maintaining the same temperature, additional H₂ was added to the system, and some water vapor was removed by drying. A new equilibrium mixture was thereby established containing 0.40 mol of CO, 0.30 mol of water vapor, and 1.2 mol of H₂ in a liter. How many moles of CO₂ were in the new equilibrium mixture? Enter the amount of CO₂."
  answer="0.50"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.50\ \text{mol}$"
  hint="Solve the equilibrium constant expression for the one unknown concentration, and ask which way adding H₂ shifts the equilibrium."
>}}

{{< selfcheck question="The equilibrium constant ($K_c$) for this reaction is 5.0 at a given temperature. $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$. Maintaining the same temperature, additional H₂ was added to the system, and some water vapor was removed by drying. A new equilibrium mixture was thereby established containing 0.40 mol of CO, 0.30 mol of water vapor, and 1.2 mol of H₂ in a liter. How many moles of CO₂ were in the new equilibrium mixture? Compare this with the quantity in the first of the two previous items, and discuss whether the second value is reasonable. Explain how it is possible for the water vapor concentration to be the same in the two equilibrium solutions even though some vapor was removed before the second equilibrium was established." hint="Solve the equilibrium constant expression for the one unknown concentration, and ask which way adding H₂ shifts the equilibrium." >}}
[CO₂] = 0.50 *M*. Added H₂ forms some water as a result of a shift to the left after H₂ is added. The 0.50 mol of CO₂ is more than the 0.33 mol of CO₂ in the first equilibrium mixture. The value satisfies the equilibrium constant, but it does not follow from the changes described: a shift to the left uses up CO₂, and the total amount of CO and CO₂ (0.53 mol before, 0.90 mol after) cannot grow when only H₂ and water are added or removed.
===CHECKS===
added H₂ forms some water
the 0.50 mol of CO₂ is more than the 0.33 mol of CO₂ in the first equilibrium mixture
the value satisfies the equilibrium constant
it does not follow from the changes described
a shift to the left uses up CO₂
the total amount of CO and CO₂ (0.53 mol before, 0.90 mol after) cannot grow when only H₂ and water are added or removed
{{< /selfcheck >}}

*Source note:* sentences are added to the source’s answer to this part. The answer graded for the amount of CO₂ follows the stem as printed.

#### More calculations from initial concentrations

{{< fillin
  question="Liquid N₂O₃ is dark blue at low temperatures, but the color fades and becomes greenish at higher temperatures as the compound decomposes to NO and NO₂. At 25 °C, a value of $K_P$ = 1.91 has been established for this decomposition. If 0.236 moles of N₂O₃ are placed in a 1.52-L vessel at 25 °C, calculate the equilibrium partial pressures of N₂O₃(*g*), NO₂(*g*), and NO(*g*). (Take 25 °C as 298.15 K. The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the equilibrium partial pressure of N₂O₃ in atmospheres."
  answer="1.90"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.90\ \text{atm}$"
  hint="Find the initial pressure of N₂O₃ with the ideal gas law, then set up an ICE table in partial pressures and solve for the change with the quadratic formula."
>}}

{{< fillin
  question="Liquid N₂O₃ is dark blue at low temperatures, but the color fades and becomes greenish at higher temperatures as the compound decomposes to NO and NO₂. At 25 °C, a value of $K_P$ = 1.91 has been established for this decomposition. If 0.236 moles of N₂O₃ are placed in a 1.52-L vessel at 25 °C, calculate the equilibrium partial pressures of N₂O₃(*g*), NO₂(*g*), and NO(*g*). (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the equilibrium partial pressure of NO₂ in atmospheres."
  answer="1.90"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.90\ \text{atm}$"
  hint="Find the initial pressure of N₂O₃ with the ideal gas law, then set up an ICE table in partial pressures and solve for the change with the quadratic formula."
>}}

{{< fillin
  question="Liquid N₂O₃ is dark blue at low temperatures, but the color fades and becomes greenish at higher temperatures as the compound decomposes to NO and NO₂. At 25 °C, a value of $K_P$ = 1.91 has been established for this decomposition. If 0.236 moles of N₂O₃ are placed in a 1.52-L vessel at 25 °C, calculate the equilibrium partial pressures of N₂O₃(*g*), NO₂(*g*), and NO(*g*). (The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the equilibrium partial pressure of NO in atmospheres."
  answer="1.90"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.90\ \text{atm}$"
  hint="Find the initial pressure of N₂O₃ with the ideal gas law, then set up an ICE table in partial pressures and solve for the change with the quadratic formula."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 13.4: Equilibrium Calculations](https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the four ICE tables, which the source prints as images, transcribed as Markdown tables with one column per species, and the images dropped; the reference to “earlier in this chapter” followed by the section meant, Section 13.2 Equilibrium Constants, linked to its page; the reference to the numbered example replaced by its title and Section 13.2 Equilibrium Constants, linked to its page, each reference to another section of this book linked to that section’s page, and the words “the chapter on kinetics” followed by Section 12.1 Chemical Reaction Rates, linked to its page; the reference to Appendix B linked to its page in this book; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the steps of each calculation aligned, the comma after the reaction of the example “Calculation of a Missing Equilibrium Concentration” set outside the math, and the constant the source writes with a capital C in the first expression of the example “Calculation of an Equilibrium Constant” written $K_c$, as the source writes it elsewhere; the words “solicit”, “concentrations terms”, and “equilibrium constants” (for the one constant of the example “Calculation of an Equilibrium Constant”) corrected to “elicit”, “concentration terms”, and “equilibrium constant”, and a comma added after “Because only the reactant is present initially”; in the example “Calculation of an Equilibrium Constant”, the species whose equilibrium concentration is given, which the source calls the product, named as a reactant, with a Source note; the steps of the example “Calculation of Equilibrium Concentrations” numbered; in that example, the square root and the root of the quadratic printed with their carried digits, and the equilibrium concentration of PCl₅, which the source works from a rounded root, corrected in the result and in the check, with Source notes; in the example “Calculation of Equilibrium Concentrations Using an Algebra-Simplifying Assumption”, the three-figure root, which the source misrounds, corrected, and the product under the approximation printed with its carried digits, with a Source note; the worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text: the relative-changes Check Your Learning, its lead-in restated in the singular for one reaction, as a table of each reaction’s changes followed by 3 fill-ins, each with a sentence added giving the change the source prints and the sentence “Enter the change for … in terms of $x$.”, and a self-check for the reaction with no change given, whose model answer opens with added sentences saying what a right row gives, then the label “Sample answer:” and the source’s answer; the equilibrium-constant Check Your Learning as a fill-in, with the sentence “Enter the value of $K_c$.” added; the missing-concentration Check Your Learning as a fill-in; the two Check Your Learning of the example “Calculation of Equilibrium Concentrations” as 4 and 3 fill-ins, and that of the algebra-simplifying example as 3 fill-ins, each with a sentence added naming the concentration it asks; the three keys of the hydrogen–iodine Check Your Learning, which the source works from a rounded root, corrected, with a Source note; the end-of-section exercises adapted into the interactive Practice block, with the 20 exercises the source keys carried as 46 items: 36 fill-ins — the twelve changes of the partial-ICE-table exercise, each part shown as a table of its changes, its lead-in restated in the singular, each with a sentence added giving the change the source prints and the sentence “Enter the change for … in terms of $x$.”, the change of oxygen pressure of the ammonia–nitrogen dioxide exercise, the four constants calculated from equilibrium amounts and pressures, the four missing concentrations and pressures, the eight concentrations and pressures of the two exercises that assume a negligible change and of the phosphorus pentachloride exercise, the two masses, the two amounts of CO₂, and the three pressures of the N₂O₃ exercise, each fill-in whose part asks several quantities with a sentence added naming the one it asks; 2 expression text-recall items, for the general reaction, its stem without the value of the constant, which the expression does not need, and with the sentence “Write it as Kc.” added, and for the ammonia–nitrogen dioxide reaction, in both the constant written as Kc without a subscript; and 8 self-checks carrying the source solutions to the nickel exercise, to two parts of the ammonia–nitrogen dioxide exercise, to the second part of the general-reaction exercise, whose model answer opens with an added sentence saying what each right set gives, then the label “Sample answer:” and the source’s two sets, to the exercise on checking a student’s work, to the two confirmations of a negligible change, and to the second part of the CO₂ exercise as model answers, with rubric checkpoints copied from them, capitals and periods added; in the N₂O₄ exercise, the state labels of the equation, which mark dissolved species as gases, left out, with a Source note; a sentence saying which questions it serves set above each table of changes; the word “with” added before a constant that follows its reaction in a stem; the stems of the two confirmations of a negligible change given the data of the part before them; the reference in the nickel exercise to the part of the earlier exercise replaced by “the exercise above” and that part’s reaction; in the CO₂ exercise, the second part asked as a fill-in for the amount, its stem ending at the part’s first question, and a self-check after it with the part whole, the reference to the earlier part named by its position, and its model answer completed with sentences comparing the two amounts and saying whether the second follows from the changes described, which the source’s answer leaves out, with a Source note; the amounts this exercise gives for its two equilibrium mixtures do not agree with each other, and its stems are kept as printed; a parenthesis naming Appendix D, linked to its page, added for the gas constant to the stems of the N₂O₃ exercise, the source linking nothing there, and in the stem of the N₂O₃ pressure, whose key moves in its last figure between 298 K and 298.15 K, the sentence “Take 25 °C as 298.15 K.” added before it in the same parenthesis; in the sodium sulfate exercise, the formula the source prints as “NaSO₄” printed as Na₂SO₄, and the dash in “10-hydrate” printed as a hyphen; a closing period added to the stem of the exercise on checking a student’s work; in the model answer of the confirmation for H₂S, the pressures the source calls concentrations called pressures, with a Source note; a Source note added after the statement of the example “Calculation of a Missing Equilibrium Concentration” saying that air at 1 atm and 2000 °C would hold its nitrogen and oxygen at lower concentrations than the example gives, the example kept; a sentence added after each stem that leaves it open, saying which quantity to enter and, where the stem names none, in what unit, for three changes with the sentence “Give the coefficient exactly, not as a rounded decimal.”, for the change of oxygen pressure that its size is asked, and for the NO₂ concentration its number of significant figures; the stem of the missing-concentration Check Your Learning prints the constant that the first equilibrium-constant exercise of the Practice asks for, and the stem of the first Check Your Learning of the example “Calculation of Equilibrium Concentrations” prints the constant that the equilibrium-constant Check Your Learning asks for, and both remain as the source prints them; and the 20 exercises the source prints no answer for are omitted.</small>
