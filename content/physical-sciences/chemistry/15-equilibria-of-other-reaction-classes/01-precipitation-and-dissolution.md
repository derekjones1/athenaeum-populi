---
title: Precipitation and Dissolution
description: >-
  Solubility equilibria and the solubility product, predicting precipitation,
  selective precipitation, and the common ion effect — adapted from OpenStax
  Chemistry 2e, Section 15.1.
source_section: "15.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write chemical equations and equilibrium expressions representing solubility equilibria
- Carry out equilibrium computations involving solubility, equilibrium expressions, and solute concentrations
{{< /callout >}}

Solubility equilibria are established when the dissolution and precipitation of a solute species occur at equal rates. These equilibria underlie many natural and technological processes, ranging from tooth decay to water purification. An understanding of the factors affecting compound solubility is, therefore, essential to the effective management of these processes. This section applies previously introduced equilibrium concepts and tools to systems involving dissolution and precipitation.

## The Solubility Product

Recall from the chapter on solutions ([Section 11.3 Solubility](/physical-sciences/chemistry/11-solutions-and-colloids/03-solubility/)) that the solubility of a substance can vary from essentially zero (*insoluble* or *sparingly soluble*) to infinity (*miscible*). A solute with finite solubility can yield a *saturated* solution when it is added to a solvent in an amount exceeding its solubility, resulting in a heterogeneous mixture of the saturated solution and the excess, undissolved solute. For example, a saturated solution of silver chloride is one in which the equilibrium shown below has been established.

$$\ce{AgCl(s) <=>[dissolution][precipitation] Ag+(aq) + Cl-(aq)}$$

In this solution, an excess of solid AgCl dissolves and dissociates to produce aqueous Ag⁺ and Cl⁻ ions at the same rate that these aqueous ions combine and precipitate to form solid AgCl (shown in the figure below). Because silver chloride is a sparingly soluble salt, the equilibrium concentration of its dissolved ions in the solution is relatively low.

{{< mediafigure src="chemistry/CNX_Chem_15_01_AgCl" kind="diagram" eager="true" alt="Two beakers of pale blue water with a pair of opposed half-arrows between them. In the left beaker a cube of alternating gray and green spheres sits on the bottom among eleven water molecules, each a red sphere with two small white spheres. In the right beaker the cube still sits on the bottom, and two gray spheres and two green spheres float free among eleven water molecules." >}}
Silver chloride is a sparingly soluble ionic solid. When it is added to water, it dissolves slightly and produces a mixture consisting of a very dilute solution of Ag⁺ and Cl⁻ ions in equilibrium with undissolved silver chloride.
{{< /mediafigure >}}

The equilibrium constant for solubility equilibria such as this one is called the **solubility product constant, $K_\text{sp}$**, in this case

$$\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)} \qquad K_\text{sp} = [\ce{Ag+(aq)}][\ce{Cl-(aq)}]$$

Recall that only gases and solutes are represented in equilibrium constant expressions, so the $K_\text{sp}$ does not include a term for the undissolved AgCl. A listing of solubility product constants for several sparingly soluble compounds is provided in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).

**Example.** *Writing Equations and Solubility Products.* Write the dissolution equation and the solubility product expression for each of the following slightly soluble ionic compounds:

(a) AgI, silver iodide, a solid with antiseptic properties

(b) CaCO₃, calcium carbonate, the active ingredient in many over-the-counter chewable antacids

(c) Mg(OH)₂, magnesium hydroxide, the active ingredient in Milk of Magnesia

(d) Mg(NH₄)PO₄, magnesium ammonium phosphate, an essentially insoluble substance used in tests for magnesium

(e) Ca₅(PO₄)₃OH, the mineral apatite, a source of phosphate for fertilizers

**Solution.**

$$\begin{aligned}
&\text{(a)}\ \ce{AgI(s) <=> Ag+(aq) + I-(aq)} \\
&\qquad K_\text{sp} = [\ce{Ag+}][\ce{I-}] \\
&\text{(b)}\ \ce{CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)} \\
&\qquad K_\text{sp} = [\ce{Ca^2+}][\ce{CO3^2-}] \\
&\text{(c)}\ \ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)} \\
&\qquad K_\text{sp} = [\ce{Mg^2+}][\ce{OH-}]^2 \\
&\text{(d)}\ \ce{Mg(NH4)PO4(s) <=> Mg^2+(aq) + NH4+(aq) + PO4^3-(aq)} \\
&\qquad K_\text{sp} = [\ce{Mg^2+}][\ce{NH4+}][\ce{PO4^3-}] \\
&\text{(e)}\ \ce{Ca5(PO4)3OH(s) <=> 5Ca^2+(aq) + 3PO4^3-(aq) + OH-(aq)} \\
&\qquad K_\text{sp} = [\ce{Ca^2+}]^5[\ce{PO4^3-}]^3[\ce{OH-}]
\end{aligned}$$

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: BaSO₄. Enter the dissolution equation."
  answer="BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)"
  answerForm="equation"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: BaSO₄. Enter the solubility product expression, written as Ksp."
  answer="Ksp = [Ba²⁺][SO₄²⁻]"
  answerForm="mass-action"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Ag₂SO₄. Enter the dissolution equation."
  answer="Ag₂SO₄(s) ⇌ 2Ag⁺(aq) + SO₄²⁻(aq)"
  answerForm="equation"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Ag₂SO₄. Enter the solubility product expression, written as Ksp."
  answer="Ksp = [Ag⁺]²[SO₄²⁻]"
  answerForm="mass-action"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Al(OH)₃. Enter the dissolution equation."
  answer="Al(OH)₃(s) ⇌ Al³⁺(aq) + 3OH⁻(aq)"
  answerForm="equation"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Al(OH)₃. Enter the solubility product expression, written as Ksp."
  answer="Ksp = [Al³⁺][OH⁻]³"
  answerForm="mass-action"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Pb(OH)Cl. Enter the dissolution equation."
  answer="Pb(OH)Cl(s) ⇌ Pb²⁺(aq) + OH⁻(aq) + Cl⁻(aq)"
  answerForm="equation"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

{{< textin
  question="Write the dissolution equation and the solubility product for the following slightly soluble compound: Pb(OH)Cl. Enter the solubility product expression, written as Ksp."
  answer="Ksp = [Pb²⁺][OH⁻][Cl⁻]"
  answerForm="mass-action"
  hint="Follow the example above: the solid dissolves into its ions, each with the coefficient its formula gives, and the solubility product expression raises each ion’s concentration to that coefficient."
>}}

### $K_\text{sp}$ and Solubility

The $K_\text{sp}$ of a slightly soluble ionic compound may be simply related to its measured solubility provided the dissolution process involves only dissociation and solvation, for example:

$$\text{M}_p\text{X}_q\text{(s)} \ce{<=>} p\,\text{M}^{m+}\text{(aq)} + q\,\text{X}^{n-}\text{(aq)}$$

For cases such as these, one may derive $K_\text{sp}$ values from provided solubilities, or vice-versa. Calculations of this sort are most conveniently performed using a compound’s molar solubility, measured as moles of dissolved solute per liter of saturated solution.

**Example.** *Calculation of $K_\text{sp}$ from Equilibrium Concentrations.* Fluorite, CaF₂, is a slightly soluble solid that dissolves according to the equation:

$$\ce{CaF2(s) <=> Ca^2+(aq) + 2F-(aq)}$$

The concentration of Ca²⁺ in a saturated solution of CaF₂ is $2.15 \times 10^{-4}$ *M*. What is the solubility product of fluorite?

**Solution.** According to the stoichiometry of the dissolution equation, the fluoride ion molarity of a CaF₂ solution is equal to twice its calcium ion molarity:

$$\begin{aligned}
[\ce{F-}] &= (2\ \text{mol}\ \ce{F-}/1\ \text{mol}\ \ce{Ca^2+})[\ce{Ca^2+}] \\
&= (2)(2.15 \times 10^{-4}\ M) = 4.30 \times 10^{-4}\ M
\end{aligned}$$

*Source note:* the source’s first line leaves out the calcium ion concentration that the mole ratio multiplies.

Substituting the ion concentrations into the $K_\text{sp}$ expression gives

$$K_\text{sp} = [\ce{Ca^2+}][\ce{F-}]^2 = (2.15 \times 10^{-4})(4.30 \times 10^{-4})^2 = 3.98 \times 10^{-11}$$

{{< fillin
  question="In a saturated solution of Mg(OH)₂, the concentration of Mg²⁺ is $1.31 \times 10^{-4}$ *M*. What is the solubility product for Mg(OH)₂? $\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)}$. Enter the value of $K_\text{sp}$."
  answer="8.99\times10^{-12}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$8.99 \times 10^{-12}$"
  hint="Use the stoichiometry of the dissolution equation for the other ion’s concentration, then the solubility product expression, as the fluorite example above does."
>}}

**Example.** *Determination of Molar Solubility from $K_\text{sp}$.* The $K_\text{sp}$ of copper(I) bromide, CuBr, is $6.3 \times 10^{-9}$. Calculate the molar solubility of copper bromide.

**Solution.** The dissolution equation and solubility product expression are

$$\begin{aligned}
&\ce{CuBr(s) <=> Cu+(aq) + Br-(aq)} \\
&K_\text{sp} = [\ce{Cu+}][\ce{Br-}]
\end{aligned}$$

Following the ICE approach to this calculation yields the table

| | $\ce{CuBr(s)}$ | $\ce{Cu+(aq)}$ | $\ce{Br-(aq)}$ |
|---|---|---|---|
| Initial concentration (*M*) | | 0 | 0 |
| Change (*M*) | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | | $x$ | $x$ |

Substituting the equilibrium concentration terms into the solubility product expression and solving for $x$ yields

$$\begin{aligned}
K_\text{sp} &= [\ce{Cu+}][\ce{Br-}] \\
6.3 \times 10^{-9} &= (x)(x) = x^2 \\
x &= \sqrt{(6.3 \times 10^{-9})} = 7.9 \times 10^{-5}\ M
\end{aligned}$$

Since the dissolution stoichiometry shows one mole of copper(I) ion and one mole of bromide ion are produced for each mole of CuBr dissolved, the molar solubility of CuBr is $7.9 \times 10^{-5}$ *M*.

{{< fillin
  question="The $K_\text{sp}$ of AgI is $1.5 \times 10^{-16}$. Calculate the molar solubility of silver iodide. Enter the molar solubility in mol/L."
  answer="1.2\times10^{-8}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.2 \times 10^{-8}\ \text{mol/L}$"
  hint="Set up an ICE table for the dissolution and solve the solubility product expression for $x$, as the copper(I) bromide example above does."
>}}

**Example.** *Determination of Molar Solubility from $K_\text{sp}$.* The $K_\text{sp}$ of calcium hydroxide, Ca(OH)₂, is $1.3 \times 10^{-6}$. Calculate the molar solubility of calcium hydroxide.

**Solution.** The dissolution equation and solubility product expression are

$$\begin{aligned}
&\ce{Ca(OH)2(s) <=> Ca^2+(aq) + 2OH-(aq)} \\
&K_\text{sp} = [\ce{Ca^2+}][\ce{OH-}]^2
\end{aligned}$$

The ICE table for this system is

| | $\ce{Ca(OH)2(s)}$ | $\ce{Ca^2+(aq)}$ | $\ce{2OH-(aq)}$ |
|---|---|---|---|
| Initial concentration (*M*) | | 0 | 0 |
| Change (*M*) | | $+x$ | $+2x$ |
| Equilibrium concentration (*M*) | | $x$ | $2x$ |

Substituting terms for the equilibrium concentrations into the solubility product expression and solving for $x$ gives

$$\begin{aligned}
K_\text{sp} &= [\ce{Ca^2+}][\ce{OH-}]^2 \\
1.3 \times 10^{-6} &= (x)(2x)^2 = (x)(4x^2) = 4x^3 \\
x &= \sqrt[3]{\frac{1.3 \times 10^{-6}}{4}} = 6.9 \times 10^{-3}\ M
\end{aligned}$$

As defined in the ICE table, $x$ is the molarity of calcium ion in the saturated solution. The dissolution stoichiometry shows a 1:1 relation between moles of calcium ion in solution and moles of compound dissolved, and so, the molar solubility of Ca(OH)₂ is $6.9 \times 10^{-3}$ *M*.

{{< fillin
  question="The $K_\text{sp}$ of PbI₂ is $1.4 \times 10^{-8}$. Calculate the molar solubility of lead(II) iodide. Enter the molar solubility in mol/L."
  answer="1.5\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.5 \times 10^{-3}\ \text{mol/L}$"
  hint="Set up an ICE table for the dissolution, with each ion’s change set by its coefficient, and solve the solubility product expression for $x$, as the calcium hydroxide example above does."
>}}

**Example.** *Determination of $K_\text{sp}$ from Gram Solubility.* Many of the pigments used by artists in oil-based paints (shown in the photograph below) are sparingly soluble in water. For example, the solubility of the artist’s pigment chrome yellow, PbCrO₄, is $4.6 \times 10^{-6}$ g/L. Determine the solubility product for PbCrO₄.

{{< mediafigure src="chemistry/CNX_Chem_15_01_OilPaints" kind="photo" alt="A close-up of thick, wet streaks of oil paint swept diagonally across the picture in orange, yellow, and brown, with thin streaks of purple at the upper left, blue-green at the right, and blue at the lower left, and small droplets of water resting on the paint." >}}
Oil paints contain pigments that are very slightly soluble in water. In addition to chrome yellow (PbCrO₄), examples include Prussian blue (Fe₇(CN)₁₈), the reddish-orange color vermilion (HgS), and green color viridian (Cr₂O₃). (credit: Sonny Abesamis)
{{< /mediafigure >}}

**Solution.** Before calculating the solubility product, the provided solubility must be converted to molarity:

$$\begin{aligned}
[\ce{PbCrO4}] &= \frac{4.6 \times 10^{-6}\ \text{g}\ \ce{PbCrO4}}{1\ \text{L}} \times \frac{1\ \text{mol}\ \ce{PbCrO4}}{323.2\ \text{g}\ \ce{PbCrO4}} \\[6pt]
&= \frac{1.423 \times 10^{-8}\ \text{mol}\ \ce{PbCrO4}}{1\ \text{L}} \\[6pt]
&= 1.423 \times 10^{-8}\ M
\end{aligned}$$

The dissolution equation for this compound is

$$\ce{PbCrO4(s) <=> Pb^2+(aq) + CrO4^2-(aq)}$$

The dissolution stoichiometry shows a 1:1 relation between the molar amounts of compound and its two ions, and so both [Pb²⁺] and [CrO₄²⁻] are equal to the molar solubility of PbCrO₄:

$$[\ce{Pb^2+}] = [\ce{CrO4^2-}] = 1.423 \times 10^{-8}\ M$$

$$\begin{aligned}
K_\text{sp} &= [\ce{Pb^2+}][\ce{CrO4^2-}] \\
&= (1.423 \times 10^{-8})(1.423 \times 10^{-8}) = 2.0 \times 10^{-16}
\end{aligned}$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

{{< fillin
  question="The solubility of TlCl [thallium(I) chloride], an intermediate formed when thallium is being isolated from ores, is 3.12 grams per liter at 20 °C. What is its solubility product? Enter the value of $K_\text{sp}$."
  answer="1.69\times10^{-4}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.69 \times 10^{-4}$"
  hint="Convert the gram solubility to a molar solubility with a molar mass computed from the formula, then use the dissolution stoichiometry and the solubility product expression, as the chrome yellow example above does."
>}}

**Example.** *Calculating the Solubility of Hg₂Cl₂.* Calomel, Hg₂Cl₂, is a compound composed of the diatomic ion of mercury(I), Hg₂²⁺, and chloride ions, Cl⁻. Although most mercury compounds are now known to be poisonous, eighteenth-century physicians used calomel as a medication. The treatments caused mercury poisoning in their patients, but calomel is less toxic than soluble mercury compounds because it has a very low solubility, as suggested by its very small $K_\text{sp}$:

$$\ce{Hg2Cl2(s) <=> Hg2^2+(aq) + 2Cl-(aq)} \qquad K_\text{sp} = 1.1 \times 10^{-18}$$

*Source note:* the source says that the patients “rarely suffered any mercury poisoning from the treatments”. Calomel given in small doses over time produced “what we today would characterize as mercury poisoning”, with abundant salivation, sore gums, and loosening of teeth (G. J. Higby and J. A. Mussulman, [“The Bilious Pills of Dr. Rush”](https://lewis-clark.org/?p=1656), *Discover Lewis & Clark*).

Calculate the molar solubility of Hg₂Cl₂.

**Solution.** The dissolution stoichiometry shows a 1:1 relation between the amount of compound dissolved and the amount of mercury(I) ions, and so the molar solubility of Hg₂Cl₂ is equal to the concentration of Hg₂²⁺ ions.

Following the ICE approach results in

| | $\ce{Hg2Cl2(s)}$ | $\ce{Hg2^2+(aq)}$ | $\ce{2Cl-(aq)}$ |
|---|---|---|---|
| Initial concentration (*M*) | | 0 | 0 |
| Change (*M*) | | $+x$ | $+2x$ |
| Equilibrium concentration (*M*) | | $x$ | $2x$ |

Substituting the equilibrium concentration terms into the solubility product expression and solving for $x$ gives

$$\begin{aligned}
K_\text{sp} &= [\ce{Hg2^2+}][\ce{Cl-}]^2 \\
1.1 \times 10^{-18} &= (x)(2x)^2 \\
4x^3 &= 1.1 \times 10^{-18} \\
x &= \sqrt[3]{\left(\frac{1.1 \times 10^{-18}}{4}\right)} = 6.503 \times 10^{-7}\ M \\[6pt]
[\ce{Hg2^2+}] &= 6.5 \times 10^{-7}\ M \\
[\ce{Cl-}] &= 2x = 2(6.503 \times 10^{-7}) = 1.3 \times 10^{-6}\ M
\end{aligned}$$

The dissolution stoichiometry shows the molar solubility of Hg₂Cl₂ is equal to [Hg₂²⁺], or $6.5 \times 10^{-7}$ *M*.

{{< fillin
  question="Determine the molar solubility of MgF₂ from its solubility product: $K_\text{sp}$ = $6.4 \times 10^{-9}$. Enter the molar solubility in mol/L."
  answer="1.2\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.2 \times 10^{-3}\ \text{mol/L}$"
  hint="Set up an ICE table for the dissolution, with each ion’s change set by its coefficient, and solve the solubility product expression for $x$, as the calomel example above does."
>}}

{{< callout type="info" >}}
**How Sciences Interconnect.** *Using Barium Sulfate for Medical Imaging.*

Various types of medical imaging techniques are used to aid diagnoses of illnesses in a noninvasive manner. One such technique utilizes the ingestion of a barium compound before taking an X-ray image. A suspension of barium sulfate, a chalky powder, is ingested by the patient. Since the $K_\text{sp}$ of barium sulfate is $1.08 \times 10^{-10}$, very little of it dissolves as it coats the lining of the patient’s intestinal tract. Barium-coated areas of the digestive tract then appear on an X-ray as white, allowing for greater visual detail than a traditional X-ray (shown in the X-ray image below).

{{< mediafigure src="chemistry/CNX_Chem_15_01_BariumXray" kind="photo" alt="A black-and-white X-ray of a person’s abdomen, the spine faint at the top center and the hip bones at the bottom. The stomach curves across the upper right in solid white, and below it the coiled loops of the intestines fill most of the abdomen in mottled white." >}}
A suspension of barium sulfate coats the intestinal tract, permitting greater visual detail than a traditional X-ray. (credit modification of work by “glitzy queen00”/Wikimedia Commons)
{{< /mediafigure >}}

*Source note:* the source prints this solubility product as $10.08 \times 10^{-10}$, ten times the value for barium sulfate that this book’s [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists; the appendix’s value is printed here.

Medical imaging using barium sulfate can be used to diagnose acid reflux disease, Crohn’s disease, and ulcers in addition to other conditions.

Visit this [website for more information on how barium is used in medical diagnoses and which conditions it is used to diagnose](http://openstax.org/l/16barium).
{{< /callout >}}

## Predicting Precipitation

The equation that describes the equilibrium between solid calcium carbonate and its solvated ions is:

$$\begin{aligned}
&\ce{CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)} \\
&\qquad K_\text{sp} = [\ce{Ca^2+}][\ce{CO3^2-}] = 8.7 \times 10^{-9}
\end{aligned}$$

It is important to realize that this equilibrium is established in any aqueous solution containing Ca²⁺ and CO₃²⁻ ions, not just in a solution formed by saturating water with calcium carbonate. Consider, for example, mixing aqueous solutions of the soluble compounds sodium carbonate and calcium nitrate. If the concentrations of calcium and carbonate ions in the mixture do not yield a reaction quotient, $Q_\text{sp}$, that exceeds the solubility product, $K_\text{sp}$, then no precipitation will occur. If the ion concentrations yield a reaction quotient greater than the solubility product, then precipitation will occur, lowering those concentrations until equilibrium is established ($Q_\text{sp} = K_\text{sp}$). The comparison of $Q_\text{sp}$ to $K_\text{sp}$ to predict precipitation is an example of the general approach to predicting the direction of a reaction first introduced in the chapter on equilibrium ([Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/)). For the specific case of solubility equilibria:

$Q_\text{sp} < K_\text{sp}$: the reaction proceeds in the forward direction (solution is not saturated; no precipitation observed)

$Q_\text{sp} > K_\text{sp}$: the reaction proceeds in the reverse direction (solution is supersaturated; precipitation will occur)

This predictive strategy and related calculations are demonstrated in the next few example exercises.

**Example.** *Precipitation of Mg(OH)₂.* The first step in the preparation of magnesium metal is the precipitation of Mg(OH)₂ from sea water by the addition of lime, Ca(OH)₂, a readily available inexpensive source of OH⁻ ion:

$$\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)} \qquad K_\text{sp} = 8.9 \times 10^{-12}$$

The concentration of Mg²⁺(*aq*) in sea water is 0.0537 *M*. Will Mg(OH)₂ precipitate when enough Ca(OH)₂ is added to give a [OH⁻] of 0.0010 *M*?

**Solution.** Calculation of the reaction quotient under these conditions is shown here:

$$Q = [\ce{Mg^2+}][\ce{OH-}]^2 = (0.0537)(0.0010)^2 = 5.4 \times 10^{-8}$$

Because $Q$ is greater than $K_\text{sp}$ ($Q$ = $5.4 \times 10^{-8}$ is larger than $K_\text{sp}$ = $8.9 \times 10^{-12}$), the reverse reaction will proceed, precipitating magnesium hydroxide until the dissolved ion concentrations have been sufficiently lowered, so that $Q_\text{sp} = K_\text{sp}$.

{{< fillin
  question="Predict whether CaHPO₄ will precipitate from a solution with [Ca²⁺] = 0.0001 *M* and [HPO₄²⁻] = 0.001 *M*. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the reaction quotient, $Q$."
  answer="1\times10^{-7}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1 \times 10^{-7}$"
  hint="Write the reaction quotient for the dissolution of the solid and substitute the given concentrations, as the magnesium hydroxide example above does."
>}}

{{< multiplechoice
  question="Predict whether CaHPO₄ will precipitate from a solution with [Ca²⁺] = 0.0001 *M* and [HPO₄²⁻] = 0.001 *M*. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Will CaHPO₄ precipitate?"
  answer="no"
  hint="Compare the reaction quotient with the solubility product, using the rule for predicting precipitation above."
>}}
yes
no
{{< /multiplechoice >}}

**Example.** *Precipitation of AgCl.* Does silver chloride precipitate when equal volumes of a $2.0 \times 10^{-4}$-*M* solution of AgNO₃ and a $2.0 \times 10^{-4}$-*M* solution of NaCl are mixed?

**Solution.** The equation for the equilibrium between solid silver chloride, silver ion, and chloride ion is:

$$\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$$

The solubility product is $1.6 \times 10^{-10}$ (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/)).

AgCl will precipitate if the reaction quotient calculated from the concentrations in the mixture of AgNO₃ and NaCl is greater than $K_\text{sp}$. Because the volume doubles when equal volumes of AgNO₃ and NaCl solutions are mixed, each concentration is reduced to half its initial value

$$\frac{1}{2}(2.0 \times 10^{-4})\ M = 1.0 \times 10^{-4}\ M$$

The reaction quotient, $Q$, is greater than $K_\text{sp}$ for AgCl, so a supersaturated solution is formed:

$$Q = [\ce{Ag+}][\ce{Cl-}] = (1.0 \times 10^{-4})(1.0 \times 10^{-4}) = 1.0 \times 10^{-8} > K_\text{sp}$$

AgCl will precipitate from the mixture until the dissolution equilibrium is established, with $Q$ equal to $K_\text{sp}$.

{{< fillin
  question="Will KClO₄ precipitate when 20 mL of a 0.050-*M* solution of K⁺ is added to 80 mL of a 0.50-*M* solution of ClO₄⁻? (Hint: Use the dilution equation to calculate the concentrations of potassium and perchlorate ions in the mixture.) (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the reaction quotient, $Q$."
  answer="4.0\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.0 \times 10^{-3}$"
  hint="Find each ion’s concentration in the combined volume with the dilution equation, then write the reaction quotient for the dissolution, as the silver chloride example above does."
>}}

{{< multiplechoice
  question="Will KClO₄ precipitate when 20 mL of a 0.050-*M* solution of K⁺ is added to 80 mL of a 0.50-*M* solution of ClO₄⁻? (Hint: Use the dilution equation to calculate the concentrations of potassium and perchlorate ions in the mixture.) (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Will KClO₄ precipitate?"
  answer="no"
  hint="Compare the reaction quotient with the solubility product, using the rule for predicting precipitation above."
>}}
yes
no
{{< /multiplechoice >}}

**Example.** *Precipitation of Calcium Oxalate.* Blood will not clot if calcium ions are removed from its plasma. Some blood collection tubes contain salts of the oxalate ion, C₂O₄²⁻, for this purpose (shown in the photograph below). At sufficiently high concentrations, the calcium and oxalate ions form solid CaC₂O₄·H₂O (calcium oxalate monohydrate). The concentration of Ca²⁺ in a sample of blood serum is $2.2 \times 10^{-3}$ *M*. What concentration of C₂O₄²⁻ ion must be established before CaC₂O₄·H₂O begins to precipitate?

{{< mediafigure src="chemistry/CNX_Chem_15_01_Blood" kind="photo" alt="Six capped blood-collection tubes of dark red blood lie on and beside a printed laboratory form: two with purple caps, three with tan caps, and one with a red cap, each tube with a printed label. Two of the tan-capped tubes show a pale yellow layer at their closed ends." >}}
Anticoagulants can be added to blood that will combine with the Ca²⁺ ions in blood serum and prevent the blood from clotting. (credit: modification of work by Neeta Lind)
{{< /mediafigure >}}

**Solution.** The equilibrium expression is:

$$\ce{CaC2O4*H2O(s) <=> Ca^2+(aq) + C2O4^2-(aq) + H2O(l)}$$

For this reaction:

$$K_\text{sp} = [\ce{Ca^2+}][\ce{C2O4^2-}] = 1.96 \times 10^{-9}$$

(see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/))

Substitute the provided calcium ion concentration into the solubility product expression and solve for oxalate concentration:

$$\begin{aligned}
Q = K_\text{sp} = [\ce{Ca^2+}][\ce{C2O4^2-}] &= 1.96 \times 10^{-9} \\
(2.2 \times 10^{-3})[\ce{C2O4^2-}] &= 1.96 \times 10^{-9} \\[6pt]
[\ce{C2O4^2-}] = \frac{1.96 \times 10^{-9}}{2.2 \times 10^{-3}} &= 8.9 \times 10^{-7}\ M
\end{aligned}$$

A concentration of $[\ce{C2O4^2-}]$ = $8.9 \times 10^{-7}$ *M* is necessary to initiate the precipitation of CaC₂O₄·H₂O under these conditions.

*Source note:* the source’s solution writes the solid without its water. The compound of the question, and the one whose solubility product [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists, is the monohydrate.

{{< fillin
  question="If a solution contains 0.0020 mol of CrO₄²⁻ per liter, what concentration of Ag⁺ ion must be reached by adding solid AgNO₃ before Ag₂CrO₄ begins to precipitate? Neglect any increase in volume upon adding the solid silver nitrate. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of Ag⁺ in mol/L."
  answer="6.7\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.7 \times 10^{-5}\ \text{mol/L}$"
  hint="Write the solubility product expression for the solid, set it equal to the solubility product, and solve for the unknown concentration, as the calcium oxalate example above does."
>}}

**Example.** *Concentrations Following Precipitation.* Clothing washed in water that has a manganese [Mn²⁺(*aq*)] concentration exceeding 0.1 mg/L ($1.8 \times 10^{-6}$ *M*) may be stained by the manganese upon oxidation, but the amount of Mn²⁺ in the water can be decreased by adding a base to precipitate Mn(OH)₂. What pH is required to keep [Mn²⁺] equal to $1.8 \times 10^{-6}$ *M*?

**Solution.** The dissolution of Mn(OH)₂ is described by the equation:

$$\ce{Mn(OH)2(s) <=> Mn^2+(aq) + 2OH-(aq)} \qquad K_\text{sp} = 2 \times 10^{-13}$$

At equilibrium:

$$K_\text{sp} = [\ce{Mn^2+}][\ce{OH-}]^2$$

or

$$(1.8 \times 10^{-6})[\ce{OH-}]^2 = 2 \times 10^{-13}$$

so

$$[\ce{OH-}] = 3.333 \times 10^{-4}\ M$$

Calculate the pH from the pOH:

$$\begin{aligned}
\text{pOH} &= -\log[\ce{OH-}] = -\log(3.333 \times 10^{-4}) = 3.477 \\
\text{pH} &= 14.00 - \text{pOH} = 14.00 - 3.477 = 10.5
\end{aligned}$$

(final result rounded to one significant digit, limited by the certainty of the $K_\text{sp}$)

*Source note:* the source prints this pH as 10.52, with two decimal places. A solubility product of one significant figure gives the hydroxide ion concentration one significant figure, and the pH of a concentration of one significant figure has one decimal place, as the parenthesis above says; the pH is printed here to that place.

{{< fillin
  question="The first step in the preparation of magnesium metal is the precipitation of Mg(OH)₂ from sea water by the addition of Ca(OH)₂. The concentration of Mg²⁺(*aq*) in sea water is $5.37 \times 10^{-2}$ *M*. Calculate the pH at which [Mg²⁺] is decreased to $1.0 \times 10^{-5}$ *M*. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the pH."
  answer="10.97"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$10.97$"
  hint="Solve the solubility product expression for the hydroxide ion concentration at the given magnesium ion concentration, then find the pOH and the pH, as the manganese example above does."
>}}

In solutions containing two or more ions that may form insoluble compounds with the same counter ion, an experimental strategy called **selective precipitation** may be used to remove individual ions from solution. By increasing the counter ion concentration in a controlled manner, ions in solution may be precipitated individually, assuming their compound solubilities are adequately different. In solutions with equal concentrations of target ions, the ion whose compound reaches its solubility product at the lowest concentration of counter ion will precipitate first (for compounds of the same formula type, the one with the smallest $K_\text{sp}$), with the other ions subsequently precipitating as their compounds’ solubility products are reached. As an illustration of this technique, the next example exercise describes separation of two halide ions via precipitation of one as a silver salt.

*Source note:* the source says here that the ion forming the least soluble compound precipitates first. That holds for compounds of the same formula type; between formula types the order is set by the solubility products and the concentrations (by [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/)’s values, from a solution 0.10 *M* in each of Ag⁺ and Ca²⁺, Ag₃PO₄ begins to precipitate before the less soluble Ca₃(PO₄)₂).

{{< callout type="info" >}}
**Chemistry in Everyday Life.** *The Role of Precipitation in Wastewater Treatment.*

Solubility equilibria are useful tools in the treatment of wastewater carried out in facilities that may treat the municipal water in your city or town (shown in the photograph below). Specifically, selective precipitation is used to remove contaminants from wastewater before it is released back into natural bodies of water. For example, phosphate ions (PO₄³⁻) are often present in the water discharged from manufacturing facilities. An abundance of phosphate causes excess algae to grow, which impacts the amount of oxygen available for marine life as well as making water unsuitable for human consumption.

{{< mediafigure src="chemistry/CNX_Chem_15_01_Wastewater" kind="photo" alt="An aerial photograph of a wastewater treatment plant: rows of large circular tanks of dark water, each crossed by a bridge from its rim to a hub at its center, set in green lawns between roads, with long rectangular basins at the top, low buildings, and a parking lot of cars along the bottom." >}}
Wastewater treatment facilities, such as this one, remove contaminants from wastewater before the water is released back into the natural environment. (credit: “eutrophication&hypoxia”/Wikimedia Commons)
{{< /mediafigure >}}

One common way to remove phosphates from water is by the addition of calcium hydroxide, or lime, Ca(OH)₂. As the water is made more basic, the calcium ions react with phosphate ions to produce hydroxyapatite, Ca₅(PO₄)₃OH, which then precipitates out of the solution:

$$\ce{5Ca^2+ + 3PO4^3- + OH- <=> Ca5(PO4)3OH(s)}$$

Because the amount of calcium ion added does not result in exceeding the solubility products for other calcium salts, the anions of those salts remain behind in the wastewater. The precipitate is then removed by filtration and the water is brought back to a neutral pH by the addition of CO₂ in a recarbonation process. Other chemicals can also be used for the removal of phosphates by precipitation, including iron(III) chloride and aluminum sulfate.

View this [site for more information on how phosphorus is removed from wastewater](http://openstax.org/l/16Wastewater).
{{< /callout >}}

**Example.** *Precipitation of Silver Halides.* A solution contains 0.00010 mol of KBr and 0.10 mol of KCl per liter. AgNO₃ is gradually added to this solution. Which forms first, solid AgBr or solid AgCl?

**Solution.** The two equilibria involved are:

$$\begin{aligned}
\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)} &\qquad K_\text{sp} = 1.6 \times 10^{-10} \\
\ce{AgBr(s) <=> Ag+(aq) + Br-(aq)} &\qquad K_\text{sp} = 5.0 \times 10^{-13}
\end{aligned}$$

If the solution contained about *equal* concentrations of Cl⁻ and Br⁻, then the silver salt with the smaller $K_\text{sp}$ (AgBr) would precipitate first. The concentrations are not equal, however, so the [Ag⁺] at which AgCl begins to precipitate and the [Ag⁺] at which AgBr begins to precipitate must be calculated. The salt that forms at the lower [Ag⁺] precipitates first.

AgBr precipitates when $Q$ equals $K_\text{sp}$ for AgBr

$$\begin{aligned}
Q_\text{sp} = K_\text{sp} = [\ce{Ag+}][\ce{Br-}] = [\ce{Ag+}](0.00010) &= 5.0 \times 10^{-13} \\[6pt]
[\ce{Ag+}] = \frac{5.0 \times 10^{-13}}{0.00010} &= 5.0 \times 10^{-9}\ M
\end{aligned}$$

AgBr begins to precipitate when [Ag⁺] is $5.0 \times 10^{-9}$ *M*.

For AgCl: AgCl precipitates when $Q$ equals $K_\text{sp}$ for AgCl ($1.6 \times 10^{-10}$). When [Cl⁻] = 0.10 *M*:

$$\begin{aligned}
Q_\text{sp} = K_\text{sp} = [\ce{Ag+}][\ce{Cl-}] = [\ce{Ag+}](0.10) &= 1.6 \times 10^{-10} \\[6pt]
[\ce{Ag+}] = \frac{1.6 \times 10^{-10}}{0.10} &= 1.6 \times 10^{-9}\ M
\end{aligned}$$

AgCl begins to precipitate when [Ag⁺] is $1.6 \times 10^{-9}$ *M*.

AgCl begins to precipitate at a lower [Ag⁺] than AgBr, so AgCl begins to precipitate first. Note the chloride ion concentration of the initial mixture was significantly greater than the bromide ion concentration, and so silver chloride precipitated first despite having a $K_\text{sp}$ greater than that of silver bromide.

{{< fillin
  question="If silver nitrate solution is added to a solution which is 0.050 *M* in both Cl⁻ and Br⁻ ions, at what [Ag⁺] would precipitation begin, and what would be the formula of the precipitate? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of Ag⁺ in mol/L."
  answer="1.0\times10^{-11}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.0 \times 10^{-11}\ \text{mol/L}$"
  hint="For each salt, find the silver ion concentration at which its reaction quotient reaches its solubility product; the salt that needs the lower concentration forms first."
>}}

{{< textin
  question="If silver nitrate solution is added to a solution which is 0.050 *M* in both Cl⁻ and Br⁻ ions, at what [Ag⁺] would precipitation begin, and what would be the formula of the precipitate? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the formula of the precipitate."
  answer="AgBr"
  answerForm="formula"
  hint="For each salt, find the silver ion concentration at which its reaction quotient reaches its solubility product; the salt that needs the lower concentration forms first."
>}}

## Common Ion Effect

Compared with pure water, the solubility of an ionic compound is less in aqueous solutions containing a *common ion* (one also produced by dissolution of the ionic compound). This is an example of a phenomenon known as the **common ion effect**, which is a consequence of the law of mass action that may be explained using Le Châtelier’s principle. Consider the dissolution of silver iodide:

$$\ce{AgI(s) <=> Ag+(aq) + I-(aq)}$$

This solubility equilibrium may be shifted left by the addition of either silver(I) or iodide ions, resulting in the precipitation of AgI and lowered concentrations of dissolved Ag⁺ and I⁻. In solutions that already contain either of these ions, less AgI may be dissolved than in solutions without these ions.

This effect may also be explained in terms of mass action as represented in the solubility product expression:

$$K_\text{sp} = [\ce{Ag+}][\ce{I-}]$$

The mathematical product of silver(I) and iodide ion molarities is constant in an equilibrium mixture *regardless of the source of the ions*, and so an increase in one ion’s concentration must be balanced by a proportional decrease in the other.

{{< callout type="info" >}}
**Link to Learning**

View this [simulation to explore various aspects of the common ion effect](http://openstax.org/l/16solublesalts).
{{< /callout >}}

**Example.** *Common Ion Effect on Solubility.* What is the effect on the amount of solid Mg(OH)₂ and the concentrations of Mg²⁺ and OH⁻ when each of the following is added to a saturated solution of Mg(OH)₂?

(a) MgCl₂

(b) KOH

(c) NaNO₃

(d) Mg(OH)₂

**Solution.** The solubility equilibrium is

$$\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)}$$

(a) Adding a common ion, Mg²⁺, will increase the concentration of this ion and shift the solubility equilibrium to the left, decreasing the concentration of hydroxide ion and increasing the amount of undissolved magnesium hydroxide.

(b) Adding a common ion, OH⁻, will increase the concentration of this ion and shift the solubility equilibrium to the left, decreasing the concentration of magnesium ion and increasing the amount of undissolved magnesium hydroxide.

(c) The added compound does not contain a common ion, and no effect on the magnesium hydroxide solubility equilibrium is expected.

(d) Adding more solid magnesium hydroxide will increase the amount of undissolved compound in the mixture. The solution is already saturated, though, so the concentrations of dissolved magnesium and hydroxide ions will remain the same.

$$Q = [\ce{Mg^2+}][\ce{OH-}]^2$$

Thus, changing the amount of solid magnesium hydroxide in the mixture has no effect on the value of $Q$, and no shift is required to restore $Q$ to the value of the equilibrium constant.

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: Ni(NO₃)₂. What is the effect on the amount of solid NiCO₃?"
  answer="increases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: Ni(NO₃)₂. What is the effect on the concentration of Ni²⁺?"
  answer="increases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: Ni(NO₃)₂. What is the effect on the concentration of CO₃²⁻?"
  answer="decreases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: KClO₄. What is the effect on the amount of solid NiCO₃?"
  answer="no effect"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: KClO₄. What is the effect on the concentration of Ni²⁺?"
  answer="no effect"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: KClO₄. What is the effect on the concentration of CO₃²⁻?"
  answer="no effect"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: NiCO₃. What is the effect on the amount of solid NiCO₃?"
  answer="increases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: NiCO₃. What is the effect on the concentration of Ni²⁺?"
  answer="no effect"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: NiCO₃. What is the effect on the concentration of CO₃²⁻?"
  answer="no effect"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: K₂CO₃. What is the effect on the amount of solid NiCO₃?"
  answer="increases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: K₂CO₃. What is the effect on the concentration of Ni²⁺?"
  answer="decreases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when the following is added to a saturated solution of NiCO₃: K₂CO₃. What is the effect on the concentration of CO₃²⁻?"
  answer="increases"
  hint="Ask whether the added compound supplies an ion of the solubility equilibrium, and how that changes the reaction quotient, as the magnesium hydroxide example above does."
>}}
increases
decreases
no effect
{{< /multiplechoice >}}

**Example.** *Common Ion Effect.* Calculate the molar solubility of cadmium sulfide (CdS) in a 0.010-*M* solution of cadmium bromide (CdBr₂). The $K_\text{sp}$ of CdS is $1.0 \times 10^{-28}$.

**Solution.** This calculation can be performed using the ICE approach:

$$\ce{CdS(s) <=> Cd^2+(aq) + S^2-(aq)}$$

| | $\ce{CdS(s)}$ | $\ce{Cd^2+(aq)}$ | $\ce{S^2-(aq)}$ |
|---|---|---|---|
| Initial concentration (*M*) | | 0.010 | 0 |
| Change (*M*) | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | | $0.010 + x$ | $x$ |

$$\begin{aligned}
K_\text{sp} = [\ce{Cd^2+}][\ce{S^2-}] &= 1.0 \times 10^{-28} \\
(0.010 + x)(x) &= 1.0 \times 10^{-28}
\end{aligned}$$

Because $K_\text{sp}$ is very small, assume $x$ ≪ 0.010 and solve the simplified equation for $x$:

$$\begin{aligned}
(0.010)(x) &= 1.0 \times 10^{-28} \\
x &= 1.0 \times 10^{-26}\ M
\end{aligned}$$

The molar solubility of CdS in this solution is $1.0 \times 10^{-26}$ *M*.

{{< fillin
  question="Calculate the molar solubility of aluminum hydroxide, Al(OH)₃, in a 0.015-*M* solution of aluminum nitrate, Al(NO₃)₃. The $K_\text{sp}$ of Al(OH)₃ is $2 \times 10^{-32}$. Enter the molar solubility in mol/L."
  answer="4\times10^{-11}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$4 \times 10^{-11}\ \text{mol/L}$"
  hint="Set up an ICE table with the common ion already present, assume the change in its concentration is small, and solve the solubility product expression, as the cadmium sulfide example above does; mind the coefficient of the hydroxide ion."
>}}

## Summary

- The equilibrium constant for an equilibrium involving the precipitation or dissolution of a slightly soluble ionic solid is called the solubility product, $K_\text{sp}$, of the solid. For a heterogeneous equilibrium involving the slightly soluble solid $\text{M}_p\text{X}_q$ and its ions $\text{M}^{m+}$ and $\text{X}^{n-}$: $\text{M}_p\text{X}_q\text{(s)} \ce{<=>} p\,\text{M}^{m+}\text{(aq)} + q\,\text{X}^{n-}\text{(aq)}$ the solubility product expression is: $K_\text{sp} = [\text{M}^{m+}]^p[\text{X}^{n-}]^q$
- The solubility product of a slightly soluble electrolyte can be calculated from its solubility; conversely, its solubility can be calculated from its $K_\text{sp}$, provided the only significant reaction that occurs when the solid dissolves is the formation of its ions.
- A slightly soluble electrolyte begins to precipitate when the magnitude of the reaction quotient for the dissolution reaction exceeds the magnitude of the solubility product. Precipitation continues until the reaction quotient equals the solubility product.

## Key equations

- $\text{M}_p\text{X}_q\text{(s)} \ce{<=>} p\,\text{M}^{m+}\text{(aq)} + q\,\text{X}^{n-}\text{(aq)}$
- $K_\text{sp} = [\text{M}^{m+}]^p[\text{X}^{n-}]^q$

## Key terms

- **common ion effect** — effect on equilibrium when a substance with an ion in common with the dissolved species is added to the solution; causes a decrease in the solubility of an ionic species, or a decrease in the ionization of a weak acid or base.
- **molar solubility** — solubility of a compound expressed in units of moles per liter (mol/L).
- **selective precipitation** — process in which ions are separated using differences in their solubility with a given precipitating reagent.
- **solubility product constant ($K_\text{sp}$)** — equilibrium constant for the dissolution of an ionic compound.

## Practice

*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through. The answers here are worked from this book’s table (Appendix A), and only the final result is rounded, so some differ from the source’s in their last digits.

### Write chemical equations and equilibrium expressions representing solubility equilibria

#### Changes in concentration

Use the row below, for silver iodide, to answer the next question.

| | $\ce{AgI(s)}$ | $\ce{Ag+(aq)}$ | $\ce{I-(aq)}$ |
|---|---|---|---|
| Change |  | $x$ | ___ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{AgI(s) <=> Ag+(aq) + I-(aq)}$. The change for Ag⁺ is $x$. Enter the change for I⁻ in terms of $x$."
  answer="x"
  answerDisplay="$+x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

Use the row below, for calcium carbonate, to answer the next question.

| | $\ce{CaCO3(s)}$ | $\ce{Ca^2+(aq)}$ | $\ce{CO3^2-(aq)}$ |
|---|---|---|---|
| Change |  | ___ | $x$ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)}$. The change for CO₃²⁻ is $x$. Enter the change for Ca²⁺ in terms of $x$."
  answer="x"
  answerDisplay="$+x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

Use the row below, for magnesium hydroxide, to answer the next question.

| | $\ce{Mg(OH)2(s)}$ | $\ce{Mg^2+(aq)}$ | $\ce{2OH-(aq)}$ |
|---|---|---|---|
| Change |  | $x$ | ___ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)}$. The change for Mg²⁺ is $x$. Enter the change for OH⁻ in terms of $x$."
  answer="2x"
  answerDisplay="$+2x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

Use the row below, for magnesium phosphate, to answer the next question.

| | $\ce{Mg3(PO4)2(s)}$ | $\ce{3Mg^2+(aq)}$ | $\ce{2PO4^3-(aq)}$ |
|---|---|---|---|
| Change |  | $x$ | ___ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{Mg3(PO4)2(s) <=> 3Mg^2+(aq) + 2PO4^3-(aq)}$. The change for Mg²⁺ is $x$. Enter the change for PO₄³⁻ in terms of $x$."
  answer="\frac{2}{3}x"
  answerDisplay="$+\frac{2}{3}x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

Use the row below, for the mineral apatite, to answer the next two questions.

| | $\ce{Ca5(PO4)3OH(s)}$ | $\ce{5Ca^2+(aq)}$ | $\ce{3PO4^3-(aq)}$ | $\ce{OH-(aq)}$ |
|---|---|---|---|---|
| Change |  | ___ | ___ | $x$ |

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{Ca5(PO4)3OH(s) <=> 5Ca^2+(aq) + 3PO4^3-(aq) + OH-(aq)}$. The change for OH⁻ is $x$. Enter the change for Ca²⁺ in terms of $x$."
  answer="5x"
  answerDisplay="$+5x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

{{< fillin
  question="Complete the changes in concentrations for the following reaction: $\ce{Ca5(PO4)3OH(s) <=> 5Ca^2+(aq) + 3PO4^3-(aq) + OH-(aq)}$. The change for OH⁻ is $x$. Enter the change for PO₄³⁻ in terms of $x$."
  answer="3x"
  answerDisplay="$+3x$"
  hint="Relate each change to the given one through the coefficients of the dissolution equation, as the ICE tables of the examples above do."
>}}

*Source note:* the source prints the reactions of the questions above with a one-way arrow. A slightly soluble solid and its ions are at equilibrium, and this book writes such reactions with the equilibrium arrow.

#### Solubility equilibria and their conditions

{{< selfcheck question="How do the concentrations of Ag⁺ and CrO₄²⁻ in a saturated solution above 1.0 g of solid Ag₂CrO₄ change when 100 g of solid Ag₂CrO₄ is added to the system? Explain." hint="Recall which species appear in the solubility product expression, and why." >}}
There is no change. A solid has an activity of 1 whether there is a little or a lot.
===CHECKS===
there is no change
a solid has an activity of 1 whether there is a little or a lot
{{< /selfcheck >}}

{{< selfcheck question="What additional information do we need to answer the following question: How is the equilibrium of solid silver bromide with a saturated solution of its ions affected when the temperature is raised?" hint="Recall what an equilibrium constant depends on, and what a solubility product is calculated from." >}}
The solubility of silver bromide at the new temperature must be known. Normally the solubility increases and some of the solid silver bromide will dissolve.
===CHECKS===
the solubility of silver bromide at the new temperature must be known
normally the solubility increases
some of the solid silver bromide will dissolve
{{< /selfcheck >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? AgCl."
  answer="no"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? BaSO₄."
  answer="no"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? CaF₂."
  answer="yes"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? Hg₂I₂."
  answer="no"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? MnCO₃."
  answer="yes"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following slightly soluble compound have a solubility greater than that calculated from its solubility product because of hydrolysis of the anion present? ZnS."
  answer="yes"
  hint="Ask whether the anion is a base that reacts with water to an appreciable extent, as Section 14.4 Hydrolysis of Salts describes."
>}}
yes
no
{{< /multiplechoice >}}

#### Dissolution equations and solubility product expressions

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: LaF₃. Enter the ionic equation for the dissolution."
  answer="LaF₃(s) ⇌ La³⁺(aq) + 3F⁻(aq)"
  answerForm="equation"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: LaF₃. Enter the Kₛₚ expression, written as Ksp."
  answer="Ksp = [La³⁺][F⁻]³"
  answerForm="mass-action"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: CaCO₃. Enter the ionic equation for the dissolution."
  answer="CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq)"
  answerForm="equation"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: CaCO₃. Enter the Kₛₚ expression, written as Ksp."
  answer="Ksp = [Ca²⁺][CO₃²⁻]"
  answerForm="mass-action"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: Ag₂SO₄. Enter the ionic equation for the dissolution."
  answer="Ag₂SO₄(s) ⇌ 2Ag⁺(aq) + SO₄²⁻(aq)"
  answerForm="equation"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: Ag₂SO₄. Enter the Kₛₚ expression, written as Ksp."
  answer="Ksp = [Ag⁺]²[SO₄²⁻]"
  answerForm="mass-action"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: Pb(OH)₂. Enter the ionic equation for the dissolution."
  answer="Pb(OH)₂(s) ⇌ Pb²⁺(aq) + 2OH⁻(aq)"
  answerForm="equation"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

{{< textin
  question="Write the ionic equation for the dissolution and the Kₛₚ expression for the following slightly soluble ionic compound: Pb(OH)₂. Enter the Kₛₚ expression, written as Ksp."
  answer="Ksp = [Pb²⁺][OH⁻]²"
  answerForm="mass-action"
  hint="Write the solid on the left and its ions on the right, each with the coefficient its formula gives, then raise each ion’s concentration to its coefficient."
>}}

### Carry out equilibrium computations involving solubility, equilibrium expressions, and solute concentrations

#### Solubility products and molar solubilities

{{< fillin
  question="Solubilities for the following compound are provided in grams per 100 mL of water. Because this compound is only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product. BaSeO₄, 0.0118 g/100 mL. Enter the value of $K_\text{sp}$."
  answer="1.77\times10^{-7}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.77 \times 10^{-7}$"
  hint="Convert the gram solubility to a molar solubility with a molar mass computed from the formula, write each ion’s concentration from the dissolution stoichiometry, and substitute into the solubility product expression."
>}}

{{< fillin
  question="Solubilities for the following compound are provided in grams per 100 mL of water. Because this compound is only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product. Ba(BrO₃)₂·H₂O, 0.30 g/100 mL. Enter the value of $K_\text{sp}$."
  answer="1.6\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-6}$"
  hint="Convert the gram solubility to a molar solubility with a molar mass computed from the formula, write each ion’s concentration from the dissolution stoichiometry, and substitute into the solubility product expression."
>}}

{{< fillin
  question="Solubilities for the following compound are provided in grams per 100 mL of water. Because this compound is only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product. NH₄MgAsO₄·6H₂O, 0.038 g/100 mL. Enter the value of $K_\text{sp}$."
  answer="2.3\times10^{-9}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.3 \times 10^{-9}$"
  hint="Convert the gram solubility to a molar solubility with a molar mass computed from the formula, write each ion’s concentration from the dissolution stoichiometry, and substitute into the solubility product expression."
>}}

{{< fillin
  question="Solubilities for the following compound are provided in grams per 100 mL of water. Because this compound is only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product. La₂(MoO₄)₃, 0.00179 g/100 mL. Carry extra digits through the calculation. Enter the value of $K_\text{sp}$."
  answer="7.95\times10^{-22}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$7.95 \times 10^{-22}$"
  hint="Convert the gram solubility to a molar solubility with a molar mass computed from the formula, write each ion’s concentration from the dissolution stoichiometry, and substitute into the solubility product expression."
>}}

*Source note:* the answer graded here is not the one the source prints for the solubility product of La₂(MoO₄)₃; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the molar solubility of the following from its [solubility product](/physical-sciences/chemistry/appendices/j-solubility-products/): KHC₄H₄O₆. Enter the molar solubility in mol/L."
  answer="2\times10^{-2}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$2 \times 10^{-2}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the molar solubility of the following from its [solubility product](/physical-sciences/chemistry/appendices/j-solubility-products/): PbI₂. Enter the molar solubility in mol/L."
  answer="1.5\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.5 \times 10^{-3}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the molar solubility of the following from its [solubility product](/physical-sciences/chemistry/appendices/j-solubility-products/): Ag₄[Fe(CN)₆], a salt containing the Fe(CN)₆⁴⁻ ion. Enter the molar solubility in mol/L."
  answer="2.27\times10^{-9}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.27 \times 10^{-9}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the molar solubility of the following from its [solubility product](/physical-sciences/chemistry/appendices/j-solubility-products/): Hg₂I₂. Enter the molar solubility in mol/L."
  answer="2.2\times10^{-10}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.2 \times 10^{-10}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

#### Common ion effect

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. AgCl(*s*) in 0.025 *M* NaCl. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Ag⁺ in mol/L."
  answer="6.4\times10^{-9}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.4 \times 10^{-9}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. AgCl(*s*) in 0.025 *M* NaCl. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Cl⁻ in mol/L."
  answer="0.025"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.025\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

{{< selfcheck question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. AgCl(*s*) in 0.025 *M* NaCl. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).)" hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration." >}}
$6.4 \times 10^{-9}$ *M* = [Ag⁺], [Cl⁻] = 0.025 *M*. Check: $(6.4 \times 10^{-9}\ M)/(0.025\ M) \times 100\% = 2.6 \times 10^{-5}\%$, an insignificant change.
===CHECKS===
6.4 × 10⁻⁹ M = [Ag⁺]
an insignificant change
{{< /selfcheck >}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. CaF₂(*s*) in 0.00133 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Ca²⁺ in mol/L."
  answer="2.3\times10^{-5}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$2.3 \times 10^{-5}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

*Source note:* the answer graded here is not the one the source prints for the calcium ion concentration; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. CaF₂(*s*) in 0.00133 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of F⁻ in mol/L."
  answer="0.00133"
  accept="0.00137;;0.00138"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.00133\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< selfcheck question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. CaF₂(*s*) in 0.00133 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).)" hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration." >}}
$2.3 \times 10^{-5}$ *M* = [Ca²⁺], [F⁻] = 0.00133 *M*. Check: $2(2.26 \times 10^{-5}\ M)/(0.00133\ M) \times 100\% = 3.40\%$. This value is less than 5% and can be ignored.
===CHECKS===
2.3 × 10⁻⁵ M = [Ca²⁺]
this value is less than 5% and can be ignored
{{< /selfcheck >}}

*Source note:* the model answer above prints the calcium ion and fluoride ion concentrations as they are graded above, and its check compares the change in the fluoride ion concentration with that concentration; the source’s answer prints other values for both concentrations, and its check divides the change in the calcium ion concentration by the fluoride ion concentration.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Ag₂SO₄(*s*) in 0.500 L of a solution containing 19.50 g of K₂SO₄. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of SO₄²⁻ in mol/L."
  answer="0.224"
  accept="0.227"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$0.224\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Ag₂SO₄(*s*) in 0.500 L of a solution containing 19.50 g of K₂SO₄. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Ag⁺ in mol/L."
  answer="7.3\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$7.3 \times 10^{-3}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

*Source note:* the answer graded here is not the one the source prints for the silver ion concentration; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< selfcheck question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Ag₂SO₄(*s*) in 0.500 L of a solution containing 19.50 g of K₂SO₄. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).)" hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration." >}}
0.224 *M* = [SO₄²⁻]; [Ag⁺] = $7.3 \times 10^{-3}$ *M*. Check: $(3.66 \times 10^{-3})/(0.2238) \times 100\% = 1.64\%$; the condition is satisfied.
===CHECKS===
0.224 M = [SO₄²⁻]
the condition is satisfied
{{< /selfcheck >}}

*Source note:* the model answer above prints the two concentrations as they are graded above, the change in the sulfate concentration with the digits that are carried, and the check as a percentage; the source’s answer prints other values for both concentrations and gives the check as a fraction after “× 100%”.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Zn(OH)₂(*s*) in a solution buffered at a pH of 11.45. (The solubility product of Zn(OH)₂ is $4.5 \times 10^{-17}$.) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="2.8\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.8 \times 10^{-3}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Zn(OH)₂(*s*) in a solution buffered at a pH of 11.45. (The solubility product of Zn(OH)₂ is $4.5 \times 10^{-17}$.) Enter the equilibrium concentration of Zn²⁺ in mol/L."
  answer="5.7\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.7 \times 10^{-12}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration."
>}}

{{< selfcheck question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. Zn(OH)₂(*s*) in a solution buffered at a pH of 11.45. (The solubility product of Zn(OH)₂ is $4.5 \times 10^{-17}$.)" hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, assume the change in that concentration is small, solve the solubility product expression, and check the change against 5% of the initial concentration." >}}
[OH⁻] = $2.8 \times 10^{-3}$ *M*; $5.7 \times 10^{-12}$ *M* = [Zn²⁺]. Check: $2(5.67 \times 10^{-12})/(2.82 \times 10^{-3}) \times 100\% = 4.0 \times 10^{-7}\%$; $2x$ is less than 5% of [OH⁻] and is, therefore, negligible.
===CHECKS===
2*x* is less than 5% of [OH⁻]
is, therefore, negligible
{{< /selfcheck >}}

*Source note:* the check in the model answer above compares the change in the hydroxide ion concentration, two ions for each zinc ion, with that concentration; the source’s check uses the zinc ion concentration alone.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. TlCl(*s*) in 0.025 *M* TlNO₃. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Tl⁺ in mol/L."
  answer="0.031"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.031\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

*Source note:* the source’s answer labels this concentration with the symbol of another element, a misprint for Tl⁺.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. TlCl(*s*) in 0.025 *M* TlNO₃. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Cl⁻ in mol/L."
  answer="0.0056"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.0056\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

{{< multiplechoice
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. TlCl(*s*) in 0.025 *M* TlNO₃. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Is it appropriate to neglect the change in the initial concentration of the common ion?"
  answer="no"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. BaF₂(*s*) in 0.313 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Ba²⁺ in mol/L."
  answer="2.4\times10^{-4}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.4 \times 10^{-4}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. BaF₂(*s*) in 0.313 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of F⁻ in mol/L."
  answer="0.313"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.313\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

{{< multiplechoice
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. BaF₂(*s*) in 0.313 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Is it appropriate to neglect the change in the initial concentration of the common ion?"
  answer="yes"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists the solubility product of barium fluoride as $2.4 \times 10^{-5}$; handbook values are smaller, from about $2 \times 10^{-7}$ to $3 \times 10^{-6}$. The answers graded here follow the appendix, as the source’s answer does.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. MgC₂O₄ in 2.250 L of a solution containing 8.156 g of Mg(NO₃)₂. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Mg²⁺ in mol/L."
  answer="0.02444"
  accept="0.02447"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$0.02444\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. MgC₂O₄ in 2.250 L of a solution containing 8.156 g of Mg(NO₃)₂. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of C₂O₄²⁻ in mol/L."
  answer="3\times10^{-5}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$3 \times 10^{-5}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

*Source note:* the answers graded for the two items above are written to the number of significant figures their data give, which is not the number the source prints.

{{< multiplechoice
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. MgC₂O₄ in 2.250 L of a solution containing 8.156 g of Mg(NO₃)₂. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Is it appropriate to neglect the change in the initial concentration of the common ion?"
  answer="yes"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. Ca(OH)₂(*s*) in an unbuffered solution initially with a pH of 12.700. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="0.051"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.051\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

*Source note:* the source’s answer labels this concentration with the formula of another ion, a misprint for OH⁻.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. Ca(OH)₂(*s*) in an unbuffered solution initially with a pH of 12.700. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Ca²⁺ in mol/L."
  answer="5.2\times10^{-4}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$5.2 \times 10^{-4}\ \text{mol/L}$"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< multiplechoice
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. Ca(OH)₂(*s*) in an unbuffered solution initially with a pH of 12.700. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Is it appropriate to neglect the change in the initial concentration of the common ion?"
  answer="yes"
  hint="Find the concentration of the common ion from the data given (a mass with a molar mass computed from the formula, a pH through the pOH), set up an ICE table, solve the solubility product expression, and compare the change with 5% of the initial concentration, solving the full equation where the change is larger."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Explain why the changes in concentrations of the common ions in TlCl(*s*) in 0.025 *M* TlNO₃ cannot be neglected." hint="Recall the rule of Section 14.3 Relative Strengths of Acids and Bases for deciding whether a change in an initial concentration can be neglected." >}}
The changes in concentration are greater than 5% and thus exceed the maximum value for disregarding the change.
===CHECKS===
the changes in concentration are greater than 5%
exceed the maximum value for disregarding the change
{{< /selfcheck >}}

#### Saturated solutions and their solubility products

{{< multiplechoice
  question="Refer to [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products for calcium salts. Determine which of the calcium salts listed is most soluble in moles per liter and which is most soluble in grams per liter. Which is most soluble in moles per liter?"
  answer="CaSO₄·2H₂O"
  hint="For each salt, find the molar solubility from its solubility product and its dissolution stoichiometry, then convert it to grams per liter with a molar mass computed from the formula."
>}}
Ca(OH)₂
CaCO₃
CaSO₄·2H₂O
CaC₂O₄·H₂O
Ca₃(PO₄)₂
CaHPO₄
CaF₂
{{< /multiplechoice >}}

{{< multiplechoice
  question="Refer to [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products for calcium salts. Determine which of the calcium salts listed is most soluble in moles per liter and which is most soluble in grams per liter. Which is most soluble in grams per liter?"
  answer="CaSO₄·2H₂O"
  hint="For each salt, find the molar solubility from its solubility product and its dissolution stoichiometry, then convert it to grams per liter with a molar mass computed from the formula."
>}}
Ca(OH)₂
CaCO₃
CaSO₄·2H₂O
CaC₂O₄·H₂O
Ca₃(PO₄)₂
CaHPO₄
CaF₂
{{< /multiplechoice >}}

{{< fillin
  question="Public Health Service standards for drinking water set a maximum of 250 mg/L ($2.60 \times 10^{-3}$ *M*) of SO₄²⁻ because of its cathartic action (it is a laxative). Does natural water that is saturated with CaSO₄ (“gyp” water) as a result of passing through soil containing gypsum, CaSO₄·2H₂O, meet these standards? What is the concentration of SO₄²⁻ in such water? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of SO₄²⁻ in mol/L."
  answer="7.8\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$7.8 \times 10^{-3}\ \text{mol/L}$"
  hint="Write the dissolution equation of gypsum and solve its solubility product expression for the molar solubility."
>}}

{{< multiplechoice
  question="Public Health Service standards for drinking water set a maximum of 250 mg/L ($2.60 \times 10^{-3}$ *M*) of SO₄²⁻ because of its cathartic action (it is a laxative). Does natural water that is saturated with CaSO₄ (“gyp” water) as a result of passing through soil containing gypsum, CaSO₄·2H₂O, meet these standards? What is the concentration of SO₄²⁻ in such water? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Does the water meet these standards?"
  answer="no"
  hint="Compare the sulfate concentration of the saturated water with the maximum the standards set."
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* the Public Health Service standards the stem names have been replaced. The Environmental Protection Agency now lists 250 mg/L of sulfate among its [secondary drinking water standards](https://www.epa.gov/sdwa/secondary-drinking-water-standards-guidance-nuisance-chemicals), which it does not enforce.

{{< fillin
  question="The solubility product of CaSO₄·2H₂O is $2.4 \times 10^{-5}$. What mass of this salt will dissolve in 1.0 L of 0.010 *M* SO₄²⁻? Enter the mass in grams."
  answer="0.34"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$0.34\ \text{g}$"
  hint="Set up an ICE table with the sulfate already present, check the small-change assumption against the rule of Section 14.3 Relative Strengths of Acids and Bases before relying on it, solve the solubility product expression, and convert moles to grams with a molar mass computed from the formula."
>}}

*Source note:* the answer graded here is not the one the source prints for the mass of the salt; the source’s value does not follow from the stem’s data.

*Source note:* the solubility product this stem prints for CaSO₄·2H₂O is not the one this book’s [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists. The answer graded here follows the stem as printed.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): AgI. Enter the equilibrium concentration of Ag⁺ in mol/L."
  answer="1.2\times10^{-8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.2 \times 10^{-8}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): AgI. Enter the equilibrium concentration of I⁻ in mol/L."
  answer="1.2\times10^{-8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.2 \times 10^{-8}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints; the source’s values do not follow from the stem’s data.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Ag₂SO₄. Enter the equilibrium concentration of Ag⁺ in mol/L."
  answer="2.9\times10^{-2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.9 \times 10^{-2}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Ag₂SO₄. Enter the equilibrium concentration of SO₄²⁻ in mol/L."
  answer="1.4\times10^{-2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.4 \times 10^{-2}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Mn(OH)₂. Enter the equilibrium concentration of Mn²⁺ in mol/L."
  answer="4\times10^{-5}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$4 \times 10^{-5}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Mn(OH)₂. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="7\times10^{-5}"
  accept="8\times10^{-5}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$7 \times 10^{-5}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

*Source note:* the answers graded for the four items above are written to the number of significant figures their data give, which is not the number the source prints.

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Sr(OH)₂·8H₂O. Enter the equilibrium concentration of Sr²⁺ in mol/L."
  answer="4.3\times10^{-2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$4.3 \times 10^{-2}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): Sr(OH)₂·8H₂O. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="8.6\times10^{-2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$8.6 \times 10^{-2}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): the mineral brucite, Mg(OH)₂. Enter the equilibrium concentration of Mg²⁺ in mol/L."
  answer="1.3\times10^{-4}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.3 \times 10^{-4}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products): the mineral brucite, Mg(OH)₂. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="2.6\times10^{-4}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.6 \times 10^{-4}\ \text{mol/L}$"
  hint="Write the dissolution equation, express each ion’s concentration in terms of $x$ with its coefficient, and solve the solubility product expression for $x$."
>}}

{{< fillin
  question="The following concentrations are found in mixtures of ions in equilibrium with slightly soluble solids. From the concentrations given, calculate $K_\text{sp}$ for the slightly soluble solid indicated: TlCl: [Tl⁺] = $1.21 \times 10^{-2}$ *M*, [Cl⁻] = $1.2 \times 10^{-2}$ *M*. Enter the value of $K_\text{sp}$."
  answer="1.5\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.5 \times 10^{-4}$"
  hint="Write the solubility product expression from the dissolution equation and substitute the given concentrations."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="The following concentrations are found in mixtures of ions in equilibrium with slightly soluble solids. From the concentrations given, calculate $K_\text{sp}$ for the slightly soluble solid indicated: Ce(IO₃)₄: [Ce⁴⁺] = $1.8 \times 10^{-4}$ *M*, [IO₃⁻] = $2.6 \times 10^{-13}$ *M*. Enter the value of $K_\text{sp}$."
  answer="8.2\times10^{-55}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.2 \times 10^{-55}$"
  hint="Write the solubility product expression from the dissolution equation and substitute the given concentrations."
>}}

{{< fillin
  question="The following concentrations are found in mixtures of ions in equilibrium with slightly soluble solids. From the concentrations given, calculate $K_\text{sp}$ for the slightly soluble solid indicated: Gd₂(SO₄)₃: [Gd³⁺] = 0.132 *M*, [SO₄²⁻] = 0.198 *M*. Enter the value of $K_\text{sp}$."
  answer="1.35\times10^{-4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.35 \times 10^{-4}$"
  hint="Write the solubility product expression from the dissolution equation and substitute the given concentrations."
>}}

{{< fillin
  question="The following concentrations are found in mixtures of ions in equilibrium with slightly soluble solids. From the concentrations given, calculate $K_\text{sp}$ for the slightly soluble solid indicated: Ag₂SO₄: [Ag⁺] = $2.40 \times 10^{-2}$ *M*, [SO₄²⁻] = $2.05 \times 10^{-2}$ *M*. Enter the value of $K_\text{sp}$."
  answer="1.18\times10^{-5}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.18 \times 10^{-5}$"
  hint="Write the solubility product expression from the dissolution equation and substitute the given concentrations."
>}}

{{< fillin
  question="The following concentrations are found in mixtures of ions in equilibrium with slightly soluble solids. From the concentrations given, calculate $K_\text{sp}$ for the slightly soluble solid indicated: BaSO₄: [Ba²⁺] = 0.500 *M*, [SO₄²⁻] = $2.16 \times 10^{-10}$ *M*. Enter the value of $K_\text{sp}$."
  answer="1.08\times10^{-10}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.08 \times 10^{-10}$"
  hint="Write the solubility product expression from the dissolution equation and substitute the given concentrations."
>}}

#### Predicting precipitation

{{< multiplechoice
  question="Does the following compound precipitate from a solution that has the concentrations indicated? (See [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for $K_\text{sp}$ values.) CaCO₃: [Ca²⁺] = 0.003 *M*, [CO₃²⁻] = 0.003 *M*."
  answer="yes"
  hint="Compare the reaction quotient from the given concentrations with the solubility product."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following compound precipitate from a solution that has the concentrations indicated? (See [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for $K_\text{sp}$ values.) Co(OH)₂: [Co²⁺] = 0.01 *M*, [OH⁻] = $1 \times 10^{-7}$ *M*."
  answer="no"
  hint="Compare the reaction quotient from the given concentrations with the solubility product."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following compound precipitate from a solution that has the concentrations indicated? (See [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for $K_\text{sp}$ values.) CaHPO₄: [Ca²⁺] = 0.01 *M*, [HPO₄²⁻] = $2 \times 10^{-6}$ *M*."
  answer="no"
  hint="Compare the reaction quotient from the given concentrations with the solubility product."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following compound precipitate from a solution that has the concentrations indicated? (See [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for $K_\text{sp}$ values.) Pb₃(PO₄)₂: [Pb²⁺] = 0.01 *M*, [PO₄³⁻] = $1 \times 10^{-13}$ *M*."
  answer="yes"
  hint="Compare the reaction quotient from the given concentrations with the solubility product."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the concentration of sulfate ion when BaSO₄ just begins to precipitate from a solution that is 0.0758 *M* in Ba²⁺. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of SO₄²⁻ in mol/L."
  answer="1.42\times10^{-9}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$1.42 \times 10^{-9}\ \text{mol/L}$"
  hint="Set the reaction quotient of the solid equal to its solubility product and solve for the unknown concentration."
>}}

{{< fillin
  question="Calculate the concentration of PO₄³⁻ when Ag₃PO₄ starts to precipitate from a solution that is 0.0125 *M* in Ag⁺. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of PO₄³⁻ in mol/L."
  answer="9.2\times10^{-13}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$9.2 \times 10^{-13}\ \text{mol/L}$"
  hint="Set the reaction quotient of the solid equal to its solubility product and solve for the unknown concentration."
>}}

{{< fillin
  question="Calculate the concentration of Ag⁺ required to begin precipitation of Ag₂CO₃ in a solution that is $2.50 \times 10^{-6}$ *M* in CO₃²⁻. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of Ag⁺ in mol/L."
  answer="1.8\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.8 \times 10^{-3}\ \text{mol/L}$"
  hint="Set the reaction quotient of the solid equal to its solubility product and solve for the unknown concentration."
>}}

{{< fillin
  question="What [F⁻] is required to reduce [Ca²⁺] to $1.0 \times 10^{-4}$ *M* by precipitation of CaF₂? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of F⁻ in mol/L."
  answer="6.3\times10^{-4}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.3 \times 10^{-4}\ \text{mol/L}$"
  hint="Set the reaction quotient of the solid equal to its solubility product and solve for the unknown concentration."
>}}

{{< fillin
  question="Perform these calculations for nickel(II) carbonate. With what volume of water must a precipitate containing NiCO₃ be washed to dissolve 0.100 g of this compound? Assume that the wash water becomes saturated with NiCO₃ ($K_\text{sp}$ = $1.36 \times 10^{-7}$). Enter the volume in liters."
  answer="2.28"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.28\ \text{L}$"
  hint="Find the molar solubility of NiCO₃ from its solubility product and the volume that holds the mass given, with a molar mass computed from the formula; in the same solution the carbonate concentration fixes how much CoCO₃ dissolves."
>}}

{{< fillin
  question="Perform these calculations for nickel(II) carbonate. A precipitate containing NiCO₃ is washed with enough water to dissolve 0.100 g of this compound, and the wash water becomes saturated with NiCO₃ ($K_\text{sp}$ = $1.36 \times 10^{-7}$). If the NiCO₃ were a contaminant in a sample of CoCO₃ ($K_\text{sp}$ = $1.0 \times 10^{-12}$), what mass of CoCO₃ would have been lost? Keep in mind that both NiCO₃ and CoCO₃ dissolve in the same solution. Enter the mass in grams."
  answer="7.4\times10^{-7}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$7.4 \times 10^{-7}\ \text{g}$"
  hint="Find the molar solubility of NiCO₃ from its solubility product and the volume that holds the mass given, with a molar mass computed from the formula; in the same solution the carbonate concentration fixes how much CoCO₃ dissolves."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints; the source’s values do not follow from the stem’s data.

*Source note:* the solubility product this stem prints for CoCO₃ is not the one this book’s [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists. The answer graded here follows the stem as printed.

#### Selective precipitation

{{< fillin
  question="A solution is 0.010 *M* in both Cu²⁺ and Cd²⁺. What percentage of Cd²⁺ remains in the solution when 99.9% of the Cu²⁺ has been precipitated as CuS by adding sulfide? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the percentage as a number, without the percent sign."
  answer="100"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$100\%$"
  hint="Find the sulfide concentration at which the copper(II) ion that remains is in equilibrium with CuS, then compare the reaction quotient of CdS at that sulfide concentration with its solubility product."
>}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Hg₂²⁺ and Cu²⁺. Which of these ions might be used to separate them?"
  answer="SO₄²⁻"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
NO₃⁻
SO₄²⁻
ClO₃⁻
ClO₄⁻
{{< /multiplechoice >}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) SO₄²⁻ and Cl⁻. Which of these ions might be used to separate them?"
  answer="Ba²⁺"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
Na⁺
K⁺
Ba²⁺
NH₄⁺
{{< /multiplechoice >}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Hg²⁺ and Co²⁺. Which of these ions might be used to separate them?"
  answer="S²⁻"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
S²⁻
NO₃⁻
ClO₃⁻
C₂H₃O₂⁻
{{< /multiplechoice >}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Zn²⁺ and Sr²⁺. (The solubility product of Zn(OH)₂ is $4.5 \times 10^{-17}$.) Which of these ions might be used to separate them?"
  answer="OH⁻"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
NO₃⁻
ClO₃⁻
C₂H₃O₂⁻
OH⁻
{{< /multiplechoice >}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Ba²⁺ and Mg²⁺. Which of these ions might be used to separate them?"
  answer="SO₄²⁻"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
Cl⁻
SO₄²⁻
NO₃⁻
C₂H₃O₂⁻
{{< /multiplechoice >}}

{{< multiplechoice
  question="What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\text{sp}$ values given in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) CO₃²⁻ and OH⁻. Which of these ions might be used to separate them?"
  answer="Ba²⁺"
  hint="For each option, ask whether the compounds it forms with the two ions differ so much in solubility that one ion can be precipitated while the other stays in solution, using the solubility products in Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions."
>}}
Na⁺
Ba²⁺
K⁺
Cs⁺
{{< /multiplechoice >}}

{{< multiplechoice
  question="A solution contains $1.0 \times 10^{-2}$ mol of KI and 0.10 mol of KCl per liter. AgNO₃ is gradually added to this solution. Which forms first, solid AgI or solid AgCl? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).)"
  answer="AgI"
  hint="For each salt, find the silver ion concentration at which its reaction quotient reaches its solubility product, as the silver halide example above does."
>}}
AgI
AgCl
{{< /multiplechoice >}}

#### More solubility calculations

{{< fillin
  question="About 50% of urinary calculi (kidney stones) consist of calcium phosphate, Ca₃(PO₄)₂. The normal mid range calcium content excreted in the urine is 0.10 g of Ca²⁺ per day. The normal mid range amount of urine passed may be taken as 1.4 L per day. What is the maximum concentration of phosphate ion that urine can contain before a calculus begins to form? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the concentration of PO₄³⁻ in mol/L."
  answer="1.5\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.5 \times 10^{-12}\ \text{mol/L}$"
  hint="Convert the daily mass of calcium to a concentration in the daily volume of urine, then solve the solubility product expression of calcium phosphate for the phosphate concentration."
>}}

*Source note:* the stem’s share of calcium phosphate is far higher than measured: in a study of 43,545 kidney stones, “Calcium oxalate (67%) was the most common followed by hydroxyapatite (16%)”, hydroxyapatite being a calcium phosphate (Lieske and others, *Clinical Journal of the American Society of Nephrology* 9, 2014, 2141–2146). The answer graded here follows the stem as printed.

{{< fillin
  question="Magnesium metal (a component of alloys used in aircraft and a reducing agent used in the production of uranium, titanium, and other active metals) is isolated from sea water by the following sequence of reactions: $\ce{Mg^2+(aq) + Ca(OH)2(aq) -> Mg(OH)2(s) + Ca^2+(aq)}$; $\ce{Mg(OH)2(s) + 2HCl(aq) -> MgCl2(s) + 2H2O(l)}$; $\ce{MgCl2(l) ->[electrolysis] Mg(s) + Cl2(g)}$. Sea water has a density of 1.026 g/cm³ and contains 1272 parts per million of magnesium as Mg²⁺(*aq*) by mass. What mass, in kilograms, of Ca(OH)₂ is required to precipitate 99.9% of the magnesium in $1.00 \times 10^{3}$ L of sea water? (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).)"
  answer="3.99"
  answerForm="sig-figs:3 last-digit:2"
  answerDisplay="$3.99\ \text{kg}$"
  hint="Two routes of this book are right here: the Ca(OH)₂ that the precipitated magnesium needs by the first reaction, or that amount and also the Ca(OH)₂ that supplies the hydroxide left in solution at the remaining magnesium concentration, from the solubility product of Mg(OH)₂. Volume of sea water to mass, then mass of magnesium by parts per million, moles, and mass with a molar mass computed from the formula."
>}}

*Source note:* the equation in this stem prints magnesium chloride as a solid; it is a soluble salt, and the product of this step is in solution, MgCl₂(*aq*), as [Section 18.2 Occurrence and Preparation of the Representative Metals](/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/02-occurrence-and-preparation-of-the-representative-metals/) of this book writes the same step. The answer graded here follows the stem as printed.

{{< fillin
  question="Perform the following calculations involving concentrations of iodate ions: The iodate ion concentration of a saturated solution of La(IO₃)₃ was found to be $3.1 \times 10^{-3}$ mol/L. Find the $K_\text{sp}$. Enter the value of $K_\text{sp}$."
  answer="3.1\times10^{-11}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.1 \times 10^{-11}$"
  hint="Write the dissolution equation and the solubility product expression, and relate the concentrations of the two ions through their coefficients."
>}}

{{< fillin
  question="Perform the following calculations involving concentrations of iodate ions: Find the concentration of iodate ions in a saturated solution of Cu(IO₃)₂ ($K_\text{sp}$ = $7.4 \times 10^{-8}$). Enter the concentration of IO₃⁻ in mol/L."
  answer="5.3\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.3 \times 10^{-3}\ \text{mol/L}$"
  hint="Write the dissolution equation and the solubility product expression, and relate the concentrations of the two ions through their coefficients."
>}}

{{< fillin
  question="How many grams of Pb(OH)₂ will dissolve in 500 mL of a 0.050-*M* PbCl₂ solution ($K_\text{sp}$ = $1.2 \times 10^{-15}$)?"
  answer="9.3\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$9.3 \times 10^{-6}\ \text{g}$"
  hint="Treat the lead(II) ion of the dissolved PbCl₂ as a common ion, solve the solubility product expression of Pb(OH)₂ for its molar solubility, and convert to grams in the volume given with a molar mass computed from the formula."
>}}

*Source note:* by the solubility product [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists for PbCl₂, water at 25 °C does not dissolve enough of this salt to make the solution the stem describes. The answer graded here follows the stem as printed.

{{< textin
  question="How many grams of Milk of Magnesia, Mg(OH)₂(*s*) (58.3 g/mol), would be soluble in 200 mL of water? The solubility product is 7.1 × 10⁻¹². Include the ionic reaction and the expression for the solubility product in your answer. (The ion product of water is 1 × 10⁻¹⁴ = [H₃O⁺][OH⁻]). Enter the ionic reaction."
  answer="Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2OH⁻(aq)"
  answerForm="equation"
  hint="Write the dissolution equation and the solubility product expression, solve it for the molar solubility, and convert to grams in the volume given with the stem’s molar mass."
>}}

{{< textin
  question="How many grams of Milk of Magnesia, Mg(OH)₂(*s*) (58.3 g/mol), would be soluble in 200 mL of water? The solubility product is 7.1 × 10⁻¹². Include the ionic reaction and the expression for the solubility product in your answer. (The ion product of water is 1 × 10⁻¹⁴ = [H₃O⁺][OH⁻]). Enter the expression for the solubility product, written as Ksp."
  answer="Ksp = [Mg²⁺][OH⁻]²"
  answerForm="mass-action"
  hint="Write the dissolution equation and the solubility product expression, solve it for the molar solubility, and convert to grams in the volume given with the stem’s molar mass."
>}}

{{< fillin
  question="How many grams of Milk of Magnesia, Mg(OH)₂(*s*) (58.3 g/mol), would be soluble in 200 mL of water? $K_\text{sp}$ = $7.1 \times 10^{-12}$. Include the ionic reaction and the expression for $K_\text{sp}$ in your answer. ($K_\text{w}$ = $1 \times 10^{-14}$ = [H₃O⁺][OH⁻])."
  answer="1.4\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.4 \times 10^{-3}\ \text{g}$"
  hint="Write the dissolution equation and the solubility product expression, solve it for the molar solubility, and convert to grams in the volume given with the stem’s molar mass."
>}}

*Source note:* the answer graded here is not the one the source prints for the mass of Milk of Magnesia; the source’s value does not follow from the stem’s data.

*Source note:* the solubility product this stem prints for Mg(OH)₂ is not the one this book’s [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) lists. The answer graded here follows the stem as printed.

{{< multiplechoice
  question="The carbonate ion concentration is gradually increased in a solution containing equal concentrations of the divalent cations of magnesium, calcium, strontium, barium, and manganese. Which of the following carbonates will precipitate first? Which will precipitate last? Explain. Which carbonate will precipitate first?"
  answer="MnCO₃, $K_\text{sp}$ = $8.8 \times 10^{-11}$"
  hint="Compare the solubility products the stem prints for the five carbonates."
>}}
MgCO₃·3H₂O, $K_\text{sp}$ = $1 \times 10^{-5}$
CaCO₃, $K_\text{sp}$ = $8.7 \times 10^{-9}$
SrCO₃, $K_\text{sp}$ = $7 \times 10^{-10}$
BaCO₃, $K_\text{sp}$ = $1.6 \times 10^{-9}$
MnCO₃, $K_\text{sp}$ = $8.8 \times 10^{-11}$
{{< /multiplechoice >}}

{{< multiplechoice
  question="The carbonate ion concentration is gradually increased in a solution containing equal concentrations of the divalent cations of magnesium, calcium, strontium, barium, and manganese. Which of the following carbonates will precipitate first? Which will precipitate last? Explain. Which carbonate will precipitate last?"
  answer="MgCO₃·3H₂O, $K_\text{sp}$ = $1 \times 10^{-5}$"
  hint="Compare the solubility products the stem prints for the five carbonates."
>}}
MgCO₃·3H₂O, $K_\text{sp}$ = $1 \times 10^{-5}$
CaCO₃, $K_\text{sp}$ = $8.7 \times 10^{-9}$
SrCO₃, $K_\text{sp}$ = $7 \times 10^{-10}$
BaCO₃, $K_\text{sp}$ = $1.6 \times 10^{-9}$
MnCO₃, $K_\text{sp}$ = $8.8 \times 10^{-11}$
{{< /multiplechoice >}}

{{< selfcheck question="The carbonate ion concentration is gradually increased in a solution containing equal concentrations of the divalent cations of magnesium, calcium, strontium, barium, and manganese. Which of the following carbonates will precipitate first? Which will precipitate last? Explain. MgCO₃·3H₂O, $K_\text{sp}$ = $1 \times 10^{-5}$; CaCO₃, $K_\text{sp}$ = $8.7 \times 10^{-9}$; SrCO₃, $K_\text{sp}$ = $7 \times 10^{-10}$; BaCO₃, $K_\text{sp}$ = $1.6 \times 10^{-9}$; MnCO₃, $K_\text{sp}$ = $8.8 \times 10^{-11}$." hint="Compare the solubility products the stem prints for the five carbonates." >}}
MnCO₃ will form first since it has the smallest $K_\text{sp}$ value among these homologous compounds and is therefore the least soluble. MgCO₃·3H₂O will be the last to precipitate since it has the largest $K_\text{sp}$ value and is the most soluble.
===CHECKS===
MnCO₃ will form first
is therefore the least soluble
MgCO₃·3H₂O will be the last to precipitate
is the most soluble
{{< /selfcheck >}}

*Source note:* the source’s answer ends with a stray fragment that repeats its last words; it is left out of the model answer above.

---

<small>This section is adapted from [Chemistry 2e, Section 15.1: Precipitation and Dissolution](https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the five figures re-encoded as WebP, the drawing of silver chloride in water marked as a diagram and the paint, X-ray, blood-tube, and treatment-plant pictures marked as photos, and every alt text written from the image (among other differences, the source alt of the silver chloride drawing says the cube of ions is gone from the right-hand beaker and the liquid is colorless, where the drawing keeps the cube on the bottom with four ions free beside it in pale blue water); the four ICE tables that the source prints as images transcribed as Markdown tables and the images dropped; references to numbered figures replaced by describing phrases (“the figure below”, “the photograph below”, “the X-ray image below”); each reference to another section of this book linked to that section’s page, the reference to the chapter on solutions followed by Section 11.3 Solubility and the reference to the chapter on equilibrium by Section 13.2 Equilibrium Constants; the references to Appendix J linked to its page in this book, the words “solubility product” linked to it in the molar-solubility exercise, and a closing parenthesis linking Appendix J added to every item that needs a solubility product its stem does not print (the Check Your Learning items after the examples on the precipitation of magnesium hydroxide, silver chloride, and calcium oxalate, on concentrations following precipitation, and on silver halides, and the common-ion, gyp-water, precipitation-threshold, percentage, silver-halide, kidney-stone, and sea-water magnesium exercises, the common-ion self-checks included), the source linking nothing there; the source’s reactions typeset as chemical equations and its equations as KaTeX math, the solubility product and the reaction quotient set as math with upright subscripts, the five dissolution equations of the first example and the calcium carbonate equilibrium set with each solubility product on the row below its equation, the fluoride concentration line of the fluorite example given the calcium ion concentration its mole ratio multiplies, with a Source note, and broken before its second equals sign, and the arrow labels of the silver chloride equilibrium set over and under the arrow; the three feature boxes set as callouts, and the links of the barium, wastewater, and simulation boxes extended from the words “website”, “site”, and “simulation” over the source’s following words that describe their destinations; “Le ChÂtelier’s” corrected to “Le Châtelier’s”, “for each moles of Br dissolved” repaired to “for each mole of CuBr dissolved”, “a two halide ions” corrected to “two halide ions”, “veridian” corrected to “viridian” in the oil-paints caption, the repeated value in the calomel example’s mercury(I) concentration line printed once, “as a result or passing” corrected to “as a result of passing”, the 3 of Ca₅(PO₄)₃OH in the first example set as a subscript, a period added to the sentence on the mercury(I) ion concentration in the calomel example, the comma after “form solid” dropped in the calcium oxalate example, “hydroxylapatite” spelled “hydroxyapatite” and the dot before OH dropped from its formula in the wastewater box, “each of the following are added” corrected to “each of the following is added” in the common-ion example, and the question of the Milk of Magnesia exercise closed with a question mark; the sentence on mercury poisoning in the calomel example corrected, with a Source note; the solid of the calcium oxalate example’s solution written with its water, with a Source note; the solubility product of barium sulfate in the medical-imaging box corrected to the value Appendix J lists, with a Source note; the sentence on which ion precipitates first in selective precipitation corrected for compounds of different formula types, with a Source note; the chrome yellow, calomel, and manganese examples’ intermediate values printed with the digits that are carried, with a Source note, the chrome yellow solubility product line set as a display, and the pH of the manganese example printed with the carried hydroxide concentration and to the one decimal place its data give, with a Source note; the thirteen worked examples set as prose, each followed by its Check Your Learning as interactive items (34 in all: 11 fill-ins; 14 multiple-choice items — a yes-or-no choice of whether the salt precipitates after the reaction-quotient fill-in of each of the two precipitation examples, closing “Will CaHPO₄ precipitate?” and “Will KClO₄ precipitate?”, and three choices per added compound of the common-ion example, its effect on the solid, on the nickel ion, and on the carbonate ion, with the options increases, decreases, and no effect; 4 equation text-recall items and 4 expression text-recall items, one of each per compound of the first example; and 1 formula text-recall item for the precipitate of the silver halide example), the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity, expression, or formula to enter and, for a concentration, its unit, written as mol/L in the answer display where the source’s answers print *M*, the mass-action closings asking for the expression written as Ksp, the solubility product written Ksp and the molar unit *M* in the text-recall stems, a period added to the stem of the sea-water pH item, the display reaction of the magnesium hydroxide item set inline, and the lead-ins of the first and common-ion examples’ items restated in the singular; the 30 end-of-section exercises the source keys adapted into the interactive Practice block as 104 items: 60 fill-ins, one per blank of the ICE rows of the change-in-concentration exercise, each with its row printed as a table above it under an added sentence that says which questions it serves, the reactions written with the equilibrium arrow, with a Source note, and one per quantity or species the printed answer gives and the question asks, with a sentence added after each fill-in stem that does not already name its quantity and unit, saying what to enter and, for a concentration, its unit, written as mol/L in the answer display, and, for the percentage, saying to enter it as a number without the percent sign; 26 multiple-choice items — a yes-or-no choice per compound of the hydrolysis exercise and per mixture of the precipitates exercise, the lead-ins turned into a question about one compound; a yes-or-no choice of whether to neglect the change, after the concentrations, for each part of the exercise that asks it; the most soluble calcium salt in moles and in grams per liter, chosen among the calcium salts Appendix J lists in the appendix’s order; whether gyp water meets the standards, after its concentration; the salt that forms first of the silver halide exercise; the ion to add for each mixture of the reagent exercise, the question closing “Which of these ions might be used to separate them?”, its four options the source’s reagent and three ions that, by Appendix J and the solubility guidelines of Section 4.2 Classifying Chemical Reactions, precipitate neither ion of the mixture; and the carbonates that precipitate first and last, chosen among the five the stem prints with their solubility products; each choice that follows a number or takes one question of two closing with an added sentence that asks it (“Is it appropriate to neglect the change in the initial concentration of the common ion?”, “Which is most soluble in moles per liter?”, “Does the water meet these standards?”, “Which carbonate will precipitate first?”); 5 equation text-recall items and 5 expression text-recall items, each text-recall stem closing with a sentence naming what to enter; and 8 self-checks carrying the source solutions as model answers with rubric checkpoints, periods added, each part of the common-ion exercise that asks to show the change can be neglected given one after its fill-ins; the lead-ins of the multipart exercises restated in the singular for one compound, solution, or mixture, and “for each” dropped where it addressed the parts together; the solubility product of zinc hydroxide, which Appendix J does not list, added to the stem of its common-ion part and of the reagent exercise’s zinc and strontium mixture in parentheses as the value the source’s answer was worked from; the source’s reference in the exercise on changes that cannot be neglected, to an omitted exercise that only refers on to another, replaced by the solution it concerns, the part of the earlier common-ion exercise on this page whose change cannot be neglected; the data of the first nickel(II) carbonate item restated in its own sentence in the second; the reagent exercise’s fourth mixture keyed with its ion only, the hydroxide concentration the source’s answer adds standing as its chosen value; the two powers of ten of the Milk of Magnesia stem written as Unicode text, and its constants named in words, in its two text-recall items, since a text-recall stem cannot hold math; a period added after the closing parenthesis of the Milk of Magnesia stem in its three items; the part letters of the carbonate exercise dropped from its self-check, the parts separated by semicolons; the molar-solubility exercise kept although its lead(II) iodide part repeats a Check Your Learning, the dissolution-equation exercise although its silver sulfate part repeats one, and the ion-concentration exercise although its silver iodide part repeats one, since the source keys both; one Source note directly under the Practice heading for the key worked from this book’s atomic masses; keys corrected, with a Source note for each exercise: the last solubility product of the gram-solubility exercise, the calcium ion concentration of the calcium fluoride part and the silver ion concentration of the silver sulfate part of the common-ion exercise, the gypsum mass, the two ion concentrations of the silver iodide part of the ion-concentration exercise, the volume and the mass of the nickel(II) carbonate exercise, and the mass of Milk of Magnesia; the fluoride ion and sulfate ion concentrations of the common-ion exercise, the magnesium ion and oxalate ion concentrations of the magnesium oxalate part and the calcium ion concentration of the calcium hydroxide part of the second common-ion exercise, the four ion concentrations of the silver sulfate and manganese(II) hydroxide parts of the ion-concentration exercise, and the first solubility product of the concentrations exercise written to the number of significant figures their data give, with a Source note; the hydroxide ion concentration of the calcium hydroxide part asked under its own formula where the source’s answer misprints its label as another ion, and the thallium(I) ion concentration of the thallium(I) chloride part asked where the source’s answer misprints its symbol, each with a Source note; the model answers of the calcium fluoride and silver sulfate parts printing the concentrations as they are graded, the calcium fluoride check computed with the change in the fluoride ion concentration, the silver sulfate check with the carried change and as a percentage, and the zinc hydroxide check computed with the change in the hydroxide ion concentration, each with a Source note, and the quotients of the four checks set on one line; the fluoride ion, sulfate ion, and magnesium ion concentrations of the calcium fluoride, silver sulfate, and magnesium oxalate parts also accepted with the change the dissolution makes added, and the hydroxide ion concentration of the manganese(II) hydroxide part also as twice the rounded metal ion concentration; “Carry extra digits through the calculation.” added to the stem of the last part of the gram-solubility exercise; the Appendix J parenthesis of the common-ion fill-ins, and the zinc hydroxide datum, repeated in the stems of their self-checks; the stray fragment at the end of the carbonate exercise’s answer left out of its model answer, with a Source note; the solubility products that the gypsum, cobalt(II) carbonate, and Milk of Magnesia stems print kept as printed, with a Source note after each that the appendix lists another value; the barium fluoride part of the second common-ion exercise worked from Appendix J’s solubility product as the source’s answer is, with a Source note after its last item that handbook values are smaller; the kidney-stone stem’s share of calcium phosphate and the sea-water stem’s solid magnesium chloride kept as printed, each with a Source note; the drinking-water standards of the gyp-water stem and the lead(II) chloride solution of the lead(II) hydroxide stem kept as printed, each with a Source note; the ions of the Milk of Magnesia equation keyed with the state symbols the source’s answer leaves out; the medical-imaging box prints the solubility product that the barium sulfate part of the concentrations exercise asks for, and Appendix J, which the body links, prints in its BaSO₄ row the answer to that part, the link standing as this book’s appendix references do; the first example, the calcium carbonate display, and the stem of the change-in-concentration exercise print the calcium carbonate equation and expression that its part of the dissolution-equation exercise asks for; the first example, the magnesium hydroxide examples, the stem of the first Check Your Learning fill-in, and the change-in-concentration exercise print the magnesium hydroxide equation and expression the Milk of Magnesia exercise asks for; the stems and options of the reagent exercise print ions that answer its other mixtures; the silver halide example’s sentence on equal concentrations names the salt that answers the formula text-recall item of its Check Your Learning; and the stem of the exercise on changes that cannot be neglected names the solution whose choice in the earlier common-ion exercise it answers; all of which remain as the source asks them; and the 30 exercises the source prints no answer for are omitted.</small>
