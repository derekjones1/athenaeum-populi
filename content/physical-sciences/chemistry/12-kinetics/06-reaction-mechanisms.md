---
title: Reaction Mechanisms
description: >-
  Reaction mechanisms and elementary reactions, molecularity, the
  rate-determining step, and the rate law a mechanism predicts — adapted from
  OpenStax Chemistry 2e, Section 12.6.
source_section: "12.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Distinguish net reactions from elementary reactions (steps)
- Identify the molecularity of elementary reactions
- Write a balanced chemical equation for a process given its reaction mechanism
- Derive the rate law consistent with a given reaction mechanism
{{< /callout >}}

Chemical reactions very often occur in a step-wise fashion, involving two or more distinct reactions taking place in sequence. A balanced equation indicates what is reacting and what is produced, but it reveals no details about how the reaction actually takes place. The **reaction mechanism** (or reaction path) provides details regarding the precise, step-by-step process by which a reaction occurs.

The decomposition of ozone, for example, appears to follow a mechanism with two steps:

$$
\begin{aligned}
&\ce{O3(g) -> O2(g) + O} \\
&\ce{O + O3(g) -> 2O2(g)}
\end{aligned}
$$

Each of the steps in a reaction mechanism is an **elementary reaction**. These elementary reactions occur precisely as represented in the step equations, and they must sum to yield the balanced chemical equation representing the overall reaction:

$$\ce{2O3(g) -> 3O2(g)}$$

Notice that the oxygen atom produced in the first step of this mechanism is consumed in the second step and therefore does not appear as a product in the overall reaction. Species that are produced in one step and consumed in a subsequent step are called **intermediates**.

While the overall reaction equation for the decomposition of ozone indicates that two molecules of ozone react to give three molecules of oxygen, the mechanism of the reaction *does not involve the direct collision and reaction of two ozone molecules*. Instead, one O₃ decomposes to yield O₂ and an oxygen atom, and a second O₃ molecule subsequently reacts with the oxygen atom to yield two additional O₂ molecules.

Unlike balanced equations representing an overall reaction, the equations for elementary reactions are explicit representations of the chemical change taking place. The reactant(s) in an elementary reaction’s equation undergo only the bond-breaking and/or making events depicted to yield the product(s). For this reason, *the rate law for an elementary reaction may be derived directly from the balanced chemical equation describing the reaction*. This is not the case for typical chemical reactions, for which rate laws may be reliably determined only via experimentation.

## Unimolecular Elementary Reactions

The **molecularity** of an elementary reaction is the number of reactant entities (atoms, molecules, or ions). For example, a **unimolecular reaction** involves the reaction of a *single* reactant entity to produce one or more molecules of product:

$$A \longrightarrow \text{products}$$

The rate law for a unimolecular reaction is first order:

$$\text{rate} = k[A]$$

A unimolecular reaction may be one of several elementary reactions in a complex mechanism. For example, the reaction:

$$\ce{O3 -> O2 + O}$$

illustrates a unimolecular elementary reaction that occurs as one part of a two-step reaction mechanism as described above. However, some unimolecular reactions may be the only step of a single-step reaction mechanism. (In other words, an “overall” reaction may also be an elementary reaction in some cases.) For example, the gas-phase decomposition of cyclobutane, C₄H₈, to ethylene, C₂H₄, is represented by the following chemical equation:

{{< mediafigure src="chemistry/CNX_Chem_12_06_CyclobD_img" kind="diagram" eager="true" alt="Structural formulas. At the left, cyclobutane: four C atoms joined by single bonds in a square, each C atom single-bonded to two H atoms that point outward, one up or down and one to the side. An arrow points right to two identical ethylene molecules with a plus sign between them. In each, two C atoms, one above the other, are joined by a double bond; the upper C atom is bonded to two H atoms angled up to the left and right, and the lower C atom to two H atoms angled down to the left and right." >}}
{{< /mediafigure >}}

This equation represents the overall reaction observed, and it might also represent a legitimate unimolecular elementary reaction. The rate law predicted from this equation, assuming it is an elementary reaction, turns out to be the same as the rate law derived experimentally for the overall reaction, namely, one showing first-order behavior:

$$\text{rate} = -\frac{\Delta[\ce{C4H8}]}{\Delta t} = k[\ce{C4H8}]$$

This agreement between observed and predicted rate laws is interpreted to mean that the proposed unimolecular, single-step process is a reasonable mechanism for the cyclobutane reaction.

*Source note:* the source prints “the butadiene reaction” here; the reaction is the decomposition of cyclobutane to ethylene shown above, and no butadiene takes part in it.

## Bimolecular Elementary Reactions

A **bimolecular reaction** involves two reactant entities, for example:

$$
\begin{gathered}
A + B \longrightarrow \text{products} \\
\text{and} \\
2A \longrightarrow \text{products}
\end{gathered}
$$

For the first type, in which the two reactant molecules are different, the rate law is first-order in *A* and first order in *B* (second-order overall):

$$\text{rate} = k[A][B]$$

For the second type, in which two identical molecules collide and react, the rate law is second order in *A*:

$$\text{rate} = k[A][A] = k[A]^2$$

Some chemical reactions occur by mechanisms that consist of a single bimolecular elementary reaction. One example is the reaction of nitrogen dioxide with carbon monoxide:

$$\ce{NO2(g) + CO(g) -> NO(g) + CO2(g)}$$

(see the figure below)

{{< mediafigure src="chemistry/CNX_Chem_12_06_BimoElRe" kind="diagram" alt="Space-filling models, each sphere lettered with its element, in three stages joined by two arrows. First, nitrogen dioxide, two red O spheres side by side above a blue N sphere, plus carbon monoxide, a dark gray C sphere joined to a red O sphere. Second, the transition state, labeled below: one O sphere of the nitrogen dioxide now touches the C sphere, giving a row O, O, C, O with the N sphere below the first two. Third, nitrogen monoxide, a red O sphere above and left of a blue N sphere, plus carbon dioxide, a gray C sphere between two red O spheres." >}}
The probable mechanism for the reaction between NO₂ and CO to yield NO and CO₂.
{{< /mediafigure >}}

Bimolecular elementary reactions may also be involved as steps in a multistep reaction mechanism. The reaction of atomic oxygen with ozone is the second step of the two-step ozone decomposition mechanism discussed earlier in this section:

$$\ce{O(g) + O3(g) -> 2O2(g)}$$

## Termolecular Elementary Reactions

An elementary **termolecular reaction** involves the simultaneous collision of three atoms, molecules, or ions. Termolecular elementary reactions are uncommon because the probability of three particles colliding simultaneously is less than one one-thousandth of the probability of two particles colliding. There are, however, a few established termolecular elementary reactions. The reaction of nitric oxide with oxygen appears to involve termolecular steps:

$$
\begin{aligned}
&\ce{2NO + O2 -> 2NO2} \\
&\text{rate} = k[\ce{NO}]^2[\ce{O2}]
\end{aligned}
$$

Likewise, the reaction of nitric oxide with chlorine appears to involve termolecular steps:

$$
\begin{aligned}
&\ce{2NO + Cl2 -> 2NOCl} \\
&\text{rate} = k[\ce{NO}]^2[\ce{Cl2}]
\end{aligned}
$$

## Relating Reaction Mechanisms to Rate Laws

It’s often the case that one step in a multistep reaction mechanism is significantly slower than the others. Because a reaction cannot proceed faster than its slowest step, this step will limit the rate at which the overall reaction occurs. The slowest step is therefore called the **rate-limiting step** (or rate-determining step) of the reaction (shown in the photograph below).

{{< mediafigure src="chemistry/CNX_Chem_12_06_Cattle" kind="photo" alt="A livestock yard. In the foreground, reddish-brown cattle walk on dusty ground through a narrow opening between a weathered wooden fence and a green metal gate. At the left, a person in a dark blue T-shirt stands behind the wooden fence and holds up a long pole, white with a red end, over a pen where more cattle, brown, black, and white-faced, are gathered. The wall of a red building, stacked hay bales, and two parked vehicles, a light blue pickup and a darker one, are in the background." >}}
A cattle chute is a nonchemical example of a rate-determining step. Cattle can only be moved from one holding pen to another as quickly as one animal can make its way through the chute. (credit: Loren Kerns)
{{< /mediafigure >}}

As described earlier, rate laws may be derived directly from the chemical equations for elementary reactions. This is not the case, however, for ordinary chemical reactions. The balanced equations most often encountered represent the overall change for some chemical system, and very often this is the result of some multistep reaction mechanisms. In every case, the rate law must be determined from experimental data and the reaction mechanism subsequently deduced from the rate law (and sometimes from other data). The reaction of NO₂ and CO provides an illustrative example:

$$\ce{NO2(g) + CO(g) -> CO2(g) + NO(g)}$$

For temperatures above 225 °C, the rate law has been found to be:

$$\text{rate} = k[\ce{NO2}][\ce{CO}]$$

The reaction is first order with respect to NO₂ and first-order with respect to CO. This is consistent with a single-step bimolecular mechanism and it is *possible* that this is the mechanism for this reaction at high temperatures.

At temperatures below 225 °C, the reaction is described by a rate law that is second order with respect to NO₂:

$$\text{rate} = k[\ce{NO2}]^2$$

This rate law is not consistent with the single-step mechanism, but is consistent with the following two-step mechanism:

$$
\begin{aligned}
&\ce{NO2(g) + NO2(g) -> NO3(g) + NO(g)} \quad (\text{slow}) \\
&\ce{NO3(g) + CO(g) -> NO2(g) + CO2(g)} \quad (\text{fast})
\end{aligned}
$$

The rate-determining (slower) step gives a rate law showing second-order dependence on the NO₂ concentration, and the sum of the two equations gives the net overall reaction.

In general, when the rate-determining (slower) step is the first step in a mechanism, the rate law for the overall reaction is the same as the rate law for this step. However, when the rate-determining step is preceded by a step involving a rapidly reversible reaction the rate law for the overall reaction may be more difficult to derive.

As discussed in several chapters of this text, a reversible reaction is at *equilibrium* when the rates of the forward and reverse processes are equal. Consider the reversible elementary reaction in which NO dimerizes to yield an intermediate species N₂O₂. When this reaction is at equilibrium:

$$
\begin{aligned}
&\ce{NO + NO <=> N2O2} \\
&\text{rate}_\text{forward} = \text{rate}_\text{reverse} \\
&k_1[\ce{NO}]^2 = k_{-1}[\ce{N2O2}]
\end{aligned}
$$

This expression may be rearranged to express the concentration of the intermediate in terms of the reactant NO:

$$\left(\frac{k_1[\ce{NO}]^2}{k_{-1}}\right) = [\ce{N2O2}]$$

Since intermediate species concentrations are not used in formulating rate laws for overall reactions, this approach is sometimes necessary, as illustrated in the following example exercise.

**Example.** *Deriving a Rate Law from a Reaction Mechanism.* The two-step mechanism below has been proposed for a reaction between nitrogen monoxide and molecular chlorine:

$$
\begin{aligned}
&\text{Step 1: } \ce{NO(g) + Cl2(g) <=> NOCl2(g)} &&\text{fast} \\
&\text{Step 2: } \ce{NOCl2(g) + NO(g) -> 2NOCl(g)} &&\text{slow}
\end{aligned}
$$

Use this mechanism to derive the equation and predicted rate law for the overall reaction.

**Solution.** The equation for the overall reaction is obtained by adding the two elementary reactions:

$$\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$$

To derive a rate law from this mechanism, first write rate laws for each of the two steps.

$$
\begin{aligned}
\text{rate}_1 &= k_1[\ce{NO}][\ce{Cl2}] \quad \text{for the forward reaction of step 1} \\
\text{rate}_{-1} &= k_{-1}[\ce{NOCl2}] \quad \text{for the reverse reaction of step 1} \\
\text{rate}_2 &= k_2[\ce{NOCl2}][\ce{NO}] \quad \text{for step 2}
\end{aligned}
$$

Step 2 is the rate-determining step, and so the rate law for the overall reaction should be the same as for this step. However, the step 2 rate law, as written, contains an intermediate species concentration, [NOCl₂]. To remedy this, use the first step’s rate laws to derive an expression for the intermediate concentration in terms of the reactant concentrations.

Assuming step 1 is at equilibrium:

$$
\begin{aligned}
\text{rate}_1 &= \text{rate}_{-1} \\
k_1[\ce{NO}][\ce{Cl2}] &= k_{-1}[\ce{NOCl2}] \\
[\ce{NOCl2}] &= \left(\frac{k_1}{k_{-1}}\right)[\ce{NO}][\ce{Cl2}]
\end{aligned}
$$

Substituting this expression into the rate law for step 2 yields:

$$\text{rate}_2 = \text{rate}_\text{overall} = \left(\frac{k_2k_1}{k_{-1}}\right)[\ce{NO}]^2[\ce{Cl2}]$$

{{< selfcheck question="The first step of a proposed multistep mechanism is: $\ce{F2(g) <=> 2F(g)}$ (fast). Derive the equation relating atomic fluorine concentration to molecular fluorine concentration." hint="Assume the fast step is at equilibrium, as the example assumes for its first step, and set the rates of its forward and reverse reactions equal." >}}
The equation relating atomic fluorine concentration to molecular fluorine concentration sets [F] equal to the square root of k₁[F₂]/k₋₁:

$$
[\ce{F}] = \left(\frac{k_1[\ce{F2}]}{k_{-1}}\right)^{1/2}
$$
===CHECKS===
the equation relating atomic fluorine concentration to molecular fluorine concentration
sets [F] equal to the square root of k₁[F₂]/k₋₁
{{< /selfcheck >}}

## Summary

- The sequence of individual steps, or elementary reactions, by which reactants are converted into products during the course of a reaction is called the reaction mechanism. The molecularity of an elementary reaction is the number of reactant entities involved, typically one (unimolecular), two (bimolecular), or, less commonly, three (termolecular). The overall rate of a reaction is determined by the rate of the slowest step in its mechanism, called the rate-determining step. Unimolecular elementary reactions have first-order rate laws, while bimolecular elementary reactions have second-order rate laws. By comparing the rate laws derived from a reaction mechanism to that determined experimentally, the mechanism may be deemed either incorrect or plausible.

## Key terms

- **bimolecular reaction** — elementary reaction involving two reactant entities.
- **elementary reaction** — reaction that takes place in a single step, precisely as depicted in its chemical equation.
- **intermediate** — entities produced in one step of a reaction mechanism and consumed in a subsequent step.
- **molecularity** — number of reactant entities involved in an elementary reaction.
- **rate-determining step** — (also, rate-limiting step) slowest elementary reaction in a reaction mechanism; determines the rate of the overall reaction.
- **reaction mechanism** — stepwise sequence of elementary reactions by which a chemical change takes place.
- **termolecular reaction** — elementary reaction involving three reactant entities.
- **unimolecular reaction** — elementary reaction involving a single reactant entity.

## Practice

### Distinguish net reactions from elementary reactions (steps)

{{< multiplechoice
  question="In general, can we predict the effect of doubling the concentration of A on the rate of the overall reaction $\ce{A + B -> C}$? Can we predict the effect if the reaction is known to be an elementary reaction? Can the effect be predicted in general, for the overall reaction?"
  answer="no"
  hint="Ask what the rate law of each kind of reaction can be written from: its equation, or experiment."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="In general, can we predict the effect of doubling the concentration of A on the rate of the overall reaction $\ce{A + B -> C}$? Can we predict the effect if the reaction is known to be an elementary reaction? Can the effect be predicted if the reaction is known to be an elementary reaction?"
  answer="yes"
  hint="Ask what the rate law of each kind of reaction can be written from: its equation, or experiment."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="In general, can we predict the effect of doubling the concentration of A on the rate of the overall reaction $\ce{A + B -> C}$? Can we predict the effect if the reaction is known to be an elementary reaction?" hint="Ask what the rate law of each kind of reaction can be written from: its equation, or experiment." >}}
No. In general, for the overall reaction, we cannot predict the effect of changing the concentration without knowing the rate law. Yes. If the reaction is an elementary reaction, then doubling the concentration of A doubles the rate.
===CHECKS===
we cannot predict the effect of changing the concentration without knowing the rate law
if the reaction is an elementary reaction, then doubling the concentration of A doubles the rate
{{< /selfcheck >}}

### Identify the molecularity of elementary reactions

{{< textin
  question="What is the rate law for the elementary termolecular reaction A + 2B ⟶ products?"
  answer="rate = k[A][B]²"
  answerForm="rate-law"
  hint="Write the rate law of an elementary reaction directly from its equation, as the subsection on termolecular reactions does."
>}}

{{< textin
  question="What is the rate law for the elementary termolecular reaction 3A ⟶ products?"
  answer="rate = k[A]³"
  answerForm="rate-law"
  hint="Write the rate law of an elementary reaction directly from its equation, as the subsection on termolecular reactions does."
>}}

### Write a balanced chemical equation for a process given its reaction mechanism

| Experiment | Initial Concentration [NO] (mol/L) | Initial Concentration, [H₂] (mol/L) | Initial Rate of Formation of N₂ (mol/L/min) |
|---|---|---|---|
| 1 | 0.0060 | 0.0010 | $1.8 \times 10^{-4}$ |
| 2 | 0.0060 | 0.0020 | $3.6 \times 10^{-4}$ |
| 3 | 0.0010 | 0.0060 | $0.30 \times 10^{-4}$ |
| 4 | 0.0020 | 0.0060 | $1.2 \times 10^{-4}$ |

{{< fillin
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Determine the order for each of the reactants, NO and H₂, from the data given and show your reasoning. Enter the order with respect to NO."
  answer="2"
  answerForm="whole-number"
  hint="Compare two experiments of the table in which only one concentration changes, as the method of initial rates does."
>}}

{{< fillin
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Determine the order for each of the reactants, NO and H₂, from the data given and show your reasoning. Enter the order with respect to H₂."
  answer="1"
  answerForm="whole-number"
  hint="Compare two experiments of the table in which only one concentration changes, as the method of initial rates does."
>}}

{{< textin
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. 2NO(g) + 2H₂(g) ⟶ N₂(g) + 2H₂O(g). Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Write the overall rate law for the reaction."
  answer="rate = k[NO]²[H₂]"
  answerForm="rate-law"
  hint="Compare two experiments of the table in which only one concentration changes, as the method of initial rates does."
>}}

{{< multiplechoice
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Calculate the value of the rate constant, $k$, for the reaction. Include units. What is the unit of the rate constant?"
  answer="L²/mol²/min"
  hint="Find the overall order of the rate law, then use the table of rate constant units for common reaction orders in Section 12.3 Rate Laws, with the time in minutes."
>}}
mol/L/min
$\text{min}^{-1}$
L/mol/min
L²/mol²/min
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints for the unit of the rate constant; the source’s unit does not follow from the stem’s data.

{{< fillin
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Calculate the value of the rate constant, $k$, for the reaction. Include units. Enter the value of the rate constant for concentrations in mol/L and time in minutes."
  answer="5.0\times10^{3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.0 \times 10^{3}\ \text{L}^2\text{/mol}^2\text{/min}$"
  hint="Solve the rate law you found for k with the data of any one experiment of the table; any one experiment gives the constant."
>}}

{{< fillin
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: For experiment 2, calculate the concentration of NO remaining when exactly one-half of the original amount of H₂ had been consumed. Enter the concentration in mol/L."
  answer="0.0050"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0050\ \text{mol/L}$"
  hint="Use the coefficients of the balanced equation to relate the amount of NO consumed to the amount of H₂ consumed."
>}}

{{< multiplechoice
  question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: The following sequence of elementary steps is a proposed mechanism for the reaction. Step 1: $\ce{NO + NO <=> N2O2}$. Step 2: $\ce{N2O2 + H2 <=> H2O + N2O}$. Step 3: $\ce{N2O + H2 <=> N2 + H2O}$. Based on the data presented, which of these is the rate determining step? Show that the mechanism is consistent with the observed rate law for the reaction and the overall stoichiometry of the reaction. Which step is the rate-determining step?"
  answer="Step 2"
  hint="Write the rate law each step would give as an elementary reaction, with the steps before it, and compare it with the rate law the data give; then add the steps."
>}}
Step 1
Step 2
Step 3
{{< /multiplechoice >}}

{{< selfcheck question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: Determine the order for each of the reactants, NO and H₂, from the data given and show your reasoning." hint="Compare two experiments of the table in which only one concentration changes, as the method of initial rates does." >}}
Doubling [H₂] doubles the rate. [H₂] must enter the rate law to the first power. Doubling [NO] increases the rate by a factor of 4. [NO] must enter the rate law to the second power.
===CHECKS===
doubling [H₂] doubles the rate
[H₂] must enter the rate law to the first power
doubling [NO] increases the rate by a factor of 4
[NO] must enter the rate law to the second power
{{< /selfcheck >}}

{{< selfcheck question="Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, in the table above. Consider the following question: The following sequence of elementary steps is a proposed mechanism for the reaction. Step 1: $\ce{NO + NO <=> N2O2}$. Step 2: $\ce{N2O2 + H2 <=> H2O + N2O}$. Step 3: $\ce{N2O + H2 <=> N2 + H2O}$. Based on the data presented, which of these is the rate determining step? Show that the mechanism is consistent with the observed rate law for the reaction and the overall stoichiometry of the reaction." hint="Write the rate law each step would give as an elementary reaction, with the steps before it, and compare it with the rate law the data give; then add the steps." >}}
Step 2 is the rate-determining step. If step 1 gives N₂O₂ in adequate amount, steps 1 and 2 combine to give $\ce{2NO + H2 -> H2O + N2O}$. This reaction corresponds to the observed rate law. Combine steps 1 and 2 with step 3, which occurs by supposition in a rapid fashion, to give the appropriate stoichiometry.
===CHECKS===
step 2 is the rate-determining step
if step 1 gives N₂O₂ in adequate amount
this reaction corresponds to the observed rate law
combine steps 1 and 2 with step 3
to give the appropriate stoichiometry
{{< /selfcheck >}}

*Source note:* the source’s answer to this part names the steps with Roman numerals; here they are written with the numbers the question gives them.

### Derive the rate law consistent with a given reaction mechanism

{{< textin
  question="Write the rate law for the following elementary reaction: O₃ ⟶ O₂ + O (in sunlight)."
  answer="rate = k[O₃]"
  answerForm="rate-law"
  hint="Write the rate law of each elementary reaction directly from its equation, as the subsections on unimolecular and bimolecular reactions do."
>}}

{{< textin
  question="Write the rate law for the following elementary reaction: O₃ + Cl ⟶ O₂ + ClO."
  answer="rate = k[O₃][Cl]"
  answerForm="rate-law"
  hint="Write the rate law of each elementary reaction directly from its equation, as the subsections on unimolecular and bimolecular reactions do."
>}}

{{< textin
  question="Write the rate law for the following elementary reaction: ClO + O ⟶ Cl + O₂."
  answer="rate = k[ClO][O]"
  answerForm="rate-law"
  hint="Write the rate law of each elementary reaction directly from its equation, as the subsections on unimolecular and bimolecular reactions do."
>}}

{{< textin
  question="Write the rate law for the following elementary reaction: O₃ + NO ⟶ NO₂ + O₂."
  answer="rate = k[O₃][NO]"
  answerForm="rate-law"
  hint="Write the rate law of each elementary reaction directly from its equation, as the subsections on unimolecular and bimolecular reactions do."
>}}

{{< textin
  question="Write the rate law for the following elementary reaction: NO₂ + O ⟶ NO + O₂."
  answer="rate = k[NO₂][O]"
  answerForm="rate-law"
  hint="Write the rate law of each elementary reaction directly from its equation, as the subsections on unimolecular and bimolecular reactions do."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 12.6: Reaction Mechanisms](https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the two figures and the structural-formula image re-encoded as WebP, the image of the cyclobutane reaction and the figure of the nitrogen dioxide and carbon monoxide reaction marked as diagrams, and every alt text written from the image (the source alt of the nitrogen dioxide and carbon monoxide figure describes another picture, two hydrogen iodide molecules decomposing to hydrogen and iodine, and the source alt of the cyclobutane image names the two products ethane, where the drawing shows ethylene); the references to the numbered figure and photograph replaced by “(see the figure below)” and “(shown in the photograph below)”; the source’s equations typeset as KaTeX math and its reactions as chemical equations; “a single reactant entities” printed as “a single reactant entity”, “rates laws” in the worked example printed as “rate laws”, and the Summary’s “the slowest in its mechanism” printed as “the slowest step in its mechanism”; “the butadiene reaction” after the cyclobutane rate law printed as “the cyclobutane reaction”, since the reaction shown is the decomposition of cyclobutane, with a Source note; the worked example set as prose, followed by its Check Your Learning as a self-check whose model answer names the equation in the question’s own words and states it in words before the source’s equation, with rubric checkpoints copied from it, its stem printing the source’s “fast” in parentheses after the reaction; the end-of-section exercises adapted into the interactive Practice block, with the 4 exercises the source keys carried as 19 items: 4 fill-ins — the orders with respect to NO and H₂, the rate constant, and the concentration of NO remaining in the Advanced Placement exercise, each with a sentence added naming what it asks; 4 multiple-choice items — two yes-or-no items for the two questions of the doubling exercise, each with its question restated after the stem, a choice of the unit of the rate constant whose options are the four units of the table of rate constant units for common reaction orders in Section 12.3 Rate Laws with the time in minutes, with the question “What is the unit of the rate constant?” added, and a choice of the rate-determining step among the three steps the stem prints, with the question “Which step is the rate-determining step?” added; 8 rate-law text-recall items, one for each reaction of the termolecular exercise, one for each of the five elementary reactions of the ozone exercise, and one for the overall rate law of the Advanced Placement exercise; and 3 self-checks carrying the source solutions to the doubling exercise and to the order and mechanism parts of the Advanced Placement exercise as model answers, with rubric checkpoints copied from them; the termolecular exercise’s second question, which the source prints as “For 3A ⟶ products?”, restated with the first question’s words, and the lead-in of the ozone exercise restated in the singular for each part; the source’s “sunlight” over the arrow of the first ozone reaction printed as “(in sunlight)” after the reaction; the rate laws of the ozone exercise keyed as “rate” without the step subscripts the source’s answer prints; the Advanced Placement exercise’s footnote, which credits the Educational Testing Service, set as a sentence of its stem after the first, its reaction followed by a period where the source begins a new paragraph, its “Consider the following questions” restated in the singular, and its data table placed once above its items, transcribed from the cells with its units written with slashes where the source writes negative exponents, each stem naming its data with “in the table above”; its rate-constant fill-in closing with a sentence that names the units of concentration and time rather than the unit of the constant, which would give away the overall order; the source’s key for the unit of the rate constant corrected, with a Source note after the choice, and the answer display of the rate-constant fill-in printing the corrected unit; in the model answer to the mechanism part, the steps named with the numerals the stem uses where the source writes Roman numerals, with a Source note after it, and the period after the equation set outside it; the two self-checks of the Advanced Placement exercise placed after its graded items, since their model answers print the orders and the step those items ask; and the 5 exercises the source prints no answer for are omitted.</small>
