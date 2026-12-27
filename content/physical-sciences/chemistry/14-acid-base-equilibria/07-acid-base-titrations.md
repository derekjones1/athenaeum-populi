---
title: Acid-Base Titrations
description: >-
  Titration curves for strong and weak acids, the pH at the stages of a
  titration, and how acid-base indicators are chosen to detect an end point
  — adapted from OpenStax Chemistry 2e, Section 14.7.
source_section: "14.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Interpret titration curves for strong and weak acid-base systems
- Compute sample pH at important stages of a titration
- Explain the function of acid-base indicators
{{< /callout >}}

As seen in the chapter on the stoichiometry of chemical reactions ([Section 4.5 Quantitative Chemical Analysis](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/05-quantitative-chemical-analysis/)), titrations can be used to quantitatively analyze solutions for their acid or base concentrations. In this section, we will explore the underlying chemical equilibria that make acid-base titrimetry a useful analytical technique.

## Titration Curves

A **titration curve** is a plot of some solution property versus the amount of added titrant. For acid-base titrations, solution pH is a useful property to monitor because it varies predictably with the solution composition and, therefore, may be used to monitor the titration’s progress and detect its end point. The following example exercise demonstrates the computation of pH for a titration solution after additions of several specified titrant volumes. The first example involves a strong acid titration that requires only stoichiometric calculations to derive the solution pH. The second example addresses a weak acid titration requiring equilibrium calculations.

**Example.** *Calculating pH for Titration Solutions: Strong Acid/Strong Base.* A titration is carried out for 25.00 mL of 0.100 *M* HCl (strong acid) with 0.100 *M* of a strong base NaOH (the titration curve is shown in the figure of titration curves below). Calculate the pH at these volumes of added base solution:

(a) 0.00 mL

(b) 12.50 mL

(c) 25.00 mL

(d) 37.50 mL

**Solution.** (a) Titrant volume = 0 mL. The solution pH is due to the acid ionization of HCl. Because this is a strong acid, the ionization is complete and the hydronium ion molarity is 0.100 *M*. The pH of the solution is then

$$\text{pH} = -\log(0.100) = 1.000$$

(b) Titrant volume = 12.50 mL. Since the acid sample and the base titrant are both monoprotic and equally concentrated, this titrant addition involves less than a stoichiometric amount of base, and so it is completely consumed by reaction with the excess acid in the sample. The concentration of acid remaining is computed by subtracting the consumed amount from the initial amount and then dividing by the solution volume:

$$\begin{aligned}
[\ce{H3O+}] &= \frac{n(\ce{H+})}{V} \\[6pt]
&= \frac{0.002500\ \text{mol} \times (1{,}000\ \text{mL}/1\ \text{L}) - 0.100\ M \times 12.50\ \text{mL}}{25.00\ \text{mL} + 12.50\ \text{mL}} \\[6pt]
&= 0.0333\ M
\end{aligned}$$

(c) Titrant volume = 25.00 mL. This titrant addition involves a stoichiometric amount of base (the *equivalence point*), and so only products of the neutralization reaction are in solution (water and NaCl). Neither the cation nor the anion of this salt undergoes acid-base ionization; the only process generating hydronium ions is the autoionization of water. The solution is neutral, having a pH = 7.00.

(d) Titrant volume = 37.50 mL. This involves the addition of titrant in excess of the equivalence point. The solution pH is then calculated using the concentration of hydroxide ion:

$$n(\ce{OH-})_0 > n(\ce{H+})_0$$

$$\begin{aligned}
[\ce{OH-}] &= \frac{n(\ce{OH-})}{V} \\[6pt]
&= \frac{0.100\ M \times 37.50\ \text{mL} - 0.002500\ \text{mol} \times (1{,}000\ \text{mL}/1\ \text{L})}{25.00\ \text{mL} + 37.50\ \text{mL}} \\[6pt]
&= 0.0200\ M
\end{aligned}$$

$$\begin{aligned}
\text{pH} &= 14.00 - \text{pOH} = 14.00 + \log([\ce{OH-}]) \\
&= 14.00 + \log(0.0200) = 12.30
\end{aligned}$$

{{< fillin
  question="Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL. Enter the pH at 0.00 mL of added base."
  answer="1.000"
  answerForm="decimal-places:3 last-digit:0"
  answerDisplay="$1.000$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage."
>}}

{{< fillin
  question="Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL. Enter the pH at 15.0 mL of added base."
  answer="1.512"
  accept="1.511"
  answerForm="decimal-places:3 last-digit:0"
  answerDisplay="$1.512$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage."
>}}

*Source note:* the answer graded here is not the one the source prints for the pH at 15.0 mL of added base; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL. Enter the pH at 25.0 mL of added base."
  answer="7.00"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$7.00$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage."
>}}

{{< fillin
  question="Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL. Enter the pH at 40.0 mL of added base."
  answer="12.52"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$12.52$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage."
>}}

*Source note:* the answers graded for the pH at 25.0 mL and 40.0 mL of added base above are written to the number of significant figures their data give, which is not the number the source prints.

**Example.** *Titration of a Weak Acid with a Strong Base.* Consider the titration of 25.00 mL of 0.100 *M* CH₃CO₂H with 0.100 *M* NaOH. The reaction can be represented as:

$$\ce{CH3CO2H + OH- -> CH3CO2- + H2O}$$

Calculate the pH of the titration solution after the addition of the following volumes of NaOH titrant:

(a) 0.00 mL

(b) 25.00 mL

(c) 12.50 mL

(d) 37.50 mL

**Solution.** (a) The initial pH is computed for the acetic acid solution in the usual ICE approach:

$$K_\text{a} = \frac{[\ce{H3O+}][\ce{CH3CO2-}]}{[\ce{CH3CO2H}]} \approx \frac{[\ce{H3O+}]^2}{[\ce{CH3CO2H}]_0}$$

and

$$\begin{aligned}
[\ce{H3O+}] &= \sqrt{K_\text{a} \times [\ce{CH3CO2H}]} \\
&= \sqrt{1.8 \times 10^{-5} \times 0.100} = 1.3 \times 10^{-3}
\end{aligned}$$

$$\text{pH} = -\log(1.34 \times 10^{-3}) = 2.87$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

(b) The acid and titrant are both monoprotic and the sample and titrant solutions are equally concentrated; thus, this volume of titrant represents the equivalence point. Unlike the strong-acid example above, however, the reaction mixture in this case contains a weak conjugate base (acetate ion). The solution pH is computed considering the base ionization of acetate, which is present at a concentration of

$$\frac{0.00250\ \text{mol}}{0.0500\ \text{L}} = 0.0500\ M\ \ce{CH3CO2-}$$

Base ionization of acetate is represented by the equation

$$\ce{CH3CO2-(aq) + H2O(l) <=> CH3CO2H(aq) + OH-(aq)}$$

$$\begin{aligned}
K_\text{b} &= \frac{[\ce{H+}][\ce{OH-}]}{K_\text{a}} = \frac{K_\text{w}}{K_\text{a}} \\[6pt]
&= \frac{1.0 \times 10^{-14}}{1.8 \times 10^{-5}} = 5.6 \times 10^{-10}
\end{aligned}$$

Assuming $x$ ≪ 0.0500, the pH may be calculated via the usual ICE approach: $K_\text{b} = x^2/(0.0500\ M)$

$$x = [\ce{OH-}] = 5.3 \times 10^{-6}$$

$$\text{pOH} = -\log(5.27 \times 10^{-6}) = 5.28$$

$$\text{pH} = 14.00 - 5.28 = 8.72$$

Note that the pH at the equivalence point of this titration is significantly greater than 7, as expected when titrating a weak acid with a strong base.

(c) Titrant volume = 12.50 mL. This volume represents one-half of the stoichiometric amount of titrant, and so one-half of the acetic acid has been neutralized to yield an equivalent amount of acetate ion. The concentrations of these conjugate acid-base partners, therefore, are equal. A convenient approach to computing the pH is use of the Henderson-Hasselbalch equation:

$$\begin{aligned}
\text{pH} &= \text{p}K_\text{a} + \log\frac{[\text{Base}]}{[\text{Acid}]} = -\log(K_\text{a}) + \log\frac{[\ce{CH3CO2-}]}{[\ce{CH3CO2H}]} \\[6pt]
&= -\log(1.8 \times 10^{-5}) + \log(1)
\end{aligned}$$

$$\text{pH} = -\log(1.8 \times 10^{-5}) = 4.74$$

($\text{pH} = \text{p}K_\text{a}$ at the half-equivalence point in a titration of a weak acid)

(d) Titrant volume = 37.50 mL. This volume represents a stoichiometric excess of titrant, and a reaction solution containing both the titration product, acetate ion, and the excess strong titrant. In such solutions, the solution pH is determined primarily by the amount of excess strong base:

$$[\ce{OH-}] = \frac{(0.003750\ \text{mol} - 0.00250\ \text{mol})}{0.06250\ \text{L}} = 2.00 \times 10^{-2}\ M$$

$$\begin{aligned}
\text{pOH} &= -\log(2.00 \times 10^{-2}) = 1.70, \text{ and} \\
\text{pH} &= 14.00 - 1.70 = 12.30
\end{aligned}$$

{{< fillin
  question="Calculate the pH for the weak acid/strong base titration between 50.0 mL of 0.100 *M* HCOOH(*aq*) (formic acid) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 30.0 mL. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH at 0.00 mL of added base."
  answer="2.37"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$2.37$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage, with the ionization constant of formic acid from Appendix H; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH for the weak acid/strong base titration between 50.0 mL of 0.100 *M* HCOOH(*aq*) (formic acid) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 30.0 mL. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH at 15.0 mL of added base."
  answer="3.92"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$3.92$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage, with the ionization constant of formic acid from Appendix H; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH for the weak acid/strong base titration between 50.0 mL of 0.100 *M* HCOOH(*aq*) (formic acid) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 30.0 mL. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH at 25.0 mL of added base."
  answer="8.28"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$8.28$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage, with the ionization constant of formic acid from Appendix H; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

*Source note:* the answer graded here is not the one the source prints for the pH at 25.0 mL of added base; the source’s value does not follow from the stem’s and [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/)’s data.

{{< fillin
  question="Calculate the pH for the weak acid/strong base titration between 50.0 mL of 0.100 *M* HCOOH(*aq*) (formic acid) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 30.0 mL. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH at 30.0 mL of added base."
  answer="12.10"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$12.10$"
  hint="Find the amounts of acid and base present at this volume, decide which stage of the titration it is, and work as the example above does for that stage, with the ionization constant of formic acid from Appendix H; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

Performing additional calculations similar to those in the preceding example permits a more full assessment of titration curves. A summary of pH/volume data pairs for the strong and weak acid titrations is provided in the table below and plotted as titration curves in the figure below the table. A comparison of these two curves illustrates several important concepts that are best addressed by identifying the four stages of a titration:

- **initial state** (added titrant volume = 0 mL): pH is determined by the acid being titrated; because the two acid samples are equally concentrated, the weak acid will exhibit a greater initial pH
- **pre-equivalence point** (0 mL < $V$ < 25 mL): solution pH increases gradually and the acid is consumed by reaction with added titrant; composition includes unreacted acid and the reaction product, its conjugate base
- **equivalence point** ($V$ = 25 mL): a drastic rise in pH is observed as the solution composition transitions from acidic to either neutral (for the strong acid sample) or basic (for the weak acid sample), with pH determined by ionization of the conjugate base of the acid
- **postequivalence point** ($V$ > 25 mL): pH is determined by the amount of excess strong base titrant added; since both samples are titrated with the same titrant, both titration curves appear similar at this stage.

**pH Values in the Titrations of a Strong Acid and of a Weak Acid**

| Volume of 0.100 *M* NaOH Added (mL) | Moles of NaOH Added | pH, 0.100 *M* HCl\* | pH, 0.100 *M* CH₃CO₂H† |
|---|---|---|---|
| 0.0 | 0.0 | 1.00 | 2.87 |
| 5.0 | 0.00050 | 1.18 | 4.14 |
| 10.0 | 0.00100 | 1.37 | 4.57 |
| 15.0 | 0.00150 | 1.60 | 4.92 |
| 20.0 | 0.00200 | 1.95 | 5.35 |
| 22.0 | 0.00220 | 2.19 | 5.61 |
| 24.0 | 0.00240 | 2.69 | 6.12 |
| 24.5 | 0.00245 | 3.00 | 6.43 |
| 24.9 | 0.00249 | 3.70 | 7.14 |
| 25.0 | 0.00250 | 7.00 | 8.72 |
| 25.1 | 0.00251 | 10.30 | 10.30 |
| 25.5 | 0.00255 | 11.00 | 11.00 |
| 26.0 | 0.00260 | 11.29 | 11.29 |
| 28.0 | 0.00280 | 11.75 | 11.75 |
| 30.0 | 0.00300 | 11.96 | 11.96 |
| 35.0 | 0.00350 | 12.22 | 12.22 |
| 40.0 | 0.00400 | 12.36 | 12.36 |
| 45.0 | 0.00450 | 12.46 | 12.46 |
| 50.0 | 0.00500 | 12.52 | 12.52 |

\* Titration of 25.00 mL of 0.100 *M* HCl (0.00250 mol of HCl) with 0.100 *M* NaOH.

† Titration of 25.00 mL of 0.100 *M* CH₃CO₂H (0.00250 mol of CH₃CO₂H) with 0.100 *M* NaOH.

*Source note:* three values of the table are corrected. In the hydrochloric acid column the source prints 2.20 at 22.0 mL, which follows from the hydronium ion concentration rounded before its logarithm is taken; worked with the digits carried, the value is 2.19. In the acetic acid column the source prints 6.13 at 24.0 mL and 6.44 at 24.5 mL, which follow from a $\text{p}K_\text{a}$ rounded to 4.745 before it is used; worked from $K_\text{a}$ = $1.8 \times 10^{-5}$ with the digits carried, as the example above works its half-equivalence point, the two values are 6.12 and 6.43.

{{< mediafigure src="chemistry/CNX_Chem_14_07_titration" kind="diagram" eager="true" alt="Two graphs side by side, labeled (a) and (b), each plotting pH, 0 to 14, against volume of 0.100 M NaOH added, 0 to 50 mL, on a grid. (a) Titration of Strong Acid: a red-orange curve starts just below pH 1, rises slowly to about 2 at 20 mL, climbs almost straight up at 25 mL from about 3 to about 11, and levels off near 12.4. (b) Titration of Weak Acid: the curve starts at pH 3, rises to about 4.7 at 10 mL and 5.5 at 20 mL, climbs almost straight up at 25 mL, and levels off near 12.6. Each steep stretch has a labeled dot." longdesc="Both graphs have a vertical axis labeled pH, marked 0 to 14 in steps of 1, and a horizontal axis labeled Volume of 0.100 M NaOH added (mL), marked 0 to 50 in steps of 5, with a grid line at each mark. Graph (a), on the left, is titled Titration of Strong Acid. Its curve starts just below pH 1 at 0 mL, is about 1.2 at 10 mL, about 1.5 at 15 mL, about 1.9 at 20 mL, and about 2.7 at 24 mL; at 25 mL it climbs almost vertically from about 3 to about 10.5, then bends to about 12 at 30 mL and flattens, reaching about 12.4 at 50 mL. A black dot on the vertical stretch at pH 7 has a line to the label Equivalence point pH, 7.00. Graph (b), on the right, is titled Titration of Weak Acid. Its curve starts at pH 3 at 0 mL, rises quickly to about 4.2 at 5 mL, then gently through about 4.7 at 10 mL, 5.0 at 15 mL, 5.5 at 20 mL, and 6.5 at 24 mL; at 25 mL it climbs almost vertically to about 11.5, then bends to about 12.1 at 30 mL and flattens, reaching about 12.6 at 50 mL. A black dot on the vertical stretch at about pH 8.7 has a line up and to the right to the label Equivalence point pH, 8.72." >}}
(a) The titration curve for the titration of 25.00 mL of 0.100 *M* HCl (strong acid) with 0.100 *M* NaOH (strong base) has an equivalence point of 7.00 pH. (b) The titration curve for the titration of 25.00 mL of 0.100 *M* acetic acid (weak acid) with 0.100 *M* NaOH (strong base) has an equivalence point of 8.72 pH.
{{< /mediafigure >}}

*Source note:* the curves of this figure, and of the figure with three indicator bands below, are sketches and do not follow the table exactly. By the table the two curves have the same pH past the equivalence point (12.36 for both at 40.0 mL), where the drawings set the weak acid’s curve higher, and the strong acid’s curve is at pH 1.37 at 10.0 mL, where the drawings set it lower.

## Acid-Base Indicators

Certain organic substances change color in dilute solution when the hydronium ion concentration reaches a particular value. For example, phenolphthalein is a colorless substance in any aqueous solution with a hydronium ion concentration greater than $5.0 \times 10^{-9}$ *M* (pH < 8.3). In more basic solutions where the hydronium ion concentration is less than $5.0 \times 10^{-9}$ *M* (pH > 8.3), it is red or pink. Substances such as phenolphthalein, which can be used to determine the pH of a solution, are called **acid-base indicators**. Acid-base indicators are either weak organic acids or weak organic bases.

The equilibrium in a solution of the acid-base indicator methyl orange, a weak acid, can be represented by an equation in which we use HIn as a simple representation for the complex methyl orange molecule:

$$\underset{\text{red}}{\ce{HIn(aq)}} + \ce{H2O(l) <=> H3O+(aq)} + \underset{\text{yellow}}{\ce{In-(aq)}}$$

$$K_\text{a} = \frac{[\ce{H3O+}][\ce{In-}]}{[\ce{HIn}]} = 4.0 \times 10^{-4}$$

The anion of methyl orange, In⁻, is yellow, and the nonionized form, HIn, is red. When we add acid to a solution of methyl orange, the increased hydronium ion concentration shifts the equilibrium toward the nonionized red form, in accordance with Le Châtelier’s principle. If we add base, we shift the equilibrium towards the yellow form. This behavior is completely analogous to the action of buffers.

The perceived color of an indicator solution is determined by the ratio of the concentrations of the two species In⁻ and HIn. If most of the indicator (typically about 60–90% or more) is present as In⁻, the perceived color of the solution is yellow. If most is present as HIn, then the solution color appears red. The Henderson-Hasselbalch equation is useful for understanding the relationship between the pH of an indicator solution and its composition (thus, perceived color):

$$\text{pH} = \text{p}K_\text{a} + \log\left(\frac{[\ce{In-}]}{[\ce{HIn}]}\right)$$

In solutions where $\text{pH} > \text{p}K_\text{a}$, the logarithmic term must be positive, indicating an excess of the conjugate base form of the indicator (yellow solution). When $\text{pH} < \text{p}K_\text{a}$, the log term must be negative, indicating an excess of the conjugate acid (red solution). When the solution pH is close to the indicator $\text{p}K_\text{a}$, appreciable amounts of both conjugate partners are present, and the solution color is that of an additive combination of each (yellow and red, yielding orange). The **color change interval** (or *pH interval*) for an acid-base indicator is defined as the range of pH values over which a change in color is observed, and for most indicators this range is approximately $\text{p}K_\text{a} \pm 1$.

There are many different acid-base indicators that cover a wide range of pH values and can be used to determine the approximate pH of an unknown solution by a process of elimination. Universal indicators and pH paper contain a mixture of indicators and exhibit different colors at different pHs. The figure below presents several indicators, their colors, and their color-change intervals.

{{< mediafigure src="chemistry/CNX_Chem_14_07_indicators" kind="diagram" alt="A chart of nineteen indicators, one per row, named in a column at the left, each with a colored bar placed over a pH axis that runs from 0 to 13 along the bottom; cresol red, thymol blue, and alizarin have a second bar further right. Most bars shade from one color at the left end to another at the right. The bars step from crystal violet, at pH 0 to about 1.8 at the top, down and to the right to alizarin yellow R, at pH 10 to 12 at the bottom. A note under the names reads * Trademark Ciba-Geigy." longdesc="Rows from top to bottom, each indicator’s name as printed, then the pH span of each bar read against the axis and its colors from left to right. Crystal violet: about 0 to 1.8, yellow through green to blue. Cresol red: about 1.0 to 2.1, red to orange; and about 7.0 to 8.8, yellow-orange to red. Thymol blue: about 1.2 to 2.8, red to yellow-orange; and about 8.0 to 9.2, yellow through green to blue. Erythrosin B: about 2.2 to 3.6, red throughout. 2,4-Dinitrophenol: about 2.6 to 4.0, white to yellow. Bromphenol blue: about 3.0 to 4.6, yellow through green to blue. Methyl orange: about 3.2 to 4.5, red through orange to yellow. Bromcresol green: about 3.8 to 5.4, yellow through green to blue. Methyl red: about 4.2 to 6.3, orange to yellow. Eriochrome* Black T: about 5.0 to 6.5, red through purple to dark blue. Bromcresol purple: about 5.2 to 6.8, yellow to purple. Alizarin: about 5.6 to 7.2, yellow-orange to red; and about 11.0 to 12.4, red through purple to dark blue. Bromthymol blue: about 6.0 to 7.6, yellow through green to blue. Phenol red: about 6.8 to 8.2, yellow to red. m-Nitrophenol: about 6.8 to 8.6, white to yellow. o-Cresolphthalein: about 8.3 to 9.8, white to red. Phenolphthalein: about 8.0 to 10.0, white to pink. Thymolphthalein: about 9.3 to 10.6, pale gray to blue. Alizarin yellow R: about 10.0 to 12.0, yellow-orange to red. Below the names: * Trademark Ciba-Geigy. The axis below the bars is labeled pH and marked 0 to 13 in steps of 1, with a vertical grid line at every second mark." >}}
This chart illustrates the color change intervals for several acid-base indicators.
{{< /mediafigure >}}

The titration curves shown in the figure below illustrate the choice of a suitable indicator for specific titrations. In the strong acid titration, use of any of the three indicators should yield reasonably sharp color changes and accurate end point determinations. For this titration, the solution pH reaches the lower limit of the methyl orange color change interval after addition of ~24 mL of titrant, at which point the initially red solution would begin to appear orange. When 25 mL of titrant has been added (the equivalence point), the pH is well above the upper limit and the solution will appear yellow. The titration’s end point may then be estimated as the volume of titrant that yields a distinct orange-to-yellow color change. This color change would be challenging for most human eyes to precisely discern. More-accurate estimates of the titration end point are possible using either litmus or phenolphthalein, both of which exhibit color change intervals that are encompassed by the steep rise in pH that occurs around the 25.00 mL equivalence point.

{{< mediafigure src="chemistry/CNX_Chem_14_07_titration2" kind="diagram" alt="A graph of pH, 0 to 14, against volume of 0.100 M NaOH added, 0 to 50 mL, with two curves over three shaded horizontal bands. A purple curve labeled Titration of weak acid CH₃COOH starts at pH 3 and a red-orange curve labeled Titration of strong acid HCl starts near pH 1; both climb steeply at 25 mL, each through a dot labeled with its equivalence point pH, 8.72 and 7.00, and level off near 12.5. The bands, bottom to top: orange, labeled Methyl orange pH range; blue, labeled Litmus pH range; mauve, labeled Phenolphthalein pH range." longdesc="The vertical axis is labeled pH and marked 0 to 14 in steps of 1; the horizontal axis is labeled Volume of 0.100 M NaOH added (mL) and marked 0 to 50 in steps of 5; grid lines run at each mark. Three bands cross the whole graph, each with a brace and label at the right. Bottom: an orange band from about pH 3.0 to 4.3, Methyl orange pH range. Middle: a blue band from about pH 4.6 to 8.0, Litmus pH range. Top: a mauve band from about pH 8.4 to 10.0, Phenolphthalein pH range. The purple curve, labeled Titration of weak acid CH₃COOH above it at the upper left, starts at pH 3 at 0 mL, rises to about 4.2 at 5 mL, 4.7 at 10 mL, 5.0 at 15 mL, 5.5 at 20 mL, and 6.5 at 24 mL, then climbs almost vertically at 25 mL; a black dot on it at about pH 8.7 has a line to the label Equivalence point pH, 8.72. It bends to about 12.2 at 30 mL and flattens near 12.6. The red-orange curve, labeled Titration of strong acid HCl below it at the lower right, starts just below pH 1, rises slowly to about 1.5 at 15 mL and 2 at 20 mL, then climbs almost vertically at 25 mL from about 3 through the whole of the litmus and phenolphthalein bands; a black dot on it at pH 7 has a line to the label Equivalence point pH, 7.00. It bends to about 12 at 30 mL and flattens near 12.4, just below the purple curve." >}}
Titration curves for strong and weak acids illustrating the proper choice of acid-base indicator. Any of the three indicators will exhibit a reasonably sharp color change at the equivalence point of the strong acid titration, but only phenolphthalein is suitable for use in the weak acid titration.
{{< /mediafigure >}}

The weak acid titration curve in the figure above shows that only one of the three indicators is suitable for end point detection. If methyl orange is used in this titration, the solution will undergo a gradual red-to-orange-to-yellow color change over a relatively large volume interval (0–6 mL), completing the color change well before the equivalence point (25 mL) has been reached. Use of litmus would show a color change that begins after adding about 10 mL of titrant and ends just before the equivalence point. Phenolphthalein, on the other hand, exhibits a color change interval that nicely brackets the abrupt change in pH occurring at the titration’s equivalence point. A sharp color change from colorless to pink will be observed within a very small volume interval around the equivalence point.

*Source note:* the source prints 7–8 mL for the start of the litmus color change, a reading of the drawn curve. The table above gives pH 4.57 at 10.0 mL, about where the figure’s litmus range begins.

## Summary

- The titration curve for an acid-base titration is typically a plot of pH versus volume of added titrant. These curves are useful in selecting appropriate acid-base indicators that will permit accurate determinations of titration end points.

## Key terms

- **acid-base indicator** — weak acid or base whose conjugate partner imparts a different solution color; used in visual assessments of solution pH.
- **color-change interval** — range in pH over which the color change of an indicator is observed.
- **titration curve** — plot of some sample property (such as pH) versus volume of added titrant.

## Practice

### Interpret titration curves for strong and weak acid-base systems

{{< multiplechoice
  question="Which stage of a titration does the following statement describe? “solution pH increases gradually and the acid is consumed by reaction with added titrant; composition includes unreacted acid and the reaction product, its conjugate base.”"
  answer="pre-equivalence point"
  hint="Reread the four stages of a titration that the comparison of the strong and weak acid titration curves identifies, after the second example."
>}}
initial state
pre-equivalence point
equivalence point
postequivalence point
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which stage of a titration does the following statement describe? “pH is determined by the amount of excess strong base titrant added; since both samples are titrated with the same titrant, both titration curves appear similar at this stage.”"
  answer="postequivalence point"
  hint="Reread the four stages of a titration that the comparison of the strong and weak acid titration curves identifies, after the second example."
>}}
initial state
pre-equivalence point
equivalence point
postequivalence point
{{< /multiplechoice >}}

### Compute sample pH at important stages of a titration

{{< fillin
  question="Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\text{a}$ = $9.8 \times 10^{-5}$) with 0.100 *M* KOH: no KOH added. Enter the pH."
  answer="2.50"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$2.50$"
  hint="Find the amounts of acid and base present at this point, decide which stage of the titration it is, and work as the examples above do for that stage; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\text{a}$ = $9.8 \times 10^{-5}$) with 0.100 *M* KOH: 20 mL of KOH solution added. Enter the pH."
  answer="4.01"
  answerForm="decimal-places:2 last-digit:0"
  answerDisplay="$4.01$"
  hint="Find the amounts of acid and base present at this point, decide which stage of the titration it is, and work as the examples above do for that stage; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\text{a}$ = $9.8 \times 10^{-5}$) with 0.100 *M* KOH: 39 mL of KOH solution added. Enter the pH."
  answer="5.6"
  answerForm="decimal-places:1 last-digit:0"
  answerDisplay="$5.6$"
  hint="Find the amounts of acid and base present at this point, decide which stage of the titration it is, and work as the examples above do for that stage; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\text{a}$ = $9.8 \times 10^{-5}$) with 0.100 *M* KOH: 40 mL of KOH solution added. Enter the pH."
  answer="8.35"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$8.35$"
  hint="Find the amounts of acid and base present at this point, decide which stage of the titration it is, and work as the examples above do for that stage; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

{{< fillin
  question="Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\text{a}$ = $9.8 \times 10^{-5}$) with 0.100 *M* KOH: 41 mL of KOH solution added. Enter the pH."
  answer="11.1"
  answerForm="decimal-places:1 last-digit:0"
  answerDisplay="$11.1$"
  hint="Find the amounts of acid and base present at this point, decide which stage of the titration it is, and work as the examples above do for that stage; for the acid alone, use the “$x$ is small” approximation or the quadratic formula."
>}}

*Source note:* the answers graded for the pH with 39 mL and with 41 mL of KOH solution added above are written to the number of significant figures their data give, which is not the number the source prints.

### Explain the function of acid-base indicators

{{< selfcheck question="Explain how to choose the appropriate acid-base indicator for the titration of a weak base with a strong acid." hint="Recall what the solution contains at the equivalence point of such a titration, and read the chart of nineteen indicators above." >}}
At the equivalence point in the titration of a weak base with a strong acid, the resulting solution is slightly acidic due to the presence of the conjugate acid. Thus, pick an indicator that changes color in the acidic range and brackets the pH at the equivalence point. Methyl orange is a good example.
===CHECKS===
the resulting solution is slightly acidic due to the presence of the conjugate acid
pick an indicator that changes color in the acidic range and brackets the pH at the equivalence point
methyl orange is a good example
{{< /selfcheck >}}

{{< textin
  question="What is the term for the range in pH over which the color change of an indicator is observed?"
  answer="color-change interval"
  accept="pH interval|pH range|color change range"
  hint="Reread the paragraph of the Acid-Base Indicators subsection that applies the Henderson-Hasselbalch equation to an indicator."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 14.7: Acid-Base Titrations](https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the three figures re-encoded as WebP, marked as diagrams, and given extended descriptions, and every alt text written from the image (among other differences, the source alt of the two-panel titration figure describes the weak acid graph first and on the left, where it is panel (b), on the right, and the source alt of the figure with the three indicator bands describes one red curve, where the figure draws two, a purple one for the weak acid and a red-orange one for the strong acid; the indicator chart’s names are transcribed as it prints them, “Bromphenol blue”, “Bromcresol green”, “Bromcresol purple”, and “Bromthymol blue”, where the source alt spells them “Bromo…”); the reference to the chapter on the stoichiometry of chemical reactions followed by the section meant, Section 4.5 Quantitative Chemical Analysis, linked to its page; cross-references to the table and the figures written as describing phrases (“the table below”, “the figure below”, “the figure above”); the source’s equations typeset as KaTeX math, the long ones broken into aligned rows, the last pH line of the strong acid example, which the source prints as text, set as display math, and every relation between pH and $\text{p}K_\text{a}$ and the volume symbol $V$ in the text set as math; “intial” corrected to “initial” in the strong acid example, and that example’s “14 − pOH = 14 + log” written with 14.00, the value of $\text{p}K_\text{w}$ the chapter uses; the weak acid example’s pH and pOH lines printed with the digits carried from the values above them, with a Source note, the results unchanged; the range “60−90%” written with an en dash; the table of pH values transcribed as a Markdown table with its title as a bold line above it and its two footnotes marked \* and † below it, and three of its values, one in the hydrochloric acid column and two in the acetic acid column, which the source works from rounded intermediate values, corrected, with a Source note that gives them; the two worked examples set as prose, each followed by its Check Your Learning as four fill-ins, one per listed volume, the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and the volume it is for, and the formic acid exercise given a parenthesis that links Appendix H for the ionization constant it needs, the source linking nothing there; five of those keys corrected, each with a Source note: of the first exercise, the pH at 15.0 mL, where the source’s value does not follow from the stem’s data, and the pH at 25.0 mL and at 40.0 mL, written to the number of significant figures their data give, which is not the number the source prints, and of the second, the pH at 25.0 mL worked from the data carried unrounded, where the source rounds an intermediate result, and the pH at 30.0 mL written to the number of significant figures its data give; the source’s label “25.00 mL” for that answer read as the stem’s 25.0 mL; the strong acid example’s paragraph on its equivalence point, the table of pH values, and the two figures of titration curves print the key of the first Check Your Learning’s fill-in at 25.0 mL, the first part of the strong acid example and the table print the key of its fill-in at 0.00 mL, and the table prints the key of its fill-in at 40.0 mL, all of which remain as the source asks them; the 2 end-of-section exercises the source keys adapted into the interactive Practice block as 6 items, 5 fill-ins, one per lettered part of the barbituric acid exercise, its lead-in restated in the singular for one point (“the following point”), with a sentence added after each fill-in stem saying what to enter, and 1 self-check carrying the source solution as its model answer with rubric checkpoints; two keys of the barbituric acid exercise, for 39 mL and 41 mL of base added, written to the number of significant figures their data give, which is not the number the source prints, with a Source note; the 2 exercises the source prints no answer for are omitted; and, since no keyed exercise or Check Your Learning practices reading the stages of a titration curve, two multiple-choice items added in the first group, each quoting the description of one of the four stages of a titration that follow the second example and offering the four stages it names, and, since the indicator group’s only keyed exercise is a self-check, one text-recall item added in its group that gives the Key-terms meaning of an indicator term, with the other names the section and its figure print for it, and one more, accepted; and a closing period added inside the quotation that ends the stems of the two titration-stage multiple-choice items; “undergo” corrected to “undergoes” and “autoprotolysis” written “autoionization”, the name Section 14.1 defines, in the strong acid example; the four stages of a titration, which the source prints as paragraphs, set as a list with their names in bold; the headings of the table’s two pH columns written “pH,” followed by the acid; a Source note added on where the drawn titration curves differ from the table, and the labels of the two-panel figure set clear of its grid lines; the figure with the three indicator bands placed after the paragraph that introduces it; and the volume at which litmus begins to change color corrected to agree with the table, with a Source note.</small>
