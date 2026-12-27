---
title: pH and pOH
description: >-
  Acidic, basic, and neutral solutions, the pH and pOH scales, and
  calculations relating hydronium and hydroxide ion concentrations to pH and
  pOH — adapted from OpenStax Chemistry 2e, Section 14.2.
source_section: "14.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the characterization of aqueous solutions as acidic, basic, or neutral
- Express hydronium and hydroxide ion concentrations on the pH and pOH scales
- Perform calculations relating pH and pOH
{{< /callout >}}

As discussed earlier, hydronium and hydroxide ions are present both in pure water and in all aqueous solutions, and their concentrations are inversely proportional as determined by the ion product of water ($K_\text{w}$). The concentrations of these ions in a solution are often critical determinants of the solution’s properties and the chemical behaviors of its other solutes, and specific vocabulary has been developed to describe these concentrations in relative terms. A solution is **neutral** if it contains equal concentrations of hydronium and hydroxide ions; **acidic** if it contains a greater concentration of hydronium ions than hydroxide ions; and **basic** if it contains a lesser concentration of hydronium ions than hydroxide ions.

A common means of expressing quantities that may span many orders of magnitude is to use a logarithmic scale. One such scale that is very popular for chemical concentrations and equilibrium constants is based on the p-function, defined as shown where “X” is the quantity of interest and “log” is the base-10 logarithm:

$$\text{pX} = -\log \text{X}$$

The **pH** of a solution is therefore defined as shown here, where [H₃O⁺] is the molar concentration of hydronium ion in the solution:

$$\text{pH} = -\log[\ce{H3O+}]$$

Rearranging this equation to isolate the hydronium ion molarity yields the equivalent expression:

$$[\ce{H3O+}] = 10^{-\text{pH}}$$

Likewise, the hydroxide ion molarity may be expressed as a p-function, or **pOH**:

$$\text{pOH} = -\log[\ce{OH-}]$$

or

$$[\ce{OH-}] = 10^{-\text{pOH}}$$

Finally, the relation between these two ion concentrations expressed as p-functions is easily derived from the $K_\text{w}$ expression:

$$K_\text{w} = [\ce{H3O+}][\ce{OH-}]$$

$$-\log K_\text{w} = -\log([\ce{H3O+}][\ce{OH-}]) = -\log[\ce{H3O+}] + (-\log[\ce{OH-}])$$

$$\text{p}K_\text{w} = \text{pH} + \text{pOH}$$

At 25 °C, the value of $K_\text{w}$ is $1.0 \times 10^{-14}$, and so:

$$14.00 = \text{pH} + \text{pOH}$$

As was shown in the example “Ion Concentrations in Pure Water” in [Section 14.1 Brønsted-Lowry Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases/), the hydronium ion molarity in pure water (or any neutral solution) is $1.0 \times 10^{-7}$ *M* at 25 °C. The pH and pOH of a neutral solution at this temperature are therefore:

$$\begin{aligned}
\text{pH} &= -\log[\ce{H3O+}] = -\log(1.0 \times 10^{-7}) = 7.00 \\
\text{pOH} &= -\log[\ce{OH-}] = -\log(1.0 \times 10^{-7}) = 7.00
\end{aligned}$$

And so, *at this temperature*, acidic solutions are those with hydronium ion molarities greater than $1.0 \times 10^{-7}$ *M* and hydroxide ion molarities less than $1.0 \times 10^{-7}$ *M* (corresponding to pH values less than 7.00 and pOH values greater than 7.00). Basic solutions are those with hydronium ion molarities less than $1.0 \times 10^{-7}$ *M* and hydroxide ion molarities greater than $1.0 \times 10^{-7}$ *M* (corresponding to pH values greater than 7.00 and pOH values less than 7.00).

Since the autoionization constant $K_\text{w}$ is temperature dependent, these correlations between pH values and the acidic/neutral/basic adjectives will be different at temperatures other than 25 °C. For example, the exercise that follows the example “Ion Concentrations in Pure Water” in [Section 14.1 Brønsted-Lowry Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases/) showed the hydronium molarity of pure water at 80 °C is $4.9 \times 10^{-7}$ *M*, which corresponds to pH and pOH values of:

$$\begin{aligned}
\text{pH} &= -\log[\ce{H3O+}] = -\log(4.9 \times 10^{-7}) = 6.31 \\
\text{pOH} &= -\log[\ce{OH-}] = -\log(4.9 \times 10^{-7}) = 6.31
\end{aligned}$$

At this temperature, then, neutral solutions exhibit $\text{pH} = \text{pOH} = 6.31$, acidic solutions exhibit pH less than 6.31 and pOH greater than 6.31, whereas basic solutions exhibit pH greater than 6.31 and pOH less than 6.31. This distinction can be important when studying certain processes that occur at other temperatures, such as enzyme reactions in warm-blooded organisms at a temperature around 36–40 °C. Unless otherwise noted, references to pH values are presumed to be those at 25 °C (the table below).

**Summary of Relations for Acidic, Basic and Neutral Solutions**

| Classification | Relative Ion Concentrations | pH at 25 °C |
|---|---|---|
| acidic | $[\ce{H3O+}] > [\ce{OH-}]$ | pH < 7 |
| neutral | $[\ce{H3O+}] = [\ce{OH-}]$ | pH = 7 |
| basic | $[\ce{H3O+}] < [\ce{OH-}]$ | pH > 7 |

The figure below shows the relationships between [H₃O⁺], [OH⁻], pH, and pOH for solutions classified as acidic, basic, and neutral.

{{< mediafigure src="chemistry/CNX_Chem_14_02_phscale" kind="diagram" eager="true" alt="A chart with a column of [H₃O⁺] (M) from 10¹ down to 10⁻¹⁵, a column of [OH⁻] (M) from 10⁻¹⁵ up to 10¹, a pH column from −1 to 15, and a pOH column from 15 to −1, one row per power of ten, the row of 10⁻⁷, pH 7, and pOH 7 shaded beige. A Sample Solution column has a vertical scale with a tick at each row and arrows to it from common solutions, 1 M HCl at the top and 1 M NaOH near the bottom, and a double-headed arrow, red at the top labeled acidic, blue at the bottom labeled basic, and labeled neutral at the shaded row." longdesc="Header row, left to right: [H₃O⁺] (M), [OH⁻] (M), pH, pOH, Sample Solution. Seventeen rows follow, top to bottom: [H₃O⁺] 10¹, [OH⁻] 10⁻¹⁵, pH −1, pOH 15; then 10⁰ or 1, 10⁻¹⁴, 0, 14; and so on, [H₃O⁺] falling and [OH⁻] rising by one power of ten in each row, to 10⁻¹⁵, 10¹, 15, −1. The row of 10⁻⁷, 10⁻⁷, 7, 7 is shaded beige across the chart. In the Sample Solution column a vertical line has a tick at the level of each row, and arrows point to it from labels on its right, top to bottom: 1 M HCl at pH 0; gastric juice between pH 1 and 2; lime juice at pH 2; 1 M CH₃CO₂H (vinegar) between 2 and 3; stomach acid just above the pH 3 tick; wine between 3 and 4; orange juice just past 4; coffee at about 5; rain water between 5 and 6; pure water at pH 7, in the beige row; blood just past 7; ocean water at about 8; baking soda between 8 and 9; Milk of Magnesia between 10 and 11; household ammonia, NH₃, just short of 12; bleach between 12 and 13; and 1 M NaOH at pH 14. To the right, a double-headed vertical arrow shades from red at its top, labeled acidic, through purple to blue at its bottom, labeled basic; where it crosses the beige row it has a white bar, labeled neutral." >}}
The pH and pOH scales represent concentrations of H₃O⁺ and OH⁻, respectively. The pH and pOH values of some common substances at 25 °C are shown in this chart.
{{< /mediafigure >}}

**Example.** *Calculation of pH from [H₃O⁺].* What is the pH of stomach acid, a solution of HCl with a hydronium ion concentration of $1.2 \times 10^{-3}$ *M*?

**Solution.**

$$\begin{aligned}
\text{pH} &= -\log[\ce{H3O+}] \\
&= -\log(1.2 \times 10^{-3}) \\
&= -(-2.92) = 2.92
\end{aligned}$$

(The use of logarithms is explained in [Appendix B](/physical-sciences/chemistry/appendices/b-essential-mathematics/). When taking the log of a value, keep as many decimal places in the result as there are significant figures in the value.)

{{< fillin
  question="Water exposed to air contains carbonic acid, H₂CO₃, due to the reaction between carbon dioxide and water: $\ce{CO2(aq) + H2O(l) <=> H2CO3(aq)}$. Air-saturated water has a hydronium ion concentration caused by the dissolved CO₂ of $2.0 \times 10^{-6}$ *M*, about 20 times larger than that of pure water. Calculate the pH of the solution at 25 °C. Enter the pH."
  answer="5.70"
  answerForm="decimal-places:2 last-digit:0"
  answerDisplay="$5.70$"
  hint="Use the definition of pH, and the rule for decimal places that the example above states."
>}}

**Example.** *Calculation of Hydronium Ion Concentration from pH.* Calculate the hydronium ion concentration of blood, the pH of which is 7.3.

**Solution.**

$$\begin{aligned}
\text{pH} &= -\log[\ce{H3O+}] = 7.3 \\
\log[\ce{H3O+}] &= -7.3 \\
[\ce{H3O+}] &= 10^{-7.3} \quad \text{or} \quad [\ce{H3O+}] = \text{antilog of } {-7.3} \\
[\ce{H3O+}] &= 5 \times 10^{-8}\ M
\end{aligned}$$

(On a calculator take the antilog, or the “inverse” log, of −7.3, or calculate $10^{-7.3}$.)

{{< fillin
  question="Calculate the hydronium ion concentration of a solution with a pH of −1.07. Enter the hydronium ion concentration in mol/L."
  answer="12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$12\ \text{mol/L}$"
  hint="Rearrange the definition of pH for the hydronium ion concentration, as the example above does."
>}}

{{< callout type="info" >}}
**How Sciences Interconnect.** *Environmental Science.*

Normal rainwater has a pH between 5 and 6 due to the presence of dissolved CO₂ which forms carbonic acid:

$$\begin{aligned}
&\ce{H2O(l) + CO2(g) -> H2CO3(aq)} \\
&\ce{H2CO3(aq) <=> H+(aq) + HCO3-(aq)}
\end{aligned}$$

Acid rain is rainwater that has a pH of less than 5, due to a variety of nonmetal oxides, including CO₂, SO₂, SO₃, NO, and NO₂ being dissolved in the water and reacting with it to form not only carbonic acid, but sulfuric acid and nitric acid. The formation and subsequent ionization of sulfuric acid are shown here:

$$\begin{aligned}
&\ce{H2O(l) + SO3(g) -> H2SO4(aq)} \\
&\ce{H2SO4(aq) -> H+(aq) + HSO4-(aq)}
\end{aligned}$$

Carbon dioxide is naturally present in the atmosphere because most organisms produce it as a waste product of metabolism. Carbon dioxide is also formed when fires release carbon stored in vegetation or fossil fuels. Sulfur trioxide in the atmosphere is naturally produced by volcanic activity, but it also originates from burning fossil fuels, which have traces of sulfur, and from the process of “roasting” ores of metal sulfides in metal-refining processes. Oxides of nitrogen are formed in internal combustion engines where the high temperatures make it possible for the nitrogen and oxygen in air to chemically combine.

Acid rain is a particular problem in industrial areas where the products of combustion and smelting are released into the air without being stripped of sulfur and nitrogen oxides. In North America and Europe until the 1980s, it was responsible for the destruction of forests and freshwater lakes, when the acidity of the rain actually killed trees, damaged soil, and made lakes uninhabitable for all but the most acid-tolerant species. Acid rain also corrodes statuary and building facades that are made of marble and limestone (shown in the figure below). Regulations limiting the amount of sulfur and nitrogen oxides that can be released into the atmosphere by industry and automobiles have reduced the severity of acid damage to both natural and manmade environments in North America and Europe. It has also been a problem in industrial areas of China and India.

For further information on acid rain, visit this [website](http://openstax.org/l/16EPA) hosted by the US Environmental Protection Agency.

{{< mediafigure src="chemistry/CNX_Chem_14_02_AcidRain" kind="photo" alt="Two photographs, labeled (a) and (b). (a) Looking up at treetops against a blue sky with a white cloud: several trees in the middle are bare, pale gray, and leafless, standing among dark green conifers. (b) A close view of a weathered stone carving: the head and shoulders of a man with tied-back hair and a ruffled collar, his face streaked with dark stains, and behind him the profile of a figure in a crested helmet." >}}
(a) Acid rain makes trees more susceptible to drought and insect infestation, and depletes nutrients in the soil. (b) It also corrodes statues that are carved from marble or limestone. (credit a: modification of work by Chris M Morris; credit b: modification of work by “Eden, Janine and Jim”/Flickr)
{{< /mediafigure >}}

*Source note:* the source calls acid rain a growing problem in both countries. Sulfur dioxide emissions, its main cause, have not grown in both: “Since 2007, emissions in China have declined by 75% while those in India have increased by 50%” (C. Li and others, *Scientific Reports* 7, 2017, [doi:10.1038/s41598-017-14639-8](https://doi.org/10.1038/s41598-017-14639-8)).
{{< /callout >}}

**Example.** *Calculation of pOH.* What are the pOH and the pH of a 0.0125-*M* solution of potassium hydroxide, KOH?

**Solution.** Potassium hydroxide is a highly soluble ionic compound and completely dissociates when dissolved in dilute solution, yielding $[\ce{OH-}]$ = 0.0125 *M*:

$$\begin{aligned}
\text{pOH} &= -\log[\ce{OH-}] = -\log 0.0125 \\
&= -(-1.903) = 1.903
\end{aligned}$$

The pH can be found from the pOH:

$$\begin{aligned}
\text{pH} + \text{pOH} &= 14.00 \\
\text{pH} &= 14.00 - \text{pOH} = 14.00 - 1.903 = 12.10
\end{aligned}$$

{{< fillin
  question="The hydronium ion concentration of vinegar is approximately $4 \times 10^{-3}$ *M*. What are the corresponding values of pOH and pH? Enter the pOH."
  answer="11.6"
  answerForm="decimal-places:1 last-digit:0"
  answerDisplay="$11.6$"
  hint="Use the definition of pH, then the relation between pH and pOH at 25 °C."
>}}

{{< fillin
  question="The hydronium ion concentration of vinegar is approximately $4 \times 10^{-3}$ *M*. What are the corresponding values of pOH and pH? Enter the pH."
  answer="2.4"
  answerForm="decimal-places:1 last-digit:0"
  answerDisplay="$2.4$"
  hint="Use the definition of pH, then the relation between pH and pOH at 25 °C."
>}}

The acidity of a solution is typically assessed experimentally by measurement of its pH. The pOH of a solution is not usually measured, as it is easily calculated from an experimentally determined pH value. The pH of a solution can be directly measured using a pH meter (shown in the figure below).

{{< mediafigure src="chemistry/CNX_Chem_14_02_pHMeter" kind="photo" alt="Two photographs, labeled (a) and (b). (a) On a counter, a teal and white benchtop meter labeled 781 pH/Ion Meter, its screen reading pH 7.053, is wired to an electrode held on a stand in a beaker of blue liquid, which sits on a stirrer labeled 801 Stirrer. (b) A red handheld meter labeled Checker by HANNA, its screen reading pH 10.33, set into the neck of a clear bottle." >}}
(a) A research-grade pH meter used in a laboratory can have a resolution of 0.001 pH units, an accuracy of ± 0.002 pH units, and may cost in excess of \$1000. (b) A portable pH meter has lower resolution (0.01 pH units), lower accuracy (± 0.2 pH units), and a far lower price tag. (credit b: modification of work by Jacopo Werther)
{{< /mediafigure >}}

The pH of a solution may also be visually estimated using colored indicators (shown in the figure below). The acid-base equilibria that enable use of these indicator dyes for pH measurements are described in a later section of this chapter ([Section 14.7 Acid-Base Titrations](/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations/)).

{{< mediafigure src="chemistry/CNX_Chem_14_02_indicator" kind="photo" alt="Two photographs, labeled (a) and (b). (a) Eight vials of colored liquid in a row, labeled, left to right: 0.10 M HCl, red; 0.10 M CH₃COOH, orange; 0.1 M NH₄Cl, yellow-orange; deionized water, yellow; 0.10 M KCl, yellow; 0.10 M aniline, green; 0.10 NH₃(aq), blue; and 0.10 M NaOH, dark blue. (b) A card of pHydrion Papers, 1 to 12, with a color chart of red and orange squares for pH 1 to 6 and dark squares for pH 7 to 12; a card of indicator strips for pH 0 to 14 with four rows of colored squares under the numbers 7 to 14; and orange test strips lying in front." >}}
(a) A solution containing a dye mixture, called universal indicator, takes on different colors depending upon its pH. (b) Convenient test strips, called pH paper, contain embedded indicator dyes that yield pH-dependent color changes on contact with aqueous solutions. (credit: modification of work by Sahar Atwa)
{{< /mediafigure >}}

## Summary

- Concentrations of hydronium and hydroxide ions in aqueous media are often represented as logarithmic pH and pOH values, respectively. At 25 °C, the autoionization equilibrium for water requires the sum of pH and pOH to equal 14 for any aqueous solution. The relative concentrations of hydronium and hydroxide ion in a solution define its status as acidic ($[\ce{H3O+}] > [\ce{OH-}]$), basic ($[\ce{H3O+}] < [\ce{OH-}]$), or neutral ($[\ce{H3O+}] = [\ce{OH-}]$). At 25 °C, a pH < 7 indicates an acidic solution, a pH > 7 a basic solution, and a pH = 7 a neutral solution.

## Key equations

- $\text{pH} = -\log[\ce{H3O+}]$
- $\text{pOH} = -\log[\ce{OH-}]$
- $[\ce{H3O+}] = 10^{-\text{pH}}$
- $[\ce{OH-}] = 10^{-\text{pOH}}$
- $\text{pH} + \text{pOH} = \text{p}K_\text{w} = 14.00$ at 25 °C

## Key terms

- **acidic** — a solution in which $[\ce{H3O+}] > [\ce{OH-}]$.
- **basic** — a solution in which $[\ce{H3O+}] < [\ce{OH-}]$.
- **neutral** — describes a solution in which $[\ce{H3O+}] = [\ce{OH-}]$.
- **pH** — logarithmic measure of the concentration of hydronium ions in a solution.
- **pOH** — logarithmic measure of the concentration of hydroxide ions in a solution.

## Practice

### Explain the characterization of aqueous solutions as acidic, basic, or neutral

{{< selfcheck question="Explain why a sample of pure water at 40 °C is neutral even though [H₃O⁺] = $1.7 \times 10^{-7}$ *M*. $K_\text{w}$ is $2.9 \times 10^{-14}$ at 40 °C." hint="Recall what defines a neutral solution, and write the ion-product expression for pure water." >}}
In a neutral solution $[\ce{H3O+}] = [\ce{OH-}]$. At 40 °C, $[\ce{H3O+}] = [\ce{OH-}] = (2.9 \times 10^{-14})^{1/2} = 1.7 \times 10^{-7}$.
===CHECKS===
in a neutral solution [H₃O⁺] = [OH⁻]
at 40 °C, [H₃O⁺] = [OH⁻]
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one number: the source’s answer misprints the stem’s ionization constant.

{{< multiplechoice
  question="Which term does the following statement describe? “A solution in which $[\ce{H3O+}] < [\ce{OH-}]$.”"
  answer="basic"
  hint="Reread the opening paragraph of the section, which names each kind of solution by its relative concentrations of hydronium and hydroxide ions."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

### Express hydronium and hydroxide ion concentrations on the pH and pOH scales

{{< fillin
  question="The ionization constant for water ($K_\text{w}$) is $9.311 \times 10^{-14}$ at 60 °C. Calculate [H₃O⁺], [OH⁻], pH, and pOH for pure water at 60 °C. Enter the hydronium ion concentration in mol/L."
  answer="3.051\times10^{-7}"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$3.051 \times 10^{-7}\ \text{mol/L}$"
  hint="Write the ion-product expression for pure water, and ask what makes a solution neutral; then use the definitions of pH and pOH."
>}}

{{< fillin
  question="The ionization constant for water ($K_\text{w}$) is $9.311 \times 10^{-14}$ at 60 °C. Calculate [H₃O⁺], [OH⁻], pH, and pOH for pure water at 60 °C. Enter the hydroxide ion concentration in mol/L."
  answer="3.051\times10^{-7}"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$3.051 \times 10^{-7}\ \text{mol/L}$"
  hint="Write the ion-product expression for pure water, and ask what makes a solution neutral; then use the definitions of pH and pOH."
>}}

{{< fillin
  question="The ionization constant for water ($K_\text{w}$) is $9.311 \times 10^{-14}$ at 60 °C. Calculate [H₃O⁺], [OH⁻], pH, and pOH for pure water at 60 °C. Enter the pH."
  answer="6.5155"
  accept="6.5156"
  answerForm="decimal-places:4 last-digit:0"
  answerDisplay="$6.5155$"
  hint="Write the ion-product expression for pure water, and ask what makes a solution neutral; then use the definitions of pH and pOH."
>}}

{{< fillin
  question="The ionization constant for water ($K_\text{w}$) is $9.311 \times 10^{-14}$ at 60 °C. Calculate [H₃O⁺], [OH⁻], pH, and pOH for pure water at 60 °C. Enter the pOH."
  answer="6.5155"
  accept="6.5156"
  answerForm="decimal-places:4 last-digit:0"
  answerDisplay="$6.5155$"
  hint="Write the ion-product expression for pure water, and ask what makes a solution neutral; then use the definitions of pH and pOH."
>}}

*Source note:* the answers graded for the pH and the pOH above are not the ones the source prints for this exercise; the source’s values are worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="Calculate the hydronium ion concentration and the hydroxide ion concentration in lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number. Enter the hydronium ion concentration in mol/L."
  answer="1\times10^{-2}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1 \times 10^{-2}\ \text{mol/L}$"
  hint="Read the pH where the arrow from lime juice meets the scale in the figure, then use the relations among pH, pOH, and the two concentrations."
>}}

{{< fillin
  question="Calculate the hydronium ion concentration and the hydroxide ion concentration in lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number. Enter the hydroxide ion concentration in mol/L."
  answer="1\times10^{-12}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1 \times 10^{-12}\ \text{mol/L}$"
  hint="Read the pH where the arrow from lime juice meets the scale in the figure, then use the relations among pH, pOH, and the two concentrations."
>}}

{{< fillin
  question="The hydroxide ion concentration in household ammonia is $3.2 \times 10^{-3}$ *M* at 25 °C. What is the concentration of hydronium ions in the solution? Enter the hydronium ion concentration in mol/L."
  answer="3.1\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.1 \times 10^{-12}\ \text{mol/L}$"
  hint="Use the ion-product constant for water at 25 °C."
>}}

### Perform calculations relating pH and pOH

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.000259 *M* HClO₄. Enter the pH."
  answer="3.587"
  answerForm="decimal-places:3 last-digit:0"
  answerDisplay="$3.587$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.000259 *M* HClO₄. Enter the pOH."
  answer="10.41"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$10.41$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.21 *M* NaOH. Enter the pOH."
  answer="0.68"
  answerForm="decimal-places:2 last-digit:0"
  answerDisplay="$0.68$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.21 *M* NaOH. Enter the pH."
  answer="13.32"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$13.32$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.000071 *M* Ba(OH)₂. Enter the pOH."
  answer="3.85"
  answerForm="decimal-places:2 last-digit:0"
  answerDisplay="$3.85$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 0.000071 *M* Ba(OH)₂. Enter the pH."
  answer="10.15"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$10.15$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 2.5 *M* KOH. Enter the pOH."
  answer="-0.40"
  answerForm="decimal-places:2 last-digit:0"
  answerDisplay="$-0.40$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

{{< fillin
  question="Calculate the pH and the pOH of the following solution at 25 °C for which the substance ionizes completely: 2.5 *M* KOH. Enter the pH."
  answer="14.40"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$14.40$"
  hint="Find the concentration of hydronium or hydroxide ion that the completely ionized substance gives, then use the definitions of pH and pOH and the relation between them at 25 °C."
>}}

*Source note:* the answers graded for the pOH of the HClO₄ solution and the pH of the KOH solution above are written to the number of significant figures their data give, which is not the number the source prints.

{{< fillin
  question="What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52? Enter the hydronium ion concentration in mol/L."
  answer="3.0\times10^{-7}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.0 \times 10^{-7}\ \text{mol/L}$"
  hint="Use the relation between pH and the hydronium ion concentration, and the relation between pH and pOH at 25 °C."
>}}

{{< fillin
  question="What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52? Enter the hydroxide ion concentration in mol/L."
  answer="3.3\times10^{-8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.3 \times 10^{-8}\ \text{mol/L}$"
  hint="Use the relation between pH and the hydronium ion concentration, and the relation between pH and pOH at 25 °C."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 14.2: pH and pOH](https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the four figures re-encoded as WebP, the chart of the pH and pOH scales marked as a diagram and given an extended description, and every alt text written from the image (among other differences, the source alt of the chart runs its pH column to 14 where the chart runs it to 15, places 1 M NaOH at pH 0 where its arrow is at pH 14, and leaves out orange juice, rain water, ocean water, baking soda, and bleach; the source alt of the indicator photograph labels the blue vial “0.10 M NH4Cl (aq)” where the label reads “0.10 NH3(aq)”); the source’s equations typeset as KaTeX math and the quantity symbol $K_\text{w}$ set as math, the pairs of equations that the source prints one under the other set as aligned rows, and every relation between concentrations, pH, and pOH in the text, the table, the Summary, the Key terms, and a model answer set as math; each reference to another section of this book linked to that section’s page, the two references to the first worked example of Section 14.1 Brønsted-Lowry Acids and Bases naming the example by its title, and its “Check Your Learning” exercise named as the exercise that follows the example, since the linked page prints no such label, and the reference to a later section of this chapter followed by the section meant, Section 14.7 Acid-Base Titrations, linked to it; the reference to Appendix B linked to its page in this book; cross-references to the table and the figures written as “the table below” and “shown in the figure below”; the table that summarizes the relations for each kind of solution transcribed as a Markdown table with its title as a bold line above it; the Environmental Science feature box set as a callout; the box’s statement that acid rain is now a growing problem in both China and India corrected, with a Source note citing emissions data that show it has not grown in both; the caption’s “It also is corrodes” corrected to “It also corrodes”; the five key equations listed as inline math; the three worked examples set as prose, each followed by its Check Your Learning as interactive fill-ins (four in all, the vinegar example’s one per value), the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and, for a concentration, its unit, whose answer display writes the unit as mol/L where the source’s answers print *M*; the 6 end-of-section exercises the source keys adapted into the interactive Practice block as 18 items, 17 fill-ins, one per quantity the printed answer gives, and 1 self-check carrying the source solution as its model answer with rubric checkpoints; a sentence added after each Practice fill-in’s stem naming the quantity to enter and, for a concentration, its unit, whose answer display writes the unit as mol/L where the source’s answers print *M*; the lead-in of the exercise on solutions that ionize completely restated in the singular for its one solution (“the following solution”, “the substance ionizes”); the lime-juice exercise’s reference to the figure written as “the figure of the pH and pOH scales above”, with “Read the pH to the nearest whole number.” added to its stems; four keys corrected, with a Source note for each exercise: the pH and the pOH of pure water at 60 °C, keyed to the value the stem’s data give carried unrounded, where the source’s values are worked from a rounded intermediate result, and the pOH of the perchloric acid solution and the pH of the potassium hydroxide solution, each written to the number of significant figures its data give, which is not the number the source prints; the model answer of the 40 °C exercise printed with the stem’s ionization constant, with a Source note, where the source’s answer misprints it; the household-ammonia exercise keyed as the hydronium ion concentration the stem asks for, where the source’s answer labels the same value as the hydroxide ion concentration; and the 5 exercises the source prints no answer for are omitted; and, since the first objective’s only keyed exercise is a self-check, one multiple-choice item added in its group that quotes a Key-terms definition and offers the three classifications the opening paragraph defines; “these two ion concentration” corrected to “these two ion concentrations”, “20-times larger” to “20 times larger”, and “autoprotolysis” in the Summary written “autoionization”, the name Section 14.1 defines; and the second logarithm of the relation between $\text{p}K_\text{w}$, pH, and pOH set in parentheses after its plus sign; the relations between pH and 7 in the table and the Summary set as text.</small>
