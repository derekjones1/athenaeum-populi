---
title: Potential, Free Energy, and Equilibrium
description: >-
  The relations between standard cell potential, standard free energy change,
  and equilibrium constant, and the Nernst equation for cell potentials under
  nonstandard conditions, concentration cells included — adapted from OpenStax
  Chemistry 2e, Section 17.4.
source_section: "17.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the relations between potential, free energy change, and equilibrium constants
- Perform calculations involving the relations between cell potentials, free energy changes, and equilibrium
- Use the Nernst equation to determine cell potentials under nonstandard conditions
{{< /callout >}}

So far in this chapter, the relationship between the cell potential and reaction *spontaneity* has been described, suggesting a link to the free energy change for the reaction (see chapter on thermodynamics, [Section 16.4 Free Energy](/physical-sciences/chemistry/16-thermodynamics/04-free-energy/)). The interpretation of potentials as measures of oxidant *strength* was presented, bringing to mind similar measures of acid-base strength as reflected in equilibrium constants (see the chapter on acid-base equilibria, [Section 14.3 Relative Strengths of Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases/)). This section provides a summary of the relationships between potential and the related thermodynamic properties $\Delta G$ and $K$.

## Standard Cell Potential and Standard Free Energy Change

The standard free energy change of a process, $\Delta G^\circ$, was defined in a previous chapter ([Section 16.4 Free Energy](/physical-sciences/chemistry/16-thermodynamics/04-free-energy/)) as the maximum work that could be performed by a system, $w_\text{max}$. In the case of a redox reaction taking place within a galvanic cell under standard state conditions, essentially all the work is associated with transferring the electrons from reductant-to-oxidant, $w_\text{elec}$:

$$\Delta G^\circ = w_\text{max} = w_\text{elec}$$

The work associated with transferring electrons is determined by the total amount of charge (coulombs) transferred and the cell potential:

$$\begin{aligned} \Delta G^\circ = w_\text{elec} &= -nFE^\circ_\text{cell} \\ \Delta G^\circ &= -nFE^\circ_\text{cell} \end{aligned}$$

where $n$ is the number of moles of electrons transferred, $F$ is **Faraday’s constant**, and $E^\circ_\text{cell}$ is the standard cell potential. Faraday’s constant is defined as the charge in coulombs of one mole of electrons, $F$ = 96,485 C/mol e⁻. The relation between free energy change and standard cell potential confirms the sign conventions and spontaneity criteria previously discussed for both of these properties: spontaneous redox reactions exhibit positive potentials and negative free energy changes.

## Standard Cell Potential and the Equilibrium Constant

Combining a previously derived relation between $\Delta G^\circ$ and $K$ (see the chapter on thermodynamics, [Section 16.4 Free Energy](/physical-sciences/chemistry/16-thermodynamics/04-free-energy/)) and the equation above relating $\Delta G^\circ$ and $E^\circ_\text{cell}$ yields the following:

$$\begin{aligned} \Delta G^\circ &= -RT \ln K = -nFE^\circ_\text{cell} \\[6pt] E^\circ_\text{cell} &= \left(\frac{RT}{nF}\right) \ln K \end{aligned}$$

This equation indicates redox reactions with large (positive) standard cell potentials will proceed far towards completion, reaching equilibrium when the majority of reactant has been converted to product. A summary of the relations between $E^\circ$, $\Delta G^\circ$ and $K$ is depicted in the figure below, and a table correlating reaction spontaneity to values of these properties is provided in the table below.

{{< mediafigure src="chemistry/CNX_Chem_17_04_Relation" kind="diagram" eager="true" alt="Three double-headed arrows form a triangle. Its corners are labeled in dark red: “K” at the top, “ΔG°” at the lower left, and “E°cell” at the lower right. Beside each side, in black, is the equation that joins its two corners: left of the left side, “ΔG° = −RT ln K”; right of the right side, “E°cell = (RT/nF) ln K”; below the bottom side, “ΔG° = −nFE°cell”." >}}
Graphic depicting the relation between three important thermodynamic properties.
{{< /mediafigure >}}

| $K$ | $\Delta G^\circ$ | $E^\circ_\text{cell}$ | |
|---|---|---|---|
| $> 1$ | $< 0$ | $> 0$ | Reaction is spontaneous under standard conditions<br>Products more abundant at equilibrium |
| $< 1$ | $> 0$ | $< 0$ | Reaction is non-spontaneous under standard conditions<br>Reactants more abundant at equilibrium |
| $= 1$ | $= 0$ | $= 0$ | Reaction is at equilibrium under standard conditions<br>Reactants and products equally abundant |

*Source note:* at $K$ = 1 the reactants and products are equally abundant only for some reactions; the corresponding table in [Section 16.4 Free Energy](/physical-sciences/chemistry/16-thermodynamics/04-free-energy/) reads “comparably abundant”.

**Example.** *Equilibrium Constants, Standard Cell Potentials, and Standard Free Energy Changes.* Use data from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) to calculate the standard cell potential, standard free energy change, and equilibrium constant for the following reaction at 25 °C. Comment on the spontaneity of the forward reaction and the composition of an equilibrium mixture of reactants and products.

$$\ce{2Ag+(aq) + Fe(s) <=> 2Ag(s) + Fe^2+(aq)}$$

**Solution.** The reaction is an oxidation-reduction reaction, so the standard cell potential can be calculated using the data in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).

$$\begin{array}{l} \text{anode (oxidation):} \\[4pt] \ce{Fe(s) -> Fe^2+(aq) + 2e-} \\[4pt] E^\circ_\text{Fe} = -0.447\ \text{V} \\[10pt] \text{cathode (reduction):} \\[4pt] 2 \times (\ce{Ag+(aq) + e- -> Ag(s)}) \\[4pt] E^\circ_\text{Ag} = 0.7996\ \text{V} \end{array}$$

$$\begin{aligned} E^\circ_\text{cell} &= E^\circ_\text{cathode} - E^\circ_\text{anode} \\ &= E^\circ_\text{Ag} - E^\circ_\text{Fe} \\ &= +1.247\ \text{V} \end{aligned}$$

With $n$ = 2, the equilibrium constant is then

$$\begin{aligned} E^\circ_\text{cell} &= \frac{0.0592\ \text{V}}{n} \log K \\[6pt] K &= 10^{n \times E^\circ_\text{cell}/0.0592\ \text{V}} \\ K &= 10^{2 \times 1.2466\ \text{V}/0.0592\ \text{V}} \\ K &= 10^{42.115} \\ K &= 1.3 \times 10^{42} \end{aligned}$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

The standard free energy change is then

$$\begin{aligned} \Delta G^\circ &= -nFE^\circ_\text{cell} \\[6pt] \Delta G^\circ &= -2 \times 96{,}485\ \frac{\text{C}}{\text{mol}} \times 1.2466\ \frac{\text{J}}{\text{C}} = -240.6\ \frac{\text{kJ}}{\text{mol}} \end{aligned}$$

The reaction is spontaneous, as indicated by a negative free energy change and a positive cell potential. The $K$ value is very large, indicating the reaction proceeds to near completion to yield an equilibrium mixture containing mostly products.

{{< fillin
  question="What is the standard free energy change and the equilibrium constant for the following reaction at room temperature? $\ce{Sn(s) + 2Cu^2+(aq) <=> Sn^2+(aq) + 2Cu+(aq)}$. (Take room temperature as 25 °C. Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the standard free energy change in kJ/mol."
  answer="-56.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-56.1\ \text{kJ/mol}$"
  hint="Find the standard cell potential from the two half-reactions, then use the equation that relates it to the standard free energy change."
>}}

{{< fillin
  question="What is the standard free energy change and the equilibrium constant for the following reaction at room temperature? $\ce{Sn(s) + 2Cu^2+(aq) <=> Sn^2+(aq) + 2Cu+(aq)}$. (Take room temperature as 25 °C. Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the value of $K$."
  answer="6.5\times10^{9}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$6.5 \times 10^{9}$"
  hint="Find the standard cell potential from the two half-reactions, then use the equation that relates it to the equilibrium constant at 25 °C."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints for this exercise; the source’s values are worked from a rounded intermediate result, not from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/)’s data carried unrounded.

{{< multiplechoice
  question="What is the standard free energy change and the equilibrium constant for the following reaction at room temperature? $\ce{Sn(s) + 2Cu^2+(aq) <=> Sn^2+(aq) + 2Cu+(aq)}$. (Take room temperature as 25 °C. Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under standard conditions?"
  answer="spontaneous"
  hint="Ask what the sign of the standard free energy change, or of the standard cell potential, says about spontaneity; the table above relates them."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

## Potentials at Nonstandard Conditions: The Nernst Equation

Most of the redox processes that interest science and society do not occur under standard state conditions, and so the potentials of these systems under nonstandard conditions are a property worthy of attention. Having established the relationship between potential and free energy change in this section, the previously discussed relation between free energy change and reaction mixture composition ([Section 16.4 Free Energy](/physical-sciences/chemistry/16-thermodynamics/04-free-energy/)) can be used for this purpose.

$$\Delta G = \Delta G^\circ + RT \ln Q$$

Notice the reaction quotient, $Q$, appears in this equation, making the free energy change dependent upon the composition of the reaction mixture. Substituting the equation relating free energy change to cell potential yields the **Nernst equation**:

$$-nFE_\text{cell} = -nFE^\circ_\text{cell} + RT \ln Q$$

$$E_\text{cell} = E^\circ_\text{cell} - \frac{RT}{nF} \ln Q$$

This equation describes how the potential of a redox system (such as a galvanic cell) varies from its standard state value, specifically, showing it to be a function of the number of electrons transferred, $n$, the temperature, $T$, and the reaction mixture composition as reflected in $Q$. A convenient form of the Nernst equation for most work is one in which values for the fundamental constants ($R$ and $F$) and standard temperature (298 K), along with a factor converting from natural to base-10 logarithms, have been included:

$$E_\text{cell} = E^\circ_\text{cell} - \frac{0.0592\ \text{V}}{n} \log Q$$

**Example.** *Predicting Redox Spontaneity Under Nonstandard Conditions.* Use the Nernst equation to predict the spontaneity of the redox reaction shown below.

$$\ce{Co(s) + Fe^2+(aq, 1.94\ \mathit{M}) -> Co^2+(aq, 0.15\ \mathit{M}) + Fe(s)}$$

**Solution.** Collecting information from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) and the problem,

$$\begin{array}{l} \text{Anode (oxidation):} \\[4pt] \ce{Co(s) -> Co^2+(aq) + 2e-} \\[4pt] E^\circ_\text{Co} = -0.28\ \text{V} \\[10pt] \text{Cathode (reduction):} \\[4pt] \ce{Fe^2+(aq) + 2e- -> Fe(s)} \\[4pt] E^\circ_\text{Fe} = -0.447\ \text{V} \end{array}$$

$$\begin{aligned} E^\circ_\text{cell} &= E^\circ_\text{cathode} - E^\circ_\text{anode} \\ &= -0.447\ \text{V} - (-0.28\ \text{V}) \\ &= -0.17\ \text{V} \end{aligned}$$

Notice the negative value of the standard cell potential indicates the process is not spontaneous under standard conditions. Substitution of the Nernst equation terms for the nonstandard conditions yields:

$$\begin{aligned} Q &= \frac{[\ce{Co^2+}]}{[\ce{Fe^2+}]} = \frac{0.15\ M}{1.94\ M} = 0.077 \\[6pt] E_\text{cell} &= E^\circ_\text{cell} - \frac{0.0592\ \text{V}}{n} \log Q \\[6pt] E_\text{cell} &= -0.167\ \text{V} - \frac{0.0592\ \text{V}}{2} \log 0.0773 \\[6pt] E_\text{cell} &= -0.167\ \text{V} + 0.0329\ \text{V} = -0.13\ \text{V} \end{aligned}$$

*Source note:* the source prints −0.14 V here, from the standard cell potential rounded to −0.17 V before it is used again.

The cell potential remains negative (slightly) under the specified conditions, and so the reaction remains nonspontaneous.

{{< fillin
  question="For the following cell schematic, identify values for $n$ and $Q$, and calculate the cell potential, $E_\text{cell}$: $\ce{Al(s) \mid\ Al^3+(aq, 0.15\ \mathit{M}) \parallel\ Cu^2+(aq, 0.025\ \mathit{M}) \mid\ Cu(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the value of $n$."
  answer="6"
  answerForm="whole-number"
  answerDisplay="$6$"
  hint="Write the cell reaction from the schematic, with the electrons lost equal to the electrons gained."
>}}

{{< fillin
  question="For the following cell schematic, identify values for $n$ and $Q$, and calculate the cell potential, $E_\text{cell}$: $\ce{Al(s) \mid\ Al^3+(aq, 0.15\ \mathit{M}) \parallel\ Cu^2+(aq, 0.025\ \mathit{M}) \mid\ Cu(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the reaction quotient, $Q$."
  answer="1400"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1{,}400$"
  hint="Write the reaction quotient from the balanced cell reaction, leaving out the solids."
>}}

{{< fillin
  question="For the following cell schematic, identify values for $n$ and $Q$, and calculate the cell potential, $E_\text{cell}$: $\ce{Al(s) \mid\ Al^3+(aq, 0.15\ \mathit{M}) \parallel\ Cu^2+(aq, 0.025\ \mathit{M}) \mid\ Cu(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the cell potential in volts."
  answer="1.968"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+1.968\ \text{V}$"
  hint="Use the Nernst equation, with the standard cell potential from the two half-reactions."
>}}

*Source note:* the answers graded for the reaction quotient and the cell potential above are written to the number of significant figures their data give, which is not the number the source prints.

A **concentration cell** is constructed by connecting two nearly identical half-cells, each based on the same half-reaction and using the same electrode, varying only in the concentration of one redox species. The potential of a concentration cell, therefore, is determined only by the difference in concentration of the chosen redox species. The example problem below illustrates the use of the Nernst equation in calculations involving concentration cells.

*Source note:* by the Nernst equation, the potential of a concentration cell depends on the ratio of the two concentrations, not on their difference.

**Example.** *Concentration Cells.* What is the cell potential of the concentration cell described by

$$\ce{Zn(s) \mid\ Zn^2+(aq, 0.10\ \mathit{M}) \parallel\ Zn^2+(aq, 0.50\ \mathit{M}) \mid\ Zn(s)}$$

**Solution.** From the information given:

$$\begin{array}{l} \text{Anode:} \\[4pt] \ce{Zn(s) -> Zn^2+(aq, 0.10\ \mathit{M}) + 2e-} \\[4pt] E^\circ_\text{anode} = -0.7618\ \text{V} \\[10pt] \text{Cathode:} \\[4pt] \ce{Zn^2+(aq, 0.50\ \mathit{M}) + 2e- -> Zn(s)} \\[4pt] E^\circ_\text{cathode} = -0.7618\ \text{V} \\[6pt] \hline \rule{0pt}{3ex}\text{Overall:} \\[4pt] \ce{Zn^2+(aq, 0.50\ \mathit{M}) -> Zn^2+(aq, 0.10\ \mathit{M})} \\[4pt] E^\circ_\text{cell} = 0.000\ \text{V} \end{array}$$

Substituting into the Nernst equation,

$$E_\text{cell} = 0.000\ \text{V} - \frac{0.0592\ \text{V}}{2} \log \frac{0.10}{0.50} = +0.021\ \text{V}$$

The positive value for cell potential indicates the overall cell reaction (see above) is spontaneous. This spontaneous reaction is one in which the zinc ion concentration in the cathode falls (it is reduced to elemental zinc) while that in the anode rises (it is produced by oxidation of the zinc anode). A greater driving force for zinc reduction is present in the cathode, where the zinc(II) ion concentration is greater ($E_\text{cathode} > E_\text{anode}$).

{{< fillin
  question="The concentration cell above, $\ce{Zn(s) \mid\ Zn^2+(aq, 0.10\ \mathit{M}) \parallel\ Zn^2+(aq, 0.50\ \mathit{M}) \mid\ Zn(s)}$, was allowed to operate until the cell reaction reached equilibrium. What are the cell potential and the concentrations of zinc(II) in each half-cell for the cell now? (Assume the two half-cells hold equal volumes of solution.) Enter the cell potential in volts."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{V}$"
  hint="Use the Nernst equation for a cell whose reaction has reached equilibrium."
>}}

{{< fillin
  question="The concentration cell above, $\ce{Zn(s) \mid\ Zn^2+(aq, 0.10\ \mathit{M}) \parallel\ Zn^2+(aq, 0.50\ \mathit{M}) \mid\ Zn(s)}$, was allowed to operate until the cell reaction reached equilibrium. What are the cell potential and the concentrations of zinc(II) in each half-cell for the cell now? (Assume the two half-cells hold equal volumes of solution.) Enter the concentration of zinc(II) in the cathode half-cell in mol/L."
  answer="0.30"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.30\ \text{mol/L}$"
  hint="Keep count of the zinc(II) ions the cell reaction moves from one half-cell to the other, and ask what the Nernst equation requires of the two concentrations at equilibrium."
>}}

## Summary

- Potential is a thermodynamic quantity reflecting the intrinsic driving force of a redox process, and it is directly related to the free energy change and equilibrium constant for the process. For redox processes taking place in electrochemical cells, the maximum (electrical) work done by the system is easily computed from the cell potential and the reaction stoichiometry and is equal to the free energy change for the process. The equilibrium constant for a redox reaction is logarithmically related to the reaction’s cell potential, with larger (more positive) potentials indicating reactions with greater driving force that equilibrate when the reaction has proceeded far towards completion (large value of $K$). Finally, the potential of a redox process varies with the composition of the reaction mixture, being related to the reaction’s standard potential and the value of its reaction quotient, $Q$, as described by the Nernst equation.

## Key equations

- $\displaystyle E^\circ_\text{cell} = \frac{RT}{nF} \ln K$
- $\displaystyle E^\circ_\text{cell} = \frac{0.0257\ \text{V}}{n} \ln K = \frac{0.0592\ \text{V}}{n} \log K \quad (\text{at } 298.15\ \text{K})$
- $\displaystyle E_\text{cell} = E^\circ_\text{cell} - \frac{RT}{nF} \ln Q \quad (\text{Nernst equation})$
- $\displaystyle E_\text{cell} = E^\circ_\text{cell} - \frac{0.0592\ \text{V}}{n} \log Q \quad (\text{at } 298.15\ \text{K})$
- $\Delta G = -nFE_\text{cell}$
- $\Delta G^\circ = -nFE^\circ_\text{cell}$
- $w_\text{elec} = w_\text{max} = -nFE_\text{cell}$

## Key terms

- **concentration cell** — galvanic cell comprising half-cells of identical composition but for the concentration of one redox reactant or product.
- **Faraday’s constant ($F$)** — charge on 1 mol of electrons; $F$ = 96,485 C/mol e⁻.
- **Nernst equation** — equation relating the potential of a redox system to its composition.

## Practice

### Explain the relations between potential, free energy change, and equilibrium constants

{{< textin
  question="What term names the charge on 1 mol of electrons?"
  answer="Faraday’s constant"
  accept="Faraday’s constant (F)|Faraday constant|Faraday constant (F)"
  hint="Reread the paragraph that follows the equation relating the standard free energy change to the standard cell potential."
>}}

{{< textin
  question="Complete the sentence from the Summary: “For redox processes taking place in electrochemical cells, the maximum (electrical) ________ done by the system is easily computed from the cell potential and the reaction stoichiometry and is equal to the free energy change for the process.”"
  answer="work"
  hint="Reread the opening paragraph of the subsection on the standard cell potential and the standard free energy change."
>}}

### Perform calculations involving the relations between cell potentials, free energy changes, and equilibrium

{{< fillin
  question="For the following pair of standard cell potential and electron stoichiometry values, calculate a corresponding standard free energy change (kJ): 0.000 V, $n$ = 2. Enter the standard free energy change in kJ/mol."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{kJ/mol}$"
  hint="Use the equation that relates the standard free energy change to the standard cell potential."
>}}

{{< fillin
  question="For the following pair of standard cell potential and electron stoichiometry values, calculate a corresponding standard free energy change (kJ): +0.434 V, $n$ = 2. Enter the standard free energy change in kJ/mol."
  answer="-83.7"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$-83.7\ \text{kJ/mol}$"
  hint="Use the equation that relates the standard free energy change to the standard cell potential."
>}}

{{< fillin
  question="For the following pair of standard cell potential and electron stoichiometry values, calculate a corresponding standard free energy change (kJ): −2.439 V, $n$ = 1. Enter the standard free energy change in kJ/mol."
  answer="235.3"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+235.3\ \text{kJ/mol}$"
  hint="Use the equation that relates the standard free energy change to the standard cell potential."
>}}

{{< fillin
  question="Use the data in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) to calculate the equilibrium constant for the following reaction. Assume 298.15 K if no temperature is given. $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Enter the value of $K$."
  answer="1.7\times10^{-10}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.7 \times 10^{-10}$"
  hint="Write the reaction from two half-reactions in Appendix L, then use the equation that relates the standard cell potential to the equilibrium constant."
>}}

{{< fillin
  question="Use the data in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) to calculate the equilibrium constant for the following reaction. Assume 298.15 K if no temperature is given. $\ce{CdS(s) <=> Cd^2+(aq) + S^2-(aq)}$ at 377 K. (Take the standard reduction potentials as unchanged at 377 K. The gas constant is in [Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/).) Enter the value of $K$."
  answer="3.1\times10^{-21}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.1 \times 10^{-21}$"
  hint="Write the reaction from two half-reactions in Appendix L, then use the equation that relates the standard cell potential to the equilibrium constant in its natural-logarithm form, since the form with its constants evaluated at 25 °C does not hold at another temperature."
>}}

*Source note:* the answer graded here is not the one the source prints for this exercise; the source’s value is worked from a rounded intermediate result, not from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/)’s data carried unrounded.

{{< fillin
  question="Use the data in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) to calculate the equilibrium constant for the following reaction. Assume 298.15 K if no temperature is given. $\ce{Hg^2+(aq) + 4Br-(aq) <=> [HgBr4]^2-(aq)}$. Enter the value of $K$."
  answer="4.7\times10^{21}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$4.7 \times 10^{21}$"
  hint="Write the reaction from two half-reactions in Appendix L, then use the equation that relates the standard cell potential to the equilibrium constant."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Use the data in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) to calculate the equilibrium constant for the following reaction. Assume 298.15 K if no temperature is given. $\ce{H2O(l) <=> H+(aq) + OH-(aq)}$ at 25 °C. Enter the value of $K$."
  answer="1.0\times10^{-14}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.0 \times 10^{-14}$"
  hint="Write the reaction from two half-reactions in Appendix L, then use the equation that relates the standard cell potential to the equilibrium constant."
>}}

### Use the Nernst equation to determine cell potentials under nonstandard conditions

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. $\ce{Hg(l) + S^2-(aq, 0.10\ \mathit{M}) + 2Ag+(aq, 0.25\ \mathit{M}) ->}$ $\ce{2Ag(s) + HgS(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the standard cell potential in volts."
  answer="1.50"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+1.50\ \text{V}$"
  hint="Use the equation for the standard cell potential, with the half-reactions of the two half-cells from Appendix L."
>}}

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. $\ce{Hg(l) + S^2-(aq, 0.10\ \mathit{M}) + 2Ag+(aq, 0.25\ \mathit{M}) ->}$ $\ce{2Ag(s) + HgS(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under standard conditions?"
  answer="spontaneous"
  hint="Ask what the sign of the standard cell potential says about spontaneity under standard conditions."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. $\ce{Hg(l) + S^2-(aq, 0.10\ \mathit{M}) + 2Ag+(aq, 0.25\ \mathit{M}) ->}$ $\ce{2Ag(s) + HgS(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the cell potential under the stated conditions in volts."
  answer="1.43"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+1.43\ \text{V}$"
  hint="Use the Nernst equation, with the reaction quotient written from the balanced reaction and the stated concentrations."
>}}

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. $\ce{Hg(l) + S^2-(aq, 0.10\ \mathit{M}) + 2Ag+(aq, 0.25\ \mathit{M}) ->}$ $\ce{2Ag(s) + HgS(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under the stated conditions?"
  answer="spontaneous"
  hint="Ask what the sign of the cell potential under the stated conditions says about spontaneity."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell made from an anode half-cell consisting of an aluminum electrode in 0.015 *M* aluminum nitrate solution and a cathode half-cell consisting of a nickel electrode in 0.25 *M* nickel(II) nitrate solution. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the standard cell potential in volts."
  answer="1.405"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+1.405\ \text{V}$"
  hint="Use the equation for the standard cell potential, with the half-reactions of the two half-cells from Appendix L."
>}}

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell made from an anode half-cell consisting of an aluminum electrode in 0.015 *M* aluminum nitrate solution and a cathode half-cell consisting of a nickel electrode in 0.25 *M* nickel(II) nitrate solution. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under standard conditions?"
  answer="spontaneous"
  hint="Ask what the sign of the standard cell potential says about spontaneity under standard conditions."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell made from an anode half-cell consisting of an aluminum electrode in 0.015 *M* aluminum nitrate solution and a cathode half-cell consisting of a nickel electrode in 0.25 *M* nickel(II) nitrate solution. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the cell potential under the stated conditions in volts."
  answer="1.423"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+1.423\ \text{V}$"
  hint="Use the Nernst equation, with the reaction quotient written from the balanced reaction and the stated concentrations."
>}}

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell made from an anode half-cell consisting of an aluminum electrode in 0.015 *M* aluminum nitrate solution and a cathode half-cell consisting of a nickel electrode in 0.25 *M* nickel(II) nitrate solution. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under the stated conditions?"
  answer="spontaneous"
  hint="Ask what the sign of the cell potential under the stated conditions says about spontaneity."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell comprised of a half-cell in which aqueous bromide ion (1.0 *M*) is being oxidized to aqueous bromine (0.11 *M*) and a half-cell in which Al³⁺ (0.023 *M*) is being reduced to aluminum metal. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the standard cell potential in volts."
  answer="-2.749"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-2.749\ \text{V}$"
  hint="Use the equation for the standard cell potential, with the half-reactions of the two half-cells from Appendix L."
>}}

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell comprised of a half-cell in which aqueous bromide ion (1.0 *M*) is being oxidized to aqueous bromine (0.11 *M*) and a half-cell in which Al³⁺ (0.023 *M*) is being reduced to aluminum metal. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under standard conditions?"
  answer="nonspontaneous"
  hint="Ask what the sign of the standard cell potential says about spontaneity under standard conditions."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell comprised of a half-cell in which aqueous bromide ion (1.0 *M*) is being oxidized to aqueous bromine (0.11 *M*) and a half-cell in which Al³⁺ (0.023 *M*) is being reduced to aluminum metal. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the cell potential under the stated conditions in volts."
  answer="-2.753"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-2.753\ \text{V}$"
  hint="Use the Nernst equation, with the reaction quotient written from the balanced reaction and the stated concentrations."
>}}

*Source note:* the answer graded here is not the one the source prints for the cell potential under the stated conditions; the source’s value does not follow from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/)’s data.

{{< multiplechoice
  question="Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. The cell comprised of a half-cell in which aqueous bromide ion (1.0 *M*) is being oxidized to aqueous bromine (0.11 *M*) and a half-cell in which Al³⁺ (0.023 *M*) is being reduced to aluminum metal. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Is the reaction spontaneous or nonspontaneous under the stated conditions?"
  answer="nonspontaneous"
  hint="Ask what the sign of the cell potential under the stated conditions says about spontaneity."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 17.4: Potential, Free Energy, and Equilibrium](https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the figure re-encoded as WebP and marked as a diagram, its alt text written from the image; references to the numbered figure and table replaced by describing phrases (“the figure below”, “the table below”); each reference to another section of this book linked to that section’s page: the two references to the chapter on thermodynamics, the “previous chapter” that defines the standard free energy change, and the previously discussed relation between free energy change and reaction mixture composition each followed by the section meant, Section 16.4 Free Energy, linked, and the reference to the chapter on acid-base equilibria followed by Section 14.3 Relative Strengths of Acids and Bases, linked; the references to Appendix L linked to its page in this book, and the parenthesis “(Standard reduction potentials are in Appendix L.)”, linked, added to each Check Your Learning and Practice stem that needs a standard reduction potential and names no table, the source linking nothing there; the parenthesis “(Take the standard reduction potentials as unchanged at 377 K. The gas constant is in Appendix D.)”, Appendix D linked, added to the stem of the equilibrium constant at 377 K; the source’s equations typeset as KaTeX math, the “ΔG and K” of the opening paragraph, and the “R and F” of the paragraph before the convenient form of the Nernst equation set as math, the first two subsection titles, which the source prints as symbols, written in words, the half-reactions of the three examples set in one column, each label on its own row above its half-reaction and each potential on its own row below it, its label shortened to the metal’s symbol, as Section 17.3 writes it, the rule under the concentration cell’s two half-reactions kept above the overall reaction, and the standard cell potentials of the first and second examples each set as three aligned rows, to fit the column; the term written $w_\text{elec}$ in the last key equation, as the body writes it, where the source’s Key equations print w<sub>ele</sub>; the sentence that gives the charge in coulombs of one mole of electrons, which the source sets inside the word “The” of the sentence after it, printed whole before that sentence; “standard temperature (298) K)” corrected to “(298 K)”; “the reactions standard potential” in the Summary corrected to “the reaction’s standard potential”; “The reaction involves an oxidation-reduction reaction” and “The standard free energy is” in the first example written “The reaction is an oxidation-reduction reaction” and “The standard free energy change is”, and the missing noun supplied in the Key-terms entry for the Nernst equation; a Source note added after the paragraph that introduces the concentration cell, saying that by the Nernst equation its potential depends on the ratio of the two concentrations, where the source says their difference; the stray spaces inside “0.02 57 V” and “0.0 592 V” in the Key equations closed; the table correlating spontaneity with the three properties transcribed as a Markdown table, the two paragraphs of each cell of its fourth column set as two lines, its empty fourth header cell kept, with a Source note under it that the reactants and products are equally abundant at $K$ = 1 only for some reactions, citing the corresponding table of Section 16.4 Free Energy; the table correlating spontaneity with the three properties prints the key of the first free-energy fill-in of the Practice block, which remains as the source asks it; the seven key equations listed as inline math; the three worked examples set as prose, the first and second examples printing each intermediate value they use again with the digits that are carried, with a Source note, and the second example’s result corrected to the value the data give carried unrounded, with a Source note that says what the source prints; each example followed by its Check Your Learning as interactive items keyed with the printed answers, 8 items in all (7 fill-ins and 1 multiple-choice item), with a closing sentence added after each stem: for the first, a fill-in for the standard free energy change, a fill-in for the equilibrium constant, and a multiple-choice item for the verdict, the stem’s question “Is the reaction spontaneous?” left out of all three and asked once, in the multiple-choice item, as its closing question “Is the reaction spontaneous or nonspontaneous under standard conditions?”, the parenthesis “(Take room temperature as 25 °C. Standard reduction potentials are in Appendix L.)” added, the source’s values for the number of electrons and the standard cell potential not asked, and the two keys corrected to the values the data give carried unrounded, with a Source note; for the second, a fill-in each for the number of electrons, the reaction quotient, and the cell potential, its “For the cell schematic below, … E<sub>cell</sub>.” written “For the following cell schematic, … E<sub>cell</sub>:” with the schematic set after it as math, the source’s verdict not asked, and the keys of the reaction quotient and the cell potential written to the number of significant figures their data give, with a Source note; for the third, its “The concentration cell above” followed by the cell’s schematic, the parenthesis “(Assume the two half-cells hold equal volumes of solution.)” added, and a fill-in each for the cell potential and for the concentration of zinc(II) in the cathode half-cell; the 3 end-of-section exercises the source keys adapted into the interactive Practice block as 19 items (13 fill-ins and 6 multiple-choice items), each lead-in restated in the singular for one part, with a sentence added after each fill-in stem saying what to enter and a closing question added after each multiple-choice stem: for the free energy exercise, a fill-in per pair, each closing “in kJ/mol” as the source’s keys print it; for the exercise on cell potentials under stated conditions, for each of its three cells a fill-in for the standard cell potential, a multiple-choice item for its verdict, a fill-in for the cell potential under the stated conditions, and a multiple-choice item for its verdict, the options the two words the source’s keys use, with the Appendix L parenthesis added, and the source’s key for the bromine–aluminum cell’s potential under the stated conditions corrected, with a Source note; for the equilibrium-constant exercise, a fill-in per reaction, two of its four keys corrected, each with a Source note: the cadmium sulfide key worked from Appendix L’s data carried unrounded, and the mercury bromide complex key written to the number of significant figures its data give; two items added under the first objective, since no keyed exercise or Check Your Learning practises it: a glossary-recall text-recall item on the Key-terms entry for the charge on one mole of electrons, and a cloze text-recall item on the Summary’s sentence about the free energy change of a process in an electrochemical cell; and the 2 exercises the source prints no answer for are omitted.</small>
