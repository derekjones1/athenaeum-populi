---
title: Buffers
description: >-
  The composition and function of acid-base buffers, buffer capacity, the
  selection of buffer mixtures, and the Henderson-Hasselbalch equation —
  adapted from OpenStax Chemistry 2e, Section 14.6.
source_section: "14.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the composition and function of acid–base buffers
- Calculate the pH of a buffer before and after the addition of acid or base
{{< /callout >}}

A solution containing appreciable amounts of a weak conjugate acid-base pair is called a buffer solution, or a **buffer**. Buffer solutions resist a change in pH when small amounts of a strong acid or a strong base are added (shown in the figure below). A solution of acetic acid and sodium acetate (CH₃COOH + CH₃COONa) is an example of a buffer that consists of a weak acid and its salt. An example of a buffer that consists of a weak base and its salt is a solution of ammonia and ammonium chloride (NH₃(*aq*) + NH₄Cl(*aq*)).

{{< mediafigure src="chemistry/CNX_Chem_14_06_compare" kind="photo" eager="true" alt="Two photographs, labeled (a) and (b), each of two glass beakers of liquid side by side, the left one labeled Unbuffered and the right one labeled pH = 8.0 Buffer. In (a) the liquid in both beakers is yellow. In (b) the liquid in the Unbuffered beaker is red, and the liquid in the pH = 8.0 Buffer beaker is still yellow." >}}
(a) The unbuffered solution on the left and the buffered solution on the right have the same pH (pH 8); they are basic, showing the yellow color of the indicator methyl orange at this pH. (b) After the addition of 1 mL of a 0.01-*M* HCl solution, the buffered solution has not detectably changed its pH but the unbuffered solution has become acidic, as indicated by the change in color of the methyl orange, which turns red at a pH of about 4. (credit: modification of work by Mark Ott)
{{< /mediafigure >}}

## How Buffers Work

To illustrate the function of a buffer solution, consider a mixture of roughly equal amounts of acetic acid and sodium acetate. The presence of a weak conjugate acid-base pair in the solution imparts the ability to neutralize modest amounts of added strong acid or base. For example, strong base added to this solution will neutralize hydronium ion, causing the acetic acid ionization equilibrium to shift to the right and generate additional amounts of the weak conjugate base (acetate ion):

$$\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)}$$

Likewise, strong acid added to this buffer solution will shift the above ionization equilibrium left, producing additional amounts of the weak conjugate acid (acetic acid). The figure below provides a graphical illustration of the changes in conjugate-partner concentration that occur in this buffer solution when strong acid and base are added. The buffering action of the solution is essentially a result of the added strong acid and base being converted to the weak acid and base that make up the buffer’s conjugate pair. The weaker acid and base undergo only slight ionization, as compared with the complete ionization of the strong acid and base, and the solution pH, therefore, changes much less drastically than it would in an unbuffered solution.

{{< mediafigure src="chemistry/CNX_Chem_14_06_bufferchrt" kind="diagram" alt="At top, the equation CH₃COOH(aq) + H₂O(l) ⇌ H₃O⁺(aq) + CH₃COO⁻(aq). Below it stand three pairs of bars, each a pink CH₃COOH bar beside a lavender CH₃COO⁻ bar, and a dashed line runs across at the middle pair’s height. The middle pair, equal in height, is labeled Buffer solution equimolar in acid and base. An arrow labeled Add H₃O⁺ points left to the pair labeled Buffer solution after addition of strong acid: its CH₃COOH bar is above the line, its CH₃COO⁻ bar below it. An arrow labeled Add OH⁻ points right to the pair labeled Buffer solution after addition of strong base, the heights reversed." >}}
Buffering action in a mixture of acetic acid and acetate salt.
{{< /mediafigure >}}

**Example.** *pH Changes in Buffered and Unbuffered Solutions.* Acetate buffers are used in biochemical studies of enzymes and other chemical components of cells to prevent pH changes that might affect the biochemical activity of these compounds.

(a) Calculate the pH of an acetate buffer that is a mixture with 0.10 *M* acetic acid and 0.10 *M* sodium acetate.

(b) Calculate the pH after 1.0 mL of 0.10 *M* NaOH is added to 100 mL of this buffer.

(c) For comparison, calculate the pH after 1.0 mL of 0.10 *M* NaOH is added to 100 mL of an unbuffered solution with a pH of 4.74.

**Solution.**

(a) Following the ICE approach to this equilibrium calculation yields the following:

| | $\ce{CH3CO2H}$ | $\ce{H2O}$ | $\ce{H3O+}$ | $\ce{CH3CO2-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.10 | | ${\sim}0$ | 0.10 |
| Change (*M*) | $-x$ | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.10 - x$ | | $x$ | $0.10 + x$ |

Substituting the equilibrium concentration terms into the $K_\text{a}$ expression, assuming $x$ ≪ 0.10, and solving the simplified equation for $x$ yields

$$\begin{aligned}
x &= 1.8 \times 10^{-5}\ M \\
[\ce{H3O+}] &= 0 + x = 1.8 \times 10^{-5}\ M \\
\text{pH} &= -\log[\ce{H3O+}] = -\log(1.8 \times 10^{-5}) \\
&= 4.74
\end{aligned}$$

(The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)

(b) Calculate the pH after 1.0 mL of 0.10 *M* NaOH is added to 100 mL of this buffer.

Adding strong base will neutralize some of the acetic acid, yielding the conjugate base acetate ion. Compute the new concentrations of these two buffer components, then repeat the equilibrium calculation of part (a) using these new concentrations.

$$0.0010\ \cancel{\text{L}} \times \left(\frac{0.10\ \text{mol NaOH}}{1\ \cancel{\text{L}}}\right) = 1.0 \times 10^{-4}\ \text{mol NaOH}$$

The initial molar amount of acetic acid is

$$0.100\ \cancel{\text{L}} \times \left(\frac{0.10\ \text{mol}\ \ce{CH3CO2H}}{1\ \cancel{\text{L}}}\right) = 1.0 \times 10^{-2}\ \text{mol}\ \ce{CH3CO2H}$$

*Source note:* the source prints this line with the acetic acid at 0.100 mol/L and the amount at $1.00 \times 10^{-2}$ mol; the example states the buffer’s concentration as 0.10 *M*, and the next line uses $1.0 \times 10^{-2}$ mol.

The amount of acetic acid remaining after some is neutralized by the added base is

$$(1.0 \times 10^{-2}) - (0.01 \times 10^{-2}) = 0.99 \times 10^{-2}\ \text{mol}\ \ce{CH3CO2H}$$

The newly formed acetate ion, along with the initially present acetate, gives a final amount of acetate of

$$(1.0 \times 10^{-2}) + (0.01 \times 10^{-2}) = 1.01 \times 10^{-2}\ \text{mol}\ \ce{NaCH3CO2}$$

Compute molar concentrations for the two buffer components:

$$\begin{aligned}
[\ce{CH3CO2H}] &= \frac{9.9 \times 10^{-3}\ \text{mol}}{0.101\ \text{L}} = 0.098\ M \\[6pt]
[\ce{NaCH3CO2}] &= \frac{1.01 \times 10^{-2}\ \text{mol}}{0.101\ \text{L}} = 0.100\ M
\end{aligned}$$

Using these concentrations, the pH of the solution may be computed as in part (a) above, yielding pH = 4.75 (only slightly different from that prior to adding the strong base).

(c) For comparison, calculate the pH after 1.0 mL of 0.10 *M* NaOH is added to 100 mL of an unbuffered solution with a pH of 4.74.

The amount of hydronium ion initially present in the solution is

$$\begin{aligned}
[\ce{H3O+}] &= 10^{-4.74} = 1.820 \times 10^{-5}\ M \\
\text{mol}\ \ce{H3O+} &= (0.100\ \text{L})(1.820 \times 10^{-5}\ M) \\
&= 1.820 \times 10^{-6}\ \text{mol}\ \ce{H3O+}
\end{aligned}$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same.

The amount of hydroxide ion added to the solution is

$$\text{mol}\ \ce{OH-} = (0.0010\ \text{L})(0.10\ M) = 1.0 \times 10^{-4}\ \text{mol}\ \ce{OH-}$$

The added hydroxide will neutralize hydronium ion via the reaction

$$\ce{H3O+(aq) + OH-(aq) <=> 2H2O(l)}$$

The 1:1 stoichiometry of this reaction shows that an excess of hydroxide has been added (greater molar amount than the initially present hydronium ion).

The amount of hydroxide ion remaining is

$$1.0 \times 10^{-4}\ \text{mol} - 1.820 \times 10^{-6}\ \text{mol} = 9.818 \times 10^{-5}\ \text{mol}\ \ce{OH-}$$

corresponding to a hydroxide molarity of

$$9.818 \times 10^{-5}\ \text{mol}\ \ce{OH-}/0.101\ \text{L} = 9.721 \times 10^{-4}\ M$$

The pH of the solution is then calculated to be

$$\text{pH} = 14.00 - \text{pOH} = 14.00 + \log(9.721 \times 10^{-4}) = 10.99$$

In this unbuffered solution, addition of the base results in a significant rise in pH (from 4.74 to 10.99) compared with the very slight increase observed for the buffer solution in part (b) (from 4.74 to 4.75).

{{< selfcheck question="Show that adding 1.0 mL of 0.10 *M* HCl changes the pH of 100 mL of a $1.8 \times 10^{-5}$ *M* HCl solution from 4.74 to 3.00." hint="Use the definition of pH, and count the moles of hydronium ion before and after the addition in the total volume, as part (c) of the example above counts hydroxide ion." >}}
Initial pH of $1.8 \times 10^{-5}$ *M* HCl; $\text{pH} = -\log[\ce{H3O+}] = -\log[1.8 \times 10^{-5}] = 4.74$

Moles of H₃O⁺ in 100 mL $1.8 \times 10^{-5}$ *M* HCl; $1.8 \times 10^{-5}\ \text{moles/L} \times 0.100\ \text{L} = 1.8 \times 10^{-6}$

Moles of H₃O⁺ added by addition of 1.0 mL of 0.10 *M* HCl: $0.10\ \text{moles/L} \times 0.0010\ \text{L} = 1.0 \times 10^{-4}\ \text{moles}$; final pH after addition of 1.0 mL of 0.10 *M* HCl:

$$\begin{aligned}
\text{pH} &= -\log[\ce{H3O+}] = -\log\left(\frac{\text{total moles}\ \ce{H3O+}}{\text{total volume}}\right) \\[6pt]
&= -\log\left(\frac{1.0 \times 10^{-4}\ \text{mol} + 1.8 \times 10^{-6}\ \text{mol}}{101\ \text{mL} \times (1\ \text{L}/1{,}000\ \text{mL})}\right) \\[6pt]
&= 3.00
\end{aligned}$$
===CHECKS===
initial pH of 1.8 × 10⁻⁵ M HCl; pH = −log[H₃O⁺] = −log[1.8 × 10⁻⁵] = 4.74
moles of H₃O⁺ in 100 mL 1.8 × 10⁻⁵ M HCl; 1.8 × 10⁻⁵ moles/L × 0.100 L = 1.8 × 10⁻⁶
0.10 moles/L × 0.0010 L = 1.0 × 10⁻⁴ moles
−log((1.0 × 10⁻⁴ mol + 1.8 × 10⁻⁶ mol)/(101 mL × (1 L/1,000 mL))) = 3.00
{{< /selfcheck >}}

## Buffer Capacity

Buffer solutions do not have an unlimited capacity to keep the pH relatively constant (shown in the figure below). Instead, the ability of a buffer solution to resist changes in pH relies on the presence of appreciable amounts of its conjugate weak acid-base pair. When enough strong acid or base is added to substantially lower the concentration of either member of the buffer pair, the buffering action within the solution is compromised.

{{< mediafigure src="chemistry/CNX_Chem_14_06_exhaust" kind="photo" alt="Three photographs side by side, each of a handheld Vernier LabQuest meter beside a beaker in which its pH probe stands. Left to right, the meters read pH 8.00, 7.66, and 1.53; the liquid is yellow in the first two beakers and red in the third." >}}
The indicator color (methyl orange) shows that a small amount of acid added to a buffered solution of pH 8 (beaker on the left, reading 8.00) has little effect on the buffered system (middle beaker, reading 7.66). However, a large amount of acid exhausts the buffering capacity of the solution and the pH changes dramatically (beaker on the right, reading 1.53). (credit: modification of work by Mark Ott)
{{< /mediafigure >}}

The **buffer capacity** is the amount of acid or base that can be added to a given volume of a buffer solution before the pH changes significantly, usually by one unit. Buffer capacity depends on the amounts of the weak acid and its conjugate base that are in a buffer mixture. For example, 1 L of a solution that is 1.0 *M* in acetic acid and 1.0 *M* in sodium acetate has a greater buffer capacity than 1 L of a solution that is 0.10 *M* in acetic acid and 0.10 *M* in sodium acetate even though both solutions have the same pH. The first solution has more buffer capacity because it contains more acetic acid and acetate ion.

## Selection of Suitable Buffer Mixtures

There are two useful rules of thumb for selecting buffer mixtures:

1. A good buffer mixture should have about equal concentrations of both of its components. A buffer solution has generally lost its usefulness when one component of the buffer pair is less than about 10% of the other. The figure below shows how pH changes for an acetic acid-acetate ion buffer as base is added. The initial pH is 4.74. A change of 1 pH unit occurs when the acetic acid concentration is reduced to 11% of the acetate ion concentration.

{{< mediafigure src="chemistry/CNX_Chem_14_06_buffer" kind="diagram" alt="A graph of pH against added mL of 0.10 M NaOH. The horizontal axis runs from 0 to 110 with gridlines every 10; the pH axis is marked at 0 and at each unit from 4 to 11, with a break between 0 and 4. A red curve starts near pH 4.75 at 0 mL, rises slowly to about pH 6 at 90 mL, bends steeply upward just before 100 mL, and climbs almost straight up at 100 mL to pH 11. A label reading [CH₃CO₂H] is 11% of [CH₃CO₂⁻] has a line pointing to the curve at about 76 mL, near pH 5.7." >}}
Change in pH as an increasing amount of a 0.10-*M* NaOH solution is added to 100 mL of a buffer solution in which, initially, $[\ce{CH3CO2H}]$ = 0.10 *M* and $[\ce{CH3CO2-}]$ = 0.10 *M*. Note the greatly diminished buffering action occurring after the buffer capacity has been reached, resulting in drastic rises in pH on adding more strong base.
{{< /mediafigure >}}

2. Weak acids and their salts are better as buffers for pHs less than 7; weak bases and their salts are better as buffers for pHs greater than 7.

Blood is an important example of a buffered solution, with the principal acid and ion responsible for the buffering action being carbonic acid, H₂CO₃, and the bicarbonate ion, HCO₃⁻. When a hydronium ion is introduced to the blood stream, it is removed primarily by the reaction:

$$\ce{H3O+(aq) + HCO3-(aq) -> H2CO3(aq) + H2O(l)}$$

An added hydroxide ion is removed by the reaction:

$$\ce{OH-(aq) + H2CO3(aq) -> HCO3-(aq) + H2O(l)}$$

The added strong acid or base is thus effectively converted to the much weaker acid or base of the buffer pair (H₃O⁺ is converted to H₂CO₃ and OH⁻ is converted to HCO₃⁻). The pH of human blood thus remains very near 7.4, a value set by this buffer pair’s $\text{p}K_\text{a}$ and the ratio of the pair’s concentrations. Normal variations in blood pH are usually less than 0.1, and pH changes of 0.4 or greater are likely to be fatal.

*Source note:* the source prints 7.35 here and calls it the buffer pair’s $\text{p}K_\text{a}$. The normal pH of blood is about 7.4, as the box on blood below says; the $\text{p}K_\text{a}$ of this pair in blood is about 6.1 (Occhipinti and Boron, *International Journal of Molecular Sciences*, 2019, [doi:10.3390/ijms20153841](https://doi.org/10.3390/ijms20153841)), and the pH is set by that $\text{p}K_\text{a}$ together with the ratio of the bicarbonate ion to carbonic acid.

## The Henderson-Hasselbalch Equation

The ionization-constant expression for a solution of a weak acid can be written as:

$$K_\text{a} = \frac{[\ce{H3O+}][A^-]}{[HA]}$$

Rearranging to solve for [H₃O⁺] yields:

$$[\ce{H3O+}] = K_\text{a} \times \frac{[HA]}{[A^-]}$$

Taking the negative logarithm of both sides of this equation gives

$$-\log[\ce{H3O+}] = -\log K_\text{a} - \log\frac{[HA]}{[A^-]}$$

which can be written as

$$\text{pH} = \text{p}K_\text{a} + \log\frac{[A^-]}{[HA]}$$

where $\text{p}K_\text{a}$ is the negative of the logarithm of the ionization constant of the weak acid ($\text{p}K_\text{a} = -\log K_\text{a}$). This equation relates the pH, the ionization constant of a weak acid, and the concentrations of the weak conjugate acid-base pair in a buffered solution. Scientists often use this expression, called the **Henderson-Hasselbalch equation**, to calculate the pH of buffer solutions. It is important to note that the “$x$ is small” assumption must be valid to use this equation.

{{< callout type="info" >}}
**Portrait of a Chemist.** *Lawrence Joseph Henderson and Karl Albert Hasselbalch.*

Lawrence Joseph Henderson (1878–1942) was an American physician, biochemist and physiologist, to name only a few of his many pursuits. He obtained a medical degree from Harvard and then spent 2 years studying in Strasbourg, then a part of Germany, before returning to take a lecturer position at Harvard. He eventually became a professor at Harvard and worked there his entire life. He discovered that the acid-base balance in human blood is regulated by a buffer system formed by the dissolved carbon dioxide in blood. He wrote an equation in 1908 to describe the carbonic acid-bicarbonate buffer system in blood. Henderson was broadly knowledgeable; in addition to his important research on the physiology of blood, he also wrote on the adaptations of organisms and their fit with their environments, on sociology and on university education. He also founded the Fatigue Laboratory, at the Harvard Business School, which examined human physiology with specific focus on work in industry, exercise, and nutrition.

*Source note:* the source writes “carbonic acid-carbonate buffer system”. The conjugate base of carbonic acid is the bicarbonate ion, HCO₃⁻, which is printed here and in the box on blood below.

Karl Albert Hasselbalch (1874–1962), a Danish physician and chemist, shared authorship in a paper with Christian Bohr in 1904 that described the Bohr effect, which showed that the ability of hemoglobin in the blood to bind with oxygen was inversely related to the acidity of the blood and the concentration of carbon dioxide. The pH scale was introduced in 1909 by another Dane, Sørensen, and in 1912, Hasselbalch published measurements of the pH of blood. In 1916, Hasselbalch expressed Henderson’s equation in logarithmic terms, consistent with the logarithmic scale of pH, and thus the Henderson-Hasselbalch equation was born.
{{< /callout >}}

{{< callout type="info" >}}
**How Sciences Interconnect.** *Medicine: The Buffer System in Blood.*

The normal pH of human blood is about 7.4. The bicarbonate buffer system in the blood uses the following equilibrium reaction:

$$\begin{aligned}
&\ce{CO2(g) + 2H2O(l) <=> H2CO3(aq) + H2O(l)} \\
&\qquad \ce{<=> HCO3-(aq) + H3O+(aq)}
\end{aligned}$$

*Source note:* the source leaves H₂O(*l*) out of the middle stage, which does not balance without it.

The concentration of carbonic acid, H₂CO₃, is approximately 0.0012 *M*, and the concentration of the hydrogen carbonate ion, HCO₃⁻, is around 0.024 *M*. Using the Henderson-Hasselbalch equation and the $\text{p}K_\text{a}$ of carbonic acid at body temperature, we can calculate the pH of blood:

$$\text{pH} = \text{p}K_\text{a} + \log\frac{[\text{base}]}{[\text{acid}]} = 6.1 + \log\frac{0.024}{0.0012} = 7.4$$

*Source note:* the source prints 6.4 for the $\text{p}K_\text{a}$ here and 7.7 for the result. For the carbon dioxide–bicarbonate pair in blood, the constant “has a value of ~6.10 in mammalian blood plasma at 37 °C” (Occhipinti and Boron, *International Journal of Molecular Sciences*, 2019, [doi:10.3390/ijms20153841](https://doi.org/10.3390/ijms20153841)), and with it the box’s concentrations give the normal pH it states.

The fact that the H₂CO₃ concentration is significantly lower than that of the HCO₃⁻ ion may seem unusual, but this imbalance is due to the fact that most of the by-products of our metabolism that enter our bloodstream are acidic. Therefore, there must be a larger proportion of base than acid, so that the capacity of the buffer will not be exceeded.

Lactic acid is produced in our muscles when we exercise. As the lactic acid enters the bloodstream, it is neutralized by the HCO₃⁻ ion, producing H₂CO₃. An enzyme then accelerates the breakdown of the excess carbonic acid to carbon dioxide and water, which can be eliminated by breathing. In fact, in addition to the regulating effects of the bicarbonate buffering system on the pH of blood, the body uses breathing to regulate blood pH. If the pH of the blood decreases too far, an increase in breathing removes CO₂ from the blood through the lungs driving the equilibrium reaction such that [H₃O⁺] is lowered. If the blood is too alkaline, a lower breath rate increases CO₂ concentration in the blood, driving the equilibrium reaction the other way, increasing [H⁺] and restoring an appropriate pH.
{{< /callout >}}

{{< callout type="info" >}}
**Link to Learning**

View [information on the buffer system encountered in natural waters](http://openstax.org/l/16BufferSystem).
{{< /callout >}}

## Summary

- Solutions that contain appreciable amounts of a weak conjugate acid-base pair are called buffers. A buffered solution will experience only slight changes in pH when small amounts of acid or base are added. Addition of large amounts of acid or base can exceed the buffer capacity, consuming most of one conjugate partner and preventing further buffering action.

## Key equations

- $\text{p}K_\text{a} = -\log K_\text{a}$
- $\text{p}K_\text{b} = -\log K_\text{b}$
- $$\text{pH} = \text{p}K_\text{a} + \log\frac{[A^-]}{[HA]}$$

## Key terms

- **buffer capacity** — amount of an acid or base that can be added to a volume of a buffer solution before its pH changes significantly (usually by one pH unit).
- **buffer** — mixture of appreciable amounts of a weak acid-base pair. The pH of a buffer resists change when small amounts of acid or base are added.
- **Henderson-Hasselbalch equation** — logarithmic version of the acid ionization constant expression, conveniently formatted for calculating the pH of buffer solutions.

## Practice

### Describe the composition and function of acid–base buffers

{{< selfcheck question="Explain why the pH does not change significantly when a small amount of an acid or a base is added to a solution that contains equal amounts of the acid H₃PO₄ and a salt of its conjugate base NaH₂PO₄." hint="Ask which member of the buffer pair reacts with added hydronium ion and which with added hydroxide ion, and what each reaction produces, as the subsection on how buffers work describes for acetic acid and acetate." >}}
Excess H₃O⁺ is removed primarily by the reaction: $\ce{H3O+(aq) + H2PO4-(aq) -> H3PO4(aq) + H2O(l)}$. Excess base is removed by the reaction: $\ce{OH-(aq) + H3PO4(aq) -> H2PO4-(aq) + H2O(l)}$.
===CHECKS===
excess H₃O⁺ is removed primarily by the reaction: H₃O⁺(aq) + H₂PO₄⁻(aq) ⟶ H₃PO₄(aq) + H₂O(l)
excess base is removed by the reaction: OH⁻(aq) + H₃PO₄(aq) ⟶ H₂PO₄⁻(aq) + H₂O(l)
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentration of acetic acid, hydronium ion, and acetate ion when the following is added to an acidic buffer solution of equal concentrations of acetic acid and sodium acetate: HCl." hint="Ask which ions the added substance gives in solution, whether any of them reacts with hydronium ion or with a member of the buffer pair, and which way the acetic acid ionization equilibrium then responds." >}}
The added HCl will increase the concentration of H₃O⁺ slightly, which will react with CH₃CO₂⁻ and produce CH₃CO₂H in the process. Thus, [CH₃CO₂⁻] decreases and [CH₃CO₂H] increases.
===CHECKS===
will react with CH₃CO₂⁻ and produce CH₃CO₂H
[CH₃CO₂⁻] decreases and [CH₃CO₂H] increases
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentration of acetic acid, hydronium ion, and acetate ion when the following is added to an acidic buffer solution of equal concentrations of acetic acid and sodium acetate: KCH₃CO₂." hint="Ask which ions the added substance gives in solution, whether any of them reacts with hydronium ion or with a member of the buffer pair, and which way the acetic acid ionization equilibrium then responds." >}}
The added KCH₃CO₂ will increase the concentration of CH₃CO₂⁻, which will react with H₃O⁺ and produce CH₃CO₂H in the process. Thus, [H₃O⁺] decreases slightly and [CH₃CO₂H] increases.
===CHECKS===
will react with H₃O⁺ and produce CH₃CO₂H
[H₃O⁺] decreases slightly and [CH₃CO₂H] increases
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentration of acetic acid, hydronium ion, and acetate ion when the following is added to an acidic buffer solution of equal concentrations of acetic acid and sodium acetate: NaCl." hint="Ask which ions the added substance gives in solution, whether any of them reacts with hydronium ion or with a member of the buffer pair, and which way the acetic acid ionization equilibrium then responds." >}}
The added NaCl will have no effect on the concentration of the ions.
===CHECKS===
the added NaCl
will have no effect on the concentration of the ions
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentration of acetic acid, hydronium ion, and acetate ion when the following is added to an acidic buffer solution of equal concentrations of acetic acid and sodium acetate: KOH." hint="Ask which ions the added substance gives in solution, whether any of them reacts with hydronium ion or with a member of the buffer pair, and which way the acetic acid ionization equilibrium then responds." >}}
The added KOH will produce OH⁻ ions, which will react with the H₃O⁺, thus reducing [H₃O⁺]. Some additional CH₃CO₂H will dissociate, producing CH₃CO₂⁻ ions in the process. Thus, [CH₃CO₂H] decreases slightly and [CH₃CO₂⁻] increases.
===CHECKS===
will produce OH⁻ ions, which will react with the H₃O⁺, thus reducing [H₃O⁺]
some additional CH₃CO₂H will dissociate
[CH₃CO₂H] decreases slightly and [CH₃CO₂⁻] increases
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentration of acetic acid, hydronium ion, and acetate ion when the following is added to an acidic buffer solution of equal concentrations of acetic acid and sodium acetate: CH₃CO₂H." hint="Ask which ions the added substance gives in solution, whether any of them reacts with hydronium ion or with a member of the buffer pair, and which way the acetic acid ionization equilibrium then responds." >}}
The added CH₃CO₂H will increase its concentration, causing more of it to dissociate and producing more CH₃CO₂⁻ and H₃O⁺ in the process. Thus, [H₃O⁺] increases slightly and [CH₃CO₂⁻] increases.
===CHECKS===
causing more of it to dissociate
[H₃O⁺] increases slightly and [CH₃CO₂⁻] increases
{{< /selfcheck >}}

{{< textin
  question="The amount of an acid or base that can be added to a volume of a buffer solution before its pH changes significantly (usually by one pH unit) is called the ________."
  answer="buffer capacity"
  accept="buffering capacity"
  hint="Reread the second subsection of the body, beside the photographs of the three pH meters."
>}}

{{< multiplechoice
  question="According to the rules of thumb for selecting buffer mixtures, which are better as buffers for pHs less than 7?"
  answer="weak acids and their salts"
  hint="Look at the two rules of thumb in the subsection on selecting buffer mixtures."
>}}
weak acids and their salts
weak bases and their salts
{{< /multiplechoice >}}

### Calculate the pH of a buffer before and after the addition of acid or base

{{< fillin
  question="What is [H₃O⁺] in a solution of 0.25 *M* CH₃CO₂H and 0.030 *M* NaCH₃CO₂? $\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)}$, with $K_\text{a}$ = $1.8 \times 10^{-5}$. Enter the hydronium ion concentration in mol/L."
  answer="1.5\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.5 \times 10^{-4}\ \text{mol/L}$"
  hint="Rearrange the $K_\text{a}$ expression for the hydronium ion concentration, as the Henderson-Hasselbalch subsection does, with the concentrations of the acid and its conjugate base."
>}}

{{< fillin
  question="What is [OH⁻] in a solution of 0.125 *M* CH₃NH₂ and 0.130 *M* CH₃NH₃Cl? $\ce{CH3NH2(aq) + H2O(l) <=> CH3NH3+(aq) + OH-(aq)}$, with $K_\text{b}$ = $4.4 \times 10^{-4}$. Enter the hydroxide ion concentration in mol/L."
  answer="4.2\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.2 \times 10^{-4}\ \text{mol/L}$"
  hint="Write the $K_\text{b}$ expression for the base and rearrange it for the hydroxide ion concentration, as the Henderson-Hasselbalch subsection rearranges the $K_\text{a}$ expression."
>}}

{{< fillin
  question="What will be the pH of a buffer solution prepared from 0.20 mol NH₃, 0.40 mol NH₄NO₃, and just enough water to give 1.00 L of solution? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the pH."
  answer="8.95"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$8.95$"
  hint="Find $K_\text{b}$ for ammonia in Appendix I, rearrange the $K_\text{b}$ expression for the hydroxide ion concentration, and then use the relation between pH and pOH at 25 °C."
>}}

{{< fillin
  question="How much solid NaCH₃CO₂·3H₂O must be added to 0.300 L of a 0.50-*M* acetic acid solution to give a buffer with a pH of 5.00? (Hint: Assume a negligible change in volume as the solid is added.) (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the mass in grams."
  answer="37"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$37\ \text{g}$"
  hint="Find $K_\text{a}$ for acetic acid in Appendix H, use the Henderson-Hasselbalch equation for the acetate ion concentration the pH requires, and convert it to moles and then to mass with a molar mass computed from the hydrate’s formula."
>}}

{{< fillin
  question="A buffer solution is prepared from equal volumes of 0.200 *M* acetic acid and 0.600 *M* sodium acetate. Use $1.80 \times 10^{-5}$ as $K_\text{a}$ for acetic acid. What is the pH of the solution? Enter the pH."
  answer="5.222"
  answerForm="decimal-places:3 last-digit:0"
  answerDisplay="$5.222$"
  hint="Use the Henderson-Hasselbalch equation; where acid is added, first let it react with the acetate ion and find the new amounts of the acid and its conjugate base."
>}}

{{< multiplechoice
  question="A buffer solution is prepared from equal volumes of 0.200 *M* acetic acid and 0.600 *M* sodium acetate. Use $1.80 \times 10^{-5}$ as $K_\text{a}$ for acetic acid. Is the solution acidic or basic?"
  answer="acidic"
  hint="Compare the pH of this buffer with the pH of a neutral solution at 25 °C."
>}}
acidic
basic
{{< /multiplechoice >}}

{{< fillin
  question="A buffer solution is prepared from equal volumes of 0.200 *M* acetic acid and 0.600 *M* sodium acetate. Use $1.80 \times 10^{-5}$ as $K_\text{a}$ for acetic acid. What is the pH of a solution that results when 3.00 mL of 0.034 *M* HCl is added to 0.200 L of the original buffer? Enter the pH."
  answer="5.219"
  accept="5.220"
  answerForm="decimal-places:3 last-digit:0"
  answerDisplay="$5.219$"
  hint="Use the Henderson-Hasselbalch equation; where acid is added, first let it react with the acetate ion and find the new amounts of the acid and its conjugate base."
>}}

*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the stem’s data.

---

<small>This section is adapted from [Chemistry 2e, Section 14.6: Buffers](https://openstax.org/books/chemistry-2e/pages/14-6-buffers) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the four figures re-encoded as WebP, the bar chart of buffering action and the graph of pH against added base marked as diagrams, and every alt text written from the image (among other differences, the source alt of the beaker photographs calls the unbuffered solution “bright orange” where it is red, the source alt of the bar chart calls its dashed line dotted, and the source alt of the graph marks the pH axis at every unit from 0 where it is marked only at 0 and from 4 to 11); the ICE table of the worked example, printed as an image, transcribed as a Markdown table and the image dropped; the source’s equations typeset as KaTeX math, unit cancellation set with a diagonal strike, quantity symbols, pK values, and each concentration given a value set as math, and the unnamed species HA and A⁻ of the Henderson-Hasselbalch derivation set in italics; cross-references to the figures written as “shown in the figure below” and “the figure below”; the three feature boxes set as callouts and the three key equations listed as math; the worked example’s statement of its second part, which drops the unit of the base’s concentration, printed with it, as the solution restates it; the example’s line for the initial amount of acetic acid printed with the buffer’s stated concentration and the amount it gives, where the source prints a third figure, with a Source note; and its last pH line, which the source prints with a doubled minus sign, written with a plus sign before the logarithm; “little affect” in the caption of the pH-meter photographs corrected to “little effect”; the Henderson-Hasselbalch line of the box on the buffer system in blood corrected to the constant for blood at body temperature and the result that constant gives, which agrees with the box’s own normal pH, with a Source note citing the constant’s source; the sentence on blood that prints 7.35 and calls it the buffer pair’s pK value corrected to print 7.4 and call it the pH that the pair’s pK value and concentration ratio set, with a Source note; the worked example’s intermediate values printed with the digits that are carried, with a Source note; the Link to Learning’s link extended from the word “information” over the source’s following words that describe its destination; the worked example followed by its Check Your Learning as a self-check carrying the source’s answer as its model answer, its lines kept as paragraphs and its last equation set as aligned rows, with rubric checkpoints; the 7 end-of-section exercises the source keys adapted into the interactive Practice block as 13 items, 6 fill-ins, 1 multiple-choice item, and 6 self-checks carrying the source solution as their model answer with rubric checkpoints, periods added where a model answer ends without one; the lead-in of the exercise on additions to an acetate buffer restated in the singular for its one addition (“the following is added”); a sentence added after each fill-in stem saying what to enter and, for a concentration, its unit, whose answer display writes the unit as mol/L where the source’s answers print *M*; a parenthesis added to the stem of the ammonia buffer exercise linking Appendix I and to the stem of the sodium acetate exercise linking Appendix H, for the ionization constants those exercises need and do not print, the source linking nothing there, and the same parenthesis added after part (a) of the worked example, which uses acetic acid’s ionization constant without printing it; the bullet in the hydrate’s formula in the sodium acetate exercise set as a raised dot; the source’s key for the pH after hydrochloric acid is added to the acetate buffer corrected, with a Source note; the 8 exercises the source prints no answer for omitted; and, since no keyed exercise or Check Your Learning asks about the body’s second and third subsections, one text-recall item quoting the first Key-terms definition and one multiple-choice item on the second rule of thumb for selecting buffer mixtures, added in the first objective’s group; “the addition of added acid or base” in the second objective printed “the addition of acid or base”, “a solution of an unbuffered solution” printed “an unbuffered solution”, and “a final acetate concentration” before an amount in moles printed “a final amount of acetate”; the meters’ readings added to the caption of their photographs; “carbonic acid-carbonate” and “carbonate buffer” corrected to name the bicarbonate ion, with a Source note, and the water missing from the middle stage of the blood equilibrium added, with a Source note, the reaction set in two rows; the comma missing after the formula of carbonic acid added; the concentration brackets removed from three acetate ions of the model answers that are named as ions, a comma added after the first; and “with” added between a reaction and its constant in two stems.</small>
