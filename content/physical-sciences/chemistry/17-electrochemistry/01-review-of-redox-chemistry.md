---
title: Review of Redox Chemistry
description: >-
  Oxidation numbers, the oxidant and reductant of a redox reaction, and
  balancing redox equations in acidic and basic solutions by the
  half-reaction method — adapted from OpenStax Chemistry 2e, Section 17.1.
source_section: "17.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe defining traits of redox chemistry
- Identify the oxidant and reductant of a redox reaction
- Balance chemical equations for redox reactions using the half-reaction method
{{< /callout >}}

Since reactions involving electron transfer are essential to the topic of electrochemistry, a brief review of redox chemistry is provided here that summarizes and extends the content of an earlier text chapter (see chapter on reaction stoichiometry, [Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)). Readers wishing additional review are referred to the text chapter on reaction stoichiometry ([Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/)).

## Oxidation Numbers

By definition, a redox reaction is one that entails changes in *oxidation number* (or *oxidation state*) for one or more of the elements involved. The oxidation number of an element in a compound is essentially an assessment of how the electronic environment of its atoms is different in comparison to atoms of the pure element. By this description, *the oxidation number of an atom in an element is equal to zero*. For an atom in a compound, *the oxidation number is equal to the charge the atom would have in the compound if the compound were ionic*. Consequential to these rules, *the sum of oxidation numbers for all atoms in a molecule is equal to the charge on the molecule*. To illustrate this formalism, examples from the two compound classes, ionic and covalent, will be considered.

Simple ionic compounds present the simplest examples to illustrate this formalism, since by definition the elements’ oxidation numbers are numerically equivalent to ionic charges. Sodium chloride, NaCl, is comprised of Na⁺ cations and Cl⁻ anions, and so oxidation numbers for sodium and chlorine are +1 and −1, respectively. Calcium fluoride, CaF₂, is comprised of Ca²⁺ cations and F⁻ anions, and so oxidation numbers for calcium and fluorine are +2 and −1, respectively.

Covalent compounds require a more challenging use of the formalism. Water is a covalent compound whose molecules consist of two H atoms bonded separately to a central O atom via polar covalent O–H bonds. The shared electrons comprising an O–H bond are more strongly attracted to the more electronegative O atom, and so it acquires a partial negative charge in the water molecule (relative to an O atom in elemental oxygen). Consequently, H atoms in a water molecule exhibit partial positive charges compared to H atoms in elemental hydrogen. The sum of the partial negative and partial positive charges for each water molecule is zero, and the water molecule is neutral.

Imagine that the polarization of shared electrons within the O–H bonds of water were 100% complete—the result would be *transfer* of electrons from H to O, and water would be an ionic compound comprised of O²⁻ anions and H⁺ cations. And so, the oxidation numbers for oxygen and hydrogen in water are −2 and +1, respectively. Applying this same logic to carbon tetrachloride, CCl₄, yields oxidation numbers of +4 for carbon and −1 for chlorine. In the nitrate ion, NO₃⁻, the oxidation number for nitrogen is +5 and that for oxygen is −2, summing to equal the 1− charge on the molecule:

$$\begin{aligned} &(1\ \text{N atom})\left(\frac{+5}{\text{N atom}}\right) + (3\ \text{O atoms})\left(\frac{-2}{\text{O atom}}\right) \\[6pt] &\quad = +5 + (-6) = -1 \end{aligned}$$

*Source note:* nitrate is a polyatomic ion, not a molecule. The rule holds for both: the oxidation numbers of the atoms in a molecule or a polyatomic ion sum to its charge, as [Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/) states it.

## Balancing Redox Equations

The unbalanced equation below describes the decomposition of molten sodium chloride:

$$\ce{NaCl(l) -> Na(l) + Cl2(g)} \qquad \textit{unbalanced}$$

This reaction satisfies the criterion for redox classification, since the oxidation number for Na is decreased from +1 to 0 (it undergoes *reduction*) and that for Cl is increased from −1 to 0 (it undergoes *oxidation*). The equation in this case is easily balanced by inspection, requiring stoichiometric coefficients of 2 for the NaCl and Na:

$$\ce{2NaCl(l) -> 2Na(l) + Cl2(g)} \qquad \textit{balanced}$$

Redox reactions that take place in aqueous solutions are commonly encountered in electrochemistry, and many involve water or its characteristic ions, H⁺(*aq*) and OH⁻(*aq*), as reactants or products. In these cases, equations representing the redox reaction can be very challenging to balance by inspection, and the use of a systematic approach called the *half-reaction method* is helpful. This approach involves the following steps:

1. Write skeletal equations for the oxidation and reduction half-reactions.
2. Balance each half-reaction for all elements except H and O.
3. Balance each half-reaction for O by adding H₂O.
4. Balance each half-reaction for H by adding H⁺.
5. Balance each half-reaction for charge by adding electrons.
6. If necessary, multiply one or both half-reactions so that the number of electrons consumed in one is equal to the number produced in the other.
7. Add the two half-reactions and simplify.
8. If the reaction takes place in a basic medium, add OH⁻ ions to the equation obtained in step 7 to neutralize the H⁺ ions (add in equal numbers to both sides of the equation) and simplify.

The examples below demonstrate the application of this method to balancing equations for aqueous redox reactions.

**Example.** *Balancing Equations for Redox Reactions in Acidic Solutions.* Write the balanced equation representing reaction between solid copper and nitric acid to yield aqueous copper(II) ions and nitrogen monoxide gas.

**Solution.** Following the steps of the half-reaction method:

1. *Write skeletal equations for the oxidation and reduction half-reactions.*

   $$\begin{aligned} &\text{oxidation:} & \ce{Cu(s) &-> Cu^2+(aq)} \\ &\text{reduction:} & \ce{HNO3(aq) &-> NO(g)} \end{aligned}$$

2. *Balance each half-reaction for all elements except H and O.*

   $$\begin{aligned} &\text{oxidation:} & \ce{Cu(s) &-> Cu^2+(aq)} \\ &\text{reduction:} & \ce{HNO3(aq) &-> NO(g)} \end{aligned}$$

3. *Balance each half-reaction for O by adding* H₂O.

   $$\begin{aligned} &\text{oxidation:} & \ce{Cu(s) &-> Cu^2+(aq)} \\ &\text{reduction:} & \ce{HNO3(aq) &-> NO(g) + 2H2O(l)} \end{aligned}$$

4. *Balance each half-reaction for H by adding* H⁺.

   $$\begin{aligned} &\text{oxidation:} & \ce{Cu(s) &-> Cu^2+(aq)} \\ &\text{reduction:} & \ce{3H+(aq) + HNO3(aq) &-> NO(g) + 2H2O(l)} \end{aligned}$$

5. *Balance each half-reaction for charge by adding electrons.*

   $$\begin{aligned} &\text{oxidation:} \\ &\quad \ce{Cu(s) -> Cu^2+(aq) + 2e-} \\ &\text{reduction:} \\ &\quad \ce{3e- + 3H+(aq) + HNO3(aq) -> NO(g) + 2H2O(l)} \end{aligned}$$

6. *If necessary, multiply one or both half-reactions so that the number of electrons consumed in one is equal to the number produced in the other.*

   $$\begin{aligned} &\text{oxidation }(\times 3)\text{:} \\ &\quad \ce{3Cu(s) -> 3Cu^2+(aq) + 6e-} \end{aligned}$$

   $$\begin{aligned} &\text{reduction }(\times 2)\text{:} \\ &\quad \ce{6e- + 6H+(aq) + 2HNO3(aq) ->} \\ &\qquad \ce{2NO(g) + 4H2O(l)} \end{aligned}$$

7. *Add the two half-reactions and simplify.*

   $$\begin{aligned} &\ce{3Cu(s)} + \cancel{\ce{6e-}} + \ce{6H+(aq) + 2HNO3(aq) ->} \\ &\quad \ce{3Cu^2+(aq)} + \cancel{\ce{6e-}} + \ce{2NO(g) + 4H2O(l)} \\[10pt] &\text{simplified:} \\ &\ce{3Cu(s) + 6H+(aq) + 2HNO3(aq) ->} \\ &\quad \ce{3Cu^2+(aq) + 2NO(g) + 4H2O(l)} \end{aligned}$$

8. *If the reaction takes place in a basic medium, add* OH⁻ *ions to the equation obtained in step 7 to neutralize the* H⁺ *ions (add in equal numbers to both sides of the equation) and simplify.*

   This step is not necessary since the solution is stipulated to be acidic.

The balanced equation for the reaction in an acidic solution is then

$$\begin{aligned} &\ce{3Cu(s) + 6H+(aq) + 2HNO3(aq) ->} \\ &\quad \ce{3Cu^2+(aq) + 2NO(g) + 4H2O(l)} \end{aligned}$$

{{< textin
  question="The reaction above results when using relatively diluted nitric acid. If concentrated nitric acid is used, nitrogen dioxide is produced instead of nitrogen monoxide. Write a balanced equation for this reaction. Enter the equation in the form of the example’s, with HNO₃(*aq*) and H⁺(*aq*) among the reactants."
  answer="Cu(s) + 2H⁺(aq) + 2HNO₃(aq) ⟶ Cu²⁺(aq) + 2NO₂(g) + 2H₂O(l)"
  answerForm="equation"
  hint="Write the reduction half-reaction for nitric acid with the new product, then follow the steps of the half-reaction method as the example does."
>}}

**Example.** *Balancing Equations for Redox Reactions in Basic Solutions.* Write the balanced equation representing reaction between aqueous permanganate ion, MnO₄⁻, and solid chromium(III) hydroxide, Cr(OH)₃, to yield solid manganese(IV) oxide, MnO₂, and aqueous chromate ion, CrO₄²⁻. The reaction takes place in a basic solution.

**Solution.** Following the steps of the half-reaction method:

1. *Write skeletal equations for the oxidation and reduction half-reactions.*

   $$\begin{aligned} &\text{oxidation:} & \ce{Cr(OH)3(s) &-> CrO4^2-(aq)} \\ &\text{reduction:} & \ce{MnO4-(aq) &-> MnO2(s)} \end{aligned}$$

2. *Balance each half-reaction for all elements except H and O.*

   $$\begin{aligned} &\text{oxidation:} & \ce{Cr(OH)3(s) &-> CrO4^2-(aq)} \\ &\text{reduction:} & \ce{MnO4-(aq) &-> MnO2(s)} \end{aligned}$$

3. *Balance each half-reaction for O by adding* H₂O.

   $$\begin{aligned} &\text{oxidation:} & \ce{H2O(l) + Cr(OH)3(s) &-> CrO4^2-(aq)} \\ &\text{reduction:} & \ce{MnO4-(aq) &-> MnO2(s) + 2H2O(l)} \end{aligned}$$

4. *Balance each half-reaction for H by adding* H⁺.

   $$\begin{aligned} &\text{oxidation:} & \ce{H2O(l) + Cr(OH)3(s) &-> CrO4^2-(aq) + 5H+(aq)} \\ &\text{reduction:} & \ce{4H+(aq) + MnO4-(aq) &-> MnO2(s) + 2H2O(l)} \end{aligned}$$

5. *Balance each half-reaction for charge by adding electrons.*

   $$\begin{aligned} &\text{oxidation:} & \ce{H2O(l) + Cr(OH)3(s) &-> CrO4^2-(aq) + 5H+(aq)} \\ & & &\quad \ce{{} + 3e-} \\[6pt] &\text{reduction:} & \ce{3e- + 4H+(aq) + MnO4-(aq) &-> MnO2(s) + 2H2O(l)} \end{aligned}$$

6. *If necessary, multiply one or both half-reactions so that the number of electrons consumed in one is equal to the number produced in the other.*

   This step is not necessary since the number of electrons is already in balance.

7. *Add the two half-reactions and simplify.*

   $$\begin{aligned} &\cancel{\ce{H2O(l)}} + \ce{Cr(OH)3(s)} + \cancel{\ce{3e-}} + \cancel{\ce{4H+(aq)}} + \ce{MnO4-(aq) ->} \\ &\quad \ce{CrO4^2-(aq)} + \cancel{5}\,\ce{H+(aq)} + \cancel{\ce{3e-}} + \ce{MnO2(s)} + \cancel{2}\,\ce{H2O(l)} \\[10pt] &\text{simplified:} \\ &\ce{Cr(OH)3(s) + MnO4-(aq) ->} \\ &\quad \ce{CrO4^2-(aq) + H+(aq) + MnO2(s) + H2O(l)} \end{aligned}$$

8. *If the reaction takes place in a basic medium, add* OH⁻ *ions to the equation obtained in step 7 to neutralize the* H⁺ *ions (add in equal numbers to both sides of the equation) and simplify.*

   $$\begin{aligned} &\ce{OH-(aq) + Cr(OH)3(s) + MnO4-(aq) ->} \\ &\quad \ce{CrO4^2-(aq) + H+(aq) + OH-(aq) + MnO2(s) + H2O(l)} \\[10pt] &\text{simplified:} \\ &\ce{OH-(aq) + Cr(OH)3(s) + MnO4-(aq) ->} \\ &\quad \ce{CrO4^2-(aq) + MnO2(s) + 2H2O(l)} \end{aligned}$$

{{< textin
  question="Aqueous permanganate ion may also be reduced using aqueous bromide ion, Br⁻, the products of this reaction being solid manganese(IV) oxide and aqueous bromate ion, BrO₃⁻. Write the balanced equation for this reaction occurring in a basic medium."
  answer="H₂O(l) + 2MnO₄⁻(aq) + Br⁻(aq) ⟶ 2MnO₂(s) + BrO₃⁻(aq) + 2OH⁻(aq)"
  answerForm="equation"
  hint="Write the two half-reactions, follow the steps of the half-reaction method, and finish with step 8 for a basic medium."
>}}

## Summary

- Redox reactions are defined by changes in reactant oxidation numbers, and those most relevant to electrochemistry involve actual transfer of electrons. Aqueous phase redox processes often involve water or its characteristic ions, H⁺ and OH⁻, as reactants in addition to the oxidant and reductant, and equations representing these reactions can be challenging to balance. The half-reaction method is a systematic approach to balancing such equations that involves separate treatment of the oxidation and reduction half-reactions.

## Key terms

- **half-reaction method** — systematic approach to balancing redox equations in which the oxidation and reduction half-reactions are balanced separately and then added.
- **oxidation number** — (also, oxidation state) the charge each atom of an element would have in a compound if the compound were ionic.

## Practice

### Describe defining traits of redox chemistry

{{< multiplechoice
  question="Identify the following half-reaction as either oxidation or reduction: $\ce{Fe^3+ + 3e- -> Fe}$."
  answer="reduction"
  hint="Ask whether the species gains or loses electrons, and recall the definitions of oxidation and reduction from Section 4.2 Classifying Chemical Reactions."
>}}
oxidation
reduction
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the following half-reaction as either oxidation or reduction: $\ce{Cr -> Cr^3+ + 3e-}$."
  answer="oxidation"
  hint="Ask whether the species gains or loses electrons, and recall the definitions of oxidation and reduction from Section 4.2 Classifying Chemical Reactions."
>}}
oxidation
reduction
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the following half-reaction as either oxidation or reduction: $\ce{MnO4^2- -> MnO4- + e-}$."
  answer="oxidation"
  hint="Ask whether the species gains or loses electrons, and recall the definitions of oxidation and reduction from Section 4.2 Classifying Chemical Reactions."
>}}
oxidation
reduction
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the following half-reaction as either oxidation or reduction: $\ce{Li+ + e- -> Li}$."
  answer="reduction"
  hint="Ask whether the species gains or loses electrons, and recall the definitions of oxidation and reduction from Section 4.2 Classifying Chemical Reactions."
>}}
oxidation
reduction
{{< /multiplechoice >}}

### Identify the oxidant and reductant of a redox reaction

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{H2O2 + Sn^2+ -> H2O + Sn^4+}$. Which reactant is the oxidizing agent?"
  answer="H₂O₂"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
H₂O₂
Sn²⁺
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{PbO2 + Hg -> Hg2^2+ + Pb^2+}$. Which reactant is the oxidizing agent?"
  answer="PbO₂"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
PbO₂
Hg
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{Al + Cr2O7^2- -> Al^3+ + Cr^3+}$. Which reactant is the oxidizing agent?"
  answer="Cr₂O₇²⁻"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
Al
Cr₂O₇²⁻
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{SO3^2-(aq) + Cu(OH)2(s) -> SO4^2-(aq) + Cu(OH)(s)}$. Which reactant is the oxidizing agent?"
  answer="Cu(OH)₂"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
SO₃²⁻
Cu(OH)₂
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{O2(g) + Mn(OH)2(s) -> MnO2(s)}$. Which reactant is the oxidizing agent?"
  answer="O₂"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
O₂
Mn(OH)₂
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{NO3-(aq) + H2(g) -> NO(g)}$. Which reactant is the oxidizing agent?"
  answer="NO₃⁻"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
NO₃⁻
H₂
{{< /multiplechoice >}}

{{< multiplechoice
  question="Identify the oxidant and reductant of the following reaction: $\ce{Al(s) + CrO4^2-(aq) ->}$ $\ce{Al(OH)3(s) + Cr(OH)4-(aq)}$. Which reactant is the oxidizing agent?"
  answer="CrO₄²⁻"
  hint="Find the oxidation number of each element on both sides, and recall what an oxidizing agent does to another substance, from Section 4.2 Classifying Chemical Reactions."
>}}
Al
CrO₄²⁻
{{< /multiplechoice >}}

### Balance chemical equations for redox reactions using the half-reaction method

{{< textin
  question="Assuming the following pair of half-reactions takes place in an acidic solution, write a balanced equation for the overall reaction: the first is Ca ⟶ Ca²⁺ + 2e⁻; the second is F₂ + 2e⁻ ⟶ 2F⁻."
  answer="F₂ + Ca ⟶ 2F⁻ + Ca²⁺"
  answerForm="equation"
  hint="Make the electrons lost in one half-reaction equal the electrons gained in the other before you combine them."
>}}

{{< textin
  question="Assuming the following pair of half-reactions takes place in an acidic solution, write a balanced equation for the overall reaction: the first is Li ⟶ Li⁺ + e⁻; the second is Cl₂ + 2e⁻ ⟶ 2Cl⁻."
  answer="Cl₂ + 2Li ⟶ 2Li⁺ + 2Cl⁻"
  answerForm="equation"
  hint="Make the electrons lost in one half-reaction equal the electrons gained in the other before you combine them."
>}}

{{< textin
  question="Assuming the following pair of half-reactions takes place in an acidic solution, write a balanced equation for the overall reaction: the first is Fe ⟶ Fe³⁺ + 3e⁻; the second is Br₂ + 2e⁻ ⟶ 2Br⁻."
  answer="3Br₂ + 2Fe ⟶ 2Fe³⁺ + 6Br⁻"
  answerForm="equation"
  hint="Make the electrons lost in one half-reaction equal the electrons gained in the other before you combine them."
>}}

{{< textin
  question="Assuming the following pair of half-reactions takes place in an acidic solution, write a balanced equation for the overall reaction: the first is Ag ⟶ Ag⁺ + e⁻; the second is MnO₄⁻ + 4H⁺ + 3e⁻ ⟶ MnO₂ + 2H₂O."
  answer="MnO₄⁻ + 4H⁺ + 3Ag ⟶ 3Ag⁺ + MnO₂ + 2H₂O"
  answerForm="equation"
  hint="Make the electrons lost in one half-reaction equal the electrons gained in the other before you combine them."
>}}

{{< selfcheck question="Why don’t hydrogen ions appear in equations for half-reactions occurring in basic solution?" hint="Compare the concentrations of the two ions water forms in a basic solution." >}}
In basic solution, $[\ce{OH-}] > 1 \times 10^{-7}\ M > [\ce{H+}]$. Hydrogen ion cannot appear as a reactant because its concentration is essentially zero. If it were produced, it would instantly react with the excess hydroxide ion to produce water. Thus, hydrogen ion should *not* appear as a reactant or product in basic solution.
===CHECKS===
hydrogen ion cannot appear as a reactant because its concentration is essentially zero
if it were produced, it would instantly react with the excess hydroxide ion to produce water
{{< /selfcheck >}}

---

<small>This section is adapted from [Chemistry 2e, Section 17.1: Review of Redox Chemistry](https://openstax.org/books/chemistry-2e/pages/17-1-review-of-redox-chemistry) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the source’s reactions typeset as chemical equations and its equations as KaTeX math; the display of the nitrate ion’s charge sum and the solution lines of the two worked examples broken into aligned rows to fit the column, the labels of two steps of the copper example set on rows of their own; the coefficients and species the source strikes through set with a diagonal strike, except in the sixth step of the copper example, where the multiplied half-reactions are printed with their new coefficients alone; the coefficient of water on the product side in the seventh step of the basic-solution example struck as well, since one of the two water molecules is canceled; the label “simplified:” set above the second equation of each step that prints an equation before and after it is simplified; a negative number after a plus sign put in parentheses, and the species each step adds, which the source sets in bold, printed plain; a Source note after the display of the nitrate ion’s charge sum, on the source calling the ion a molecule; the bond between oxygen and hydrogen written with an en dash, O–H, where the source types a minus sign; the two references to the chapter on reaction stoichiometry resolved to Section 4.2 and linked to that section’s page; five slips corrected without a note — two stray commas in the paragraph on simple ionic compounds, a one-letter typo in the paragraph on the polarization of water’s bonds, the missing “to” in the eighth step of the half-reaction method (in the list of steps and in both examples), the missing “is” in the copper example’s eighth step, and the missing period after the chromate ion in the statement of the basic-solution example; the two worked examples set as prose, each followed by its Check Your Learning as an equation text-recall item, the printed answers serving as their keys rather than appearing as text; a sentence added after the copper Check Your Learning’s stem naming the form of the equation to enter; the two Key-terms entries of the source moved to the sections that use the terms, the one for the half-cell to Section 17.2 and the one for the electrode potential to Section 17.3, and entries for this section’s own terms, half-reaction method and oxidation number, printed in their place, the second worded as in Section 4.2; the two half-reactions of each pair in the half-reaction-pair exercise introduced as the first and the second, where the source sets a comma between them; the 5 end-of-section exercises the source keys adapted into the interactive Practice block as 16 items (11 multiple-choice items, 4 equation text-recall items, and 1 self-check), one item per lettered part, the lead-in of each lettered part restated in the singular for its one part; the two exercises that ask for the oxidant and reductant of “each reaction of the previous exercise” asked once per reaction, each reaction restated verbatim from the omitted balancing exercise it points to, with a question added after each stem asking which reactant is the oxidizing agent, the last of those reactions set on two lines; the minus sign of the permanganate ion in the answer to the last part of the half-reaction-pair exercise written U+2212 where the source’s answer types an em dash; the 5 exercises the source prints no answer for are omitted.</small>
